import { practiceLink, practiceOf } from '../domain/practice.js';
import { itemOf, useProgress } from '../state/progress.js';

const STATUS = { solved: 'Solved', hint: 'Solved with a hint', stuck: 'Stuck' };

/** The new problems at the end of a lesson, from easy to hard. */
export default function NewProblems({ day }) {
  const progress = useProgress();
  const problems = practiceOf(day);
  return (
    <>
      <h3>{problems.length} new problems for this pattern</h3>
      <p>We wrote these problems for this lesson, and did not take them from another website. So you can&apos;t just remember an answer. If you can solve them, you understand the pattern.</p>
      <ol className="newones">
        {problems.map((p) => {
          const { status } = itemOf(progress, 'problems', p.id);
          return (
            <li key={p.id}>
              <a href={practiceLink(p.id)}>{p.title}</a>
              <p><b className={`level ${p.difficulty}`}>{p.difficulty}</b> About {p.minutes} min{status && <>, <b>{STATUS[status]}</b></>}</p>
            </li>
          );
        })}
      </ol>
      <p className="soft">You don&apos;t have to solve all of them today. They are extra practice, and they don&apos;t change your to-do list. Come back for one whenever you have 20 minutes.</p>
    </>
  );
}
