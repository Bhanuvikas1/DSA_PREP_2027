import { lessons } from '../plan.js';
import { Box, Fold, JavaCode, Prose } from './Text.jsx';

export default function NewQuestion({ topicDay }) {
  const x = lessons[topicDay];
  const examples = x.ex.split('\n---\n').map((e) => /^([\s\S]*?\nOutput: .*)\n?([\s\S]*)$/.exec(e));
  return (
    <>
      <div className="txt">
        <Box title="The question"><Prose text={x.q} /></Box>
        <Box title="Limits"><Prose text={x.lim} /></Box>
        {examples.map(([, io, note], i) => (
          <Box key={i} title={examples.length > 1 ? `Example ${i + 1}` : 'Example'}><pre tabIndex={0}>{io}</pre><Prose text={note} /></Box>
        ))}
      </div>
      {x.hint.split('\n').map((h, i) => <Fold key={i} title={`Hint ${i + 1}`}><Prose text={h.replace(/^- /, '')} /></Fold>)}
      <Fold title="Solution, after you have tried"><Prose text={x.sol} /><JavaCode code={x.java} /></Fold>
    </>
  );
}
