// The form for a problem that a user writes, and its tests. No React in here.
//
// The form keeps everything as the user typed it. The server stores the same as a draft: see CommunityProblem.java.
import { readValue } from './run.js';
import { isArray, parseSignature } from './signature.js';

/** The types that a problem can use, with an example of each. The server allows the same ones. */
export const TYPES = {
  int: ['whole number', '5'],
  long: ['large whole number', '5000000000'],
  double: ['decimal number', '2.5'],
  boolean: ['true or false', 'true'],
  String: ['text', '"hello"'],
  'int[]': ['list of numbers', '[1, 2, 3]'],
  'String[]': ['list of texts', '["a", "b"]'],
  'int[][]': ['grid of numbers', '[[1, 2], [3, 4]]'],
  'char[][]': ['grid of letters', '[["a", "b"], ["c", "d"]]'],
  ListNode: ['linked list', '[1, 2, 3]'],
  TreeNode: ['tree', '[1, 2, 3, null, 4]'],
};
export const MIN_TESTS = 3;
export const MAX_TESTS = 30;
export const MAX_PARAMS = 5;

/** Names that mean something else in one of the five languages, or in the hidden part of a program. */
const TAKEN = new Set(`abstract and as assert async auto await base bool boolean break byte case catch char checked class const continue decimal def
default del delegate delete do double elif else enum event except explicit export extends extern false final finally fixed float for foreach
friend from global goto if implements implicit import in inline instanceof int interface internal is lambda lock long main mutable namespace native
new nonlocal not null object operator or out override package params pass private protected public raise readonly ref register return sbyte
sealed self short signed sizeof solution stackalloc static std strictfp string struct super switch synchronized template this throw throws transient true
try typedef typename typeof uint ulong unchecked union unsafe unsigned ushort using var virtual void volatile while with yield returnSize`.split(/\s+/));
/** Functions that every C program already has, so ours can't have the same name. Only names that somebody might choose. */
const C_FUNCTIONS = new Set(`abort abs acos answer asin atan calloc cbrt ceil copy cos div exp fabs floor fma fmax fmin fmod free gamma getline
hypot index labs line linux log log10 log2 lround malloc memcmp memcpy pow printf put putc puts qsort rand random read realloc remainder remove rename
rewind rindex round scanf select short signal sin sqrt strcmp strlen strstr swab system tan tests time trunc union unix write y0 y1 j0 j1 yn jn`.split(/\s+/));
const isName = (name) => /^[a-z][A-Za-z0-9]{0,29}$/.test(name);

export const emptyForm = (contributor = '') => ({
  title: '', difficulty: 'Easy', pattern: 'hash', contributor, statement: '', limits: '',
  name: '', returns: 'int', params: [{ type: 'int[]', name: 'nums' }], isAnyOrder: false,
  tests: Array.from({ length: MIN_TESTS }, () => ({ input: [''], answer: '' })),
  approach: '', solutionLanguage: 'python', codes: {},
});

const signatureText = ({ name, returns, params }) => `${returns} ${name}(${params.map((p) => `${p.type} ${p.name}`).join(', ')})`;

/** What is wrong with the function, or null. */
export function problemOfFunction({ name, params }) {
  if (!name) return 'Give the function a name, such as countPairs.';
  const names = [name, ...params.map((p) => p.name)];
  if (names.includes('')) return 'Give every input a name.';
  const bad = names.find((n) => !isName(n));
  if (bad) return `"${bad}" can't be a name. Use letters and digits, and start with a small letter, such as maxSum.`;
  const taken = names.find((n) => TAKEN.has(n)) ?? (C_FUNCTIONS.has(name) ? name : undefined);
  if (taken) return `"${taken}" has a special meaning in a programming language. Choose another name.`;
  if (new Set(names).size < names.length) return 'Every name can be used only once.';
  // In C, an input called nums also brings numsSize and numsColSize.
  const size = names.find((n) => names.some((other) => n === `${other}Size` || n === `${other}ColSize`));
  if (size) return `Choose another name for "${size}". C already uses it for the size of a list.`;
  return null;
}

/** The signature of a form as in judge/signature.js, or null while something is wrong with it. */
export const signatureOf = (form) => (problemOfFunction(form) ? null : parseSignature(signatureText(form), 'method'));

const ruleFor = (returns, isAnyOrder) => (returns === 'double' ? 'near' : isAnyOrder && isArray(returns) ? 'order' : undefined);

/** Reads the typed answer of a test. Returns { expected } as the programs print it, or { problem }. */
function readAnswer(returns, text) {
  const { value, problem } = readValue({ type: returns, name: 'the right answer' }, text);
  if (problem) return { problem };
  const answer = returns === 'TreeNode' ? value.map((v) => (v === 'null' ? null : Number(v))) : value;
  if (returns === 'TreeNode') while (answer.at(-1) === null) answer.pop();
  if (/\\/.test(JSON.stringify(answer))) return { problem: 'The right answer can\u2019t have a quote or a backslash inside a text.' };
  return { expected: JSON.stringify(answer) };
}

/** Reads a typed test. Returns { args, expected } or { problem }. */
export function readTest(signature, { input, answer }) {
  const args = [];
  for (const [i, param] of signature.params.entries()) {
    const { value, problem } = readValue(param, input[i] ?? '');
    if (problem) return { problem };
    args.push(value);
  }
  const { expected, problem } = readAnswer(signature.returns, answer);
  return problem ? { problem } : { args, expected };
}

/** Tests that the server stored, ready for the editor. */
export function communityTests({ signature: text, isAnyOrder, tests }) {
  const signature = parseSignature(text, 'method');
  const read = tests.map((test) => readTest(signature, test)).filter((test) => !test.problem);
  return { signature, compare: ruleFor(signature.returns, isAnyOrder), tests: read, allTests: () => read };
}

/** Everything that is still missing or wrong in a form, in the order of the page. */
export function problemsOf(form) {
  const found = [];
  if (!form.title.trim()) found.push('Give the problem a title.');
  if (form.statement.trim().length < 40) found.push('Explain the task in a few sentences.');
  const functionProblem = problemOfFunction(form);
  if (functionProblem) found.push(functionProblem);
  else {
    const signature = signatureOf(form);
    form.tests.forEach((test, i) => {
      const { problem } = readTest(signature, test);
      if (problem) found.push(`Test ${i + 1}: ${problem}`);
    });
  }
  if (form.approach.trim().length < 40) found.push('Explain your solution in a few sentences.');
  if (!form.codes[form.solutionLanguage]?.trim()) found.push('Write a solution that passes your tests.');
  return found;
}

/** The form as the server stores it. */
export const draftOf = ({ title, difficulty, pattern, contributor, statement, limits, returns, isAnyOrder, tests, approach, solutionLanguage, codes, ...form }) => ({
  title, difficulty, pattern, contributor, statement, limits, signature: signatureText({ ...form, returns }), isAnyOrder: isAnyOrder && isArray(returns),
  tests: tests.map(({ input, answer }) => ({ input: input.map((line) => line.trim()), answer: answer.trim() })),
  approach, solutionLanguage, solutionCode: codes[solutionLanguage] ?? '',
});

/** A stored problem as a form. */
export function formOf({ signature, solutionCode, ...draft }) {
  const { name, returns, params } = parseSignature(signature, 'method');
  const { title, difficulty, pattern, contributor, statement, limits, isAnyOrder, tests, approach, solutionLanguage } = draft;
  return {
    title, difficulty, pattern, contributor, statement, limits, name, returns, params, isAnyOrder, tests, approach, solutionLanguage,
    codes: { [solutionLanguage]: solutionCode },
  };
}

/** Changes the inputs of the function, and keeps what was typed in the tests. `keep` lists the old places of the inputs, and -1 for a new one. */
export const withParams = (form, params, keep = params.map((_, i) => i)) => ({
  ...form, params, tests: form.tests.map((test) => ({ ...test, input: keep.map((i) => test.input[i] ?? '') })),
});
