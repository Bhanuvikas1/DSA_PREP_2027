import { useEffect, useLayoutEffect, useState } from 'react';
import AllDaysPage from './components/AllDaysPage.jsx';
import DayPage from './components/DayPage.jsx';
import DesignPage from './components/DesignPage.jsx';
import HomePage from './components/HomePage.jsx';
import PlanPage from './components/PlanPage.jsx';
import RevisionPage from './components/RevisionPage.jsx';
import { LAST_DAY, idAt, slotOf, todayOf } from './plan.js';
import { load, useProgress } from './progress.js';

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return hash.replace(/^#\/?/, '');
}

function Header({ page }) {
  const progress = useProgress();
  const today = `day/${slotOf(progress, todayOf(progress))}`;
  const pages = [['', 'Home'], [today, 'Today'], ['revision', 'Revision'], ['design', 'System design'], ['days', 'All days'], ['plan', 'My order']];
  return (
    <header className="head">
      <div className="in">
        <h1><a href="#/">100-day interview prep</a></h1>
        <nav className="pages" aria-label="Pages">
          {pages.map(([path, label]) => <a key={label} href={`#/${path}`} aria-current={page === path ? 'page' : undefined}>{label}</a>)}
        </nav>
        <p role="status">
          {progress.message} {progress.phase === 'failed' && <button className="link" onClick={load}>Try again</button>}
        </p>
      </div>
    </header>
  );
}

export default function App() {
  const path = useHash();
  const progress = useProgress();
  const [, dayPath, number, tab] = /^(day\/(\d+))(?:\/(\w+))?$/.exec(path) ?? [];
  const day = Number(number);

  useEffect(() => {
    load();
    // Coming back to the tab picks up a new day and changes made in another tab.
    const back = () => { if (!document.hidden) load(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);

  useLayoutEffect(() => { window.scrollTo(0, 0); }, [path]);

  const pages = { revision: <RevisionPage />, design: <DesignPage />, days: <AllDaysPage />, plan: <PlanPage /> };
  const page = day >= 1 && day <= LAST_DAY ? <DayPage day={idAt(progress, day)} tab={tab} /> : pages[path] ?? <HomePage />;
  return (
    <>
      <Header page={dayPath ?? path} />
      {page}
    </>
  );
}
