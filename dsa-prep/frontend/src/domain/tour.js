// The guided tour: its stops, who sees it by itself, and where its card goes. No React in here.
import { CONTEST_MINUTES, OPEN_AT } from './contests.js';
import { CARDS_A_DAY } from './drill.js';
import { dayLink, todayOf, unitOf } from './plan.js';
import { lessonsIn } from './schedule.js';
import { BUCKETS } from './revision.js';

const FIRST_LESSON = 1; // the day whose lesson and problems the tour shows

/** The stops as { href, target, title, text }. `target` is the data-tour value of the part to light up, or null for none. Groups need accounts. */
export const stopsOf = (progress, hasGroups = true) => {
  const concept = dayLink(progress, FIRST_LESSON, 'concept/1');
  const problem = dayLink(progress, FIRST_LESSON, 'problems/1');
  return [
    {
      href: '#/', target: null, title: 'Welcome! Let us show you around',
      text: `This site prepares you for coding interviews, a little every day. The tour shows you every part in about four minutes. You can leave it at any time.`,
    },
    { href: '#/', target: 'road', title: 'Your road to the finish', text: 'Your plan has five stages. You always see where you are and what comes next. The button opens your next task.' },
    { href: '#/', target: 'numbers', title: 'See how far you are', text: 'Each slice of the wheel is a pattern, and it fills up while you solve its problems. Point at a slice to see easy, medium and hard. Your points are below it.' },
    { href: '#/', target: 'streak', title: 'Keep your streak', text: 'It counts the days in a row that you have finished. Rest days never break it. If you miss a day, finish it later and the streak is repaired.' },
    { href: '#/', target: 'recent', title: 'Your latest problems', text: 'The problems you solved last are here. Click one to see your code and your explanation again.' },
    { href: '#/', target: 'buttons', title: 'A button for everything else', text: 'Each button opens a page, and coloured words show what waits for you there. Your settings are the first button.' },
    { href: '#/plan', target: 'plan', title: 'Set up your plan', text: 'Choose your start date, how many days you have, and your time a day. The site picks the most important lessons for you. You can change it at any time, and nothing changes until you save it.' },
    { href: dayLink(progress, todayOf(progress)), target: 'todo', title: 'Your day', text: 'Today opens the lesson of the day with its tasks. Work from top to bottom, and mark the day as done at the end.' },
    { href: '#/start', target: 'banner', title: 'New to all of this?', text: 'Ten short pages explain the basics from zero, such as lists, loops and Big-O. Read them before day 1.' },
    { href: '#/days', target: 'banner', title: `All ${lessonsIn(progress)} ${unitOf(progress)}s`, text: 'This is the whole plan. Open any part of it, or search for a topic or a problem.' },
    { href: concept, target: 'concept', title: 'First, learn the idea', text: 'Every topic is explained in short pages, in simple words. You see an everyday example, the steps, the code, and the mistakes people make.' },
    { href: problem, target: 'solve', title: 'Then solve problems', text: 'First explain your idea in your own words. Then write the code and test it here, in Java, Python, C#, C or C++. Our approach opens after your explanation.' },
    { href: problem, target: 'rate', title: 'Say how it went', text: 'Choose your result and how confident you feel, from 1 to 5. Be honest, because this decides when the problem comes back.' },
    { href: '#/drill', target: 'banner', title: 'Play a short game', text: `Read ${CARDS_A_DAY} short problems a day and guess the idea behind each. It takes five minutes, and you write no code.` },
    {
      href: '#/revision', target: 'banner', title: 'Problems come back, so you remember them',
      text: `Problems with confidence ${BUCKETS.revisit.rating} return every ${BUCKETS.revisit.days} days, and the others every ${BUCKETS.confident.days} days. Your mistakes are collected here too.`,
    },
    { href: '#/solved', target: 'banner', title: 'Everything you solved', text: 'Your code and your explanations are kept here, so you can read them again before an interview.' },
    {
      href: '#/contests', target: 'banner', title: 'Test yourself in a contest',
      text: `Every topic has a contest with three new problems and ${CONTEST_MINUTES} minutes. It opens when ${OPEN_AT}% of the topic is done, and you can take it only once.`,
    },
    { href: '#/interview', target: 'banner', title: 'The last step before an interview', text: 'Here you find mixed questions from all topics. Press Random question, find the pattern yourself, and solve it. This page opens when you have finished your topics.' },
    { href: '#/design', target: 'banner', title: 'Learn system design too', text: 'Once a week you learn how large systems are built. Each session has a simple explanation, videos and articles.' },
    ...(hasGroups ? [{ href: '#/groups', target: 'banner', title: 'Study with friends', text: 'Create a group and send your friends the link. You see how far everyone is, and you can chat and share problems.' }] : []),
    { href: '#/community', target: 'banner', title: 'Problems from other learners', text: 'Solve questions that other users wrote, or add your own. The owner of the site checks each one before it appears.' },
    { href: '#/feedback', target: 'banner', title: 'Tell us what you think', text: 'Send us your ideas here. If a lesson or a problem has a mistake, use the button under it.' },
    { href: '#/', target: 'menu', title: 'Everything is in the menu', text: 'Every page is listed here, and Search finds any lesson or problem. You can also change the colours, or reset your progress and start again. The site guide under Help explains every part, with pictures.' },
  ];
};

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
