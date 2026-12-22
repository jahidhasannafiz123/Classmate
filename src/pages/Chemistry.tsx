import { useState } from 'react';
import { Card, Button } from '../components/ui';
import { ELEMENTS } from '../data/elements';

const COLOR: Record<string, string> = { 'Noble gas':'#b9a7ff','Alkali metal':'#ff8f96','Alkaline earth metal':'#f5b94c','Lanthanide':'#f29ad0','Actinide':'#d9a066','Halogen':'#7ee0a5','Metalloid':'#21c8b7','Nonmetal':'#36d9f5','Post-transition metal':'#a5c4e9','Transition metal':'#e8d77a','Unknown properties':'#9daec7' };

export default function Chemistry() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [sel, setSel] = useState<(typeof ELEMENTS)[number] | null>(null);
  const s = q.trim().toLowerCase();
  const match = (e: (typeof ELEMENTS)[number]) => (!cat || e.category === cat) && (!s || e.name.toLowerCase().includes(s) || e.symbol.toLowerCase() === s || String(e.z) === s);
  const field = 'min-h-11 w-full rounded-xl border border-accent/20 bg-raised px-3';
  return (<>
    <h1 className="text-3xl font-extrabold tracking-tight">Periodic table</h1>
    <input aria-label="Search elements" placeholder="Name, symbol or number" value={q} onChange={e => setQ(e.target.value)} className={field} />
    <select aria-label="Category" value={cat} onChange={e => setCat(e.target.value)} className={field}>
      <option value="">All categories</option>{Object.keys(COLOR).map(c => <option key={c}>{c}</option>)}
    </select>
    {(q || cat) && <p className="text-sm text-muted">{ELEMENTS.filter(match).length} elements match.</p>}
    <div className="overflow-x-auto pb-2"><div className="grid w-max gap-1" style={{ gridTemplateColumns: 'repeat(18, 2.75rem)' }}>
      {ELEMENTS.map(e => <button key={e.z} onClick={() => setSel(e)} aria-label={e.name}
        style={{ gridRow: e.row, gridColumn: e.col, borderColor: COLOR[e.category], opacity: match(e) ? 1 : 0.2 }}
        className={`h-12 rounded-lg border bg-surface text-center leading-tight ${sel?.z === e.z ? 'ring-2 ring-accent' : ''}`}>
        <span className="block text-[9px] text-muted">{e.z}</span><b className="text-sm">{e.symbol}</b></button>)}
    </div></div>
    {sel && <div className="fixed inset-x-3 bottom-24 z-10 mx-auto max-h-[60vh] max-w-md overflow-y-auto"><Card className="!bg-raised">
      <p className="text-5xl font-extrabold" style={{ borderLeft: `6px solid ${COLOR[sel.category]}`, paddingLeft: 12 }}>{sel.symbol}</p>
      <h2 className="mt-2 text-xl font-bold">{sel.name}</h2>
      <dl className="my-3 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
        {[['Atomic number', sel.z], ['Atomic mass', sel.mass], ['Group', sel.group ?? 'f-block'], ['Period', sel.period], ['Category', sel.category], ['State at room temperature', sel.state], ['Electron configuration', sel.config]].map(([k, v]) =>
          <div key={k} className="contents"><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
      </dl>
      {sel.z >= 104 && <p className="mb-3 text-xs text-muted">Configuration is predicted.</p>}
      <Button onClick={() => setSel(null)}>Close</Button>
    </Card></div>}
  </>);
}
