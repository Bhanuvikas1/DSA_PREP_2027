// Who is logged in. On your own computer the site has no login, so `loginRequired` is false there.
import { useSyncExternalStore } from 'react';
import { api } from '../api/client.js';

let account = { phase: 'loading', loginRequired: false, name: null, invitationRequired: false, ownsSite: false }; // loading, ready or failed
const listeners = new Set();

function show(next) {
  account = next;
  listeners.forEach((listener) => listener());
}

export async function loadAccount() {
  try {
    show({ phase: 'ready', ...await api.get('account') });
  } catch {
    if (account.phase !== 'ready') show({ ...account, phase: 'failed' });
  }
}

// Each of these throws an error with a message for the user. Those that set a password return { recoveryCode }.
export const signUp = (name, password, invitationCode, startDate) => api.post('account', { name, password, invitationCode, startDate });
export const logIn = (name, password) => api.post('session', { name, password });
export const logOut = () => api.delete('session');
export const resetPassword = (name, recoveryCode, newPassword) => api.post('account/password-reset', { name, recoveryCode, newPassword });
export const changePassword = (password, newPassword) => api.put('account/password', { password, newPassword });
export const deleteAccount = (password) => api.post('account/deletion', { password });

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
