import { useEffect, useLayoutEffect, useState } from 'react';
import AllDaysPage from './components/AllDaysPage.jsx';
import DayPage from './components/DayPage.jsx';
import DesignPage from './components/DesignPage.jsx';
import RevisionPage from './components/RevisionPage.jsx';
import { LAST_DAY, parseDate, rawToday, todayOf, totals } from './plan.js';
import { load, saveStart, useProgress } from './progress.js';

const PAGES = [['', 'Today'], ['revision', 'Revision'], ['design', 'System design'], ['days', 'All days']];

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
  const { ready, startDate } = progress;
  const t = totals(progress);
  const now = rawToday(progress);
  const wait = 1 - now;
  const figures = [
    wait > 0 ? [wait === 1 ? 'Tomorrow' : `In ${wait} days`, 'day 1 begins'] : [`Day ${Math.min(now, LAST_DAY)}`, `of ${LAST_DAY}`],
    [ready ? `${t.daysDone} / ${t.studyDays}` : '–', 'study days done'],
    [ready ? `${t.solved} / ${t.problems}` : '–', 'problems solved'],
    [ready ? t.behind : '–', t.behind === 1 ? 'day behind' : 'days behind'],
  ];
  return (
    <header className="head band">
      <div className="in">
        <div className="top">
          <h1>90-day interview prep</h1>
          <div className="start">
            <label htmlFor="start">Day 1 is on</label>
            <input type="date" id="start" disabled={!ready} value={startDate} onChange={(e) => e.target.value && saveStart(e.target.value)} />
          </div>
        </div>
        <div className="figs">{figures.map(([value, label]) => <div key={label}><b>{value}</b>{label}</div>)}</div>
        {parseDate(startDate).getDay() !== 1 && (
          <p className="strong">Day 1 is not a Monday, so system design days no longer fall on Saturdays. Moving by whole weeks keeps them there.</p>
        )}
        <p role="status" className="strong">
          {progress.message} {progress.phase === 'failed' && <button className="link" onClick={load}>Try again</button>}
        </p>
        <nav className="pages" aria-label="Pages">
          {PAGES.map(([path, label]) => <a key={path} href={`#/${path}`} aria-current={page === path ? 'page' : undefined}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const progress = useProgress();
  const path = useHash();
  const day = Number(/^day\/(\d+)$/.exec(path)?.[1]);
  const shownDay = day >= 1 && day <= LAST_DAY ? day : todayOf(progress);

  useEffect(() => {
    load();
    // Coming back to the tab picks up a new day and changes made in another tab.
    const back = () => { if (!document.hidden) load(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);

  // A new page starts at its top. On a phone, a day starts below the map.
  useLayoutEffect(() => {
    const target = path.startsWith('day/') && document.querySelector('.day');
    if (target && target.getBoundingClientRect().top + window.scrollY > window.innerHeight) target.scrollIntoView();
    else if (path.startsWith('day/')) window.scrollTo(0, Math.min(window.scrollY, document.querySelector('main').offsetTop));
    else window.scrollTo(0, 0);
  }, [path]);

  const pages = { revision: <RevisionPage />, design: <DesignPage />, days: <AllDaysPage /> };
  return (
    <>
      <Header page={path.startsWith('day/') ? (shownDay === todayOf(progress) ? '' : null) : path} />
      <main className="band"><div className="in">{pages[path] ?? <DayPage day={shownDay} />}</div></main>
    </>
  );
}
