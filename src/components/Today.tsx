import { useEffect, useState } from 'react';
import { Button, Card } from './ui';
import Attendance from './Attendance';
import AfterClass from './AfterClass';
import { DAYS, emptyRoutine, parseRoutine, type Slot } from '../data/routine';
import { holidayOn, usePublishedHolidays } from '../data/holidays';
import { watch } from '../data/live';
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
    const stop = watch('routine', j => { const r = parseRoutine(j); if (r) setRoutine(r); });
    const id = setInterval(() => setNow(dhakaNow()), 15000);
    return () => { clearInterval(id); stop(); };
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
  const tone = live ? '#37C98B' : next ? (mins(next.start) - mins(now.time) <= 30 ? '#F5B94C' : '#36D9F5') : '#8b7cf6';
  const dismiss = () => { setClosed(key); try { sessionStorage.setItem('cm-spot', key); } catch { /* stays closed until reload */ } };

  const date = picked || now.date;
  const stored = Object.keys(marks).filter(k => k.startsWith(date)).map(k => ({ i: Number(k.slice(-1)), subject: marks[k].subject }));
  const list = [...slotsOn(date).filter(s => date < now.date || s.start <= now.time).filter(s => !stored.some(x => x.i === s.i)), ...stored].sort((a, b) => a.i - b.i);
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
    <section className="glow rounded-3xl border-2 p-6" style={{ ['--glow' as string]: tone, borderColor: tone, background: `linear-gradient(135deg, ${tone}33, transparent)` }}>
      <p className="text-base font-extrabold">{live ? `Live now, ${left(live.end)} left` : next ? `Next class in ${left(next.start)}` : holiday ? `Today is the ${holiday} holiday, so no classes` : !weekday(now.date) ? 'Weekend, no classes' : todays.length ? 'Classes finished for today' : 'No classes today'}</p>
      {(live ?? next) && <><h2 className="my-1 break-words text-4xl font-extrabold">{(live ?? next)!.subject}</h2><p>{info((live ?? next)!)}</p></>}
    </section>
    {!live && !next && todays.length > 0 && <AfterClass key={now.date} date={now.date} classes={todays} marks={marks} onSave={m => { setMarks(m); setError(saveMarks(m) ? '' : 'This browser could not save your attendance.'); }} />}
    <Attendance marks={marks} list={list} date={date} today={now.date} onDate={setPicked} onMark={mark} error={error} />
  </>);
}
