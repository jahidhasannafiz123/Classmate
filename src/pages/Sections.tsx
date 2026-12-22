import { Atom, Users, Moon, Sun } from 'lucide-react';
import { Button, Card, EmptyState } from '../components/ui';
import Backup from '../components/Backup';
import { useTheme } from '../hooks/useTheme';

const Title = ({ children }: { children: string }) => <h1 className="text-3xl font-extrabold tracking-tight">{children}</h1>;

export const Chemistry = () => <><Title>Chemistry</Title><EmptyState icon={Atom} title="Periodic table coming" text="All 118 elements arrive in Stage 5." /></>;
export const Batch = () => <><Title>Batch</Title><EmptyState icon={Users} title="No batch data" text="Announcements and routine approvals arrive in Stage 6." /></>;

export function Profile() {
  const [theme, setTheme] = useTheme();
  return (<><Title>Profile</Title>
    <Card><h2 className="mb-3 font-bold">Appearance</h2>
      <div className="grid grid-cols-2 gap-3">
        {(['dark', 'light'] as const).map(t => (
          <Button key={t} variant={theme === t ? 'primary' : 'secondary'} aria-pressed={theme === t} onClick={() => setTheme(t)} className="flex items-center justify-center gap-2">
            {t === 'dark' ? <Moon size={18} /> : <Sun size={18} />}{t === 'dark' ? 'Dark' : 'Light'}
          </Button>
        ))}
      </div>
    </Card>
    <Backup /></>);
}
