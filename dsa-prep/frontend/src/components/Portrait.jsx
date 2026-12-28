import Motif from './Motif.jsx';
import photos from '../scientists/photos.json';

const FILES = import.meta.glob('../scientists/*.webp', { eager: true, import: 'default' });

export const portraitOf = (scientist) => FILES[`../scientists/${scientist.id}.webp`];

export const initialsOf = ({ name }) => name.split(' ').map((word) => word[0]).join('');

/** Stands in for a photo: to use a real one, add <id>.webp and its credit in photos.json. */
function DrawnPortrait({ scientist }) {
  return (
    <svg className="portrait monocard" viewBox="0 0 720 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <Motif scientist={scientist} />
      <circle className="medal" cx="360" cy="280" r="195" />
      <text className="monogram" x="360" y="346" textAnchor="middle">{initialsOf(scientist)}</text>
    </svg>
  );
}

/** The name is always written next to the picture, so it needs no text of its own. */
export default function Portrait({ scientist }) {
  if (!portraitOf(scientist)) return <DrawnPortrait scientist={scientist} />;
  return <img className="portrait" src={portraitOf(scientist)} width={photos[scientist.id].width} height={photos[scientist.id].height} alt="" />;
}

/** The licences ask for the name of the photographer, a link to the licence, and a note that the picture was changed. */
export function PhotoCredit({ scientist }) {
  if (!photos[scientist.id]) return null;
  const { artist, page, licence, licenceUrl } = photos[scientist.id];
  return (
    <p className="credit">
      Picture: <a href={page} target="_blank" rel="noreferrer">{artist}</a>, {licenceUrl ? <a href={licenceUrl} target="_blank" rel="noreferrer">{licence}</a> : licence.toLowerCase()}, cropped
    </p>
  );
}
