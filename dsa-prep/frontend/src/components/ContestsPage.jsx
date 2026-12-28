import {
  CONTEST_MINUTES, attemptOf, contestLink, contestPhase, contestSlot, contestsInOrder, pointsOf,
} from '../extras.js';
import { PATTERNS } from '../plan.js';
import { useProgress } from '../progress.js';
import Banner from './Banner.jsx';

const ORDER = [['running', 'Running now'], ['waiting', 'Ready for you'], ['later', 'Later in the plan'], ['over', 'Taken']];

function note(progress, c, phase) {
  const attempt = attemptOf(progress, c);
  if (phase === 'over') return `Best score ${attempt.best} of 100`;
  if (phase === 'running') return 'The clock is running';
  if (phase === 'waiting') return `${CONTEST_MINUTES} minutes`;
  return c.mixed ? `On day ${contestSlot(progress, c)}` : `After day ${contestSlot(progress, c)}`;
}

export default function ContestsPage() {
  const progress = useProgress();
  const list = contestsInOrder(progress).map((c) => ({ ...c, phase: contestPhase(progress, c) }));
  const { contests } = pointsOf(progress);
  return (
    <>
      <Banner
        title="Contests"
        side={<p className="clock">{progress.ready ? contests : '–'}<span> of {list.length * 100} points</span></p>}
      >
        <p>There is one for each topic, four that mix topics, and a final one. Topic contests are extra: take them when you have time. Skipping one never breaks your streak.</p>
      </Banner>
      <main className="band"><div className="in contests">
        {ORDER.map(([phase, title]) => {
          const some = list.filter((c) => c.phase === phase);
          return some.length > 0 && (
            <section key={phase}>
              <h2>{title}</h2>
              <ul>
                {some.map((c) => (
                  <li key={c.key}>
                    <a href={contestLink(c)}>
                      <b>{c.name}</b>
                      <span>{note(progress, c, phase)}</span>
                      {c.mixed && <small>{c.key === 'final' ? 'All topics' : c.topics.map((t) => PATTERNS[t]).join(', ')}</small>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div></main>
    </>
  );
}
