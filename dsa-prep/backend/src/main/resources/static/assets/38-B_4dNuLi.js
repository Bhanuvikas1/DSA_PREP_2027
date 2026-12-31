var e={n1381:{question:"The huts on a mountain are connected like a binary tree, with one hut at the top. All values are different. Each step **up** takes `up` minutes, and each step **down** takes `down` minutes.\nReturn the number of minutes for the way from hut `a` to hut `b`. Both are in the tree.",limits:`- 1 to 50,000 huts, all values are different
- up and down from 1 to 1,000`,note:`From 6 you go up to 5 and up to 3. Then you go down to 1 and down to 8. That is 2 × 10 + 2 × 4 = 28 minutes.`,hints:[`The way first goes only up, and then only down. Where does it turn?`,`The turning point is the lowest hut that has both a and b below it, or is one of them.`,`When you know this hut, you need only two numbers: how many steps is a below it, and how many is b?`],solution:`First find the hut where the way turns. Ask the left side and the right side: "Do you have a or b?" The first hut that hears yes from both sides, or is itself one of the two, is the turning point. Then count the steps from there to a, and from there to b. The answer is steps to a × up + steps to b × down. Time O(n), memory O(h).`,tests:{sig:`int travelTime(TreeNode root, int a, int b, int up, int down)`,tests:[[[[`3`,`5`,`1`,`6`,`2`,`null`,`8`],6,8,10,4],`28`],[[[`1`,`2`],1,2,9,5],`5`],[[[`1`],1,1,1,2],`0`],[[[`3`,`2`,`1`],3,2,7,5],`5`],[[[`5`,`2`,`null`,`4`,`3`,`1`],3,4,1,4],`5`],[[[`3`,`null`,`4`,`2`,`1`,`6`,`null`,`5`],3,2,5,9],`18`],[[[`6`,`null`,`2`,`3`,`null`,`1`,`4`,`5`,`7`,`8`],7,6,1,9],`4`],[[[`4`,`9`,`6`,`2`,`5`,`3`,`8`,`null`,`null`,`7`,`1`,`10`],9,7,7,3],`6`],[[[`3`,`1`,`null`,`null`,`5`,`7`,`null`,`9`,`12`,`8`,`2`,`10`,`null`,`4`,`null`,`null`,`6`,`11`],8,6,3,3],`9`],[[[`14`,`7`,`5`,`null`,`13`,`null`,`null`,`12`,`4`,`null`,`11`,`10`,`9`,`2`,`6`,`8`,`1`,`3`],12,13,6,5],`6`],[[[`1`,`11`,`10`,`12`,`4`,`null`,`null`,`9`,`2`,`13`,`null`,`null`,`null`,`16`,`14`,`5`,`6`,`3`,`8`,`null`,`null`,`15`,`7`],16,14,8,7],`15`]],seed:381,speed:`193`},answers:{java:`import java.util.*;

class Solution {
    static int travelTime(TreeNode root, int a, int b, int up, int down) {
        TreeNode top = meet(root, a, b);
        return steps(top, a) * up + steps(top, b) * down;
    }

    static TreeNode meet(TreeNode n, int a, int b) {
        if (n == null || n.val == a || n.val == b) return n;
        TreeNode l = meet(n.left, a, b);
        TreeNode r = meet(n.right, a, b);
        if (l != null && r != null) return n;
        return l != null ? l : r;
    }

    static int steps(TreeNode n, int x) {
        if (n == null) return -1;
        if (n.val == x) return 0;
        int s = steps(n.left, x);
        if (s < 0) s = steps(n.right, x);
        return s < 0 ? -1 : s + 1;
    }
}
`,pseudo:`function travelTime(root, a, b, up, down)
    top = meet(root, a, b)
    return steps(top, a) * up + steps(top, b) * down

function meet(n, a, b)
    if n is none or n.val == a or n.val == b
        return n
    l = meet(n.left, a, b)
    r = meet(n.right, a, b)
    if l is not none and r is not none
        return n
    return l if l is not none else r

function steps(n, x)
    if n is none
        return -1
    if n.val == x
        return 0
    s = steps(n.left, x)
    if s < 0
        s = steps(n.right, x)
    return -1 if s < 0 else s + 1`,python:`from prelude import *


def travel_time(root, a, b, up, down):
    top = meet(root, a, b)
    return steps(top, a) * up + steps(top, b) * down


def meet(n, a, b):
    if n is None or n.val == a or n.val == b:
        return n
    l = meet(n.left, a, b)
    r = meet(n.right, a, b)
    if l is not None and r is not None:
        return n
    return l if l is not None else r


def steps(n, x):
    if n is None:
        return -1
    if n.val == x:
        return 0
    s = steps(n.left, x)
    if s < 0:
        s = steps(n.right, x)
    return -1 if s < 0 else s + 1
`,cpp:`TreeNode* meet(TreeNode* n, int a, int b) {
    if (n == nullptr || n->val == a || n->val == b) return n;
    TreeNode* l = meet(n->left, a, b);
    TreeNode* r = meet(n->right, a, b);
    if (l != nullptr && r != nullptr) return n;
    return l != nullptr ? l : r;
}

int steps(TreeNode* n, int x) {
    if (n == nullptr) return -1;
    if (n->val == x) return 0;
    int s = steps(n->left, x);
    if (s < 0) s = steps(n->right, x);
    return s < 0 ? -1 : s + 1;
}

int travelTime(TreeNode* root, int a, int b, int up, int down) {
    TreeNode* top = meet(root, a, b);
    return steps(top, a) * up + steps(top, b) * down;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TravelTime(TreeNode root, int a, int b, int up, int down) {
        TreeNode top = Meet(root, a, b);
        return Steps(top, a) * up + Steps(top, b) * down;
    }

    static TreeNode Meet(TreeNode n, int a, int b) {
        if (n == null || n.val == a || n.val == b) return n;
        TreeNode l = Meet(n.left, a, b);
        TreeNode r = Meet(n.right, a, b);
        if (l != null && r != null) return n;
        return l != null ? l : r;
    }

    static int Steps(TreeNode n, int x) {
        if (n == null) return -1;
        if (n.val == x) return 0;
        int s = Steps(n.left, x);
        if (s < 0) s = Steps(n.right, x);
        return s < 0 ? -1 : s + 1;
    }
}
`,c:`static struct TreeNode* meet(struct TreeNode* n, int a, int b) {
    if (n == NULL || n->val == a || n->val == b) return n;
    struct TreeNode* l = meet(n->left, a, b);
    struct TreeNode* r = meet(n->right, a, b);
    if (l != NULL && r != NULL) return n;
    return l != NULL ? l : r;
}

static int steps(struct TreeNode* n, int x) {
    if (n == NULL) return -1;
    if (n->val == x) return 0;
    int s = steps(n->left, x);
    if (s < 0) s = steps(n->right, x);
    return s < 0 ? -1 : s + 1;
}

int travelTime(struct TreeNode* root, int a, int b, int up, int down) {
    struct TreeNode* top = meet(root, a, b);
    return steps(top, a) * up + steps(top, b) * down;
}
`}},n1382:{question:`Lamps hang on a binary tree. The value is 1 if a lamp is on, and 0 if it is broken. A chain is a way from one lamp to another along the branches, which uses no lamp twice. It can go up first and then down.
Return the largest number of lamps in a chain in which **all** lamps are on. If all lamps are broken, return 0.`,limits:`- 1 to 50,000 lamps, values 0 or 1`,note:`On the left side there is a chain from the bottom up and down again: 1, 1, 1, 1. It has 4 lamps. The chain on the right side has only 2. Both can’t be connected, because the lamp at the top is broken.`,hints:[`A chain can turn at only one lamp, its highest one. Look at one lamp: which chain turns there?`,`What must each side tell you? The longest lit chain that starts at the child and goes only down.`,`A broken lamp tells its parent 0. But the best chain below it still counts, so keep it in a shared number.`],solution:`Let the function return the longest chain that begins at a lamp and only goes down. For a broken lamp it is 0. At each lit lamp, the chain that turns there has left + 1 + right lamps, so compare this with the best one. But return only 1 + the longer side, because a parent can go on into only one side. For a broken lamp, still visit both sides first. Time O(n), memory O(h).`,tests:{sig:`int longestLit(TreeNode root)`,tests:[[[[`0`,`1`,`1`,`1`,`1`,`1`,`null`,`1`]],`4`],[[[`0`]],`0`],[[[`1`,`0`,`null`,`0`]],`1`],[[[`1`,`1`,`1`,`null`,`null`,`1`,`1`]],`4`],[[[`1`,`1`,`1`,`null`,`1`,`1`,`1`,`1`]],`6`],[[[`0`,`1`,`null`,`0`,`0`,`null`,`null`,`null`,`1`,`1`,`1`,`1`]],`4`],[[[`1`,`1`,`0`,`null`,`1`,`null`,`1`,`1`,`1`,`1`,`1`,`1`]],`5`],[[[`1`,`0`,`null`,`1`,`null`,`null`,`0`,`null`,`1`,`1`,`null`,`null`,`1`,`null`,`1`,`1`,`null`,`1`,`1`,`1`]],`7`],[[[`1`,`0`,`1`,`null`,`1`,`1`,`1`,`1`,`1`,`1`,`1`,`1`,`null`,`null`,`0`,`1`,`1`]],`5`],[[[`1`,`null`,`0`,`1`,`1`,`1`,`1`,`1`,`0`,`0`,`1`,`1`,`null`,`1`,`1`,`1`,`0`,`null`,`1`]],`5`],[[`1.0.1.0.null.null.null.0.null.1.0.0.1.null.null.1.1.1.0.0.null.1.0.null.1.null.1`.split(`.`)],`4`]],seed:382,speed:`53`},answers:{java:`import java.util.*;

class Solution {
    static int longestLit(TreeNode root) {
        int[] best = {0};
        down(root, best);
        return best[0];
    }

    static int down(TreeNode n, int[] best) {
        if (n == null) return 0;
        int l = down(n.left, best);
        int r = down(n.right, best);
        if (n.val == 0) return 0;
        best[0] = Math.max(best[0], l + 1 + r);
        return 1 + Math.max(l, r);
    }
}
`,pseudo:`function longestLit(root)
    best = [0]
    down(root, best)
    return best[0]

function down(n, best)
    if n is none
        return 0
    l = down(n.left, best)
    r = down(n.right, best)
    if n.val == 0
        return 0
    best[0] = max(best[0], l + 1 + r)
    return 1 + max(l, r)`,python:`from prelude import *


def longest_lit(root):
    best = [0]
    down(root, best)
    return best[0]


def down(n, best):
    if n is None:
        return 0
    l = down(n.left, best)
    r = down(n.right, best)
    if n.val == 0:
        return 0
    best[0] = max(best[0], l + 1 + r)
    return 1 + max(l, r)
`,cpp:`int down(TreeNode* n, int& best) {
    if (n == nullptr) return 0;
    int l = down(n->left, best);
    int r = down(n->right, best);
    if (n->val == 0) return 0;
    best = max(best, l + 1 + r);
    return 1 + max(l, r);
}

int longestLit(TreeNode* root) {
    int best = 0;
    down(root, best);
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestLit(TreeNode root) {
        int best = 0;
        Down(root, ref best);
        return best;
    }

    static int Down(TreeNode n, ref int best) {
        if (n == null) return 0;
        int l = Down(n.left, ref best);
        int r = Down(n.right, ref best);
        if (n.val == 0) return 0;
        best = Math.Max(best, l + 1 + r);
        return 1 + Math.Max(l, r);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int down(struct TreeNode* n, int* best) {
    if (n == NULL) return 0;
    int l = down(n->left, best);
    int r = down(n->right, best);
    if (n->val == 0) return 0;
    *best = max(*best, l + 1 + r);
    return 1 + max(l, r);
}

int longestLit(struct TreeNode* root) {
    int best = 0;
    down(root, &best);
    return best;
}
`}},n1383:{question:`In a family tree, the value is 1 for a girl and 0 for a boy. A **line** starts at any person and goes only down, from parent to child. It can end at any person. A line needs at least two people.
Return the number of lines with as many girls as boys.`,limits:`- 1 to 50,000 people, values 0 or 1`,note:`The lines with one girl and one boy: the top with each of its two children, and the left child with each of its two children. That is 4. Longer lines with 4 people don’t exist here.`,hints:[`Count +1 for a girl and -1 for a boy. What is the sum of a line that you look for?`,`Think of the way from the top to the current person. For a list you would use running totals and a map.`,`When you go back up from a person, their total must be taken out again. Otherwise another branch sees it.`],solution:`Count +1 for a girl and -1 for a boy. A line is good if its sum is 0. Walk down from the top and keep the running total. A good line ends at the current person for each earlier person on the way with the same total. So keep how often each total appears on the current way, beginning with one time 0 for the empty start. Add this number to the answer, store the own total, visit both sides, and then take the own total out again. Time O(n), memory O(n).`,tests:{sig:`int evenLines(TreeNode root)`,tests:[[[[`1`,`0`,`0`,`1`,`1`,`null`,`0`]],`4`],[[[`1`,`1`]],`0`],[[[`0`,`0`]],`0`],[[[`0`,`1`,`1`,`1`]],`2`],[[[`1`,`null`,`1`,`null`,`1`,`null`,`0`,`null`,`1`,`0`]],`4`],[[[`1`,`1`,`1`,`0`,`null`,`1`,`null`,`0`,`null`,`1`]],`2`],[[[`1`,`null`,`0`,`0`,`1`,`1`,`1`,`null`,`0`,`0`,`null`,`0`]],`10`],[[[`1`,`0`,`1`,`null`,`null`,`0`,`0`,`1`,`null`,`1`,`1`,`null`,`null`,`1`,`0`,`1`]],`8`],[[[`1`,`null`,`0`,`1`,`null`,`1`,`null`,`0`,`null`,`null`,`1`,`1`,`null`,`0`,`null`,`1`,`0`,`null`,`1`,`1`,`1`]],`17`],[[[`0`,`0`,`null`,`0`,`1`,`1`,`0`,`1`,`1`,`1`,`0`,`null`,`0`,`1`,`0`,`0`,`null`,`0`]],`12`],[[[`1`,`0`,`0`,`null`,`1`,`null`,`0`,`1`,`0`,`0`,`0`,`1`,`1`,`null`,`null`,`null`,`1`,`1`,`null`,`1`,`null`,`0`,`null`,`1`,`1`]],`12`]],seed:383,speed:`162041`},answers:{java:`import java.util.*;

class Solution {
    static int evenLines(TreeNode root) {
        int[] seen = new int[100005];
        seen[50001] = 1;
        return walk(root, 50001, seen);
    }

    static int walk(TreeNode n, int total, int[] seen) {
        if (n == null) return 0;
        if (n.val == 1) total++;
        else total--;
        int count = seen[total];
        seen[total]++;
        count += walk(n.left, total, seen);
        count += walk(n.right, total, seen);
        seen[total]--;
        return count;
    }
}
`,pseudo:`function evenLines(root)
    seen = new array of 100005 times 0
    seen[50001] = 1
    return walk(root, 50001, seen)

function walk(n, total, seen)
    if n is none
        return 0
    if n.val == 1
        total = total + 1
    else
        total = total - 1
    count = seen[total]
    seen[total] = seen[total] + 1
    count = count + walk(n.left, total, seen)
    count = count + walk(n.right, total, seen)
    seen[total] = seen[total] - 1
    return count`,python:`from prelude import *


def even_lines(root):
    seen = [0] * 100005
    seen[50001] = 1
    return walk(root, 50001, seen)


def walk(n, total, seen):
    if n is None:
        return 0
    if n.val == 1:
        total += 1
    else:
        total -= 1
    count = seen[total]
    seen[total] += 1
    count += walk(n.left, total, seen)
    count += walk(n.right, total, seen)
    seen[total] -= 1
    return count
`,cpp:`int walk(TreeNode* n, int total, vector<int>& seen) {
    if (n == nullptr) return 0;
    if (n->val == 1) total++;
    else total--;
    int count = seen[total];
    seen[total]++;
    count += walk(n->left, total, seen);
    count += walk(n->right, total, seen);
    seen[total]--;
    return count;
}

int evenLines(TreeNode* root) {
    vector<int> seen(100005);
    seen[50001] = 1;
    return walk(root, 50001, seen);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int EvenLines(TreeNode root) {
        int[] seen = new int[100005];
        seen[50001] = 1;
        return Walk(root, 50001, seen);
    }

    static int Walk(TreeNode n, int total, int[] seen) {
        if (n == null) return 0;
        if (n.val == 1) total++;
        else total--;
        int count = seen[total];
        seen[total]++;
        count += Walk(n.left, total, seen);
        count += Walk(n.right, total, seen);
        seen[total]--;
        return count;
    }
}
`,c:`static int walk(struct TreeNode* n, int total, int* seen) {
    if (n == NULL) return 0;
    if (n->val == 1) total++;
    else total--;
    int count = seen[total];
    seen[total]++;
    count += walk(n->left, total, seen);
    count += walk(n->right, total, seen);
    seen[total]--;
    return count;
}

int evenLines(struct TreeNode* root) {
    int* seen = calloc(100005, sizeof(int));
    seen[50001] = 1;
    return walk(root, 50001, seen);
}
`}},n1384:{question:`A trip goes from one node of a binary tree to another along the branches, and it uses no node twice. It can go up first and then down. The value is the joy at this place, and it can be negative.
Because you travel as a pair and take turns with driving, the trip must have an **even number of places**, so at least 2.
Return the largest total joy of such a trip.`,limits:`- 2 to 50,000 places, joy from -1,000 to 1,000`,note:`The way 6, 9, 4 would give 19, but it has 3 places. With -2 it has 4 places and gives 17. The best even trip is this one. Only 6 and 9 would give 15.`,hints:[`As always, a trip turns at only one node. What must each side tell you, so that you can check "even"?`,`One number is not enough. Ask for two: the best way down with an odd number of places, and the best one with an even number.`,`At the turning point there is 1 place. So the two sides together must have an odd number: one side odd, and the other one even. Zero places are even too.`],solution:`For each node, find two numbers: the best way down that starts there with an odd number of places, and the best one with an even number. Using no place at all counts as even, with 0 joy. At a node, a trip that turns there has this node, plus an odd part on one side and an even part on the other side. Try both ways. For the parent, an odd way is this node plus the better even way of a child, and an even way is this node plus the better odd way of a child. If this is below 0, use no place at all. A missing side has no odd way, so use a very small number for it. Time O(n), memory O(h).`,tests:{sig:`int pairTrip(TreeNode root)`,tests:[[[[`4`,`9`,`-2`,`6`,`-5`,`3`]],`17`],[[[`-3`,`-8`]],`-11`],[[[`1`,`null`,`0`]],`1`],[[[`-1`,`null`,`2`,`null`,`-1`,`-2`]],`1`],[[[`-2`,`-2`,`4`,`-3`,`-2`,`null`,`-1`]],`3`],[[[`-3`,`-1`,`null`,`2`,`-4`,`null`,`-5`,`0`,`null`,`1`]],`1`],[[[`-4`,`-1`,`-6`,`-1`,`5`,`-3`,`6`,`4`,`null`,`-6`]],`7`],[[[`-7`,`null`,`8`,`-4`,`0`,`null`,`-1`,`7`,`null`,`-5`,`null`,`-8`,`null`,`7`,`null`,`0`,`-6`]],`11`],[[[`5`,`9`,`-10`,`-3`,`-3`,`-2`,`2`,`-8`,`-4`,`-6`,`-4`,`-2`,`3`]],`14`],[[[`3`,`-5`,`6`,`-1`,`-8`,`null`,`6`,`null`,`-10`,`null`,`0`,`4`,`null`,`2`,`null`,`-9`,`1`,`7`,`null`,`null`,`null`,`12`,`6`]],`23`],[[`-11.-2.-7.11.null.-14.null.-14.null.null.-2.null.-12.13.null.null.14.-12.null.13.null.null.14.5.-15.15.-9`.split(`.`)],`30`]],seed:384,speed:`17524`},answers:{java:`import java.util.*;

class Solution {
    static int pairTrip(TreeNode root) {
        int[] best = {-1000000000};
        int[] way = {0, 0};
        down(root, way, best);
        return best[0];
    }

    static void down(TreeNode n, int[] way, int[] best) {
        if (n == null) {
            way[0] = 0;
            way[1] = -500000000;
            return;
        }
        down(n.left, way, best);
        int leftEven = way[0];
        int leftOdd = way[1];
        down(n.right, way, best);
        int rightEven = way[0];
        int rightOdd = way[1];
        best[0] = Math.max(best[0], n.val + Math.max(leftOdd + rightEven, leftEven + rightOdd));
        way[0] = Math.max(0, n.val + Math.max(leftOdd, rightOdd));
        way[1] = n.val + Math.max(leftEven, rightEven);
    }
}
`,pseudo:`function pairTrip(root)
    best = [-1000000000]
    way = [0, 0]
    down(root, way, best)
    return best[0]

function down(n, way, best)
    if n is none
        way[0] = 0
        way[1] = -500000000
        return
    down(n.left, way, best)
    leftEven = way[0]
    leftOdd = way[1]
    down(n.right, way, best)
    rightEven = way[0]
    rightOdd = way[1]
    best[0] = max(best[0], n.val + max(leftOdd + rightEven, leftEven + rightOdd))
    way[0] = max(0, n.val + max(leftOdd, rightOdd))
    way[1] = n.val + max(leftEven, rightEven)`,python:`from prelude import *


def pair_trip(root):
    best = [-1000000000]
    way = [0, 0]
    down(root, way, best)
    return best[0]


def down(n, way, best):
    if n is None:
        way[0] = 0
        way[1] = -500000000
        return
    down(n.left, way, best)
    left_even = way[0]
    left_odd = way[1]
    down(n.right, way, best)
    right_even = way[0]
    right_odd = way[1]
    best[0] = max(best[0], n.val + max(left_odd + right_even, left_even + right_odd))
    way[0] = max(0, n.val + max(left_odd, right_odd))
    way[1] = n.val + max(left_even, right_even)
`,cpp:`void down(TreeNode* n, vector<int>& way, int& best) {
    if (n == nullptr) {
        way[0] = 0;
        way[1] = -500000000;
        return;
    }
    down(n->left, way, best);
    int leftEven = way[0];
    int leftOdd = way[1];
    down(n->right, way, best);
    int rightEven = way[0];
    int rightOdd = way[1];
    best = max(best, n->val + max(leftOdd + rightEven, leftEven + rightOdd));
    way[0] = max(0, n->val + max(leftOdd, rightOdd));
    way[1] = n->val + max(leftEven, rightEven);
}

int pairTrip(TreeNode* root) {
    int best = -1000000000;
    vector<int> way = {0, 0};
    down(root, way, best);
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PairTrip(TreeNode root) {
        int best = -1000000000;
        int[] way = {0, 0};
        Down(root, way, ref best);
        return best;
    }

    static void Down(TreeNode n, int[] way, ref int best) {
        if (n == null) {
            way[0] = 0;
            way[1] = -500000000;
            return;
        }
        Down(n.left, way, ref best);
        int leftEven = way[0];
        int leftOdd = way[1];
        Down(n.right, way, ref best);
        int rightEven = way[0];
        int rightOdd = way[1];
        best = Math.Max(best, n.val + Math.Max(leftOdd + rightEven, leftEven + rightOdd));
        way[0] = Math.Max(0, n.val + Math.Max(leftOdd, rightOdd));
        way[1] = n.val + Math.Max(leftEven, rightEven);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static void down(struct TreeNode* n, int* way, int* best) {
    if (n == NULL) {
        way[0] = 0;
        way[1] = -500000000;
        return;
    }
    down(n->left, way, best);
    int leftEven = way[0];
    int leftOdd = way[1];
    down(n->right, way, best);
    int rightEven = way[0];
    int rightOdd = way[1];
    *best = max(*best, n->val + max(leftOdd + rightEven, leftEven + rightOdd));
    way[0] = max(0, n->val + max(leftOdd, rightOdd));
    way[1] = n->val + max(leftEven, rightEven);
}

int pairTrip(struct TreeNode* root) {
    int best = -1000000000;
    int way[] = {0, 0};
    down(root, way, &best);
    return best;
}
`}}};export{e as default};