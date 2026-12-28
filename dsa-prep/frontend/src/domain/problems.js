// What the pages need to know about a problem of any kind: from LeetCode, written for the plan, or from a contest.
import { CONTESTS, contestLink } from './contests.js';
import { PROBLEMS, dayLink, dayOfProblem } from './plan.js';

const contestPart = (id) => /^c(\d+)-(\d)$/.exec(id);

export const isKnownProblem = (id) => Boolean(contestPart(id) || PROBLEMS[id]);

/** The name, patterns and link of a problem of any kind. */
export function aboutProblem(progress, id) {
  const part = contestPart(id);
  if (part) {
    const contest = CONTESTS[part[1] - 1];
    return { title: `${contest.mixed ? contest.name : `${contest.name} contest`}, problem ${part[2]}`, difficulty: ['Easy', 'Medium', 'Hard'][part[2] - 1], topics: contest.topics, href: contestLink(contest, part[2]) };
  }
  const p = PROBLEMS[id];
  return { title: p.title, difficulty: p.difficulty, topics: [p.pattern], href: dayLink(progress, dayOfProblem(progress, id), p.topic ? 'question' : 'problems') };
}
