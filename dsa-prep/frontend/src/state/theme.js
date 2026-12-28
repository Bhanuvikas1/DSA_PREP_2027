// How the site looks: a mode, a colour and a text size, remembered in this browser.
import { useState } from 'react';
import { scientistOf } from '../domain/scientists.js';

export const MODES = { auto: 'Automatic', light: 'Light', sepia: 'Sepia', dark: 'Dark' };
/** `month` changes with the scientist of the month. The others always stay the same. */
export const COLOURS = { month: 'This month', ocean: 'Ocean', forest: 'Forest', plum: 'Plum' };
const CHOICES = { mode: Object.keys(MODES), colour: Object.keys(COLOURS), size: ['small', 'medium', 'large'] };
const DEFAULTS = { mode: 'auto', colour: 'month', size: 'medium' };

/** The colours of a month are called m1 to m12 in the styles. */
export const colourOf = (scientist) => `m${scientist.number}`;

const saved = (name) => {
  const value = localStorage.getItem(`look-${name}`);
  return CHOICES[name].includes(value) ? value : DEFAULTS[name];
};
const show = (name, value) => { document.documentElement.dataset[name] = value === 'month' ? colourOf(scientistOf()) : value; };

const showAll = () => Object.keys(CHOICES).forEach((name) => show(name, saved(name)));

export function showSavedLook() {
  showAll();
  // A new month can begin while the page is open.
  document.addEventListener('visibilitychange', showAll);
}

/** One choice, as [value, choose]. The styles read it from the html element. */
export function useLook(name) {
  const [value, setValue] = useState(() => saved(name));
  return [value, (next) => {
    localStorage.setItem(`look-${name}`, next);
    show(name, next);
    setValue(next);
  }];
}
