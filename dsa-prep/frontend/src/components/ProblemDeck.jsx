import { PROBLEMS } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';
import ProblemRow from './ProblemRow.jsx';
import Steps from './Steps.jsx';

/** Problems one at a time. `extra` are optional ones after the others. `linkOf` gives the address of a place, from 1. `after` stands where the last one has no next. */
export default function ProblemDeck({ ids, extra = [], page, linkOf, hidePattern, after }) {
  const progress = useProgress();
  const all = [...ids, ...extra];
  if (!all.length) return null;
  const at = Math.min(all.length, Math.max(1, page || 1)) - 1;
  const titleOf = (id, i) => (extra.includes(id) ? `Extra: ${PROBLEMS[id].title}` : hidePattern && !progress.problems[id]?.status ? `Problem ${i + 1}` : PROBLEMS[id].title);
  return (
    <div className="deck">
      <Steps label="Problems" at={at} after={after} pages={all.map((id, i) => ({ title: titleOf(id, i), href: linkOf(i + 1), done: Boolean(progress.problems[id]?.status) }))}>
        <ProblemRow key={all[at]} id={all[at]} hidePattern={hidePattern} isWide />
      </Steps>
    </div>
  );
}
