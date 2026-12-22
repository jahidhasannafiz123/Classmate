import { useEffect, useState } from 'react';
import { loadShared } from './cloud';
export interface Holiday { from: string; to: string; name: string }
const FIXED: Record<string, string> = { '02-21': 'International Mother Language Day', '03-26': 'Independence Day', '04-14': 'Bengali New Year', '12-16': 'Victory Day' };
export const holidayOn = (list: Holiday[], date: string) => list.find(h => h.from <= date && date <= h.to)?.name ?? FIXED[date.slice(5)];
export const parseHolidays = (x: unknown): Holiday[] | null =>
  Array.isArray(x) && x.every(h => typeof h?.name === 'string' && typeof h?.from === 'string' && typeof h?.to === 'string') ? x : null;
export function usePublishedHolidays() {
  const [state, set] = useState<{ list: Holiday[]; loaded: boolean }>({ list: [], loaded: false });
  useEffect(() => { loadShared('holidays').then(j => { const list = parseHolidays(j); if (list) set({ list, loaded: true }); }).catch(() => {}); }, []);
  return state;
}
