import Growth from './Growth.jsx';
import NewProblems from './NewProblems.jsx';
import Quiz from './Quiz.jsx';
import { Code, Fold, Inline } from './Text.jsx';
import Visual, { Rows } from './Visual.jsx';
import Words from './Words.jsx';

const TRIES = ['First try', 'Second try', 'Best way'];
const UNDERSTAND = 'Step 1: Understand', COST = 'Step 2: Time and space', USE = 'Step 3: Use it yourself', SOLVE = 'Step 4: Solve new problems';

const Paragraphs = ({ of }) => of.map((text) => <p key={text}><Inline text={text} /></p>);
const Picture = ({ rows }) => <div className="visual"><div className="stage"><Rows rows={rows} /></div></div>;
const Questions = ({ of }) => of.map((quiz, i) => <Quiz key={quiz.ask} quiz={quiz} turn={i + 1} />);
/** The one sentence to remember from a page. */
const Short = ({ text }) => <p className="inshort"><b>In short:</b> <Inline text={text} /></p>;
/** Pairs such as [clue, reason]. */
const Pairs = ({ of }) => <dl className="kinds">{of.map(([name, text]) => <div key={name}><dt><Inline text={name} /></dt><dd><Inline text={text} /></dd></div>)}</dl>;
const Cost = ({ of: [time, space] }) => <p className="costs"><span>Time <b className="cost">{time}</b></span><span>Memory <b className="cost">{space}</b></span></p>;

const tryPage = (tried, i) => [i ? 'A better try' : 'The slow way', (
  <>
    <p className="soft">{TRIES[i]}</p>
    <h3>{tried.title}</h3>
    <Paragraphs of={tried.text} />
    <Code code={tried.code} />
    <Cost of={tried.cost} />
    <h3>Is it good enough?</h3>
    <Paragraphs of={tried.after} />
  </>
), UNDERSTAND];

/**
 * A lesson that explains one pattern, improves one question from slow to fast, and ends with practice.
 * Each page is [title, content, step].
 */
export const workedPages = (x, day) => [
  ['The pattern', (
    <>
      <h3>{x.pattern.title}</h3>
      <div className="brief">
        <p><b><Inline text={x.brief.one} /></b></p>
        <ol>{x.brief.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      </div>
      <h3>Picture this</h3>
      <div className="picture"><p><Inline text={x.pattern.picture} /></p></div>
      <h3>What is it?</h3>
      <Paragraphs of={x.pattern.text} />
      <Picture rows={x.pattern.rows} />
      <h3>Why does it work?</h3>
      <Paragraphs of={x.pattern.why} />
      <Short text={x.short.pattern} />
      <Words words={x.pattern.words} />
    </>
  ), UNDERSTAND],
  ['In real life', (
    <>
      <h3>You know this idea already</h3>
      <p>You meet it every day. Read these examples, and find the same idea in each of them.</p>
      <Pairs of={x.life} />
    </>
  ), UNDERSTAND],
  ['When to use it', (
    <>
      <h3>Clues in the question</h3>
      <p className="soft">If you read something like this, think of this pattern.</p>
      <Pairs of={x.spot.signals} />
      <h3>It looks similar, but you need something else</h3>
      <Pairs of={x.spot.other} />
      <h3>Try it: is it this pattern?</h3>
      <Questions of={x.spot.game} />
    </>
  ), UNDERSTAND],
  ['One example', (
    <>
      <h3>{x.story.title}</h3>
      <Paragraphs of={x.story.text} />
      <Picture rows={x.story.rows} />
      <h3>Solve it by hand first</h3>
      <ol className="whys plain">{x.story.hand.map((step) => <li key={step}><p>{step}</p></li>)}</ol>
    </>
  ), UNDERSTAND],
  ...x.tries.map(tryPage),
  ['The best way', (
    <>
      <p className="soft">{TRIES[2]}</p>
      <h3>How to find it yourself</h3>
      <p>Nobody just knows the trick. You get there with a few questions.</p>
      <ol className="whys ideas">{x.idea.map(([question, answer]) => <li key={question}><b>{question}</b><p><Inline text={answer} /></p></li>)}</ol>
      <Cost of={x.best} />
      <Short text={x.short.best} />
    </>
  ), UNDERSTAND],
  ['Watch the code run', <><h3>One line at a time</h3><p className="soft">The marked lines run now. Before you press Next step, guess what will happen.</p><Visual frames={x.run} code={x.code} /></>, UNDERSTAND],
  ['Line by line', (
    <>
      <h3>What the lines do, and why they are there</h3>
      <p className="soft">This is pseudocode: plain steps that you can turn into any language. <a href="#/start/5">How to read it</a>.</p>
      <Code code={x.code} />
      <dl className="lines">{x.lines.map(([line, meaning]) => <div key={line}><dt><code>{line}</code></dt><dd><Inline text={meaning} /></dd></div>)}</dl>
    </>
  ), UNDERSTAND],
  ['Time and space', (
    <>
      <h3>All three ways side by side</h3>
      <div className="table" tabIndex={0}>
        <table className="growth ways">
          <thead><tr><th>Way</th><th>Time</th><th>Memory</th></tr></thead>
          <tbody>{[...x.tries.map((t) => [t.title, t.cost]), ['The best way', x.best]].map(([title, cost]) => <tr key={title}><td>{title}</td>{cost.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="soft">Is a sign like O(n) new to you? <a href="#/start/7">Read what it means</a>, in simple words.</p>
      <h3>Time: where does it come from?</h3>
      <Paragraphs of={x.time} />
      <Growth columns={TRIES.map((name, i) => [name, x.growth[i]])} />
      <h3>Space: how much memory?</h3>
      <Paragraphs of={x.space} />
      <Short text={x.short.cost} />
      <h3>Say it like this in an interview</h3>
      <div className="picture"><p><Inline text={x.say} /></p></div>
    </>
  ), COST],
  ['Tips', (
    <>
      <h3>How to start with a new problem of this kind</h3>
      <ol className="whys ideas">{x.tips.map(([tip, why]) => <li key={tip}><b><Inline text={tip} /></b><p><Inline text={why} /></p></li>)}</ol>
      <h3>The skeleton that you can use again</h3>
      <p>Most problems of this pattern have the same form. Learn this form, and change only a few parts.</p>
      <Code code={x.skeleton.code} />
      <Pairs of={x.skeleton.change} />
    </>
  ), USE],
  ['Mistakes', (
    <>
      <h3>What goes wrong, and what you then see</h3>
      <ul className="mistakes">
        {x.mistakes.map(([wrong, result, right]) => (
          <li key={wrong}><h4><Inline text={wrong} /></h4><p><Inline text={result} /></p><p className="fix"><b>Do this:</b> <Inline text={right} /></p></li>
        ))}
      </ul>
    </>
  ), USE],
  ...(x.more ? [['One more trick', (
    <>
      <h3>{x.more.title}</h3>
      <Paragraphs of={x.more.text} />
      <Visual frames={x.more.run} code={x.more.code} />
      <h3>Time and space</h3>
      <Paragraphs of={x.more.after} />
    </>
  ), USE]] : []),
  ['Practise with hints', (
    <>
      <h3>Today&apos;s problems</h3>
      <p>Think for about 15 minutes before you open a hint. Open only one hint at a time, and then try again.</p>
      {x.practice.map(([name, change, hints]) => (
        <section className="practice" key={name}>
          <h4>{name}</h4>
          <p><Inline text={change} /></p>
          <div className="folds">{hints.map((hint, i) => <Fold key={hint} title={`Hint ${i + 1}`}><p><Inline text={hint} /></p></Fold>)}</div>
        </section>
      ))}
    </>
  ), USE],
  ['Check yourself', <><h3>{x.quiz.length} questions</h3><Questions of={x.quiz} /></>, USE],
  ['4 new problems', <NewProblems key="new" day={day} />, SOLVE],
];
