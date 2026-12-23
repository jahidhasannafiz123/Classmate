import StudyMission from '../components/StudyMission';
import FocusTimer from '../components/FocusTimer';
import Today from '../components/Today';
import Notices from '../components/Notices';

export default function Home() {
  const d = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', ...o }).format(new Date());
  const h = Number(d({ hour: '2-digit', hourCycle: 'h23' }));
  return (<>
    <header><p className="font-extrabold text-accent">Ionic 144</p><h1 className="text-3xl font-extrabold">{h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'}</h1>
      <p className="text-muted">{d({ weekday: 'long', day: 'numeric', month: 'long' })}</p></header>
    <Today />
    <FocusTimer />
    <StudyMission />
    <Notices limit={3} />
    <p className="text-center text-sm text-muted">Developed by Jahid</p>
  </>);
}
