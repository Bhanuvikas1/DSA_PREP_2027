import { useState } from 'react';
import { DAYS, basics, dayLink, lessons } from '../plan.js';
import { itemOf, tickTask, useProgress } from '../progress.js';
import { useLook } from '../theme.js';
import Steps from './Steps.jsx';
import { Fold, Inline, JavaCode, Prose } from './Text.jsx';
import Visual from './Visual.jsx';

const Words = ({ words }) => (
  <aside className="words">
    <h4>Words you need</h4>
    <dl>{words.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd><Inline text={meaning} /></dd></div>)}</dl>
  </aside>
);

function Quiz({ quiz, day }) {
  const [chosen, setChosen] = useState(null);
  const turn = day % quiz.options.length; // the right answer comes first in the file, but not on screen
  const options = [...quiz.options.slice(turn), ...quiz.options.slice(0, turn)];
  const [right] = quiz.options;
  return (
    <section className="quiz">
      <h4>{quiz.ask}</h4>
      <div className="options">
        {options.map((o) => (
          <button key={o} className={chosen && (o === right ? 'right' : o === chosen ? 'wrong' : 'faded')} aria-pressed={o === chosen} disabled={chosen !== null} onClick={() => setChosen(o)}>{o}</button>
        ))}
      </div>
      <div role="status">{chosen && <p><b>{chosen === right ? 'Right.' : 'Not quite.'}</b> {quiz.why}</p>}</div>
    </section>
  );
}

function pagesOf(day) {
  const d = DAYS[day], x = lessons[day], b = basics[day];
  return [
    ['The idea', (
      <>
        <h3>Picture this</h3>
        <div className="picture"><p><Inline text={b.picture} /></p></div>
        <h3>Why do we need a trick?</h3>
        <p><Inline text={b.slow} /></p>
        <Words words={b.words} />
      </>
    )],
    ['Step by step', (
      <>
        <h3>What to do, and why</h3>
        <ol className="whys">
          {b.steps.map(([what, why]) => <li key={what}><b><Inline text={what} /></b><p><Inline text={why} /></p></li>)}
        </ol>
      </>
    )],
    ['Watch it work', <><h3>Click through an example</h3><Visual frames={b.show} /></>],
    ['The code', (
      <>
        <h3>The same steps in Java</h3>
        <JavaCode code={x.code} />
        <h3>What the lines do</h3>
        <dl className="lines">{b.code.map(([line, meaning]) => <div key={line}><dt><code>{line}</code></dt><dd>{meaning}</dd></div>)}</dl>
        {x.refresh && <Fold title="New to Java again? Type this out once"><JavaCode code={x.refresh} /></Fold>}
      </>
    )],
    ['Check yourself', (
      <>
        <h3>One question</h3>
        <Quiz quiz={b.quiz} day={Number(day)} />
        <h3>When should you think of this?</h3>
        <Prose text={d.spot} />
        <h3>Common mistakes</h3>
        <Prose text={x.bugs} />
      </>
    )],
    ['For the interview', (
      <>
        <h3>Go deeper, when you are ready</h3>
        <p>You don&apos;t need this to solve today&apos;s problems. Open these parts when the idea feels easy, or before an interview.</p>
        <div className="folds">
          <Fold title="How to say it in an interview"><Prose text={x.say} /></Fold>
          <Fold title="Time and memory"><Prose text={x.cost} /></Fold>
          <Fold title="Why it is always correct"><Prose text={x.why} /></Fold>
          <Fold title="From the slow way to this idea, on today's problems"><Prose text={x.steps} /></Fold>
          <Fold title="The idea in more detail"><Prose text={x.idea} /></Fold>
          <Fold title="Another worked example"><Prose text={x.walk} /></Fold>
          <Fold title="Variations you may meet"><Prose text={x.vary} /></Fold>
          <Fold title="When to use something else"><Prose text={x.when} /></Fold>
          <Fold title="Java tips"><Prose text={d.java} /></Fold>
          <Fold title="A question an interviewer may ask"><Prose text={d.check} /><Fold title="Show the answer"><Prose text={x.ans} /></Fold></Fold>
        </div>
      </>
    )],
  ];
}

/** A concept in six short pages, from an everyday picture to interview level. */
export default function Concept({ day, page }) {
  const progress = useProgress();
  const [size, setSize] = useLook('size');
  const pages = pagesOf(day);
  const at = Math.min(pages.length, Math.max(1, page || 1)) - 1;
  const isRead = itemOf(progress, 'tasks', day).done.includes('concept');
  const problems = dayLink(progress, day, 'problems');
  const read = () => { tickTask(day, 'concept', true); window.location.hash = problems; };
  const finishAs = (look) => (isRead
    ? <a className={look} href={problems}>Go to the problems</a>
    : <button className={look} disabled={!progress.ready} onClick={read}>I understand it, go to the problems</button>);
  return (
    <div className="concept">
      <Steps
        label="Pages of this concept" at={at} after={finishAs('btn go')}
        pages={pages.map(([title], i) => ({ title, href: dayLink(progress, day, `concept/${i + 1}`) }))}
      >
        <article className="card reading" key={at}>{pages[at][1]}</article>
      </Steps>
      <div className="readtools">
        <div className="seg" role="group" aria-label="Text size">
          {[['small', 'Small text'], ['medium', 'Medium'], ['large', 'Large']].map(([name, text]) => (
            <button key={name} aria-pressed={size === name} onClick={() => setSize(name)}>{text}</button>
          ))}
        </div>
        {at === 4 && finishAs('btn')}
        {isRead && <button className="link" onClick={() => tickTask(day, 'concept', false)}>Mark as not read</button>}
      </div>
    </div>
  );
}
