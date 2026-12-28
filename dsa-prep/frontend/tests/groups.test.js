import { describe, expect, it } from 'vitest';
import { MESSAGE_PAGE, findProblems, partsOf, solvedByText, standings, withNewest } from '../src/domain/groups.js';

const results = (solvedProblems) => ({ startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, finishedDays: [], solvedProblems, contestPoints: {} });
const ann = { memberId: 2, name: 'Ann', isMe: false, results: results(['217']) };
const ben = { memberId: 3, name: 'Ben', isMe: true, results: results(['217', '1']) };
const cy = { memberId: 4, name: 'Cy', isMe: false, results: results([]) };
const page = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => ({ id: from + i }));

describe('study groups', () => {
  it('puts the member with the most points first', () => {
    expect(standings([cy, ann, ben]).map((m) => [m.name, m.points])).toEqual([['Ben', 20], ['Ann', 10], ['Cy', 0]]);
  });

  it.each([
    [[ann, ben, cy], '217', 'Solved by Ann and you.'],
    [[ann, ben, cy], '1', 'Solved by you.'],
    [[ann, ben], '217', 'Everyone has solved it.'],
    [[ann], '217', 'Solved by Ann.'],
    [[ann, ben, cy], '49', 'Nobody has solved it yet. Be the first!'],
  ])('says who solved a problem', (members, id, text) => {
    expect(solvedByText(members, id)).toBe(text);
  });

  it('finds problems by number and by name', () => {
    expect(findProblems('1')[0].id).toBe('1');
    expect(findProblems('contains dup')[0].id).toBe('217');
    expect(findProblems('  ')).toEqual([]);
  });
});

describe('the messages of a chat', () => {
  it('keeps older messages and drops deleted ones', () => {
    const newest = page(61, 111).filter((m) => m.id !== 80);
    expect(newest).toHaveLength(MESSAGE_PAGE);
    expect(withNewest(page(40, 110), newest).map((m) => m.id)).toEqual([...page(40, 60), ...newest].map((m) => m.id));
    expect(withNewest(page(1, 3), [{ id: 1 }, { id: 3 }])).toEqual([{ id: 1 }, { id: 3 }]);
    expect(withNewest(page(1, 3), [])).toEqual([]);
  });

  it('finds code and links in the text', () => {
    expect(partsOf('Try this:\n```python\nfor x in a:\n    print(x)\n```\nIt works')).toEqual([
      { kind: 'text', text: 'Try this:' }, { kind: 'code', text: 'for x in a:\n    print(x)' }, { kind: 'text', text: 'It works' }]);
    expect(partsOf('See https://example.com/a?b=1. Good?')).toEqual([
      { kind: 'text', text: 'See ' }, { kind: 'link', text: 'https://example.com/a?b=1' }, { kind: 'text', text: '. Good?' }]);
    expect(partsOf('javascript:alert(1)')).toEqual([{ kind: 'text', text: 'javascript:alert(1)' }]);
    expect(partsOf('')).toEqual([]);
  });
});
