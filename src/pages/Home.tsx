import { BellRing, ClipboardList } from 'lucide-react';
import { EmptyState } from '../components/ui';
import Today from '../components/Today';

const dhaka = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', ...o }).format(new Date());

export default function Home() {
  const hour = Number(dhaka({ hour: '2-digit', hourCycle: 'h23' }));
  const greeting = hour < 5 ? 'Good night' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return (<>
    <header><h1 className="text-3xl font-extrabold tracking-tight">{greeting}</h1>
      <p className="text-muted">{dhaka({ weekday: 'long', day: 'numeric', month: 'long' })}</p></header>
    <Today />
    <EmptyState icon={ClipboardList} title="No deadlines" text="Assignments you add will be listed here." />
    <EmptyState icon={BellRing} title="No notices" text="Official batch announcements will appear here." />
  </>);
}
