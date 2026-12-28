// The language that the user codes in, remembered in this browser and shared by all editors and answers.
import { useSyncExternalStore } from 'react';
import { LANGUAGES } from '../judge/languages.js';

const listeners = new Set();
const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
const current = () => {
  const last = localStorage.getItem('language');
  return LANGUAGES[last] ? last : 'java';
};
const choose = (next) => {
  localStorage.setItem('language', next);
  listeners.forEach((listener) => listener());
};

export const useLanguage = () => [useSyncExternalStore(subscribe, current), choose];
