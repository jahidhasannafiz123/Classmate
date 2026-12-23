import { Card } from './ui';
import { useAuth } from '../data/cloud';
import { loadMarks } from '../data/attendance';
import { loadXp, streak, type Log } from '../data/study';
export default function ProfileCard() {
  const { user, editor } = useAuth();
  if (!user?.name || !user.reg) return null;
  const marks = Object.values(loadMarks()), got = marks.filter(m => m.present).length;
  let log: Log = {}; try { log = JSON.parse(localStorage.getItem('cm-study') ?? '{}'); } catch { /* none yet */ }
  const missions: Record<string, number> = { m0: 30, m1: 25, m2: 25, m3: 20 };
  const games = loadXp(), xp = games.xp + Object.values(log).flat().reduce((s, id) => s + (missions[id] ?? 0), 0);
  const level = Math.floor(Math.sqrt(xp / 50)) + 1, from = 50 * (level - 1) ** 2, to = 50 * level ** 2;
  const stats = [['Attendance', marks.length ? `${(got / marks.length * 100).toFixed(1)}%` : '–'], ['Attended', `${got}/${marks.length}`], ['Missed', marks.length - got], ['Streak', `${streak(log)} days`], ['Correct answers', games.correct], ['Study days', Object.values(log).filter(x => x.length).length]];
  return (<Card className="overflow-hidden !bg-gradient-to-br from-accent/20 to-surface">
    <div className="flex items-center gap-4"><div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-extrabold text-bg">{user.name.trim()[0].toUpperCase()}</div>
      <div className="min-w-0"><h2 className="break-words text-xl font-extrabold">{user.name}</h2><p className="text-sm text-muted">Reg. {user.reg}<br />Session {user.session}</p>{editor && <span className="text-xs font-bold text-success">Editor</span>}</div></div>
    <div className="mt-4 flex justify-between font-bold"><span>Level {level}</span><span className="text-sm text-muted">{to - xp} XP to level {level + 1}</span></div>
    <progress value={xp - from} max={to - from} aria-label="Level progress" className="h-3 w-full accent-teal" />
    <div className="mt-3 grid grid-cols-3 gap-2 text-center">{stats.map(([l, v]) => <div key={l} className="rounded-xl bg-bg/60 p-2"><b className="block text-lg">{v}</b><span className="text-[11px] text-muted">{l}</span></div>)}</div>
  </Card>);
}
