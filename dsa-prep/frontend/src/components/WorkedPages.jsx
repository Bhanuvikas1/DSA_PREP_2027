import Growth from './Growth.jsx';
import Quiz from './Quiz.jsx';
import { Code, Inline } from './Text.jsx';
import Visual, { Rows } from './Visual.jsx';

const Paragraphs = ({ of }) => of.map((text) => <p key={text}><Inline text={text} /></p>);

/** The first nine pages of a lesson that follows one question from start to end. `x` is the lesson, `growth` the two columns of the table. */
export const workedPages = (x, growth) => [
  ['The question', (
    <>
      <h3>{x.story.title}</h3>
      <Paragraphs of={x.story.text} />
      <div className="visual"><div className="stage"><Rows rows={x.story.rows} /></div></div>
      <h3>Solve it by hand first</h3>
      <ol className="whys plain">{x.story.hand.map((step) => <li key={step}><p>{step}</p></li>)}</ol>
    </>
  )],
  ['The slow way', (
    <>
      <h3>The first idea that comes to mind</h3>
      <Paragraphs of={x.slow.text} />
      <Code code={x.slow.code} />
      <h3>Is it good enough?</h3>
      <Paragraphs of={x.slow.after} />
    </>
  )],
  ['The better idea', (
    <>
      <h3>How to find it yourself</h3>
      <p className="soft">Nobody just knows the trick. You get there with a few questions.</p>
      <ol className="whys ideas">{x.idea.map(([question, answer]) => <li key={question}><b>{question}</b><p><Inline text={answer} /></p></li>)}</ol>
    </>
  )],
  ['Watch the code run', <><h3>One line at a time</h3><p className="soft">The marked lines run now. Before you press Next step, guess what will happen.</p><Visual frames={x.run} code={x.code} /></>],
  ['Line by line', (
    <>
      <h3>What each line does, and why it is there</h3>
      <p className="soft">This is pseudocode: plain steps that you can turn into any language. <a href="#/start/5">How to read it</a>.</p>
      <Code code={x.code} />
      <dl className="lines">{x.lines.map(([line, meaning]) => <div key={line}><dt><code>{line}</code></dt><dd><Inline text={meaning} /></dd></div>)}</dl>
    </>
  )],
  ['Time and space', (
    <>
      <h3>How long does it take?</h3>
      <Paragraphs of={x.time} />
      {growth && <Growth columns={[['The slow way', growth[0]], ['This way', growth[1]]]} />}
      <h3>How much memory does it need?</h3>
      <Paragraphs of={x.space} />
      <p className="soft">Is a sign like O(n) new to you? <a href="#/start/7">Read what it means</a>, in simple words.</p>
    </>
  )],
  ['Mistakes', (
    <>
      <h3>What goes wrong, and what you then see</h3>
      <ul className="mistakes">
        {x.mistakes.map(([wrong, result, right]) => (
          <li key={wrong}><h4><Inline text={wrong} /></h4><p><Inline text={result} /></p><p className="fix"><b>Do this:</b> <Inline text={right} /></p></li>
        ))}
      </ul>
    </>
  )],
  ['Where to use it', (
    <>
      <h3>The clue in a question</h3>
      <Paragraphs of={x.clue} />
      <h3>Today&apos;s problems, and what is different in each</h3>
      <dl className="kinds">{x.family.map(([name, change]) => <div key={name}><dt>{name}</dt><dd>{change}</dd></div>)}</dl>
    </>
  )],
  ['Check yourself', <><h3>{x.quiz.length} questions</h3>{x.quiz.map((quiz, i) => <Quiz key={quiz.ask} quiz={quiz} turn={i + 1} />)}</>],
];
