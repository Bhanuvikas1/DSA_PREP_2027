// Who is logged in. On your own computer the site has no login, so `login` is false there.
import { useSyncExternalStore } from 'react';

let account = { phase: 'loading', login: false, name: null, codeNeeded: false }; // loading, ready or failed
const listeners = new Set();

function show(next) {
  account = next;
  listeners.forEach((listener) => listener());
}

export async function loadAccount() {
  try {
    const response = await fetch('/api/account');
    if (!response.ok) throw new Error();
    show({ phase: 'ready', ...await response.json() });
  } catch {
    if (account.phase !== 'ready') show({ ...account, phase: 'failed' });
  }
}

/** Sends one request about the account. Throws an error with a message for the user. */
export async function ask(path, body) {
  let response;
  try {
    response = await fetch(`/api/account${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  } catch {
    throw new Error('The site did not answer. Check your connection and try again.');
  }
  const answer = await response.json().catch(() => null);
  if (!response.ok) throw new Error(answer?.message ?? 'That did not work. Try again in a moment.');
  return answer;
}

/** Loads the page again, so that nothing of the previous user stays in memory. */
export function startAgain() {
  window.location.hash = '#/';
  window.location.reload();
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const currentAccount = () => account;
export const useAccount = () => useSyncExternalStore(subscribe, currentAccount);
