var e={n1371:{question:`People stand on the steps of a stage for a photo, and the picture is a binary tree. Each row of the tree is one step, and each value is a height.
Return the number of rows in which the **first** person from the left is taller than the **last** one. A row with only one person doesn’t count.`,limits:`- 1 to 50,000 nodes, heights from 1 to 1,000`,note:`Row 1: only the 5. Row 2: 9 and 4, and 9 is taller. Row 3: 3, 6, 7, and 3 is not taller than 7. Row 4: 8 and 1, and 8 is taller. So the answer is 2.`,hints:[`How do you visit the tree row by row? Which structure keeps the people in the right order?`,`You must know where a row ends. When is the number of people in the queue exactly one row?`,`Read the size of the queue before each row. The first and the last person that you take out are the two that you compare.`],solution:`Use a queue. At the start of each round, the queue holds exactly one row, so read its size. Take out so many people. Remember the first and the last value, and add all children to the queue. After the row, compare the two values. If they are the same person, first is not larger than last, so nothing is counted. Time O(n), memory O(width of the tree).`,tests:{sig:`int tallerFirst(TreeNode root)`,tests:[[[[`5`,`9`,`4`,`3`,`null`,`6`,`7`,`null`,`8`,`1`]],`2`],[[[`2`,`1`]],`0`],[[[`3`,`null`,`2`,`3`,`3`]],`0`],[[[`2`,`3`,`1`,`null`,`3`,`null`,`3`,`1`]],`1`],[[[`4`,`2`,`2`,`null`,`4`,`1`,`4`,`4`,`2`]],`1`],[[[`3`,`null`,`1`,`null`,`2`,`5`,`null`,`null`,`3`,`null`,`4`,`null`,`4`,`5`,`null`,`1`]],`0`],[[[`3`,`6`,`2`,`1`,`3`,`3`,`1`,`null`,`null`,`null`,`6`,`5`,`4`,`2`]],`2`],[[[`4`,`4`,`null`,`5`,`2`,`4`,`3`,`7`,`null`,`5`,`7`,`null`,`null`,`null`,`4`,`3`,`2`,`6`]],`2`],[[[`4`,`null`,`5`,`null`,`9`,`null`,`10`,`7`,`3`,`9`,`5`,`null`,`null`,`9`,`7`,`null`,`null`,`null`,`2`,`10`,`2`,`3`,`7`]],`3`],[[`5.null.9.4.4.null.null.6.5.null.null.3.8.null.null.11.null.null.7.null.9.null.1.8.2.3.9.null.5`.split(`.`)],`2`],[[`3.14.null.1.13.7.null.null.4.12.null.null.null.12.null.8.null.null.6.4.9.null.4.2.3.null.null.10.6.null.null.null.6.13`.split(`.`)],`3`]],seed:371,speed:`10`},answers:{java:`import java.util.*;

class Solution {
    static int tallerFirst(TreeNode root) {
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int count = 0;
        while (!queue.isEmpty()) {
            int size = queue.size();
            int first = queue.peek().val;
            int last = first;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.poll();
                last = n.val;
                if (n.left != null) queue.add(n.left);
                if (n.right != null) queue.add(n.right);
            }
            if (first > last) count++;
        }
        return count;
    }
}
`,pseudo:`function tallerFirst(root)
    queue = new queue
    queue.add(root)
    count = 0
    while queue is not empty
        size = size(queue)
        first = queue.first().val
        last = first
        repeat size times
            n = queue.removeFirst()
            last = n.val
            if n.left is not none
                queue.add(n.left)
            if n.right is not none
                queue.add(n.right)
        if first > last
            count = count + 1
    return count`,python:`from prelude import *


def taller_first(root):
    queue = deque()
    queue.append(root)
    count = 0
    while queue:
        size = len(queue)
        first = queue[0].val
        last = first
        for _ in range(size):
            n = queue.popleft()
            last = n.val
            if n.left is not None:
                queue.append(n.left)
            if n.right is not None:
                queue.append(n.right)
        if first > last:
            count += 1
    return count
`,cpp:`int tallerFirst(TreeNode* root) {
    queue<TreeNode*> queue;
    queue.push(root);
    int count = 0;
    while (!queue.empty()) {
        int size = (int) queue.size();
        int first = queue.front()->val;
        int last = first;
        for (int i = 0; i < size; i++) {
            TreeNode* n = queue.front();
            queue.pop();
            last = n->val;
            if (n->left != nullptr) queue.push(n->left);
            if (n->right != nullptr) queue.push(n->right);
        }
        if (first > last) count++;
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TallerFirst(TreeNode root) {
        Queue<TreeNode> queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        int count = 0;
        while (queue.Count > 0) {
            int size = queue.Count;
            int first = queue.Peek().val;
            int last = first;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.Dequeue();
                last = n.val;
                if (n.left != null) queue.Enqueue(n.left);
                if (n.right != null) queue.Enqueue(n.right);
            }
            if (first > last) count++;
        }
        return count;
    }
}
`,c:`typedef struct { struct TreeNode** data; int first, last, room; } NodeList;     // a list that grows

static void node_add(NodeList* list, struct TreeNode* x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(struct TreeNode*));
    }
    list->data[list->last++] = x;
}

int tallerFirst(struct TreeNode* root) {
    NodeList queue = {0};
    node_add(&queue, root);
    int count = 0;
    while (queue.first != queue.last) {
        int size = queue.last - queue.first;
        int first = queue.data[queue.first]->val;
        int last = first;
        for (int i = 0; i < size; i++) {
            struct TreeNode* n = queue.data[queue.first++];
            last = n->val;
            if (n->left != NULL) node_add(&queue, n->left);
            if (n->right != NULL) node_add(&queue, n->right);
        }
        if (first > last) count++;
    }
    return count;
}
`}},n1372:{question:`For each row of a binary tree, from top to bottom, return the value of the person **in the middle** of the row. Empty places are not counted. If a row has an even number of people, take the left one of the two in the middle.`,limits:`- 1 to 50,000 nodes, values from 0 to 1,000,000`,note:`The rows are 8, then 3 6, then 1 9 4. The people in the middle are 8, 3 and 9.`,hints:[`When do you know how many people a row has? You need this before you take them out.`,`If a row has size people and you count from 0, at which place is the middle?`,`Try it with 1, 2, 3 and 4 people: the places are 0, 0, 1 and 1.`],solution:`Walk through the tree row by row with a queue. Before each row, read the size of the queue. The person in the middle has the place (size - 1) / 2, rounded down. When you take out this person, write down the value. Time O(n), memory O(width of the tree).`,tests:{sig:`List<Integer> middles(TreeNode root)`,tests:[[[[`8`,`3`,`6`,`1`,`9`,`null`,`4`]],`[8,3,9]`],[[[`5`,`null`,`7`]],`[5,7]`],[[[`0`]],`[0]`],[[[`3`,`null`,`3`,`1`]],`[3,3,1]`],[[[`0`,`null`,`3`,`2`,`2`,`null`,`3`]],`[0,3,2,3]`],[[[`2`,`3`,`2`,`3`,`null`,`0`,`null`,`5`]],`[2,3,3,5]`],[[[`1`,`4`,`1`,`0`,`null`,`null`,`1`,`3`,`5`,`null`,`1`]],`[1,4,0,5]`],[[[`6`,`8`,`8`,`1`,`null`,`5`,`1`,`null`,`null`,`2`,`null`,`0`,`6`,`2`]],`[6,8,5,0,2]`],[[[`9`,`0`,`null`,`null`,`4`,`7`,`0`,`10`,`null`,`10`,`10`,`7`,`9`,`null`,`1`,`7`]],`[9,0,4,7,10,9]`],[[[`7`,`11`,`null`,`1`,`10`,`10`,`0`,`5`,`null`,`null`,`2`,`12`,`9`,`12`,`8`,`null`,`7`,`8`]],`[7,11,1,0,9,7]`],[[[`11`,`14`,`8`,`12`,`4`,`3`,`4`,`11`,`12`,`null`,`8`,`5`,`1`,`6`,`12`,`8`,`14`]],`[11,14,4,5,8]`]],seed:372,speed:`#206:e87ebd5e`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> middles(TreeNode root) {
        List<Integer> answer = new ArrayList<>();
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.poll();
                if (i == (size - 1) / 2) answer.add(n.val);
                if (n.left != null) queue.add(n.left);
                if (n.right != null) queue.add(n.right);
            }
        }
        return answer;
    }
}
`,pseudo:`function middles(root)
    answer = new list
    queue = new queue
    queue.add(root)
    while queue is not empty
        size = size(queue)
        for i from 0 to size - 1
            n = queue.removeFirst()
            if i == floor((size - 1) / 2)
                answer.add(n.val)
            if n.left is not none
                queue.add(n.left)
            if n.right is not none
                queue.add(n.right)
    return answer`,python:`from prelude import *


def middles(root):
    answer = []
    queue = deque()
    queue.append(root)
    while queue:
        size = len(queue)
        for i in range(size):
            n = queue.popleft()
            if i == ((size - 1) // 2):
                answer.append(n.val)
            if n.left is not None:
                queue.append(n.left)
            if n.right is not None:
                queue.append(n.right)
    return answer
`,cpp:`vector<int> middles(TreeNode* root) {
    vector<int> answer;
    queue<TreeNode*> queue;
    queue.push(root);
    while (!queue.empty()) {
        int size = (int) queue.size();
        for (int i = 0; i < size; i++) {
            TreeNode* n = queue.front();
            queue.pop();
            if (i == (size - 1) / 2) answer.push_back(n->val);
            if (n->left != nullptr) queue.push(n->left);
            if (n->right != nullptr) queue.push(n->right);
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Middles(TreeNode root) {
        List<int> answer = new List<int>();
        Queue<TreeNode> queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        while (queue.Count > 0) {
            int size = queue.Count;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.Dequeue();
                if (i == (size - 1) / 2) answer.Add(n.val);
                if (n.left != null) queue.Enqueue(n.left);
                if (n.right != null) queue.Enqueue(n.right);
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

int* middles(struct TreeNode* root, int* returnSize) {
    List answer = {0};
    NodeList queue = {0};
    node_add(&queue, root);
    while (queue.first != queue.last) {
        int size = queue.last - queue.first;
        for (int i = 0; i < size; i++) {
            struct TreeNode* n = queue.data[queue.first++];
            if (i == (size - 1) / 2) list_add(&answer, n->val);
            if (n->left != NULL) node_add(&queue, n->left);
            if (n->right != NULL) node_add(&queue, n->right);
        }
    }
    *returnSize = answer.last;
    return answer.data;
}
`}},n1373:{question:`Each row of a binary tree is one month of a shop, from top to bottom, and the values in a row are its sales. The result of a month is the sum of its row.
Return the length of the longest time in which **each month was better than the month before**. One month alone has the length 1.`,limits:`- 1 to 50,000 nodes, values from -1,000 to 1,000`,note:`The rows have the sums 6, 3, 8 and 19. From 3 to 8 to 19 it always goes up. These are 3 months.`,hints:[`First forget the tree. How do you find the longest rising part in a list of numbers?`,`You need only the sum of the row before, and the length of the current rising part.`,`Add up a row while you take it out of the queue. After the row, compare its sum with the last one.`],solution:`Walk row by row with a queue, and add up each row. Keep the sum of the row before and the length of the current rising part. If the new sum is larger, the length grows by 1. If not, it begins again with 1. Keep the best length. The first row always gives 1. Time O(n), memory O(width of the tree).`,tests:{sig:`int risingRows(TreeNode root)`,tests:[[[[`6`,`2`,`1`,`5`,`-1`,`4`,`null`,`3`,`7`,`null`,`null`,`9`]],`3`],[[[`3`,`1`]],`1`],[[[`-2`,`2`,`-3`,`null`,`-3`,`null`,`-3`]],`2`],[[[`1`,`null`,`-1`,`null`,`-3`,`-1`,`-3`,`null`,`1`,`-3`]],`2`],[[[`3`,`2`,`-3`,`null`,`2`,`2`,`3`,`4`,`-2`,`null`,`null`,`-3`]],`2`],[[[`2`,`-1`,`0`,`null`,`4`,`null`,`null`,`-3`,`null`,`0`,`5`,`-5`,`-5`,`null`,`-2`]],`2`],[[[`-4`,`null`,`-2`,`6`,`-1`,`-5`,`-5`,`-3`,`null`,`1`,`-4`,`-2`,`1`,`-3`]],`3`],[[[`8`,`4`,`8`,`1`,`-8`,`5`,`1`,`3`,`null`,`7`,`null`,`null`,`-4`,`-4`,`4`,`-2`,`-2`]],`2`],[[[`6`,`null`,`7`,`null`,`-9`,`-10`,`6`,`-1`,`0`,`1`,`9`,`null`,`-7`,`null`,`4`,`null`,`null`,`3`,`-10`,`-1`,`-2`,`-3`]],`3`],[[`-10.-9.-7.-2.null.null.null.null.12.8.-10.-6.-2.6.2.null.null.3.-3.-3.null.7.-7.-8.null.null.null.12`.split(`.`)],`3`],[[`-7.12.null.-8.null.-7.-4.-6.-1.-6.-5.9.15.null.11.null.-15.4.5.-2.-3.4.null.14.null.13`.split(`.`)],`2`]],seed:373,speed:`3`},answers:{java:`import java.util.*;

class Solution {
    static int risingRows(TreeNode root) {
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int before = root.val;
        int length = 0;
        int best = 0;
        while (!queue.isEmpty()) {
            int size = queue.size();
            int sum = 0;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.poll();
                sum += n.val;
                if (n.left != null) queue.add(n.left);
                if (n.right != null) queue.add(n.right);
            }
            if (sum > before) length++;
            else length = 1;
            best = Math.max(best, length);
            before = sum;
        }
        return best;
    }
}
`,pseudo:`function risingRows(root)
    queue = new queue
    queue.add(root)
    before = root.val
    length = 0
    best = 0
    while queue is not empty
        size = size(queue)
        sum = 0
        repeat size times
            n = queue.removeFirst()
            sum = sum + n.val
            if n.left is not none
                queue.add(n.left)
            if n.right is not none
                queue.add(n.right)
        if sum > before
            length = length + 1
        else
            length = 1
        best = max(best, length)
        before = sum
    return best`,python:`from prelude import *


def rising_rows(root):
    queue = deque()
    queue.append(root)
    before = root.val
    length = 0
    best = 0
    while queue:
        size = len(queue)
        total = 0
        for _ in range(size):
            n = queue.popleft()
            total += n.val
            if n.left is not None:
                queue.append(n.left)
            if n.right is not None:
                queue.append(n.right)
        if total > before:
            length += 1
        else:
            length = 1
        best = max(best, length)
        before = total
    return best
`,cpp:`int risingRows(TreeNode* root) {
    queue<TreeNode*> queue;
    queue.push(root);
    int before = root->val;
    int length = 0;
    int best = 0;
    while (!queue.empty()) {
        int size = (int) queue.size();
        int sum = 0;
        for (int i = 0; i < size; i++) {
            TreeNode* n = queue.front();
            queue.pop();
            sum += n->val;
            if (n->left != nullptr) queue.push(n->left);
            if (n->right != nullptr) queue.push(n->right);
        }
        if (sum > before) length++;
        else length = 1;
        best = max(best, length);
        before = sum;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int RisingRows(TreeNode root) {
        Queue<TreeNode> queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        int before = root.val;
        int length = 0;
        int best = 0;
        while (queue.Count > 0) {
            int size = queue.Count;
            int sum = 0;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.Dequeue();
                sum += n.val;
                if (n.left != null) queue.Enqueue(n.left);
                if (n.right != null) queue.Enqueue(n.right);
            }
            if (sum > before) length++;
            else length = 1;
            best = Math.Max(best, length);
            before = sum;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { struct TreeNode** data; int first, last, room; } NodeList;     // a list that grows

static void node_add(NodeList* list, struct TreeNode* x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(struct TreeNode*));
    }
    list->data[list->last++] = x;
}

int risingRows(struct TreeNode* root) {
    NodeList queue = {0};
    node_add(&queue, root);
    int before = root->val;
    int length = 0;
    int best = 0;
    while (queue.first != queue.last) {
        int size = queue.last - queue.first;
        int sum = 0;
        for (int i = 0; i < size; i++) {
            struct TreeNode* n = queue.data[queue.first++];
            sum += n->val;
            if (n->left != NULL) node_add(&queue, n->left);
            if (n->right != NULL) node_add(&queue, n->right);
        }
        if (sum > before) length++;
        else length = 1;
        best = max(best, length);
        before = sum;
    }
    return best;
}
`}},n1374:{question:`For a game you need two people who stand in **the same row** of a binary tree. The value is the strength of a person. They don’t have to stand next to each other.
Return the largest sum of the strengths of two such people. If no row has two people, return -1.`,limits:`- 1 to 50,000 nodes, strengths from 0 to 1,000,000`,note:`Row 2 gives 7 + 9 = 16. In row 3, the best two are 6 and 8, and that is 14. The 50 stands alone in its row. So the answer is 16.`,hints:[`Which two people are the best ones in one row?`,`You don’t need to sort the row. Keep the largest and the second largest value.`,`Set both to "nobody" at the start of each row. When a new largest comes, what happens to the old one?`],solution:`Walk row by row with a queue. In each row, keep the two largest values. If a value is larger than the largest one, the old largest becomes the second. If it is only larger than the second one, it takes this place. After the row, if there were two people, compare the sum with the best one. Time O(n), memory O(width of the tree).`,tests:{sig:`int strongestPair(TreeNode root)`,tests:[[[[`50`,`7`,`9`,`6`,`8`,`null`,`5`]],`16`],[[[`4`,`3`,`null`,`2`]],`-1`],[[[`3`]],`-1`],[[[`3`,`null`,`2`,`0`]],`-1`],[[[`4`,`2`,`4`,`1`,`2`]],`6`],[[[`4`,`null`,`4`,`0`,`3`,`0`,`1`]],`3`],[[[`3`,`null`,`6`,`2`,`null`,`5`,`null`,`null`,`0`,`0`,`4`,`5`]],`4`],[[[`5`,`4`,`null`,`7`,`4`,`6`,`2`,`3`,`0`,`4`,`1`]],`11`],[[[`9`,`null`,`2`,`0`,`0`,`0`,`0`,`10`,`2`,`null`,`8`,`null`,`10`,`null`,`null`,`9`,`3`]],`19`],[[[`0`,`3`,`4`,`8`,`7`,`6`,`3`,`6`,`6`,`null`,`null`,`8`,`2`,`2`,`null`,`4`,`7`]],`15`],[[[`10`,`13`,`8`,`15`,`6`,`null`,`7`,`14`,`null`,`null`,`13`,`7`,`null`,`0`,`10`,`12`,`11`,`0`,`null`,`11`,`null`,`null`,`0`]],`27`]],seed:374,speed:`1999921`},answers:{java:`import java.util.*;

class Solution {
    static int strongestPair(TreeNode root) {
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int best = -1;
        while (!queue.isEmpty()) {
            int size = queue.size();
            int first = -1;
            int second = -1;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.poll();
                if (n.val > first) {
                    second = first;
                    first = n.val;
                } else if (n.val > second) {
                    second = n.val;
                }
                if (n.left != null) queue.add(n.left);
                if (n.right != null) queue.add(n.right);
            }
            if (size > 1) best = Math.max(best, first + second);
        }
        return best;
    }
}
`,pseudo:`function strongestPair(root)
    queue = new queue
    queue.add(root)
    best = -1
    while queue is not empty
        size = size(queue)
        first = -1
        second = -1
        repeat size times
            n = queue.removeFirst()
            if n.val > first
                second = first
                first = n.val
            else if n.val > second
                second = n.val
            if n.left is not none
                queue.add(n.left)
            if n.right is not none
                queue.add(n.right)
        if size > 1
            best = max(best, first + second)
    return best`,python:`from prelude import *


def strongest_pair(root):
    queue = deque()
    queue.append(root)
    best = -1
    while queue:
        size = len(queue)
        first = -1
        second = -1
        for _ in range(size):
            n = queue.popleft()
            if n.val > first:
                second = first
                first = n.val
            elif n.val > second:
                second = n.val
            if n.left is not None:
                queue.append(n.left)
            if n.right is not None:
                queue.append(n.right)
        if size > 1:
            best = max(best, first + second)
    return best
`,cpp:`int strongestPair(TreeNode* root) {
    queue<TreeNode*> queue;
    queue.push(root);
    int best = -1;
    while (!queue.empty()) {
        int size = (int) queue.size();
        int first = -1;
        int second = -1;
        for (int i = 0; i < size; i++) {
            TreeNode* n = queue.front();
            queue.pop();
            if (n->val > first) {
                second = first;
                first = n->val;
            } else if (n->val > second) {
                second = n->val;
            }
            if (n->left != nullptr) queue.push(n->left);
            if (n->right != nullptr) queue.push(n->right);
        }
        if (size > 1) best = max(best, first + second);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StrongestPair(TreeNode root) {
        Queue<TreeNode> queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        int best = -1;
        while (queue.Count > 0) {
            int size = queue.Count;
            int first = -1;
            int second = -1;
            for (int i = 0; i < size; i++) {
                TreeNode n = queue.Dequeue();
                if (n.val > first) {
                    second = first;
                    first = n.val;
                } else if (n.val > second) {
                    second = n.val;
                }
                if (n.left != null) queue.Enqueue(n.left);
                if (n.right != null) queue.Enqueue(n.right);
            }
            if (size > 1) best = Math.Max(best, first + second);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { struct TreeNode** data; int first, last, room; } NodeList;     // a list that grows

static void node_add(NodeList* list, struct TreeNode* x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(struct TreeNode*));
    }
    list->data[list->last++] = x;
}

int strongestPair(struct TreeNode* root) {
    NodeList queue = {0};
    node_add(&queue, root);
    int best = -1;
    while (queue.first != queue.last) {
        int size = queue.last - queue.first;
        int first = -1;
        int second = -1;
        for (int i = 0; i < size; i++) {
            struct TreeNode* n = queue.data[queue.first++];
            if (n->val > first) {
                second = first;
                first = n->val;
            } else if (n->val > second) {
                second = n->val;
            }
            if (n->left != NULL) node_add(&queue, n->left);
            if (n->right != NULL) node_add(&queue, n->right);
        }
        if (size > 1) best = max(best, first + second);
    }
    return best;
}
`}}};export{e as default};