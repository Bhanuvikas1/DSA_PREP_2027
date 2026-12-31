import { useEffect, useState } from 'react';
import { LANGUAGES } from '../judge/languages.js';
import { useLanguage } from '../state/language.js';
import { Code } from './Text.jsx';

const NOTES = {
  python: [/prelude/, 'The first line loads the usual modules, such as deque and heapq, in this editor. Anywhere else, import them yourself.'],
  c: [/realloc|malloc\(m->room/, 'C has no ready-made lists, maps or heaps. So this answer brings its own, at the top.'],
  csharp: [/class Heap/, 'Older versions of C# have no ready-made heap. So this answer brings its own, at the end. From .NET 6 on, you can use PriorityQueue.'],
};

/** Our answer to a coding question, in the language of the editor or in another one. */
export function Answers({ answers }) {
  const [preferred] = useLanguage();
  const [chosen, choose] = useState(null);
  const language = chosen ?? preferred;
  const [sign, note] = NOTES[language] ?? [];
  return (
    <div className="answer">
      <div className="seg wrap" role="group" aria-label="Language of the answer">
        {[...Object.entries(LANGUAGES).map(([key, { name }]) => [key, name]), ['pseudo', 'Pseudocode']].map(([key, name]) => (
          <button key={key} aria-pressed={key === language} onClick={() => choose(key)}>{name}</button>
        ))}
      </div>
      {sign?.test(answers[language]) && <p className="soft">{note}</p>}
      <Code code={answers[language]} language={language} />
    </div>
  );
}

/** The same for a question of the plan. Its answers load when they are opened. */
export default function Answer({ id }) {
  const [answers, setAnswers] = useState(null);
  const [failed, setFailed] = useState(false);
  const load = () => {
    setFailed(false);
    import('../content/answers.json').then((file) => setAnswers(file.default[id]), () => setFailed(true));
  };
  useEffect(load, [id]);

  if (failed) return <p className="warn">The answer could not be loaded. <button className="link" onClick={load}>Try again</button></p>;
  if (!answers) return <p className="sm">Loading the answer…</p>;
  return <Answers answers={answers} />;
}
