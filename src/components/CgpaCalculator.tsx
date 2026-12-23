import { useState } from 'react';
import { Button, Card } from './ui';
import { useStored } from '../data/study';
const SCALE = [['A+', 80, 4], ['A', 75, 3.75], ['A-', 70, 3.5], ['B+', 65, 3.25], ['B', 60, 3], ['B-', 55, 2.75], ['C+', 50, 2.5], ['C', 45, 2.25], ['D', 40, 2], ['F', 0, 0]] as const;
interface Row { year: number; type: string; credit: number; grade: string; marks: string }
const row = (year: number, type: string, credit: number): Row => ({ year, type, credit, grade: '', marks: '' });
const preset = (y: number) => [...Array.from({ length: 6 }, () => row(y, 'Theory', 4)), row(y, 'Practical', 2), row(y, 'Practical', 2), row(y, 'Viva-Voce', 4)];
const gpa = (rows: Row[]) => { const g = rows.filter(r => r.grade); const c = g.reduce((s, r) => s + r.credit, 0); return c ? (g.reduce((s, r) => s + r.credit * SCALE.find(x => x[0] === r.grade)![2], 0) / c).toFixed(2) : '–'; };
export default function CgpaCalculator() {
  const [rows, setRows] = useStored<Row[]>('cm-cgpa', []);
  const [year, setYear] = useState(3);
  const set = (i: number, p: Partial<Row>) => setRows(rows.map((r, j) => j === i ? { ...r, ...p } : r));
  const field = 'min-h-11 min-w-0 rounded-xl bg-raised px-2';
  return (<Card><h2 className="font-bold">NU CGPA calculator (4.00 scale)</h2>
    <p className="text-3xl font-extrabold">{gpa(rows.filter(r => r.year === year))} <small className="text-sm text-muted">year {year}, 4-year CGPA {gpa(rows)}</small></p>
    <div className="my-2 grid grid-cols-4 gap-2">{[1, 2, 3, 4].map(y => <Button key={y} variant={y === year ? 'primary' : 'secondary'} onClick={() => setYear(y)}>Year {y}</Button>)}</div>
    {rows.map((r, i) => r.year === year && <div key={i} className="mt-2 flex items-center gap-2"><span className="flex-1 text-sm">{r.type}, {r.credit} cr</span>
      <input aria-label="Marks" inputMode="numeric" placeholder="Marks" className={`${field} w-20`} value={r.marks} onChange={e => { const m = e.target.value, n = Number(m); set(i, { marks: m, grade: m !== '' && n >= 0 && n <= 100 ? SCALE.find(x => n >= x[1])![0] : '' }); }} />
      <select aria-label="Grade" className={field} value={r.grade} onChange={e => set(i, { grade: e.target.value, marks: '' })}><option value="">Grade</option>{SCALE.map(s => <option key={s[0]}>{s[0]}</option>)}</select>
      <button aria-label="Remove" className="min-h-11 px-2 text-danger" onClick={() => setRows(rows.filter((_, j) => j !== i))}>✕</button></div>)}
    <div className="mt-3 flex flex-wrap gap-2">
      {year > 2 && !rows.some(r => r.year === year) && <Button onClick={() => setRows([...rows, ...preset(year)])}>Load preset</Button>}
      {([['Theory', 4], ['Practical', 2], ['Viva-Voce', 4]] as const).map(([t, c]) => <Button key={t} variant="secondary" onClick={() => setRows([...rows, row(year, t, c)])}>Add {t}</Button>)}</div>
  </Card>);
}
