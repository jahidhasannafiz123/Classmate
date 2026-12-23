import { useState } from 'react';
import Pills from '../components/Pills';
import TeacherDirectory from '../components/TeacherDirectory';
import CgpaCalculator from '../components/CgpaCalculator';
import SharedItems from '../components/SharedItems';
import ProfileCard from '../components/ProfileCard';
import Account from '../components/Account';
import Backup from '../components/Backup';
import Notices from '../components/Notices';
import { Button, Card } from '../components/ui';
import { useTheme } from '../hooks/useTheme';

const Title = ({ children }: { children: string }) => <h1 className="text-3xl font-extrabold">{children}</h1>;
export function Batch() {
  const [tab, setTab] = useState('Notices');
  return <><Title>Batch</Title><Pills items={['Notices', 'Teachers']} value={tab} onChange={setTab} />{tab === 'Notices' ? <><Notices /><SharedItems name="assignments" title="Assignments" checkable /><SharedItems name="exams" title="Exam countdown" /></> : <TeacherDirectory />}</>;
}
export function Profile() {
  const [theme, setTheme] = useTheme();
  return (<><Title>Profile</Title><ProfileCard />
    <Account />
    <Card><Button variant="secondary" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Switch to {theme === 'dark' ? 'light' : 'dark'} theme</Button></Card>
    <CgpaCalculator />
    <Backup /><p className="text-center text-sm text-muted">Ionic 144. Developed by Jahid</p></>);
}
