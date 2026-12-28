import { useState } from 'react';
import { DAYS, DAY_NUMBERS, LAST_DAY, PATTERNS, PROBLEMS, QUESTIONS, QUESTION_ON, WEEKS, dateOf, rawToday, shortDate } from '../plan.js';
import { useProgress } from '../progress.js';
import Banner from './Banner.jsx';
import StartDate from './StartDate.jsx';

const ROWS = DAY_NUMBERS.map((day) => {
  const d = DAYS[day];
  const question = QUESTION_ON[day] ? `New: ${QUESTIONS[QUESTION_ON[day]].t}. ` : '';
  const hidden = d.k === 'mock';
  const titles = (ids) => ids.map((id) => PROBLEMS[id].title).join(', ');
  return {
    day, title: d.t,
    detail: question + (hidden ? 'Two unseen problems' : titles(d.pr)),
    search: [d.t, PATTERNS[d.p], question, hidden ? 'mock' : titles([...d.pr, ...d.st])].join(' ').toLowerCase(),
  };
});

const dayMonth = (date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

function Calendar() {
  const progress = useProgress();
  const today = rawToday(progress);
  return WEEKS.map((week, i) => (
    <section className="weekrow" key={week.title}>
      <h3><span>Week {i + 1}</span>{week.title}</h3>
      <div>
        {week.days.map((day) => {
          const done = Boolean(progress.days[day]?.done);
          return (
            <a key={day} href={`#/day/${day}`} className={`${DAYS[day].k}${done ? ' done' : ''}${day === today ? ' today' : ''}`}>
              <span><b>{day}</b>{dayMonth(dateOf(progress, day))}</span>
              {DAYS[day].t}
              {done && <em>Done</em>}
            </a>
          );
        })}
      </div>
    </section>
  ));
}

function Results({ words }) {
  const progress = useProgress();
  const rows = ROWS.filter((r) => r.search.includes(words));
  if (!rows.length) return <p>No day matches that. Try a pattern, a problem name or its number.</p>;
  return rows.map((r) => (
    <a className="row" key={r.day} href={`#/day/${r.day}`}>
      <b>{r.day}</b><span>{shortDate(dateOf(progress, r.day))}{progress.days[r.day]?.done && ', done'}</span><b>{r.title}</b><span>{r.detail}</span>
    </a>
  ));
}

export default function AllDaysPage() {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  return (
    <>
      <Banner title={`All ${LAST_DAY} days`} side={<StartDate />}>
        <label htmlFor="q">Find a topic or problem</label>
        <input id="q" type="search" placeholder="Try graph, or 560" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
      </Banner>
      <main className="band"><div className="in">{words ? <Results words={words} /> : <Calendar />}</div></main>
    </>
  );
}
