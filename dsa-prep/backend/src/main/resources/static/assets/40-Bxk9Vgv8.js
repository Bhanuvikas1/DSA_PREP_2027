var e={n1401:{question:"In a cup, the players stand in one row, and `strength[i]` is the strength of player i. The row is cut into two halves. If the number is odd, the left half gets one player more. Each half plays its own small cup in the same way, and then the two winners play against each other. The stronger one always wins.\nBuild the tree of the cup: each player is a leaf, and each other node is a game with the strength of its winner. Return the root.",limits:`- 1 to 50,000 players, strengths from 1 to 1,000,000`,note:`The left half is 4 9 2, and the right half is 7 5. On the left, 4 and 9 play first. The winner 9 plays against 2. On the right, 7 wins. In the last game, 9 wins against 7.`,hints:[`What is the tree if there is only one player?`,`If you had the trees of both halves, what would be the value of the root?`,`Write a function for the players from lo to hi. The left half goes from lo to the middle.`],solution:`Write a function that builds the tree for the players from lo to hi. If there is only one player, return a leaf. If not, cut in the middle, build both sides, and make a node with both of them as children. Its value is the larger one of the two values below. Each player is one leaf and there is one game less than players, so there are 2n - 1 nodes. Time O(n), memory O(log n) for the calls.`,tests:{sig:`TreeNode cup(int[] strength)`,tests:[[[[4,9,2,7,5]],`[9,9,7,9,2,7,5,4,9]`],[[[3]],`[3]`],[[[1]],`[1]`],[[[1,3,1]],`[3,3,1,1,3]`],[[[4,4,3,1,4]],`[4,4,4,4,3,1,4,4,4]`],[[[1,3,2,2,2,4]],`[4,3,4,3,2,2,4,1,3,null,null,2,2]`],[[[5,5,3,3,3,2,3,5]],`[5,5,5,5,3,3,5,5,5,3,3,3,2,3,5]`],[[[6,6,4,3,1,1,8,4,6,6]],`[8,6,8,6,3,8,6,6,4,3,1,8,4,6,6,6,6,null,null,null,null,null,null,1,8]`],[[[9,2,3,6,8,8,1,3,7,8,10,10]],`[10,9,10,9,8,7,10,9,3,8,8,3,7,10,10,9,2,null,null,6,8,null,null,1,3,null,null,8,10]`],[[[7,9,11,3,6,3,7,6,10,7,5,1,4,5]],`[11,11,10,11,7,10,5,9,11,6,7,10,7,4,5,7,9,11,3,6,3,null,null,6,10,7,5,1,4]`],[[[4,10,7,13,8,8,7,5,4,5,6,10,5,6,14,9]],`[14,13,14,13,8,10,14,10,13,8,7,5,10,6,14,4,10,7,13,8,8,7,5,4,5,6,10,5,6,14,9]`]],seed:401,speed:`#849471:f7ed94fe`},answers:{java:`import java.util.*;

class Solution {
    static TreeNode cup(int[] strength) {
        return build(strength, 0, strength.length - 1);
    }

    static TreeNode build(int[] a, int lo, int hi) {
        if (lo == hi) return new TreeNode(a[lo]);
        int mid = (lo + hi) / 2;
        TreeNode left = build(a, lo, mid);
        TreeNode right = build(a, mid + 1, hi);
        TreeNode game = new TreeNode(Math.max(left.val, right.val));
        game.left = left;
        game.right = right;
        return game;
    }
}
`,pseudo:`function cup(strength)
    return build(strength, 0, length(strength) - 1)

function build(a, lo, hi)
    if lo == hi
        return new TreeNode(a[lo])
    mid = floor((lo + hi) / 2)
    left = build(a, lo, mid)
    right = build(a, mid + 1, hi)
    game = new TreeNode(max(left.val, right.val))
    game.left = left
    game.right = right
    return game`,python:`from prelude import *


def cup(strength):
    return build(strength, 0, len(strength) - 1)


def build(a, lo, hi):
    if lo == hi:
        return TreeNode(a[lo])
    mid = (lo + hi) // 2
    left = build(a, lo, mid)
    right = build(a, mid + 1, hi)
    game = TreeNode(max(left.val, right.val))
    game.left = left
    game.right = right
    return game
`,cpp:`TreeNode* build(vector<int>& a, int lo, int hi) {
    if (lo == hi) return new TreeNode(a[lo]);
    int mid = (lo + hi) / 2;
    TreeNode* left = build(a, lo, mid);
    TreeNode* right = build(a, mid + 1, hi);
    TreeNode* game = new TreeNode(max<int>(left->val, right->val));
    game->left = left;
    game->right = right;
    return game;
}

TreeNode* cup(vector<int>& strength) {
    return build(strength, 0, (int) strength.size() - 1);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static TreeNode Cup(int[] strength) {
        return Build(strength, 0, strength.Length - 1);
    }

    static TreeNode Build(int[] a, int lo, int hi) {
        if (lo == hi) return new TreeNode(a[lo]);
        int mid = (lo + hi) / 2;
        TreeNode left = Build(a, lo, mid);
        TreeNode right = Build(a, mid + 1, hi);
        TreeNode game = new TreeNode(Math.Max(left.val, right.val));
        game.left = left;
        game.right = right;
        return game;
    }
}
`,c:`static struct TreeNode* newNode(int val) {
    struct TreeNode* n = calloc(1, sizeof(struct TreeNode));
    n->val = val;
    return n;
}

static struct TreeNode* build(int* a, int lo, int hi) {
    if (lo == hi) return newNode(a[lo]);
    int mid = (lo + hi) / 2;
    struct TreeNode* left = build(a, lo, mid);
    struct TreeNode* right = build(a, mid + 1, hi);
    struct TreeNode* game = newNode(left->val > right->val ? left->val : right->val);
    game->left = left;
    game->right = right;
    return game;
}

struct TreeNode* cup(int* strength, int strengthSize) {
    return build(strength, 0, strengthSize - 1);
}
`}},n1402:{question:'A tree was saved in two lists, in the order "node, left side, right side". `val[i]` is the value of node i in this order. `kind[i]` tells which children it has: 0 means none, 1 means only a left one, 2 means only a right one, and 3 means both.\nBuild the tree and return the root.',limits:`- 1 to 50,000 nodes, values from 0 to 1,000,000
- the two lists always describe one correct tree`,note:`5 has both children. Next comes its left side: 2, which has only a right child, the 7. The 7 has none, so the left side is finished. Then comes the right side: 4, with only a left child, the 9.`,hints:[`The first item is the root. What does the second one belong to?`,`If a node has a left child, this child is always the next item. But where does the right side begin?`,`You don’t need to know it. Read the left side completely. Then the next unread item is the right child. So all calls must share one reading position.`],solution:`Read the lists from left to right with one shared position. The function reads one node and moves the position on. If the kind says that there is a left child, call the function for it. After this call, the whole left side was read. If there is a right child, call the function again. So the place where the right side begins is found by itself. Time O(n), memory O(h).`,tests:{sig:`TreeNode rebuild(int[] val, int[] kind)`,tests:[[[[5,2,7,4,9],[3,2,0,1,0]],`[5,2,4,null,7,9]`],[[[1,6],[2,0]],`[1,null,6]`],[[[1],[0]],`[1]`],[[[1,2,2],[3,0,0]],`[1,2,2]`],[[[4,1,4,4,3],[3,2,0,2,0]],`[4,1,4,null,4,null,3]`],[[[0,0,1,3,1,5],[3,0,1,3,0,0]],`[0,0,1,null,null,3,null,1,5]`],[[[1,5,3,5,5,6,3,0],[3,1,2,0,3,0,2,0]],`[1,5,5,3,null,6,3,null,5,null,null,null,0]`],[[[7,4,1,3,2,7,5,1,1,2],[3,2,0,3,0,3,2,0,2,0]],`[7,4,3,null,1,2,7,null,null,null,null,5,1,null,1,null,2]`],[[[5,4,4,5,5,7,4,7,5,4,5,9],[3,3,0,2,1,0,3,2,0,2,2,0]],`[5,4,4,4,5,7,4,null,null,null,5,null,5,null,5,7,null,null,null,null,9]`],[[[12,2,11,11,7,12,10,11,12,5,7,9,3,10],[3,2,2,0,3,3,3,0,2,0,1,0,1,0]],`[12,2,7,null,11,12,3,null,11,10,7,10,null,null,null,11,12,9,null,null,null,null,null,null,5]`],[[[1,6,3,4,14,3,9,0,14,13,11,7,14,1,11,10],[3,3,3,0,2,1,0,3,1,0,1,1,0,2,2,0]],`[1,6,1,3,0,null,11,4,14,14,11,null,10,null,null,null,3,13,null,7,null,null,null,9,null,null,null,14]`]],seed:402,speed:`#594366:a82b75c9`},answers:{java:`import java.util.*;

class Solution {
    static TreeNode rebuild(int[] val, int[] kind) {
        int[] pos = {0};
        return read(val, kind, pos);
    }

    static TreeNode read(int[] val, int[] kind, int[] pos) {
        int i = pos[0];
        pos[0]++;
        TreeNode n = new TreeNode(val[i]);
        if (kind[i] == 1 || kind[i] == 3) n.left = read(val, kind, pos);
        if (kind[i] == 2 || kind[i] == 3) n.right = read(val, kind, pos);
        return n;
    }
}
`,pseudo:`function rebuild(val, kind)
    pos = [0]
    return read(val, kind, pos)

function read(val, kind, pos)
    i = pos[0]
    pos[0] = pos[0] + 1
    n = new TreeNode(val[i])
    if kind[i] == 1 or kind[i] == 3
        n.left = read(val, kind, pos)
    if kind[i] == 2 or kind[i] == 3
        n.right = read(val, kind, pos)
    return n`,python:`from prelude import *


def rebuild(val, kind):
    pos = [0]
    return read(val, kind, pos)


def read(val, kind, pos):
    i = pos[0]
    pos[0] += 1
    n = TreeNode(val[i])
    if kind[i] == 1 or kind[i] == 3:
        n.left = read(val, kind, pos)
    if kind[i] == 2 or kind[i] == 3:
        n.right = read(val, kind, pos)
    return n
`,cpp:`TreeNode* read(vector<int>& val, vector<int>& kind, int& pos) {
    int i = pos;
    pos++;
    TreeNode* n = new TreeNode(val[i]);
    if (kind[i] == 1 || kind[i] == 3) n->left = read(val, kind, pos);
    if (kind[i] == 2 || kind[i] == 3) n->right = read(val, kind, pos);
    return n;
}

TreeNode* rebuild(vector<int>& val, vector<int>& kind) {
    int pos = 0;
    return read(val, kind, pos);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static TreeNode Rebuild(int[] val, int[] kind) {
        int pos = 0;
        return Read(val, kind, ref pos);
    }

    static TreeNode Read(int[] val, int[] kind, ref int pos) {
        int i = pos;
        pos++;
        TreeNode n = new TreeNode(val[i]);
        if (kind[i] == 1 || kind[i] == 3) n.left = Read(val, kind, ref pos);
        if (kind[i] == 2 || kind[i] == 3) n.right = Read(val, kind, ref pos);
        return n;
    }
}
`,c:`static struct TreeNode* newNode(int val) {
    struct TreeNode* n = calloc(1, sizeof(struct TreeNode));
    n->val = val;
    return n;
}

static struct TreeNode* readNode(int* val, int* kind, int* pos) {
    int i = *pos;
    (*pos)++;
    struct TreeNode* n = newNode(val[i]);
    if (kind[i] == 1 || kind[i] == 3) n->left = readNode(val, kind, pos);
    if (kind[i] == 2 || kind[i] == 3) n->right = readNode(val, kind, pos);
    return n;
}

struct TreeNode* rebuild(int* val, int valSize, int* kind, int kindSize) {
    int pos = 0;
    return readNode(val, kind, &pos);
}
`}},n1403:{question:"A tree is written as a text. A node without children is only its number, such as `7`. A node with children is its number and then brackets with the left side, a comma and the right side, such as `7(3,9)`. A missing side is empty: `7(3,)` has only a left child, and `7(,9)` has only a right child.\nBuild the tree and return the root.",limits:`- 1 to 20,000 nodes, values from 0 to 1,000,000
- the text is always correct and has no spaces`,note:`12 has the left child 5 and the right child 3. The 5 has no left child, but it has the right child 8.`,hints:[`Walk over the text with one position that all calls share. What comes first in the text of a tree?`,`After the number there are only two cases: there is a bracket, or there is none.`,`If you stand on a comma or on a closing bracket when a tree should begin, this side is empty.`],solution:`Use one reading position for all calls. The function reads one tree. If it stands on a comma or on a closing bracket, the side is empty, so return none and don’t move. If not, read all digits of the number. If an opening bracket follows, go past it, read the left side, go past the comma, read the right side, and go past the closing bracket. Each sign is read once: time O(length of the text), memory O(h).`,tests:{sig:`TreeNode fromText(String text)`,tests:[[[`12(5(,8),3)`],`[12,5,3,null,8]`],[[`4`],`[4]`],[[`3`],`[3]`],[[`0(2,2)`],`[0,2,2]`],[[`0(3(,4(0,)),0)`],`[0,3,0,null,4,null,null,0]`],[[`4(2(3,3),1(2,))`],`[4,2,1,3,3,2]`],[[`5(3(1(3(3,),),2),4(,5))`],`[5,3,4,1,2,null,5,3,null,null,null,null,null,3]`],[[`7(2(8(,0(8,6)),3(0,)),8(,7))`],`[7,2,8,8,3,null,7,null,0,0,null,null,null,8,6]`],[[`1(1(7(,0),9(9,)),9(2(10,9),9(8,)))`],`[1,1,9,7,9,2,9,null,0,9,null,10,9,8]`],[[`3(2(6,2),0(1(7,),6(6,11(2(10(2,),),3))))`],`[3,2,0,6,2,1,6,null,null,null,null,7,null,6,11,null,null,null,null,2,3,10,null,null,null,2]`],[[`1(13(5(5(5(5,),),),15),9(6(,0),1(4(4,10(10,)),13)))`],`[1,13,9,5,15,6,1,5,null,null,null,null,0,4,13,5,null,null,null,4,10,null,null,5,null,null,null,10]`]],seed:403,speed:`#237674:8d614b0f`},answers:{java:`import java.util.*;

class Solution {
    static TreeNode fromText(String text) {
        int[] pos = {0};
        return read(text, pos);
    }

    static TreeNode read(String text, int[] pos) {
        char c = text.charAt(pos[0]);
        if (c == ',' || c == ')') return null;
        int number = 0;
        while (pos[0] < text.length() && text.charAt(pos[0]) >= '0' && text.charAt(pos[0]) <= '9') {
            number = number * 10 + (text.charAt(pos[0]) - '0');
            pos[0]++;
        }
        TreeNode n = new TreeNode(number);
        if (pos[0] < text.length() && text.charAt(pos[0]) == '(') {
            pos[0]++;
            n.left = read(text, pos);
            pos[0]++;
            n.right = read(text, pos);
            pos[0]++;
        }
        return n;
    }
}
`,pseudo:`function fromText(text)
    pos = [0]
    return read(text, pos)

function read(text, pos)
    c = text[pos[0]]
    if c == ',' or c == ')'
        return none
    number = 0
    while pos[0] < length(text) and text[pos[0]] >= '0' and text[pos[0]] <= '9'
        number = number * 10 + text[pos[0]] - '0'
        pos[0] = pos[0] + 1
    n = new TreeNode(number)
    if pos[0] < length(text) and text[pos[0]] == '('
        pos[0] = pos[0] + 1
        n.left = read(text, pos)
        pos[0] = pos[0] + 1
        n.right = read(text, pos)
        pos[0] = pos[0] + 1
    return n`,python:`from prelude import *


def from_text(text):
    pos = [0]
    return read(text, pos)


def read(text, pos):
    c = text[pos[0]]
    if c == "," or c == ")":
        return None
    number = 0
    while pos[0] < len(text) and text[pos[0]] >= "0" and text[pos[0]] <= "9":
        number = number * 10 + ord(text[pos[0]]) - ord("0")
        pos[0] += 1
    n = TreeNode(number)
    if pos[0] < len(text) and text[pos[0]] == "(":
        pos[0] += 1
        n.left = read(text, pos)
        pos[0] += 1
        n.right = read(text, pos)
        pos[0] += 1
    return n
`,cpp:`TreeNode* read(const string& text, int& pos) {
    char c = text[pos];
    if (c == ',' || c == ')') return nullptr;
    int number = 0;
    while (pos < (int) text.size() && text[pos] >= '0' && text[pos] <= '9') {
        number = number * 10 + (text[pos] - '0');
        pos++;
    }
    TreeNode* n = new TreeNode(number);
    if (pos < (int) text.size() && text[pos] == '(') {
        pos++;
        n->left = read(text, pos);
        pos++;
        n->right = read(text, pos);
        pos++;
    }
    return n;
}

TreeNode* fromText(string text) {
    int pos = 0;
    return read(text, pos);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static TreeNode FromText(string text) {
        int pos = 0;
        return Read(text, ref pos);
    }

    static TreeNode Read(string text, ref int pos) {
        char c = text[pos];
        if (c == ',' || c == ')') return null;
        int number = 0;
        while (pos < text.Length && text[pos] >= '0' && text[pos] <= '9') {
            number = number * 10 + (text[pos] - '0');
            pos++;
        }
        TreeNode n = new TreeNode(number);
        if (pos < text.Length && text[pos] == '(') {
            pos++;
            n.left = Read(text, ref pos);
            pos++;
            n.right = Read(text, ref pos);
            pos++;
        }
        return n;
    }
}
`,c:`static struct TreeNode* newNode(int val) {
    struct TreeNode* n = calloc(1, sizeof(struct TreeNode));
    n->val = val;
    return n;
}

static struct TreeNode* readTree(char* text, int* pos) {
    char c = text[*pos];
    if (c == ',' || c == ')') return NULL;
    int number = 0;
    while (text[*pos] >= '0' && text[*pos] <= '9') {
        number = number * 10 + (text[*pos] - '0');
        (*pos)++;
    }
    struct TreeNode* n = newNode(number);
    if (text[*pos] == '(') {
        (*pos)++;
        n->left = readTree(text, pos);
        (*pos)++;
        n->right = readTree(text, pos);
        (*pos)++;
    }
    return n;
}

struct TreeNode* fromText(char* text) {
    int pos = 0;
    return readTree(text, &pos);
}
`}},n1404:{question:`A file holds several trees, one directly after the other. Each tree is saved in the order "node, left side, right side", and -1 stands for an empty place. There is no sign between two trees.
Return the depth of each tree, in the order of the file. The depth is the number of nodes on the longest way from the root down.`,limits:`- 3 to 100,001 numbers from -1 to 1,000,000, at least one tree
- the file is always correct, and no tree is empty`,note:`The first tree has the root 4 with the children 2 and 6, and the 6 has the child 7. It is finished after nine numbers, and its depth is 3. The second tree is only the 5, with depth 1.`,hints:[`How do you know that a tree is finished? Think of the function that reads one tree.`,`Do you really have to build the trees? What does the function have to return?`,`Read one tree after the other with one shared position, until the end of the file.`],solution:`Use one reading position for all calls. The function reads one tree and returns its depth. It reads one number. If this is -1, the depth is 0. If not, it reads the left side and then the right side, and returns 1 + the larger depth. When the first call comes back, the position stands exactly at the start of the next tree. So repeat this until the end of the file. No tree must be built. Time O(n), memory O(h).`,tests:{sig:`List<Integer> depths(int[] file)`,tests:[[[[4,2,-1,-1,6,7,-1,-1,-1,5,-1,-1]],`[3,1]`],[[[1,-1,-1,1,-1,-1]],`[1,1]`],[[[2,-1,-1]],`[1]`],[[[0,-1,1,1,-1,-1,-1]],`[3]`],[[[2,2,4,-1,2,-1,-1,-1,-1,4,-1,-1]],`[4,1]`],[[[1,5,3,-1,-1,-1,0,-1,0,-1,-1,5,-1,-1]],`[3,1]`],[[[2,2,-1,4,-1,-1,3,6,3,-1,-1,0,-1,-1,-1,2,-1,-1]],`[4,1]`],[[[5,-1,-1,4,8,-1,7,0,-1,-1,-1,-1,7,-1,1,-1,-1,6,-1,-1,3,-1,3,-1,-1]],`[1,4,2,1,2]`],[[[2,-1,10,-1,-1,8,-1,-1,8,9,-1,-1,-1,0,7,-1,4,-1,2,-1,-1,9,2,-1,3,-1,-1,-1]],`[2,1,2,4]`],[[[11,2,-1,5,-1,-1,6,3,-1,-1,-1,3,1,-1,-1,11,4,9,-1,-1,-1,8,-1,-1,7,-1,-1,2,-1,4,-1,-1]],`[3,4,1,2]`],[[[14,0,-1,13,-1,-1,-1,1,10,4,-1,-1,-1,2,-1,7,-1,-1,2,-1,0,-1,-1,14,5,-1,-1,0,6,5,7,-1,-1,-1,-1,-1]],`[3,3,2,5]`]],seed:404,speed:`#76:b9c74b5`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> depths(int[] file) {
        List<Integer> answer = new ArrayList<>();
        int[] pos = {0};
        while (pos[0] < file.length) answer.add(read(file, pos));
        return answer;
    }

    static int read(int[] file, int[] pos) {
        int value = file[pos[0]];
        pos[0]++;
        if (value == -1) return 0;
        int left = read(file, pos);
        int right = read(file, pos);
        return 1 + Math.max(left, right);
    }
}
`,pseudo:`function depths(file)
    answer = new list
    pos = [0]
    while pos[0] < length(file)
        answer.add(read(file, pos))
    return answer

function read(file, pos)
    value = file[pos[0]]
    pos[0] = pos[0] + 1
    if value == -1
        return 0
    left = read(file, pos)
    right = read(file, pos)
    return 1 + max(left, right)`,python:`from prelude import *


def depths(file):
    answer = []
    pos = [0]
    while pos[0] < len(file):
        answer.append(read(file, pos))
    return answer


def read(file, pos):
    value = file[pos[0]]
    pos[0] += 1
    if value == -1:
        return 0
    left = read(file, pos)
    right = read(file, pos)
    return 1 + max(left, right)
`,cpp:`int read(vector<int>& file, int& pos) {
    int value = file[pos];
    pos++;
    if (value == -1) return 0;
    int left = read(file, pos);
    int right = read(file, pos);
    return 1 + max(left, right);
}

vector<int> depths(vector<int>& file) {
    vector<int> answer;
    int pos = 0;
    while (pos < (int) file.size()) answer.push_back(read(file, pos));
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Depths(int[] file) {
        List<int> answer = new List<int>();
        int pos = 0;
        while (pos < file.Length) answer.Add(Read(file, ref pos));
        return answer;
    }

    static int Read(int[] file, ref int pos) {
        int value = file[pos];
        pos++;
        if (value == -1) return 0;
        int left = Read(file, ref pos);
        int right = Read(file, ref pos);
        return 1 + Math.Max(left, right);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static int read(int* file, int* pos) {
    int value = file[*pos];
    (*pos)++;
    if (value == -1) return 0;
    int left = read(file, pos);
    int right = read(file, pos);
    return 1 + max(left, right);
}

int* depths(int* file, int fileSize, int* returnSize) {
    List answer = {0};
    int pos = 0;
    while (pos < fileSize) list_add(&answer, read(file, &pos));
    *returnSize = answer.last;
    return answer.data;
}
`}}};export{e as default};