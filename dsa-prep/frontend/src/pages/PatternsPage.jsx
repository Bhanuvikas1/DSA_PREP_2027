import Banner from '../components/Banner.jsx';
import { byPattern, dayLink } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';

/** The problems solved in each pattern. */
export default function PatternsPage() {
  const progress = useProgress();
  return (
    <>
      <Banner title="Your patterns"><p>Problems solved in each pattern, in the order you will learn them. Click one to open its first lesson.</p></Banner>
      <main className="band">
        <div className="in cards">
          {byPattern(progress).map((p) => (
            <a key={p.key} href={dayLink(progress, p.day)} className="card pattern">
              <b>{p.name}</b><span>{p.solved} / {p.total}</span>
              <span className="meter"><i style={{ width: `${(p.solved / p.total) * 100}%` }} /></span>
            </a>
          ))}
        </div>
      </main>
    </>
  );
}
