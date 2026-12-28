import { describe, expect, it } from 'vitest';
import { isNewcomer, placeCard, stopsOf } from '../src/domain/tour.js';

const progress = { startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, days: {}, problems: {}, tasks: {}, words: {}, contests: {}, earlierScores: {} };

describe('the tour', () => {
  it('starts and ends on Home', () => {
    const stops = stopsOf(progress);
    expect([stops[0].href, stops.at(-1).href]).toEqual(['#/', '#/']);
  });

  it('shows the first lesson at the place it has in the user\u2019s own order', () => {
    const order = [2, 1, ...Array.from({ length: 98 }, (_, i) => i + 3)];
    expect(stopsOf({ ...progress, order }).find((stop) => stop.target === 'concept').href).toBe('#/day/2/concept/1');
  });

  it('opens by itself only for someone who has not done anything', () => {
    expect(isNewcomer(progress)).toBe(true);
    expect(isNewcomer({ ...progress, tasks: { 1: { done: ['concept'] } } })).toBe(false);
  });
});

describe('the place of the card', () => {
  const view = { width: 1000, height: 800 };
  const card = { width: 300, height: 200 };
  const place = (left, top, right, bottom) => placeCard({ left, top, right, bottom }, card, view);

  it('is the middle without a target', () => expect(placeCard(null, card, view)).toEqual({ left: 350, top: 300 }));
  it('is below the target when there is room', () => expect(place(100, 100, 500, 300)).toEqual({ left: 100, top: 316 }));
  it('is on the right of a tall target', () => expect(place(0, 50, 250, 790)).toEqual({ left: 266, top: 50 }));
  it('is on the left when the right side is full', () => expect(place(500, 50, 990, 790)).toEqual({ left: 184, top: 50 }));
  it('is above a wide target at the bottom', () => expect(place(0, 400, 1000, 790)).toEqual({ left: 16, top: 184 }));
  it('is at the bottom when the target fills the screen', () => expect(place(0, 0, 1000, 800)).toEqual({ left: 684, top: 584 }));
  it('stays on a small screen', () => expect(placeCard({ left: 0, top: 80, right: 340, bottom: 200 }, { width: 308, height: 200 }, { width: 340, height: 600 })).toEqual({ left: 16, top: 216 }));
});
