import { useState } from 'react';
import { Button, Card } from './ui';
import type { Marks } from '../data/attendance';
/** Shown once today's classes are over: ticked = attended, unticked = absent. */
export default function AfterClass({ date, classes, marks, onSave }: { date: string; classes: { i: number; subject: string }[]; marks: Marks; onSave: (m: Marks) => void }) {
  const [ticks, setTicks] = useState<number[]>(() => classes.filter(c => marks[`${date}#${c.i}`]?.present).map(c => c.i));
  const saved = classes.every(c => marks[`${date}#${c.i}`]);
  return (<Card className="border-2 !border-success/60"><h2 className="text-lg font-extrabold">Classes are over. Which did you attend?</h2>
    {classes.map(c => <label key={c.i} className="mt-2 flex min-h-11 items-center gap-3 rounded-xl bg-raised px-3 font-bold"><input type="checkbox" className="size-5" checked={ticks.includes(c.i)} onChange={e => setTicks(e.target.checked ? [...ticks, c.i] : ticks.filter(x => x !== c.i))} />{c.subject}</label>)}
    <Button className="mt-3 w-full" onClick={() => onSave({ ...marks, ...Object.fromEntries(classes.map(c => [`${date}#${c.i}`, { subject: c.subject, present: ticks.includes(c.i) }])) })}>{saved ? 'Update attendance' : 'Save attendance'}</Button>
    {saved && <p role="status" className="mt-2 text-sm text-success">Saved for today.</p>}</Card>);
}
