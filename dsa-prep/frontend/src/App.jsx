import { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import { loadAccount, useAccount } from './state/account.js';
import AboutPage from './pages/AboutPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import AllDaysPage from './pages/AllDaysPage.jsx';
import ContestsPage from './pages/ContestsPage.jsx';
import DayPage from './pages/DayPage.jsx';
import DesignPage from './pages/DesignPage.jsx';
import FeedbackPage from './pages/FeedbackPage.jsx';
import HomePage from './pages/HomePage.jsx';
import MessagesPage from './pages/MessagesPage.jsx';
import PlanPage from './pages/PlanPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import PublicProfilePage from './pages/PublicProfilePage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import RevisionPage from './pages/RevisionPage.jsx';
import Sidebar from './components/Sidebar.jsx';
import StartPage from './pages/StartPage.jsx';
import Tour from './components/Tour.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import { CONTESTS } from './domain/contests.js';
import { LAST_DAY, idAt, slotOf, todayOf } from './domain/plan.js';
import { load, useProgress } from './state/progress.js';

// These need the code editor or a lot of text, so they load when they are opened.
const ContestPage = lazy(() => import('./pages/ContestPage.jsx'));
const DrillPage = lazy(() => import('./pages/DrillPage.jsx'));
const GuidePage = lazy(() => import('./pages/GuidePage.jsx'));
const StatisticsPage = lazy(() => import('./pages/StatisticsPage.jsx'));
const SolvedPage = lazy(() => import('./pages/SolvedPage.jsx'));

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
  const { loginRequired } = useAccount();
  const progress = useProgress();
  const [, dayPath, number, tab, step] = /^(day\/(\d+))(?:\/(\w+))?(?:\/(\d+))?$/.exec(path) ?? [];
  const day = Number(number);
  const [, contestNumber, problem] = /^contest\/(\d+)(?:\/(\d))?$/.exec(path) ?? [];
  const contest = CONTESTS[contestNumber - 1];
  const [first, second, third] = path.split('/');

  useEffect(() => {
    load();
    // Coming back to the tab picks up a new day and changes made in another tab.
    const back = () => { if (!document.hidden) load(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);

  useLayoutEffect(() => { window.scrollTo(0, 0); }, [path]);

  const pages = { revision: <RevisionPage tab={second} />, solved: <SolvedPage key={second} id={second} />, contests: <ContestsPage />, drill: <DrillPage />, design: <DesignPage />, days: <AllDaysPage />, plan: <PlanPage tab={second} />, start: <StartPage page={Number(second)} />, account: <AccountPage />, feedback: <FeedbackPage />, guide: <GuidePage path={second} feature={third} />, messages: <MessagesPage />, statistics: <StatisticsPage />, about: <AboutPage />, privacy: <PrivacyPage />, u: <PublicProfilePage key={second} handle={second ?? ''} />, ...(loginRequired && { profile: <ProfilePage /> }) };
  const page = day >= 1 && day <= LAST_DAY ? <DayPage day={idAt(progress, day)} tab={tab} step={Number(step)} />
    : contest ? <ContestPage key={contest.number} contest={contest} tab={problem} />
      : pages[first] ?? <HomePage />;
  return (
    <div className="app">
      <Sidebar page={contest ? 'contests' : dayPath && day !== slotOf(progress, todayOf(progress)) ? 'days' : dayPath ?? first} path={path} />
      <div className="page"><Suspense fallback={<main className="band"><p className="in">Loading…</p></main>}>{page}</Suspense></div>
      <Tour path={path} />
    </div>
  );
}

export default function App() {
  const path = useHash();
  const { phase, loginRequired, email } = useAccount();
  useEffect(() => { loadAccount(); }, []);
  if (phase === 'loading') return null;
  if (loginRequired && !email) {
    if (path === 'privacy') return <PrivacyPage />;
    if (path === 'about') return <AboutPage />;
    if (path.startsWith('u/')) return <PublicProfilePage key={path} handle={path.slice(2)} />;
    return <WelcomePage form={path} />;
  }
  return <Site path={path} />; // also when the server did not answer, because the pages then offer to try again
}
