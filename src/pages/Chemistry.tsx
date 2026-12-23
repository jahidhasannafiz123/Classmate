import { useEffect, useState } from 'react';
import { Button } from '../components/ui';
import { ELEMENTS } from '../data/elements';

const COLOR: Record<string, string> = { 'Noble gas':'#b9a7ff','Alkali metal':'#ff8f96','Alkaline earth metal':'#f5b94c','Lanthanide':'#f29ad0','Actinide':'#d9a066','Halogen':'#7ee0a5','Metalloid':'#21c8b7','Nonmetal':'#36d9f5','Post-transition metal':'#a5c4e9','Transition metal':'#e8d77a','Unknown properties':'#9daec7' };

export default function Chemistry() {
  const [q, setQ] = useState('');
  const [table, setTable] = useState(() => innerWidth >= 768);
  const [z, setZ] = useState(0);
  const sel = ELEMENTS[z - 1];
  const s = q.trim().toLowerCase();
  const match = (e: typeof ELEMENTS[number]) => !s || e.name.toLowerCase().includes(s) || e.symbol.toLowerCase() === s || String(e.z) === s || e.category.toLowerCase() === s;
  useEffect(() => { const key = (e: KeyboardEvent) => e.key === 'Escape' && setZ(0); addEventListener('keydown', key); return () => removeEventListener('keydown', key); }, []);
  return (<>
    <h1 className="text-3xl font-extrabold">Chemistry</h1>
    <input aria-label="Search elements" list="cats" placeholder="Name, symbol, number or category" value={q} onChange={e => setQ(e.target.value)} className="min-h-12 w-full rounded-2xl border border-accent/20 bg-raised px-4" />
    <datalist id="cats">{Object.keys(COLOR).map(c => <option key={c} value={c} />)}</datalist>
    <Button variant="secondary" onClick={() => setTable(!table)}>{table ? 'Show as cards' : 'Show full table'}</Button>
    <div className={table ? 'overflow-x-auto overscroll-x-contain pb-2' : ''}>
      <div className={table ? 'grid w-max gap-1' : 'grid grid-cols-4 gap-2 sm:grid-cols-6'} style={table ? { gridTemplateColumns: 'repeat(18, 3rem)' } : undefined}>
        {ELEMENTS.filter(e => table || match(e)).map(e => <button key={e.z} onClick={() => setZ(e.z)} aria-label={e.name}
          style={{ ...(table && { gridRow: e.row, gridColumn: e.col }), background: `linear-gradient(160deg, ${COLOR[e.category]}33, transparent)`, borderColor: COLOR[e.category] + '88', opacity: match(e) ? 1 : 0.2 }}
          className="rounded-xl border py-1 text-center transition duration-200 hover:-translate-y-0.5 active:scale-90">
          <span className="block text-[9px] text-muted">{e.z}</span><b className={table ? 'text-base' : 'text-2xl'}>{e.symbol}</b>
          {!table && <span className="block truncate px-1 text-[10px]">{e.name}</span>}</button>)}
      </div></div>
    {sel && <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center" onClick={() => setZ(0)}>
      <div role="dialog" aria-modal="true" aria-label={sel.name} onClick={e => e.stopPropagation()} className="sheet max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-accent/20 bg-raised p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:rounded-3xl">
        <div className="flex items-center gap-4"><div className="rounded-2xl border-2 px-4 py-3 text-5xl font-extrabold" style={{ borderColor: COLOR[sel.category] }}>{sel.symbol}</div>
          <div><h2 className="text-2xl font-extrabold">{sel.name}</h2><p className="text-sm text-muted">{sel.category}</p></div></div>
        <dl className="my-4 grid grid-cols-2 gap-2">{[['Atomic number', sel.z], ['Atomic mass', sel.mass], ['Group', sel.group ?? 'f-block'], ['Period', sel.period], ['State', sel.state], [sel.z >= 104 ? 'Configuration (predicted)' : 'Configuration', sel.config]].map(([k, v]) =>
          <div key={k} className="rounded-xl bg-surface p-3"><dt className="text-xs text-muted">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        <div className="flex justify-between gap-2"><Button variant="secondary" disabled={z === 1} onClick={() => setZ(z - 1)}>Previous</Button><Button autoFocus onClick={() => setZ(0)}>Close</Button><Button variant="secondary" disabled={z === 118} onClick={() => setZ(z + 1)}>Next</Button></div>
      </div></div>}
  </>);
}
