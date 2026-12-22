import { useState } from 'react';
import { Card } from './ui';
import { loadMarks, parseMarks, saveMarks } from '../data/attendance';

export default function Backup() {
  const [note, setNote] = useState('');
  const href = 'data:application/json,' + encodeURIComponent(JSON.stringify({ version: 1, attendance: loadMarks() }));
  const restore = async (file?: File) => {
    if (!file) return;
    try {
      const m = parseMarks(JSON.parse(await file.text()).attendance);
      if (!m) throw 0;
      if (!confirm('Replace the attendance on this device with this backup?')) return;
      setNote(saveMarks(m) ? 'Backup restored.' : 'This browser could not save the backup.');
    } catch { setNote('That file is not a ClassMate backup.'); }
  };
  return (<Card><h2 className="font-bold">Attendance backup</h2>
    <a href={href} download="classmate-backup.json" className="my-3 block font-bold text-accent underline">Download backup</a>
    <label className="block text-sm">Restore from a backup<input type="file" accept=".json,application/json" onChange={e => restore(e.target.files?.[0])} className="mt-1 block w-full" /></label>
    {note && <p role="status" className="mt-2 text-sm">{note}</p>}
  </Card>);
}
