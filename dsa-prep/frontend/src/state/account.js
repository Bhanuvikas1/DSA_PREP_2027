// Who is logged in. On your own computer the site has no login, so `loginRequired` is false there.
import { useSyncExternalStore } from 'react';
import { api } from '../api/client.js';
import { forgetTour } from './tour.js';

let account = { phase: 'loading', loginRequired: false, email: null, invitationRequired: false, ownsSite: false }; // loading, ready or failed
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

// Each of these throws an error with a message for the user.
/** Sends a code by email. purpose is SIGN_UP or PASSWORD_RESET. */
export const sendEmailCode = (email, purpose, invitationCode) => api.post('account/email-codes', { email, purpose, invitationCode });
export async function signUp(email, code, password, invitationCode, startDate) {
  await api.post('account', { email, code, password, invitationCode, startDate });
  forgetTour();
}
export const logIn = (email, password) => api.post('session', { email, password });
export const logOut = () => api.delete('session');
export const resetPassword = (email, code, newPassword) => api.post('account/password-reset', { email, code, newPassword });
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
