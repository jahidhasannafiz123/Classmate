import { useEffect, useState } from 'react';
import { loadShared, publish, useAuth } from '../data/cloud';
import Holidays from '../components/Holidays';
import { Button, Card } from '../components/ui';
import { DAYS, emptyRoutine, parseRoutine, problems, type Day, type Routine as Data, type Slot } from '../data/routine';

const KEY = 'cm-routine-draft';
const loadDraft = () => { try { return parseRoutine(JSON.parse(localStorage.getItem(KEY) ?? 'null')); } catch { return null; } };
const today = () => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', weekday: 'long' }).format(new Date());
const time = (t: string) => { if (!t) return ''; const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const input = 'min-h-11 w-full min-w-0 rounded-xl border border-accent/20 bg-raised px-3 text-base';

export default function Routine() {
  const { editor } = useAuth();
  const [day, setDay] = useState<Day>(() => DAYS.find(d => d === today()) ?? 'Sunday');
  const [published, setPublished] = useState<Data>(emptyRoutine);
  const [draft, setDraft] = useState<Data | null>(loadDraft);
  const [editing, setEditing] = useState(false);
  const [old, setOld] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    loadShared('routine').then(j => {
      const r = parseRoutine(j);
      if (r) { setPublished(r); setLoaded(true); if (JSON.stringify(loadDraft()?.days) === JSON.stringify(r.days)) save(null); } else setNote('The published routine file has an error. Ask an editor to fix it.');
    }).catch(() => setNote('Could not load the published routine. Check your connection.'));
  }, []);

  const data = old && published.previous ? published.previous : (editor && draft) || published;
  const save = (next: Data | null) => {
    setDraft(next);
    try { next ? localStorage.setItem(KEY, JSON.stringify(next)) : localStorage.removeItem(KEY); }
    catch { setNote('This browser cannot save drafts. Copy your changes before leaving.'); }
  };
  const change = (i: number, key: keyof Slot, value: string) => {
    setNote('');
    save({ ...data, days: { ...data.days, [day]: data.days[day].map((s, j) => j === i ? { ...s, [key]: value } : s) } });
  };
  const send = async () => {
    const errors = problems(data);
    if (errors.length) return setNote(errors.join(' '));
    if (!loaded) return setNote('Connect to the internet and reopen the app first.');
    const next = { days: data.days, updated: new Date().toISOString(), previous: published.updated ? { updated: published.updated, days: published.days } : null };
    try {
      await publish('routine', c => c.updated === published.updated, next);
      setPublished(next); save(null); setEditing(false); setNote('Published.');
    } catch (e: any) { setNote(e.message === 'conflict' ? 'Someone else published first. Copy your changes down, then reload.' : 'Could not publish. Check your connection and edit access.'); }
  };
  const stale = draft && draft.updated !== published.updated && published.updated;

  return (<>
    <div className="flex items-center justify-between">
      <h1 className="text-3xl font-extrabold tracking-tight">Routine</h1>
      {editor && <Button variant="secondary" onClick={() => { setOld(false); setEditing(!editing); }}>{editing ? 'Done' : 'Edit'}</Button>}
    </div>
    <div className="grid grid-cols-5 gap-2">
      {DAYS.map(d => <Button key={d} aria-pressed={d === day} variant={d === day ? 'primary' : 'secondary'} className="!px-0 text-sm" onClick={() => setDay(d)}>{d.slice(0, 3)}</Button>)}
    </div>
    {published.previous && !editing && <Button variant="secondary" aria-pressed={old} onClick={() => setOld(!old)}>{old ? 'Back to latest routine' : 'View previous routine'}</Button>}
    {editor && draft && !old && <Card><p className="text-sm">You’re seeing your unpublished draft. Classmates can’t see these changes.</p>
      {stale && <p className="mt-2 text-sm text-warning">A newer routine has been published. Discard this draft before editing, or you may overwrite it.</p>}
      <div className="mt-3 flex gap-3"><Button onClick={send}>Publish</Button>
        <Button variant="secondary" onClick={() => { if (confirm('Discard your draft?')) { save(null); setNote(''); } }}>Discard draft</Button></div></Card>}
    {note && <p role="status" className="text-sm text-warning">{note}</p>}
    {data.days[day].map((s, i) => (
      <Card key={`${day}-${i}`}>
        {editing && editor ? (<fieldset className="grid grid-cols-2 gap-3">
          <legend className="mb-3 font-bold">Class {i + 1}</legend>
          {(['subject', 'teacher', 'room'] as const).map(k => <input key={k} aria-label={k} placeholder={k === 'room' ? 'Room (optional)' : k[0].toUpperCase() + k.slice(1)} value={s[k]} onChange={e => change(i, k, e.target.value)} className={`${input} col-span-2`} />)}
          {(['start', 'end'] as const).map(k => <label key={k} className="text-sm text-muted">{k === 'start' ? 'Starts' : 'Ends'}<input type="time" value={s[k]} onChange={e => change(i, k, e.target.value)} className={`${input} text-ink`} /></label>)}
          <Button variant="danger" className="col-span-2" onClick={() => {
            if (confirm('Empty this class?')) save({ ...data, days: { ...data.days,
              [day]: data.days[day].map((x, j) => j === i
                ? { subject: '', teacher: '', room: '', start: '', end: '' } : x) } });
          }}>Empty this class</Button>
        </fieldset>) : s.subject ? (<>
          <p className="text-sm font-semibold text-accent">{time(s.start)} to {time(s.end)}</p>
          <h2 className="text-xl font-extrabold">{s.subject}</h2>
          <p className="text-sm text-muted">{s.teacher}{s.room && `, room ${s.room}`}</p>
        </>) : <p className="text-muted">Class {i + 1} not added yet</p>}
      </Card>
    ))}
    <Holidays />
  </>);
}