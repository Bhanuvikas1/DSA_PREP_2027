import {
  DAYS, LAST_DAY, PATTERNS, byDifficulty, byPattern, dateOf, dueProblems, longDate, missedDays, rawToday, shortDate,
  streak, tipOf, todayOf, todoOf, totals, weekOf,
} from '../plan.js';
import { useProgress } from '../progress.js';
import DoneButton from './DoneButton.jsx';
import TodoList from './TodoList.jsx';
import Trail from './Trail.jsx';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Hero({ day, left }) {
  const progress = useProgress();
  const d = DAYS[day];
  const now = rawToday(progress);
  const done = Boolean(progress.days[day]?.done);
  const minutes = left.reduce((sum, item) => sum + item.minutes, 0);
  const started = left.length < todoOf(progress, day).length;
  const when = now === 0 ? 'Starts tomorrow, ' : now < 0 ? `Starts in ${1 - now} days, ` : now > LAST_DAY ? 'The plan has ended. Last day: ' : '';
  return (
    <section className="hero">
      <div className="in">
        <div>
          <p className="daynumber">Day {day} <span>of {LAST_DAY}</span></p>
          <h2><a href={`#/day/${day}`}>{d.t}</a></h2>
          <p>{when}{longDate(dateOf(progress, day))}{d.k === 'study' && `. ${PATTERNS[d.p]}`}</p>
          {d.k === 'rest' && <p>No study today. Rest days do not break your streak.</p>}
          {done && <p className="strong">This day is done. Well done.</p>}
          <div className="nav">
            {d.k !== 'rest' && !done && left.length > 0 && (
              <a className="btn go" href={`#/day/${day}/${left[0].tab}`}>{started ? 'Continue' : 'Start'}, {minutes} min</a>
            )}
            {d.k !== 'rest' && !done && !left.length && <DoneButton day={day} />}
            <a className="btn" href={`#/day/${day}`}>Open day {day}</a>
          </div>
        </div>
        <Trail />
      </div>
    </section>
  );
}

function Solved() {
  const progress = useProgress();
  const { solved, problems, daysDone, studyDays } = totals(progress);
  const show = (n) => (progress.ready ? n : '–');
  return (
    <section className="solved" aria-labelledby="solved">
      <div className="in">
        <h2 id="solved"><b>{show(solved)}</b> of {problems} problems solved</h2>
        <div className="meter" role="progressbar" aria-labelledby="solved" aria-valuemin={0} aria-valuemax={problems} aria-valuenow={solved}>
          <i style={{ width: `${(solved / problems) * 100}%` }} />
        </div>
        <p className="levels">
          {byDifficulty(progress).map((l) => <span key={l.name}>{l.name} <b>{show(l.solved)}</b> / {l.total}</span>)}
          <span>Study days <b>{show(daysDone)}</b> / {studyDays}</span>
        </p>
      </div>
    </section>
  );
}

function Tip({ day }) {
  const tip = tipOf(day);
  return (
    <section className="tip">
      <p>Tip for day {day}</p>
      <h2>{tip.title}</h2>
      <p>{tip.text}</p>
    </section>
  );
}

function Streak({ day }) {
  const progress = useProgress();
  const { current, best } = streak(progress);
  const today = rawToday(progress);
  const text = today < 1 ? 'It starts when you finish day 1.'
    : DAYS[day].k === 'rest' ? 'Today is a rest day, so your streak is safe.'
      : progress.days[day]?.done ? 'Today is counted.'
        : current ? 'Mark today done to keep it going.' : 'Mark today done to start one.';
  return (
    <section className="streak">
      <h3><b>{progress.ready ? current : '–'}</b> {current === 1 ? 'day' : 'days'} in a row</h3>
      <div className="week">
        {weekOf(day).days.map((d) => {
          const date = dateOf(progress, d);
          const done = Boolean(progress.days[d]?.done);
          return (
            <a
              key={d} href={`#/day/${d}`} title={`Day ${d}, ${DAYS[d].t}`} aria-label={`Day ${d}, ${shortDate(date)}${done ? ', done' : ''}`}
              className={`${done ? 'done ' : ''}${d === today ? 'today ' : ''}${DAYS[d].k === 'rest' ? 'rest' : ''}`}
            >
              {date.toLocaleDateString('en-GB', { weekday: 'short' })}<i>{d}</i>
            </a>
          );
        })}
      </div>
      <p className="soft">{text}{best > current && ` Your best is ${plural(best, 'day')}.`}</p>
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

function Patterns() {
  const progress = useProgress();
  return (
    <section className="patterns">
      <h2>Your patterns</h2>
      <p className="soft">Problems solved in each pattern, in the order you will learn them.</p>
      <div>
        {byPattern(progress).map((p) => (
          <a key={p.key} href={`#/day/${p.day}`} className={p.solved ? 'begun' : undefined}>
            <b>{p.name}</b><span>{p.solved} / {p.total}</span>
            <span className="meter"><i style={{ width: `${(p.solved / p.total) * 100}%` }} /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const progress = useProgress();
  const day = todayOf(progress);
  const items = todoOf(progress, day);
  const left = items.filter((item) => !item.done);
  const due = dueProblems(progress).length;
  const next = day + 1;
  return (
    <>
      <Hero day={day} left={left} />
      <Solved />
      <main className="band">
        <div className="in home">
          <div>
            <section>
              <div className="todohd">
                <h2>{items.length ? 'To do today' : 'Rest day'}</h2>
                {items.length > 0 && <p>{items.length - left.length} of {items.length} done</p>}
              </div>
              {items.length > 0
                ? <TodoList day={day} />
                : <p>Nothing is planned. Sleep, go outside, and come back tomorrow.</p>}
              {items.length > 0 && <DoneButton day={day} />}
            </section>
            <div className="after">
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
            </div>
          </div>
          <aside>
            <Tip day={day} />
            <Streak day={day} />
          </aside>
          <Patterns />
        </div>
      </main>
    </>
  );
}
