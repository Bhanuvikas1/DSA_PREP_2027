// How the site looks: a mode and a colour, remembered in this browser.
import { useState } from 'react';

export const MODES = { auto: 'Same as my computer', light: 'Light', sepia: 'Sepia', dark: 'Dark' };
export const COLOURS = { ocean: 'Ocean', forest: 'Forest', plum: 'Plum' };
const CHOICES = { mode: Object.keys(MODES), colour: Object.keys(COLOURS), size: ['small', 'medium', 'large'] };
const DEFAULTS = { mode: 'auto', colour: 'ocean', size: 'medium' };

const saved = (name) => {
  const value = localStorage.getItem(`look-${name}`);
  return CHOICES[name].includes(value) ? value : DEFAULTS[name];
};
const show = (name, value) => { document.documentElement.dataset[name] = value; };

export const showSavedLook = () => Object.keys(CHOICES).forEach((name) => show(name, saved(name)));

/** One choice, as [value, choose]. The styles read it from the html element. */
export function useLook(name) {
  const [value, setValue] = useState(() => saved(name));
  return [value, (next) => {
    localStorage.setItem(`look-${name}`, next);
    show(name, next);
    setValue(next);
  }];
}
