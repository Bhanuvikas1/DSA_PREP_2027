var e={n1391:{question:"A shop keeps its article numbers in a binary search tree. To find a number, you start at the top and go left or right, until you find it or until there is no node any more. Each node that you compare with is **one look**.\n`search` holds the numbers that the customers ask for. Some of them are not in the tree. Return the number of looks for all of them together.",limits:`- 1 to 50,000 nodes, all different, from 1 to 1,000,000
- 1 to 1,000 numbers to search`,note:`For 6 you look at 8, 3 and 6. For 12 you look at 8 and 12. For 9 you look at 8 and 12, and then there is nothing on the left. That is 3 + 2 + 2 = 7.`,hints:[`At a node there are three cases: found, go left, or go right. When do you go left?`,`You don’t need to visit both sides. A simple loop is enough.`,`Count each node that you stand on. Also count if the number is not found at the end.`],solution:`For each number, start at the root. Count one look for each node. If the value is the number, stop. If the number is smaller, go left, and if not, go right. Stop when there is no node. Each search follows only one way down, so it needs at most h looks, where h is the height. Time O(q × h) for q numbers, memory O(1).`,tests:{sig:`int looks(TreeNode root, int[] search)`,tests:[[[[`8`,`3`,`12`,`1`,`6`,`null`,`15`],[6,12,9]],`7`],[[[`4`],[4,5]],`2`],[[[`25`],[18,4,12]],`3`],[[[`1`,`null`,`19`,`null`,`29`],[7,28,13]],`7`],[[[`28`,`2`,`29`,`null`,`25`,`null`,`null`,`null`,`27`],[29,2,28]],`5`],[[[`23`,`11`,`26`,`1`,`17`,`null`,`null`,`null`,`null`,`14`],[7,12,14]],`11`],[[[`17`,`5`,`30`,`null`,`9`,`20`,`null`,`8`,`null`,`null`,`28`,`null`,`null`,`25`],[8,3,22]],`11`],[[[`13`,`8`,`18`,`4`,`null`,`15`,`27`,`null`,`null`,`null`,`null`,`26`,`29`,`21`,`null`,`null`,`30`],[26,19,24]],`14`],[[[`20`,`2`,`29`,`1`,`14`,`21`,`30`,`null`,`null`,`9`,`19`,`null`,`null`,`null`,`null`,`3`,`null`,`null`,`null`,`null`,`6`,`5`],[6,19,13]],`14`],[[`19.11.26.9.12.23.30.3.10.null.18.null.24.27.null.null.null.null.null.15.null.null.null.null.null.13`.split(`.`),[5,29,2]],`12`],[[`17.5.23.1.14.21.27.null.2.9.15.null.null.null.null.null.null.6.10.null.16.null.7.null.13.null.null.null.8`.split(`.`),[6,19,18]],`11`]],seed:391,speed:`16730`},answers:{java:`import java.util.*;

class Solution {
    static int looks(TreeNode root, int[] search) {
        int count = 0;
        for (int x : search) {
            TreeNode n = root;
            while (n != null) {
                count++;
                if (n.val == x) break;
                if (x < n.val) n = n.left;
                else n = n.right;
            }
        }
        return count;
    }
}
`,pseudo:`function looks(root, search)
    count = 0
    for each x in search
        n = root
        while n is not none
            count = count + 1
            if n.val == x
                break
            if x < n.val
                n = n.left
            else
                n = n.right
    return count`,python:`from prelude import *


def looks(root, search):
    count = 0
    for x in search:
        n = root
        while n is not None:
            count += 1
            if n.val == x:
                break
            if x < n.val:
                n = n.left
            else:
                n = n.right
    return count
`,cpp:`int looks(TreeNode* root, vector<int>& search) {
    int count = 0;
    for (int x : search) {
        TreeNode* n = root;
        while (n != nullptr) {
            count++;
            if (n->val == x) break;
            if (x < n->val) n = n->left;
            else n = n->right;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Looks(TreeNode root, int[] search) {
        int count = 0;
        foreach (int x in search) {
            TreeNode n = root;
            while (n != null) {
                count++;
                if (n.val == x) break;
                if (x < n.val) n = n.left;
                else n = n.right;
            }
        }
        return count;
    }
}
`,c:`int looks(struct TreeNode* root, int* search, int searchSize) {
    int count = 0;
    for (int i = 0; i < searchSize; i++) {
        int x = search[i];
        struct TreeNode* n = root;
        while (n != NULL) {
            count++;
            if (n->val == x) break;
            if (x < n->val) n = n->left;
            else n = n->right;
        }
    }
    return count;
}
`}},n1392:{question:`A hotel keeps the numbers of its used rooms in a binary search tree. A **hole** is the free space between two used rooms that follow each other. Between 4 and 9 there are 4 free rooms: 5, 6, 7 and 8.
Return the largest number of free rooms in one hole. If there is only one used room, return 0. Do it without copying all numbers into a list.`,limits:`- 1 to 50,000 nodes, all different, from 1 to 1,000,000`,note:`In order, the rooms are 1, 4, 9, 14, 20, 23. The holes have 2, 4, 4, 5 and 2 free rooms. The largest one is between 14 and 20.`,hints:[`In which order must you visit the nodes, so that the numbers go up?`,`Left side, then the node, then the right side. What must you remember from the node before?`,`Keep the last number in a shared variable. The first number has no number before it.`],solution:`Visit the tree in order: left side, node, right side. In a binary search tree, this gives the numbers from small to large. So the number before the current one is always the last one that you visited. Keep it in a shared variable. The hole has current - last - 1 rooms. Keep the largest one. Time O(n), memory O(h).`,tests:{sig:`int largestHole(TreeNode root)`,tests:[[[[`14`,`4`,`20`,`1`,`9`,`null`,`23`]],`5`],[[[`5`,`4`]],`0`],[[[`36`]],`0`],[[[`14`,`null`,`18`,`null`,`30`]],`11`],[[[`10`,`7`,`20`,`null`,`null`,`17`,`33`]],`12`],[[[`11`,`2`,`34`,`null`,`null`,`13`,`38`,`null`,`25`]],`11`],[[[`16`,`9`,`25`,`5`,`14`,`21`,`27`,`null`,`6`]],`4`],[[[`20`,`10`,`22`,`4`,`19`,`null`,`30`,`3`,`null`,`17`,`null`,`null`,`40`,`null`,`null`,`null`,`null`,`34`]],`7`],[[[`23`,`21`,`38`,`15`,`22`,`35`,`40`,`2`,`null`,`null`,`null`,`28`,`null`,`null`,`null`,`null`,`6`,`24`,`null`,`null`,`13`]],`6`],[[[`14`,`1`,`19`,`null`,`10`,`16`,`34`,`9`,`null`,`15`,`null`,`26`,`39`,`7`,`null`,`null`,`null`,`21`,`31`,`null`,`null`,`null`,`null`,`null`,`22`]],`5`],[[`15.13.25.3.null.20.32.null.8.18.21.27.36.null.null.null.null.null.null.26.30.33.39.null.null.null.null.null.35`.split(`.`)],`4`]],seed:392,speed:`175`},answers:{java:`import java.util.*;

class Solution {
    static int largestHole(TreeNode root) {
        int[] last = {-1};
        int[] best = {0};
        walk(root, last, best);
        return best[0];
    }

    static void walk(TreeNode n, int[] last, int[] best) {
        if (n == null) return;
        walk(n.left, last, best);
        if (last[0] >= 0) best[0] = Math.max(best[0], n.val - last[0] - 1);
        last[0] = n.val;
        walk(n.right, last, best);
    }
}
`,pseudo:`function largestHole(root)
    last = [-1]
    best = [0]
    walk(root, last, best)
    return best[0]

function walk(n, last, best)
    if n is none
        return
    walk(n.left, last, best)
    if last[0] >= 0
        best[0] = max(best[0], n.val - last[0] - 1)
    last[0] = n.val
    walk(n.right, last, best)`,python:`from prelude import *


def largest_hole(root):
    last = [-1]
    best = [0]
    walk(root, last, best)
    return best[0]


def walk(n, last, best):
    if n is None:
        return
    walk(n.left, last, best)
    if last[0] >= 0:
        best[0] = max(best[0], n.val - last[0] - 1)
    last[0] = n.val
    walk(n.right, last, best)
`,cpp:`void walk(TreeNode* n, int& last, int& best) {
    if (n == nullptr) return;
    walk(n->left, last, best);
    if (last >= 0) best = max(best, n->val - last - 1);
    last = n->val;
    walk(n->right, last, best);
}

int largestHole(TreeNode* root) {
    int last = -1;
    int best = 0;
    walk(root, last, best);
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestHole(TreeNode root) {
        int last = -1;
        int best = 0;
        Walk(root, ref last, ref best);
        return best;
    }

    static void Walk(TreeNode n, ref int last, ref int best) {
        if (n == null) return;
        Walk(n.left, ref last, ref best);
        if (last >= 0) best = Math.Max(best, n.val - last - 1);
        last = n.val;
        Walk(n.right, ref last, ref best);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static void walk(struct TreeNode* n, int* last, int* best) {
    if (n == NULL) return;
    walk(n->left, last, best);
    if (*last >= 0) *best = max(*best, n->val - *last - 1);
    *last = n->val;
    walk(n->right, last, best);
}

int largestHole(struct TreeNode* root) {
    int last = -1;
    int best = 0;
    walk(root, &last, &best);
    return best;
}
`}},n1393:{question:"The times of all buses of a day are stored in a binary search tree, as minutes after midnight or later. You come to the stop at minute `now`.\nReturn the times of the next `k` buses, in order. A bus that leaves exactly at `now` counts. If there are fewer than k, return all of them.\nThe tree is large and k is small, so don’t visit the whole tree.",limits:`- 1 to 50,000 nodes, all different, from 0 to 1,000,000
- now from 0 to 1,000,000, k from 1 to 1,000`,note:`The buses from minute 30 on are 35, 50, 60, 70 and 90. The next three are 35, 50 and 60.`,hints:[`The order "left, node, right" gives the times from small to large. Which parts can you leave out?`,`If a time is before now, everything on its left is also before now.`,`Walk down with your own stack. Put a node on it only if its time is not before now. The top of the stack is then the next bus.`],solution:`Use your own stack. Walk down from the root. If a time is not before now, put the node on the stack and go left, because there may be earlier ones that still fit. If it is before now, skip it and its whole left side, and go right. When you can’t go on, the top of the stack is the next bus. Take it, and then do the same with its right side. Stop after k buses. Time O(h + k), memory O(h).`,tests:{sig:`List<Integer> nextBuses(TreeNode root, int now, int k)`,tests:[[[[`50`,`20`,`70`,`10`,`35`,`60`,`90`],30,3],`[35,50,60]`],[[[`5`],6,2],`[]`],[[[`21`,`null`,`35`,`33`],6,2],`[21,33]`],[[[`31`,`21`,`38`,`9`,`22`],17,4],`[21,22,31,38]`],[[[`32`,`24`,`35`,`3`,`31`,`33`,`39`],1,1],`[3]`],[[[`8`,`0`,`29`,`null`,`5`,`21`,`36`,`null`,`null`,`null`,`null`,`null`,`40`,`39`],0,2],`[0,5]`],[[[`26`,`17`,`30`,`14`,`null`,`27`,`34`,`13`,`null`,`null`,`null`,`31`,`39`,`null`,`null`,`null`,`33`],21,2],`[26,27]`],[[[`24`,`8`,`33`,`6`,`19`,`28`,`37`,`5`,`7`,`11`,`null`,`null`,`null`,`36`,`40`],23,2],`[24,28]`],[[`11.10.33.0.null.23.40.null.3.19.28.37.null.null.7.null.null.24.null.null.38.null.null.null.null.null.39`.split(`.`),22,1],`[23]`],[[[`22`,`20`,`38`,`16`,`21`,`33`,`40`,`4`,`18`,`null`,`null`,`31`,`36`,`null`,`null`,`3`,`14`,`null`,`null`,`25`,`null`,`null`,`37`,`0`],2,5],`[3,4,14,16,18]`],[[`9.2.21.1.3.12.31.null.null.null.5.10.19.29.39.4.null.null.null.15.null.26.null.33.null.null.null.13.null.25`.split(`.`),3,2],`[3,4]`]],seed:393,speed:`#7001:d453c073`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> nextBuses(TreeNode root, int now, int k) {
        List<Integer> answer = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode n = root;
        while (answer.size() < k && (n != null || !stack.isEmpty())) {
            if (n == null) {
                TreeNode bus = stack.pop();
                answer.add(bus.val);
                n = bus.right;
            } else if (n.val >= now) {
                stack.push(n);
                n = n.left;
            } else {
                n = n.right;
            }
        }
        return answer;
    }
}
`,pseudo:`function nextBuses(root, now, k)
    answer = new list
    stack = new stack
    n = root
    while size(answer) < k and (n is not none or stack is not empty)
        if n is none
            bus = stack.pop()
            answer.add(bus.val)
            n = bus.right
        else if n.val >= now
            stack.push(n)
            n = n.left
        else
            n = n.right
    return answer`,python:`from prelude import *


def next_buses(root, now, k):
    answer = []
    stack = []
    n = root
    while len(answer) < k and (n is not None or stack):
        if n is None:
            bus = stack.pop()
            answer.append(bus.val)
            n = bus.right
        elif n.val >= now:
            stack.append(n)
            n = n.left
        else:
            n = n.right
    return answer
`,cpp:`vector<int> nextBuses(TreeNode* root, int now, int k) {
    vector<int> answer;
    stack<TreeNode*> stack;
    TreeNode* n = root;
    while ((int) answer.size() < k && (n != nullptr || !stack.empty())) {
        if (n == nullptr) {
            TreeNode* bus = stack.top();
            stack.pop();
            answer.push_back(bus->val);
            n = bus->right;
        } else if (n->val >= now) {
            stack.push(n);
            n = n->left;
        } else {
            n = n->right;
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> NextBuses(TreeNode root, int now, int k) {
        List<int> answer = new List<int>();
        Stack<TreeNode> stack = new Stack<TreeNode>();
        TreeNode n = root;
        while (answer.Count < k && (n != null || stack.Count > 0)) {
            if (n == null) {
                TreeNode bus = stack.Pop();
                answer.Add(bus.val);
                n = bus.right;
            } else if (n.val >= now) {
                stack.Push(n);
                n = n.left;
            } else {
                n = n.right;
            }
        }
        return answer;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

typedef struct { struct TreeNode** data; int first, last, room; } NodeList;     // a list that grows

static void node_add(NodeList* list, struct TreeNode* x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(struct TreeNode*));
    }
    list->data[list->last++] = x;
}

int* nextBuses(struct TreeNode* root, int now, int k, int* returnSize) {
    List answer = {0};
    NodeList stack = {0};
    struct TreeNode* n = root;
    while (answer.last < k && (n != NULL || stack.last > 0)) {
        if (n == NULL) {
            struct TreeNode* bus = stack.data[--stack.last];
            list_add(&answer, bus->val);
            n = bus->right;
        } else if (n->val >= now) {
            node_add(&stack, n);
            n = n->left;
        } else {
            n = n->right;
        }
    }
    *returnSize = answer.last;
    return answer.data;
}
`}},n1394:{question:"A binary search tree holds prices, and all of them are different. You want to change the price `x`, which is in the tree. Only the number in its node changes. The tree must stay a correct binary search tree, without equal prices.\nA price is a whole number from 1 to 1,000,000. Return **how many different prices** are possible in this node. The old price counts too.",limits:`- 1 to 50,000 nodes, all different, from 1 to 1,000,000`,note:`The node 8 has the 3 on its left. On its right, the smallest price is 12. So the new price must be between 3 and 12: 4, 5, 6, 7, 8, 9, 10 or 11. These are 8 prices.`,hints:[`In sorted order, which two prices are the borders for x?`,`On the way down from the root, each step gives you a border: going right gives a lower one, and going left gives an upper one.`,`If the node has a left side, the largest price in it is a closer lower border. And on the right side?`],solution:`The new price must lie between the price before x and the price after x in sorted order. Walk down from the root to x. When you go right, the node that you leave is a new lower border. When you go left, it is a new upper border. At x, if there is a left side, its largest price is an even closer lower border: go left once, and then right as far as possible. The same for the right side, the other way round. Without a border, use 0 and 1,000,001. The answer is upper - lower - 1. Time O(h), memory O(1).`,tests:{sig:`int possiblePrices(TreeNode root, int x)`,tests:[[[[`20`,`8`,`30`,`3`,`15`,`null`,`40`,`null`,`null`,`12`],8],`8`],[[[`7`],7],`1000000`],[[[`48`],48],`1000000`],[[[`16`,`null`,`55`,`49`],55],`999951`],[[[`36`,`33`,`44`,`29`,`34`],29],`32`],[[[`7`,`6`,`44`,`null`,`null`,`8`,`46`,`null`,`35`],44],`10`],[[[`24`,`21`,`47`,`null`,`null`,`35`,`49`,`28`,`44`,`null`,`null`,`null`,`null`,`null`,`46`],28],`10`],[[[`31`,`19`,`49`,`2`,`22`,`32`,`56`,`null`,`13`,`null`,`null`,`null`,`37`,`null`,`60`],13],`16`],[[[`33`,`25`,`47`,`19`,`28`,`34`,`50`,`8`,`22`,`null`,`null`,`null`,`null`,`null`,`57`,`null`,`18`,`20`],28],`7`],[[[`17`,`6`,`55`,`3`,`14`,`40`,`57`,`2`,`null`,`null`,`16`,`34`,`52`,`null`,`null`,`1`,`null`,`null`,`null`,`25`,`null`,`45`],6],`10`],[[[`34`,`7`,`57`,`2`,`25`,`43`,`59`,`null`,`6`,`20`,`26`,`41`,`55`,`null`,`null`,`null`,`null`,`13`,`null`,`null`,`31`,`37`,`null`,`53`],20],`11`]],seed:394,speed:`45`},answers:{java:`import java.util.*;

class Solution {
    static int possiblePrices(TreeNode root, int x) {
        int low = 0;
        int high = 1000001;
        TreeNode n = root;
        while (n.val != x) {
            if (x > n.val) {
                low = n.val;
                n = n.right;
            } else {
                high = n.val;
                n = n.left;
            }
        }
        TreeNode l = n.left;
        while (l != null) {
            low = l.val;
            l = l.right;
        }
        TreeNode r = n.right;
        while (r != null) {
            high = r.val;
            r = r.left;
        }
        return high - low - 1;
    }
}
`,pseudo:`function possiblePrices(root, x)
    low = 0
    high = 1000001
    n = root
    while n.val != x
        if x > n.val
            low = n.val
            n = n.right
        else
            high = n.val
            n = n.left
    l = n.left
    while l is not none
        low = l.val
        l = l.right
    r = n.right
    while r is not none
        high = r.val
        r = r.left
    return high - low - 1`,python:`from prelude import *


def possible_prices(root, x):
    low = 0
    high = 1000001
    n = root
    while n.val != x:
        if x > n.val:
            low = n.val
            n = n.right
        else:
            high = n.val
            n = n.left
    l = n.left
    while l is not None:
        low = l.val
        l = l.right
    r = n.right
    while r is not None:
        high = r.val
        r = r.left
    return high - low - 1
`,cpp:`int possiblePrices(TreeNode* root, int x) {
    int low = 0;
    int high = 1000001;
    TreeNode* n = root;
    while (n->val != x) {
        if (x > n->val) {
            low = n->val;
            n = n->right;
        } else {
            high = n->val;
            n = n->left;
        }
    }
    TreeNode* l = n->left;
    while (l != nullptr) {
        low = l->val;
        l = l->right;
    }
    TreeNode* r = n->right;
    while (r != nullptr) {
        high = r->val;
        r = r->left;
    }
    return high - low - 1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PossiblePrices(TreeNode root, int x) {
        int low = 0;
        int high = 1000001;
        TreeNode n = root;
        while (n.val != x) {
            if (x > n.val) {
                low = n.val;
                n = n.right;
            } else {
                high = n.val;
                n = n.left;
            }
        }
        TreeNode l = n.left;
        while (l != null) {
            low = l.val;
            l = l.right;
        }
        TreeNode r = n.right;
        while (r != null) {
            high = r.val;
            r = r.left;
        }
        return high - low - 1;
    }
}
`,c:`int possiblePrices(struct TreeNode* root, int x) {
    int low = 0;
    int high = 1000001;
    struct TreeNode* n = root;
    while (n->val != x) {
        if (x > n->val) {
            low = n->val;
            n = n->right;
        } else {
            high = n->val;
            n = n->left;
        }
    }
    struct TreeNode* l = n->left;
    while (l != NULL) {
        low = l->val;
        l = l->right;
    }
    struct TreeNode* r = n->right;
    while (r != NULL) {
        high = r->val;
        r = r->left;
    }
    return high - low - 1;
}
`}}};export{e as default};