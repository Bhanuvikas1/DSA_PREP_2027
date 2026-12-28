import { SCIENTISTS, lessonLink, scientistLink, scientistOf } from '../domain/scientists.js';
import { DAYS } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';
import { colourOf } from '../state/theme.js';
import Banner from '../components/Banner.jsx';
import Motif from '../components/Motif.jsx';
import Portrait, { PhotoCredit } from '../components/Portrait.jsx';

function AllMonths() {
  const now = scientistOf();
  return (
    <>
      <Banner tone="pink" title="Twelve months, twelve scientists">
        <p>Each month has its own colours, its own drawing and one person whose ideas you use here every day. The site changes on the first day of the month.</p>
      </Banner>
      <main className="band">
        <div className="in cards months">
          {SCIENTISTS.map((s) => (
            <a key={s.id} href={scientistLink(s)} className={s === now ? 'month now' : 'month'} data-colour={colourOf(s)}>
              <Portrait scientist={s} />
              <div>
                <p>{s.month}{s === now && ', now'}</p>
                <b>{s.name}</b>
                <p>{s.known[0].toUpperCase() + s.known.slice(1)}</p>
              </div>
            </a>
          ))}
        </div>
      </main>
    </>
  );
}

function Life({ scientist }) {
  const progress = useProgress();
  const { name, month, known, born, place, story, idea, day, sources, number } = scientist;
  const next = SCIENTISTS[number % SCIENTISTS.length];
  return (
    <div data-colour={colourOf(scientist)}>
      <header className="life">
        <Motif scientist={scientist} />
        <div className="in">
          <div className="face"><Portrait scientist={scientist} /></div>
          <div>
            <p className="weekname">The scientist of {month}</p>
            <h2>{name}</h2>
            <p className="knownfor">Known for {known}</p>
            <p>Born on {born} in {place}</p>
            <PhotoCredit scientist={scientist} />
          </div>
        </div>
      </header>
      <main className="band">
        <article className="in biography">
          {story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <section className="card idea">
            <h3>{idea.title}</h3>
            <p>{idea.text}</p>
            <p><a className="btn go" href={lessonLink(progress, scientist)}>{day ? `Learn more: ${DAYS[day].title}` : 'Write your first steps: Start here'}</a></p>
          </section>
          <p className="soft sm">Where we checked this: {sources.map(([title, url], i) => <span key={url}>{i > 0 && ', '}<a href={url} target="_blank" rel="noreferrer">{title}</a></span>)}.</p>
          <div className="nav">
            <a className="btn" href="#/scientists">See all twelve</a>
            <a className="btn" href={scientistLink(next)}>{next.month}: {next.name}</a>
          </div>
        </article>
      </main>
    </div>
  );
}

export default function ScientistsPage({ id }) {
  const scientist = SCIENTISTS.find((s) => s.id === id);
  return scientist ? <Life scientist={scientist} /> : <AllMonths />;
}
