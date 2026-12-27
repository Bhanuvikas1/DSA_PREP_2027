import {
  DAYS, LAST_DAY, PATTERNS, QUESTIONS, QUESTION_ON, dateOf, longDate, sessionOf, timeSplit, todayOf, weakest, weekOf,
} from '../plan.js';
import { itemOf, update, useProgress } from '../progress.js';
import DesignSession from './DesignSession.jsx';
import Lesson, { NewQuestion } from './Lesson.jsx';
import Notes from './Notes.jsx';
import PlanMap from './PlanMap.jsx';
import ProblemRow, { ProblemLink } from './ProblemRow.jsx';
import { Box, Fold } from './Text.jsx';

const jump = (id) => document.getElementById(id).scrollIntoView();

function TimeBar({ day }) {
  const parts = timeSplit(day);
  if (!parts.length) return null;
  return (
    <div className="time">
      {parts.map(([minutes, label]) => <div key={label} style={{ flex: `${Math.max(minutes, 14)} 1 0` }}><b>{minutes} min</b>{label}</div>)}
    </div>
  );
}

function Weakest() {
  const weak = weakest(useProgress());
  if (!weak.length) return <p>Your two weakest patterns will show here once you have rated some problems.</p>;
  return weak.map((p) => (
    <div key={p.key}><h4>{p.name}, {p.score}%</h4>{p.ids.map((id) => <ProblemRow key={id} id={id} />)}</div>
  ));
}

function Recall({ day }) {
  if (day < 8) return null;
  const last = (d) => DAYS[d].pr[DAYS[d].pr.length - 1];
  const older = day > 28 && last(day - 28);
  return (
    <Box title="Five spare minutes?">
      <p>
        Say the approach and its cost out loud for <ProblemLink id={last(day - 7)} /> from last week
        {older && <> and <ProblemLink id={older} /> from four weeks ago</>}. Open the approach under the problem on that day to check yourself.
      </p>
    </Box>
  );
}

function SpecialDay({ day, d }) {
  switch (d.k) {
    case 'mock':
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
      return <div className="txt"><Box title="Take the day off"><p>No study and no catching up. If you have fallen behind, move the start date instead.</p></Box></div>;
    case 'sd':
      return <DesignSession number={sessionOf(day)} />;
    default:
      return null;
  }
}

export default function DayPage({ day }) {
  const progress = useProgress();
  const d = DAYS[day];
  const mine = itemOf(progress, 'days', day);
  const topicDay = QUESTION_ON[day];
  const today = todayOf(progress);
  const setDone = (done) => update('days', day, { done, doneAt: done ? Date.now() : null });
  return (
    <div className="main">
      <PlanMap selected={day} />
      <div className="day" style={weekOf(day).style}>
        <div className="dayhd">
          <div>
            <p>Day {day}, {longDate(dateOf(progress, day))}</p>
            <h2>{d.t}</h2>
            {d.k === 'study' && <p>{PATTERNS[d.p]}</p>}
          </div>
          <div className="nav">
            {day > 1 && <a className="btn" href={`#/day/${day - 1}`}>Back</a>}
            {day !== today && <a className="btn" href="#/">Today</a>}
            {day < LAST_DAY && <a className="btn" href={`#/day/${day + 1}`}>Next</a>}
          </div>
        </div>
        <TimeBar day={day} />
        {d.k === 'study' && (
          <div className="jump">
            {topicDay && <button className="link" onClick={() => jump('question')}>New question</button>}
            <button className="link" onClick={() => jump('concept')}>Concept</button>
            <button className="link" onClick={() => jump('problems')}>Problems</button>
            <button className="link" onClick={() => jump('notes')}>Notes</button>
          </div>
        )}
        {topicDay && (
          <section className="part" id="question">
            <h3>Start here: {QUESTIONS[topicDay].t}</h3>
            <p className="sm under">A question written for this plan, on day {topicDay}: {DAYS[topicDay].t}</p>
            <NewQuestion key={topicDay} topicDay={topicDay} />
            <ProblemRow id={`n${topicDay}`} />
          </section>
        )}
        {d.k === 'study'
          ? <section className="part" id="concept"><h3>Today’s concept</h3><Lesson key={day} day={day} /></section>
          : <section className="part"><SpecialDay key={day} day={day} d={d} /></section>}
        {d.pr.length > 0 && (
          <section className="part" id="problems">
            <h3>Solve</h3>
            {d.pr.map((id) => <ProblemRow key={id} id={id} hidePattern={d.k === 'mock'} />)}
            {d.st.length > 0 && <h4 className="extra">Extra, only if you finish early</h4>}
            {d.st.map((id) => <ProblemRow key={id} id={id} />)}
            {d.k === 'study' && <div className="txt recall"><Recall day={day} /></div>}
            <Fold title="How to work through a problem">
              <ol>
                <li>Spend 3 minutes restating it, asking about limits and working one example by hand.</li>
                <li>Say the brute force and its cost. Then ask what work is being repeated.</li>
                <li>Try for 20 minutes on a medium or 30 on a hard. If you have no idea by then, open the first hint or the approach, close it, and code it yourself.</li>
                <li>Test with an empty input, one element, duplicates and the largest size.</li>
                <li>Rate it honestly. 1 means you could not start, 3 means you got there slowly, and 5 means you could teach it.</li>
              </ol>
            </Fold>
          </section>
        )}
        <section className="part" id="notes">
          {d.k !== 'sd' && (
            <Notes key={day} id={`days/${day}`} label="What did you learn, or get stuck on?" value={mine.note} disabled={!progress.ready} save={(note) => update('days', day, { note })} />
          )}
          <button className={mine.done ? 'btn' : 'btn go'} disabled={!progress.ready} onClick={() => setDone(!mine.done)}>
            {mine.done ? 'Done. Undo?' : day === today ? 'Mark today done' : `Mark day ${day} done`}
          </button>
        </section>
      </div>
    </div>
  );
}
