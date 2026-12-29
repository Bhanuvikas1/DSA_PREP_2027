import { DAYS, dateOf, idAt, nameOfDay, shortDate, slotName, slotOf, todayOf } from '../domain/plan.js';
import { lessonsIn } from '../domain/schedule.js';
import { useProgress } from '../state/progress.js';

/** The whole plan as small squares, one for each day. The calendar on All days has the same links for the keyboard. */
export default function PlanGrid() {
  const progress = useProgress();
  const today = slotOf(progress, todayOf(progress));
  const count = lessonsIn(progress);
  return (
    <div className="plangrid" role="img" aria-label={`Your plan as ${count} squares. You are at ${slotName(progress, today).toLowerCase()}.`}>
      {Array.from({ length: count }, (_, i) => {
        const slot = i + 1;
        const id = idAt(progress, slot);
        const done = Boolean(progress.days[id]?.done);
        const kind = `${done ? 'done ' : ''}${slot === today ? 'today ' : ''}${DAYS[id].kind === 'rest' ? 'rest' : ''}`;
        return <a key={slot} href={`#/day/${slot}`} tabIndex={-1} className={kind} title={`${nameOfDay(progress, id)}, ${shortDate(dateOf(progress, id))}: ${DAYS[id].title}${done ? ', done' : ''}`}>{slot}</a>;
      })}
    </div>
  );
}
