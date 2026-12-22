export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'] as const;
export type Day = (typeof DAYS)[number];
export interface Slot { subject: string; teacher: string; room: string; start: string; end: string }
export interface Routine { updated: string | null; days: Record<Day, Slot[]>; previous?: Routine | null }

const blank = (): Slot => ({ subject: '', teacher: '', room: '', start: '', end: '' });
export const emptyRoutine = (): Routine => ({
  updated: null,
  days: Object.fromEntries(DAYS.map(d => [d, [blank(), blank(), blank(), blank()]])) as Record<Day, Slot[]>,
});

/** Returns a clean routine, or null if the data has the wrong shape. */
export function parseRoutine(x: any): Routine | null {
  const ok = DAYS.every(d => Array.isArray(x?.days?.[d]) && x.days[d].length === 4 &&
    x.days[d].every((s: any) => Object.keys(blank()).every(k => typeof s?.[k] === 'string')));
  return ok ? { updated: typeof x.updated === 'string' ? x.updated : null, days: x.days, previous: x.previous ? parseRoutine({ ...x.previous, previous: null }) : null } : null;
}

export function problems(r: Routine): string[] {
  return DAYS.flatMap(d => {
    const out: string[] = [];
    r.days[d].forEach((s, i) => {
      if (!Object.values(s).some(v => v.trim())) return;
      const at = `${d}, class ${i + 1}`;
      if (!s.subject.trim() || !s.teacher.trim() || !s.start || !s.end) out.push(`${at}: add subject, teacher, start and end time.`);
      else if (s.end <= s.start) out.push(`${at}: end time must be after start time.`);
      else if (r.days[d].some((o, j) => j < i && o.start < s.end && s.start < o.end)) out.push(`${at}: time overlaps an earlier class.`);
    });
    return out;
  });
}
