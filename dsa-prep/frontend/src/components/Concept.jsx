import { DAYS, basics, dayLink, lessons } from '../domain/plan.js';
import { itemOf, tickTask, useProgress } from '../state/progress.js';
import { WORKED, useText } from '../state/lessons.js';
import { useLook } from '../state/theme.js';
import Growth from './Growth.jsx';
import Loading from './Loading.jsx';
import Quiz from './Quiz.jsx';
import ReportMistake from './ReportMistake.jsx';
import Steps from './Steps.jsx';
import { Code, Fold, Inline, Prose } from './Text.jsx';
import Visual from './Visual.jsx';
import Words from './Words.jsx';
import { workedPages } from './WorkedPages.jsx';

const CHECK = 'Check yourself'; // after this page, the reader can go to the problems

/** The last page of every lesson. */
const interviewPage = (d, x) => ['For the interview', (
  <>
    <h3>Go deeper, when you are ready</h3>
    <p>You don&apos;t need this to solve today&apos;s problems. Open these parts when the idea feels easy, or before an interview.</p>
    <div className="folds">
      <Fold title="How to say it in an interview"><Prose text={x.say} /></Fold>
      <Fold title="More mistakes, in short"><Prose text={x.bugs} /></Fold>
      <Fold title="Time and memory, for each problem"><Prose text={x.cost} /></Fold>
      <Fold title="The full proof that it is correct"><Prose text={x.why} /></Fold>
      <Fold title="From the slow way to this idea, on today's problems"><Prose text={x.steps} /></Fold>
      <Fold title="The idea in more detail"><Prose text={x.idea} /></Fold>
      <Fold title="Another worked example"><Prose text={x.walk} /></Fold>
      <Fold title="Variations you may meet"><Prose text={x.vary} /></Fold>
      <Fold title="When to use something else"><Prose text={x.when} /></Fold>
      <Fold title="Tips for writing the code"><Prose text={d.tip} /></Fold>
      <Fold title="A question an interviewer may ask"><Prose text={d.check} /><Fold title="Show the answer"><Prose text={x.ans} /></Fold></Fold>
    </div>
  </>
)];

/** `worked` is the text of a lesson in the newer, deeper form. */
function pagesOf(day, worked) {
  const d = DAYS[day], x = lessons[day], b = basics[day];
  const interview = interviewPage(d, x);
  if (worked) {
    const pages = workedPages(worked, day);
    return [...pages, [...interview, pages.at(-1)[2]]];
  }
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
    ['A tiny example', (
      <>
        <h3>Do it by hand first</h3>
        <div className="picture"><p>{b.small.task}</p></div>
        <ol className="whys plain">{b.small.steps.map((step) => <li key={step}><p>{step}</p></li>)}</ol>
        <p className="soft">That is the whole idea. The next pages only write it down in a more exact way.</p>
      </>
    )],
    ['Step by step', (
      <>
        <h3>What to do, and the reason for it</h3>
        <ol className="whys">
          {b.steps.map(([what, why]) => <li key={what}><b><Inline text={what} /></b><p><Inline text={why} /></p></li>)}
        </ol>
        <h3>Why does this always work?</h3>
        <p><Inline text={b.why} /></p>
      </>
    )],
    ['Watch it work', <><h3>Click through an example</h3><Visual frames={b.show} /></>],
    ['The code', (
      <>
        <h3>The same steps, written down exactly</h3>
        <p className="soft">This is pseudocode: plain steps that you can turn into any language. <a href="#/start/5">How to read it</a>.</p>
        <Code code={x.code} />
        <h3>What the lines do</h3>
        <dl className="lines">{b.code.map(([line, meaning]) => <div key={line}><dt><code>{line}</code></dt><dd>{meaning}</dd></div>)}</dl>
      </>
    )],
    ['Time and space', (
      <>
        <h3>How long does it take?</h3>
        <p><b className="cost">{b.time[0]}</b> {b.time[1]}</p>
        {b.growth && <Growth columns={[['The slow way', b.growth[0]], ['This way', b.growth[1]]]} />}
        <h3>How much memory does it need?</h3>
        <p><b className="cost">{b.space[0]}</b> {b.space[1]}</p>
        <p className="soft">Is a sign like O(n) new to you? <a href="#/start/7">Read what it means</a>, in simple words.</p>
      </>
    )],
    ['Mistakes', (
      <>
        <h3>What people often do wrong</h3>
        <ul className="mistakes">
          {b.mistakes.map(([wrong, reason, right]) => (
            <li key={wrong}><h4>{wrong}</h4><p>{reason}.</p><p className="fix"><b>Do this:</b> {right}.</p></li>
          ))}
        </ul>
      </>
    )],
    ['Where to use it', (
      <>
        <h3>Problems you can solve with it</h3>
        <dl className="kinds">{b.kinds.map(([kind, names]) => <div key={kind}><dt>{kind}</dt><dd>{names}</dd></div>)}</dl>
        <h3>The clue in a question</h3>
        <Prose text={d.spot} />
        <h3>Where you meet it in real life</h3>
        <ul>{b.uses.map((use) => <li key={use}>{use}</li>)}</ul>
      </>
    )],
    ['Check yourself', <><h3>One question</h3><Quiz quiz={b.quiz} turn={Number(day)} /></>],
    interview,
  ];
}

/** A concept in short pages, from an everyday picture to interview level. */
export default function Concept({ day, page }) {
  const progress = useProgress();
  const [size, setSize] = useLook('size');
  const { text, ...loading } = useText(WORKED, day);
  if (WORKED[day] && !text) return <Loading {...loading} />;
  const pages = pagesOf(day, text);
  const at = Math.min(pages.length, Math.max(1, page || 1)) - 1;
  const isRead = itemOf(progress, 'tasks', day).done.includes('concept');
  const problems = dayLink(progress, day, 'problems');
  const read = () => { tickTask(day, 'concept', true); window.location.hash = problems; };
  const finishAs = (look) => (isRead
    ? <a className={look} href={problems}>Go to the problems</a>
    : <button className={look} disabled={!progress.ready} onClick={read}>I understand it, go to the problems</button>);
  return (
    <div className="concept" data-tour="concept">
      <Steps
        label="Pages of this concept" at={at} after={finishAs('btn go')}
        pages={pages.map(([title, , group], i) => ({ title, group, href: dayLink(progress, day, `concept/${i + 1}`), done: isRead }))}
      >
        <article className="card reading" key={at}>{pages[at][1]}</article>
      </Steps>
      <div className="readtools">
        <div className="seg" role="group" aria-label="Text size">
          {[['small', 'Small text'], ['medium', 'Medium'], ['large', 'Large']].map(([name, text]) => (
            <button key={name} aria-pressed={size === name} onClick={() => setSize(name)}>{text}</button>
          ))}
        </div>
        {pages[at][0] === CHECK && finishAs('btn')}
        {isRead && <button className="link" onClick={() => tickTask(day, 'concept', false)}>Mark as not read</button>}
      </div>
      <ReportMistake key={`${day}/${at}`} target={`concept/${day}/${at + 1}`} />
    </div>
  );
}
