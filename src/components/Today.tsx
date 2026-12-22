import { useEffect, useState } from 'react';
import { Button, Card } from './ui';
import { DAYS, emptyRoutine, parseRoutine, type Slot } from '../data/routine';
import { holidayOn, usePublishedHolidays } from '../data/holidays';
import { loadShared } from '../data/cloud';
import { loadMarks, saveMarks } from '../data/attendance';

const dhakaNow = () => {
  const s = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Dhaka', dateStyle: 'short', timeStyle: 'short' }).format(new Date());
  return { date: s.slice(0, 10), time: s.slice(11, 16) };
};
const weekday = (date: string) => DAYS[new Date(date + 'T00:00:00Z').getUTCDay()]; // Fri/Sat give undefined
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

export default function Today() {
  const [routine, setRoutine] = useState(emptyRoutine);
  const [now, setNow] = useState(dhakaNow);
  const { list: holidays } = usePublishedHolidays();
  const [picked, setPicked] = useState('');
  const [marks, setMarks] = useState(loadMarks);
  const [error, setError] = useState('');
  const [closed, setClosed] = useState(() => { try { return sessionStorage.getItem('cm-spot') ?? ''; } catch { return ''; } });

  useEffect(() => {
    loadShared('routine').then(j => { const r = parseRoutine(j); if (r) setRoutine(r); }).catch(() => setError('Could not load the routine.'));
    const id = setInterval(() => setNow(dhakaNow()), 15000);
    return () => clearInterval(id);
  }, []);

  const slotsOn = (date: string) => (weekday(date) && !holidayOn(holidays, date) ? routine.days[weekday(date)] : [])
    .map((s, i) => ({ ...s, i })).filter(s => s.subject && s.start && s.end).sort((a, b) => a.start.localeCompare(b.start));
  const holiday = holidayOn(holidays, now.date);
  const todays = slotsOn(now.date);
  const live = todays.find(s => s.start <= now.time && now.time < s.end);
  const next = todays.find(s => s.start > now.time);
  const key = live ? `${now.date}#${live.i}` : '';
  const left = (t: string) => { const m = mins(t) - mins(now.time); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  const info = (s: Slot) => `${s.teacher}${s.room && `, room ${s.room}`}, ${s.start} to ${s.end}`;
  const dismiss = () => { setClosed(key); try { sessionStorage.setItem('cm-spot', key); } catch { /* stays closed until reload */ } };

  const date = picked || now.date;
  const stored = Object.keys(marks).filter(k => k.startsWith(date)).map(k => ({ i: Number(k.slice(-1)), subject: marks[k].subject }));
  const list = [...slotsOn(date).filter(s => date < now.date || s.start <= now.time).filter(s => !stored.some(x => x.i === s.i)), ...stored].sort((a, b) => a.i - b.i);
  const all = Object.values(marks);
  const attended = all.filter(m => m.present).length;
  const mark = (i: number, subject: string, present: boolean) => {
    const k = `${date}#${i}`, m = { ...marks };
    if (m[k]?.present === present) delete m[k]; else m[k] = { subject, present };
    setMarks(m);
    setError(saveMarks(m) ? '' : 'This browser could not save your attendance.');
  };

  return (<>
    {live && closed !== key && (
      <div role="dialog" aria-modal="true" aria-label="Class in progress" className="fixed inset-0 z-20 flex flex-col justify-center gap-4 overflow-hidden bg-bg p-8">
        <div aria-hidden className="orbit absolute left-1/2 top-1/2 -ml-72 -mt-32 h-64 w-[36rem] rounded-[50%] border border-accent/30" />
        <p className="font-bold text-success">Live now, {left(live.end)} left</p>
        <h2 className="text-5xl font-extrabold">{live.subject}</h2>
        <p className="text-muted">{info(live)}</p>
        {next && <p>Next: {next.subject} at {next.start}</p>}
        <Button autoFocus className="relative" onClick={dismiss}>Go to dashboard</Button>
      </div>)}
    <Card>
      <p className="text-sm font-semibold text-accent">{live ? `Live now, ${left(live.end)} left` : next ? `Next class in ${left(next.start)}` : holiday ? `Today is the ${holiday} holiday, so no classes` : !weekday(now.date) ? 'Weekend, no classes' : todays.length ? 'Classes finished for today' : 'No classes today'}</p>
      {(live ?? next) && <><h2 className="text-2xl font-extrabold">{(live ?? next)!.subject}</h2><p className="text-sm text-muted">{info((live ?? next)!)}</p></>}
    </Card>
    <Card>
      <h2 className="font-bold">Attendance</h2>
      <p className="text-4xl font-extrabold">{all.length ? `${((attended / all.length) * 100).toFixed(1)}%` : 'No records'}</p>
      <p className="text-sm text-muted">{all.length} held, {attended} attended, {all.length - attended} missed</p>
      <label className="mt-3 block text-sm text-muted">Date
        <input type="date" value={date} max={now.date} onChange={e => setPicked(e.target.value)} className="min-h-11 w-full rounded-xl bg-raised px-3 text-ink" /></label>
      {list.map(s => { const m = marks[`${date}#${s.i}`]; return (
        <div key={s.i} className="mt-3 flex items-center gap-2"><span className="min-w-0 flex-1 truncate">{s.subject}</span>
          <Button variant={m?.present ? 'primary' : 'secondary'} aria-pressed={m?.present === true} onClick={() => mark(s.i, s.subject, true)}>Attended</Button>
          <Button variant={m && !m.present ? 'danger' : 'secondary'} aria-pressed={m?.present === false} onClick={() => mark(s.i, s.subject, false)}>Absent</Button>
        </div>); })}
      {!list.length && <p className="mt-3 text-sm text-muted">No classes to mark for this date.</p>}
      {error && <p role="alert" className="mt-2 text-sm text-warning">{error}</p>}
    </Card>
  </>);
}
