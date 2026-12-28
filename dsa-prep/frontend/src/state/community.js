// The problems that users wrote, and for the owner of the site the ones that wait for approval.
import { useSyncExternalStore } from 'react';
import { fetchApproved, fetchWaiting } from '../api/community.js';
import { knowCommunity } from '../domain/community.js';
import { repeat } from './groups.js';

const EVERY = 120_000;

let community = { approved: null, waiting: [], problem: null }; // approved is null until it is loaded
let isOwner = false;
const listeners = new Set();

/** Keeps the last lists when the server does not answer. */
export async function loadCommunity() {
  try {
    const [approved, waiting] = await Promise.all([fetchApproved(), isOwner ? fetchWaiting() : []]);
    knowCommunity(approved);
    community = { approved, waiting, problem: null };
  } catch (error) {
    community = { ...community, problem: error.message };
  }
  listeners.forEach((listener) => listener());
}

/** Returns a function that stops it. */
export function watchCommunity(ownsSite) {
  isOwner = Boolean(ownsSite);
  return repeat(loadCommunity, EVERY);
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useCommunity = () => useSyncExternalStore(subscribe, () => community);
