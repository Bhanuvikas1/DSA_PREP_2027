import { useState } from 'react';
import { Inline } from './Text.jsx';

/** One question. The right answer comes first in `options`, and `turn` decides where it stands on screen. */
export default function Quiz({ quiz, turn }) {
  const [chosen, setChosen] = useState(null);
  const from = turn % quiz.options.length;
  const options = [...quiz.options.slice(from), ...quiz.options.slice(0, from)];
  const [right] = quiz.options;
  return (
    <section className="quiz">
      <h4>{quiz.ask}</h4>
      <div className="options">
        {options.map((o) => (
          <button key={o} className={chosen && (o === right ? 'right' : o === chosen ? 'wrong' : 'faded')} aria-pressed={o === chosen} disabled={chosen !== null} onClick={() => setChosen(o)}>{o}</button>
        ))}
      </div>
      <div role="status">{chosen && <p><b>{chosen === right ? 'Right.' : 'Not quite.'}</b> <Inline text={quiz.why} /></p>}</div>
    </section>
  );
}
