// What the editor needs for each language: the first code on screen, and the hidden part that reads the tests,
// calls the user's function and prints the answers. The types are explained in signature.js.
import { answerType, isArray, itemOf, shownType } from './signature.js';

/** Safe names: `len` is a parameter in Java but a built-in function in Python. */
const PYTHON_WORDS = new Set(['len', 'list', 'min', 'max', 'sum', 'map', 'open', 'set', 'str', 'int', 'id', 'type', 'range', 'next', 'in', 'from', 'pass', 'is', 'lambda', 'all', 'any', 'input']);
const CSHARP_WORDS = new Set(['in', 'out', 'ref', 'base', 'lock', 'event', 'params', 'object', 'string', 'is', 'as']);
const safe = (words, name) => (words.has(name) ? `${name}_` : name);
const pascal = (name) => name[0].toUpperCase() + name.slice(1);
const snake = (name) => name.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

// Java

const JAVA_EMPTY = { int: '0', long: '0', double: '0', boolean: 'false', String: '""' };
const isNode = (type) => type === 'ListNode' || type === 'TreeNode';
const javaParams = (params) => params.map((p) => `${shownType(p.type)} ${p.name}`).join(', ');
const javaBody = (returns) => (returns === 'void' ? '' : `\n        return ${JAVA_EMPTY[returns] ?? 'null'};`);
const JAVA_NODES = {
  'ListNode.java': `class ListNode {
    int val;
    ListNode next;
    ListNode() {}
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}
`,
  'TreeNode.java': `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode() {}
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
}
`,
};

function javaRead(type, root) {
  if (type === 'int') return 'Integer.parseInt(line())';
  if (type === 'long') return 'Long.parseLong(line())';
  if (type === 'boolean') return 'line().equals("1")';
  if (type === 'char') return 'line().charAt(0)';
  if (type === 'double') return 'Double.parseDouble(line())';
  if (type === 'String') return 'line()';
  if (type === 'ListNode') return 'list()';
  if (type === 'CycleList') return 'cycle()';
  if (type === 'TreeNode') return 'tree()';
  if (type === 'NodeOf') return `find(${root}, Integer.parseInt(line()))`;
  return `read${type.replace(/\[\]/g, 'Array').replace(/[<>]/g, '')}()`;
}

function javaReaders(type) {
  if (!isArray(type)) return '';
  const item = itemOf(type);
  if (type.startsWith('List<')) {
    return `${javaReaders(item)}    static ${type} ${javaRead(type)} throws IOException {
        ${type} a = new ArrayList<>();
        for (int n = Integer.parseInt(line()); n > 0; n--) a.add(${javaRead(item)});
        return a;
    }
`;
  }
  const base = type.replace(/\[\]/g, '');
  const depth = (type.length - base.length) / 2;
  return `${javaReaders(item)}    static ${type} ${javaRead(type)} throws IOException {
        ${type} a = new ${base}[Integer.parseInt(line())]${'[]'.repeat(depth - 1)};
        for (int i = 0; i < a.length; i++) a[i] = ${javaRead(item)};
        return a;
    }
`;
}

const javaVariables = (params, indent) => params.map((p) => `${indent}${shownType(p.type)} ${p.name}_ = ${javaRead(p.type, `${params[0].name}_`)};\n`).join('');
const names_ = (params) => params.map((p) => `${p.name}_`).join(', ');

/** The hidden lines that run one test. */
function javaTest({ name, returns, params, methods }) {
  const variables = javaVariables(params, ' '.repeat(12));
  if (methods) {
    return `${variables}            ${name} object = new ${name}(${names_(params)});
            List<Object> answer = new ArrayList<>();
            for (int calls = Integer.parseInt(line()); calls > 0; calls--) {
                switch (Integer.parseInt(line())) {
${methods.map((m, i) => {
    const call = `object.${m.name}(${names_(m.params)});`;
    return `                    case ${i}: {\n${javaVariables(m.params, ' '.repeat(24))}                        ${m.returns === 'void' ? `${call} answer.add(null);` : `answer.add(${call.slice(0, -1)});`}\n                        break;\n                    }\n`;
  }).join('')}                }
            }`;
  }
  const call = `solution.${name}(${names_(params)});`;
  return `${variables}            ${returns === 'void' ? `${call}\n            Object answer = ${params[0].name}_;` : `Object answer = ${call}`}`;
}

const java = {
  name: 'Java', file: 'Solution.java', seconds: 4,
  starter: ({ name, returns, params, methods, style }) => (methods ? `import java.util.*;

class ${name} {

    public ${name}(${javaParams(params)}) {

    }
${methods.map((m) => `
    public ${m.returns} ${m.name}(${javaParams(m.params)}) {
${javaBody(m.returns)}
    }
`).join('')}}
` : `import java.util.*;

class Solution {
    ${style === 'method' ? 'public' : 'static'} ${returns} ${name}(${javaParams(params)}) {
${javaBody(returns)}
    }
}
`),
  scratch: `import java.util.*;

class Solution {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
`,
  files: (signature) => ({
    ...JAVA_NODES,
    'Main.java': `import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
    static String line() throws IOException { return in.readLine(); }
    static ListNode list() throws IOException {
        ListNode head = null, tail = null;
        for (int n = Integer.parseInt(line()); n > 0; n--) {
            ListNode node = new ListNode(Integer.parseInt(line()));
            if (head == null) head = node; else tail.next = node;
            tail = node;
        }
        return head;
    }
    static TreeNode node() throws IOException {
        String s = line();
        return s.equals("null") ? null : new TreeNode(Integer.parseInt(s));
    }
    static TreeNode tree() throws IOException {
        int n = Integer.parseInt(line());
        if (n == 0) return null;
        TreeNode root = node();
        ArrayDeque<TreeNode> open = new ArrayDeque<>();
        open.add(root);
        for (int i = 1; i < n;) {
            TreeNode t = open.poll();
            t.left = node(); i++;
            if (t.left != null) open.add(t.left);
            if (i < n) {
                t.right = node(); i++;
                if (t.right != null) open.add(t.right);
            }
        }
        return root;
    }
    static ListNode cycle() throws IOException {
        int n = Integer.parseInt(line()) - 1;
        ListNode[] nodes = new ListNode[n];
        for (int i = 0; i < n; i++) {
            nodes[i] = new ListNode(Integer.parseInt(line()));
            if (i > 0) nodes[i - 1].next = nodes[i];
        }
        int back = Integer.parseInt(line());
        if (back >= 0) nodes[n - 1].next = nodes[back];
        return n == 0 ? null : nodes[0];
    }
    static TreeNode find(TreeNode root, int value) {
        if (root == null || root.val == value) return root;
        TreeNode found = find(root.left, value);
        return found != null ? found : find(root.right, value);
    }
${[...new Set([signature, ...(signature.methods ?? [])].flatMap((s) => s.params).map((p) => javaReaders(p.type)).join('').split(/(?<=\n {4}}\n)/))].join('')}
    static void show(Object o, StringBuilder out) {
        if (o == null) out.append("null");
        else if (o instanceof String || o instanceof Character) out.append('"').append(o).append('"');
        else if (o instanceof Double d) out.append(String.format(Locale.ROOT, "%.5f", d));
        else if (o instanceof ListNode node) {
            out.append('[');
            int count = 0;
            for (ListNode n = node; n != null; n = n.next) {
                if (++count > 1000000) throw new IllegalStateException("The returned list never ends");
                if (n != node) out.append(',');
                out.append(n.val);
            }
            out.append(']');
        } else if (o instanceof TreeNode root) {
            StringBuilder nodes = new StringBuilder();
            int end = 0;
            ArrayDeque<Optional<TreeNode>> open = new ArrayDeque<>();
            open.add(Optional.of(root));
            for (int count = 0; !open.isEmpty(); count++) {
                if (count > 2000000) throw new IllegalStateException("The returned tree never ends");
                TreeNode t = open.poll().orElse(null);
                nodes.append(count > 0 ? "," : "").append(t == null ? "null" : t.val);
                if (t == null) continue;
                end = nodes.length();
                open.add(Optional.ofNullable(t.left));
                open.add(Optional.ofNullable(t.right));
            }
            out.append('[').append(nodes, 0, end).append(']');
        } else if (o instanceof Collection<?> c) show(c.toArray(), out);
        else if (o.getClass().isArray()) {
            out.append('[');
            for (int i = 0, n = java.lang.reflect.Array.getLength(o); i < n; i++) {
                if (i > 0) out.append(',');
                show(java.lang.reflect.Array.get(o, i), out);
            }
            out.append(']');
        } else out.append(o);
    }

    static void runAll() throws IOException {
${signature.methods ? '' : '        Solution solution = new Solution();\n'}        int tests = Integer.parseInt(line());
        System.out.println("\\n@@ready");
        while (tests-- > 0) {
${javaTest(signature)}
            StringBuilder out = new StringBuilder("\\n@@result ");
            ${/* null is an empty list, but for any other type it is a wrong answer */!signature.methods && isNode(answerType(signature)) ? 'if (answer == null) out.append("[]"); else ' : ''}show(answer, out);
            System.out.println(out);
            System.out.flush();
        }
    }

    public static void main(String[] args) throws Exception {
        Thread main = new Thread(null, () -> {
            try {
                runAll();
            } catch (Throwable t) {
                t.printStackTrace();
                System.exit(1);
            }
        }, "main", 256L << 20);
        main.start();
        main.join();
    }
}
`,
  }),
};

// Python

const PYTHON_TYPE = { int: 'int', long: 'int', double: 'float', char: 'str', void: 'None', boolean: 'bool', String: 'str', ListNode: 'Optional[ListNode]', TreeNode: 'Optional[TreeNode]' };
const pythonType = (type) => (isArray(type) ? `List[${pythonType(itemOf(type))}]` : PYTHON_TYPE[shownType(type)]);
const PYTHON_EMPTY = { int: '0', long: '0', double: '0.0', boolean: 'False', String: '""', ListNode: 'None', TreeNode: 'None' };

function pythonRead(type, root) {
  if (type === 'int' || type === 'long') return 'int(line())';
  if (type === 'boolean') return 'line() == "1"';
  if (type === 'double') return 'float(line())';
  if (type === 'String' || type === 'char') return 'line()';
  if (type === 'ListNode') return 'read_list()';
  if (type === 'CycleList') return 'read_cycle()';
  if (type === 'TreeNode') return 'read_tree()';
  if (type === 'NodeOf') return `find(${root}, int(line()))`;
  return `[${pythonRead(itemOf(type))} for _ in range(int(line()))]`;
}

/** The parameters of a function or, after self, of a method. On LeetCode they keep their names. */
const pythonParams = (params, isMethod) => [...(isMethod ? ['self'] : []), ...params.map((p) => `${isMethod ? p.name : safe(PYTHON_WORDS, p.name)}: ${pythonType(p.type)}`)].join(', ');
const pythonBody = (returns) => (returns === 'void' ? 'pass' : `return ${PYTHON_EMPTY[returns] ?? '[]'}`);
const pythonMethod = ({ name, returns, params }) => `    def ${name}(${pythonParams(params, true)}) -> ${pythonType(returns)}:

        ${pythonBody(returns)}
`;

const pythonVariables = (params, indent) => params.map((p) => `${indent}${p.name}_ = ${pythonRead(p.type, `${params[0].name}_`)}\n`).join('');
/** Turns 2 into 2.0 where the answer is a number with decimals. */
const pythonValue = (returns, value) => (returns === 'double' ? `float(${value})` : value);

/** The hidden lines that run one test. */
function pythonTest({ name, returns, params, methods, style }) {
  const variables = pythonVariables(params, ' '.repeat(8));
  if (methods) {
    return `${variables}        obj = solution.${name}(${names_(params)})
        answer = []
        for _ in range(int(line())):
            method = int(line())
${methods.map((m, i) => {
    const call = `obj.${m.name}(${names_(m.params)})`;
    return `            if method == ${i}:\n${pythonVariables(m.params, ' '.repeat(16))}                ${m.returns === 'void' ? `${call}\n                answer.append(None)` : `answer.append(${pythonValue(m.returns, call)})`}\n`;
  }).join('')}`;
  }
  const call = `solution.${style === 'method' ? `Solution().${name}` : snake(name)}(${names_(params)})`;
  return `${variables}        ${returns === 'void' ? `${call}\n        answer = ${params[0].name}_` : `answer = ${pythonValue(returns, call)}`}
`;
}

const python = {
  name: 'Python', file: 'solution.py', seconds: 12,
  starter: (signature) => {
    const { name, returns, params, methods, style } = signature;
    if (methods) return `from prelude import *


class ${name}:

    def __init__(${pythonParams(params, true)}):

        pass

${methods.map(pythonMethod).join('\n')}`;
    if (style === 'method') return `from prelude import *


class Solution:
${pythonMethod(signature)}`;
    return `from prelude import *


def ${snake(name)}(${pythonParams(params)}) -> ${pythonType(returns)}:

    ${pythonBody(returns)}
`;
  },
  scratch: 'print("Hello")\n',
  files: (signature) => ({
    'prelude.py': `import bisect
import collections
import functools
import heapq
import itertools
import math
from bisect import bisect_left, bisect_right, insort
from collections import Counter, OrderedDict, defaultdict, deque
from functools import cache, cmp_to_key, lru_cache
from heapq import heapify, heappop, heappush, heapreplace
from typing import Dict, List, Optional, Set, Tuple


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
`,
    'main.py': `import sys
import threading

from prelude import ListNode, TreeNode

lines = iter(sys.stdin.read().split("\\n"))


def line():
    return next(lines)


def read_list():
    head = tail = None
    for _ in range(int(line())):
        node = ListNode(int(line()))
        if head is None:
            head = node
        else:
            tail.next = node
        tail = node
    return head


def read_tree():
    values = [line() for _ in range(int(line()))]
    if not values:
        return None
    nodes = [None if v == "null" else TreeNode(int(v)) for v in values]
    parents = [n for n in nodes if n]
    for i in range(1, len(nodes)):
        parent = parents[(i - 1) // 2]
        if i % 2:
            parent.left = nodes[i]
        else:
            parent.right = nodes[i]
    return nodes[0]


def read_cycle():
    values = [int(line()) for _ in range(int(line()))]
    back = values.pop()
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if back >= 0:
        nodes[-1].next = nodes[back]
    return nodes[0] if nodes else None


def find(root, value):
    waiting = [root]
    while waiting:
        node = waiting.pop()
        if node and node.val == value:
            return node
        if node:
            waiting += [node.left, node.right]


def show(value):
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, str):
        return '"' + value + '"'
    if isinstance(value, ListNode):
        values = []
        while value:
            values.append(value.val)
            value = value.next
            if len(values) > 1000000:
                raise RuntimeError("The returned list never ends")
        return show(values)
    if isinstance(value, TreeNode):
        nodes = [value]
        for node in nodes:
            if node:
                nodes += [node.left, node.right]
            if len(nodes) > 2000000:
                raise RuntimeError("The returned tree never ends")
        while nodes[-1] is None:
            nodes.pop()
        return "[" + ",".join(str(n.val) if n else "null" for n in nodes) + "]"
    if isinstance(value, float):
        return "%.5f" % value
    if isinstance(value, (list, tuple)):
        return "[" + ",".join(show(v) for v in value) + "]"
    if value is None:
        return "null"
    return str(value)


failed = False


def run_all():
    global failed
    failed = True
    import solution
    tests = int(line())
    print("\\n@@ready", flush=True)
    for _ in range(tests):
${pythonTest(signature)}        print("\\n@@result " + ${!signature.methods && isNode(answerType(signature)) ? '("[]" if answer is None else show(answer))' : 'show(answer)'}, flush=True)
    failed = False


sys.setrecursionlimit(300000)
threading.stack_size(256 * 1024 * 1024)
thread = threading.Thread(target=run_all)
thread.start()
thread.join()
sys.exit(1 if failed else 0)
`,
  }),
};
// C#. The hidden part uses only C# 5, because that is what the compiler in Windows understands.

const csharpType = (type) => shownType(type).replace('boolean', 'bool').replace('String', 'string').replace('Integer', 'int').replace(/List</g, 'IList<');
const CSHARP_EMPTY = { int: '0', long: '0', double: '0', boolean: 'false', String: '""' };

function csharpRead(type, root) {
  if (type === 'int') return 'int.Parse(Line())';
  if (type === 'long') return 'long.Parse(Line())';
  if (type === 'boolean') return 'Line() == "1"';
  if (type === 'char') return 'Line()[0]';
  if (type === 'double') return 'double.Parse(Line(), CultureInfo.InvariantCulture)';
  if (type === 'String') return 'Line()';
  if (type === 'ListNode') return 'ReadList()';
  if (type === 'CycleList') return 'ReadCycle()';
  if (type === 'TreeNode') return 'ReadTree()';
  if (type === 'NodeOf') return `Find(${root}, int.Parse(Line()))`;
  if (type.startsWith('List<')) return `ReadMany<${csharpType(itemOf(type))}>(() => ${csharpRead(itemOf(type))})`;
  return `ReadArray(() => ${csharpRead(itemOf(type))})`;
}

const csharpParams = (params) => params.map((p) => `${csharpType(p.type)} ${safe(CSHARP_WORDS, p.name)}`).join(', ');
const csharpBody = (returns) => (returns === 'void' ? '' : `\n        return ${CSHARP_EMPTY[returns] ?? 'null'};`);
const csharpVariables = (params, indent) => params.map((p) => `${indent}${csharpType(p.type)} ${p.name}_ = ${csharpRead(p.type, `${params[0].name}_`)};\n`).join('');

/** The hidden lines that run one test. */
function csharpTest({ name, returns, params, methods, style }) {
  const variables = csharpVariables(params, ' '.repeat(16));
  if (methods) {
    return `${variables}                var solution = new ${name}(${names_(params)});
                var answer = new System.Collections.Generic.List<object>();
                for (int calls = int.Parse(Line()); calls > 0; calls--)
                {
                    switch (int.Parse(Line()))
                    {
${methods.map((m, i) => {
    const call = `solution.${pascal(m.name)}(${names_(m.params)})`;
    return `                        case ${i}:\n                        {\n${csharpVariables(m.params, ' '.repeat(28))}                            ${m.returns === 'void' ? `${call}; answer.Add(null);` : `answer.Add(${call});`}\n                            break;\n                        }\n`;
  }).join('')}                    }
                }`;
  }
  const call = `${style === 'method' ? 'new Solution()' : 'Solution'}.${pascal(name)}(${names_(params)});`;
  return `${variables}                ${returns === 'void' ? `${call}\n                object answer = ${params[0].name}_;` : `object answer = ${call}`}`;
}

const csharp = {
  name: 'C#', file: 'Solution.cs', seconds: 4,
  starter: ({ name, returns, params, methods, style }) => (methods ? `using System;
using System.Collections.Generic;
using System.Linq;

public class ${name}
{
    public ${name}(${csharpParams(params)})
    {

    }
${methods.map((m) => `
    public ${csharpType(m.returns)} ${pascal(m.name)}(${csharpParams(m.params)})
    {
${csharpBody(m.returns)}
    }
`).join('')}}
` : `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public ${style === 'method' ? '' : 'static '}${csharpType(returns)} ${pascal(name)}(${csharpParams(params)})
    {
${csharpBody(returns)}
    }
}
`),
  scratch: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public static void Main()
    {
        Console.WriteLine("Hello");
    }
}
`,
  files: (signature) => ({
    'Main.cs': `using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Text;
using System.Threading;

public class ListNode
{
    public int val;
    public ListNode next;
    public ListNode(int val = 0, ListNode next = null) { this.val = val; this.next = next; }
}

public class TreeNode
{
    public int val;
    public TreeNode left, right;
    public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) { this.val = val; this.left = left; this.right = right; }
}

static class Program
{
    static TextReader input = new StreamReader(Console.OpenStandardInput());
    static string Line() { return input.ReadLine(); }
    static T[] ReadArray<T>(Func<T> item)
    {
        T[] a = new T[int.Parse(Line())];
        for (int i = 0; i < a.Length; i++) a[i] = item();
        return a;
    }
    static IList<T> ReadMany<T>(Func<T> item) { return new List<T>(ReadArray(item)); }
    static ListNode ReadCycle()
    {
        int[] values = ReadArray(() => int.Parse(Line()));
        int n = values.Length - 1;
        ListNode[] nodes = new ListNode[n];
        for (int i = 0; i < n; i++)
        {
            nodes[i] = new ListNode(values[i]);
            if (i > 0) nodes[i - 1].next = nodes[i];
        }
        if (values[n] >= 0) nodes[n - 1].next = nodes[values[n]];
        return n == 0 ? null : nodes[0];
    }
    static TreeNode Find(TreeNode root, int value)
    {
        if (root == null || root.val == value) return root;
        return Find(root.left, value) ?? Find(root.right, value);
    }
    static ListNode ReadList()
    {
        ListNode start = new ListNode(), tail = start;
        for (int n = int.Parse(Line()); n > 0; n--) tail = tail.next = new ListNode(int.Parse(Line()));
        return start.next;
    }
    static TreeNode Node(string s) { return s == "null" ? null : new TreeNode(int.Parse(s)); }
    static TreeNode ReadTree()
    {
        int n = int.Parse(Line());
        if (n == 0) return null;
        TreeNode root = Node(Line());
        var open = new System.Collections.Generic.Queue<TreeNode>();
        open.Enqueue(root);
        for (int i = 1; i < n;)
        {
            TreeNode t = open.Dequeue();
            t.left = Node(Line()); i++;
            if (t.left != null) open.Enqueue(t.left);
            if (i < n)
            {
                t.right = Node(Line()); i++;
                if (t.right != null) open.Enqueue(t.right);
            }
        }
        return root;
    }
    static void Show(object o, StringBuilder output)
    {
        if (o == null) output.Append("null");
        else if (o is string || o is char) output.Append('"').Append(o).Append('"');
        else if (o is double) output.Append(((double)o).ToString("F5", CultureInfo.InvariantCulture));
        else if (o is bool) output.Append((bool)o ? "true" : "false");
        else if (o is ListNode)
        {
            output.Append('[');
            int count = 0;
            for (ListNode n = (ListNode)o; n != null; n = n.next)
            {
                if (++count > 1000000) throw new Exception("The returned list never ends");
                if (count > 1) output.Append(',');
                output.Append(n.val);
            }
            output.Append(']');
        }
        else if (o is TreeNode)
        {
            var open = new Queue<TreeNode>();
            open.Enqueue((TreeNode)o);
            var nodes = new StringBuilder();
            int end = 0;
            for (int count = 0; open.Count > 0; count++)
            {
                if (count > 2000000) throw new Exception("The returned tree never ends");
                TreeNode t = open.Dequeue();
                nodes.Append(count > 0 ? "," : "").Append(t == null ? "null" : t.val.ToString());
                if (t == null) continue;
                end = nodes.Length;
                open.Enqueue(t.left);
                open.Enqueue(t.right);
            }
            output.Append('[').Append(nodes.ToString(0, end)).Append(']');
        }
        else if (o is IEnumerable)
        {
            output.Append('[');
            bool first = true;
            foreach (object item in (IEnumerable)o)
            {
                if (!first) output.Append(',');
                first = false;
                Show(item, output);
            }
            output.Append(']');
        }
        else output.Append(o);
    }

    static bool failed;
    static void RunAll()
    {
        try
        {
            int tests = int.Parse(Line());
            Console.Out.Write("\\n@@ready\\n");
            Console.Out.Flush();
            while (tests-- > 0)
            {
${csharpTest(signature)}
                StringBuilder output = new StringBuilder("\\n@@result ");
                ${!signature.methods && isNode(answerType(signature)) ? 'if (answer == null) output.Append("[]"); else ' : ''}Show(answer, output);
                Console.Out.Write(output.Append('\\n').ToString());
                Console.Out.Flush();
            }
        }
        catch (Exception e)
        {
            Console.Error.WriteLine(e);
            failed = true;
        }
    }

    static int Main()
    {
        Thread main = new Thread(RunAll, 256 << 20);
        main.Start();
        main.Join();
        return failed ? 1 : 0;
    }
}
`,
  }),
};

// C and C++ include the user's file in the hidden one, so that error messages show the user's line numbers.

const C_TYPE = { int: 'int', long: 'long long', double: 'double', char: 'char', void: 'void', boolean: 'bool', String: 'char*', ListNode: 'struct ListNode*', TreeNode: 'struct TreeNode*' };
const cType = (type) => (isArray(type) ? `${cType(itemOf(type))}*` : C_TYPE[shownType(type)]);
const C_EMPTY = { int: '0', long: '0', double: '0', boolean: 'false', String: '""' };

/** An array comes with its length, and an array of arrays also with the length of each row. */
function cParams({ params, returns }) {
  const all = params.flatMap(({ type, name }) => [
    `${cType(type)} ${name}`,
    ...(isArray(type) ? [`int ${name}Size`] : []),
    ...(isArray(type) && isArray(itemOf(type)) ? [`int* ${name}ColSize`] : []),
  ]);
  if (isArray(returns)) all.push('int* returnSize');
  if (isArray(returns) && isArray(itemOf(returns))) all.push('int** returnColumnSizes');
  return all.join(', ');
}

const C_READ = {
  int: 'atoi(line())', long: 'atoll(line())', double: 'atof(line())', char: 'line()[0]', CycleList: 'read_cycle()', boolean: 'line()[0] == \'1\'', String: 'copy(line())', ListNode: 'read_list()', TreeNode: 'read_tree()',
};

function cReadParam({ type, name }, i, params) {
  if (type === 'NodeOf') return `        struct TreeNode* ${name} = find_node(${params[0].name}, atoi(line()));\n`;
  if (!isArray(type)) return `        ${cType(type)} ${name} = ${C_READ[type]};\n`;
  const item = itemOf(type);
  if (!isArray(item)) {
    return `        int ${name}Size = atoi(line());
        ${cType(type)} ${name} = malloc((${name}Size + 1) * sizeof(*${name}));
        for (int i = 0; i < ${name}Size; i++) ${name}[i] = ${C_READ[item]};
`;
  }
  return `        int ${name}Size = atoi(line());
        ${cType(type)} ${name} = malloc((${name}Size + 1) * sizeof(*${name}));
        int* ${name}ColSize = malloc((${name}Size + 1) * sizeof(int));
        for (int i = 0; i < ${name}Size; i++) {
            int n = ${name}ColSize[i] = atoi(line());
            ${name}[i] = malloc((n + 1) * sizeof(**${name}));
            for (int j = 0; j < n; j++) ${name}[i][j] = ${C_READ[itemOf(item)]};
        }
`;
}

/** Statements that add a value to the answer. `size` and `columns` are the lengths of an array and of its rows. */
function cShow(type, value, size, columns) {
  if (isArray(type)) {
    const i = columns ? 'i' : size.includes('[i]') ? 'j' : 'i';
    return `put("["); for (int ${i} = 0; ${i} < ${size}; ${i}++) { if (${i}) put(","); ${cShow(itemOf(type), `${value}[${i}]`, columns && `${columns}[i]`)} } put("]");`;
  }
  return {
    int: `put("%d", ${value});`, long: `put("%lld", (long long)${value});`, double: `put("%.5f", ${value});`, boolean: `put(${value} ? "true" : "false");`,
    char: `put("\\"%c\\"", ${value});`, String: `put("\\"%s\\"", ${value});`, ListNode: `show_list(${value});`, TreeNode: `show_tree(${value});`,
  }[type];
}

const cArguments = ({ params, returns }) => [
  ...params.flatMap(({ type, name }) => [name, ...(isArray(type) ? [`${name}Size`] : []), ...(isArray(type) && isArray(itemOf(type)) ? [`${name}ColSize`] : [])]),
  ...(isArray(returns) ? ['&returnSize'] : []),
  ...(isArray(returns) && isArray(itemOf(returns)) ? ['&returnColumnSizes'] : []),
].join(', ');

const cBody = (returns) => (returns === 'void' ? '' : `\n    return ${C_EMPTY[returns] ?? 'NULL'};`);
const cReturnNote = (returns) => (!isArray(returns) ? '' : isArray(itemOf(returns))
  ? '// Return an array of arrays from malloc. Store its length in *returnSize,\n// and an array from malloc with the length of each row in *returnColumnSizes.\n'
  : '// Return an array from malloc, and store its length in *returnSize.\n');
const camel = (name) => name[0].toLowerCase() + name.slice(1);
/** The methods of a class as C functions, with names as on LeetCode: lRUCacheGet(LRUCache* obj, int key) */
const cMethods = ({ name, methods }) => methods.map((m) => ({ ...m, name: `${camel(name)}${pascal(m.name)}` }));

/** The hidden lines that run one test. */
function cTest(signature) {
  const { name, returns, params, methods } = signature;
  const variables = params.map(cReadParam).join('');
  if (methods) {
    return `${variables}        ${name}* object = ${camel(name)}Create(${cArguments({ params, returns: 'void' })});
        put("[");
        for (int calls = atoi(line()), call = 0; call < calls; call++) {
            if (call) put(",");
            switch (atoi(line())) {
${cMethods(signature).map((m, i) => {
    const call = `${m.name}(${['object', cArguments(m)].filter(Boolean).join(', ')})`;
    return `            case ${i}: {\n${m.params.map(cReadParam).join('')}        ${m.returns === 'void' ? `${call}; put("null");` : `${cType(m.returns)} answer = ${call}; ${cShow(m.returns, 'answer')}`}\n            break;\n            }\n`;
  }).join('')}            }
        }
        put("]");`;
  }
  const call = `${name}(${cArguments(signature)});`;
  const [first] = params;
  if (returns === 'void') return `${variables}        ${call}\n        ${cShow(first.type, first.name, `${first.name}Size`, isArray(first.type) && isArray(itemOf(first.type)) && `${first.name}ColSize`)}`;
  const isTable = isArray(returns) && isArray(itemOf(returns));
  return `${variables}${isArray(returns) ? '        int returnSize = 0;\n' : ''}${isTable ? '        int* returnColumnSizes = NULL;\n' : ''}        ${cType(returns)} answer = ${call}
        ${cShow(returns, 'answer', 'returnSize', isTable && 'returnColumnSizes')}`;
}

const c = {
  name: 'C', file: 'solution.c', seconds: 4,
  starter: (signature) => {
    const { name, returns, params, methods } = signature;
    if (!methods) return `${cReturnNote(returns)}${cType(returns)} ${name}(${cParams(signature)}) {
${cBody(returns)}
}
`;
    return `typedef struct {

} ${name};

${name}* ${camel(name)}Create(${cParams({ params, returns: 'void' })}) {

    return NULL;
}
${cMethods(signature).map((m) => `
${cType(m.returns)} ${m.name}(${[`${name}* obj`, cParams(m)].filter(Boolean).join(', ')}) {
${cBody(m.returns)}
}
`).join('')}`;
  },
  scratch: `int main(void) {
    printf("Hello\\n");
    return 0;
}
`,
  files: (signature) => ({
    'main.c': `#include <ctype.h>
#include <limits.h>
#include <math.h>
#include <stdarg.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct ListNode { int val; struct ListNode* next; };
struct TreeNode { int val; struct TreeNode* left; struct TreeNode* right; };

#include "solution.c"

static char* line_text; static size_t line_room;
static char* line(void) {
    size_t n = 0;
    int c;
    while ((c = getchar()) != EOF && c != '\\n') {
        if (n + 2 > line_room) line_text = realloc(line_text, line_room = line_room * 2 + 64);
        if (c != '\\r') line_text[n++] = (char)c;
    }
    if (!line_room) line_text = realloc(line_text, line_room = 64);
    line_text[n] = 0;
    return line_text;
}
static char* copy(const char* s) { char* t = malloc(strlen(s) + 1); return strcpy(t, s); }
static struct ListNode* read_list(void) {
    struct ListNode start = {0, NULL}, *tail = &start;
    for (int n = atoi(line()); n > 0; n--) {
        tail = tail->next = malloc(sizeof(struct ListNode));
        tail->val = atoi(line());
        tail->next = NULL;
    }
    return start.next;
}
static struct TreeNode* read_node(void) {
    char* s = line();
    if (!strcmp(s, "null")) return NULL;
    struct TreeNode* t = calloc(1, sizeof(struct TreeNode));
    t->val = atoi(s);
    return t;
}
static struct TreeNode* read_tree(void) {
    int n = atoi(line());
    if (n == 0) return NULL;
    struct TreeNode** open = malloc(n * sizeof(*open));
    int first = 0, last = 0;
    struct TreeNode* root = open[last++] = read_node();
    for (int i = 1; i < n;) {
        struct TreeNode* t = open[first++];
        t->left = read_node(); i++;
        if (t->left) open[last++] = t->left;
        if (i < n) {
            t->right = read_node(); i++;
            if (t->right) open[last++] = t->right;
        }
    }
    free(open);
    return root;
}
static struct ListNode* read_cycle(void) {
    int n = atoi(line()) - 1;
    struct ListNode start = {0, NULL}, *tail = &start, **nodes = malloc((n + 1) * sizeof(*nodes));
    for (int i = 0; i < n; i++) {
        tail = tail->next = nodes[i] = calloc(1, sizeof(struct ListNode));
        tail->val = atoi(line());
    }
    int back = atoi(line());
    if (back >= 0) tail->next = nodes[back];
    free(nodes);
    return start.next;
}
static struct TreeNode* find_node(struct TreeNode* root, int value) {
    if (!root || root->val == value) return root;
    struct TreeNode* found = find_node(root->left, value);
    return found ? found : find_node(root->right, value);
}
/* The answer is collected here, so that the user's own output does not end up inside it. */
static char* answer_text; static size_t answer_size, answer_room;
static void put(const char* format, ...) {
    for (;;) {
        va_list list;
        va_start(list, format);
        int n = vsnprintf(answer_text + answer_size, answer_room - answer_size, format, list);
        va_end(list);
        if (answer_size + n < answer_room) { answer_size += n; return; }
        answer_text = realloc(answer_text, answer_room = answer_room * 2 + n + 64);
    }
}
static void show_tree(struct TreeNode* root) {
    int first = 0, last = 0, room = 64, count = 0;
    struct TreeNode** open = malloc(room * sizeof(*open));
    put("[");
    size_t end = answer_size;
    if (root) open[last++] = root;
    while (first < last) {
        struct TreeNode* t = open[first++];
        if (++count > 2000000) { fprintf(stderr, "The returned tree never ends\\n"); exit(1); }
        if (count > 1) put(",");
        if (!t) { put("null"); continue; }
        put("%d", t->val);
        end = answer_size;
        if (last + 2 > room) open = realloc(open, (room *= 2) * sizeof(*open));
        open[last++] = t->left;
        open[last++] = t->right;
    }
    answer_size = end;
    free(open);
    put("]");
}
static void show_list(struct ListNode* head) {
    int count = 0;
    put("[");
    for (struct ListNode* n = head; n; n = n->next) {
        if (++count > 1000000) { fprintf(stderr, "The returned list never ends\\n"); exit(1); }
        put(n == head ? "%d" : ",%d", n->val);
    }
    put("]");
}

int main(void) {
    int tests = atoi(line());
    printf("\\n@@ready\\n");
    fflush(stdout);
    while (tests-- > 0) {
        answer_size = 0;
${cTest(signature)}
        printf("\\n@@result ");
        fwrite(answer_text, 1, answer_size, stdout);
        printf("\\n");
        fflush(stdout);
    }
    return 0;
}
`,
  }),
};

const CPP_TYPE = { int: 'int', long: 'long long', double: 'double', char: 'char', void: 'void', boolean: 'bool', String: 'string', ListNode: 'ListNode*', TreeNode: 'TreeNode*' };
const cppType = (type) => (isArray(type) ? `vector<${cppType(itemOf(type))}>` : CPP_TYPE[shownType(type)]);
const CPP_HEADERS = ['algorithm', 'array', 'bitset', 'climits', 'cmath', 'cstdint', 'cstdio', 'cstdlib', 'cstring', 'deque', 'functional', 'iostream', 'list', 'map', 'numeric', 'optional', 'queue', 'set', 'sstream', 'stack', 'stdexcept', 'string', 'tuple', 'unordered_map', 'unordered_set', 'utility', 'vector'];

const CPP_EMPTY = { int: '0', long: '0', double: '0', boolean: 'false', String: '""', ListNode: 'nullptr', TreeNode: 'nullptr' };
const cppFunction = ({ name, returns, params }, indent) => `${indent}${cppType(returns)} ${name}(${cppParams(params)}) {
${returns === 'void' ? '' : `\n${indent}    return ${CPP_EMPTY[returns] ?? '{}'};`}
${indent}}
`;
const cppParams = (params) => params.map((p) => `${cppType(p.type)}${isArray(p.type) ? '&' : ''} ${p.name}`).join(', ');
const cppVariables = (params, indent) => params.map((p) => (p.type === 'NodeOf'
  ? `${indent}TreeNode* ${p.name}_ = prep::find(${params[0].name}_, stoi(prep::line()));\n`
  : `${indent}${cppType(p.type)} ${p.name}_;\n${indent}prep::${p.type === 'CycleList' ? 'read_cycle' : 'read'}(${p.name}_);\n`)).join('');

/** The hidden lines that run one test. */
function cppTest({ name, returns, params, methods, style }) {
  const variables = cppVariables(params, ' '.repeat(8));
  if (methods) {
    return `${variables}        ${name}* object = new ${name}(${names_(params)});
        prep::out << '[';
        for (int calls = stoi(prep::line()), call = 0; call < calls; call++) {
            if (call) prep::out << ',';
            switch (stoi(prep::line())) {
${methods.map((m, i) => {
    const call = `object->${m.name}(${names_(m.params)})`;
    return `            case ${i}: {\n${cppVariables(m.params, ' '.repeat(16))}                ${m.returns === 'void' ? `${call};\n                prep::out << "null";` : `prep::show(${call});`}\n                break;\n            }\n`;
  }).join('')}            }
        }
        prep::out << ']';`;
  }
  const call = `${style === 'method' ? 'Solution().' : ''}${name}(${names_(params)});`;
  return `${variables}        ${returns === 'void' ? `${call}\n        prep::show(${params[0].name}_);` : `auto answer = ${call}\n        prep::show(answer);`}`;
}

const cpp = {
  name: 'C++', file: 'solution.cpp', seconds: 4,
  starter: (signature) => {
    const { name, params, methods, style } = signature;
    if (methods) return `class ${name} {
public:
    ${name}(${cppParams(params)}) {

    }

${methods.map((m) => cppFunction(m, '    ')).join('\n')}};
`;
    return style === 'method' ? `class Solution {
public:
${cppFunction(signature, '    ')}};
` : cppFunction(signature, '');
  },
  scratch: `int main() {
    cout << "Hello" << endl;
}
`,
  files: (signature) => ({
    'main.cpp': `${CPP_HEADERS.map((h) => `#include <${h}>`).join('\n')}
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int val = 0, ListNode* next = nullptr) : val(val), next(next) {}
};
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int val = 0, TreeNode* left = nullptr, TreeNode* right = nullptr) : val(val), left(left), right(right) {}
};

#include "solution.cpp"

namespace prep {
string line() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\\r') s.pop_back();
    return s;
}
void read(int& x) { x = stoi(line()); }
void read(long long& x) { x = stoll(line()); }
void read(bool& x) { x = line() == "1"; }
void read(double& x) { x = stod(line()); }
void read(char& x) { x = line()[0]; }
void read(string& x) { x = line(); }
void read(ListNode*& head) {
    ListNode start, *tail = &start;
    for (int n = stoi(line()); n > 0; n--) tail = tail->next = new ListNode(stoi(line()));
    head = start.next;
}
void read_cycle(ListNode*& head) {
    int n = stoi(line()) - 1;
    vector<ListNode*> nodes;
    for (int i = 0; i < n; i++) {
        nodes.push_back(new ListNode(stoi(line())));
        if (i > 0) nodes[i - 1]->next = nodes[i];
    }
    int back = stoi(line());
    if (back >= 0) nodes.back()->next = nodes[back];
    head = n ? nodes[0] : nullptr;
}
TreeNode* find(TreeNode* root, int value) {
    if (!root || root->val == value) return root;
    TreeNode* found = find(root->left, value);
    return found ? found : find(root->right, value);
}
TreeNode* node() {
    string s = line();
    return s == "null" ? nullptr : new TreeNode(stoi(s));
}
void read(TreeNode*& root) {
    int n = stoi(line());
    root = nullptr;
    if (n == 0) return;
    root = node();
    queue<TreeNode*> open;
    open.push(root);
    for (int i = 1; i < n;) {
        TreeNode* t = open.front();
        open.pop();
        t->left = node(); i++;
        if (t->left) open.push(t->left);
        if (i < n) {
            t->right = node(); i++;
            if (t->right) open.push(t->right);
        }
    }
}
template <class T> void read(vector<T>& v) {
    v.resize(stoi(line()));
    for (size_t i = 0; i < v.size(); i++) { T x; read(x); v[i] = x; }
}
// The answer is collected here, so that the user's own output does not end up inside it.
ostringstream out;
void show(int x) { out << x; }
void show(long long x) { out << x; }
void show(double x) {
    char text[400];
    snprintf(text, sizeof text, "%.5f", x);
    out << text;
}
void show(char x) { out << '"' << x << '"'; }
void show(TreeNode* root) {
    string nodes;
    size_t end = 0;
    int count = 0;
    queue<TreeNode*> open;
    if (root) open.push(root);
    while (!open.empty()) {
        if (++count > 2000000) throw runtime_error("The returned tree never ends");
        TreeNode* t = open.front();
        open.pop();
        if (count > 1) nodes += ',';
        nodes += t ? to_string(t->val) : "null";
        if (!t) continue;
        end = nodes.size();
        open.push(t->left);
        open.push(t->right);
    }
    out << '[' << nodes.substr(0, end) << ']';
}
void show(bool x) { out << (x ? "true" : "false"); }
void show(const string& x) { out << '"' << x << '"'; }
void show(ListNode* head) {
    int count = 0;
    out << '[';
    for (ListNode* n = head; n; n = n->next) {
        if (++count > 1000000) throw runtime_error("The returned list never ends");
        if (n != head) out << ',';
        out << n->val;
    }
    out << ']';
}
template <class T> void show(const vector<T>& v) {
    out << '[';
    for (size_t i = 0; i < v.size(); i++) { if (i) out << ','; show(T(v[i])); }
    out << ']';
}
}  // namespace prep

int main() {
    int tests = stoi(prep::line());
    cout << "\\n@@ready" << endl;
    while (tests-- > 0) {
        prep::out.str("");
${cppTest(signature)}
        cout << "\\n@@result " << prep::out.str() << endl;
    }
}
`,
  }),
};

export const LANGUAGES = { java, python, csharp, c, cpp };

const NOTHING = { name: 'x', returns: 'int', params: [] };
/** The hidden files for free code without tests. */
const SCRATCH_FILES = {
  java: { 'Main.java': 'public class Main {\n    public static void main(String[] args) throws Exception { Solution.main(args); }\n}\n' },
  python: { 'prelude.py': python.files(NOTHING)['prelude.py'], 'main.py': 'import runpy\nrunpy.run_path("solution.py", run_name="__main__")\n' },
  csharp: { 'Main.cs': '// The program is in Solution.cs\n' },
  c: { 'main.c': `${c.files(NOTHING)['main.c'].split('#include "solution.c"')[0]}#include "solution.c"\n` },
  cpp: { 'main.cpp': `${cpp.files(NOTHING)['main.cpp'].split('#include "solution.cpp"')[0]}#include "solution.cpp"\n` },
};

/** All files of a program. Without a signature, the code is a whole program of its own. */
export function filesOf(language, signature, code) {
  const { file, files } = LANGUAGES[language];
  return { [file]: code, ...(signature ? files(signature) : SCRATCH_FILES[language]) };
}

export const starterOf = (language, signature) => (signature ? LANGUAGES[language].starter(signature) : LANGUAGES[language].scratch);

/** The name that the tests call, so it must be in the user's code. */
export function entryOf(language, { name, methods }) {
  if (language === 'c' && methods) return `${camel(name)}Create`;
  return language === 'csharp' && !methods ? pascal(name) : name;
}

export const asComment = (language, code) => code.replace(/^/gm, language === 'python' ? '# ' : '// ');
