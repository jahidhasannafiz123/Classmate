import { useEffect, useState } from 'react';
import { doc, onSnapshot, runTransaction } from 'firebase/firestore';
import { Button, Card } from './ui';
import { db, useAuth } from '../data/cloud';
const blank = { id: '', name: '', title: 'Lecturer', area: '', phone: '', email: '' };
type T = typeof blank;
export default function TeacherDirectory() {
  const { editor } = useAuth();
  const [list, setList] = useState<T[]>([]);
  const [q, setQ] = useState('');
  const [form, setForm] = useState<T>(blank);
  const [note, setNote] = useState('');
  useEffect(() => db ? onSnapshot(doc(db, 'shared', 'teachers'), s => setList(s.data()?.list ?? []), () => setNote('Could not load teachers.')) : undefined, []);
  const change = async (f: (l: T[]) => T[]) => {
    if (!db) return;
    const ref = doc(db, 'shared', 'teachers');
    try { await runTransaction(db, async t => { const s = await t.get(ref); t.set(ref, { list: f(s.data()?.list ?? []) }); }); setForm(blank); setNote(''); }
    catch { setNote('Could not save. Check your connection and edit access.'); }
  };
  const field = 'min-h-11 w-full rounded-xl bg-raised px-3';
  return (<>
    <input aria-label="Search teachers" placeholder="Search name or subject" value={q} onChange={e => setQ(e.target.value)} className={field} />
    {list.filter(t => `${t.name} ${t.area}`.toLowerCase().includes(q.toLowerCase())).map(t => <Card key={t.id}><h2 className="font-bold">{t.name}</h2><p className="text-sm text-muted">{t.title}{t.area && `, ${t.area}`}</p>
      <div className="mt-2 flex flex-wrap gap-4 text-accent">{t.phone && <a href={`tel:${t.phone}`}>Call {t.phone}</a>}{t.email && <a href={`mailto:${t.email}`} className="break-all">{t.email}</a>}</div>
      {editor && <div className="mt-2 flex gap-2"><Button variant="secondary" onClick={() => setForm(t)}>Edit</Button><Button variant="danger" onClick={() => { if (confirm('Delete this teacher?')) change(l => l.filter(x => x.id !== t.id)); }}>Delete</Button></div>}</Card>)}
    {!list.length && <p className="text-muted">No teachers added yet.</p>}
    {editor && <Card><h2 className="mb-2 font-bold">{form.id ? 'Edit teacher' : 'Add teacher'}</h2>
      {(['name', 'area', 'phone', 'email'] as const).map(k => <input key={k} aria-label={k} placeholder={k === 'area' ? 'Subject or research area' : k[0].toUpperCase() + k.slice(1)} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} className={`${field} mb-2`} />)}
      <select aria-label="Designation" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className={`${field} mb-2`}>{['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'].map(x => <option key={x}>{x}</option>)}</select>
      <Button disabled={!form.name.trim()} onClick={() => { const t = { ...form, id: form.id || String(Date.now()) }; change(l => [...l.filter(x => x.id !== t.id), t]); }}>Save</Button></Card>}
    {note && <p role="status" className="text-warning">{note}</p>}
  </>);
}
