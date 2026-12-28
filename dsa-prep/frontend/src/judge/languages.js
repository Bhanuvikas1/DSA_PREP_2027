// What the editor needs for each language: the first code on screen, and the hidden part that reads the tests,
// calls the user's function and prints the answers. The types are explained in signature.js.
import { isArray, itemOf } from './signature.js';

/** Safe names: `len` is a parameter in Java but a built-in function in Python. */
const PYTHON_WORDS = new Set(['len', 'list', 'min', 'max', 'sum', 'map', 'open', 'set', 'str', 'int', 'id', 'type', 'range', 'next', 'in', 'from', 'pass', 'is', 'lambda', 'all', 'any', 'input']);
const CSHARP_WORDS = new Set(['in', 'out', 'ref', 'base', 'lock', 'event', 'params', 'object', 'string', 'is', 'as']);
const safe = (words, name) => (words.has(name) ? `${name}_` : name);
const pascal = (name) => name[0].toUpperCase() + name.slice(1);
const snake = (name) => name.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

// Java

const JAVA_EMPTY = { int: '0', long: '0', boolean: 'false', String: '""' };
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

function javaRead(type) {
  if (type === 'int') return 'Integer.parseInt(line())';
  if (type === 'long') return 'Long.parseLong(line())';
  if (type === 'boolean') return 'line().equals("1")';
  if (type === 'String') return 'line()';
  if (type === 'ListNode') return 'list()';
  if (type === 'TreeNode') return 'tree()';
  return `read${type.replace(/\[\]/g, 'Array')}()`;
}

function javaReaders(type) {
  if (!isArray(type)) return '';
  const item = itemOf(type);
  const base = type.replace(/\[\]/g, '');
  const depth = (type.length - base.length) / 2;
  return `${javaReaders(item)}    static ${type} ${javaRead(type)} throws IOException {
        ${type} a = new ${base}[Integer.parseInt(line())]${'[]'.repeat(depth - 1)};
        for (int i = 0; i < a.length; i++) a[i] = ${javaRead(item)};
        return a;
    }
`;
}

const java = {
  name: 'Java', file: 'Solution.java', seconds: 4,
  starter: ({ name, returns, params }) => `import java.util.*;

class Solution {
    static ${returns} ${name}(${params.map((p) => `${p.type} ${p.name}`).join(', ')}) {

        return ${JAVA_EMPTY[returns] ?? 'null'};
    }
}
`,
  scratch: `import java.util.*;

class Solution {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
`,
  files: ({ name, params }) => ({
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
${[...new Set(params.map((p) => javaReaders(p.type)).join('').split(/(?<=\n {4}}\n)/))].join('')}
    static void show(Object o, StringBuilder out) {
        if (o == null) out.append("null");
        else if (o instanceof String s) out.append('"').append(s).append('"');
        else if (o instanceof ListNode node) {
            out.append('[');
            int count = 0;
            for (ListNode n = node; n != null; n = n.next) {
                if (++count > 1000000) throw new IllegalStateException("The returned list never ends");
                if (n != node) out.append(',');
                out.append(n.val);
            }
            out.append(']');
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
        Solution solution = new Solution();
        int tests = Integer.parseInt(line());
        System.out.println("\\n@@ready");
        while (tests-- > 0) {
${params.map((p) => `            ${p.type} ${p.name}_ = ${javaRead(p.type)};`).join('\n')}
            Object answer = solution.${name}(${params.map((p) => `${p.name}_`).join(', ')});
            StringBuilder out = new StringBuilder("\\n@@result ");
            ANSWER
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
const javaFiles = java.files;
java.files = (signature) => {
  const files = javaFiles(signature);
  // null is an empty list, but for any other type it is a wrong answer
  files['Main.java'] = files['Main.java'].replace('ANSWER', signature.returns === 'ListNode' ? 'if (answer == null) out.append("[]"); else show(answer, out);' : 'show(answer, out);');
  return files;
};

// Python

const PYTHON_TYPE = { int: 'int', long: 'int', boolean: 'bool', String: 'str', ListNode: 'Optional[ListNode]', TreeNode: 'Optional[TreeNode]' };
const pythonType = (type) => (isArray(type) ? `List[${pythonType(itemOf(type))}]` : PYTHON_TYPE[type]);
const PYTHON_EMPTY = { int: '0', long: '0', boolean: 'False', String: '""', ListNode: 'None', TreeNode: 'None' };

function pythonRead(type) {
  if (type === 'int' || type === 'long') return 'int(line())';
  if (type === 'boolean') return 'line() == "1"';
  if (type === 'String') return 'line()';
  if (type === 'ListNode') return 'read_list()';
  if (type === 'TreeNode') return 'read_tree()';
  return `[${pythonRead(itemOf(type))} for _ in range(int(line()))]`;
}

const python = {
  name: 'Python', file: 'solution.py', seconds: 12,
  starter: ({ name, returns, params }) => `from prelude import *


def ${snake(name)}(${params.map((p) => `${safe(PYTHON_WORDS, p.name)}: ${pythonType(p.type)}`).join(', ')}) -> ${pythonType(returns)}:

    return ${PYTHON_EMPTY[returns] ?? '[]'}
`,
  scratch: 'print("Hello")\n',
  files: ({ name, params }) => ({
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
        answer = solution.${snake(name)}(${params.map((p) => pythonRead(p.type)).join(', ')})
        print("\\n@@result " + RESULT, flush=True)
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
const pythonFiles = python.files;
python.files = (signature) => {
  const files = pythonFiles(signature);
  files['main.py'] = files['main.py'].replace('RESULT', signature.returns === 'ListNode' ? '("[]" if answer is None else show(answer))' : 'show(answer)');
  return files;
};

// C#. The hidden part uses only C# 5, because that is what the compiler in Windows understands.

const csharpType = (type) => type.replace('boolean', 'bool').replace('String', 'string');
const CSHARP_EMPTY = { int: '0', long: '0', boolean: 'false', String: '""' };

function csharpRead(type) {
  if (type === 'int') return 'int.Parse(Line())';
  if (type === 'long') return 'long.Parse(Line())';
  if (type === 'boolean') return 'Line() == "1"';
  if (type === 'String') return 'Line()';
  if (type === 'ListNode') return 'ReadList()';
  if (type === 'TreeNode') return 'ReadTree()';
  return `ReadArray(() => ${csharpRead(itemOf(type))})`;
}

const csharp = {
  name: 'C#', file: 'Solution.cs', seconds: 4,
  starter: ({ name, returns, params }) => `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public static ${csharpType(returns)} ${pascal(name)}(${params.map((p) => `${csharpType(p.type)} ${safe(CSHARP_WORDS, p.name)}`).join(', ')})
    {

        return ${CSHARP_EMPTY[returns] ?? 'null'};
    }
}
`,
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
  files: ({ name, returns, params }) => ({
    'Main.cs': `using System;
using System.Collections;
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
        else if (o is string) output.Append('"').Append((string)o).Append('"');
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
                object answer = Solution.${pascal(name)}(${params.map((p) => csharpRead(p.type)).join(', ')});
                StringBuilder output = new StringBuilder("\\n@@result ");
                ${returns === 'ListNode' ? 'if (answer == null) output.Append("[]"); else ' : ''}Show(answer, output);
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

const C_TYPE = { int: 'int', long: 'long long', boolean: 'bool', String: 'char*', ListNode: 'struct ListNode*', TreeNode: 'struct TreeNode*' };
const cType = (type) => (isArray(type) ? `${cType(itemOf(type))}*` : C_TYPE[type]);
const C_EMPTY = { int: '0', long: '0', boolean: 'false', String: '""' };

/** An array comes with its length, and an array of arrays also with the length of each row. */
function cParams({ params, returns }) {
  const all = params.flatMap(({ type, name }) => [
    `${cType(type)} ${name}`,
    ...(isArray(type) ? [`int ${name}Size`] : []),
    ...(isArray(type) && isArray(itemOf(type)) ? [`int* ${name}ColSize`] : []),
  ]);
  if (isArray(returns)) all.push('int* returnSize');
  return all.join(', ');
}

const C_READ = {
  int: 'atoi(line())', long: 'atoll(line())', boolean: 'line()[0] == \'1\'', String: 'copy(line())', ListNode: 'read_list()', TreeNode: 'read_tree()',
};

function cReadParam({ type, name }) {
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

const cShow = (type, value) => ({
  int: `printf("%d", ${value});`, long: `printf("%lld", (long long)${value});`, boolean: `printf(${value} ? "true" : "false");`,
  String: `printf("\\"%s\\"", ${value});`, ListNode: `show_list(${value});`,
}[type]);

const cArguments = ({ params, returns }) => [
  ...params.flatMap(({ type, name }) => [name, ...(isArray(type) ? [`${name}Size`] : []), ...(isArray(type) && isArray(itemOf(type)) ? [`${name}ColSize`] : [])]),
  ...(isArray(returns) ? ['&returnSize'] : []),
].join(', ');

const c = {
  name: 'C', file: 'solution.c', seconds: 4,
  starter: (signature) => `${isArray(signature.returns) ? '// Return an array from malloc, and store its length in *returnSize.\n' : ''}${cType(signature.returns)} ${signature.name}(${cParams(signature)}) {

    return ${C_EMPTY[signature.returns] ?? 'NULL'};
}
`,
  scratch: `int main(void) {
    printf("Hello\\n");
    return 0;
}
`,
  files: (signature) => ({
    'main.c': `#include <ctype.h>
#include <limits.h>
#include <math.h>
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
static void show_list(struct ListNode* head) {
    int count = 0;
    printf("[");
    for (struct ListNode* n = head; n; n = n->next) {
        if (++count > 1000000) { fprintf(stderr, "The returned list never ends\\n"); exit(1); }
        printf(n == head ? "%d" : ",%d", n->val);
    }
    printf("]");
}

int main(void) {
    int tests = atoi(line());
    printf("\\n@@ready\\n");
    fflush(stdout);
    while (tests-- > 0) {
${signature.params.map(cReadParam).join('')}${isArray(signature.returns) ? '        int returnSize = 0;\n' : ''}        ${cType(signature.returns)} answer = ${signature.name}(${cArguments(signature)});
        printf("\\n@@result ");
        ${isArray(signature.returns)
    ? `printf("[");
        for (int i = 0; i < returnSize; i++) { if (i) printf(","); ${cShow(itemOf(signature.returns), 'answer[i]')} }
        printf("]");`
    : cShow(signature.returns, 'answer')}
        printf("\\n");
        fflush(stdout);
    }
    return 0;
}
`,
  }),
};

const CPP_TYPE = { int: 'int', long: 'long long', boolean: 'bool', String: 'string', ListNode: 'ListNode*', TreeNode: 'TreeNode*' };
const cppType = (type) => (isArray(type) ? `vector<${cppType(itemOf(type))}>` : CPP_TYPE[type]);
const CPP_HEADERS = ['algorithm', 'array', 'bitset', 'climits', 'cmath', 'cstdint', 'cstdio', 'cstdlib', 'cstring', 'deque', 'functional', 'iostream', 'list', 'map', 'numeric', 'optional', 'queue', 'set', 'sstream', 'stack', 'stdexcept', 'string', 'tuple', 'unordered_map', 'unordered_set', 'utility', 'vector'];

const cpp = {
  name: 'C++', file: 'solution.cpp', seconds: 4,
  starter: ({ name, returns, params }) => `${cppType(returns)} ${name}(${params.map((p) => `${cppType(p.type)}${isArray(p.type) ? '&' : ''} ${p.name}`).join(', ')}) {

    return ${{ int: '0', long: '0', boolean: 'false', String: '""', ListNode: 'nullptr', TreeNode: 'nullptr' }[returns] ?? '{}'};
}
`,
  scratch: `int main() {
    cout << "Hello" << endl;
}
`,
  files: ({ name, params }) => ({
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
void read(string& x) { x = line(); }
void read(ListNode*& head) {
    ListNode start, *tail = &start;
    for (int n = stoi(line()); n > 0; n--) tail = tail->next = new ListNode(stoi(line()));
    head = start.next;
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
void show(int x) { cout << x; }
void show(long long x) { cout << x; }
void show(bool x) { cout << (x ? "true" : "false"); }
void show(const string& x) { cout << '"' << x << '"'; }
void show(ListNode* head) {
    int count = 0;
    cout << '[';
    for (ListNode* n = head; n; n = n->next) {
        if (++count > 1000000) throw runtime_error("The returned list never ends");
        if (n != head) cout << ',';
        cout << n->val;
    }
    cout << ']';
}
template <class T> void show(const vector<T>& v) {
    cout << '[';
    for (size_t i = 0; i < v.size(); i++) { if (i) cout << ','; show(T(v[i])); }
    cout << ']';
}
}  // namespace prep

int main() {
    int tests = stoi(prep::line());
    cout << "\\n@@ready" << endl;
    while (tests-- > 0) {
${params.map((p) => `        ${cppType(p.type)} ${p.name}_;\n        prep::read(${p.name}_);`).join('\n')}
        auto answer = ${name}(${params.map((p) => `${p.name}_`).join(', ')});
        cout << "\\n@@result ";
        prep::show(answer);
        cout << endl;
    }
}
`,
  }),
};

export const LANGUAGES = { java, python, csharp, c, cpp };

/** The hidden files for free code without tests. */
const SCRATCH_FILES = {
  java: { 'Main.java': 'public class Main {\n    public static void main(String[] args) throws Exception { Solution.main(args); }\n}\n' },
  python: { 'prelude.py': python.files({ name: 'x', params: [] })['prelude.py'], 'main.py': 'import runpy\nrunpy.run_path("solution.py", run_name="__main__")\n' },
  csharp: { 'Main.cs': '// The program is in Solution.cs\n' },
  c: { 'main.c': `${c.files({ name: 'x', returns: 'int', params: [] })['main.c'].split('#include "solution.c"')[0]}#include "solution.c"\n` },
  cpp: { 'main.cpp': `${cpp.files({ name: 'x', params: [] })['main.cpp'].split('#include "solution.cpp"')[0]}#include "solution.cpp"\n` },
};

/** All files of a program. Without a signature, the code is a whole program of its own. */
export function filesOf(language, signature, code) {
  const { file, files } = LANGUAGES[language];
  return { [file]: code, ...(signature ? files(signature) : SCRATCH_FILES[language]) };
}

export const starterOf = (language, signature) => (signature ? LANGUAGES[language].starter(signature) : LANGUAGES[language].scratch);
