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
import PatternsPage from './pages/PatternsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import PublicProfilePage from './pages/PublicProfilePage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import RevisionPage from './pages/RevisionPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import TopBar, { Sidebar } from './components/TopBar.jsx';
import StartPage from './pages/StartPage.jsx';
import Tour from './components/Tour.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import { CONTESTS } from './domain/contests.js';
import { LAST_DAY, idAt, slotOf, todayOf } from './domain/plan.js';
import { PRACTICE } from './domain/practice.js';
import { watchCommunity } from './state/community.js';
import { keepInvitation, takeInvitation, watchGroups } from './state/groups.js';
import { load, useProgress } from './state/progress.js';

// These need the code editor or a lot of text, so they load when they are opened.
const CommunityPage = lazy(() => import('./pages/CommunityPage.jsx'));
const CommunityProblemPage = lazy(() => import('./pages/CommunityProblemPage.jsx'));
const ContributePage = lazy(() => import('./pages/ContributePage.jsx'));
const ContestPage = lazy(() => import('./pages/ContestPage.jsx'));
const DrillPage = lazy(() => import('./pages/DrillPage.jsx'));
const GroupsPage = lazy(() => import('./pages/GroupsPage.jsx'));
const JoinPage = lazy(() => import('./pages/GroupsPage.jsx').then((page) => ({ default: page.JoinPage })));
const GuidePage = lazy(() => import('./pages/GuidePage.jsx'));
const InterviewPage = lazy(() => import('./pages/InterviewPage.jsx'));
const PracticePage = lazy(() => import('./pages/PracticePage.jsx'));
const ScientistsPage = lazy(() => import('./pages/ScientistsPage.jsx'));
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
  const { loginRequired, ownsSite } = useAccount();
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

  useEffect(() => {
    if (!loginRequired) return undefined;
    const invitation = takeInvitation();
    if (invitation) window.location.hash = `#/${invitation}`;
    return watchGroups();
  }, [loginRequired]);

  useEffect(() => watchCommunity(ownsSite), [ownsSite]);

  useLayoutEffect(() => { window.scrollTo(0, 0); }, [path]);

  const community = second === 'new' || third === 'edit' ? <ContributePage key={second} id={second === 'new' ? null : second} />
    : /^\d+$/.test(second ?? '') ? <CommunityProblemPage key={second} id={second} /> : <CommunityPage tab={second} />;
  const pages = { revision: <RevisionPage tab={second} />, solved: <SolvedPage key={second} id={second} />, contests: <ContestsPage />, interview: <InterviewPage />, community, drill: <DrillPage />, design: <DesignPage />, days: <AllDaysPage />, patterns: <PatternsPage />, plan: <SettingsPage opensOrder={second === 'order'} />, start: <StartPage page={Number(second)} />, account: <AccountPage />, feedback: <FeedbackPage />, guide: <GuidePage path={second} feature={third} />, messages: <MessagesPage />, statistics: <StatisticsPage />, scientists: <ScientistsPage key={second} id={second} />, about: <AboutPage />, privacy: <PrivacyPage />, u: <PublicProfilePage key={second} handle={second ?? ''} />, ...(loginRequired && { profile: <ProfilePage />, groups: <GroupsPage id={second} tab={third} />, join: <JoinPage key={second} code={second ?? ''} /> }) };
  const page = day >= 1 && day <= LAST_DAY ? <DayPage day={idAt(progress, day)} tab={tab} step={Number(step)} />
    : contest ? <ContestPage key={contest.number} contest={contest} tab={problem} />
      : first === 'new' && PRACTICE[`n${second}`] ? <PracticePage key={second} problem={PRACTICE[`n${second}`]} />
        : pages[first] ?? <HomePage />;
  const menuPage = contest ? 'contests' : first === 'new' ? (PRACTICE[`n${second}`]?.isInterview ? 'interview' : 'days') : dayPath && day !== slotOf(progress, todayOf(progress)) ? 'days' : dayPath ?? first;
  return (
    <div className="app">
      <TopBar page={menuPage} path={path} />
      <Sidebar page={menuPage} />
      <div className="page"><Suspense fallback={<main className="band"><p className="in">Loading…</p></main>}>{page}</Suspense></div>
      <Tour path={path} />
    </div>
  );
}

export default function App() {
  const path = useHash();
  const { phase, loginRequired, email } = useAccount();
  useEffect(() => { loadAccount(); }, []);
  const isVisitor = phase !== 'loading' && loginRequired && !email;
  useEffect(() => { if (isVisitor && path.startsWith('join/')) keepInvitation(path); }, [isVisitor, path]);
  if (phase === 'loading') return null;
  if (isVisitor) {
    if (path === 'privacy') return <PrivacyPage />;
    if (path === 'about') return <AboutPage />;
    if (path.startsWith('u/')) return <PublicProfilePage key={path} handle={path.slice(2)} />;
    return <WelcomePage form={path} isInvited={path.startsWith('join/')} />;
  }
  return <Site path={path} />; // also when the server did not answer, because the pages then offer to try again
}
