import { useEffect, useState } from 'react';
import { Button, Card } from '../components/ui';
import Items from '../components/Items';

function Focus() {
  const [mins, setMins] = useState(25);
  const [end, setEnd] = useState(0);
  const [left, setLeft] = useState(25 * 60);
  useEffect(() => { if (!end) return; const id = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) setEnd(0); }, 250); return () => clearInterval(id); }, [end]);
  const set = (m: number) => { setMins(m); setEnd(0); setLeft(m * 60); };
  return (<Card className="text-center"><h2 className="font-bold">Focus timer</h2>
    <p className="my-3 text-6xl font-extrabold tabular-nums">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
    <div className="mb-3 flex justify-center gap-2">{[25, 5, 15].map(m => <Button key={m} variant={mins === m ? 'primary' : 'secondary'} onClick={() => set(m)}>{m} min</Button>)}</div>
    <Button onClick={() => setEnd(end ? 0 : Date.now() + (left || mins * 60) * 1000)}>{end ? 'Pause' : 'Start'}</Button></Card>);
}
export default () => (<><h1 className="text-3xl font-extrabold">Study tools</h1>
  <Items store="cm-assignments" title="Assignments" dated checkable /><Items store="cm-exams" title="Exam countdown" dated />
  <Focus /><Items store="cm-notes" title="Private notes" /></>);
