// Interview practice: mixed questions for the time after all topics. No React in here.
import { CONTESTS, OPEN_AT, contestLink, readiness } from './contests.js';
import { INTERVIEW } from './practice.js';
import { itemOf } from '../state/progress.js';

export const QUESTIONS = Object.values(INTERVIEW);
export const STATES = { all: 'All', new: 'Not solved', solved: 'Solved' };

const stateOf = (progress, id) => (['solved', 'hint'].includes(itemOf(progress, 'problems', id).status) || itemOf(progress, 'submissions', id).accepted > 0 ? 'solved' : 'new');
export const isSolved = (progress, id) => stateOf(progress, id) === 'solved';

/** The topics that are not ready yet, as { name, percent, href }. */
export const missingTopics = (progress) => CONTESTS.filter((c) => !c.mixed)
  .map((c) => ({ name: c.name, percent: readiness(progress, c).percent, href: contestLink(c) }))
  .filter(({ percent }) => percent < OPEN_AT);
export const TOPIC_COUNT = CONTESTS.filter((c) => !c.mixed).length;

/** The owner of the site can always open it, to check the questions. */
export const isInterviewOpen = (progress, ownsSite) => ownsSite || !missingTopics(progress).length;

export function findQuestions(progress, { search = '', difficulty = '', topic = '', state = 'all' }) {
  const words = search.trim().toLowerCase();
  return QUESTIONS.filter((q) => q.title.toLowerCase().includes(words) && (!difficulty || q.difficulty === difficulty)
    && (!topic || q.topics.includes(topic)) && (state === 'all' || stateOf(progress, q.id) === state));
}

/** A question by chance: one that is not solved yet, as long as there is one. Never the one that is open now. */
export function randomQuestion(progress, questions, openId, random = Math.random) {
  const others = questions.filter((q) => q.id !== openId);
  const unsolved = others.filter((q) => !isSolved(progress, q.id));
  const from = unsolved.length ? unsolved : others;
  return from[Math.floor(random() * from.length)];
}
