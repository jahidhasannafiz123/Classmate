import { useEffect, useState } from 'react';
import { Button, Card } from './ui';
import { useAuth } from '../data/cloud';
import { editList, watch } from '../data/live';

export default function Notices({ limit }: { limit?: number }) {
  const { editor } = useAuth();
  const [list, setList] = useState<{ at: number; title: string; urgent: boolean }[]>([]);
  const [title, setTitle] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [note, setNote] = useState('');
  useEffect(() => watch('notices', setList), []);
  const run = (f: (l: any[]) => any[]) => editList('notices', f).then(() => { setTitle(''); setNote(''); }, () => setNote('Could not publish.'));
  return (<Card><h2 className="font-bold">Batch notices</h2>
    {editor && !limit && <div className="mt-2 space-y-2"><textarea aria-label="Notice" placeholder="Write a notice" value={title} onChange={e => setTitle(e.target.value)} className="w-full rounded-xl bg-raised p-3" />
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} />Urgent</label>
      <Button disabled={!title.trim()} onClick={() => run(l => [{ at: Date.now(), title: title.trim(), urgent }, ...l].slice(0, 50))}>Publish</Button></div>}
    {list.slice(0, limit).map(n => <div key={n.at} className={`mt-3 border-l-4 pl-3 ${n.urgent ? 'border-danger' : 'border-accent'}`}>
      <p className="whitespace-pre-wrap">{n.title}</p><small className="text-muted">{new Date(n.at).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' })}</small>
      {editor && !limit && <button className="ml-3 text-sm text-danger" onClick={() => { if (confirm('Delete notice?')) run(l => l.filter(x => x.at !== n.at)); }}>Delete</button>}</div>)}
    {!list.length && <p className="mt-2 text-sm text-muted">No notices yet.</p>}
    {note && <p className="text-sm text-warning">{note}</p>}
  </Card>);
}
