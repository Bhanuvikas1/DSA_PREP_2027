var e={n1361:{question:`A family tree is a binary tree. A person is an **only child** if their parent has no other child. The person at the top has no parent, so they don’t count.
Return the number of only children.`,limits:`- 1 to 50,000 nodes, values from 0 to 1,000,000`,note:`4 has two children, 7 and 2. 7 has only the 9, and 9 has only the 1. 2 has two children, 5 and 3. So 9 and 1 are only children, and the answer is 2.`,hints:[`Stand at one node. Which only children can you see directly from there?`,`A node with exactly one child gives 1. And who counts the rest of the tree?`,`Ask the left side and the right side the same question, and add everything up.`],solution:`Let a function return the number of only children below a node. For no node it is 0. For a node, ask the left side and the right side, and add both answers. If exactly one of the two children exists, add 1 more. Each node is visited once: time O(n). The memory is O(h) for the calls that wait, and h is the height of the tree.`,tests:{sig:`int onlyChildren(TreeNode root)`,tests:[[[[`4`,`7`,`2`,`null`,`9`,`5`,`3`,`1`]],`2`],[[[`8`]],`0`],[[[`1`]],`0`],[[[`0`,`3`,`null`,`3`]],`2`],[[[`2`,`3`,`null`,`null`,`1`,`2`,`0`]],`2`],[[[`5`,`1`,`4`,`3`,`5`,`4`]],`1`],[[[`2`,`0`,`null`,`6`,`null`,`null`,`6`,`1`,`0`,`null`,`null`,`null`,`4`,`0`]],`5`],[[[`5`,`0`,`null`,`1`,`null`,`1`,`4`,`null`,`null`,`6`,`8`,`6`,`0`,`null`,`null`,`null`,`7`]],`3`],[[[`1`,`6`,`6`,`9`,`null`,`10`,`10`,`3`,`null`,`8`,`null`,`8`,`null`,`9`,`2`,`null`,`2`]],`5`],[[[`9`,`7`,`6`,`8`,`12`,`null`,`6`,`4`,`null`,`12`,`null`,`1`,`3`,`1`,`null`,`2`,`0`,`5`]],`5`],[[`15.5.2.2.null.null.null.null.8.6.null.null.1.null.13.null.1.3.null.11.7.null.2.14.8.3`.split(`.`)],`9`]],seed:361,speed:`14955`},answers:{java:`import java.util.*;

class Solution {
    static int onlyChildren(TreeNode root) {
        if (root == null) return 0;
        int count = onlyChildren(root.left) + onlyChildren(root.right);
        if (root.left == null && root.right != null) count++;
        if (root.left != null && root.right == null) count++;
        return count;
    }
}
`,pseudo:`function onlyChildren(root)
    if root is none
        return 0
    count = onlyChildren(root.left) + onlyChildren(root.right)
    if root.left is none and root.right is not none
        count = count + 1
    if root.left is not none and root.right is none
        count = count + 1
    return count`,python:`from prelude import *


def only_children(root):
    if root is None:
        return 0
    count = only_children(root.left) + only_children(root.right)
    if root.left is None and root.right is not None:
        count += 1
    if root.left is not None and root.right is None:
        count += 1
    return count
`,cpp:`int onlyChildren(TreeNode* root) {
    if (root == nullptr) return 0;
    int count = onlyChildren(root->left) + onlyChildren(root->right);
    if (root->left == nullptr && root->right != nullptr) count++;
    if (root->left != nullptr && root->right == nullptr) count++;
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int OnlyChildren(TreeNode root) {
        if (root == null) return 0;
        int count = OnlyChildren(root.left) + OnlyChildren(root.right);
        if (root.left == null && root.right != null) count++;
        if (root.left != null && root.right == null) count++;
        return count;
    }
}
`,c:`int onlyChildren(struct TreeNode* root) {
    if (root == NULL) return 0;
    int count = onlyChildren(root->left) + onlyChildren(root->right);
    if (root->left == NULL && root->right != NULL) count++;
    if (root->left != NULL && root->right == NULL) count++;
    return count;
}
`}},n1362:{question:`Water runs down through a system of pipes. The system is a binary tree, and the value of a pipe is the number of seconds that the water needs to run through it. At the end of a pipe, the water goes on into all pipes below **at the same time**.
Return the number of seconds until the water has left every pipe at the bottom.`,limits:`- 1 to 50,000 pipes, values from 1 to 1,000`,note:`The ways down need 3 + 5 + 1 = 9, 3 + 5 + 4 = 12 and 3 + 2 + 8 = 13 seconds. The last drop comes out after 13 seconds.`,hints:[`How long does it take for a tree with only one pipe?`,`If you know the answers for the left side and the right side, what is the answer for the whole tree?`,`Both sides run at the same time. So you must wait for the slower one.`],solution:`The time for a tree is the time of its first pipe, plus the time of the slower one of its two sides. Both sides start together, so you need the maximum and not the sum. For no pipe the time is 0. Time O(n), memory O(h) for the calls that wait.`,tests:{sig:`int lastDrop(TreeNode root)`,tests:[[[[`3`,`5`,`2`,`1`,`4`,`null`,`8`]],`13`],[[[`6`]],`6`],[[[`2`]],`2`],[[[`1`,`1`,`1`]],`2`],[[[`2`,`2`,`null`,`2`,`1`,`3`]],`9`],[[[`1`,`5`,`null`,`2`,`5`,`1`,`1`]],`11`],[[[`2`,`null`,`5`,`4`,`6`,`2`,`3`,`6`,`4`]],`19`],[[[`6`,`null`,`7`,`1`,`3`,`5`,`null`,`null`,`null`,`2`,`8`,`5`,`3`,`3`]],`30`],[[[`4`,`10`,`9`,`7`,`null`,`null`,`null`,`8`,`8`,`null`,`4`,`1`,`9`,`8`,`2`,`10`]],`41`],[[[`12`,`2`,`null`,`8`,`11`,`10`,`6`,`3`,`3`,`null`,`null`,`11`,`7`,`7`,`10`,`null`,`8`,`5`]],`44`],[[[`3`,`12`,`4`,`15`,`null`,`null`,`null`,`null`,`2`,`4`,`9`,`13`,`8`,`4`,`11`,`12`,`5`,`15`,`10`,`1`]],`61`]],seed:362,speed:`19618`},answers:{java:`import java.util.*;

class Solution {
    static int lastDrop(TreeNode root) {
        if (root == null) return 0;
        int left = lastDrop(root.left);
        int right = lastDrop(root.right);
        return root.val + Math.max(left, right);
    }
}
`,pseudo:`function lastDrop(root)
    if root is none
        return 0
    left = lastDrop(root.left)
    right = lastDrop(root.right)
    return root.val + max(left, right)`,python:`from prelude import *


def last_drop(root):
    if root is None:
        return 0
    left = last_drop(root.left)
    right = last_drop(root.right)
    return root.val + max(left, right)
`,cpp:`int lastDrop(TreeNode* root) {
    if (root == nullptr) return 0;
    int left = lastDrop(root->left);
    int right = lastDrop(root->right);
    return root->val + max(left, right);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LastDrop(TreeNode root) {
        if (root == null) return 0;
        int left = LastDrop(root.left);
        int right = LastDrop(root.right);
        return root.val + Math.Max(left, right);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int lastDrop(struct TreeNode* root) {
    if (root == NULL) return 0;
    int left = lastDrop(root->left);
    int right = lastDrop(root->right);
    return root->val + max(left, right);
}
`}},n1363:{question:`In a company, each person has at most two people directly below them. The value is the number of sales of this person.
A person is **a star** if they sold more than all people below them **together**. This means everybody below, on all levels. A person with nobody below is a star if they sold more than 0.
Return the number of stars.`,limits:`- 1 to 50,000 people, sales from 0 to 10,000`,note:`The 1, 3 and 2 at the bottom are stars. 5 is more than 1 + 3 = 4, so it is a star. The 2 is not more than 2. The 9 is not more than 5 + 2 + 1 + 3 + 2 = 13. So there are 4 stars.`,hints:[`To decide about one person, you need the sum of everybody below them. Who can tell you this sum?`,`If you compute each sum anew, you add the same numbers many times.`,`Let the function return the sum of a side. While it goes back up, count the stars in a shared number.`],solution:`The function returns one thing, the sum of all sales in a side, and it records another thing, the number of stars. At a person, first ask both sides for their sums. If the own value is larger than both together, count one star. Then return the own value plus both sums. So each sum is computed only once. Time O(n), memory O(h).`,tests:{sig:`int stars(TreeNode root)`,tests:[[[[`9`,`5`,`2`,`1`,`3`,`null`,`2`]],`4`],[[[`0`]],`0`],[[[`6`]],`1`],[[[`6`,`4`,`0`]],`2`],[[[`9`,`0`,`4`,`1`,`8`]],`3`],[[[`5`,`null`,`1`,`1`,`4`,`null`,`1`,`9`]],`2`],[[[`1`,`null`,`8`,`3`,`0`,`null`,`null`,`8`,`null`,`2`,`2`,`8`]],`3`],[[[`9`,`1`,`5`,`null`,`0`,`0`,`null`,`9`,`0`,`7`,`4`,`7`]],`4`],[[[`7`,`5`,`2`,`null`,`null`,`9`,`7`,`6`,`null`,`6`,`6`,`1`,`7`,`1`,`null`,`4`]],`7`],[[[`8`,`null`,`3`,`3`,`null`,`null`,`7`,`null`,`2`,`null`,`6`,`9`,`null`,`4`,`6`,`null`,`9`,`null`,`null`,`9`,`3`,`5`,`5`]],`4`],[[`6.2.6.null.5.null.4.1.null.0.2.9.5.3.null.null.null.4.8.1.null.null.5.null.null.null.5`.split(`.`)],`7`]],seed:363,speed:`22278`},answers:{java:`import java.util.*;

class Solution {
    static int stars(TreeNode root) {
        int[] count = {0};
        sum(root, count);
        return count[0];
    }

    static int sum(TreeNode n, int[] count) {
        if (n == null) return 0;
        int below = sum(n.left, count) + sum(n.right, count);
        if (n.val > below) count[0]++;
        return below + n.val;
    }
}
`,pseudo:`function stars(root)
    count = [0]
    sum(root, count)
    return count[0]

function sum(n, count)
    if n is none
        return 0
    below = sum(n.left, count) + sum(n.right, count)
    if n.val > below
        count[0] = count[0] + 1
    return below + n.val`,python:`from prelude import *


def stars(root):
    count = [0]
    sum(root, count)
    return count[0]


def sum(n, count):
    if n is None:
        return 0
    below = sum(n.left, count) + sum(n.right, count)
    if n.val > below:
        count[0] += 1
    return below + n.val
`,cpp:`int sum(TreeNode* n, int& count) {
    if (n == nullptr) return 0;
    int below = sum(n->left, count) + sum(n->right, count);
    if (n->val > below) count++;
    return below + n->val;
}

int stars(TreeNode* root) {
    int count = 0;
    sum(root, count);
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Stars(TreeNode root) {
        int count = 0;
        Sum(root, ref count);
        return count;
    }

    static int Sum(TreeNode n, ref int count) {
        if (n == null) return 0;
        int below = Sum(n.left, ref count) + Sum(n.right, ref count);
        if (n.val > below) count++;
        return below + n.val;
    }
}
`,c:`static int sum(struct TreeNode* n, int* count) {
    if (n == NULL) return 0;
    int below = sum(n->left, count) + sum(n->right, count);
    if (n->val > below) (*count)++;
    return below + n->val;
}

int stars(struct TreeNode* root) {
    int count = 0;
    sum(root, &count);
    return count;
}
`}},n1364:{question:`Ants start at **every leaf** of a tree and want to reach the root. A leaf is a node without children. You can put glue on nodes, and no ant can pass a node with glue. This also works on a leaf, and on the root itself. The value of a node is the price of the glue for it.
Return the lowest total price with which **no** ant gets past the root.`,limits:`- 1 to 50,000 nodes, prices from 1 to 1,000`,note:`Glue on the 4 stops the ants from 3 and 5. For the other side, 2 + 6 = 8 is cheaper than 9. Together that is 12, and this is cheaper than 20 at the root.`,hints:[`At one node you have only two choices: glue on this node, or no glue on it.`,`If there is no glue on it, then both sides below must be closed. What does this cost?`,`A leaf has no side below. So there is only one choice for it.`],solution:`Let the function return the lowest price to stop all ants below and at a node. For a leaf there is only one way: its own price. For any other node, take the cheaper one of two ways: glue on this node, or close the left side and the right side separately, which costs the sum of both answers. A missing side costs 0. Time O(n), memory O(h).`,tests:{sig:`int stopAnts(TreeNode root)`,tests:[[[[`20`,`4`,`9`,`3`,`5`,`2`,`6`]],`12`],[[[`7`]],`7`],[[[`15`]],`15`],[[[`3`,`2`,`null`,`15`]],`2`],[[[`12`,`11`,`8`,`19`,`6`]],`12`],[[[`12`,`12`,`10`,`20`,`9`,`12`]],`12`],[[[`13`,`7`,`19`,`null`,`7`,`7`,`18`,`8`,`11`]],`13`],[[[`13`,`8`,`19`,`14`,`null`,`4`,`null`,`null`,`null`,`11`,`null`,`10`,`null`,`null`,`12`,`null`,`6`,`null`,`16`]],`12`],[[[`16`,`20`,`null`,`10`,`13`,`null`,`4`,`7`,`null`,`7`,`9`,`null`,`null`,`null`,`null`,`3`,`11`,`13`,`1`]],`11`],[[[`13`,`13`,`null`,`15`,`2`,`null`,`11`,`10`,`null`,`9`,`4`,`3`,`19`,`9`,`11`,`15`,`2`]],`13`],[[[`5`,`12`,`null`,`12`,`null`,`14`,`12`,`4`,`20`,`20`,`20`,`8`,`8`,`4`,`null`,`7`,`1`,`null`,`20`,`3`]],`5`]],seed:364,speed:`361`},answers:{java:`import java.util.*;

class Solution {
    static int stopAnts(TreeNode root) {
        if (root == null) return 0;
        if (root.left == null && root.right == null) return root.val;
        int below = stopAnts(root.left) + stopAnts(root.right);
        return Math.min(root.val, below);
    }
}
`,pseudo:`function stopAnts(root)
    if root is none
        return 0
    if root.left is none and root.right is none
        return root.val
    below = stopAnts(root.left) + stopAnts(root.right)
    return min(root.val, below)`,python:`from prelude import *


def stop_ants(root):
    if root is None:
        return 0
    if root.left is None and root.right is None:
        return root.val
    below = stop_ants(root.left) + stop_ants(root.right)
    return min(root.val, below)
`,cpp:`int stopAnts(TreeNode* root) {
    if (root == nullptr) return 0;
    if (root->left == nullptr && root->right == nullptr) return root->val;
    int below = stopAnts(root->left) + stopAnts(root->right);
    return min<int>(root->val, below);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StopAnts(TreeNode root) {
        if (root == null) return 0;
        if (root.left == null && root.right == null) return root.val;
        int below = StopAnts(root.left) + StopAnts(root.right);
        return Math.Min(root.val, below);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int stopAnts(struct TreeNode* root) {
    if (root == NULL) return 0;
    if (root->left == NULL && root->right == NULL) return root->val;
    int below = stopAnts(root->left) + stopAnts(root->right);
    return min(root->val, below);
}
`}}};export{e as default};