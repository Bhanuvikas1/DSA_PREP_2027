import { scientistLink, scientistOf } from '../domain/scientists.js';
import { COLOURS, MODES, colourOf, useLook } from '../state/theme.js';
import Portrait from './Portrait.jsx';

/** The theme and the colour of the site. */
export default function Look() {
  const [mode, setMode] = useLook('mode');
  const [colour, setColour] = useLook('colour');
  const scientist = scientistOf();
  return (
    <div className="look">
      <span>Theme</span>
      <select aria-label="Theme" value={mode} onChange={(e) => setMode(e.target.value)}>
        {Object.entries(MODES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
      <div className="swatches" role="group" aria-label="Colour">
        {Object.entries(COLOURS).map(([key, name]) => (
          <button key={key} data-colour={key === 'month' ? colourOf(scientist) : key} aria-label={name} title={name} aria-pressed={colour === key} onClick={() => setColour(key)} />
        ))}
      </div>
      <a className="ofmonth" href={scientistLink(scientist)}><Portrait scientist={scientist} /><span>{scientist.month}<b>{scientist.name}</b></span></a>
    </div>
  );
}
