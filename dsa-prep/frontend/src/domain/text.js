/** Keeps a word such as Big-O on one line: a word joiner after the hyphen forbids the break. */
export const unbroken = (title) => title.replace(/-(?=\S)/g, '-\u2060');
