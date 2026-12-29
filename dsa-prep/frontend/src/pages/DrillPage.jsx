import { useState } from 'react';
import { answeredToday, cardsOfToday } from '../domain/drill.js';
import { PATTERNS } from '../domain/plan.js';
import { update, useProgress } from '../state/progress.js';
import Banner from '../components/Banner.jsx';

function Card({ card, number, total, onNext }) {
  const [chosen, setChosen] = useState(null);
  const right = chosen === card.pattern;
  const choose = (key) => {
    setChosen(key);
    update('cards', card.id, { correct: key === card.pattern, at: Date.now() });
  };
  return (
    <section className="card drill">
      <p className="sm">Problem {number} of {total}</p>
      <h2>{card.text}</h2>
      <div className="options">
        {card.options.map((key) => (
          <button
            key={key} className={chosen && (key === card.pattern ? 'right' : key === chosen ? 'wrong' : 'faded')}
            aria-pressed={chosen === key} disabled={Boolean(chosen)} onClick={() => choose(key)}
          >
            {PATTERNS[key]}
          </button>
        ))}
      </div>
      <div role="status">
        {chosen && <p><b>{right ? 'Right.' : `It is ${PATTERNS[card.pattern]}.`}</b> {card.why}</p>}
        {chosen && !right && <p className="soft">You will see this one again on another day.</p>}
      </div>
      {chosen && <button className="btn go" autoFocus onClick={onNext}>{number === total ? 'See your result' : 'Next'}</button>}
    </section>
  );
}

function Drill() {
  const progress = useProgress();
  const [cards] = useState(() => cardsOfToday(progress)); // the set stays the same while the answers come in
  const [at, setAt] = useState(() => Math.min(cards.length, answeredToday(progress).length));
  if (at < cards.length) return <Card key={at} card={cards[at]} number={at + 1} total={cards.length} onNext={() => setAt(at + 1)} />;
  const right = cards.filter((c) => progress.cards[c.id]?.correct).length;
  return (
    <section className="card drill">
      <h2>{right} of {cards.length} right today</h2>
      <ul>{cards.map((c) => <li key={c.id}><b>{PATTERNS[c.pattern]}{!progress.cards[c.id]?.correct && ', missed'}.</b> {c.text} <span className="soft">{c.why}</span></li>)}</ul>
      <p>New ones come tomorrow.</p>
      <a className="btn go" href="#/">Back to Home</a>
    </section>
  );
}

export default function DrillPage() {
  const progress = useProgress();
  return (
    <>
      <Banner tone="pink" art="cards" title="Guess the pattern"><p>Read each problem and name the pattern that fits best. No code. Take up to a minute for each, and look for the clue before you look at the answers.</p></Banner>
      <main className="band"><div className="in">{progress.ready ? <Drill /> : <p>Waiting for your saved progress.</p>}</div></main>
    </>
  );
}
