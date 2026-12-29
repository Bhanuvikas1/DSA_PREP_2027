import { useState } from 'react';
import {
  DAYS, PATTERNS, byDifficulty, byPattern, dateOf, dayLink, daysSinceStart, endOf, finishedLessons, hasEnded, idAt, lessonsToday, longDate,
  missedDays, nameOfDay, nextFreeDate, rawToday, shortDate, slotOf, streak, tipOf, todayOf, todoOf, totals, unitOf, weekOf,
} from '../domain/plan.js';
import { unbroken } from '../domain/text.js';
import { OPEN_AT, contestLink, contestPhase, contestsInOrder, pointsOf, readiness } from '../domain/contests.js';
import { CARDS_A_DAY, answeredToday } from '../domain/drill.js';
import { dueProblems } from '../domain/revision.js';
import { savePlan, useProgress } from '../state/progress.js';
import { continueWith, lessonsIn, paceOf } from '../domain/schedule.js';
import PlanGrid from '../components/PlanGrid.jsx';
import Icon from '../components/Icon.jsx';
import { Paged } from '../components/Pager.jsx';
import DoneButton from '../components/DoneButton.jsx';
import ScientistCard from '../components/ScientistCard.jsx';
import StartDate from '../components/StartDate.jsx';
import { scientistOf } from '../domain/scientists.js';
import { hoursText } from '../domain/setup.js';
import TodoList from '../components/TodoList.jsx';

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
    <section className="hero" data-tour="today">
      <p className="daynumber">{nameOfDay(progress, day)} of {lessonsIn(progress)}. {week.title} week</p>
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
    </section>
  );
}

/** The dates of the plan, and every day of it. */
function Plan() {
  const progress = useProgress();
  return (
    <Part title="Your plan">
      <div className="planhd">
        <div>
          <p className="yourplan">{lessonsIn(progress)} lessons, {hoursText(progress.dailyMinutes)} a day, until {shortDate(endOf(progress))}. <a href="#/plan">Change it</a></p>
        </div>
        <StartDate />
      </div>
      <PlanGrid />
    </Part>
  );
}

function Numbers() {
  const progress = useProgress();
  const { solved, explained, problems, daysDone, studyDays } = totals(progress);
  const points = pointsOf(progress);
  const show = (n) => (progress.ready ? n : '–');
  return (
    <section className="card numbers" data-tour="numbers" aria-label="Your progress">
      <h2 id="solved"><b>{show(solved)}</b> of {problems} problems solved</h2>
      <div className="meter" role="progressbar" aria-labelledby="solved" aria-valuemin={0} aria-valuemax={problems} aria-valuenow={solved}>
        <i style={{ width: `${(solved / problems) * 100}%` }} />
      </div>
      <p className="levels">{byDifficulty(progress).map((l) => <span key={l.name}>{l.name} <b>{show(l.solved)}</b> / {l.total}</span>)}</p>
      <dl>
        <div><dt>Points</dt><dd>{show(points.total)}</dd><dd>{show(points.problems)} from problems, {show(points.contests)} from <a href="#/contests">contests</a></dd></div>
        <div><dt>{unitOf(progress) === 'day' ? 'Days' : 'Lessons'} done</dt><dd>{show(daysDone)}</dd><dd>of {studyDays}, with {show(explained)} {explained === 1 ? 'problem' : 'problems'} explained</dd></div>
      </dl>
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

const Practice = ({ icon, href, title, children }) => <li><a href={href}><Icon name={icon} /><span><b>{title}</b><small>{children}</small></span></a></li>;

/** What to do besides the lesson. */
function MorePractice() {
  const progress = useProgress();
  const due = dueProblems(progress).length;
  const answered = Math.min(CARDS_A_DAY, answeredToday(progress).length);
  const contests = contestsInOrder(progress).map((c) => ({ ...c, phase: contestPhase(progress, c) }));
  const ready = contests.filter((c) => c.phase === 'running' || c.phase === 'open');
  const next = contests.find((c) => c.phase === 'locked');
  return (
    <section className="card practice">
      <h3>More practice</h3>
      <ul>
        <Practice icon="revision" href="#/revision" title="Revision">{due ? `${plural(due, 'problem')} to solve again` : 'Nothing is due today'}</Practice>
        <Practice icon="drill" href="#/drill" title="Guess the pattern">
          {answered === CARDS_A_DAY ? 'Done for today' : answered ? `${answered} of ${CARDS_A_DAY} done` : `${CARDS_A_DAY} short problems, about 5 minutes`}
        </Practice>
        {ready.length > 0 && (
          <Practice icon="contests" href={ready.length === 1 ? contestLink(ready[0]) : '#/contests'} title={ready.length === 1 ? 'A contest is open' : `${ready.length} contests are open`}>
            {ready[0].name}{ready[0].phase === 'running' ? ', the clock is running' : ready.length > 1 && ' and more'}
          </Practice>
        )}
        {!ready.length && next && <Practice icon="contests" href={contestLink(next)} title="Next contest">{next.name}, {readiness(progress, next).percent}% ready. It opens at {OPEN_AT}%</Practice>}
      </ul>
    </section>
  );
}

/** A part of Home that starts closed on a phone, so that the page stays short there. */
function Part({ title, children, ...rest }) {
  const [startsOpen] = useState(() => window.matchMedia('(min-width: 760px)').matches);
  return <details className="card part" open={startsOpen} {...rest}><summary><h2>{title}</h2></summary>{children}</details>;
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
    <Part title="Your patterns">
      <p className="soft">Problems solved in each pattern, in the order you will learn them. <a href="#/plan/order">Change the order</a></p>
      <Paged items={byPattern(progress)} size={12} label="Patterns">{(shown) => <div className="cards">
        {shown.map((p) => (
          <a key={p.key} href={dayLink(progress, p.day)} className="pattern">
            <b>{p.name}</b><span>{p.solved} / {p.total}</span>
            <span className="meter"><i style={{ width: `${(p.solved / p.total) * 100}%` }} /></span>
          </a>
        ))}
      </div>}</Paged>
    </Part>
  );
}

export default function HomePage() {
  const progress = useProgress();
  const day = todayOf(progress);
  const items = todoOf(progress, day);
  const left = items.filter((item) => !item.done);
  const next = slotOf(progress, day) < lessonsIn(progress) && idAt(progress, slotOf(progress, day) + 1);
  return (
    <main className="band home">
      <div className="in">
        <CatchUp />
        <div className="first">
          <div className="card work">
            <Hero day={day} left={left} />
            {items.length > 0 && (
              <section data-tour="todo">
                <div className="todohd">
                  <h3>To do today <span>{items.length - left.length} of {items.length} done</span></h3>
                  <DoneButton day={day} />
                </div>
                <TodoList day={day} />
              </section>
            )}
            {next && <p className="upnext">Up next: <a href={dayLink(progress, next)}>{nameOfDay(progress, next)}, {DAYS[next].title}</a>, {shortDate(dateOf(progress, next))}</p>}
          </div>
          <div className="stack">
            <Numbers />
            <Streak day={day} />
            <MorePractice />
          </div>
        </div>
        <Plan />
        <div className="extra">
          <Tip day={day} />
          <ScientistCard scientist={scientistOf()} />
        </div>
        <Patterns />
      </div>
    </main>
  );
}
