import { DAYS, WEEKS, dateOf, rawToday, shortDate } from '../plan.js';
import { useProgress } from '../progress.js';

export default function PlanMap({ selected }) {
  const progress = useProgress();
  const today = rawToday(progress);
  const range = (days) => [days[0], days[days.length - 1]]
    .map((d) => dateOf(progress, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })).join(' to ');
  return (
    <nav className="map" aria-label="Days">
      {WEEKS.map((week) => (
        <div className="wk" key={week.title} style={week.style}>
          <p><b>{week.title}</b><br />{range(week.days)}</p>
          <div className="stops">
            {week.days.map((d) => {
              const done = Boolean(progress.days[d]?.done);
              const label = `Day ${d}, ${shortDate(dateOf(progress, d))}, ${DAYS[d].t}${done ? ', done' : ''}`;
              return (
                <a key={d} href={`#/day/${d}`} title={label} aria-label={label} aria-current={d === selected ? 'page' : undefined}
                  className={`stop ${DAYS[d].k}${done ? ' done' : ''}${d === today ? ' today' : ''}`}><i>{d}</i></a>
              );
            })}
          </div>
        </div>
      ))}
      <p className="sm">Round stops are pattern days, square stops are system design, double rings are reviews and mocks, and small stops are rest. A filled stop is done. The black ring is today.</p>
    </nav>
  );
}
