export interface Mark { subject: string; present: boolean }
export type Marks = Record<string, Mark>; // key: "YYYY-MM-DD#slot"
const KEY = 'cm-attendance';

export function parseMarks(x: unknown): Marks | null {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  const ok = Object.entries(x).every(([k, m]: [string, any]) =>
    /^\d{4}-\d{2}-\d{2}#[0-3]$/.test(k) && typeof m?.subject === 'string' && typeof m?.present === 'boolean');
  return ok ? (x as Marks) : null;
}
export const loadMarks = (): Marks => { try { return parseMarks(JSON.parse(localStorage.getItem(KEY) ?? '{}')) ?? {}; } catch { return {}; } };
export const saveMarks = (m: Marks) => { try { localStorage.setItem(KEY, JSON.stringify(m)); return true; } catch { return false; } };
