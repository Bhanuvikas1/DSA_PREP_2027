import { CONTESTS, attemptOf, contestLink } from '../extras.js';
import {
  DAYS, LAST_DAY, PATTERNS, QUESTIONS, dateOf, dayLink, earlierTopic, longDate, questionOn, sessionOf, slotOf, todayOf, weakest,
  weekOf,
} from '../plan.js';
import { itemOf, tickTask, update, useProgress } from '../progress.js';
import Banner from './Banner.jsx';
import DesignSession from './DesignSession.jsx';
import DoneButton from './DoneButton.jsx';
import NewQuestion from './NewQuestion.jsx';
import Notes from './Notes.jsx';
import ProblemRow, { ProblemLink } from './ProblemRow.jsx';
import Reader from './Reader.jsx';
import { Box, Fold } from './Text.jsx';
import TimeBar from './TimeBar.jsx';
import TodoList from './TodoList.jsx';

function Weakest() {
  const weak = weakest(useProgress());
  if (!weak.length) return <p>Your two weakest patterns will show here once you have rated some problems.</p>;
  return weak.map((p) => (
    <div key={p.key}><h4>{p.name}, {p.score}%</h4>{p.ids.map((id) => <ProblemRow key={id} id={id} />)}</div>
  ));
}

function Recall({ day }) {
  const progress = useProgress();
  const last = (id) => id && DAYS[id].pr[DAYS[id].pr.length - 1];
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
  const { phase, best } = attemptOf(progress, contest);
  return (
    <div className="txt">
      <Box title={contest.name}>
        <p>Three problems that you have never seen, in {d.min} minutes. {contest.key === 'final' ? 'They can use any topic of the plan.' : `They can use ${contest.topics.map((t) => PATTERNS[t].toLowerCase()).join(', ')}.`}</p>
        {phase === 'over' && <p className="strong">Your best score is {best} of 100.</p>}
        <div><a className="btn go" href={contestLink(contest)}>{phase === 'new' ? 'Go to the contest' : phase === 'running' ? 'Back to the contest' : 'See your contest'}</a></div>
      </Box>
      <Box title="Focus"><p>{d.focus}</p></Box>
      <Box title="Afterwards"><p>Explain each problem in your own words, read the solution, and write one line about what went wrong. Tick <a href={dayLink(progress, day, 'todo')}>your list</a>, then use the remaining time on your <a href="#/revision">revision list</a>.</p></Box>
    </div>
  );
}

function SpecialDay({ day, d }) {
  switch (d.k) {
    case 'mock':
      if (d.contest) return <ContestDay day={day} d={d} />;
      return (
        <div className="txt">
          <Box title="Timed set"><p>Set a timer for {d.min} minutes and solve both problems without notes. The pattern stays hidden until you record a result.</p></Box>
          <Box title="Focus"><p>{d.focus}</p></Box>
          <Box title="Afterwards"><p>Compare with a strong solution and write down the clue you missed. Then use the remaining time on your <a href="#/revision">revision list</a>, lowest confidence first.</p></Box>
        </div>
      );
    case 'weak':
      return (
        <div className="txt">
          <Box title="Today comes from your ratings"><p>Reread the concept days for these two patterns, then solve the problems from a blank file.</p></Box>
          <Weakest />
        </div>
      );
    case 'light':
      return (
        <div className="txt">
          <Box title="Templates"><p>Write binary search, sliding window, BFS, topological sort, union-find and a memoised DP from memory.</p></Box>
          <Box title="Stories"><p>Prepare six real stories from your five years of work: a conflict, a failure, a hard technical decision, a project you led, a missed deadline, and feedback you acted on. Give each a situation, your action and a measured result.</p></Box>
          <Box title="Stop early"><p>No new topics today. Rest matters more now.</p></Box>
        </div>
      );
    case 'rest':
      return <div className="txt"><Box title="Take the day off"><p>No study and no catching up. If you have fallen behind, move the unfinished days to today on <a href="#/">Home</a> tomorrow.</p></Box></div>;
    case 'sd':
      return <DesignSession number={sessionOf(day)} />;
    default:
      return null;
  }
}

function Problems({ day, d }) {
  return (
    <>
      <SpecialDay day={day} d={d} />
      {d.pr.map((id) => <ProblemRow key={id} id={id} hidePattern={d.k === 'mock'} />)}
      {d.st.length > 0 && <h4 className="extra">Extra, only if you finish early</h4>}
      {d.st.map((id) => <ProblemRow key={id} id={id} />)}
      {d.k === 'study' && <div className="txt recall"><Recall day={day} /></div>}
      <Fold title="How to work through a problem">
        <ol>
          <li>Spend 3 minutes restating it, asking about limits and working one example by hand.</li>
          <li>Say the brute force and its cost. Then ask what work is being repeated.</li>
          <li>Explain your solution in the box under the problem before you look at the approach. If you can't explain it, you can't defend it in an interview.</li>
          <li>Try for 20 minutes on a medium or 30 on a hard. If you have no idea by then, open the first hint or the approach, close it, and code it yourself.</li>
          <li>Test with an empty input, one element, duplicates and the largest size.</li>
          <li>Rate it honestly. 1 means you could not start, 3 means you got there slowly, and 5 means you could teach it.</li>
        </ol>
      </Fold>
    </>
  );
}

function Question({ topicDay }) {
  const progress = useProgress();
  return (
    <>
      <h3>{QUESTIONS[topicDay].t}</h3>
      <p className="sm under">A question written for this plan, on day {slotOf(progress, topicDay)}: {DAYS[topicDay].t}</p>
      <NewQuestion topicDay={topicDay} />
    </>
  );
}

function DayNotes({ day }) {
  const progress = useProgress();
  const save = async (note) => {
    const ok = await update('days', day, { note });
    if (ok && note.trim() && DAYS[day].k !== 'rest') tickTask(day, 'log', true);
    return ok;
  };
  return (
    <Notes id={`days/${day}`} label="What did you learn, or get stuck on?" value={itemOf(progress, 'days', day).note} disabled={!progress.ready} save={save} />
  );
}

/** The tabs of a day, as [path, label, content]. The first one opens by default. */
function tabsOf(progress, day) {
  const d = DAYS[day];
  const topicDay = questionOn(progress, day);
  const todo = ['todo', 'To do', <><TimeBar day={day} /><TodoList day={day} /><DoneButton day={day} /></>];
  const notes = ['notes', 'Notes', <DayNotes day={day} />];
  if (d.k === 'rest') return [['todo', 'Rest', <SpecialDay day={day} d={d} />], notes];
  if (d.k === 'sd') return [todo, ['session', 'Session', <SpecialDay day={day} d={d} />]];
  return [
    todo,
    topicDay && ['question', 'New question', <Question topicDay={topicDay} />],
    d.k === 'study' && ['concept', 'Concept', <Reader day={day} />],
    ['problems', d.contest ? 'Contest' : d.k === 'light' ? 'Practice' : 'Problems', <Problems day={day} d={d} />],
    notes,
  ].filter(Boolean);
}

export default function DayPage({ day, tab }) {
  const progress = useProgress();
  const d = DAYS[day];
  const today = todayOf(progress);
  const slot = slotOf(progress, day);
  const tabs = tabsOf(progress, day);
  const [open, , content] = tabs.find(([path]) => path === tab) ?? tabs[0];
  return (
    <>
      <Banner
        title={d.t} kicker={`Day ${slot}, ${longDate(dateOf(progress, day))}`}
        tabs={tabs.map(([path, label]) => ({ href: dayLink(progress, day, path), label, open: path === open }))} tabsLabel={`Day ${slot}`}
        side={(
          <div className="nav">
            {slot > 1 && <a className="btn" href={`#/day/${slot - 1}`}>Back</a>}
            {day !== today && <a className="btn" href={dayLink(progress, today)}>Today</a>}
            {slot < LAST_DAY && <a className="btn" href={`#/day/${slot + 1}`}>Next</a>}
          </div>
        )}
      >
        {d.k === 'study' && <p>{PATTERNS[d.p]}. {weekOf(progress, day).title} week.</p>}
      </Banner>
      <main className={open === 'concept' ? 'reading' : 'band'} key={`${day}/${open}`}>
        {open === 'concept' ? content : <div className="in">{content}</div>}
      </main>
    </>
  );
}
