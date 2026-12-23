import { useEffect, useState } from 'react';
import { watch } from './live';

const SOURCES = { routine: 'routine', notices: 'batch', assignments: 'batch', exams: 'batch' } as const;
type Name = keyof typeof SOURCES;
const seen = (n: Name) => { try { const v = localStorage.getItem(`cm-seen-${n}`); return v === null ? null : Number(v); } catch { return null; } };

/** Tabs that have something published since the person last opened them. */
export function useUnread(current: string) {
  const [latest, setLatest] = useState<Partial<Record<Name, number>>>({});
  const [, refresh] = useState(0);
  useEffect(() => {
    const stops = (Object.keys(SOURCES) as Name[]).map(n => watch(n, data => {
      const time = n === 'routine' ? Date.parse(data?.updated) || 0 : Math.max(0, ...(data ?? []).map((x: any) => x.at));
      setLatest(l => ({ ...l, [n]: time }));
    }));
    return () => stops.forEach(stop => stop());
  }, []);
  useEffect(() => {
    for (const [n, time] of Object.entries(latest) as [Name, number][]) {
      if (seen(n) === null || SOURCES[n] === current) try { localStorage.setItem(`cm-seen-${n}`, String(time)); } catch { /* dot returns next visit */ }
    }
    refresh(x => x + 1);
  }, [latest, current]);
  return new Set<string>((Object.entries(latest) as [Name, number][]).filter(([n, time]) => SOURCES[n] !== current && seen(n) !== null && time > seen(n)!).map(([n]) => SOURCES[n]));
}
