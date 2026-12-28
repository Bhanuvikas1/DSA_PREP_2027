import { MAX_TESTS, MIN_TESTS, TYPES, readTest } from '../judge/community.js';
import Icon from './Icon.jsx';

const isEmpty = (test) => !test.answer.trim() && test.input.every((line) => !line.trim());

/** The test cases of a form for a new problem: one line for each input, and the right answer. `signature` is null while the function has a mistake. */
export default function TypedTests({ form, signature, onChange }) {
  const { tests, params, returns } = form;
  const set = (at, change) => onChange(tests.map((test, i) => (i === at ? { ...test, ...change } : test)));
  return (
    <div className="stack">
      {tests.map((test, i) => {
        const { problem } = signature && !isEmpty(test) ? readTest(signature, test) : {};
        return (
          <fieldset className="testcase" key={i}>
            <legend>Test {i + 1}{i < MIN_TESTS && ', shown as an example'}</legend>
            {params.map((p, k) => (
              <label key={k}>{p.name || `Input ${k + 1}`}
                <input
                  className="mono" value={test.input[k] ?? ''} maxLength={4000} spellCheck={false} autoComplete="off" placeholder={`Such as ${TYPES[p.type][1]}`}
                  onChange={(e) => set(i, { input: params.map((_, n) => (n === k ? e.target.value : test.input[n] ?? '')) })}
                />
              </label>
            ))}
            <label>Right answer
              <input
                className="mono" value={test.answer} maxLength={4000} spellCheck={false} autoComplete="off" placeholder={`Such as ${TYPES[returns][1]}`}
                onChange={(e) => set(i, { answer: e.target.value })}
              />
            </label>
            {problem && <p className="warn">{problem}</p>}
            {tests.length > MIN_TESTS && <button type="button" className="link" onClick={() => onChange(tests.filter((_, n) => n !== i))}>Remove test {i + 1}</button>}
          </fieldset>
        );
      })}
      {tests.length < MAX_TESTS && <div><button type="button" className="btn" onClick={() => onChange([...tests, { input: params.map(() => ''), answer: '' }])}><Icon name="plus" />Add a test</button></div>}
    </div>
  );
}
