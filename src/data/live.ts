import { doc, onSnapshot, runTransaction } from 'firebase/firestore';
import { db } from './cloud';

export function watch(name: 'routine' | 'holidays' | 'notices' | 'assignments' | 'exams', cb: (data: any) => void) {
  const file = () => { if (name !== 'routine' && name !== 'holidays') cb([]); else fetch(`./${name}.json`).then(r => r.json()).then(cb).catch(() => {}); };
  if (!db) { file(); return () => {}; }
  return onSnapshot(doc(db, 'shared', name), s => s.exists() ? cb(name === 'routine' ? s.data() : s.data().list) : file(), file);
}

export async function editList(name: string, change: (list: any[]) => any[]) {
  if (!db) throw new Error('not configured');
  const ref = doc(db, 'shared', name);
  await runTransaction(db, async t => { const s = await t.get(ref); t.set(ref, { list: change(s.data()?.list ?? []) }); });
}

