import { describe, expect, it } from 'vitest';
import { CONTESTS, earlierScoreText, pointsOf } from '../src/domain/contests.js';

const progress = { problems: {}, contests: {}, earlierScores: { 1: [50], 2: [20, 100] } };

describe('the scores from before a reset', () => {
  it('stay visible', () => {
    expect(CONTESTS.slice(0, 3).map((c) => earlierScoreText(progress, c))).toEqual(['Earlier score: 50', 'Earlier scores: 20, 100', null]);
  });

  it('give no points', () => expect(pointsOf(progress).total).toBe(0));
});
