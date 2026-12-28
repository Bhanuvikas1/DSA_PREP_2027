import { useState } from 'react';
import { CONTEST_MINUTES, OPEN_AT, attemptOf, contestLink, contestPhase, contestsInOrder, earlierScoreText, pointsOf, readiness } from '../domain/contests.js';
import { PATTERNS } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';
import Cover from '../components/Cover.jsx';
import Banner from '../components/Banner.jsx';
import Icon from '../components/Icon.jsx';
import { Paged } from '../components/Pager.jsx';

const FILTERS = { all: 'All', open: 'Open', locked: 'Locked', over: 'Taken' };

function ContestCard({ contest }) {
  const progress = useProgress();
  const { phase } = contest;
  const { percent, missing } = readiness(progress, contest);
  const { score } = attemptOf(progress, contest);
  const earlier = earlierScoreText(progress, contest);
  const text = {
    locked: `${missing} more ${missing === 1 ? 'part' : 'parts'} to open it`,
    open: `Open, ${CONTEST_MINUTES} minutes, one attempt`,
    running: 'The clock is running',
    over: `${score} of 100 points`,
  }[phase];
  return (
    <a className={`card contest ${phase}`} href={contestLink(contest)}>
      <Cover of={contest.mixed ? 'trophies' : contest.topics[0]} tone={contest.mixed ? 'coral' : undefined} />
      <Icon name={phase === 'locked' ? 'lock' : phase === 'over' ? 'check' : 'contests'} />
      <b>{contest.name}</b>
      {contest.mixed && <small>{contest.key === 'final' ? 'All topics' : contest.topics.map((t) => PATTERNS[t]).join(', ')}</small>}
      <span>{text}</span>
      {earlier && <span>{earlier}</span>}
      {phase === 'locked' && <span className="meter" title={`${percent}% done, opens at ${OPEN_AT}%`}><i style={{ width: `${percent}%` }} /><u style={{ left: `${OPEN_AT}%` }} /></span>}
    </a>
  );
}

export default function ContestsPage() {
  const progress = useProgress();
  const [filter, setFilter] = useState('all');
  const list = contestsInOrder(progress).map((c) => ({ ...c, phase: contestPhase(progress, c) }));
  const { contests } = pointsOf(progress);
  const inFilter = (name) => list.filter((c) => name === 'all' || c.phase === name || (name === 'open' && c.phase === 'running'));
  const shown = inFilter(filter);
  return (
    <>
      <Banner tone="coral" art="trophies" title="Contests" side={<p className="clock">{progress.ready ? contests : '–'}<span> of {list.length * 100} points</span></p>}>
        <p>Three new problems in {CONTEST_MINUTES} minutes, and you can take each contest once. A contest opens when {OPEN_AT}% of its topic is done: the concepts, the problems and the new questions.</p>
      </Banner>
      <main className="band"><div className="in">
        <div className="seg" role="group" aria-label="Which contests">
          {Object.entries(FILTERS).map(([name, label]) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{label} {inFilter(name).length}</button>
          ))}
        </div>
        {!shown.length && <p className="lead">{filter === 'open' ? 'No contest is open yet. Finish the first topic to open one.' : 'You have not taken a contest yet.'}</p>}
        <Paged key={filter} items={shown} size={12} label="Contests">
          {(some) => <div className="cards">{some.map((c) => <ContestCard key={c.key} contest={c} />)}</div>}
        </Paged>
      </div></main>
    </>
  );
}
