import {
  DAYS, PATTERNS, byDifficulty, byPattern, dateOf, dayLink, daysSinceStart, endOf, finishedLessons, hasEnded, idAt, lessonsToday, longDate,
  missedDays, nameOfDay, nextFreeDate, rawToday, shortDate, slotOf, streak, tipOf, todayOf, todoOf, totals, unitOf, weekOf,
} from '../domain/plan.js';
import { OPEN_AT, contestLink, contestPhase, contestsInOrder, pointsOf, readiness } from '../domain/contests.js';
import { CARDS_A_DAY, answeredToday } from '../domain/drill.js';
import { dueProblems } from '../domain/revision.js';
import { savePlan, useProgress } from '../state/progress.js';
import { continueWith, lessonsIn, paceOf } from '../domain/schedule.js';
import Icon from '../components/Icon.jsx';
import { Paged } from '../components/Pager.jsx';
import DoneButton from '../components/DoneButton.jsx';
import Motif from '../components/Motif.jsx';
import ScientistCard from '../components/ScientistCard.jsx';
import StartDate from '../components/StartDate.jsx';
import { scientistOf } from '../domain/scientists.js';
import { hoursText } from '../domain/setup.js';
import TodoList from '../components/TodoList.jsx';
import Trail from '../components/Trail.jsx';

/** Keeps a word such as Big-O on one line: a word joiner after the hyphen forbids the break. */
const unbroken = (title) => title.replace(/-(?=\S)/g, '-\u2060');

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Hero({ day, left }) {
  const progress = useProgress();
  const d = DAYS[day];
  const since = daysSinceStart(progress);
  const week = weekOf(progress, day);
  const done = Boolean(progress.days[day]?.done);
  const minutes = Math.min(progress.dailyMinutes, left.reduce((sum, item) => sum + item.minutes, 0));
  const started = left.length < todoOf(progress, day).length;
  const when = since === -1 ? 'Starts tomorrow, ' : since < 0 ? `Starts in ${-since} days, ` : hasEnded(progress) ? 'The plan has ended. Last day: ' : '';
  const others = lessonsToday(progress).filter((id) => id !== day);
  return (
    <section className="hero">
      <Motif scientist={scientistOf()} />
      <div className="in">
        <div data-tour="today">
          <p className="weekname">{week.title} week</p>
          <p className="daynumber">{nameOfDay(progress, day)} <span>of {lessonsIn(progress)}, week {week.number}</span></p>
          <h2><a href={dayLink(progress, day)}>{unbroken(d.title)}</a></h2>
          <p>{when}{longDate(since < 0 || hasEnded(progress) || paceOf(progress) >= 1 ? dateOf(progress, day) : new Date())}{d.kind === 'study' && `. ${PATTERNS[d.pattern]}`}</p>
          {d.kind === 'rest' && <p>No study today. Rest days do not break your streak.</p>}
          {paceOf(progress) < 1 && !done && d.kind !== 'rest' && <p>A lesson takes about 2 hours. With {hoursText(progress.dailyMinutes)} a day, you can spread it over {Math.ceil(1 / paceOf(progress))} days.</p>}
          {others.length > 0 && <p>Also today: {others.map((id, i) => <span key={id}>{i > 0 && ', '}<a href={dayLink(progress, id)}>{DAYS[id].title}</a>{progress.days[id]?.done && ' (done)'}</span>)}</p>}
          {done && <p className="strong">This {unitOf(progress)} is done. Well done.</p>}
          <div className="nav">
            {d.kind !== 'rest' && !done && left.length > 0 && (
              <a className="btn go" href={dayLink(progress, day, left[0].tab)}>{started ? 'Continue' : 'Start'}, {minutes} min</a>
            )}
            {d.kind !== 'rest' && !done && !left.length && <DoneButton day={day} />}
            <a className="btn" href={dayLink(progress, day)}>Open {nameOfDay(progress, day).toLowerCase()}</a>
            {!totals(progress).daysDone && <a className="btn" href="#/start">New to DSA? Start here</a>}
          </div>
          <StartDate />
          <p className="yourplan">Your plan: {lessonsIn(progress)} lessons, {hoursText(progress.dailyMinutes)} a day, until {shortDate(endOf(progress))}. <a href="#/plan">Change it</a></p>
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
    <section className="numbers" data-tour="numbers" aria-label="Your progress">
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
        <h2><b>{show(daysDone)}</b> of {studyDays} {unitOf(progress)}s done</h2>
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
      <p>DSA tip for {nameOfDay(progress, day).toLowerCase()}</p>
      <h2>{tip.title}</h2>
      <p>{tip.text}</p>
    </section>
  );
}

function Streak({ day }) {
  const progress = useProgress();
  const { current, best } = streak(progress);
  const today = rawToday(progress);
  const unit = unitOf(progress);
  const text = today < 1 ? `It starts when you finish ${unit} 1.`
    : DAYS[day].kind === 'rest' ? 'Today is a rest day, so your streak is safe.'
      : progress.days[day]?.done ? 'Today is counted.'
        : current ? 'Mark today done to keep it going.' : 'Mark today done to start one.';
  return (
    <section className="card streak" data-tour="streak">
      <h3><b>{progress.ready ? current : '–'}</b> {current === 1 ? unit : `${unit}s`} in a row</h3>
      <div className="week">
        {weekOf(progress, day).ids.map((d) => {
          const slot = slotOf(progress, d);
          const date = dateOf(progress, d);
          const done = Boolean(progress.days[d]?.done);
          return (
            <a
              key={d} href={dayLink(progress, d)} title={`${nameOfDay(progress, d)}, ${DAYS[d].title}`} aria-label={`${nameOfDay(progress, d)}, ${shortDate(date)}${done ? ', done' : ''}`}
              className={`${done ? 'done ' : ''}${lessonsToday(progress).includes(d) && today > 0 ? 'today ' : ''}${DAYS[d].kind === 'rest' ? 'rest' : ''}`}
            >
              {date.toLocaleDateString('en-GB', { weekday: 'short' })}<i>{slot}</i>
            </a>
          );
        })}
      </div>
      <p className="soft">{text}{best > current && ` Your best is ${plural(best, unit)}.`}</p>
    </section>
  );
}

/** The plan with every finished day first, so that the first unfinished one falls on today or, if today is done, on tomorrow. */
const movedToToday = (progress) => continueWith(progress, nextFreeDate(progress), finishedLessons(progress));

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
  return (
    <section className="card catchup">
      <h3>{plural(missed.length, unitOf(progress))} to catch up</h3>
      <p>Start with <a href={dayLink(progress, missed[0])}>{nameOfDay(progress, missed[0]).toLowerCase()}, {DAYS[missed[0]].title}</a>.</p>
      <p className="soft">Or move your unfinished {unitOf(progress)}s so that they continue from {progress.days[todayOf(progress)]?.done ? 'tomorrow' : 'today'}. The plan then ends on {shortDate(endOf(moved))}.</p>
      <button className="btn" onClick={() => savePlan(moved)}>Move unfinished {unitOf(progress)}s</button>
    </section>
  );
}

function Patterns() {
  const progress = useProgress();
  return (
    <section className="patterns">
      <h2>Your patterns</h2>
      <p className="soft">Problems solved in each pattern, in the order you will learn them. <a href="#/plan/order">Change the order</a></p>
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
  const next = slotOf(progress, day) < lessonsIn(progress) && idAt(progress, slotOf(progress, day) + 1);
  return (
    <>
      <Hero day={day} left={left} />
      <main className="band">
        <Numbers />
        <div className="in home">
          <div>
            <CatchUp />
            <section className="card" data-tour="todo">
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
                <p>{due ? <a href="#/revision">{plural(due, 'problem')} to solve again</a> : 'Nothing is due today.'}</p>
                <p className="soft">Confidence 3 or less comes back every 3 days, 4 or 5 every 10 days. <a href="#/solved">See your solved problems</a></p>
              </section>
              {next && (
                <section className="card">
                  <h3><Icon name="next" />Up next</h3>
                  <p><a href={dayLink(progress, next)}>{nameOfDay(progress, next)}, {DAYS[next].title}</a></p>
                  <p className="soft">{shortDate(dateOf(progress, next))}</p>
                </section>
              )}
            </div>
          </div>
          <aside>
            <ScientistCard scientist={scientistOf()} />
            <Tip day={day} />
            <Streak day={day} />
          </aside>
          <Patterns />
        </div>
      </main>
    </>
  );
}
