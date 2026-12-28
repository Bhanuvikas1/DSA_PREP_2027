import { scientistLink } from '../domain/scientists.js';
import Portrait from './Portrait.jsx';

/** The scientist of the month, for Home. */
export default function ScientistCard({ scientist }) {
  return (
    <section className="card scientist">
      <div className="face"><Portrait scientist={scientist} /></div>
      <div className="about">
        <p>{scientist.month}</p>
        <h2>{scientist.name}</h2>
        <p>{scientist.short}</p>
        <a className="btn" href={scientistLink(scientist)}>Read the story</a>
      </div>
    </section>
  );
}
