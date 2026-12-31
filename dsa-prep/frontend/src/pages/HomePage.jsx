import {
  DAYS, byDifficulty, byPattern, dateOf, dayLink, daysSinceStart, endOf, finishedLessons, lessonsToday,
  missedDays, nameOfDay, nextFreeDate, rawToday, shortDate, slotOf, streak, tipOf, todayOf, totals, unitOf, weekOf,
} from '../domain/plan.js';
import { pointsOf } from '../domain/contests.js';
import { savePlan, useProgress } from '../state/progress.js';
import { continueWith } from '../domain/schedule.js';
import PageButtons from '../components/PageButtons.jsx';
import RecentlySolved from '../components/RecentlySolved.jsx';
import SolvedWheel from '../components/SolvedWheel.jsx';
import Welcome from '../components/Welcome.jsx';
import ScientistCard from '../components/ScientistCard.jsx';
import { scientistOf } from '../domain/scientists.js';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Numbers() {
  const progress = useProgress();
  const { daysDone, studyDays } = totals(progress);
  const points = pointsOf(progress);
  const show = (n) => (progress.ready ? n : '–');
  return (
    <section className="card numbers" data-tour="numbers" aria-label="Your progress">
      <h3>Problems solved</h3>
      <SolvedWheel patterns={byPattern(progress)} levels={byDifficulty(progress)} isReady={progress.ready} />
      <p className="soft"><b>{show(points.total)}</b> points and <b>{show(daysDone)}</b> of {studyDays} {unitOf(progress)}s done</p>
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

/** Where the user stands, and a button for everything else. It should fit on about one screen, so new parts get their own page. */
export default function HomePage() {
  const progress = useProgress();
  const day = todayOf(progress);
  const isNew = progress.ready && daysSinceStart(progress) <= 0 && !totals(progress).daysDone && !totals(progress).solved;
  return (
    <>
      <Welcome isNew={isNew} />
      <main className="band home">
        <div className="in">
          <CatchUp />
          <div className="trio">
            <Numbers />
            <Streak day={day} />
            <RecentlySolved />
          </div>
          <PageButtons />
          <div className="extra">
            <Tip day={day} />
            <ScientistCard scientist={scientistOf()} />
          </div>
        </div>
      </main>
    </>
  );
}
