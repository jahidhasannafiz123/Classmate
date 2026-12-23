import { useState } from 'react';
import { Button, Card } from './ui';

interface Item { id: number; text: string; date: string; done: boolean }
const load = (k: string): Item[] => { try { const x = JSON.parse(localStorage.getItem(k) ?? '[]'); return Array.isArray(x) ? x : []; } catch { return []; } };
export default function Items({ store, title, dated, checkable }: { store: string; title: string; dated?: boolean; checkable?: boolean }) {
  const [list, setList] = useState(() => load(store));
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const save = (n: Item[]) => { setList(n); try { localStorage.setItem(store, JSON.stringify(n)); } catch { alert('Could not save on this device.'); } };
  const days = (d: string) => { const n = Math.round((Date.parse(d) - Date.parse(new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Dhaka' }).format(new Date()))) / 864e5); return n < 0 ? 'overdue' : n === 0 ? 'today' : `${n} days left`; };
  const field = 'min-h-11 min-w-0 rounded-xl bg-raised px-3';
  return (<Card><h2 className="mb-2 font-bold">{title}</h2>
    <div className="flex flex-wrap gap-2"><input aria-label={title} placeholder="Write here" value={text} onChange={e => setText(e.target.value)} className={`${field} flex-1`} />
      {dated && <input type="date" aria-label="Date" value={date} onChange={e => setDate(e.target.value)} className={field} />}
      <Button disabled={!text.trim() || (dated && !date)} onClick={() => { save([...list, { id: Date.now(), text: text.trim(), date, done: false }]); setText(''); setDate(''); }}>Add</Button></div>
    {[...list].sort((a, b) => Number(a.done) - Number(b.done) || a.date.localeCompare(b.date)).map(i => <div key={i.id} className="mt-3 flex items-center gap-2">
      {checkable && <input type="checkbox" aria-label="Completed" checked={i.done} onChange={() => save(list.map(x => x.id === i.id ? { ...x, done: !x.done } : x))} className="size-5" />}
      <span className={`min-w-0 flex-1 break-words ${i.done ? 'line-through text-muted' : ''}`}>{i.text}{i.date && !i.done && <small className="block text-accent">{i.date}, {days(i.date)}</small>}</span>
      <Button variant="secondary" onClick={() => { if (confirm('Delete this?')) save(list.filter(x => x.id !== i.id)); }}>Delete</Button></div>)}
  </Card>);
}
