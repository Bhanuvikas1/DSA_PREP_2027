import { useEffect, useState } from 'react';
import {
  CONTEST_MINUTES, MAX_POINTS, attemptOf, contestLink, contestProblem, contestSlot, notYetLearned, pointsFor, withPoints,
} from '../extras.js';
import { contestProblems } from '../judge/problems.js';
import { showArguments, showValue } from '../judge/run.js';
import { PATTERNS, idAt, dayLink } from '../plan.js';
import { latestProgress, update, useProgress } from '../progress.js';
import Banner from './Banner.jsx';
import CodeEditor from './CodeEditor.jsx';
import { CommonMistakes } from './MistakeLog.jsx';
import Explain, { Locked } from './Explain.jsx';
import MistakeNote from './MistakeNote.jsx';
import { Box, JavaCode, Prose } from './Text.jsx';

const LEVELS = { E: 'Easy', M: 'Medium', H: 'Hard' };

/** The time in milliseconds, renewed every second while `running`. */
function useClock(running) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!running) return undefined;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running]);
  return now;
}

const clock = (ms) => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

const start = (contest, saved) => update('contests', contest.number, {
  attempt: (saved?.attempt ?? 0) + 1, startedAt: Date.now(), finishedAt: null, points: [0, 0, 0], best: saved?.best ?? 0,
});

function Before({ contest }) {
  const progress = useProgress();
  const later = notYetLearned(progress, contest);
  const slot = contestSlot(progress, contest);
  return (
    <div className="in two">
      <section className="txt">
        <h2>3 problems in {CONTEST_MINUTES} minutes</h2>
        <p>One is easy, one is medium and one is hard. They were written for this plan, so you will not have seen them before.{contest.mixed && ' They can use any of the topics below, and nobody tells you which.'}</p>
        <ul>
          <li>The points are {MAX_POINTS.join(', ')}, so 100 in total. You get all points for a problem when every test passes, and up to half for some of them.</li>
          <li>You can run all tests as often as you like. Your best run counts.</li>
          <li>The clock keeps running if you close the page. Solutions open at the end.</li>
          <li>Before you type, say your plan and its cost out loud, as in an interview.</li>
        </ul>
        {later.length > 0 && <p className="strong">In your order, these topics come later: {later.map((t) => PATTERNS[t]).join(', ')}. You may want to wait with this contest.</p>}
        {!contest.mixed && !contest.days.every((id) => progress.days[id]?.done) && (
          <p>This topic ends on <a href={dayLink(progress, idAt(progress, slot))}>day {slot}</a>. If you know it already, you can take the contest now.</p>
        )}
        <div><button className="btn go" disabled={!progress.ready} onClick={() => start(contest, null)}>Start the clock</button></div>
      </section>
      <aside><CommonMistakes topics={contest.topics} /></aside>
    </div>
  );
}

function Problem({ contest, index, attempt }) {
  const p = contestProblems(contest.key)[index];
  const id = contestProblem(contest, index);
  const over = attempt.phase === 'over';
  const [first] = p.tests;
  const checked = (passed, total, startedAt) => {
    const saved = latestProgress().contests[contest.number];
    if (saved.finishedAt || saved.attempt !== attempt.attempt || startedAt > attempt.end) return;
    update('contests', contest.number, withPoints(saved, index, pointsFor(index, passed, total)));
  };
  return (
    <div className="in solve">
      <div className="txt">
        <h2>{p.title}</h2>
        <p className="sm"><b className={`level ${LEVELS[p.level]}`}>{LEVELS[p.level]}</b> {attempt.points[index]} of {MAX_POINTS[index]} points</p>
        <Prose text={p.q} />
        <Box title="Limits"><Prose text={p.lim} /></Box>
        <Box title="Example">
          <pre tabIndex={0}>{showArguments(p.signature, first.args)}{'\n'}Output: {showValue(first.expected)}</pre>
          <Prose text={p.exampleNote} />
        </Box>
        {over && (
          <div className="box">
            {attempt.points[index] < MAX_POINTS[index] && <MistakeNote id={id} />}
            <Explain id={id} />
            <Locked id={id} title="Solution"><Prose text={p.sol} /><JavaCode code={p.java} /></Locked>
          </div>
        )}
      </div>
      <CodeEditor id={`${id}.${attempt.attempt}`} problem={p} onChecked={over ? undefined : checked} />
    </div>
  );
}

function Finish({ contest }) {
  const [sure, setSure] = useState(false);
  if (!sure) return <button className="btn" onClick={() => setSure(true)}>Finish</button>;
  return (
    <>
      <button className="btn go" onClick={() => update('contests', contest.number, { finishedAt: Date.now() })}>Finish and see solutions</button>
      <button className="btn" onClick={() => setSure(false)}>Keep going</button>
    </>
  );
}

function Again({ contest, saved }) {
  const [sure, setSure] = useState(false);
  if (!sure) return <button className="btn" onClick={() => setSure(true)}>Try it again</button>;
  return (
    <>
      <button className="btn go" onClick={() => start(contest, saved)}>Start a new {CONTEST_MINUTES} minutes</button>
      <button className="btn" onClick={() => setSure(false)}>Not now</button>
    </>
  );
}

export default function ContestPage({ contest, tab }) {
  const progress = useProgress();
  const running = attemptOf(progress, contest).phase === 'running';
  const now = useClock(running);
  const attempt = attemptOf(progress, contest, Math.max(now, Date.now()));
  const index = ['1', '2', '3'].includes(tab) ? tab - 1 : 0;
  const isNew = attempt.phase === 'new';
  const title = contest.mixed ? contest.name : `${contest.name} contest`;
  return (
    <>
      <Banner
        title={title} kicker={contest.mixed ? contest.topics.map((t) => PATTERNS[t]).join(', ') : 'The end of a topic'}
        tabsLabel={title}
        tabs={isNew ? undefined : [0, 1, 2].map((i) => ({ href: contestLink(contest, i + 1), label: `Problem ${i + 1}, ${attempt.points[i]}/${MAX_POINTS[i]}`, open: i === index }))}
        side={(
          <div className="contestside">
            {attempt.phase === 'running' && <p className="clock" role="timer">{clock(attempt.end - now)}</p>}
            {attempt.phase === 'over' && <p className="clock">{attempt.score}<span> of 100</span></p>}
            <div className="nav">
              {attempt.phase === 'running' && <Finish contest={contest} />}
              {attempt.phase === 'over' && <Again contest={contest} saved={progress.contests[contest.number]} />}
            </div>
          </div>
        )}
      >
        {attempt.phase === 'over' && (
          <p>{attempt.finishedAt ? 'Finished.' : 'The time is over.'} {attempt.best > attempt.score ? `Your best score is ${attempt.best}. ` : ''}Explain each problem in your own words, then compare with the solution. You can still improve your code, but the score stays.</p>
        )}
      </Banner>
      <main className="band" key={`${index}/${attempt.attempt}`}>
        {isNew ? <Before contest={contest} /> : <Problem contest={contest} index={index} attempt={attempt} />}
      </main>
    </>
  );
}

