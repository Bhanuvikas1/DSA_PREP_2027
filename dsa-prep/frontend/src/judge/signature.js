// The types a question can use, and how values travel to a program and back. No React in here.
//
// A signature is written once, as in Java: "int[] critical(int[] hours, int[][] needs)".
// Besides Java's types it knows ListNode and TreeNode, and a few more, see PARTS.
//
// A program reads its tests from its input, one value per line:
//   a number, a boolean as 1 or 0, or a text   ->  one line
//   an array or a list                         ->  its length, then each item
//   a tree                                     ->  its nodes level by level, as text, with "null" for a missing child
// It prints an answer the way JSON does, without spaces: [1,2,3], "abc", true.

const paramsOf = (text) => (text ? text.split(', ').map((p) => {
  const [type, name] = p.split(' ');
  return { type, name };
}) : []);

function functionOf(text) {
  const [, returns, name, params] = /^(\S+) (\w+)\((.*)\)$/.exec(text);
  return { name, returns, params: paramsOf(params) };
}

/**
 * { name, returns, params: [{ type, name }], inputs }. `inputs` are the values of one test.
 * For a class such as "class Trie() { void insert(String word); boolean search(String word) }" it is
 * { name, params, methods, inputs }. A test then ends with a list of calls such as ["insert", "tree"].
 * `style` tells how the user writes it: "function", "method" of a class Solution as on LeetCode, or "class".
 */
export function parseSignature(text, style = 'function') {
  const design = /^class (\w+)\((.*?)\) \{ (.*) \}$/.exec(text);
  if (!design) {
    const signature = functionOf(text);
    return { ...signature, style, inputs: signature.params };
  }
  const params = paramsOf(design[2]);
  const methods = design[3].split('; ').map(functionOf);
  return { name: design[1], params, methods, style: 'class', inputs: [...params, { type: 'Calls', name: 'calls', methods }] };
}

/**
 * Types besides Java's: CycleList is a ListNode whose last number is the place that the last node links back to, or -1.
 * NodeOf is the node of the tree in the first parameter that has the given value.
 */
const PARTS = { ListNode: 'int', CycleList: 'int', TreeNode: 'String' };
export const isArray = (type) => type.endsWith('[]') || type.startsWith('List<');
export const itemOf = (type) => PARTS[type] ?? (type.endsWith('[]') ? type.slice(0, -2) : type.slice(5, -1).replace(/^Integer$/, 'int'));
/** The type that the user sees. */
export const shownType = (type) => type.replace('CycleList', 'ListNode').replace('NodeOf', 'TreeNode');
/** What a test shows as its answer: a function without a return value changes its first parameter. */
export const answerType = ({ returns, params }) => (returns === 'void' ? params[0].type : returns);

function lines({ type, methods }, value, out) {
  if (methods) {
    out.push(value.length);
    for (const [name, ...args] of value) {
      const at = methods.findIndex((m) => m.name === name);
      out.push(at);
      methods[at].params.forEach((p, i) => lines(p, args[i], out));
    }
  } else if (isArray(type) || PARTS[type]) {
    const item = { type: itemOf(type) };
    out.push(value.length);
    for (const v of value) lines(item, v, out);
  } else if (type === 'boolean') out.push(value ? 1 : 0);
  else out.push(String(value));
}

/** All tests as one input text. Each test is a list of arguments. */
export function encode(signature, tests) {
  const out = [tests.length];
  for (const args of tests) signature.inputs.forEach((p, i) => lines(p, args[i], out));
  return `${out.join('\n')}\n`;
}

