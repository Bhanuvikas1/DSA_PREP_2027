import { useState } from 'react';
import {
  DAYS, PATTERNS, PROBLEMS, QUESTIONS, dateOf, dayLink, dayMonth, daysSinceStart, isExtra, lessonsToday, questionOn, shortDate, slotOf, unitOf, weeksOf,
} from '../domain/plan.js';
import { extrasOf, lessonsIn, orderOf } from '../domain/schedule.js';
import { useProgress } from '../state/progress.js';
import Banner from '../components/Banner.jsx';
import PlanGrid from '../components/PlanGrid.jsx';
import { Paged } from '../components/Pager.jsx';

const WEEKS = 4; // on one page

const rowOf = (progress, day) => {
  const d = DAYS[day];
  const question = questionOn(progress, day) ? `New: ${QUESTIONS[questionOn(progress, day)].title}. ` : '';
  const hidden = d.kind === 'mock';
  const titles = (ids) => ids.map((id) => PROBLEMS[id].title).join(', ');
  return {
    day, title: d.title,
    detail: question + (d.contest ? 'Contest with three unseen problems' : hidden ? 'Two unseen problems' : titles(d.problems)),
    search: [d.title, PATTERNS[d.pattern], question, hidden ? 'mock contest' : titles([...d.problems, ...d.extraProblems])].join(' ').toLowerCase(),
  };
};

function Calendar() {
  const progress = useProgress();
  const since = daysSinceStart(progress);
  const today = since < 0 ? [] : lessonsToday(progress);
  const weeks = weeksOf(progress);
  const now = Math.floor(Math.min(weeks.length - 1, Math.max(0, Math.floor(since / 7))) / WEEKS);
  return (
    <Paged
      key={progress.ready} items={weeks} size={WEEKS} start={now} label="Weeks"
      nameOf={(i) => `Weeks ${i * WEEKS + 1} to ${Math.min(weeks.length, (i + 1) * WEEKS)}`}
    >
      {(shown) => shown.map((week) => <Week key={week.number} week={week} today={today} />)}
    </Paged>
  );
}

function Week({ week, today }) {
  const progress = useProgress();
  return (
    <section className="weekrow">
      <h3>{week.number && <span>Week {week.number}</span>}{week.title}</h3>
      <div>
        {week.ids.map((day) => {
          const slot = slotOf(progress, day);
          const done = Boolean(progress.days[day]?.done);
          return (
            <a key={day} href={dayLink(progress, day)} className={`${DAYS[day].kind}${done ? ' done' : ''}${today.includes(day) ? ' today' : ''}`}>
              <span>{!isExtra(progress, day) && <><b>{slot}</b>{dayMonth(dateOf(progress, day))}</>}</span>
              {DAYS[day].title}
              {done && <em>Done</em>}
            </a>
          );
        })}
      </div>
    </section>
  );
}

/** What did not fit into the time of the user. */
function Extras() {
  const ids = extrasOf(useProgress());
  if (!ids.length) return null;
  return (
    <details className="extras">
      <summary>{ids.length} extra lessons</summary>
      <p className="soft">These did not fit into your time. You can still open them, but they never count as missed.</p>
      <Week week={{ title: 'Extra lessons', ids }} today={[]} />
    </details>
  );
}

function Results({ words }) {
  const progress = useProgress();
  const rows = orderOf(progress).map((day) => rowOf(progress, day)).filter((r) => r.search.includes(words));
  if (!rows.length) return <p>Nothing matches that. Try a pattern, a problem name or its number.</p>;
  return <Paged key={words} items={rows} size={12} label="Results">{(shown) => shown.map((r) => (
    <a className="row" key={r.day} href={dayLink(progress, r.day)}>
      <b>{isExtra(progress, r.day) ? '+' : slotOf(progress, r.day)}</b><span>{isExtra(progress, r.day) ? 'Extra' : shortDate(dateOf(progress, r.day))}{progress.days[r.day]?.done && ', done'}</span><b>{r.title}</b><span>{r.detail}</span>
    </a>
  ))}</Paged>;
}

export default function AllDaysPage() {
  const progress = useProgress();
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  return (
    <>
      <Banner title={`All ${lessonsIn(progress)} ${unitOf(progress)}s`} side={<a className="btn" href="#/plan">Change the plan</a>}><p>Your whole plan. Open any part of it.</p></Banner>
      <main className="band"><div className="in">
        <div className="filters">
          <input type="search" placeholder="Search a topic or problem, such as graph or 560" aria-label="Search a topic or problem" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {words ? <Results words={words} /> : <><section className="card"><PlanGrid /></section><Calendar /><Extras /></>}
      </div></main>
    </>
  );
}
