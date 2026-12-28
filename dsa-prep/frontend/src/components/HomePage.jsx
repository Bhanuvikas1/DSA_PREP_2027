import {
  DAYS, LAST_DAY, PATTERNS, addDays, byDifficulty, byPattern, dateOf, dayLink, dueProblems, idAt, isoOf, longDate,
  missedDays, rawToday, shortDate, slotOf, streak, tipOf, todayOf, todoOf, totals, weekOf,
} from '../plan.js';
import {
  CARDS_A_DAY, OPEN_AT, answeredToday, contestLink, contestPhase, contestsInOrder, pointsOf, readiness,
} from '../extras.js';
import { savePlan, useProgress } from '../progress.js';
import { continueWith, orderOf } from '../schedule.js';
import Icon from './Icon.jsx';
import { Paged } from './Pager.jsx';
import DoneButton from './DoneButton.jsx';
import StartDate from './StartDate.jsx';
import TodoList from './TodoList.jsx';
import Trail from './Trail.jsx';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Hero({ day, left }) {
  const progress = useProgress();
  const d = DAYS[day];
  const now = rawToday(progress);
  const week = weekOf(progress, day);
  const done = Boolean(progress.days[day]?.done);
  const minutes = left.reduce((sum, item) => sum + item.minutes, 0);
  const started = left.length < todoOf(progress, day).length;
  const when = now === 0 ? 'Starts tomorrow, ' : now < 0 ? `Starts in ${1 - now} days, ` : now > LAST_DAY ? 'The plan has ended. Last day: ' : '';
  return (
    <section className="hero">
      <div className="in">
        <div>
          <p className="weekname">{week.title} week</p>
          <p className="daynumber">Day {slotOf(progress, day)} <span>of {LAST_DAY}, week {week.number}</span></p>
          <h2><a href={dayLink(progress, day)}>{d.t}</a></h2>
          <p>{when}{longDate(dateOf(progress, day))}{d.k === 'study' && `. ${PATTERNS[d.p]}`}</p>
          {d.k === 'rest' && <p>No study today. Rest days do not break your streak.</p>}
          {done && <p className="strong">This day is done. Well done.</p>}
          <div className="nav">
            {d.k !== 'rest' && !done && left.length > 0 && (
              <a className="btn go" href={dayLink(progress, day, left[0].tab)}>{started ? 'Continue' : 'Start'}, {minutes} min</a>
            )}
            {d.k !== 'rest' && !done && !left.length && <DoneButton day={day} />}
            <a className="btn" href={dayLink(progress, day)}>Open day {slotOf(progress, day)}</a>
            {!totals(progress).daysDone && <a className="btn" href="#/start">New to DSA? Start here</a>}
          </div>
          <StartDate />
        </div>
        <Trail />
      </div>
    </section>
  );
}

function Numbers() {
  const progress = useProgress();
  const { solved, explained, problems, daysDone, studyDays } = totals(progress);
  const points = pointsOf(progress);
  const show = (n) => (progress.ready ? n : '–');
  return (
    <section className="numbers" aria-label="Your progress">
      <div className="card wide">
        <h2 id="solved"><b>{show(solved)}</b> of {problems} problems solved</h2>
        <div className="meter big" role="progressbar" aria-labelledby="solved" aria-valuemin={0} aria-valuemax={problems} aria-valuenow={solved}>
          <i style={{ width: `${(solved / problems) * 100}%` }} />
        </div>
        <p className="levels">{byDifficulty(progress).map((l) => <span key={l.name}>{l.name} <b>{show(l.solved)}</b> / {l.total}</span>)}</p>
      </div>
      <div className="card">
        <h2><b>{show(points.total)}</b> points</h2>
        <p>{show(points.problems)} from problems, {show(points.contests)} from <a href="#/contests">contests</a></p>
      </div>
      <div className="card">
        <h2><b>{show(daysDone)}</b> of {studyDays} days done</h2>
        <p>{show(explained)} {explained === 1 ? 'problem' : 'problems'} explained in your own words</p>
      </div>
    </section>
  );
}

function Tip({ day }) {
  const progress = useProgress();
  const tip = tipOf(day);
  return (
    <section className="card tip">
      <p>DSA tip for day {slotOf(progress, day)}</p>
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
    <section className="card streak">
      <h3><b>{progress.ready ? current : '–'}</b> {current === 1 ? 'day' : 'days'} in a row</h3>
      <div className="week">
        {weekOf(progress, day).ids.map((d) => {
          const slot = slotOf(progress, d);
          const date = dateOf(progress, d);
          const done = Boolean(progress.days[d]?.done);
          return (
            <a
              key={d} href={dayLink(progress, d)} title={`Day ${slot}, ${DAYS[d].t}`} aria-label={`Day ${slot}, ${shortDate(date)}${done ? ', done' : ''}`}
              className={`${done ? 'done ' : ''}${slot === today ? 'today ' : ''}${DAYS[d].k === 'rest' ? 'rest' : ''}`}
            >
              {date.toLocaleDateString('en-GB', { weekday: 'short' })}<i>{slot}</i>
            </a>
          );
        })}
      </div>
      <p className="soft">{text}{best > current && ` Your best is ${plural(best, 'day')}.`}</p>
    </section>
  );
}

/** The plan with every finished day first, so that the first unfinished one falls on today or, if today is done, on tomorrow. */
function movedToToday(progress) {
  const now = rawToday(progress);
  const isPast = (id) => slotOf(progress, id) < now;
  const finished = orderOf(progress).filter((id) => progress.days[id]?.done || (DAYS[id].k === 'rest' && isPast(id)));
  const todayDone = progress.days[todayOf(progress)]?.done;
  return continueWith(progress, isoOf(addDays(new Date(), (todayDone ? 1 : 0) - finished.length)), finished);
}

function Contests() {
  const progress = useProgress();
  const list = contestsInOrder(progress).map((c) => ({ ...c, phase: contestPhase(progress, c) }));
  const ready = list.filter((c) => c.phase === 'running' || c.phase === 'open');
  const next = list.find((c) => c.phase === 'locked');
  return (
    <section className="card">
      <h3><Icon name="contests" />{ready.length ? 'Contests open for you' : 'Next contest'}</h3>
      {ready.slice(0, 2).map((c) => <p key={c.key}><a href={contestLink(c)}>{c.name}</a>{c.phase === 'running' && ', the clock is running'}</p>)}
      {!ready.length && next && <p><a href={contestLink(next)}>{next.name}</a>, {readiness(progress, next).percent}% ready. It opens at {OPEN_AT}%.</p>}
      <p className="soft">{ready.length > 2 && `${ready.length - 2} more. `}<a href="#/contests">See all contests</a></p>
    </section>
  );
}

function DrillLink() {
  const answered = Math.min(CARDS_A_DAY, answeredToday(useProgress()).length);
  return (
    <section className="card">
      <h3><Icon name="drill" />Guess the pattern</h3>
      <p><a href="#/drill">{answered === CARDS_A_DAY ? 'Done for today. See your result' : answered ? `Continue, ${answered} of ${CARDS_A_DAY} done` : `${CARDS_A_DAY} short problems, no code`}</a></p>
      <p className="soft">About 5 minutes, any time today.</p>
    </section>
  );
}

function CatchUp() {
  const progress = useProgress();
  const missed = missedDays(progress);
  if (!progress.ready || !missed.length) return null;
  const moved = movedToToday(progress);
  const end = addDays(new Date(`${moved.startDate}T00:00`), LAST_DAY - 1);
  return (
    <section className="card catchup">
      <h3>{plural(missed.length, 'day')} to catch up</h3>
      <p>Start with <a href={dayLink(progress, missed[0])}>day {slotOf(progress, missed[0])}, {DAYS[missed[0]].t}</a>.</p>
      <p className="soft">Or move your unfinished days so that they continue from {progress.days[todayOf(progress)]?.done ? 'tomorrow' : 'today'}. The plan then ends on {shortDate(end)}.</p>
      <button className="btn" onClick={() => savePlan(moved)}>Move unfinished days</button>
    </section>
  );
}

function Patterns() {
  const progress = useProgress();
  return (
    <section className="patterns">
      <h2>Your patterns</h2>
      <p className="soft">Problems solved in each pattern, in the order you will learn them. <a href="#/plan">Change the order</a></p>
      <Paged items={byPattern(progress)} size={12} label="Patterns">{(shown) => <div className="cards">
        {shown.map((p) => (
          <a key={p.key} href={dayLink(progress, p.day)} className="card pattern">
            <b>{p.name}</b><span>{p.solved} / {p.total}</span>
            <span className="meter"><i style={{ width: `${(p.solved / p.total) * 100}%` }} /></span>
          </a>
        ))}
      </div>}</Paged>
    </section>
  );
}

export default function HomePage() {
  const progress = useProgress();
  const day = todayOf(progress);
  const items = todoOf(progress, day);
  const left = items.filter((item) => !item.done);
  const due = dueProblems(progress).length;
  const next = idAt(progress, slotOf(progress, day) + 1);
  return (
    <>
      <Hero day={day} left={left} />
      <main className="band">
        <Numbers />
        <div className="in home">
          <div>
            <CatchUp />
            <section className="card">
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
              <DrillLink />
              <Contests />
              <section className="card">
                <h3><Icon name="revision" />Revision</h3>
                <p>{due ? <a href="#/revision">{plural(due, 'problem')} to solve again</a> : 'Nothing is due. Problems return here a few days after you solve them.'}</p>
              </section>
              {next && (
                <section className="card">
                  <h3><Icon name="next" />Up next</h3>
                  <p><a href={dayLink(progress, next)}>Day {slotOf(progress, next)}, {DAYS[next].t}</a></p>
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
