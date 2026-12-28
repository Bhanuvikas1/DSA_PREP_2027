import { useEffect, useState } from 'react';
import { fetchStatistics } from '../api/site.js';
import Banner from '../components/Banner.jsx';
import DailyChart from '../components/DailyChart.jsx';
import { checkServer, formatSize, timeAgo } from '../domain/health.js';
import { useAccount } from '../state/account.js';

function Tile({ value, label, note }) {
  return (
    <div className="card">
      <h3><b>{value}</b> {label}</h3>
      {note && <p>{note}</p>}
    </div>
  );
}

function Usage({ usage }) {
  return (
    <section className="figures" aria-label="Users">
      <Tile value={usage.users} label={usage.users === 1 ? 'user' : 'users'} note={`${usage.newThisWeek} new in the last 7 days`} />
      <Tile value={usage.activeToday} label="active today" note="People who opened the site" />
      <Tile value={usage.activeWeek} label="active in 7 days" note={`${usage.activeMonth} in 30 days`} />
      <Tile value={usage.problemsSolved} label="problems solved" note={`${usage.daysFinished} study days finished, by all users together`} />
    </section>
  );
}

function Check({ check }) {
  return (
    <li className={check.isGood ? 'health' : 'health bad'}>
      <div><h3>{check.name}</h3><b>{check.isGood ? 'Good' : 'Needs attention'}</b></div>
      <p>{check.text}</p>
      {check.used !== undefined && <span className="meter"><i style={{ width: `${check.used}%` }} /></span>}
      {!check.isGood && <p className="strong">{check.advice}</p>}
    </li>
  );
}

function Server({ server }) {
  const now = Date.now();
  return (
    <section className="card">
      <h2>Server</h2>
      <ul className="healths">{checkServer(server, now).map((check) => <Check key={check.name} check={check} />)}</ul>
      <p className="soft">
        The database holds about {formatSize(server.databaseSize)}. The site was started {timeAgo(server.siteStartedAt, now)}
        {server.startedAt && `, and the server ${timeAgo(server.startedAt, now)}`}.
      </p>
    </section>
  );
}

function Numbers() {
  const [statistics, setStatistics] = useState(null);
  const [problem, setProblem] = useState(null);
  const refresh = () => fetchStatistics().then((next) => { setProblem(null); setStatistics(next); }, (error) => setProblem(error.message));
  useEffect(() => { refresh(); }, []);
  return (
    <>
      {problem && <p className="warn" role="alert">{problem}</p>}
      {statistics && (
        <>
          <Usage usage={statistics.usage} />
          <DailyChart days={statistics.days} />
          <Server server={statistics.server} />
        </>
      )}
      <div><button className="btn" onClick={refresh}>Refresh</button></div>
    </>
  );
}

/** How many people use the site and how the server is doing. The server only gives it to the owner of the site. */
export default function StatisticsPage() {
  const { ownsSite } = useAccount();
  return (
    <>
      <Banner title="Statistics"><p>How many people use your site, and how the server is doing. Only you can see this page.</p></Banner>
      <main className="band"><div className="in stack">{ownsSite ? <Numbers /> : <p className="card">This page is for the owner of the site.</p>}</div></main>
    </>
  );
}
