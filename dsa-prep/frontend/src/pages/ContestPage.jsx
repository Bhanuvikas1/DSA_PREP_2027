import { useEffect, useState } from 'react';
import { CONTEST_MINUTES, MAX_POINTS, OPEN_AT, attemptOf, contestLink, contestPhase, contestProblem, earlierScoreText, modulesOf, pointsFor, readiness, withPoints } from '../domain/contests.js';
import { contestProblems } from '../judge/problems.js';
import { showArguments, showValue } from '../judge/run.js';
import { DAYS, PATTERNS, dayLink, nameOfDay, slotOf } from '../domain/plan.js';
import { latestProgress, update, useProgress } from '../state/progress.js';
import Answer from '../components/Answer.jsx';
import { toneOf } from '../components/TopicArt.jsx';
import Banner from '../components/Banner.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import { CommonMistakes } from '../components/MistakeLog.jsx';
import Explain, { Locked } from '../components/Explain.jsx';
import Confidence from '../components/Confidence.jsx';
import MistakeNote from '../components/MistakeNote.jsx';
import ReportMistake from '../components/ReportMistake.jsx';
import { Paged } from '../components/Pager.jsx';
import { Box, Prose } from '../components/Text.jsx';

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

const start = (contest) => update('contests', contest.number, { startedAt: Date.now(), finishedAt: null, points: [0, 0, 0] });

function NotOpenYet({ contest }) {
  const progress = useProgress();
  const { done, total, percent, missing } = readiness(progress, contest);
  const open = modulesOf(progress, contest).filter((d) => d.done < d.total).sort((a, b) => slotOf(progress, a.id) - slotOf(progress, b.id));
  return (
    <section className="card">
      <h2>{missing} more {missing === 1 ? 'part' : 'parts'} to open this contest</h2>
      <p className="lead">It opens at {OPEN_AT}%, so that you meet it prepared. You have only one attempt. Every concept, problem and new question of {contest.mixed ? 'its topics' : 'the topic'} is one part.</p>
      <p className="strong">{percent}% done, {done} of {total} parts</p>
      <div className="meter big"><i style={{ width: `${percent}%` }} /><u style={{ left: `${OPEN_AT}%` }} /></div>
      <h3>Do these next</h3>
      <Paged items={open} size={6} label="Days to finish">
        {(shown) => shown.map((d) => (
          <a className="row short" key={d.id} href={dayLink(progress, d.id)}><span>{nameOfDay(progress, d.id)}</span><b>{DAYS[d.id].title}</b><span>{d.done} of {d.total} done</span></a>
        ))}
      </Paged>
    </section>
  );
}

function Start({ contest }) {
  const progress = useProgress();
  const [sure, setSure] = useState(false);
  if (!sure) return <button className="btn go" disabled={!progress.ready} onClick={() => setSure(true)}>Start the contest</button>;
  return (
    <div className="confirm" role="alert">
      <p><b>You have one attempt.</b> The clock runs for {CONTEST_MINUTES} minutes and cannot be stopped. Are you ready?</p>
      <div className="nav">
        <button className="btn go" onClick={() => start(contest)}>Yes, start the clock</button>
        <button className="btn" onClick={() => setSure(false)}>Not now</button>
      </div>
    </div>
  );
}

function Before({ contest }) {
  return (
    <section className="card txt">
      <h2>3 problems in {CONTEST_MINUTES} minutes</h2>
      <p>One is easy, one is medium and one is hard. They were written for this plan, so you will not have seen them before.{contest.mixed && ' They can use any of the topics above, and nobody tells you which.'}</p>
      <ul>
        <li>You can take this contest only once.</li>
        <li>The points are {MAX_POINTS.join(', ')}, so 100 in total. You get all points for a problem when every test passes, and up to half for some of them.</li>
        <li>You can submit as often as you like. Your best submission counts.</li>
        <li>The clock keeps running if you close the page. Solutions open at the end.</li>
        <li>Before you type, say your plan and its cost out loud, as in an interview.</li>
      </ul>
      <Start contest={contest} />
    </section>
  );
}

function Problem({ contest, index, attempt }) {
  const p = contestProblems(contest.key)[index];
  const id = contestProblem(contest, index);
  const over = attempt.phase === 'over';
  const [first] = p.tests;
  const checked = (passed, total, startedAt) => {
    const saved = latestProgress().contests[contest.number];
    if (saved.finishedAt || startedAt > attempt.end) return;
    update('contests', contest.number, { points: withPoints(saved.points, index, pointsFor(index, passed, total)) });
  };
  return (
    <div className="in solve">
      <div className="txt card">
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
            <div className="ctl"><b>Confidence, 1 to 5</b><Confidence id={id} title={p.title} /></div>
            <Explain id={id} />
            <Locked id={id} title="Solution"><Prose text={p.sol} /><Answer id={`${contest.key}-${index + 1}`} /></Locked>
            <ReportMistake target={`problem/${id}`} />
          </div>
        )}
      </div>
      <CodeEditor id={`${id}.${Math.floor(attempt.startedAt / 1000)}`} problem={p} onChecked={over ? undefined : checked} />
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

export default function ContestPage({ contest, tab }) {
  const progress = useProgress();
  const running = attemptOf(progress, contest).phase === 'running';
  const now = useClock(running);
  const attempt = attemptOf(progress, contest, Math.max(now, Date.now()));
  const index = ['1', '2', '3'].includes(tab) ? tab - 1 : 0;
  const earlier = earlierScoreText(progress, contest);
  const isNew = attempt.phase === 'new';
  const title = contest.mixed ? contest.name : `${contest.name} contest`;
  return (
    <>
      <Banner
        title={title} tone={contest.mixed ? 'coral' : toneOf(contest.topics[0])} art={contest.mixed ? 'trophies' : contest.topics[0]} kicker={contest.mixed ? contest.topics.map((t) => PATTERNS[t]).join(', ') : 'The end of a topic'}
        tabsLabel={title}
        tabs={isNew ? undefined : [0, 1, 2].map((i) => ({ href: contestLink(contest, i + 1), label: `Problem ${i + 1}, ${attempt.points[i]}/${MAX_POINTS[i]}`, open: i === index }))}
        side={(
          <div className="contestside">
            {attempt.phase === 'running' && <p className="clock" role="timer">{clock(attempt.end - now)}</p>}
            {attempt.phase === 'over' && <p className="clock">{attempt.score}<span> of 100</span></p>}
            <div className="nav">
              {attempt.phase === 'running' && <Finish contest={contest} />}
            </div>
          </div>
        )}
      >
        {earlier && <p>{earlier} of 100, from before you reset your progress.</p>}
        {attempt.phase === 'over' && (
          <p>{attempt.finishedAt ? 'Finished.' : 'The time is over.'} This was your one attempt, so the score stays. Explain each problem in your own words, then compare with the solution. You can still practise here.</p>
        )}
      </Banner>
      <main className="band" key={index}>
        {isNew ? (
          <div className="in two">
            {contestPhase(progress, contest) === 'locked' ? <NotOpenYet contest={contest} /> : <Before contest={contest} />}
            <aside className="card"><CommonMistakes topics={contest.topics} /></aside>
          </div>
        ) : <Problem contest={contest} index={index} attempt={attempt} />}
      </main>
    </>
  );
}

