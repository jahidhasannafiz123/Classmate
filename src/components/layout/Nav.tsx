import { useUnread } from '../../data/unread';
import { Gamepad2, Home, CalendarDays, Atom, Users, UserRound } from 'lucide-react';

export const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'routine', label: 'Routine', icon: CalendarDays },
  { id: 'chemistry', label: 'Chemistry', icon: Atom },
  { id: 'fun', label: 'Fun & Tools', icon: Gamepad2 },
  { id: 'batch', label: 'Batch', icon: Users },
  { id: 'profile', label: 'Profile', icon: UserRound },
] as const;
export type Tab = (typeof tabs)[number]['id'];

export const Nav = ({ current }: { current: Tab }) => {
  const unread = useUnread(current);
  return (
  <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-6 border-t border-accent/15 bg-raised/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur md:inset-y-0 md:right-auto md:flex md:w-28 md:flex-col md:justify-center md:gap-2 md:border-r md:border-t-0">
    {tabs.map(({ id, label, icon: Icon }) => (
      <a key={id} href={`#${id}`} aria-current={id === current ? 'page' : undefined}
        className={`relative my-2 flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl whitespace-nowrap text-[10px] font-semibold transition ${id === current ? 'bg-accent/15 text-accent' : 'text-muted'}`}>
        {unread.has(id) && <span role="status" aria-label="New update" className="absolute right-2 top-1 size-2.5 rounded-full bg-danger" />}
        <Icon size={21} aria-hidden />{label}
      </a>
    ))}
  </nav>
);
};
