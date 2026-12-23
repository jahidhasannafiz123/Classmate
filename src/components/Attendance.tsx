import { Card } from './ui';
import type { Marks } from '../data/attendance';
interface Props { marks: Marks; list: { i: number; subject: string }[]; date: string; today: string; error: string; onDate: (d: string) => void; onMark: (i: number, subject: string, present: boolean) => void }
export default function Attendance({ marks, list, date, today, error, onDate, onMark }: Props) {
  const all = Object.values(marks), held = all.length, got = all.filter(m => m.present).length;
  const pct = held ? got / held * 100 : 0;
  const color = !held ? '#9daec7' : pct >= 75 ? '#37C98B' : pct >= 60 ? '#F5B94C' : '#FF6B76';
  const advice = !held ? 'Mark your first class to begin.' : pct >= 75 ? `You can miss ${Math.floor(got / 0.75 - held)} more and stay at 75%.` : `Attend the next ${3 * (held - got) - got} in a row to reach 75%.`;
  const subjects = [...new Set(all.map(m => m.subject))].map(s => { const x = all.filter(m => m.subject === s); return { s, p: Math.round(x.filter(m => m.present).length / x.length * 100) }; });
  return (<Card className="overflow-hidden !bg-gradient-to-br from-surface to-raised">
    <h2 className="text-lg font-extrabold">Attendance</h2>
    <div className="my-3 flex items-center gap-4">
      <svg viewBox="0 0 120 120" className="w-32 shrink-0" role="img" aria-label={held ? `${pct.toFixed(1)} percent` : 'No records'}>
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-accent/10" />
        <circle cx="60" cy="60" r="52" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" pathLength="100" strokeDasharray={`${pct} 100`} transform="rotate(-90 60 60)" className="transition-all duration-700" opacity={pct ? 1 : 0} />
        <text x="60" y="67" textAnchor="middle" fontSize="22" fontWeight="800" className="fill-ink">{held ? `${pct.toFixed(1)}%` : '–'}</text></svg>
      <p className="text-sm font-semibold" style={{ color }}>{advice}</p></div>
    <div className="grid grid-cols-3 gap-2 text-center">{[['Held', held], ['Attended', got], ['Missed', held - got]].map(([l, v]) => <div key={l} className="rounded-xl bg-bg/60 p-2"><b className="block text-2xl">{v}</b><span className="text-xs text-muted">{l}</span></div>)}</div>
    <label className="mt-4 block text-sm text-muted">Date<input type="date" value={date} max={today} onChange={e => onDate(e.target.value)} className="min-h-11 w-full rounded-xl bg-raised px-3 text-ink" /></label>
    {list.map(s => { const m = marks[`${date}#${s.i}`]; return (<div key={s.i} className="mt-3 rounded-2xl border border-accent/15 p-3"><p className="mb-2 font-bold">{s.subject}</p>
      <div className="grid grid-cols-2 gap-2">{[true, false].map(v => <button key={String(v)} aria-pressed={m?.present === v} onClick={() => onMark(s.i, s.subject, v)} className={`min-h-11 rounded-xl font-bold transition active:scale-95 ${m?.present === v ? (v ? 'bg-success text-[#080D1A]' : 'bg-danger text-[#080D1A]') : 'bg-raised text-muted'}`}>{v ? '✓ Attended' : '✕ Absent'}</button>)}</div></div>); })}
    {!list.length && <p className="mt-3 text-sm text-muted">No classes to mark for this date.</p>}
    {subjects.map(x => <div key={x.s} className="mt-3 text-sm"><div className="flex justify-between"><span>{x.s}</span><b>{x.p}%</b></div><div className="h-2 rounded-full bg-accent/10"><div className="h-full rounded-full bg-teal" style={{ width: `${x.p}%` }} /></div></div>)}
    {error && <p role="alert" className="mt-2 text-sm text-warning">{error}</p>}
  </Card>);
}
