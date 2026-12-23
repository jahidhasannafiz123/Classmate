import { useState } from 'react';
import { Card } from './ui';
import Quiz from './Quiz';
import { COMPLEXES } from '../data/complexes';
const LEVELS = { oct: [['t2g', 3, 110], ['eg', 2, 30]], tet: [['e', 2, 110], ['t2', 3, 30]], sqp: [['dxz, dyz', 2, 140], ['dz²', 1, 105], ['dxy', 1, 70], ['dx²−y²', 1, 20]] } as const;
const SHAPE: Record<string, string> = { oct: 'Octahedral', tet: 'Tetrahedral', sqp: 'Square planar', lin: 'Linear', tbp: 'Trigonal bipyramidal' };
const QUIZ = COMPLEXES.map(c => ({ q: c.formula, a: c.name, why: `Ligands come first, alphabetically, then the metal: ${c.metal}.` }));
export default function Coordination() {
  const [k, setK] = useState(0);
  const [search, setSearch] = useState('');
  const c = COMPLEXES[k];
  const levels = c.geo === 'oct' || c.geo === 'tet' || c.geo === 'sqp' ? LEVELS[c.geo] : null;
  let d = c.d;
  const boxes = levels?.map(([, n]) => Array<number>(n).fill(0)) ?? [];
  for (const set of c.low && c.geo !== 'tet' ? boxes.map(b => [b]) : [boxes]) for (const max of [1, 2]) for (const b of set) b.forEach((v, i) => { if (d > 0 && v < max) { b[i]++; d--; } });
  const n = boxes.flat().filter(x => x === 1).length;
  const s = search.toLowerCase();
  return (<><Card><h2 className="font-bold">Coordination analyser ({COMPLEXES.length} complexes)</h2>
    <input aria-label="Search complexes" placeholder="Search by name or metal" value={search} onChange={e => setSearch(e.target.value)} className="my-2 min-h-11 w-full rounded-xl bg-raised px-3" />
    <select aria-label="Complex" value={k} onChange={e => setK(Number(e.target.value))} className="mb-2 min-h-11 w-full rounded-xl bg-raised px-3">{COMPLEXES.map((x, i) => (i === k || `${x.name} ${x.metal}`.toLowerCase().includes(s)) && <option key={i} value={i}>{x.formula}</option>)}</select>
    <p className="break-words font-bold">{c.name}</p>
    <p className="text-sm">{c.metal}, d{c.d}, coordination number {c.cn}, {SHAPE[c.geo]}{levels && <><br />{n ? `Paramagnetic, ${n} unpaired, μ = ${Math.sqrt(n * (n + 2)).toFixed(2)} BM (spin only)` : 'Diamagnetic'}</>}</p>
    {c.ligands.map(l => <p key={l} className="text-sm text-muted">{l}</p>)}
    {levels && <svg viewBox="0 0 300 170" role="img" aria-label="Crystal field diagram" className="mt-3 w-full">
      {levels.map(([label, , y], g) => <g key={label}><text x="0" y={y} fontSize="11" className="fill-muted">{label}</text>{boxes[g].map((e, i) => <g key={i} transform={`translate(${75 + i * 55} ${y})`}><line x2="40" className="stroke-accent" strokeWidth="2" /><text x="20" y="-3" textAnchor="middle" fontSize="18" className="fill-ink">{['', '↑', '↑↓'][e]}</text></g>)}</g>)}
    </svg>}</Card><Quiz title="Name the complex" items={QUIZ} /></>);
}
