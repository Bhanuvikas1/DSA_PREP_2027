import { Fragment, useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Shows 10^5 and 2^n as real powers. A spaced a ^ b is the XOR sign of many languages and stays as written.
const powers = (text) => text.split(/(?<=[\w)])\^(\d+|[a-z]\b)/g).map((part, i) => (i % 2 ? <sup key={i}>{part}</sup> : part));
export const Inline = ({ text }) => text.split(/`([^`]+)`/g).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <Fragment key={i}>{powers(part)}</Fragment>));

/** Lesson text: paragraphs, "- " lists, ``` blocks and `code`. Everything else is shown as written. */
export function Prose({ text }) {
  const blocks = [];
  let pre = null;
  for (const line of text.split('\n')) {
    const last = blocks[blocks.length - 1];
    if (line.startsWith('```')) {
      if (pre) pre = null;
      else blocks.push((pre = { type: 'pre', lines: [] }));
    } else if (pre) pre.lines.push(line);
    else if (line.startsWith('- ')) {
      if (last?.type === 'list') last.lines.push(line.slice(2));
      else blocks.push({ type: 'list', lines: [line.slice(2)] });
    } else if (line.trim()) blocks.push({ type: 'p', lines: [line] });
  }
  return blocks.map((b, i) => {
    if (b.type === 'pre') return <pre key={i} tabIndex={0}>{b.lines.join('\n')}</pre>;
    if (b.type === 'list') return <ul key={i}>{b.lines.map((l, j) => <li key={j}><Inline text={l} /></li>)}</ul>;
    return <p key={i}><Inline text={b.lines[0]} /></p>;
  });
}

/** Full Markdown with tables and links, for the system design pages. */
export const Rich = ({ children }) => (
  <Markdown
    remarkPlugins={[remarkGfm]}
    components={{
      a: ({ href, children: label }) => <a href={href} target="_blank" rel="noreferrer">{label}</a>,
      table: ({ children: rows }) => <div className="table" tabIndex={0}><table>{rows}</table></div>,
    }}
  >
    {children}
  </Markdown>
);

const words = (list) => new RegExp(`((?:^|(?<=\\s))//.*|"(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)+'|\\b(?:${list.trim().split(/\s+/).join('|')})\\b)`, 'gm');
const SHARED = 'static class struct void int long boolean bool char double new return if else for while continue break switch case default null true false this const public private readonly sizeof typedef';
const TOKENS = {
  pseudo: words('function return if else for each from to down while repeat times continue break and or not in is new of none true false infinity class has when created with swap sort by copy into starting at remove set all'),
  java: words(`${SHARED} final record import var`),
  csharp: words(`${SHARED} using string foreach in out ref params get set var`),
  c: words(`${SHARED} NULL unsigned`),
  cpp: words(`${SHARED} auto nullptr vector string unordered_map unordered_set using`),
  python: /(#.*|"(?:[^"\\\n]|\\.)*"|\b(?:def|class|return|if|elif|else|for|while|continue|break|and|or|not|in|is|None|True|False|import|from|nonlocal|lambda|del|self)\b)/gm,
};
const kindOf = (token) => (/^(\/\/|#)/.test(token) ? 'comment' : /^["']/.test(token) ? 'text' : 'keyword');

/** Code with colours and a copy button. Without a language, it is the pseudocode of the lessons. */
export function Code({ code, language = 'pseudo' }) {
  const [label, setLabel] = useState('Copy');
  useEffect(() => { setLabel('Copy'); }, [code]);
  const copy = () => navigator.clipboard.writeText(code).then(() => setLabel('Copied'), () => setLabel('Select the code to copy it'));
  return (
    <div className="code">
      <button className="link" onClick={copy}>{label}</button>
      <pre tabIndex={0}>
        {code.trimEnd().split(TOKENS[language]).map((t, i) => (i % 2 ? <span key={i} className={kindOf(t)}>{t}</span> : t))}
      </pre>
    </div>
  );
}

export const Box = ({ title, children }) => <div className="box"><h4>{title}</h4>{children}</div>;
export const Fold = ({ title, children }) => <details><summary>{title}</summary><div className="box">{children}</div></details>;
