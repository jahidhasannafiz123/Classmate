import { useEffect, useState } from 'react';
export type Log = Record<string, string[]>; // Dhaka date -> completed ids
export const dayKey = (ago = 0) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Dhaka' }).format(new Date(Date.now() - ago * 864e5));
export function useStored<T>(key: string, start: T) {
  const [v, set] = useState<T>(() => { try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? start; } catch { return start; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ } }, [key, v]);
  return [v, set] as const;
}
export const toggle = (log: Log, id: string, on: boolean): Log => {
  const d = dayKey(), rest = (log[d] ?? []).filter(x => x !== id);
  return { ...log, [d]: on ? [...rest, id] : rest };
};
export function streak(log: Log) {
  let i = log[dayKey()]?.length ? 0 : 1, n = 0;
  while (log[dayKey(i)]?.length) { n++; i++; }
  return n;
}
export const loadXp = (): { xp: number; correct: number } => { try { return JSON.parse(localStorage.getItem('cm-xp') ?? '') ?? { xp: 0, correct: 0 }; } catch { return { xp: 0, correct: 0 }; } };
export const addXp = (points = 10) => { const v = loadXp(); try { localStorage.setItem('cm-xp', JSON.stringify({ xp: v.xp + points, correct: v.correct + 1 })); } catch { /* storage unavailable */ } };
