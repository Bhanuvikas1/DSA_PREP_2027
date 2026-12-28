import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import sizes from '../src/guide/sizes.json';
import { chaptersOf } from '../src/domain/guide.js';

const progress = { startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, days: {}, problems: {}, tasks: {}, words: {}, contests: {}, earlierScores: {} };
const features = chaptersOf(progress).flatMap((chapter) => chapter.features);

describe('the site guide', () => {
  it.each(features)('has a picture for $title', ({ id, alt }) => {
    expect(existsSync(new URL(`../src/guide/${id}.webp`, import.meta.url))).toBe(true);
    expect(sizes[id]).toEqual([expect.any(Number), expect.any(Number)]);
    expect(alt).toBeTruthy();
  });

  it('uses each name only once', () => {
    expect(new Set(features.map((f) => f.id)).size).toBe(features.length);
  });
});
