import { describe, expect, it } from 'vitest';
import { bucketOf, daysUntilDue, revisionList } from '../src/domain/revision.js';

const SOLVED_AT = new Date(2027, 0, 4, 21, 30).getTime();
const rated = (confidence) => ({ status: 'solved', confidence, ratedAt: SOLVED_AT });

describe('revision buckets', () => {
  it.each([[1, 'revisit'], [3, 'revisit'], [4, 'confident'], [5, 'confident']])('puts confidence %i in %s', (confidence, bucket) => {
    expect(bucketOf(rated(confidence))).toBe(bucket);
  });

  it('uses the result when there is no confidence', () => {
    expect(bucketOf({ status: 'stuck', confidence: null, ratedAt: SOLVED_AT })).toBe('revisit');
  });

  it('has no bucket for a problem without a rating', () => {
    expect(bucketOf({ status: null, confidence: null, ratedAt: 0 })).toBeNull();
  });

  it('brings a problem back after 3 or 10 calendar days', () => {
    const early = (day) => new Date(2027, 0, day, 6);
    expect(daysUntilDue(rated(3), early(6))).toBe(1);
    expect(daysUntilDue(rated(3), early(7))).toBe(0);
    expect(daysUntilDue(rated(4), early(13))).toBe(1);
    expect(daysUntilDue(rated(4), early(14))).toBe(0);
  });

  it('lists the most urgent first and leaves out unknown problems', () => {
    const list = revisionList({ problems: { 217: rated(5), 1: rated(2), 'c1-1': rated(3), 999999: rated(1) } }, new Date(2027, 0, 5));
    expect(list.map((r) => r.id)).toEqual(['1', 'c1-1', '217']);
  });
});
