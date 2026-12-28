import { useState } from 'react';
import { DAYS, DAY_NUMBERS, PATTERNS, PROBLEMS, QUESTIONS, QUESTION_ON, dateOf, shortDate } from '../plan.js';
import { useProgress } from '../progress.js';
import PlanMap from './PlanMap.jsx';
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

export default function AllDaysPage() {
  const progress = useProgress();
  const [query, setQuery] = useState('');
  const rows = ROWS.filter((r) => r.search.includes(query.trim().toLowerCase()));
  return (
    <div className="page">
      <div className="dayhd"><h2>All 90 days</h2><StartDate /></div>
      <PlanMap />
      <p className="lead"><label htmlFor="q">Find a topic or problem</label></p>
      <input id="q" type="search" placeholder="Try graph, or 560" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
      {rows.map((r) => (
        <a className="row" key={r.day} href={`#/day/${r.day}`}>
          <b>{r.day}</b><span>{shortDate(dateOf(progress, r.day))}{progress.days[r.day]?.done && ', done'}</span><b>{r.title}</b><span>{r.detail}</span>
        </a>
      ))}
      {!rows.length && <p className="sm">No day matches that. Try a pattern, a problem name or its number.</p>}
    </div>
  );
}
