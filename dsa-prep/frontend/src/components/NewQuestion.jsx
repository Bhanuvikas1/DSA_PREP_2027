import { lessons } from '../domain/plan.js';
import Answer from './Answer.jsx';
import { Locked } from './Explain.jsx';
import LazyWorkspace from './LazyWorkspace.jsx';
import ProblemRow from './ProblemRow.jsx';
import { Box, Fold, Prose } from './Text.jsx';

export default function NewQuestion({ topicDay }) {
  const x = lessons[topicDay];
  const examples = x.ex.split('\n---\n').map((e) => /^([\s\S]*?\nOutput: .*)\n?([\s\S]*)$/.exec(e));
  return (
    <div className="solve">
      <div>
        <div className="txt card">
        <Box title="The question"><Prose text={x.q} /></Box>
        <Box title="Limits"><Prose text={x.lim} /></Box>
        {examples.map(([, io, note], i) => (
          <Box key={i} title={examples.length > 1 ? `Example ${i + 1}` : 'Example'}><pre tabIndex={0}>{io}</pre><Prose text={note} /></Box>
        ))}
      </div>
      {x.hint.split('\n').map((h, i) => <Fold key={i} title={`Hint ${i + 1}`}><Prose text={h.replace(/^- /, '')} /></Fold>)}
      <ProblemRow id={`n${topicDay}`} hideLink />
      <Locked id={`n${topicDay}`} title="Solution"><Prose text={x.sol} /><Answer id={`n${topicDay}`} /></Locked>
      </div>
      <LazyWorkspace id={`n${topicDay}`} />
    </div>
  );
}
