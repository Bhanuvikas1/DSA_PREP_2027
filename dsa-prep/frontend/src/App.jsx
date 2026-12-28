import { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import { loadAccount, useAccount } from './account.js';
import AccountPage from './components/AccountPage.jsx';
import AllDaysPage from './components/AllDaysPage.jsx';
import ContestsPage from './components/ContestsPage.jsx';
import DayPage from './components/DayPage.jsx';
import DesignPage from './components/DesignPage.jsx';
import HomePage from './components/HomePage.jsx';
import PlanPage from './components/PlanPage.jsx';
import PrivacyPage from './components/PrivacyPage.jsx';
import RevisionPage from './components/RevisionPage.jsx';
import Sidebar from './components/Sidebar.jsx';
import StartPage from './components/StartPage.jsx';
import WelcomePage from './components/WelcomePage.jsx';
import { CONTESTS } from './extras.js';
import { LAST_DAY, idAt, slotOf, todayOf } from './plan.js';
import { load, useProgress } from './progress.js';

// These need the code editor or a lot of text, so they load when they are opened.
const ContestPage = lazy(() => import('./components/ContestPage.jsx'));
const DrillPage = lazy(() => import('./components/DrillPage.jsx'));

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return hash.replace(/^#\/?/, '');
}

function Site({ path }) {
  const progress = useProgress();
  const [, dayPath, number, tab, step] = /^(day\/(\d+))(?:\/(\w+))?(?:\/(\d+))?$/.exec(path) ?? [];
  const day = Number(number);
  const [, contestNumber, problem] = /^contest\/(\d+)(?:\/(\d))?$/.exec(path) ?? [];
  const contest = CONTESTS[contestNumber - 1];
  const [first, second] = path.split('/');

  useEffect(() => {
    load();
    // Coming back to the tab picks up a new day and changes made in another tab.
    const back = () => { if (!document.hidden) load(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);

  useLayoutEffect(() => { window.scrollTo(0, 0); }, [path]);

  const pages = { revision: <RevisionPage tab={second} />, contests: <ContestsPage />, drill: <DrillPage />, design: <DesignPage />, days: <AllDaysPage />, plan: <PlanPage />, start: <StartPage page={Number(second)} />, account: <AccountPage />, privacy: <PrivacyPage /> };
  const page = day >= 1 && day <= LAST_DAY ? <DayPage day={idAt(progress, day)} tab={tab} step={Number(step)} />
    : contest ? <ContestPage key={contest.number} contest={contest} tab={problem} />
      : pages[first] ?? <HomePage />;
  return (
    <div className="app">
      <Sidebar page={contest ? 'contests' : dayPath && day !== slotOf(progress, todayOf(progress)) ? 'days' : dayPath ?? first} path={path} />
      <div className="page"><Suspense fallback={<main className="band"><p className="in">Loading…</p></main>}>{page}</Suspense></div>
    </div>
  );
}

export default function App() {
  const path = useHash();
  const { phase, login, name } = useAccount();
  useEffect(() => { loadAccount(); }, []);
  if (phase === 'loading') return null;
  if (login && !name) return path === 'privacy' ? <PrivacyPage /> : <WelcomePage form={path} />;
  return <Site path={path} />; // also when the server did not answer, because the pages then offer to try again
}
