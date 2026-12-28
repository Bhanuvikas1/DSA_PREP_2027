import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import photos from '../src/scientists/photos.json';
import { DAYS } from '../src/domain/plan.js';
import { SCIENTISTS, scientistOf } from '../src/domain/scientists.js';

describe('the scientists of the months', () => {
  it('has one for each month, who was born in it', () => {
    expect(SCIENTISTS.map((s) => s.month)).toEqual(['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);
    SCIENTISTS.forEach((s) => expect(s.born).toContain(s.month));
  });

  it('follows the calendar', () => {
    expect([new Date(2026, 11, 31), new Date(2027, 0, 1)].map((date) => scientistOf(date).name)).toEqual(['Ada Lovelace', 'Donald Knuth']);
  });

  it.each(SCIENTISTS)('has a credit for every photo, a lesson and a source for $name', ({ id, day, sources }) => {
    expect(existsSync(new URL(`../src/scientists/${id}.webp`, import.meta.url))).toBe(id in photos);
    if (id in photos) expect(photos[id]).toEqual({ width: 720, height: 900, artist: expect.any(String), page: expect.stringContaining('https://'), licence: expect.any(String), licenceUrl: photos[id].licenceUrl });
    if (id in photos) expect(photos[id].licenceUrl !== null).toBe(photos[id].licence !== 'Public domain');
    if (day) expect(DAYS[day].kind).toBe('study');
    expect(sources.length).toBeGreaterThan(0);
  });
});
