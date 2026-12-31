// Finds topics, problems and pages by their name. No React in here.
import design from '../content/design.json';
import { CONTESTS, contestLink } from './contests.js';
import { DAYS, PATTERNS, PROBLEMS, dayLink, dayOfProblem, dayOfSession, nameOfDay } from './plan.js';
import { PRACTICE, practiceLink } from './practice.js';
import { orderOf } from './schedule.js';
import { SCIENTISTS, scientistLink } from './scientists.js';

const MOST = 8; // results on the screen

const problemEntry = (progress, id) => {
  const { title, topic, pattern, difficulty } = PROBLEMS[id];
  const day = dayOfProblem(progress, id);
  const { kind, problems = [], extraProblems = [] } = DAYS[day];
  if (kind === 'mock') return null; // these problems stay a surprise
  const place = [...problems, ...extraProblems].map(String).indexOf(id) + 1;
  return { title, kind: 'Problem', about: `${difficulty}, ${PATTERNS[pattern].toLowerCase()}`, href: dayLink(progress, day, topic ? 'question' : `problems/${place}`) };
};

/** Everything that can be found, as { title, kind, about, href }. `sections` is the menu. */
export const entriesOf = (progress, sections) => [
  ...sections.flatMap(({ pages }) => pages.map(([to, title, , about = '']) => ({ title, kind: 'Page', about, href: `#/${to}` }))),
  ...orderOf(progress).filter((day) => DAYS[day].kind === 'study').map((day) => (
    { title: DAYS[day].title, kind: 'Lesson', about: `${nameOfDay(progress, day)}, ${PATTERNS[DAYS[day].pattern].toLowerCase()}`, href: dayLink(progress, day, 'concept') }
  )),
  ...design.sessions.map((s, i) => ({ title: s.title ?? s.topic, kind: 'System design', about: s.title ? s.topic : '', href: dayLink(progress, dayOfSession(i + 1), 'session') })),
  ...Object.keys(PROBLEMS).map((id) => problemEntry(progress, id)).filter(Boolean),
  ...Object.values(PRACTICE).map((p) => ({ title: p.title, kind: 'Problem', about: `${p.difficulty}, ${p.isInterview ? 'interview practice' : PATTERNS[p.topics[0]].toLowerCase()}`, href: practiceLink(p.id) })),
  ...CONTESTS.map((c) => ({ title: c.name, kind: 'Contest', about: '', href: contestLink(c) })),
  ...SCIENTISTS.map((s) => ({ title: s.name, kind: 'Scientist', about: s.month, href: scientistLink(s) })),
];

const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();

/** How well an entry fits: 0 is best, null is not at all. Every word must begin a word of the title or, less well, of the description. */
function rankOf(entry, words) {
  const title = ` ${plain(entry.title)}`;
  const all = `${title} ${plain(entry.about)} ${plain(entry.kind)}`;
  const phrase = words.join(' ');
  if (!words.every((word) => all.includes(` ${word}`))) return null;
  if (title === ` ${phrase}`) return 0;
  if (title.startsWith(` ${phrase}`)) return 1;
  return words.every((word) => title.includes(` ${word}`)) ? 2 : 3;
}

export function find(entries, query) {
  const words = plain(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  return entries.map((entry) => ({ entry, rank: rankOf(entry, words) }))
    .filter(({ rank }) => rank !== null)
    .sort((a, b) => a.rank - b.rank) // entries with the same rank keep their order
    .slice(0, MOST)
    .map(({ entry }) => entry);
}
