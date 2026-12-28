// Problems that users wrote. Their problem id is u and their number, such as u12. No React in here.

let approved = {}; // by problem id

export const problemIdOf = (number) => `u${number}`;
export const communityLink = (number, page) => `#/community/${number}${page ? `/${page}` : ''}`;

/** The approved problems come from the server, so state/community.js hands them over. */
export function knowCommunity(problems) {
  approved = Object.fromEntries(problems.map((p) => [problemIdOf(p.id), p]));
}
/** An approved problem, or undefined. */
export const communityProblem = (problemId) => approved[problemId];
export const communityEntries = () => Object.entries(approved);

export const contributedBy = ({ contributor }) => `Contributed by ${contributor || 'a former member'}`;

export const STATUS = { WAITING: 'Waiting for a check', APPROVED: 'Published', RETURNED: 'Needs a change' };

/** Problems whose title has the words and whose pattern and difficulty fit. An empty choice fits all. */
export function filterProblems(problems, { search = '', pattern = '', difficulty = '' }) {
  const words = search.trim().toLowerCase();
  return problems.filter((p) => p.title.toLowerCase().includes(words) && (!pattern || p.pattern === pattern) && (!difficulty || p.difficulty === difficulty));
}
