import { useState } from 'react';
import {
  DAYS, byDifficulty, byPattern, dateOf, dayLink, daysSinceStart, endOf, finishedLessons, hasEnded, lessonsToday, longDate,
  missedDays, nameOfDay, nextFreeDate, rawToday, shortDate, slotOf, streak, tipOf, todayOf, todoOf, totals, unitOf, weekOf,
} from '../domain/plan.js';
import { pointsOf } from '../domain/contests.js';
import { savePlan, useProgress } from '../state/progress.js';
import { continueWith, lessonsIn } from '../domain/schedule.js';
import Banner from '../components/Banner.jsx';
import Options from '../components/Options.jsx';
import PlanGrid from '../components/PlanGrid.jsx';
import PlanSettings from '../components/PlanSettings.jsx';
import Icon from '../components/Icon.jsx';
import { Paged } from '../components/Pager.jsx';
import ScientistCard from '../components/ScientistCard.jsx';
import { scientistOf } from '../domain/scientists.js';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** The lessons of today, in short. The lesson itself is on its own page. */
function Today() {
  const progress = useProgress();
  return (
    <section className="card todaycard" data-tour="today">
      <h3>Today</h3>
      <ul>
        {lessonsToday(progress).map((id) => {
          const items = todoOf(progress, id);
          const done = items.filter((item) => item.done).length;
          return (
            <li key={id}>
              <small>{nameOfDay(progress, id)}, {shortDate(dateOf(progress, id))}</small>
              <a href={dayLink(progress, id)}>{DAYS[id].title}</a>
              <small>{progress.days[id]?.done ? 'Done. Well done.' : items.length ? `${done} of ${items.length} tasks done` : 'Rest days do not break your streak.'}</small>
            </li>
          );
        })}
      </ul>
    </section>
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
      <p className="soft">Problems solved in each pattern, in the order you will learn them.</p>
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

/** The big button at the top: what to do now. */
function Now({ day }) {
  const progress = useProgress();
  const left = todoOf(progress, day).filter((item) => !item.done);
  const name = nameOfDay(progress, day).toLowerCase();
  if (progress.days[day]?.done || !left.length || daysSinceStart(progress) < 0 || hasEnded(progress)) return <a className="btn" href={dayLink(progress, day)}>Open {name}</a>;
  const isStarted = left.length < todoOf(progress, day).length;
  return <a className="btn go" href={dayLink(progress, day, left[0].tab)}>{isStarted ? 'Continue' : 'Start'} {name}<Icon name="next" /></a>;
}

function whereYouAre(progress, day) {
  const since = daysSinceStart(progress);
  if (since < 0) return `It starts ${since === -1 ? 'tomorrow' : `in ${-since} days`} and ends on ${longDate(endOf(progress))}.`;
  if (hasEnded(progress)) return `It ended on ${longDate(endOf(progress))}. Choose new dates below to go on.`;
  return `You are at ${nameOfDay(progress, day).toLowerCase()} of ${lessonsIn(progress)}. You finish on ${longDate(endOf(progress))}.`;
}

/** The plan of the user: its settings, how far they are, and everything they can do. */
export default function HomePage({ opensOrder }) {
  const progress = useProgress();
  const day = todayOf(progress);
  const isNew = progress.ready && daysSinceStart(progress) <= 0 && !totals(progress).daysDone && !totals(progress).solved;
  return (
    <>
      <Banner title={isNew ? 'Set up your plan' : 'Your plan'} side={<Now day={day} />}>
        <p>{isNew && 'Choose your dates and your time below. You can change them whenever you like. '}{whereYouAre(progress, day)}{isNew && <> New to DSA? <a href="#/start">Start with the basics</a>.</>}</p>
      </Banner>
      <main className="band home">
        <div className="in">
          <CatchUp />
          <PlanSettings key={opensOrder ? 'order' : 'plan'} opensOrder={opensOrder} />
          <Options />
          <h2>How far you are</h2>
          <div className="trio">
            <Today />
            <Numbers />
            <Streak day={day} />
          </div>
          <Part title="Every day of your plan"><PlanGrid /></Part>
          <Patterns />
          <div className="extra">
            <Tip day={day} />
            <ScientistCard scientist={scientistOf()} />
          </div>
        </div>
      </main>
    </>
  );
}
