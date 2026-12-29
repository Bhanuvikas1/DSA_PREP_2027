import { describe, expect, it } from 'vitest';
import { sectionsOf } from '../src/domain/menu.js';
import { DAYS, PROBLEMS, dayLink } from '../src/domain/plan.js';
import { entriesOf, find } from '../src/domain/search.js';

const progress = { startDate: '2026-12-28', planDays: 100, dailyMinutes: 120, order: null };
const sections = sectionsOf('day/1', { loginRequired: true, ownsSite: false });
const entries = entriesOf(progress, sections);
const titles = (query) => find(entries, query).map((e) => e.title);

describe('search', () => {
  it('finds a problem by its number and by its name', () => {
    expect(titles('42')[0]).toBe('42. Trapping Rain Water');
    expect(titles('rain water')).toContain('42. Trapping Rain Water');
  });
  it('puts the closest title first', () => {
    expect(titles('contests')[0]).toBe('Contests');
    expect(titles('1')[0]).toMatch(/^1\. /);
  });
  it('finds lessons by their pattern', () => {
    expect(find(entries, 'sliding window').some((e) => e.kind === 'Lesson')).toBe(true);
  });
  it('matches the start of words only, and nothing for an empty text', () => {
    expect(titles('apping')).toEqual([]);
    expect(titles('  ')).toEqual([]);
    expect(titles('...')).toEqual([]);
  });
  it('never gives away the problems of a mock', () => {
    const secret = Object.values(PROBLEMS).filter((p) => p.day && DAYS[p.day].kind === 'mock').map((p) => p.title);
    expect(secret.length).toBeGreaterThan(0);
    expect(entries.filter((e) => e.kind === 'Problem' && secret.includes(e.title))).toEqual([]);
  });
  it('links each problem to its place on its day', () => {
    const { day } = PROBLEMS[42];
    const place = [...DAYS[day].problems, ...DAYS[day].extraProblems].findIndex((id) => String(id) === '42') + 1;
    expect(entries.find((e) => e.title.startsWith('42. ')).href).toBe(dayLink(progress, day, `problems/${place}`));
  });
  it('has a title and an address for every entry', () => {
    entries.forEach((e) => {
      expect(e.title).toBeTruthy();
      expect(e.href).toMatch(/^#\//);
      expect(e.href).not.toMatch(/problems\/0|undefined|NaN/);
    });
  });
  it('shows the pages of the owner to the owner only', () => {
    expect(entries.some((e) => e.title === 'Statistics')).toBe(false);
  });
});
