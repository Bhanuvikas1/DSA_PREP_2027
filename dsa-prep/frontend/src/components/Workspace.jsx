// Everything here loads only when an editor is opened, because the editor is larger than the rest of the site.
import { useState } from 'react';
import { PROBLEMS, rate } from '../domain/plan.js';
import { daysUntilDue } from '../domain/revision.js';
import { solvedLink } from '../domain/solved.js';
import { WITHOUT_TESTS } from '../judge/leetcode.js';
import { dailyTests, leetcodeTests } from '../judge/problems.js';
import { itemOf, latestProgress, update } from '../state/progress.js';
import CodeEditor from './CodeEditor.jsx';
import Confidence from './Confidence.jsx';

const introOf = (id, problem) => {
  const isNew = Boolean(PROBLEMS[id].topic);
  if (problem) return isNew ? null : 'The names are the same as on LeetCode, so you can copy your solution there. These tests are our own, because LeetCode keeps its tests to itself. Submit it there as well for the final check.';
  if (isNew) return 'This question has a random answer, so there are no tests for it. Call your class with your own values and print what it returns.';
  return `There are no tests here, because this problem ${WITHOUT_TESTS[id]}. Write a whole program, print the results of your own examples, and submit it on LeetCode.`;
};

/** The editor of a problem with its tests. A program that passes all of them marks the problem as solved. */
export function Solver({ id, title, problem, intro }) {
  const [accepted, setAccepted] = useState(false);
  const onChecked = (passed, total) => {
    setAccepted(passed === total);
    if (passed < total) return;
    const result = itemOf(latestProgress(), 'problems', id);
    if (!result.status || daysUntilDue(result) < 1) update('problems', id, rate(result, { status: 'solved' }));
  };
  return (
    <div className="workspace">
      {intro && <p className="sm">{intro}</p>}
      <CodeEditor id={id} problem={problem} onChecked={onChecked} />
      {accepted && (
        <div className="accepted" role="status">
          <p><b>Accepted.</b> Your code is saved in <a href={solvedLink(id)}>Solved problems</a>. How confident are you, from 1 to 5?</p>
          <Confidence id={id} title={title} />
          <p className="soft">Now explain your approach in your own words, while it is fresh.</p>
        </div>
      )}
    </div>
  );
}

/** The editor of a problem in the daily plan. */
export default function Workspace({ id }) {
  const { topic, title } = PROBLEMS[id];
  const problem = topic ? dailyTests(topic) : leetcodeTests(id);
  return <Solver id={id} title={title} problem={problem} intro={introOf(id, problem)} />;
}
