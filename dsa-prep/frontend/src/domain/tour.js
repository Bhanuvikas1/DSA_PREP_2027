// The guided tour: its stops, who sees it by itself, and where its card goes. No React in here.
import { CONTEST_MINUTES, OPEN_AT } from './contests.js';
import { LAST_DAY, dayLink } from './plan.js';
import { BUCKETS } from './revision.js';

const FIRST_LESSON = 1; // the day whose lesson and problems the tour shows

/** The stops as { href, target, title, text }. `target` is the data-tour value of the part to light up, or null for none. */
export const stopsOf = (progress) => [
  {
    href: '#/', target: null, title: 'Welcome! Let us show you around',
    text: `This site prepares you for coding interviews in ${LAST_DAY} days, a little every day. The tour takes about two minutes, and you can leave it at any time.`,
  },
  {
    href: '#/', target: 'today', title: 'Your day starts here',
    text: 'Home always shows the topic of today. Press Start to begin. If you want to start later, choose another start date here.',
  },
  {
    href: '#/', target: 'todo', title: 'Follow the list',
    text: 'These are your tasks for today. Work from top to bottom, and mark the day as done at the end. Doing this every day builds your streak.',
  },
  {
    href: dayLink(progress, FIRST_LESSON, 'concept/1'), target: 'concept', title: 'First, learn the idea',
    text: 'Every topic is explained in ten short pages, in simple words. You see an everyday example, the steps, the code, and the mistakes people make.',
  },
  {
    href: dayLink(progress, FIRST_LESSON, 'problems/1'), target: 'solve', title: 'Then solve problems',
    text: 'First explain your solution in your own words. Then write the code and test it here, in Java, Python, C#, C or C++. Our approach opens after your explanation.',
  },
  {
    href: dayLink(progress, FIRST_LESSON, 'problems/1'), target: 'rate', title: 'Say how it went',
    text: 'Choose your result and how confident you feel, from 1 to 5. Be honest, because this decides when the problem comes back.',
  },
  {
    href: '#/revision', target: 'banner', title: 'Problems come back, so you remember them',
    text: `Problems with confidence ${BUCKETS.revisit.rating} return after ${BUCKETS.revisit.days} days. The others return after ${BUCKETS.confident.days} days. You find them here.`,
  },
  {
    href: '#/contests', target: 'banner', title: 'Test yourself in a contest',
    text: `Every topic has a contest with three new problems and ${CONTEST_MINUTES} minutes. It opens when ${OPEN_AT}% of the topic is done, and you can take it only once.`,
  },
  {
    href: '#/design', target: 'banner', title: 'Learn system design too',
    text: 'Once a week you learn how large systems are built. Each session has a simple explanation, videos and articles.',
  },
  {
    href: '#/', target: 'menu', title: 'Everything is in the menu',
    text: 'You can change the colours, change the order of the topics, or send us feedback. Open the site guide in the menu to read all of this again.',
  },
];

/** Someone who has not done anything yet sees the tour without asking for it. */
export const isNewcomer = (progress) => ['days', 'problems', 'tasks', 'words', 'contests'].every((kind) => !Object.keys(progress[kind]).length);

const GAP = 16;
const clamp = (value, max) => Math.max(GAP, Math.min(value, max));

/**
 * Where the card goes, as { left, top }: next to the target where there is room, or else at the bottom.
 * `target` has left, top, right and bottom, or is null. `card` and `view` have width and height.
 */
export function placeCard(target, card, view) {
  const maxLeft = view.width - card.width - GAP;
  const maxTop = view.height - card.height - GAP;
  if (!target) return { left: clamp((view.width - card.width) / 2, maxLeft), top: clamp((view.height - card.height) / 2, maxTop) };
  const beside = { below: target.bottom + GAP, above: target.top - GAP - card.height, right: target.right + GAP, left: target.left - GAP - card.width };
  if (beside.below <= maxTop) return { left: clamp(target.left, maxLeft), top: beside.below };
  if (beside.right <= maxLeft) return { left: beside.right, top: clamp(target.top, maxTop) };
  if (beside.left >= GAP) return { left: beside.left, top: clamp(target.top, maxTop) };
  if (beside.above >= GAP) return { left: clamp(target.left, maxLeft), top: beside.above };
  return { left: clamp(maxLeft, maxLeft), top: clamp(maxTop, maxTop) };
}
