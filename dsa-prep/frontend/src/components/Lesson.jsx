import { DAYS, lessons } from '../plan.js';
import { Box, Fold, JavaCode, Prose } from './Text.jsx';

export function NewQuestion({ topicDay }) {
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

export default function Lesson({ day }) {
  const d = DAYS[day], x = lessons[day];
  return (
    <div className="txt">
      <Box title="In short"><p>{d.why}</p></Box>
      <Box title="How to spot it"><p>{d.spot}</p></Box>
      {x.refresh && <Box title="Java refresh: type this out once"><JavaCode code={x.refresh} /></Box>}
      <Box title="The full idea"><Prose text={x.idea} /></Box>
      <Box title="Worked example"><Prose text={x.walk} /></Box>
      <Box title="Code to know by heart"><JavaCode code={x.code} /></Box>
      <Box title="Java tips"><p>{d.java}</p></Box>
      <Box title="Variations you may meet"><Prose text={x.vary} /></Box>
      <Box title="Common mistakes"><Prose text={x.bugs} /></Box>
      <Box title="Can you answer this?"><p>{d.check}</p><Fold title="Answer"><Prose text={x.ans} /></Fold></Box>
    </div>
  );
}
