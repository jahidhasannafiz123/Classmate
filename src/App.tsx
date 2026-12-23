import { useEffect, useState } from 'react';
import { Nav, tabs } from './components/layout/Nav';
import Chemistry from './pages/Chemistry';
import DynamicBackdrop from './components/DynamicBackdrop';
import Fun from './pages/Fun';
import Home from './pages/Home';
import Tools from './pages/Tools';
import Routine from './pages/Routine';
import { Batch, Profile } from './pages/Sections';

const pages = { home: Home, routine: Routine, chemistry: Chemistry, batch: Batch, profile: Profile, tools: Tools, fun: Fun };
type Route = keyof typeof pages;
const read = (): Route => location.hash === '#tools' ? 'tools' : tabs.find(t => '#' + t.id === location.hash)?.id ?? 'home';

export default function App() {
  const [tab, setTab] = useState<Route>(read);
  useEffect(() => {
    const on = () => { setTab(read()); scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const Page = pages[tab];
  return (<>
    <DynamicBackdrop />
    <main className="mx-auto max-w-xl space-y-5 px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))] md:pb-10"><Page /></main>
    <Nav current={tab === 'tools' ? 'home' : tab} />
  </>);
}
