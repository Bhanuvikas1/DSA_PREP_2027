import { DAYS, WEEKS, dateOf, rawToday, shortDate } from '../plan.js';
import { useProgress } from '../progress.js';

/** One week as a line with a stop for each day. */
export function WeekLine({ week }) {
  const progress = useProgress();
  const today = rawToday(progress);
  const [from, to] = [week.days[0], week.days[week.days.length - 1]]
    .map((d) => dateOf(progress, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }));
  return (
    <div className="wk" style={week.style}>
      <p><b>{week.title}</b><br />{from} to {to}</p>
      <div className="stops">
        {week.days.map((d) => {
          const done = Boolean(progress.days[d]?.done);
          const label = `Day ${d}, ${shortDate(dateOf(progress, d))}, ${DAYS[d].t}${done ? ', done' : ''}`;
          return (
            <a key={d} href={`#/day/${d}`} title={label} aria-label={label}
              className={`stop ${DAYS[d].k}${done ? ' done' : ''}${d === today ? ' today' : ''}`}><i>{d}</i></a>
          );
        })}
      </div>
    </div>
  );
}

export default function PlanMap() {
  return (
    <>
      <nav className="map" aria-label="Days">{WEEKS.map((week) => <WeekLine key={week.title} week={week} />)}</nav>
      <p className="sm lead">Round stops are pattern days, square stops are system design, double rings are reviews and mocks, and small stops are rest. A filled stop is done. The outer ring is today.</p>
    </>
  );
}
