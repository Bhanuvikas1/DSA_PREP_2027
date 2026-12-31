import { dayMonth, daysBetween } from '../domain/plan.js';
import { solvedLink, solvedProblems } from '../domain/solved.js';
import { useProgress } from '../state/progress.js';

const SHOWN = 4;

function whenOf(at) {
  if (!at) return '';
  const ago = daysBetween(new Date(at), new Date());
  return ago <= 0 ? 'Today' : ago === 1 ? 'Yesterday' : dayMonth(new Date(at));
}

/** The latest problems the user solved. Each opens its saved code and explanation. */
export default function RecentlySolved() {
  const progress = useProgress();
  const solved = solvedProblems(progress);
  return (
    <section className="card recent" data-tour="recent">
      <h3>Recently solved {solved.length > SHOWN && <a href="#/solved">See all {solved.length}</a>}</h3>
      {solved.length > 0 ? (
        <ul>
          {solved.slice(0, SHOWN).map(({ id, title, difficulty, at }) => (
            <li key={id}><a href={solvedLink(id)}>{title}</a><b className={`level ${difficulty}`}>{difficulty}</b><small>{whenOf(at)}</small></li>
          ))}
        </ul>
      ) : <p className="soft">{progress.ready ? 'The problems you solve appear here, with your code and your explanation.' : 'Waiting for your saved progress.'}</p>}
    </section>
  );
}
