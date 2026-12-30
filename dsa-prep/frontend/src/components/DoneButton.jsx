import { lessonsToday, nameOfDay, todoOf } from '../domain/plan.js';
import { itemOf, update, useProgress } from '../state/progress.js';

/** It only stands out when nothing else is left to do. */
export default function DoneButton({ day }) {
  const progress = useProgress();
  const { done } = itemOf(progress, 'days', day);
  const today = lessonsToday(progress);
  const label = today.length === 1 && today[0] === day ? 'Mark today done' : `Mark ${nameOfDay(progress, day).toLowerCase()} done`;
  return (
    <button
      className={done || todoOf(progress, day).some((item) => !item.done) ? 'btn' : 'btn go'} disabled={!progress.ready}
      onClick={() => update('days', day, { done: !done, doneAt: done ? null : Date.now() })}
    >
      {done ? 'Done. Undo?' : label}
    </button>
  );
}
