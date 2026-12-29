import { useEffect, useState } from 'react';
import { fetchStatistics, fetchUsers } from '../api/site.js';
import Banner from '../components/Banner.jsx';
import DailyChart from '../components/DailyChart.jsx';
import { Paged } from '../components/Pager.jsx';
import { checkServer, formatSize, timeAgo } from '../domain/health.js';
import { shortDate } from '../domain/plan.js';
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

/** Visits are counted in UTC, where tomorrow can already have begun. */
const visitDay = (day) => new Date(Math.min(new Date(`${day}T00:00`), Date.now()));

/** The newest accounts come first. */
function Users({ users }) {
  const [search, setSearch] = useState('');
  const found = users.filter((u) => u.email.includes(search.trim().toLowerCase()));
  return (
    <section className="card">
      <div className="charthd">
        <h2>Your users</h2>
        <input type="search" aria-label="Search by email" placeholder="Search by email" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Paged key={search} items={found} size={10} label="Users">
        {(page) => (
          <ul className="people">
            {page.map((u) => (
              <li key={u.id}>
                <b>{u.email}</b>
                <span>Joined {shortDate(new Date(u.joinedAt))}</span>
                <span>{u.lastVisit ? `Last visit ${shortDate(visitDay(u.lastVisit))}` : 'No visit counted yet'}</span>
                <span>{u.problemsSolved} solved, {u.daysFinished} {u.daysFinished === 1 ? 'day' : 'days'} finished</span>
              </li>
            ))}
          </ul>
        )}
      </Paged>
      {!found.length && <p>{users.length ? 'Nobody has such an email address.' : 'There are no accounts yet.'}</p>}
    </section>
  );
}

function Numbers() {
  const [statistics, setStatistics] = useState(null);
  const [users, setUsers] = useState([]);
  const [problem, setProblem] = useState(null);
  const refresh = () => Promise.all([fetchStatistics(), fetchUsers()])
    .then(([numbers, people]) => { setProblem(null); setStatistics(numbers); setUsers(people); }, (error) => setProblem(error.message));
  useEffect(() => { refresh(); }, []);
  return (
    <>
      {problem && <p className="warn" role="alert">{problem}</p>}
      {statistics && (
        <>
          <Usage usage={statistics.usage} />
          <DailyChart days={statistics.days} />
          <Users users={users} />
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
      <Banner tone="mint" art="prefix" title="Statistics"><p>Who uses your site, and how the server is doing. Only you can see this page.</p></Banner>
      <main className="band"><div className="in stack">{ownsSite ? <Numbers /> : <p className="card">This page is for the owner of the site.</p>}</div></main>
    </>
  );
}
