/** A short fingerprint of a long answer, so that the answer itself does not have to be stored: "#length:hash" */
export function digest(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  return `#${text.length}:${(hash >>> 0).toString(16)}`;
}
