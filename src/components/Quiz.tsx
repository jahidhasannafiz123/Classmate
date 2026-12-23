import { useState } from 'react';
import { Button, Card } from './ui';
import { addXp } from '../data/study';
import { useDeck } from '../data/deck';
export interface Q { q: string; a: string; why: string }
export default function Quiz({ title, items }: { title: string; items: Q[] }) {
  const { index, left, next } = useDeck(`cm-deck-${title}`, items.length);
  const [pick, setPick] = useState('');
  const [score, setScore] = useState(0);
  const { q, a, why } = items[index];
  const opts = [...new Set([a, ...[7, 31, 53, 1, 2].map(k => items[(index + k) % items.length].a)])].slice(0, 4).sort((x, y) => x.localeCompare(y));
  return (<Card><h2 className="font-bold">{title}</h2><p className="text-sm text-muted">Score {score}, {left} of {items.length} left</p><p className="my-3 break-words text-xl font-extrabold">{q}</p>
    <div className="space-y-2">{opts.map(o => <Button key={o} variant={pick && o === a ? 'primary' : pick === o ? 'danger' : 'secondary'} className="w-full break-words" onClick={() => { if (!pick) { setPick(o); if (o === a) { setScore(score + 1); addXp(); } } }}>{o}</Button>)}</div>
    {pick && <><p className="my-3 text-sm">{why}</p><Button onClick={() => { next(); setPick(''); }}>Next</Button></>}</Card>);
}
