import { slotOf, todayOf } from '../domain/plan.js';
import { itemOf, update, useProgress } from '../state/progress.js';

export default function DoneButton({ day }) {
  const progress = useProgress();
  const { done } = itemOf(progress, 'days', day);
  const label = day === todayOf(progress) ? 'Mark today done' : `Mark day ${slotOf(progress, day)} done`;
  return (
    <button
      className={done ? 'btn' : 'btn go'} disabled={!progress.ready}
      onClick={() => update('days', day, { done: !done, doneAt: done ? null : Date.now() })}
    >
      {done ? 'Done. Undo?' : label}
    </button>
  );
}
