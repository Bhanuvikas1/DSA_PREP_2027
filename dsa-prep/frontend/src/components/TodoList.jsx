import { dayLink, rate, todoOf } from '../domain/plan.js';
import { itemOf, removeProblem, tickTask, update, useProgress } from '../state/progress.js';

const RESULT = { hint: 'With hint', stuck: 'Stuck' };

function toggle(progress, day, item) {
  const done = !item.done;
  if (item.session) return update('design', item.session, { status: done ? 'done' : 'not_started' });
  if (!item.problem) return tickTask(day, item.name, done);
  const result = itemOf(progress, 'problems', item.problem);
  if (done) return update('problems', item.problem, rate(result, { status: 'solved' }));
  return result.confidence ? update('problems', item.problem, { status: null }) : removeProblem(item.problem);
}

export default function TodoList({ day }) {
  const progress = useProgress();
  const items = todoOf(progress, day);
  const next = items.find((item) => !item.done);
  return (
    <ul className="todo">
      {items.map((item) => (
        <li key={item.name} className={item.done ? 'done' : item === next ? 'next' : undefined}>
          <input
            type="checkbox" aria-label={`Done: ${item.title}`} checked={item.done} disabled={!progress.ready || Boolean(item.taken)}
            onChange={() => toggle(progress, day, item)}
          />
          <a href={dayLink(progress, day, item.tab)}>{item.title}</a>
          <span>
            {item.problem && item.done && !item.explained && <><a href={dayLink(progress, day, item.tab)}>Explain it</a>. </>}
            {RESULT[item.problem && progress.problems[item.problem]?.status] ?? `${item.minutes} min`}
          </span>
        </li>
      ))}
    </ul>
  );
}
