// The names of saved items on the server. The pages use the short names on the left.
import { api } from './client.js';

/** [the field in GET /progress, the address of one item] */
const RESOURCES = {
  days: ['studyDays', (day) => `study-days/${day}`],
  tasks: ['dayTasks', (day) => `study-days/${day}/tasks`],
  problems: ['problemResults', (id) => `problem-results/${id}`],
  words: ['explanations', (id) => `explanations/${id}`],
  mistakes: ['mistakes', (id) => `mistakes/${id}`],
  code: ['codeDrafts', (id) => `code-drafts/${id}`],
  design: ['designSessions', (session) => `design-sessions/${session}`],
  contests: ['contestAttempts', (contest) => `contest-attempts/${contest}`],
  cards: ['drillAnswers', (id) => `drill-answers/${id}`],
};
export const KINDS = Object.keys(RESOURCES);

export async function fetchProgress() {
  const { studyPlan, submissionSummaries, earlierContestScores, ...items } = await api.get('progress');
  return {
    ...studyPlan, submissions: submissionSummaries, earlierScores: earlierContestScores,
    ...Object.fromEntries(KINDS.map((kind) => [kind, items[RESOURCES[kind][0]]])),
  };
}

/** Deletes everything except the plan and the old contest scores. */
export const deleteProgress = () => api.delete('progress');
export const putPlan = (plan, options) => api.put('study-plan', plan, options);
export const putItem = (kind, id, value, options) => api.put(RESOURCES[kind][1](encodeURIComponent(id)), value, options);
export const deleteItem = (kind, id, options) => api.delete(RESOURCES[kind][1](encodeURIComponent(id)), options);

/** The submissions of one problem, or all without an id. The newest come first. */
export const fetchSubmissions = (problemId) => api.get(problemId ? `submissions?problemId=${encodeURIComponent(problemId)}` : 'submissions');
export const postSubmission = (submission) => api.post('submissions', submission);
