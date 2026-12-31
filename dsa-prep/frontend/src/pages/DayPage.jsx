import { CONTESTS, OPEN_AT, attemptOf, contestLink, contestPhase, readiness } from '../domain/contests.js';
import {
  DAYS, LAST_DAY, PATTERNS, QUESTIONS, dateOf, dayLink, earlierTopic, longDate, nameOfDay, questionOn, sessionOf, slotName, slotOf, todayOf, weakest,
  weekOf,
} from '../domain/plan.js';
import { paceOf } from '../domain/schedule.js';
import { hoursText } from '../domain/setup.js';
import { itemOf, tickTask, update, useProgress } from '../state/progress.js';
import Banner from '../components/Banner.jsx';
import Concept from '../components/Concept.jsx';
import DesignSession from '../components/DesignSession.jsx';
import DoneButton from '../components/DoneButton.jsx';
import Icon from '../components/Icon.jsx';
import NewQuestion from '../components/NewQuestion.jsx';
import Notes from '../components/Notes.jsx';
import ProblemDeck from '../components/ProblemDeck.jsx';
import { ProblemLink } from '../components/ProblemRow.jsx';
import { Box, Fold } from '../components/Text.jsx';
import TodoList from '../components/TodoList.jsx';

function Weakest({ day, step }) {
  const progress = useProgress();
  const weak = weakest(progress);
  if (!weak.length) return <p>Your two weakest patterns will show here once you have rated some problems.</p>;
  return (
    <>
      <p className="strong">{weak.map((p) => `${p.name}, ${p.score}%`).join('. ')}</p>
      <ProblemDeck ids={weak.flatMap((p) => p.ids)} page={step} linkOf={(n) => dayLink(progress, day, `problems/${n}`)} />
    </>
  );
}

function Recall({ day }) {
  const progress = useProgress();
  const last = (id) => id && DAYS[id].problems[DAYS[id].problems.length - 1];
  const recent = last(earlierTopic(progress, day, 7));
  const older = last(earlierTopic(progress, day, 28));
  if (!recent) return null;
  return (
    <Box title="Five spare minutes?">
      <p>
        Say the approach and its cost out loud for <ProblemLink id={recent} /> from last week
        {older && <> and <ProblemLink id={older} /> from four weeks ago</>}. Open the approach under the problem on that day to check yourself.
      </p>
    </Box>
  );
}

function ContestDay({ day, d }) {
  const progress = useProgress();
  const contest = CONTESTS[d.contest - 1];
  const phase = contestPhase(progress, contest);
  const { percent } = readiness(progress, contest);
  return (
    <div className="txt card">
      <Box title={contest.name}>
        <p>Three problems that you have never seen, in {d.minutes} minutes. {contest.key === 'final' ? 'They can use any topic of the plan.' : `They can use ${contest.topics.map((t) => PATTERNS[t].toLowerCase()).join(', ')}.`}</p>
        {phase === 'over' && <p className="strong">Your score is {attemptOf(progress, contest).score} of 100.</p>}
        {phase === 'locked' && <p><b>Still locked.</b> It opens when {OPEN_AT}% of its topics are done. You are at {percent}%.</p>}
        {phase === 'open' && <p>You get one attempt, so start when you have {d.minutes} quiet minutes.</p>}
        <div><a className="btn go" href={contestLink(contest)}>{{ open: 'Go to the contest', locked: 'See what is missing', running: 'Back to the contest', over: 'See your contest' }[phase]}</a></div>
      </Box>
      <Box title="Focus"><p>{d.focus}</p></Box>
      <Box title="Afterwards"><p>Explain each problem in your own words, read the solution, and write one line about what went wrong. Tick <a href={dayLink(progress, day, 'todo')}>your list</a>, then use the remaining time on your <a href="#/revision">revision list</a>.</p></Box>
    </div>
  );
}

function SpecialDay({ day, d, step }) {
  const progress = useProgress();
  switch (d.kind) {
    case 'mock':
      if (d.contest) return <ContestDay day={day} d={d} />;
      return (
        <div className="txt card">
          <Box title="Timed set"><p>Set a timer for {d.minutes} minutes and solve both problems without notes. The pattern stays hidden until you record a result.</p></Box>
          <Box title="Focus"><p>{d.focus}</p></Box>
          <Box title="Afterwards"><p>Compare with a strong solution and write down the clue you missed. Then use the remaining time on your <a href="#/revision">revision list</a>, lowest confidence first.</p></Box>
        </div>
      );
    case 'weak':
      return (
        <div className="txt card">
          <Box title="Today comes from your ratings"><p>Reread the concept days for these two patterns, then solve the problems from a blank file.</p></Box>
          <Weakest day={day} step={step} />
        </div>
      );
    case 'light':
      return (
        <div className="txt card">
          <Box title="Templates"><p>Write binary search, sliding window, BFS, topological sort, union-find and a memoised DP from memory.</p></Box>
          <Box title="Stories"><p>Prepare six real stories from your five years of work: a conflict, a failure, a hard technical decision, a project you led, a missed deadline, and feedback you acted on. Give each a situation, your action and a measured result.</p></Box>
          <Box title="Stop early"><p>No new topics today. Rest matters more now.</p></Box>
        </div>
      );
    case 'rest':
      return <div className="txt card"><Box title="Take the day off"><p>No study and no catching up. If you have fallen behind, move the unfinished days to today on <a href="#/">Home</a> tomorrow.</p></Box></div>;
    case 'sd':
      return <DesignSession number={sessionOf(day)} page={step} linkOf={(n) => dayLink(progress, day, `session/${n}`)} />;
    default:
      return null;
  }
}

const NextTab = ({ day, path, label }) => <a className="btn go" href={dayLink(useProgress(), day, path)}>Next: {label}<Icon name="next" /></a>;

function Problems({ day, d, step }) {
  const progress = useProgress();
  return (
    <>
      <SpecialDay day={day} d={d} step={step} />
      <ProblemDeck ids={d.problems} extra={d.extraProblems} page={step} hidePattern={d.kind === 'mock'} after={<NextTab day={day} path="notes" label="Notes" />} linkOf={(n) => dayLink(progress, day, `problems/${n}`)} />
      {d.kind === 'study' && <div className="txt recall"><Recall day={day} /></div>}
      <Fold title="How to work through a problem">
        <ol>
          <li>Spend 3 minutes restating it, asking about limits and working one example by hand.</li>
          <li>Say the brute force and its cost. Then ask what work is being repeated.</li>
          <li>Explain your solution in the box under the problem before you look at the approach. If you can&apos;t explain it, you can&apos;t defend it in an interview.</li>
          <li>Try for 20 minutes on a medium or 30 on a hard. If you have no idea by then, open the first hint or the approach, close it, and code it yourself.</li>
          <li>Test with an empty input, one element, duplicates and the largest size.</li>
          <li>Rate it honestly. Confidence 1 means you could not start, 3 means you got there slowly, and 5 means you could teach it.</li>
        </ol>
      </Fold>
    </>
  );
}

function Question({ topicDay }) {
  const progress = useProgress();
  return (
    <>
      <h3>{QUESTIONS[topicDay].title}</h3>
      <p className="sm under">A question written for this plan, {nameOfDay(progress, topicDay).toLowerCase()}: {DAYS[topicDay].title}</p>
      <NewQuestion topicDay={topicDay} />
    </>
  );
}

function DayNotes({ day }) {
  const progress = useProgress();
  const save = async (note) => {
    const ok = await update('days', day, { note });
    if (ok && note.trim() && DAYS[day].kind !== 'rest') tickTask(day, 'log', true);
    return ok;
  };
  return (
    <Notes id={`days/${day}`} label="What did you learn, or get stuck on?" value={itemOf(progress, 'days', day).note} disabled={!progress.ready} save={save} />
  );
}

/** For someone with less than two hours a day. */
function Pace({ day }) {
  const progress = useProgress();
  const pace = paceOf(progress);
  if (pace >= 1 || progress.days[day]?.done) return null;
  return <p className="lead">A lesson takes about 2 hours. With {hoursText(progress.dailyMinutes)} a day, you can spread it over {Math.ceil(1 / pace)} days.</p>;
}

/** The tabs of a day, as { path, label, content }. The first one opens by default. */
function tabsOf(progress, day, step) {
  const d = DAYS[day];
  const topicDay = questionOn(progress, day);
  const todo = { path: 'todo', label: 'To do', content: <><Pace day={day} /><div data-tour="todo"><TodoList day={day} /></div></> };
  const notes = { path: 'notes', label: 'Notes', content: <DayNotes day={day} /> };
  const special = <SpecialDay day={day} d={d} step={step} />;
  if (d.kind === 'rest') return [{ path: 'todo', label: 'Rest', content: special }, notes];
  if (d.kind === 'sd') return [todo, { path: 'session', label: 'Session', content: special }];
  const problemsLabel = d.contest ? 'Contest' : d.kind === 'light' ? 'Practice' : 'Problems';
  return [
    todo,
    topicDay && { path: 'question', label: 'New question', content: <Question topicDay={topicDay} /> },
    d.kind === 'study' && { path: 'concept', label: 'Concept', content: <Concept day={day} page={step} /> },
    { path: 'problems', label: problemsLabel, content: <Problems day={day} d={d} step={step} /> },
    notes,
  ].filter(Boolean);
}

export default function DayPage({ day, tab, step }) {
  const progress = useProgress();
  const d = DAYS[day];
  const today = todayOf(progress);
  const slot = slotOf(progress, day);
  const tabs = tabsOf(progress, day, step);
  const open = tabs.find((t) => t.path === tab) ?? tabs[0];
  // The lesson and the problems have their own buttons at the end, because they are cut into pages.
  const next = ['todo', 'question'].includes(open.path) && tabs[tabs.indexOf(open) + 1];
  return (
    <>
      <Banner
        title={d.title} kicker={`${nameOfDay(progress, day)}, ${longDate(dateOf(progress, day))}`}
        tabs={tabs.map((t) => ({ href: dayLink(progress, day, t.path), label: t.label, open: t === open }))} tabsLabel={nameOfDay(progress, day)}
        side={(
          <div className="nav">
            {slot > 1 && <a className="btn arrow" href={`#/day/${slot - 1}`} title={slotName(progress, slot - 1)} aria-label={slotName(progress, slot - 1)}><Icon name="back" /></a>}
            {day !== today && <a className="btn" href={dayLink(progress, today)}>Today</a>}
            {slot < LAST_DAY && <a className="btn arrow" href={`#/day/${slot + 1}`} title={slotName(progress, slot + 1)} aria-label={slotName(progress, slot + 1)}><Icon name="next" /></a>}
            <DoneButton day={day} />
          </div>
        )}
      >
        {d.kind === 'study' && <p>{PATTERNS[d.pattern]}. {weekOf(progress, day) ? `${weekOf(progress, day).title} week.` : 'This did not fit into your time, so it is extra. It is never missed.'}</p>}
      </Banner>
      <main className="band" key={`${day}/${open.path}`}><div className="in">
        {open.content}
        {next && <div className="stepnav"><span /><NextTab day={day} path={next.path} label={next.label} /></div>}
      </div></main>
    </>
  );
}
