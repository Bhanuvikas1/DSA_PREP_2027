// Runs code through the Java server, and checks the answers.
import { digest } from './digest.js';
import { LANGUAGES, filesOf } from './languages.js';
import { encode, isArray, itemOf } from './signature.js';

const MESSAGES = {
  409: 'Another program is still running. Wait a moment and try again.',
  422: 'This language is not installed.',
  429: 'You have run many programs in a short time. Wait a few minutes and try again.',
  503: 'Many people are running code right now. Try again in a minute.',
  504: 'Your program used too much time or memory, so it was stopped.',
};

async function send(language, signature, code, input) {
  let response;
  try {
    response = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language, files: filesOf(language, signature, code), input, seconds: LANGUAGES[language].seconds, tested: Boolean(signature) }),
    });
  } catch {
    throw new Error('The site did not answer. Check that it is running and that you are connected.');
  }
  if (!response.ok) throw new Error(MESSAGES[response.status] ?? 'The code could not be run. Check that it is not too long.');
  return response.json();
}

/** Lines of an error message that only concern the hidden part of a program. */
const HIDDEN = {
  java: /^\s+at (Main[.$]|java\.|jdk\.)/,
  python: /^Exception in thread |^\s+(self\.run\(\)|self\._target|~+\^*~*$)/,
  csharp: /^\s+at (Program|System)\./,
  c: /^In file included from /,
  cpp: /^In file included from /,
};

/** C and C++ read the user's file inside the hidden one, so a missing bracket at its end causes errors in the hidden one. */
function withoutMain(errors) {
  if (!/^main\.c(pp)?:/m.test(errors)) return errors;
  const own = errors.split(/^(?=\S+:)/m).filter((part) => !/^main\.c(pp)?:/.test(part)).join('');
  return own.includes('error') ? own : 'A bracket or a semicolon seems to be missing at the end of your code, or the name or the types of the function were changed.';
}

function readable(language, errors) {
  const text = language === 'python'
    ? errors.replace(/ {2}File "[^"]*(?:main|threading|runpy|<frozen[^"]*)(?:\.py)?>?", line .*\n(?: {4}.*\n)*/g, '')
    : language === 'c' || language === 'cpp' ? withoutMain(errors) : errors;
  return text.split('\n').filter((line) => !HIDDEN[language].test(line)).join('\n').trim();
}

/**
 * Runs all tests, each { args, expected }. A test without `expected` only shows its answer.
 * Returns { status, results, errors, printed }. Each result has a verdict: passed, wrong, answer, stopped or skipped.
 */
export async function runTests(language, signature, code, tests) {
  const report = await send(language, signature, code, encode(signature, tests.map((t) => t.args)));
  const results = tests.map((test, i) => {
    const result = report.results[i];
    if (!result) return { ...test, verdict: i === report.results.length && report.status !== 'build' ? 'stopped' : 'skipped' };
    const { expected } = test;
    const right = expected?.startsWith('#') ? digest(result.value) === expected : result.value === expected;
    return { ...test, ...result, verdict: expected === undefined ? 'answer' : right ? 'passed' : 'wrong' };
  });
  return { ...report, results, errors: readable(language, report.errors) };
}

export async function runProgram(language, code) {
  const report = await send(language, null, code, '');
  return { ...report, errors: readable(language, report.errors) };
}

const LIMITS = { int: 2 ** 31, long: Number.MAX_SAFE_INTEGER };

function fits(type, value) {
  if (type === 'TreeNode') return Array.isArray(value) && value.every((v) => v === null || fits('int', v)) && value[0] !== null;
  if (type === 'ListNode' || isArray(type)) return Array.isArray(value) && value.every((v) => fits(itemOf(type), v));
  if (type === 'boolean') return typeof value === 'boolean';
  if (type === 'String') return typeof value === 'string' && !/[\r\n]/.test(value);
  return Number.isInteger(value) && Math.abs(value) < LIMITS[type];
}

/** Reads the user's own test, one value per line. Returns { args } or { problem }. */
export function readArguments(signature, text) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const { params } = signature;
  if (lines.length !== params.length) return { problem: `Write ${params.length} ${params.length === 1 ? 'line' : 'lines'}, one for each value: ${params.map((p) => p.name).join(', ')}.` };
  const args = [];
  for (const [i, { type, name }] of params.entries()) {
    let value;
    try {
      value = JSON.parse(lines[i].replace(/^\w+\s*=\s*/, ''));
    } catch {
      return { problem: `The line for ${name} can't be read. Use the same form as in the example.` };
    }
    if (!fits(type, value)) return { problem: `The line for ${name} does not fit its type. Use the same form as in the example.` };
    args.push(type === 'TreeNode' ? value.map(String) : value);
  }
  return { args };
}

const LONGEST = 400;
export const cut = (text) => (text.length > LONGEST ? `${text.slice(0, LONGEST)} …` : text);
/** One argument as text. A tree is stored as texts, but shown as numbers. */
export const showArgument = (type, value) => cut(type === 'TreeNode' ? `[${value.join(', ')}]` : JSON.stringify(value).replace(/,/g, ', '));
export const showArguments = (signature, args) => signature.params.map((p, i) => `${p.name} = ${showArgument(p.type, args[i])}`).join('\n');
export const showValue = (value) => cut(value.replace(/,/g, ', '));
