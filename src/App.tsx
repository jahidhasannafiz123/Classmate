import { useEffect, useState } from 'react';
import { Nav, tabs, type Tab } from './components/layout/Nav';
import Chemistry from './pages/Chemistry';
import Home from './pages/Home';
import Routine from './pages/Routine';
import { Batch, Profile } from './pages/Sections';

const pages = { home: Home, routine: Routine, chemistry: Chemistry, batch: Batch, profile: Profile };
const read = (): Tab => tabs.find(t => '#' + t.id === location.hash)?.id ?? 'home';

export default function App() {
  const [tab, setTab] = useState<Tab>(read);
  useEffect(() => {
    const on = () => { setTab(read()); scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const Page = pages[tab];
  return (<>
    <main className="mx-auto max-w-xl space-y-5 px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))] md:pb-10"><Page /></main>
    <Nav current={tab} />
  </>);
}
