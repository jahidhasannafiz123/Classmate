import { useEffect, useState } from 'react';
import { initializeApp } from 'firebase/app';
import { doc, getDoc, initializeFirestore, onSnapshot, persistentLocalCache, runTransaction, setDoc } from 'firebase/firestore';
import { firebaseConfig } from '../firebaseConfig';

export const configured = Boolean(firebaseConfig.apiKey);
const app = configured ? initializeApp(firebaseConfig) : null;
export const db = app ? initializeFirestore(app, { localCache: persistentLocalCache() }) : null;

// Allowed editor Registration Numbers (add more inside quotes separated by commas)
const EDITOR_REGS = [
  '22228120604',
  '22228120607',
  '22228120605',
  '22228120600',
];

export interface StudentProfile {
  name: string;
  reg: string;
  session: string;
}

const STORAGE_KEY = 'classmate_student_profile';
const AUTH_EVENT = 'classmate-auth-change';

export function getStoredProfile(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function signInStudent(profile: StudentProfile) {
  const clean: StudentProfile = {
    name: profile.name.trim(),
    reg: profile.reg.trim(),
    session: profile.session.trim() || '2022-2023',
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  window.dispatchEvent(new Event(AUTH_EVENT));
  if (db) {
    try {
      await setDoc(doc(db, 'users', clean.reg), { ...clean, updatedAt: Date.now() }, { merge: true });
    } catch { /* offline or pending sync */ }
  }
}

export function signOutStudent() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

/** Cloud copy if there is one, otherwise the file shipped with the app. */
export async function loadShared(name: 'routine' | 'holidays'): Promise<any> {
  if (db) {
    try {
      const s = await getDoc(doc(db, 'shared', name));
      if (s.exists()) return name === 'holidays' ? s.data().list : s.data();
    } catch { /* offline with nothing cached */ }
  }
  return (await fetch(`./${name}.json`, { cache: 'no-store' })).json();
}

/** Real-time listener so routine/holiday edits sync live across all devices. */
export function subscribeShared(name: 'routine' | 'holidays', onUpdate: (data: any) => void) {
  if (!db) return () => {};
  return onSnapshot(doc(db, 'shared', name), s => {
    if (s.exists()) {
      onUpdate(name === 'holidays' ? s.data().list : s.data());
    }
  }, () => {});
}

/** Writes only if nobody else published since `unchanged` was read. */
export async function publish(name: string, unchanged: (current: any) => boolean, data: object) {
  if (!db) throw new Error('not configured');
  const ref = doc(db, 'shared', name);
  await runTransaction(db, async t => {
    const s = await t.get(ref);
    if (s.exists() && !unchanged(s.data())) throw new Error('conflict');
    t.set(ref, data);
  });
}

export function useAuth() {
  const [user, setUser] = useState<StudentProfile | null>(() => getStoredProfile());

  useEffect(() => {
    const sync = () => setUser(getStoredProfile());
    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const editor = Boolean(user && EDITOR_REGS.includes(user.reg.trim()));
  return { user, editor };
}