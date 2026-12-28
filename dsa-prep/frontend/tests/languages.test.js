import { describe, expect, it } from 'vitest';
import { LANGUAGES, asComment, entryOf, starterOf } from '../src/judge/languages.js';
import { LEETCODE } from '../src/judge/leetcode.js';
import { parseSignature } from '../src/judge/signature.js';

describe('starter code', () => {
  it.each(Object.keys(LANGUAGES))('names what the tests call, for every LeetCode problem in %s', (language) => {
    const wrong = Object.entries(LEETCODE).filter(([, { sig }]) => {
      const signature = parseSignature(sig, 'method');
      return !starterOf(language, signature).includes(entryOf(language, signature));
    });
    expect(wrong.map(([id]) => id)).toEqual([]);
  });

  it('keeps old code as a comment', () => {
    expect(asComment('python', 'a\nb')).toBe('# a\n# b');
    expect(asComment('java', 'a')).toBe('// a');
  });
});
