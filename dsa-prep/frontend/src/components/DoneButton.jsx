import { lessonsToday, nameOfDay } from '../domain/plan.js';
import { itemOf, update, useProgress } from '../state/progress.js';

export default function DoneButton({ day }) {
  const progress = useProgress();
  const { done } = itemOf(progress, 'days', day);
  const today = lessonsToday(progress);
  const label = today.length === 1 && today[0] === day ? 'Mark today done' : `Mark ${nameOfDay(progress, day).toLowerCase()} done`;
  return (
    <button
      className={done ? 'btn' : 'btn go'} disabled={!progress.ready}
      onClick={() => update('days', day, { done: !done, doneAt: done ? null : Date.now() })}
    >
      {done ? 'Done. Undo?' : label}
    </button>
  );
}
