import { useState } from 'react';
import { publish, useAuth } from '../data/cloud';
import { Button, Card } from './ui';
import { holidayOn, parseHolidays, usePublishedHolidays, type Holiday } from '../data/holidays';

const KEY = 'cm-holiday-draft';
const load = () => { try { return parseHolidays(JSON.parse(localStorage.getItem(KEY) ?? 'null')); } catch { return null; } };
const pad = (n: number) => String(n).padStart(2, '0');

export default function Holidays() {
  const { editor } = useAuth();
  const published = usePublishedHolidays();
  const [draft, setDraft] = useState(load);
  const [month, setMonth] = useState(() => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Dhaka' }).format(new Date()).slice(0, 7));
  const [form, setForm] = useState({ from: '', to: '', name: '' });
  const [note, setNote] = useState('');
  const list = (editor && draft) || published.list;
  const save = (next: Holiday[] | null) => { setDraft(next); try { next ? localStorage.setItem(KEY, JSON.stringify(next)) : localStorage.removeItem(KEY); } catch { setNote('Draft could not be saved on this device.'); } };
  const [y, m] = month.split('-').map(Number);
  const shift = (d: number) => setMonth(new Date(Date.UTC(y, m - 1 + d, 1)).toISOString().slice(0, 7));
  const add = () => {
    const to = form.to || form.from;
    if (!published.loaded) return setNote('Open the app online first.');
    if (!form.name.trim() || !form.from || to < form.from) return setNote('Add a name and a valid date range.');
    save([...list, { from: form.from, to, name: form.name.trim() }].sort((a, b) => a.from.localeCompare(b.from)));
    setForm({ from: '', to: '', name: '' }); setNote('');
  };
  const send = async () => {
    try {
      await publish('holidays', c => JSON.stringify(c.list) === JSON.stringify(published.list), { list });
      save(null); setNote('Published. Reload to confirm.');
    } catch { setNote('Could not publish. Reload, check your connection and try again.'); }
  };
  const field = 'min-h-11 w-full min-w-0 rounded-xl border border-accent/20 bg-raised px-3';
  return (<Card>
    <h2 className="mb-2 text-xl font-bold">Holiday calendar</h2>
    <div className="flex items-center justify-between"><Button variant="secondary" aria-label="Previous month" onClick={() => shift(-1)}>‹</Button><b>{month}</b><Button variant="secondary" aria-label="Next month" onClick={() => shift(1)}>›</Button></div>
    <div className="my-3 grid grid-cols-7 gap-1 text-center text-sm">
      {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <span key={d} className="text-muted">{d}</span>)}
      {Array.from({ length: new Date(Date.UTC(y, m - 1, 1)).getUTCDay() }, (_, i) => <span key={'b' + i} />)}
      {Array.from({ length: new Date(Date.UTC(y, m, 0)).getUTCDate() }, (_, i) => { const date = `${month}-${pad(i + 1)}`, h = holidayOn(list, date);
        return <button key={date} title={h} aria-label={h ? `${date}, ${h}` : date} onClick={() => { setForm({ ...form, from: date, to: date }); setNote(h ?? ''); }} className={`min-h-9 rounded-lg ${h ? 'bg-danger font-bold text-[#080D1A]' : 'bg-raised'}`}>{i + 1}</button>; })}
    </div>
    {note && <p role="status" className="mb-2 text-sm text-warning">{note}</p>}
    {editor && <details><summary className="cursor-pointer font-bold text-accent">Add or remove holidays (editors)</summary>
      <div className="mt-3 space-y-2">
        <input aria-label="Holiday name" placeholder="Holiday name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={field} />
        {(['from', 'to'] as const).map(k => <label key={k} className="block text-sm text-muted">{k === 'from' ? 'From' : 'To'}<input type="date" value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} className={field} /></label>)}
        <Button onClick={add}>Add holiday</Button>
        {list.map((h, i) => <div key={i} className="flex items-center gap-2 text-sm"><span className="flex-1">{h.name}: {h.from}{h.to !== h.from && ` to ${h.to}`}</span><Button variant="secondary" onClick={() => save(list.filter((_, j) => j !== i))}>Remove</Button></div>)}
        {draft && <><p className="text-sm">Unpublished changes, visible only to you.</p><div className="flex gap-2"><Button onClick={send}>Publish</Button><Button variant="secondary" onClick={() => save(null)}>Discard</Button></div></>}
      </div></details>}
  </Card>);
}
