import { useEffect, useState } from 'react';
import { Button, Card } from './ui';
import { useAuth } from '../data/cloud';
import { editList, watch } from '../data/live';
import { dayKey, useStored } from '../data/study';

interface Item { at: number; text: string; date: string }
export default function SharedItems({ name, title, checkable }: { name: 'assignments' | 'exams'; title: string; checkable?: boolean }) {
  const { editor } = useAuth();
  const [list, setList] = useState<Item[]>([]);
  const [done, setDone] = useStored<number[]>(`cm-done-${name}`, []);
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  useEffect(() => watch(name, setList), [name]);
  const run = (f: (l: any[]) => any[]) => editList(name, f).then(() => { setText(''); setDate(''); setNote(''); }, () => setNote('Could not publish. Check your connection and edit access.'));
  const left = (d: string) => { const n = Math.round((Date.parse(d) - Date.parse(dayKey())) / 864e5); return n < 0 ? 'date passed' : n === 0 ? 'today' : `${n} days left`; };
  const field = 'min-h-11 min-w-0 rounded-xl bg-raised px-3';
  return (<Card><h2 className="font-bold">{title}</h2>
    {editor && <div className="mt-2 flex flex-wrap gap-2">
      <input aria-label={title} placeholder="Subject and details" value={text} onChange={e => setText(e.target.value)} className={`${field} flex-1`} />
      <input type="date" aria-label="Date" value={date} onChange={e => setDate(e.target.value)} className={field} />
      <Button disabled={!text.trim() || !date} onClick={() => run(l => [...l, { at: Date.now(), text: text.trim(), date }].slice(-100))}>Publish</Button></div>}
    {[...list].sort((a, b) => a.date.localeCompare(b.date)).map(i => <div key={i.at} className="mt-3 flex items-center gap-3">
      {checkable && <input type="checkbox" className="size-5" aria-label="I have completed this" checked={done.includes(i.at)} onChange={e => setDone(e.target.checked ? [...done, i.at] : done.filter(x => x !== i.at))} />}
      <span className={`min-w-0 flex-1 break-words ${checkable && done.includes(i.at) ? 'text-muted line-through' : ''}`}>{i.text}<small className="block text-accent">{i.date}, {left(i.date)}</small></span>
      {editor && <Button variant="secondary" onClick={() => { if (confirm('Delete this for everyone?')) run(l => l.filter(x => x.at !== i.at)); }}>Delete</Button>}</div>)}
    {!list.length && <p className="mt-2 text-sm text-muted">Nothing added yet.</p>}
    {note && <p role="status" className="mt-2 text-sm text-warning">{note}</p>}
  </Card>);
}
