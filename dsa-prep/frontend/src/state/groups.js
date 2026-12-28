// The study groups of the user, with the number of unread messages. They are only used when the site has accounts.
import { useSyncExternalStore } from 'react';
import { fetchGroups } from '../api/groups.js';

const EVERY = 60_000;
const INVITATION = 'invitation';

let groups = null; // null until they are loaded
const listeners = new Set();

function show(next) {
  groups = next;
  listeners.forEach((listener) => listener());
}

/** Keeps the last list when the server does not answer. The next try comes by itself. */
export const loadGroups = () => fetchGroups().then(show, () => {});
export const showRead = (id) => {
  if (groups?.some((g) => g.id === id && g.unreadCount)) show(groups.map((g) => (g.id === id ? { ...g, unreadCount: 0 } : g)));
};

/** Calls `action` now and then again and again, but only while the page is visible. Returns a function that stops it. */
export function repeat(action, millis) {
  const run = () => { if (!document.hidden) action(); };
  run();
  const timer = setInterval(run, millis);
  document.addEventListener('visibilitychange', run);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', run);
  };
}
export const watchGroups = () => repeat(loadGroups, EVERY);

// Someone who opens an invitation without an account signs up first. This tab remembers the invitation until then.
export const keepInvitation = (path) => sessionStorage.setItem(INVITATION, path);
export function takeInvitation() {
  const path = sessionStorage.getItem(INVITATION);
  sessionStorage.removeItem(INVITATION);
  return path;
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useGroups = () => useSyncExternalStore(subscribe, () => groups);
