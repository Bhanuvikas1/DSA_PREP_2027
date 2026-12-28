// Saved progress. The page shows a change at once, then sends it to the server.
// If the server refuses a change, the page goes back to the last saved value.
import { useSyncExternalStore } from 'react';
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
};
const advice = () => (currentAccount().login ? 'Check your connection' : 'Check that the Java server and MySQL are running');

let saved = { startDate: '2026-12-28', order: null, days: {}, problems: {}, design: {}, tasks: {}, words: {}, code: {}, contests: {}, mistakes: {}, cards: {} };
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

export async function load() {
  const before = changes;
  try {
    const response = await fetch('/api/progress');
    if (response.status === 401) loadAccount(); // the login has ended, so the login page appears
    if (!response.ok) throw new Error();
    const body = await response.json();
    if (before !== changes) return; // a save happened meanwhile, so this answer is out of date
    saved = body;
    if (phase !== 'ready') message = 'Progress loaded';
    phase = 'ready';
  } catch {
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
      const response = await fetch('/api/' + key, {
        method: value ? 'PUT' : 'DELETE',
        headers: value ? { 'Content-Type': 'application/json' } : {},
        body: value ? JSON.stringify(value) : undefined,
        keepalive: true, // finish even if the tab is closing
      });
      ok = response.ok;
      if (response.status === 401) loadAccount();
    } catch {
      // the server is not running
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
export const removeProblem = (id) => send(`problems/${id}`, null);
/** Saves the start date and the order of the days. See planOf in schedule.js. */
export const savePlan = ({ startDate, order }) => send('plan', { startDate, order });

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
/** The progress right now, for work that started before the latest change. */
export const latestProgress = () => snapshot;
export const useProgress = () => useSyncExternalStore(subscribe, () => snapshot);
export const itemOf = (progress, kind, id) => progress[kind][id] ?? EMPTY[kind];
