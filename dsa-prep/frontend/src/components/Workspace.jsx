// Everything here loads only when an editor is opened, because the editor is larger than the rest of the site.
import { dailyTests } from '../judge/problems.js';
import CodeEditor from './CodeEditor.jsx';

/** The editor of a problem in the daily plan. New questions have tests, LeetCode problems do not. */
export default function Workspace({ id }) {
  const isNew = String(id).startsWith('n');
  const problem = isNew ? dailyTests(id.slice(1)) : undefined;
  return (
    <>
      {!problem && (
        <p className="sm">
          {isNew
            ? 'This question has a random answer, so there are no tests for it. Call your class with your own values and print what it returns.'
            : 'LeetCode keeps its tests on its own site. Here you can write a whole program and print the results of your own examples. Submit it on LeetCode at the end.'}
        </p>
      )}
      <CodeEditor id={id} problem={problem} />
    </>
  );
}
