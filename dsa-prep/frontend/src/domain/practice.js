// The problems that were written for this site: four at the end of each lesson, and the ones for interview practice. No React in here.
// The id of a lesson's problem is 1000 + 10 × the day + the place, such as n1012. Interview practice begins at n2001.
// They are practice on top of the plan, so they don't count in its totals or for the contests.
import interview from '../content/interview.json';
import problems from '../content/practice.json';
import { DAYS } from './content.js';

const withIds = (list, more) => Object.fromEntries(Object.entries(list).map(([id, p]) => [id, { ...p, id, ...more(p) }]));

/** By id. `topics` are the patterns, and `file` is the number of the file with the long texts. */
export const INTERVIEW = withIds(interview, () => ({ isInterview: true }));
export const PRACTICE = { ...withIds(problems, ({ day }) => ({ file: day, topics: [DAYS[day].pattern] })), ...INTERVIEW };
export const practiceOf = (day) => Object.values(PRACTICE).filter((p) => p.day === Number(day));
export const practiceLink = (id) => `#/new/${id.slice(1)}`;
