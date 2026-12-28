import { useEffect, useState } from 'react';
import { fetchMine } from '../api/community.js';
import Banner from '../components/Banner.jsx';
import Icon from '../components/Icon.jsx';
import { Paged } from '../components/Pager.jsx';
import { STATUS, communityLink, contributedBy, filterProblems, problemIdOf } from '../domain/community.js';
import { PATTERNS } from '../domain/plan.js';
import { useAccount } from '../state/account.js';
import { loadCommunity, useCommunity } from '../state/community.js';
import { itemOf, useProgress } from '../state/progress.js';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const resultText = ({ status }) => ({ solved: 'You solved it', hint: 'Solved with a hint', stuck: 'You got stuck' })[status] ?? 'Not solved yet';

function Row({ problem, children }) {
  return (
    <a className="solvedrow" href={communityLink(problem.id)}>
      <b>{problem.title}</b>
      <span><b className={`level ${problem.difficulty}`}>{problem.difficulty}</b> {PATTERNS[problem.pattern]}</span>
      {children}
    </a>
  );
}

function Problems() {
  const progress = useProgress();
  const { approved, problem } = useCommunity();
  const [choice, setChoice] = useState({ search: '', pattern: '', difficulty: '' });
  const set = (change) => setChoice({ ...choice, ...change });
  if (!approved) return <p className="card">{problem ?? 'Loading…'}</p>;
  if (!approved.length) {
    return (
      <section className="card narrow">
        <h3>Be the first to add a problem</h3>
        <p>Do you know a good question, or were you asked one in an interview? Write it in your own words, and everybody can practise with it. Your name will stand below it.</p>
        <div><a className="btn go" href="#/community/new">Add a problem</a></div>
      </section>
    );
  }
  const found = filterProblems(approved, choice);
  const patterns = Object.entries(PATTERNS).filter(([key]) => approved.some((p) => p.pattern === key));
  return (
    <>
      <div className="filters">
        <input type="search" value={choice.search} onChange={(e) => set({ search: e.target.value })} placeholder="Search by name" aria-label="Search by name" />
        <select value={choice.pattern} onChange={(e) => set({ pattern: e.target.value })} aria-label="Pattern">
          <option value="">All patterns</option>
          {patterns.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
        <select value={choice.difficulty} onChange={(e) => set({ difficulty: e.target.value })} aria-label="Difficulty">
          <option value="">All levels</option>
          {DIFFICULTIES.map((name) => <option key={name}>{name}</option>)}
        </select>
        <span role="status">{found.length} of {approved.length}</span>
      </div>
      <Paged key={JSON.stringify(choice)} items={found} size={12} label="Community problems">
        {(shown) => shown.map((p) => (
          <Row key={p.id} problem={p}>
            <span>{contributedBy(p)}</span>
            <span>{resultText(itemOf(progress, 'problems', problemIdOf(p.id)))}</span>
          </Row>
        ))}
      </Paged>
      {!found.length && <p className="card">No problem matches this.</p>}
    </>
  );
}

function Mine() {
  const [mine, setMine] = useState(null);
  const [problem, setProblem] = useState(null);
  useEffect(() => { fetchMine().then(setMine, (error) => setProblem(error.message)); }, []);
  if (!mine) return <p className="card">{problem ?? 'Loading…'}</p>;
  if (!mine.length) return <p className="card">You have not added a problem yet.</p>;
  return (
    <Paged items={mine} size={12} label="My problems">
      {(shown) => shown.map((p) => <Row key={p.id} problem={p}><span className={`state ${p.status}`}>{STATUS[p.status]}</span></Row>)}
    </Paged>
  );
}

function Waiting() {
  const { waiting } = useCommunity();
  return (
    <>
      <p className="lead">Open a problem, read it, and run its solution against the tests. Then approve it or send it back.</p>
      <Paged items={waiting} size={12} label="Problems that wait for you">
        {(shown) => shown.map((p) => <Row key={p.id} problem={p}><span>{contributedBy(p)}</span></Row>)}
      </Paged>
      {!waiting.length && <p className="card">Nothing is waiting for you.</p>}
    </>
  );
}

/** Problems that users wrote. `tab` is mine, or waiting for the owner of the site. */
export default function CommunityPage({ tab }) {
  const { ownsSite } = useAccount();
  const { waiting } = useCommunity();
  useEffect(() => { loadCommunity(); }, []);
  const tabs = {
    '': ['All problems', <Problems key="all" />],
    mine: ['My problems', <Mine key="mine" />],
    ...(ownsSite && { waiting: [`Waiting for you, ${waiting.length}`, <Waiting key="waiting" />] }),
  };
  const open = tabs[tab] ? tab : '';
  return (
    <>
      <Banner tone="sun" art="people"
        title="Community problems" tabsLabel="Community problems"
        side={<a className="btn go" href="#/community/new"><Icon name="plus" />Add a problem</a>}
        tabs={Object.entries(tabs).map(([path, [label]]) => ({ href: `#/community${path && `/${path}`}`, label, open: path === open }))}
      >
        <p>Questions written by people who learn here, and checked before you see them.</p>
      </Banner>
      <main className="band"><div className="in">{tabs[open][1]}</div></main>
    </>
  );
}
