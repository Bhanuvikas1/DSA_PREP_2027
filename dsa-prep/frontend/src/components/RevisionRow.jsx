import { PATTERNS } from '../domain/plan.js';
import { aboutProblem } from '../domain/problems.js';
import { useProgress } from '../state/progress.js';
import Confidence from './Confidence.jsx';

const when = (days) => (days < 0 ? `Due since ${-days} ${days === -1 ? 'day' : 'days'}` : days === 0 ? 'Due today' : days === 1 ? 'Due tomorrow' : `Due in ${days} days`);

/** One rated problem in a list: when it comes back, and buttons to rate it again. */
export default function RevisionRow({ id, daysLeft }) {
  const progress = useProgress();
  const { title, difficulty, topics, href } = aboutProblem(progress, id);
  return (
    <div className="revrow">
      <div>
        <a href={href}>{title}</a>
        <p><b className={`level ${difficulty}`}>{difficulty}</b> {topics.length === 1 ? PATTERNS[topics[0]] : 'Mixed topics'}</p>
      </div>
      <span className={daysLeft < 1 ? 'due' : undefined}>{when(daysLeft)}</span>
      <Confidence id={id} title={title} />
    </div>
  );
}
