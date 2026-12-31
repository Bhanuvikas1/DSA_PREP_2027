// Study groups: standings, messages and shared problems. No React in here.
import { communityEntries } from './community.js';
import { PROBLEMS } from './plan.js';
import { PRACTICE } from './practice.js';
import { resultsOf } from './profile.js';

/** As many messages as the server sends at once. */
export const MESSAGE_PAGE = 50;

export const groupLink = (id, tab) => `#/groups/${id}${tab ? `/${tab}` : ''}`;
export const inviteLink = (code) => `#/join/${code}`;

/** The members with their results. Whoever has the most points comes first. */
export const standings = (members) => members
  .map((m) => ({ ...m, ...resultsOf(m.results), solvedIds: new Set(m.results.solvedProblems) }))
  .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));

/** Who has solved a problem: "Solved by Ann and you", or an invitation to be the first. */
export function solvedByText(members, problemId) {
  const names = members.filter((m) => m.results.solvedProblems.includes(problemId)).map((m) => (m.isMe ? 'you' : m.name));
  if (!names.length) return 'Nobody has solved it yet. Be the first!';
  if (names.length === members.length && names.length > 1) return 'Everyone has solved it.';
  const last = names.pop();
  return `Solved by ${names.length ? `${names.join(', ')} and ` : ''}${last}.`;
}

/** Adds the newest page to the messages that are already there. It also drops the ones of that page that were deleted. */
export function withNewest(messages, page) {
  if (page.length < MESSAGE_PAGE) return page;
  return [...messages.filter((m) => m.id < page[0].id), ...page];
}

/** Splits a message into text, links and code. Code stands between lines of three backticks. */
export function partsOf(text) {
  return text.split(/^```\w*\n?([\s\S]*?)\n?```[ ]*$/m).flatMap((part, i) => {
    if (i % 2) return [{ kind: 'code', text: part }];
    return part.trim().split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)])/).filter(Boolean)
      .map((piece, k) => ({ kind: k % 2 || /^https?:\/\//.test(piece) ? 'link' : 'text', text: piece }));
  });
}

/** Problems whose name or number has all the words, the most fitting first. */
export function findProblems(search, most = 6) {
  const words = search.trim().toLowerCase();
  if (!words) return [];
  return [...Object.entries(PROBLEMS), ...Object.entries(PRACTICE), ...communityEntries()]
    .filter(([, p]) => p.title.toLowerCase().includes(words))
    .sort(([a, p], [b, q]) => (b === words) - (a === words) || p.title.length - q.title.length)
    .slice(0, most).map(([id, p]) => ({ id, title: p.title, difficulty: p.difficulty }));
}
