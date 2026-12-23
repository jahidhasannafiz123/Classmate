import { Card } from './ui';
import { dayKey, type Log } from '../data/study';
export default function StudyHeatmap({ log }: { log: Log }) {
  return (<Card><h2 className="mb-3 font-bold">Last 12 weeks</h2><div className="grid w-max grid-flow-col grid-rows-7 gap-1">
    {Array.from({ length: 84 }, (_, i) => { const d = dayKey(83 - i), n = log[d]?.length ?? 0; return <span key={d} role="img" aria-label={`${d}: ${n} completed`} title={`${d}: ${n}`} className="size-4 rounded bg-teal" style={{ opacity: n ? Math.min(1, 0.3 + n * 0.2) : 0.12 }} />; })}
  </div></Card>);
}
