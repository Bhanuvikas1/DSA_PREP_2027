import { useState } from 'react';
import {
  DAYS, LAST_DAY, PATTERNS, PROBLEMS, QUESTIONS, dateOf, dayLink, dayMonth, questionOn, rawToday, shortDate, slotOf, weeksOf,
} from '../domain/plan.js';
import { orderOf } from '../domain/schedule.js';
import { useProgress } from '../state/progress.js';
import Banner from '../components/Banner.jsx';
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
  const today = rawToday(progress);
  const weeks = weeksOf(progress);
  const now = Math.floor((Math.min(LAST_DAY, Math.max(1, today)) - 1) / 7 / WEEKS);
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
      <h3><span>Week {week.number}</span>{week.title}</h3>
      <div>
        {week.ids.map((day) => {
          const slot = slotOf(progress, day);
          const done = Boolean(progress.days[day]?.done);
          return (
            <a key={day} href={dayLink(progress, day)} className={`${DAYS[day].kind}${done ? ' done' : ''}${slot === today ? ' today' : ''}`}>
              <span><b>{slot}</b>{dayMonth(dateOf(progress, day))}</span>
              {DAYS[day].title}
              {done && <em>Done</em>}
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Results({ words }) {
  const progress = useProgress();
  const rows = orderOf(progress).map((day) => rowOf(progress, day)).filter((r) => r.search.includes(words));
  if (!rows.length) return <p>No day matches that. Try a pattern, a problem name or its number.</p>;
  return <Paged key={words} items={rows} size={12} label="Results">{(shown) => shown.map((r) => (
    <a className="row" key={r.day} href={dayLink(progress, r.day)}>
      <b>{slotOf(progress, r.day)}</b><span>{shortDate(dateOf(progress, r.day))}{progress.days[r.day]?.done && ', done'}</span><b>{r.title}</b><span>{r.detail}</span>
    </a>
  ))}</Paged>;
}

export default function AllDaysPage() {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  return (
    <>
      <Banner title={`All ${LAST_DAY} days`} side={<a className="btn" href="#/plan">Change the order</a>}>
        <label htmlFor="q">Find a topic or problem</label>
        <input id="q" type="search" placeholder="Try graph, or 560" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
      </Banner>
      <main className="band"><div className="in">{words ? <Results words={words} /> : <Calendar />}</div></main>
    </>
  );
}
