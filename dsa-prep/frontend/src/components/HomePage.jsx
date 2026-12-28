import {
  DAYS, LAST_DAY, PATTERNS, byDifficulty, dateOf, dueProblems, longDate, missedDays, rawToday, shortDate, streak,
  todayOf, todoOf, totals, weekOf,
} from '../plan.js';
import { useProgress } from '../progress.js';
import DoneButton from './DoneButton.jsx';
import { WeekLine } from './PlanMap.jsx';
import TodoList from './TodoList.jsx';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Solved() {
  const progress = useProgress();
  const { solved, problems, daysDone, studyDays } = totals(progress);
  const show = (n) => (progress.ready ? n : '–');
  return (
    <section className="solved" aria-labelledby="solved">
      <div className="solvedhd">
        <h2 id="solved"><b>{show(solved)}</b> of {problems} problems solved</h2>
        <p>{show(daysDone)} of {studyDays} study days done</p>
      </div>
      <div className="meter" role="progressbar" aria-labelledby="solved" aria-valuemin={0} aria-valuemax={problems} aria-valuenow={solved}>
        <i style={{ width: `${(solved / problems) * 100}%` }} />
      </div>
      <p className="levels">
        {byDifficulty(progress).map((l) => <span key={l.name}>{l.name} <b>{show(l.solved)}</b> / {l.total}</span>)}
      </p>
    </section>
  );
}

function Today({ day }) {
  const progress = useProgress();
  const d = DAYS[day];
  const now = rawToday(progress);
  const done = Boolean(progress.days[day]?.done);
  const items = todoOf(progress, day);
  const left = items.filter((item) => !item.done);
  const minutes = left.reduce((sum, item) => sum + item.minutes, 0);
  const started = left.length < items.length;
  const when = now === 0 ? 'Starts tomorrow, ' : now < 0 ? `Starts in ${1 - now} days, ` : now > LAST_DAY ? 'The plan has ended. Last day: ' : '';
  return (
    <section className="today">
      <a className="todaylink" href={`#/day/${day}`}>
        <span className="roundel">{day}</span>
        <span>
          <span className="soft">{when}{longDate(dateOf(progress, day))}</span>
          <strong>{d.t}</strong>
          <span className="soft">Day {day} of {LAST_DAY}{PATTERNS[d.p] && d.k === 'study' && `, ${PATTERNS[d.p].toLowerCase()}`}</span>
        </span>
      </a>
      {d.k === 'rest' ? <p>No study today. Rest days do not break your streak.</p> : (
        <>
          <div className="todohd">
            <h3>To do</h3>
            <p>{left.length ? `${items.length - left.length} of ${items.length} done, about ${minutes} min left` : 'Everything is ticked off'}</p>
          </div>
          <TodoList day={day} />
          <div className="nav">
            {!done && left.length > 0 && (
              <a className="btn go" href={`#/day/${day}/${left[0].tab}`}>{started ? 'Continue' : `Start day ${day}`}</a>
            )}
            {(done || !left.length) ? <DoneButton day={day} /> : <a className="btn" href={`#/day/${day}`}>Open day {day}</a>}
          </div>
        </>
      )}
    </section>
  );
}

function Streak({ day }) {
  const progress = useProgress();
  const { current, best } = streak(progress);
  const doneToday = Boolean(progress.days[day]?.done);
  const text = rawToday(progress) < 1 ? 'It starts when you finish day 1.'
    : DAYS[day].k === 'rest' ? 'Today is a rest day, so your streak is safe.'
      : doneToday ? 'Today is counted.'
        : current ? 'Mark today done to keep it going.' : 'Mark today done to start one.';
  return (
    <section>
      <h3>Streak</h3>
      <p className="big"><b>{progress.ready ? current : '–'}</b> {current === 1 ? 'day' : 'days'} in a row</p>
      <p className="soft">{text}{best > current && ` Your best is ${plural(best, 'day')}.`}</p>
      <WeekLine week={weekOf(day)} />
    </section>
  );
}

function CatchUp() {
  const progress = useProgress();
  const missed = missedDays(progress);
  if (!progress.ready || !missed.length) return null;
  return (
    <section>
      <h3>{plural(missed.length, 'day')} to catch up</h3>
      <p>Start with <a href={`#/day/${missed[0]}`}>day {missed[0]}, {DAYS[missed[0]].t}</a>.</p>
      <p className="soft">If life got in the way, you can <a href="#/days">move the start date</a> instead.</p>
    </section>
  );
}

export default function HomePage() {
  const progress = useProgress();
  const day = todayOf(progress);
  const due = dueProblems(progress).length;
  const next = day + 1;
  return (
    <div className="home" style={weekOf(day).style}>
      <Solved />
      <Today day={day} />
      <aside>
        <Streak day={day} />
        <CatchUp />
        <section>
          <h3>Revision</h3>
          <p>{due ? <a href="#/revision">{plural(due, 'problem')} to solve again</a> : 'Nothing is due. Problems return here a few days after you solve them.'}</p>
        </section>
        {next <= LAST_DAY && (
          <section>
            <h3>Up next</h3>
            <p><a href={`#/day/${next}`}>Day {next}, {DAYS[next].t}</a></p>
            <p className="soft">{shortDate(dateOf(progress, next))}</p>
          </section>
        )}
      </aside>
    </div>
  );
}
