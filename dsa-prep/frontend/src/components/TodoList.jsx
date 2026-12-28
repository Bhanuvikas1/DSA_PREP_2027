import { unbroken } from '../domain/text.js';
import { dayLink, rate, todoOf } from '../domain/plan.js';
import { itemOf, removeProblem, tickTask, update, useProgress } from '../state/progress.js';

const TONES = ['coral', 'sun', 'mint', 'sky', 'pink', 'lilac'];
const RESULT = { hint: 'With hint', stuck: 'Stuck' };

function toggle(progress, day, item) {
  const done = !item.done;
  if (item.session) return update('design', item.session, { status: done ? 'done' : 'not_started' });
  if (!item.problem) return tickTask(day, item.name, done);
  const result = itemOf(progress, 'problems', item.problem);
  if (done) return update('problems', item.problem, rate(result, { status: 'solved' }));
  return result.confidence ? update('problems', item.problem, { status: null }) : removeProblem(item.problem);
}

/** "Read the concept: Two pointers" as what to do and what it is about. */
const partsOf = (title) => (/^(Solve) (.+)$/.exec(title) ?? /^([^:]+): (.+)$/.exec(title) ?? [null, '', title]).slice(1);

/** The tasks of a day as coloured steps. */
export default function TodoList({ day }) {
  const progress = useProgress();
  const items = todoOf(progress, day);
  const next = items.find((item) => !item.done);
  return (
    <ol className="todo">
      {items.map((item, i) => {
        const [what, about] = partsOf(item.title);
        return (
          <li key={item.name} className={`tone ${TONES[i % TONES.length]}${item.done ? ' done' : item === next ? ' next' : ''}`}>
            <input
              type="checkbox" aria-label={`Done: ${item.title}`} checked={item.done} disabled={!progress.ready || Boolean(item.taken)}
              onChange={() => toggle(progress, day, item)}
            />
            <a href={dayLink(progress, day, item.tab)}><small>{what}</small>{unbroken(about)}</a>
            <span>
              {item.problem && item.done && !item.explained && <><a href={dayLink(progress, day, item.tab)}>Explain it</a>. </>}
              {RESULT[item.problem && progress.problems[item.problem]?.status] ?? `${item.minutes} min`}
            </span>
            <i aria-hidden="true">{i + 1}</i>
          </li>
        );
      })}
    </ol>
  );
}
