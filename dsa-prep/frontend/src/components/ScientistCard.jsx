import { scientistLink } from '../domain/scientists.js';
import Portrait from './Portrait.jsx';

/** The scientist of the month, for Home. */
export default function ScientistCard({ scientist }) {
  return (
    <section className="card scientist">
      <div className="face"><Portrait scientist={scientist} /></div>
      <div className="about">
        <p>Scientist of {scientist.month}</p>
        <h2>{scientist.name}</h2>
        <p>Known for {scientist.known}. <a href={scientistLink(scientist)}>Read the story</a></p>
      </div>
    </section>
  );
}
