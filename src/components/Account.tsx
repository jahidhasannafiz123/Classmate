import { useEffect, useState } from 'react';
import { Button, Card } from './ui';
import { configured, signInStudent, signOutStudent, useAuth } from '../data/cloud';

const blank = { name: '', reg: '', session: '2022-2023' };
const labels = {
  name: 'Full name',
  reg: 'Registration Number',
  session: 'Session',
};
type Key = keyof typeof blank;

export default function Account() {
  const { user, editor } = useAuth();
  const [form, setForm] = useState(blank);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        reg: user.reg || '',
        session: user.session || '2022-2023',
      });
    } else {
      setForm(blank);
    }
  }, [user]);

  if (!configured) {
    return (
      <Card>
        <h2 className="font-bold">Account</h2>
        <p className="text-sm text-muted">Firebase isn’t set up yet. Check src/firebaseConfig.ts.</p>
      </Card>
    );
  }

  const submit = async () => {
    if (!form.name.trim() || !form.reg.trim() || !form.session.trim()) {
      return setNote('Enter your Full name, Registration Number, and Session.');
    }
    setBusy(true);
    setNote('');
    try {
      await signInStudent(form);
      setNote(user ? 'Profile updated.' : 'Signed in.');
    } catch {
      setNote('Could not save. Check your connection and try again.');
    }
    setBusy(false);
  };

  const keys: Key[] = ['name', 'reg', 'session'];

  return (
    <Card>
      <h2 className="mb-3 font-bold">{user ? 'Your profile' : 'Student Sign In'}</h2>
      {keys.map(k => (
        <label key={k} className="mb-2 block text-sm text-muted">
          {labels[k]}
          <input
            type="text"
            value={form[k]}
            onChange={e => setForm({ ...form, [k]: e.target.value })}
            className="min-h-11 w-full rounded-xl border border-accent/20 bg-raised px-3 text-base text-ink"
          />
        </label>
      ))}
      <div className="flex flex-wrap gap-2">
        <Button onClick={submit} disabled={busy}>
          {user ? 'Save profile' : 'Continue'}
        </Button>
        {user && (
          <Button
            variant="secondary"
            onClick={() => {
              signOutStudent();
              setNote('');
            }}
          >
            Sign out
          </Button>
        )}
      </div>
      {note && <p role="status" className="mt-2 text-sm text-warning">{note}</p>}
      {user && (
        <p className="mt-3 text-xs text-muted">
          {editor ? 'Editor access enabled.' : 'View only.'} Reg: {user.reg} • Session: {user.session}
        </p>
      )}
    </Card>
  );
}