// The four new problems at the end of a lesson, by id such as n1012: 1000 + 10 × the day + the place. No React in here.
// They are practice on top of the plan, so they don't count in its totals or for the contests.
import problems from '../content/practice.json';
import { DAYS } from './content.js';

export const PRACTICE = Object.fromEntries(Object.entries(problems).map(([id, p]) => [id, { ...p, id, pattern: DAYS[p.day].pattern }]));
export const practiceOf = (day) => Object.values(PRACTICE).filter((p) => p.day === Number(day));
export const practiceLink = (id) => `#/new/${id.slice(1)}`;
