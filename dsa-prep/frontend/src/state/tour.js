// Whether the guided tour is running, and at which stop. This browser remembers that it was shown.
import { useSyncExternalStore } from 'react';

const SEEN = 'tour-seen';

let stop = null; // the number of the open stop, from 0, or null when the tour is closed
const listeners = new Set();

function show(next) {
  stop = next;
  listeners.forEach((listener) => listener());
}

export const wasTourSeen = () => localStorage.getItem(SEEN) !== null;
/** For a new account in a browser that has already shown the tour to someone else. */
export const forgetTour = () => localStorage.removeItem(SEEN);

export const goToStop = (number) => show(number);
export const startTour = () => show(0);
export function endTour() {
  localStorage.setItem(SEEN, 'yes');
  show(null);
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useTourStop = () => useSyncExternalStore(subscribe, () => stop);
