// Saved progress. The page shows a change at once, then sends it to the server.
// If the server refuses a change, the page goes back to the last saved value.
import { useSyncExternalStore } from 'react';
import { deleteItem, deleteProgress, fetchProgress, postSubmission, putItem, putPlan } from '../api/progress.js';
import { isoOf } from '../domain/plan.js';
import { planPart, withStart } from '../domain/schedule.js';
import { currentAccount, loadAccount } from './account.js';

const EMPTY = {
  days: { done: false, doneAt: null, note: '' },
  problems: { status: null, confidence: null, ratedAt: 0, reps: 0 },
  design: { status: 'not_started', score: null, checks: [], note: '' },
  tasks: { done: [] },
  words: { text: '' },
  code: { text: '' },
  contests: { startedAt: 0, finishedAt: null, points: [0, 0, 0] },
  mistakes: { cause: null, text: '', at: 0 },
  cards: { correct: false, at: 0 },
  submissions: { total: 0, accepted: 0, lastAt: 0 },
};
const advice = () => (currentAccount().loginRequired ? 'Check your connection' : 'Check that the Java server and MySQL are running');

let saved = { startDate: '2026-12-28', planDays: 100, dailyMinutes: 120, order: null, days: {}, problems: {}, design: {}, tasks: {}, words: {}, code: {}, contests: {}, earlierScores: {}, mistakes: {}, cards: {}, submissions: {} };
let phase = 'loading'; // loading, ready or failed
let message = 'Loading your progress…';
const unsent = new Map(); // 'days/9' -> value, or null for a delete
const queues = new Map(); // one queue per item keeps its saves in order
let changes = 0;
let snapshot;
const listeners = new Set();

function apply(base, key, value) {
  if (key === 'plan') return { ...base, ...value };
  const [kind, id] = key.split('/');
  const items = { ...base[kind] };
  if (value) items[id] = value;
  else delete items[id];
  return { ...base, [kind]: items };
}

function publish() {
  let view = saved;
  for (const [key, value] of unsent) view = apply(view, key, value);
  snapshot = { ...view, phase, message, ready: phase === 'ready' };
  listeners.forEach((listener) => listener());
}
publish();

/** When the login has ended, the login page appears. */
const checkLogin = (error) => { if (error.status === 401) loadAccount(); };

/** Sends one change, or deletes the item when the value is null. */
function store(key, value) {
  const options = { keepalive: true }; // finish even if the tab is closing
  if (key === 'plan') return putPlan(value, options);
  const [kind, id] = key.split('/');
  return value ? putItem(kind, id, value, options) : deleteItem(kind, id, options);
}

export async function load() {
  const before = changes;
  try {
    const body = await fetchProgress();
    if (before !== changes) return; // a save happened meanwhile, so this answer is out of date
    saved = body;
    if (phase !== 'ready') message = 'Progress loaded';
    phase = 'ready';
  } catch (error) {
    checkLogin(error);
    phase = 'failed';
    message = `Your progress could not be loaded. ${advice()}.`;
  }
  publish();
}

/** Returns a promise that is true once MySQL has the value. */
function send(key, value) {
  changes++;
  unsent.set(key, value);
  message = 'Saving…';
  publish();
  const result = (queues.get(key) ?? Promise.resolve()).then(async () => {
    let ok = false;
    try {
      await store(key, value);
      ok = true;
    } catch (error) {
      checkLogin(error);
    }
    changes++;
    if (ok) saved = apply(saved, key, value);
    if (unsent.get(key) === value) unsent.delete(key);
    if (!ok) message = `That change was not saved. ${advice()}, then try again.`;
    else if (!unsent.size) message = 'Progress saved';
    publish();
    return ok;
  });
  queues.set(key, result);
  return result;
}

export const update = (kind, id, patch) => send(`${kind}/${id}`, { ...EMPTY[kind], ...snapshot[kind][id], ...patch });
/** Ticks or unticks one to-do item of a day. */
export const tickTask = (day, name, done) => {
  const others = itemOf(snapshot, 'tasks', day).done.filter((n) => n !== name);
  return update('tasks', day, { done: done ? [...others, name] : others });
};
/** Keeps a program that ran against all tests: { problemId, language, code, passed, total }. Returns it as saved, or null. */
export async function submit(submission) {
  try {
    const stored = await postSubmission(submission);
    const { problemId } = submission;
    const before = itemOf(saved, 'submissions', problemId);
    changes++;
    saved = apply(saved, `submissions/${problemId}`, {
      total: before.total + 1, accepted: before.accepted + (stored.passed === stored.total ? 1 : 0), lastAt: stored.submittedAt,
    });
    publish();
    return stored;
  } catch (error) {
    checkLogin(error);
    return null;
  }
}
export const removeProblem = (id) => send(`problems/${id}`, null);
/** Saves the start date, the time and the order of the lessons. See schedule.js. */
export const savePlan = (plan) => send('plan', planPart(plan));

/** Starts again from zero, with today as the first day. The plan and the old contest scores stay. Throws an error when the server does not do it. */
export async function resetProgress() {
  await Promise.all(queues.values()); // a change that is still on its way must not come back afterwards
  try {
    await deleteProgress();
  } catch (error) {
    checkLogin(error);
    throw error;
  }
  await load();
  if (!await savePlan(withStart(snapshot, isoOf(new Date())))) throw new Error('Your progress is reset, but the start date was not saved. Choose it under Settings.');
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
/** The progress right now, for work that started before the latest change. */
export const latestProgress = () => snapshot;
export const useProgress = () => useSyncExternalStore(subscribe, () => snapshot);
export const itemOf = (progress, kind, id) => progress[kind][id] ?? EMPTY[kind];
