import StudyHeatmap from './StudyHeatmap';
import { Card } from './ui';
import { dayKey, streak, toggle, useStored, type Log } from '../data/study';
const TASKS = [['m0', 'Complete one chapter', 30], ['m1', 'Memorize 10 definitions', 25], ['m2', 'Solve 5 numerical problems', 25], ['m3', 'Revise yesterday’s lesson', 20]] as const;
export default function StudyMission() {
  const [log, setLog] = useStored<Log>('cm-study', {});
  const done = log[dayKey()] ?? [];
  const xp = Object.values(log).flat().reduce((s, id) => s + (TASKS.find(t => t[0] === id)?.[2] ?? 0), 0);
  return (<><Card><div className="flex justify-between font-bold"><h2>Daily study mission</h2><span className="text-warning">🔥 {streak(log)} days, {xp} XP</span></div>
    {TASKS.map(([id, label, p]) => <label key={id} className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5" checked={done.includes(id)} onChange={e => setLog(toggle(log, id, e.target.checked))} /><span className="flex-1">{label}</span><small className="text-accent">+{p} XP</small></label>)}
  </Card><StudyHeatmap log={log} /></>);
}
