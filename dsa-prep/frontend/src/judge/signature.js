// The types a question can use, and how values travel to a program and back. No React in here.
//
// A signature is written once, as in Java: "int[] critical(int[] hours, int[][] needs)".
// Besides Java's types it knows ListNode and TreeNode.
//
// A program reads its tests from its input, one value per line:
//   a number, a boolean as 1 or 0, or a text   ->  one line
//   an array or a list                         ->  its length, then each item
//   a tree                                     ->  its nodes level by level, as text, with "null" for a missing child
// It prints an answer the way JSON does, without spaces: [1,2,3], "abc", true.

/** { name, returns, params: [{ type, name }] } */
export function parseSignature(text) {
  const [, returns, name, params] = /^(\S+) (\w+)\((.*)\)$/.exec(text);
  return {
    name, returns,
    params: params.split(', ').map((p) => {
      const [type, param] = p.split(' ');
      return { type, name: param };
    }),
  };
}

export const itemOf = (type) => (type === 'ListNode' ? 'int' : type === 'TreeNode' ? 'String' : type.slice(0, -2));
export const isArray = (type) => type.endsWith('[]');

function lines(type, value, out) {
  if (isArray(type) || type === 'ListNode' || type === 'TreeNode') {
    const item = itemOf(type);
    out.push(value.length);
    for (const v of value) lines(item, v, out);
  } else if (type === 'boolean') out.push(value ? 1 : 0);
  else out.push(String(value));
}

/** All tests as one input text. Each test is a list of arguments. */
export function encode(signature, tests) {
  const out = [tests.length];
  for (const args of tests) signature.params.forEach((p, i) => lines(p.type, args[i], out));
  return `${out.join('\n')}\n`;
}

