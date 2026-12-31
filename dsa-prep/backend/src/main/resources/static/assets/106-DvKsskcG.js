var e={n2061:{question:"A train is a linked list. The first node is the engine, and each node holds a weight in tonnes. Between two nodes there is a coupling, and it must pull everything that hangs behind it.\nA coupling is weak if it pulls **more** than `limit` tonnes. Return the number of weak couplings.",limits:"- 1 to 50,000 nodes\n- 0 <= weight, limit <= 10,000, but `limit` can be up to 1,000,000,000",note:`The couplings pull 15, 11, 5 and 3 tonnes. The first two are more than 10.`,hints:[`What does the first coupling pull? And the second one?`,`The first one pulls everything except the engine. Each next one pulls a little less.`,`Go through the list once for the total. Then go through it again, and take away each weight.`],solution:`A coupling pulls the sum of all nodes behind it. If you calculate this sum again for each coupling, you need O(n²) steps. But the sums are related: the load behind a node is the load of the coupling before, minus the weight of this node. So go through the list once to find the total weight. Then go through it a second time. At each node, take its weight away. What is left hangs behind it. If it is more than the limit, count this coupling. Behind the last node, 0 is left, and this is never more than the limit. The two walks take O(n) time, and the memory is O(1).`,tests:{sig:`int weakCouplings(ListNode head, int limit)`,tests:[[[[9,4,6,2,3],10],`2`],[[[5],0],`0`],[[[2],1],`0`],[[[3,0,2],1],`2`],[[[3,3,3,2,4],4],`3`],[[[1,0,1,2,1,4],12],`0`],[[[2,4,3,5,2,4,6,0],19],`2`],[[[2,5,0,4,4,0,1,4,3,0],2],`8`],[[[8,7,3,9,2,8,9,3,0,7,2,8],12],`9`],[[[7,12,5,2,4,11,9,6,8,5,12,12,12,6],41],`10`],[[[13,13,10,7,6,1,5,6,0,5,5,10,4,6,12,1],30],`11`]],seed:1061,speed:`5683`},answers:{java:`import java.util.*;

class Solution {
    static int weakCouplings(ListNode head, int limit) {
        int rest = 0, weak = 0;
        for (ListNode at = head; at != null; at = at.next) rest += at.val;
        for (ListNode at = head; at != null; at = at.next) {
            rest -= at.val;
            if (rest > limit) weak++;
        }
        return weak;
    }
}
`,pseudo:`function weakCouplings(head, limit)
    rest = 0
    weak = 0
    at = head
    while at is not none
        rest = rest + at.val
        at = at.next
    at = head
    while at is not none
        rest = rest - at.val
        if rest > limit
            weak = weak + 1
        at = at.next
    return weak`,python:`from prelude import *


def weak_couplings(head, limit):
    rest = 0
    weak = 0
    at = head
    while at is not None:
        rest += at.val
        at = at.next
    at = head
    while at is not None:
        rest -= at.val
        if rest > limit:
            weak += 1
        at = at.next
    return weak
`,cpp:`int weakCouplings(ListNode* head, int limit) {
    int rest = 0, weak = 0;
    for (ListNode* at = head; at != nullptr; at = at->next) rest += at->val;
    for (ListNode* at = head; at != nullptr; at = at->next) {
        rest -= at->val;
        if (rest > limit) weak++;
    }
    return weak;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WeakCouplings(ListNode head, int limit) {
        int rest = 0, weak = 0;
        for (ListNode at = head; at != null; at = at.next) rest += at.val;
        for (ListNode at = head; at != null; at = at.next) {
            rest -= at.val;
            if (rest > limit) weak++;
        }
        return weak;
    }
}
`,c:`int weakCouplings(struct ListNode* head, int limit) {
    int rest = 0, weak = 0;
    for (struct ListNode* at = head; at != NULL; at = at->next) rest += at->val;
    for (struct ListNode* at = head; at != NULL; at = at->next) {
        rest -= at->val;
        if (rest > limit) weak++;
    }
    return weak;
}
`}},n2062:{question:"A dog buries bones in one deep hole. `days[i]` tells what happens on day i. A number above 0 is a bone of this size, which the dog puts on top. A 0 means that the dog is hungry: it takes out the bone on top and eats it. If the hole is empty, it stays hungry.\nReturn the sum of the sizes of all bones that the dog eats.",limits:`- 1 to 100,000 days
- 0 <= days[i] <= 1,000`,note:`The dog eats the bones 3, 8 and 5. On the next hungry day, the hole is empty.`,hints:[`Which bone does the dog find first? The oldest one or the newest one?`,`The newest one lies on top. So the hole is a stack.`,`For a number above 0, push it. For a 0, pop the top and add it to the sum, but only if the stack is not empty.`],solution:`The bone that was buried last lies on top, and the dog takes this one first. This is exactly a stack. So go through the days once. A bone is pushed onto the stack. On a hungry day, take the top bone off and add its size to the sum. Don’t forget to check whether the stack is empty, because then nothing happens. An array with a counter for the number of bones is enough as a stack. Each bone is pushed once and popped at most once, so the time is O(n), and the memory is O(n).`,tests:{sig:`int eaten(int[] days)`,tests:[[[[5,3,0,8,0,0,0,4]],`16`],[[[0,7]],`0`],[[[0,0,0]],`0`],[[[0,1,1,0,0]],`2`],[[[0,0,0,1,3,2,0]],`2`],[[[0,4,0,2,3,2,0,0]],`9`],[[[4,5,0,6,3,0,1,0,0,4]],`15`],[[[0,1,0,1,5,0,0,0,6,4,0,3]],`11`],[[[10,0,1,6,8,2,0,7,4,0,0,9,5,0]],`28`],[[[4,0,0,0,2,4,11,6,0,2,4,0,0,10,0,0]],`37`],[[[1,3,8,8,0,9,7,0,0,0,10,8,14,0,5,13,8,6]],`46`]],seed:1062,speed:`20019262`},answers:{java:`import java.util.*;

class Solution {
    static int eaten(int[] days) {
        int[] hole = new int[days.length];
        int size = 0, sum = 0;
        for (int d : days) {
            if (d > 0) {
                hole[size] = d;
                size++;
            } else if (size > 0) {
                size--;
                sum += hole[size];
            }
        }
        return sum;
    }
}
`,pseudo:`function eaten(days)
    hole = new array of length(days) times 0
    size = 0
    sum = 0
    for each d in days
        if d > 0
            hole[size] = d
            size = size + 1
        else if size > 0
            size = size - 1
            sum = sum + hole[size]
    return sum`,python:`from prelude import *


def eaten(days):
    hole = [0] * len(days)
    size = 0
    total = 0
    for d in days:
        if d > 0:
            hole[size] = d
            size += 1
        elif size > 0:
            size -= 1
            total += hole[size]
    return total
`,cpp:`int eaten(vector<int>& days) {
    vector<int> hole((int) days.size());
    int size = 0, sum = 0;
    for (int d : days) {
        if (d > 0) {
            hole[size] = d;
            size++;
        } else if (size > 0) {
            size--;
            sum += hole[size];
        }
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Eaten(int[] days) {
        int[] hole = new int[days.Length];
        int size = 0, sum = 0;
        foreach (int d in days) {
            if (d > 0) {
                hole[size] = d;
                size++;
            } else if (size > 0) {
                size--;
                sum += hole[size];
            }
        }
        return sum;
    }
}
`,c:`int eaten(int* days, int daysSize) {
    int* hole = calloc(daysSize, sizeof(int));
    int size = 0, sum = 0;
    for (int i = 0; i < daysSize; i++) {
        int d = days[i];
        if (d > 0) {
            hole[size] = d;
            size++;
        } else if (size > 0) {
            size--;
            sum += hole[size];
        }
    }
    return sum;
}
`}},n2063:{question:"A family tree is a binary tree `root`. The value of a node tells how loud this person is. When somebody gives a dinner, exactly these people come: the host, their children, and their parent.\nReturn the loudness of the loudest possible dinner, which is the sum of all people there.",limits:`- 1 to 50,000 people
- 0 <= value <= 10,000`,note:`If the person with the value 2 is the host, 9, 1 and 4 come too. Together this is 16. The host 7 has 3 and 4 as guests, which is 14. The host 4 has 2 and 7, which is 13.`,hints:[`Try each person as the host. Which values do you need?`,`The children are easy to reach from a node. But the parent is not. How can you still know its value?`,`Give the value of the parent to the function when you go down. The root gets 0.`],solution:`Every person can be the host, so walk through the whole tree and calculate each dinner. From a node, we can see the two children, but not the parent. So the call for a child takes the value of the current node with it. At the root, there is no parent, and we pass 0. For each node, add its own value, the value of the parent, and the values of the children that exist. Keep the largest sum. Each node is visited once and needs O(1) work, so the time is O(n). The memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int loudestDinner(TreeNode root)`,tests:[[[[`4`,`2`,`7`,`9`,`1`,`null`,`3`]],`16`],[[[`6`]],`6`],[[[`2`]],`2`],[[[`2`,`3`,`3`]],`8`],[[[`3`,`null`,`1`,`0`,`null`,`4`,`2`]],`7`],[[[`4`,`4`,`null`,`null`,`1`,`2`,`0`,`2`]],`9`],[[[`3`,`null`,`4`,`4`,`0`,`1`,`null`,`1`,`0`,`2`]],`11`],[[[`1`,`8`,`3`,`null`,`3`,`2`,`null`,`6`,`5`,`1`,`null`,`1`,`4`]],`22`],[[[`10`,`7`,`5`,`4`,`null`,`8`,`1`,`0`,`10`,`6`,`1`,`8`,`5`]],`24`],[[[`5`,`5`,`2`,`5`,`12`,`9`,`2`,`null`,`9`,`6`,`7`,`null`,`0`,`9`,`9`,`7`]],`30`],[[[`1`,`4`,`null`,`2`,`null`,`null`,`1`,`10`,`12`,`4`,`14`,`0`,`null`,`0`,`5`,`2`,`15`,`null`,`15`,`null`,`11`,`null`,`null`,`1`]],`41`]],seed:1063,speed:`38081`},answers:{java:`import java.util.*;

class Solution {
    static int loudestDinner(TreeNode root) {
        int[] best = {0};
        walk(root, 0, best);
        return best[0];
    }

    static void walk(TreeNode host, int parent, int[] best) {
        if (host == null) return;
        int sum = parent + host.val;
        if (host.left != null) sum += host.left.val;
        if (host.right != null) sum += host.right.val;
        best[0] = Math.max(best[0], sum);
        walk(host.left, host.val, best);
        walk(host.right, host.val, best);
    }
}
`,pseudo:`function loudestDinner(root)
    best = [0]
    walk(root, 0, best)
    return best[0]

function walk(host, parent, best)
    if host is none
        return
    sum = parent + host.val
    if host.left is not none
        sum = sum + host.left.val
    if host.right is not none
        sum = sum + host.right.val
    best[0] = max(best[0], sum)
    walk(host.left, host.val, best)
    walk(host.right, host.val, best)`,python:`from prelude import *


def loudest_dinner(root):
    best = [0]
    walk(root, 0, best)
    return best[0]


def walk(host, parent, best):
    if host is None:
        return
    total = parent + host.val
    if host.left is not None:
        total += host.left.val
    if host.right is not None:
        total += host.right.val
    best[0] = max(best[0], total)
    walk(host.left, host.val, best)
    walk(host.right, host.val, best)
`,cpp:`void walk(TreeNode* host, int parent, int& best) {
    if (host == nullptr) return;
    int sum = parent + host->val;
    if (host->left != nullptr) sum += host->left->val;
    if (host->right != nullptr) sum += host->right->val;
    best = max(best, sum);
    walk(host->left, host->val, best);
    walk(host->right, host->val, best);
}

int loudestDinner(TreeNode* root) {
    int best = 0;
    walk(root, 0, best);
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LoudestDinner(TreeNode root) {
        int best = 0;
        Walk(root, 0, ref best);
        return best;
    }

    static void Walk(TreeNode host, int parent, ref int best) {
        if (host == null) return;
        int sum = parent + host.val;
        if (host.left != null) sum += host.left.val;
        if (host.right != null) sum += host.right.val;
        best = Math.Max(best, sum);
        Walk(host.left, host.val, ref best);
        Walk(host.right, host.val, ref best);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static void walk(struct TreeNode* host, int parent, int* best) {
    if (host == NULL) return;
    int sum = parent + host->val;
    if (host->left != NULL) sum += host->left->val;
    if (host->right != NULL) sum += host->right->val;
    *best = max(*best, sum);
    walk(host->left, host->val, best);
    walk(host->right, host->val, best);
}

int loudestDinner(struct TreeNode* root) {
    int best = 0;
    walk(root, 0, &best);
    return best;
}
`}},n2064:{question:"Bottles stand in a row, and `litres[i]` is the water in bottle i. At the end, each bottle must have at least `need` litres. You can only carry water from a bottle to a bottle further to the **right**. Carrying one litre over a distance of d places costs d.\nReturn the smallest total cost, or -1 if it is impossible.",limits:`- 1 to 100,000 bottles
- 0 <= litres[i], need <= 1,000`,note:`The third bottle gets its 2 litres from its neighbour, for the cost 2. The last bottle needs 3 litres: 1 from its neighbour for 1, and 2 from the first bottle for 2 × 4 = 8. Together this is 11.`,hints:[`When a bottle needs water, from which bottle should it come?`,`From the nearest one on the left that has too much. Which structure gives you the nearest one first?`,`Put each bottle with too much water on a stack. A bottle that needs water takes from the top, until the top has nothing left to give.`],solution:`Go from left to right. A bottle with more than it needs can give the rest to later bottles, so put it on a stack. A bottle that needs water takes it from the nearest bottle on the left, and this one is on top of the stack. Why is the nearest one best? Imagine that a bottle takes a litre from far away, while a nearer litre is used later or not at all. If you exchange the two litres, the sum of the distances is the same or smaller. So the nearest one is never wrong. If the top bottle has nothing left to give, remove it. If the stack is empty and water is still missing, return -1. Each step fills a bottle or empties one, so there are at most 2n steps. The time is O(n), and the memory is O(n). The cost can be larger than an int.`,tests:{sig:`long pourCost(int[] litres, int need)`,tests:[[[[7,5,1,4,0],3],`11`],[[[1,9],2],`-1`],[[[4,3],1],`0`],[[[3,5,1,6],3],`2`],[[[6,0,3,4,4,6],1],`1`],[[[8,3,6,1,2,0,5],2],`7`],[[[9,4,6,1,4,4,6],2],`1`],[[[8,4,1,6,2,3,6],1],`0`],[[[8,2,2,4,0,4,6],3],`12`],[[[9,1,1,6,3,5,6],2],`3`],[[[4,1,4,5,2,5,0],1],`1`]],seed:1064,speed:`8660378`},answers:{java:`import java.util.*;

class Solution {
    static long pourCost(int[] litres, int need) {
        int n = litres.length, size = 0;
        int[] stack = new int[n];
        long cost = 0;
        for (int i = 0; i < n; i++) {
            while (litres[i] < need) {
                if (size == 0) return -1;
                int from = stack[size - 1];
                int move = Math.min(need - litres[i], litres[from] - need);
                litres[from] -= move;
                litres[i] += move;
                cost += (long) move * (i - from);
                if (litres[from] == need) size--;
            }
            if (litres[i] > need) {
                stack[size] = i;
                size++;
            }
        }
        return cost;
    }
}
`,pseudo:`function pourCost(litres, need)
    n = length(litres)
    size = 0
    stack = new array of n times 0
    cost = 0
    for i from 0 to n - 1
        while litres[i] < need
            if size == 0
                return -1
            from = stack[size - 1]
            move = min(need - litres[i], litres[from] - need)
            litres[from] = litres[from] - move
            litres[i] = litres[i] + move
            cost = cost + move * (i - from)
            if litres[from] == need
                size = size - 1
        if litres[i] > need
            stack[size] = i
            size = size + 1
    return cost`,python:`from prelude import *


def pour_cost(litres, need):
    n = len(litres)
    size = 0
    stack = [0] * n
    cost = 0
    for i in range(n):
        while litres[i] < need:
            if size == 0:
                return -1
            from_ = stack[size - 1]
            move = min(need - litres[i], litres[from_] - need)
            litres[from_] -= move
            litres[i] += move
            cost += move * (i - from_)
            if litres[from_] == need:
                size -= 1
        if litres[i] > need:
            stack[size] = i
            size += 1
    return cost
`,cpp:`long long pourCost(vector<int>& litres, int need) {
    int n = (int) litres.size(), size = 0;
    vector<int> stack(n);
    long long cost = 0;
    for (int i = 0; i < n; i++) {
        while (litres[i] < need) {
            if (size == 0) return -1;
            int from = stack[size - 1];
            int move = min(need - litres[i], litres[from] - need);
            litres[from] -= move;
            litres[i] += move;
            cost += (long long) move * (i - from);
            if (litres[from] == need) size--;
        }
        if (litres[i] > need) {
            stack[size] = i;
            size++;
        }
    }
    return cost;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long PourCost(int[] litres, int need) {
        int n = litres.Length, size = 0;
        int[] stack = new int[n];
        long cost = 0;
        for (int i = 0; i < n; i++) {
            while (litres[i] < need) {
                if (size == 0) return -1;
                int from = stack[size - 1];
                int move = Math.Min(need - litres[i], litres[from] - need);
                litres[from] -= move;
                litres[i] += move;
                cost += (long) move * (i - from);
                if (litres[from] == need) size--;
            }
            if (litres[i] > need) {
                stack[size] = i;
                size++;
            }
        }
        return cost;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long pourCost(int* litres, int litresSize, int need) {
    int n = litresSize, size = 0;
    int* stack = calloc(n, sizeof(int));
    long long cost = 0;
    for (int i = 0; i < n; i++) {
        while (litres[i] < need) {
            if (size == 0) return -1;
            int from = stack[size - 1];
            int move = min(need - litres[i], litres[from] - need);
            litres[from] -= move;
            litres[i] += move;
            cost += (long long) move * (i - from);
            if (litres[from] == need) size--;
        }
        if (litres[i] > need) {
            stack[size] = i;
            size++;
        }
    }
    return cost;
}
`}},n2065:{question:"There are `n` people with the numbers 0 to n - 1. A pair `[a, b]` in `friends` means that a and b are friends. The person 0 begins to believe a strange story.\nThe person i believes the story as soon as at least `need[i]` of their friends believe it. Nobody ever stops believing it. Return how many people believe the story at the end.",limits:`- 1 to 50,000 people, 0 to 100,000 pairs, each at most once
- 1 <= need[i] <= 50,000`,note:`The person 1 believes it because of 0. Then the person 2 has two friends who believe it. The person 3 needs two, but only 2 believes it, because 4 waits for 3.`,hints:[`When somebody begins to believe the story, whose situation changes?`,`Only that of their friends. Each of them now has one more friend who believes it.`,"Use a queue. Take a person out, lower the number `need` of each friend by one, and put a friend into the queue when this number becomes 0."],solution:`This is a breadth-first search with a small change. Normally, a neighbour is reached with the first contact. Here, a person needs several contacts. So keep a counter for each person: how many believing friends are still missing. Put the person 0 into the queue. When a person comes out, all their friends have one believing friend more, so lower their counters by one. If a counter becomes exactly 0, this friend believes the story now and goes into the queue. It can become 0 only once, so nobody enters the queue twice. The person 0 is a special case: set the counter to 0 at the beginning, and it can then only become negative. The order of the queue doesn’t change the result. Each friendship is looked at twice, so the time is O(n + m), and the memory is O(n + m).`,tests:{sig:`int believers(int n, int[][] friends, int[] need)`,tests:[[[5,[[0,1],[0,2],[1,2],[2,3],[3,4]],[1,1,2,2,1]],`3`],[[2,[],[1,1]],`1`],[[2,[[0,1]],[2,2]],`1`],[[4,[[0,2],[0,3]],[2,1,1,1]],`3`],[[6,[[2,3],[4,3],[4,5],[4,2],[2,1],[3,5],[5,1]],[2,1,1,1,1,2]],`1`],[[7,[[1,3],[5,3],[0,2],[3,6],[2,3],[4,3],[6,2],[1,2],[2,4]],[1,1,1,2,2,2,1]],`6`],[[9,[[3,5],[7,2],[8,1],[2,8],[0,6],[7,3],[5,2],[0,5],[0,1],[0,4]],[2,1,1,1,1,2,1,2,1]],`9`],[[11,[[5,3],[10,5],[4,3],[3,0],[2,1],[6,5],[10,2],[6,0],[2,0],[5,7],[5,1],[4,8],[7,8],[10,1]],[1,1,1,1,1,1,2,1,1,1,1]],`10`],[[13,[[11,3],[7,9],[6,8],[6,2],[6,11],[1,12],[6,10],[12,0],[4,9],[5,1],[4,10],[7,8],[1,2],[3,1],[5,6],[4,11],[4,12],[10,8],[9,0],[2,7],[2,3],[5,3]],[2,2,2,1,1,1,1,2,1,1,2,1,1]],`13`],[[15,[[9,11],[0,13],[0,9],[2,1],[13,7],[12,1],[0,5],[13,9],[5,12],[6,4],[3,6],[9,8],[3,4],[2,8],[1,10],[3,9],[6,14],[7,1],[1,5]],[2,1,1,1,1,2,1,1,1,1,1,2,1,1,1]],`14`],[[17,[[0,13],[1,9],[13,2],[13,7],[15,3],[0,14],[11,16],[7,3],[7,0],[5,6],[6,2],[4,8],[10,1],[14,13],[10,7],[10,6],[8,2],[9,13],[12,5],[15,10],[4,13],[8,10],[5,11],[10,11],[15,9],[7,8],[1,2],[13,16]],[2,1,1,2,2,1,1,1,1,1,1,2,1,2,1,1,2]],`17`]],seed:1065,speed:`47415`},answers:{java:`import java.util.*;

class Solution {
    static int believers(int n, int[][] friends, int[] need) {
        int m = friends.length;
        int[] first = new int[n], other = new int[2 * m];
        for (int i = 0; i < n; i++) first[i] = -1;
        for (int e = 0; e < 2 * m; e++) {
            int from = friends[e / 2][e % 2];
            other[e] = first[from];
            first[from] = e;
        }
        int[] queue = new int[n];
        need[0] = 0;
        int head = 0, tail = 1;
        while (head < tail) {
            int now = queue[head];
            head++;
            for (int e = first[now]; e >= 0; e = other[e]) {
                int pal = friends[e / 2][1 - e % 2];
                need[pal]--;
                if (need[pal] == 0) {
                    queue[tail] = pal;
                    tail++;
                }
            }
        }
        return tail;
    }
}
`,pseudo:`function believers(n, friends, need)
    m = length(friends)
    first = new array of n times 0
    other = new array of 2 * m times 0
    for i from 0 to n - 1
        first[i] = -1
    for e from 0 to 2 * m - 1
        from = friends[floor(e / 2)][e % 2]
        other[e] = first[from]
        first[from] = e
    queue = new array of n times 0
    need[0] = 0
    head = 0
    tail = 1
    while head < tail
        now = queue[head]
        head = head + 1
        e = first[now]
        while e >= 0
            pal = friends[floor(e / 2)][1 - e % 2]
            need[pal] = need[pal] - 1
            if need[pal] == 0
                queue[tail] = pal
                tail = tail + 1
            e = other[e]
    return tail`,python:`from prelude import *


def believers(n, friends, need):
    m = len(friends)
    first = [0] * n
    other = [0] * (2 * m)
    for i in range(n):
        first[i] = -1
    for e in range(2 * m):
        from_ = friends[e // 2][e % 2]
        other[e] = first[from_]
        first[from_] = e
    queue = [0] * n
    need[0] = 0
    head = 0
    tail = 1
    while head < tail:
        now = queue[head]
        head += 1
        e = first[now]
        while e >= 0:
            pal = friends[e // 2][1 - e % 2]
            need[pal] -= 1
            if need[pal] == 0:
                queue[tail] = pal
                tail += 1
            e = other[e]
    return tail
`,cpp:`int believers(int n, vector<vector<int>>& friends, vector<int>& need) {
    int m = (int) friends.size();
    vector<int> first(n), other(2 * m);
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = friends[e / 2][e % 2];
        other[e] = first[from];
        first[from] = e;
    }
    vector<int> queue(n);
    need[0] = 0;
    int head = 0, tail = 1;
    while (head < tail) {
        int now = queue[head];
        head++;
        for (int e = first[now]; e >= 0; e = other[e]) {
            int pal = friends[e / 2][1 - e % 2];
            need[pal]--;
            if (need[pal] == 0) {
                queue[tail] = pal;
                tail++;
            }
        }
    }
    return tail;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Believers(int n, int[][] friends, int[] need) {
        int m = friends.Length;
        int[] first = new int[n], other = new int[2 * m];
        for (int i = 0; i < n; i++) first[i] = -1;
        for (int e = 0; e < 2 * m; e++) {
            int from = friends[e / 2][e % 2];
            other[e] = first[from];
            first[from] = e;
        }
        int[] queue = new int[n];
        need[0] = 0;
        int head = 0, tail = 1;
        while (head < tail) {
            int now = queue[head];
            head++;
            for (int e = first[now]; e >= 0; e = other[e]) {
                int pal = friends[e / 2][1 - e % 2];
                need[pal]--;
                if (need[pal] == 0) {
                    queue[tail] = pal;
                    tail++;
                }
            }
        }
        return tail;
    }
}
`,c:`int believers(int n, int** friends, int friendsSize, int* friendsColSize, int* need, int needSize) {
    int m = friendsSize;
    int* first = calloc(n, sizeof(int));
    int* other = calloc(2 * m, sizeof(int));
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = friends[e / 2][e % 2];
        other[e] = first[from];
        first[from] = e;
    }
    int* queue = calloc(n, sizeof(int));
    need[0] = 0;
    int head = 0, tail = 1;
    while (head < tail) {
        int now = queue[head];
        head++;
        for (int e = first[now]; e >= 0; e = other[e]) {
            int pal = friends[e / 2][1 - e % 2];
            need[pal]--;
            if (need[pal] == 0) {
                queue[tail] = pal;
                tail++;
            }
        }
    }
    return tail;
}
`}},n2066:{question:"Emma has two purses with `a` and `b` euros. At the market, the thing i costs `price[i]` euros and gives her `joy[i]` points of joy. She can buy each thing at most once. She pays each thing completely from **one** purse, because the sellers don’t take money from two purses.\nReturn the largest possible joy.",limits:`- 1 to 100 things
- 0 <= a, b <= 200
- 1 <= price[i] <= 200 and 0 <= joy[i] <= 1,000`,note:`She pays 5 euros from the first purse for 9 points, and 3 + 3 euros from the second purse for 8 points. In the second example, both purses together have enough, but one alone doesn’t.`,hints:[`With only one purse, this is a famous problem. What did you remember there?`,`The best joy for each amount of money. With two purses, you need it for each pair of amounts.`,`For each thing, there are three choices: don’t buy it, pay from the first purse, or pay from the second one. Go through the amounts from large to small, so that each thing is bought only once.`],solution:`With one purse, we would keep the best joy for each amount of money. With two purses, the amounts are independent, so we need a table: best[x][y] is the most joy with x euros in the first purse and y euros in the second one. For each thing, there are three choices. Don’t buy it, then nothing changes. Pay from the first purse: best[x - price][y] + joy. Or pay from the second one: best[x][y - price] + joy. If we go through x and y from large to small, the values on the right side don’t contain this thing yet, so nothing is bought twice. Filling the purses one after the other is wrong: the best choice for the first purse can take away the things that the second one needs. The time is O(n × a × b), which is 4 million steps, and the memory is O(a × b).`,tests:{sig:`int mostJoy(int[] price, int[] joy, int a, int b)`,tests:[[[[4,3,3,5],[5,4,4,9],5,6],`17`],[[[7],[3],4,4],`0`],[[[4,3],[8,0],9,9],`8`],[[[5,5,3,6],[4,7,5,9],4,6],`14`],[[[2,1,3,5,6,6],[4,6,5,6,0,4],6,9],`21`],[[[7,7,4,7,7,5,2],[1,1,3,5,3,5,4],7,8],`14`],[[[5,1,4,1,2,1,7],[7,8,7,3,8,4,4],11,3],`37`],[[[6,2,1,6,1,6,7],[0,2,8,1,8,1,8],5,6],`19`],[[[6,5,1,2,2,1,3],[6,7,2,3,9,6,7],8,5],`32`],[[[6,1,5,5,3,2,1],[1,9,2,1,7,7,8],11,8],`34`],[[[3,1,2,6,1,5,3],[0,1,9,3,4,4,4],3,6],`18`]],seed:1066,speed:`19223`},answers:{java:`import java.util.*;

class Solution {
    static int mostJoy(int[] price, int[] joy, int a, int b) {
        int[][] best = new int[a + 1][b + 1];
        for (int i = 0; i < price.length; i++) {
            for (int x = a; x >= 0; x--) {
                for (int y = b; y >= 0; y--) {
                    if (x >= price[i]) best[x][y] = Math.max(best[x][y], best[x - price[i]][y] + joy[i]);
                    if (y >= price[i]) best[x][y] = Math.max(best[x][y], best[x][y - price[i]] + joy[i]);
                }
            }
        }
        return best[a][b];
    }
}
`,pseudo:`function mostJoy(price, joy, a, b)
    best = new table of a + 1 by b + 1, all 0
    for i from 0 to length(price) - 1
        for x from a down to 0
            for y from b down to 0
                if x >= price[i]
                    best[x][y] = max(best[x][y], best[x - price[i]][y] + joy[i])
                if y >= price[i]
                    best[x][y] = max(best[x][y], best[x][y - price[i]] + joy[i])
    return best[a][b]`,python:`from prelude import *


def most_joy(price, joy, a, b):
    best = [[0] * (b + 1) for _ in range(a + 1)]
    for i in range(len(price)):
        for x in range(a, -1, -1):
            for y in range(b, -1, -1):
                if x >= price[i]:
                    best[x][y] = max(best[x][y], best[x - price[i]][y] + joy[i])
                if y >= price[i]:
                    best[x][y] = max(best[x][y], best[x][y - price[i]] + joy[i])
    return best[a][b]
`,cpp:`int mostJoy(vector<int>& price, vector<int>& joy, int a, int b) {
    vector<vector<int>> best(a + 1, vector<int>(b + 1));
    for (int i = 0; i < (int) price.size(); i++) {
        for (int x = a; x >= 0; x--) {
            for (int y = b; y >= 0; y--) {
                if (x >= price[i]) best[x][y] = max(best[x][y], best[x - price[i]][y] + joy[i]);
                if (y >= price[i]) best[x][y] = max(best[x][y], best[x][y - price[i]] + joy[i]);
            }
        }
    }
    return best[a][b];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostJoy(int[] price, int[] joy, int a, int b) {
        int[][] best = Enumerable.Range(0, a + 1).Select(_ => new int[b + 1]).ToArray();
        for (int i = 0; i < price.Length; i++) {
            for (int x = a; x >= 0; x--) {
                for (int y = b; y >= 0; y--) {
                    if (x >= price[i]) best[x][y] = Math.Max(best[x][y], best[x - price[i]][y] + joy[i]);
                    if (y >= price[i]) best[x][y] = Math.Max(best[x][y], best[x][y - price[i]] + joy[i]);
                }
            }
        }
        return best[a][b];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int mostJoy(int* price, int priceSize, int* joy, int joySize, int a, int b) {
    int** best = grid_int(a + 1, b + 1);
    for (int i = 0; i < priceSize; i++) {
        for (int x = a; x >= 0; x--) {
            for (int y = b; y >= 0; y--) {
                if (x >= price[i]) best[x][y] = max(best[x][y], best[x - price[i]][y] + joy[i]);
                if (y >= price[i]) best[x][y] = max(best[x][y], best[x][y - price[i]] + joy[i]);
            }
        }
    }
    return best[a][b];
}
`}},n2067:{question:"A sign has `k` lamps. Each card is a number, and if you write it with ones and zeros, each one switches a lamp on. If you put two cards into the sign, a lamp is on if at least one of the two cards has a one at its place.\nReturn the number of pairs of cards that switch on all k lamps.",limits:`- 1 to 100,000 cards
- 1 <= k <= 10 and 0 <= cards[i] < 2^k`,note:`The card 7 has all lamps, so it makes a pair with each of the 4 other cards. The pairs 5 with 2, 5 with 3, 5 with 6 and 3 with 6 work too. The pair 2 with 3 has no lamp at the first place.`,hints:[`Comparing all pairs of 100,000 cards takes 5 billion steps. How many different cards can there be?`,`At most 2^10 = 1,024. So count how often each card appears.`,`Compare each two different kinds of cards, and multiply their counts. The only card that makes a pair with itself is the full one.`],solution:"There are many cards, but few kinds of cards: with 10 lamps, there are only 1,024 different numbers. So first count how many cards of each kind there are. Then go through all pairs of kinds x < y. Two cards light everything if `x | y` is the full number 2^k - 1. In this case, each card of the first kind makes a pair with each card of the second kind, so add count[x] × count[y]. At last, there are pairs of two equal cards. They work only if the card alone lights everything. If there are c full cards, they make c × (c - 1) / 2 pairs. The time is O(n + 4^k), which is about a million steps, and the memory is O(2^k). The number of pairs needs 64 bits.",tests:{sig:`long lightPairs(int[] cards, int k)`,tests:[[[[5,2,7,3,6],3],`8`],[[[0,0],1],`0`],[[[0,1],3],`0`],[[[1,0,4,4],3],`0`],[[[0,2,2,3,2,0],2],`5`],[[[2,0,2,1,0,1,1],2],`6`],[[[0,1,0,1,0,1,0,0,1],1],`26`],[[[3,3,2,0,2,1,0,1,3,0,0],2],`31`],[[[3,7,3,5,0,3,0,6,6,6,4,5,7],3],`47`],[[[0,2,2,3,1,2,2,0,2,0,0,3,1,3,0],2],`49`],[[[3,1,7,2,7,2,6,2,4,3,1,7,4,0,0,0,7],3],`66`]],seed:1067,speed:`282371018`},answers:{java:`import java.util.*;

class Solution {
    static long lightPairs(int[] cards, int k) {
        int kinds = 1 << k, full = kinds - 1;
        long[] count = new long[kinds];
        for (int c : cards) count[c]++;
        long pairs = count[full] * (count[full] - 1) / 2;
        for (int x = 0; x < kinds; x++) {
            for (int y = x + 1; y < kinds; y++) {
                if ((x | y) == full) pairs += count[x] * count[y];
            }
        }
        return pairs;
    }
}
`,pseudo:`function lightPairs(cards, k)
    kinds = 2^k
    full = kinds - 1
    count = new array of kinds times 0
    for each c in cards
        count[c] = count[c] + 1
    pairs = floor(count[full] * (count[full] - 1) / 2)
    for x from 0 to kinds - 1
        for y from x + 1 to kinds - 1
            if (x OR y) == full
                pairs = pairs + count[x] * count[y]
    return pairs`,python:`from prelude import *


def light_pairs(cards, k):
    kinds = 2**k
    full = kinds - 1
    count = [0] * kinds
    for c in cards:
        count[c] += 1
    pairs = count[full] * (count[full] - 1) // 2
    for x in range(kinds):
        for y in range(x + 1, kinds):
            if (x | y) == full:
                pairs += count[x] * count[y]
    return pairs
`,cpp:`long long lightPairs(vector<int>& cards, int k) {
    int kinds = 1 << k, full = kinds - 1;
    vector<long long> count(kinds);
    for (int c : cards) count[c]++;
    long long pairs = count[full] * (count[full] - 1) / 2;
    for (int x = 0; x < kinds; x++) {
        for (int y = x + 1; y < kinds; y++) {
            if ((x | y) == full) pairs += count[x] * count[y];
        }
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LightPairs(int[] cards, int k) {
        int kinds = 1 << k, full = kinds - 1;
        long[] count = new long[kinds];
        foreach (int c in cards) count[c]++;
        long pairs = count[full] * (count[full] - 1) / 2;
        for (int x = 0; x < kinds; x++) {
            for (int y = x + 1; y < kinds; y++) {
                if ((x | y) == full) pairs += count[x] * count[y];
            }
        }
        return pairs;
    }
}
`,c:`long long lightPairs(int* cards, int cardsSize, int k) {
    int kinds = 1 << k, full = kinds - 1;
    long long* count = calloc(kinds, sizeof(long long));
    for (int i = 0; i < cardsSize; i++) {
        int c = cards[i];
        count[c]++;
    }
    long long pairs = count[full] * (count[full] - 1) / 2;
    for (int x = 0; x < kinds; x++) {
        for (int y = x + 1; y < kinds; y++) {
            if ((x | y) == full) pairs += count[x] * count[y];
        }
    }
    return pairs;
}
`}},n2068:{question:"The floor of a hall is a grid. 0 is empty, 1 is a mirror that stands like `/`, and 2 is a mirror that stands like `\\`. A ray of light comes in from the left side, into the row `row`, and moves to the right. Each mirror turns it by a quarter turn, and it goes on until it leaves the hall.\nReturn how many different fields the ray touches. Fields with mirrors count too.",limits:`- 1 to 500 rows and 1 to 500 columns`,note:`The ray goes right to the first mirror, then down, then right to the last mirror, and then up to the corner. There it turns to the left, and it comes back to the first mirror from the right. This one sends it up and out of the hall. It touches 9 different fields.`,hints:[`Follow the ray field by field. What do you have to know at each moment?`,`The place and the direction. Write the direction as two numbers: the change of the row and the change of the column.`,`The mirror \\ swaps the two numbers. The mirror / swaps them and changes both signs. Mark each field that you touch.`],solution:"Just follow the ray. The direction is a pair of numbers: the change of the row and the change of the column. Moving to the right is (0, 1). At the mirror `\\`, right becomes down, down becomes right, left becomes up, and up becomes left. That means: swap the two numbers. At the mirror `/`, right becomes up, up becomes right, and so on: swap the numbers and change both signs. Mark each touched field, so that a field that the ray crosses twice counts only once. Can the ray run in a circle forever? No. Each step can be undone in exactly one way, so a circle would have no place where the ray could have come in from outside. So each field is touched at most twice, and the time and the memory are O(rows × columns).",tests:{sig:`int litFields(int[][] hall, int row)`,tests:[[[[[0,2,0,2],[0,0,0,0],[0,2,0,1]],0],`9`],[[[[1,0]],0],`1`],[[[[1,2,2],[0,0,1],[0,0,0]],0],`1`],[[[[2,1,0,0],[0,0,2,0],[0,2,0,0]],1],`4`],[[[[1,0,0],[2,2,0]],1],`1`],[[[[1,1],[1,0]],0],`1`],[[[[0,0,0,2],[0,2,0,0]],0],`5`],[[[[0,0,1],[1,0,1],[0,1,0],[0,0,0]],2],`4`],[[[[2,2,1,0],[0,2,2,2]],1],`2`],[[[[1,0],[2,2],[0,0],[0,2]],3],`2`],[[[[0,2,2],[1,0,1],[2,2,0],[0,0,0]],0],`5`]],seed:1068,speed:`1628`},answers:{java:`import java.util.*;

class Solution {
    static int litFields(int[][] hall, int row) {
        int rows = hall.length, cols = hall[0].length, lit = 0;
        boolean[][] seen = new boolean[rows][cols];
        int r = row, c = 0, dr = 0, dc = 1;
        while (r >= 0 && c >= 0 && r < rows && c < cols) {
            if (!seen[r][c]) lit++;
            seen[r][c] = true;
            if (hall[r][c] > 0) {
                int t = dr;
                dr = dc;
                dc = t;
                if (hall[r][c] == 1) {
                    dr = -dr;
                    dc = -dc;
                }
            }
            r += dr;
            c += dc;
        }
        return lit;
    }
}
`,pseudo:`function litFields(hall, row)
    rows = length(hall)
    cols = length(hall[0])
    lit = 0
    seen = new table of rows by cols, all false
    r = row
    c = 0
    dr = 0
    dc = 1
    while r >= 0 and c >= 0 and r < rows and c < cols
        if not seen[r][c]
            lit = lit + 1
        seen[r][c] = true
        if hall[r][c] > 0
            t = dr
            dr = dc
            dc = t
            if hall[r][c] == 1
                dr = -dr
                dc = -dc
        r = r + dr
        c = c + dc
    return lit`,python:`from prelude import *


def lit_fields(hall, row):
    rows = len(hall)
    cols = len(hall[0])
    lit = 0
    seen = [[False] * cols for _ in range(rows)]
    r = row
    c = 0
    dr = 0
    dc = 1
    while r >= 0 and c >= 0 and r < rows and c < cols:
        if not seen[r][c]:
            lit += 1
        seen[r][c] = True
        if hall[r][c] > 0:
            t = dr
            dr = dc
            dc = t
            if hall[r][c] == 1:
                dr = -dr
                dc = -dc
        r += dr
        c += dc
    return lit
`,cpp:`int litFields(vector<vector<int>>& hall, int row) {
    int rows = (int) hall.size(), cols = (int) hall[0].size(), lit = 0;
    vector<vector<bool>> seen(rows, vector<bool>(cols));
    int r = row, c = 0, dr = 0, dc = 1;
    while (r >= 0 && c >= 0 && r < rows && c < cols) {
        if (!seen[r][c]) lit++;
        seen[r][c] = true;
        if (hall[r][c] > 0) {
            int t = dr;
            dr = dc;
            dc = t;
            if (hall[r][c] == 1) {
                dr = -dr;
                dc = -dc;
            }
        }
        r += dr;
        c += dc;
    }
    return lit;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LitFields(int[][] hall, int row) {
        int rows = hall.Length, cols = hall[0].Length, lit = 0;
        bool[][] seen = Enumerable.Range(0, rows).Select(_ => new bool[cols]).ToArray();
        int r = row, c = 0, dr = 0, dc = 1;
        while (r >= 0 && c >= 0 && r < rows && c < cols) {
            if (!seen[r][c]) lit++;
            seen[r][c] = true;
            if (hall[r][c] > 0) {
                int t = dr;
                dr = dc;
                dc = t;
                if (hall[r][c] == 1) {
                    dr = -dr;
                    dc = -dc;
                }
            }
            r += dr;
            c += dc;
        }
        return lit;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

int litFields(int** hall, int hallSize, int* hallColSize, int row) {
    int rows = hallSize, cols = hallColSize[0], lit = 0;
    bool** seen = grid_bool(rows, cols);
    int r = row, c = 0, dr = 0, dc = 1;
    while (r >= 0 && c >= 0 && r < rows && c < cols) {
        if (!seen[r][c]) lit++;
        seen[r][c] = true;
        if (hall[r][c] > 0) {
            int t = dr;
            dr = dc;
            dc = t;
            if (hall[r][c] == 1) {
                dr = -dr;
                dc = -dc;
            }
        }
        r += dr;
        c += dc;
    }
    return lit;
}
`}},n2069:JSON.parse(`{"question":"You print the string \`text\` with stamps. The stamp i prints the word \`stamps[i]\`, and using it once costs \`cost[i]\`. You can use each stamp as often as you like. The prints stand side by side, without a gap and without printing over each other.\\nReturn the smallest cost for the whole text, or -1 if it is impossible.","limits":"- 1 to 5,000 letters in the text\\n- 1 to 1,000 stamps with 1 to 50 small letters\\n- 1 <= cost[i] <= 10,000","note":"Print b, an, an and a for 1 + 3 + 3 + 2 = 9. The way ban, an, a costs 12, and ban, a, na costs 12 too.","hints":["Let cost[i] be the smallest cost for the first i letters. Which stamps can come next?","All stamps that fit from the place i on. Testing each stamp letter by letter is slow. Many stamps begin with the same letters, so what could you share?","Put all stamps into a trie. From each place i, walk down the trie along the text. Each time a stamp ends, you can improve a later place."],"solution":"Let best[i] be the smallest cost for the first i letters. best[0] is 0. From a place i that can be reached, we may use each stamp that fits there. If it has the length l, then best[i + l] can become best[i] + its cost. Testing 1,000 stamps with up to 50 letters at 5,000 places would take up to 250 million steps. A trie does all these tests at once: stamps with the same beginning share the same path. From the place i, walk down the trie along the letters of the text. At each node where a stamp ends, improve the later place. Stop when the path ends, which is after at most 50 letters. If two stamps have the same word, the trie keeps the cheaper one. For a text with n letters and stamps with at most m letters, the time is O(n × m), plus the letters of all stamps for building the trie. The memory is the size of the trie.","tests":{"sig":"int printCost(String text, String[] stamps, int[] cost)","tests":[[["banana",["ban","a","na","an","b"],[7,2,3,3,1]],"9"],[["ab",["a"],[1]],"-1"],[["baa",["bb","b","baa","b"],[8,8,3,7]],"3"],[["aaa",["abb","a","a","ab","a"],[7,8,3,8,7]],"9"],[["bbbbbb",["bb","bab"],[2,9]],"6"],[["babaab",["aa","b","ab","a"],[5,8,9,7]],"30"],[["bbaabaab",["a","bb","aab"],[7,2,9]],"20"],[["babaaaaaaaa",["b","aaa","ba","a","aa"],[6,1,3,3,1]],"9"],[["abbaaabaabba",["a","bba","a","ba","b"],[1,9,7,2,4]],"18"],[["bbbbbbbbbbbbbb",["bb","bbb","bbb"],[1,7,1]],"5"],[["abbbbabbbbabbaabb",["aa","bb","abb","abb","bb"],[1,1,2,5,4]],"10"]],"seed":1069,"speed":"578846"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int printCost(String text, String[] stamps, int[] cost) {\\n        int places = 1, n = text.length();\\n        for (String s : stamps) places += s.length();\\n        int[][] next = new int[places][26];\\n        int[] price = new int[places];\\n        int used = 1;\\n        for (int i = 0; i < stamps.length; i++) {\\n            int at = 0;\\n            for (int j = 0; j < stamps[i].length(); j++) {\\n                int c = stamps[i].charAt(j) - 'a';\\n                if (next[at][c] == 0) {\\n                    next[at][c] = used;\\n                    used++;\\n                }\\n                at = next[at][c];\\n            }\\n            if (price[at] == 0 || cost[i] < price[at]) price[at] = cost[i];\\n        }\\n        int[] best = new int[n + 1];\\n        for (int i = 1; i <= n; i++) best[i] = -1;\\n        for (int i = 0; i < n; i++) {\\n            if (best[i] < 0) continue;\\n            int at = 0;\\n            for (int j = i; j < n; j++) {\\n                at = next[at][text.charAt(j) - 'a'];\\n                if (at == 0) break;\\n                if (price[at] == 0) continue;\\n                int sum = best[i] + price[at];\\n                if (best[j + 1] < 0 || sum < best[j + 1]) best[j + 1] = sum;\\n            }\\n        }\\n        return best[n];\\n    }\\n}\\n","pseudo":"function printCost(text, stamps, cost)\\n    places = 1\\n    n = length(text)\\n    for each s in stamps\\n        places = places + length(s)\\n    next = new table of places by 26, all 0\\n    price = new array of places times 0\\n    used = 1\\n    for i from 0 to length(stamps) - 1\\n        at = 0\\n        for j from 0 to length(stamps[i]) - 1\\n            c = stamps[i][j] - 'a'\\n            if next[at][c] == 0\\n                next[at][c] = used\\n                used = used + 1\\n            at = next[at][c]\\n        if price[at] == 0 or cost[i] < price[at]\\n            price[at] = cost[i]\\n    best = new array of n + 1 times 0\\n    for i from 1 to n\\n        best[i] = -1\\n    for i from 0 to n - 1\\n        if best[i] < 0\\n            continue\\n        at = 0\\n        for j from i to n - 1\\n            at = next[at][text[j] - 'a']\\n            if at == 0\\n                break\\n            if price[at] == 0\\n                continue\\n            sum = best[i] + price[at]\\n            if best[j + 1] < 0 or sum < best[j + 1]\\n                best[j + 1] = sum\\n    return best[n]","python":"from prelude import *\\n\\n\\ndef print_cost(text, stamps, cost):\\n    places = 1\\n    n = len(text)\\n    for s in stamps:\\n        places += len(s)\\n    next_ = [[0] * 26 for _ in range(places)]\\n    price = [0] * places\\n    used = 1\\n    for i in range(len(stamps)):\\n        at = 0\\n        for j in range(len(stamps[i])):\\n            c = ord(stamps[i][j]) - ord(\\"a\\")\\n            if next_[at][c] == 0:\\n                next_[at][c] = used\\n                used += 1\\n            at = next_[at][c]\\n        if price[at] == 0 or cost[i] < price[at]:\\n            price[at] = cost[i]\\n    best = [0] * (n + 1)\\n    for i in range(1, n + 1):\\n        best[i] = -1\\n    for i in range(n):\\n        if best[i] < 0:\\n            continue\\n        at = 0\\n        for j in range(i, n):\\n            at = next_[at][ord(text[j]) - ord(\\"a\\")]\\n            if at == 0:\\n                break\\n            if price[at] == 0:\\n                continue\\n            total = best[i] + price[at]\\n            if best[j + 1] < 0 or total < best[j + 1]:\\n                best[j + 1] = total\\n    return best[n]\\n","cpp":"int printCost(string text, vector<string>& stamps, vector<int>& cost) {\\n    int places = 1, n = (int) text.size();\\n    for (const string& s : stamps) places += (int) s.size();\\n    vector<vector<int>> next(places, vector<int>(26));\\n    vector<int> price(places);\\n    int used = 1;\\n    for (int i = 0; i < (int) stamps.size(); i++) {\\n        int at = 0;\\n        for (int j = 0; j < (int) stamps[i].size(); j++) {\\n            int c = stamps[i][j] - 'a';\\n            if (next[at][c] == 0) {\\n                next[at][c] = used;\\n                used++;\\n            }\\n            at = next[at][c];\\n        }\\n        if (price[at] == 0 || cost[i] < price[at]) price[at] = cost[i];\\n    }\\n    vector<int> best(n + 1);\\n    for (int i = 1; i <= n; i++) best[i] = -1;\\n    for (int i = 0; i < n; i++) {\\n        if (best[i] < 0) continue;\\n        int at = 0;\\n        for (int j = i; j < n; j++) {\\n            at = next[at][text[j] - 'a'];\\n            if (at == 0) break;\\n            if (price[at] == 0) continue;\\n            int sum = best[i] + price[at];\\n            if (best[j + 1] < 0 || sum < best[j + 1]) best[j + 1] = sum;\\n        }\\n    }\\n    return best[n];\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int PrintCost(string text, string[] stamps, int[] cost) {\\n        int places = 1, n = text.Length;\\n        foreach (string s in stamps) places += s.Length;\\n        int[][] next = Enumerable.Range(0, places).Select(_ => new int[26]).ToArray();\\n        int[] price = new int[places];\\n        int used = 1;\\n        for (int i = 0; i < stamps.Length; i++) {\\n            int at = 0;\\n            for (int j = 0; j < stamps[i].Length; j++) {\\n                int c = stamps[i][j] - 'a';\\n                if (next[at][c] == 0) {\\n                    next[at][c] = used;\\n                    used++;\\n                }\\n                at = next[at][c];\\n            }\\n            if (price[at] == 0 || cost[i] < price[at]) price[at] = cost[i];\\n        }\\n        int[] best = new int[n + 1];\\n        for (int i = 1; i <= n; i++) best[i] = -1;\\n        for (int i = 0; i < n; i++) {\\n            if (best[i] < 0) continue;\\n            int at = 0;\\n            for (int j = i; j < n; j++) {\\n                at = next[at][text[j] - 'a'];\\n                if (at == 0) break;\\n                if (price[at] == 0) continue;\\n                int sum = best[i] + price[at];\\n                if (best[j + 1] < 0 || sum < best[j + 1]) best[j + 1] = sum;\\n            }\\n        }\\n        return best[n];\\n    }\\n}\\n","c":"static int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\nint printCost(char* text, char** stamps, int stampsSize, int* cost, int costSize) {\\n    int places = 1, n = (int) strlen(text);\\n    for (int k = 0; k < stampsSize; k++) {\\n        char* s = stamps[k];\\n        places += (int) strlen(s);\\n    }\\n    int** next = grid_int(places, 26);\\n    int* price = calloc(places, sizeof(int));\\n    int used = 1;\\n    for (int i = 0; i < stampsSize; i++) {\\n        int at = 0;\\n        for (int j = 0; j < (int) strlen(stamps[i]); j++) {\\n            int c = stamps[i][j] - 'a';\\n            if (next[at][c] == 0) {\\n                next[at][c] = used;\\n                used++;\\n            }\\n            at = next[at][c];\\n        }\\n        if (price[at] == 0 || cost[i] < price[at]) price[at] = cost[i];\\n    }\\n    int* best = calloc(n + 1, sizeof(int));\\n    for (int i = 1; i <= n; i++) best[i] = -1;\\n    for (int i = 0; i < n; i++) {\\n        if (best[i] < 0) continue;\\n        int at = 0;\\n        for (int j = i; j < n; j++) {\\n            at = next[at][text[j] - 'a'];\\n            if (at == 0) break;\\n            if (price[at] == 0) continue;\\n            int sum = best[i] + price[at];\\n            if (best[j + 1] < 0 || sum < best[j + 1]) best[j + 1] = sum;\\n        }\\n    }\\n    return best[n];\\n}\\n"}}`),n2070:JSON.parse('{"question":"You live in the town 0 and must be in the town n - 1 at the minute `time` at the latest. The road `[a, b, m, close]` connects the towns a and b in both directions, and driving over it takes m minutes. In the evening, the roads are closed for repairs. You must have left this road by the minute `close`.\\nYou start at the minute 0 or later. Return the latest minute at which you can leave home, or -1 if you can’t be there in time.","limits":"- 2 to 20,000 towns, 0 to 50,000 roads\\n- 1 <= m <= 10,000 and 0 <= close, time <= 1,000,000,000","note":"Over the town 1, you must be there at the minute 20, so you leave at 15. Over the town 2, you must arrive at the end by 25, so you leave the town 2 at 16 and your home at 12.","hints":["Searching forward, you don’t know when to start. Where do you know the time?","At the end. So go backwards: for each town, find the latest minute at which you may still leave it.","For a road from a to b: you must reach b before you have to leave it and before the road closes. So latest[a] = min(latest[b], close) - m. Take the town with the largest time first, as in Dijkstra."],"solution":"Forwards, we would have to try all starting times. Backwards, everything is clear: in the last town, we may arrive until the minute `time`. Let latest[x] be the latest minute at which we can leave the town x and still be on time. If we take a road from a to b, we must arrive in b by latest[b], and also before the road closes. So this way gives min(latest[b], close) - m for the town a, and we want the largest value over all roads. Going one road further back always makes the time smaller. So the town with the largest known time can’t be improved any more. This is the idea of Dijkstra, only with \\"largest\\" instead of \\"smallest\\". The heap gives the smallest number first, so we store `time - latest`, which is how much earlier we must leave. Values below 0 are not allowed, because we can’t leave before the minute 0. The time is O(m log m) for m roads, and the memory is O(n + m).","tests":{"sig":"int latestStart(int n, int[][] roads, int time)","tests":[[[4,[[0,1,5,20],[1,3,10,40],[0,2,4,50],[2,3,9,25]],45],"15"],[[2,[[0,1,6,5]],100],"-1"],[[4,[[0,1,3,15],[1,2,6,9],[2,3,6,14],[1,2,5,7],[1,0,6,8],[2,3,3,20],[1,2,1,9],[2,3,3,18]],17],"5"],[[6,[[0,1,2,20],[1,2,6,28],[2,3,3,29],[3,4,4,20],[4,5,2,27],[4,0,5,27]],19],"12"],[[3,[[0,1,1,15],[1,2,2,9],[2,2,3,7]],19],"6"],[[2,[[0,1,2,17],[1,0,3,12],[0,0,3,13],[0,1,1,13],[0,0,3,29],[0,1,2,20]],15],"13"],[[5,[[0,1,3,6],[1,2,1,7],[2,3,3,26],[3,4,3,5],[4,3,6,23],[3,1,3,12],[4,0,5,10],[4,0,3,30],[4,4,4,5]],18],"15"],[[5,[[0,1,4,14],[1,2,2,27],[2,3,2,8],[3,4,3,6],[4,1,4,14],[2,3,4,22],[0,0,1,19]],21],"6"],[[5,[[0,1,4,10],[1,2,4,19],[2,3,2,7],[3,4,6,18],[1,1,6,14],[2,1,3,29]],30],"-1"],[[3,[[0,1,1,16],[1,2,6,9],[1,1,6,22],[2,1,3,28],[0,1,4,26],[2,2,3,16]],15],"11"],[[4,[[0,1,2,6],[1,2,3,16],[2,3,2,10],[3,2,6,9],[1,2,6,9]],13],"3"]],"seed":1070,"speed":"928278598"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int latestStart(int n, int[][] roads, int time) {\\n        int m = roads.length;\\n        int[] first = new int[n], other = new int[2 * m], latest = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            latest[i] = -1;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        latest[n - 1] = time;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        heap.offer((long) (n - 1));\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int town = (int) (top % n), minute = time - (int) (top / n);\\n            if (minute < latest[town]) continue;\\n            if (town == 0) return minute;\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int from = roads[e / 2][1 - e % 2];\\n                int leave = Math.min(minute, roads[e / 2][3]) - roads[e / 2][2];\\n                if (leave > latest[from]) {\\n                    latest[from] = leave;\\n                    long earlier = time - leave;\\n                    heap.offer(earlier * n + from);\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n}\\n","pseudo":"function latestStart(n, roads, time)\\n    m = length(roads)\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    latest = new array of n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        latest[i] = -1\\n    for e from 0 to 2 * m - 1\\n        from = roads[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    latest[n - 1] = time\\n    heap = new min-heap\\n    heap.add(n - 1)\\n    while heap is not empty\\n        top = heap.pop()\\n        town = top % n\\n        minute = time - floor(top / n)\\n        if minute < latest[town]\\n            continue\\n        if town == 0\\n            return minute\\n        e = first[town]\\n        while e >= 0\\n            from = roads[floor(e / 2)][1 - e % 2]\\n            leave = min(minute, roads[floor(e / 2)][3]) - roads[floor(e / 2)][2]\\n            if leave > latest[from]\\n                latest[from] = leave\\n                earlier = time - leave\\n                heap.add(earlier * n + from)\\n            e = other[e]\\n    return -1","python":"from prelude import *\\n\\n\\ndef latest_start(n, roads, time):\\n    m = len(roads)\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    latest = [0] * n\\n    for i in range(n):\\n        first[i] = -1\\n        latest[i] = -1\\n    for e in range(2 * m):\\n        from_ = roads[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    latest[n - 1] = time\\n    heap = []\\n    heappush(heap, n - 1)\\n    while heap:\\n        top = heappop(heap)\\n        town = top % n\\n        minute = time - (top // n)\\n        if minute < latest[town]:\\n            continue\\n        if town == 0:\\n            return minute\\n        e = first[town]\\n        while e >= 0:\\n            from_ = roads[e // 2][1 - e % 2]\\n            leave = min(minute, roads[e // 2][3]) - roads[e // 2][2]\\n            if leave > latest[from_]:\\n                latest[from_] = leave\\n                earlier = time - leave\\n                heappush(heap, earlier * n + from_)\\n            e = other[e]\\n    return -1\\n","cpp":"int latestStart(int n, vector<vector<int>>& roads, int time) {\\n    int m = (int) roads.size();\\n    vector<int> first(n), other(2 * m), latest(n);\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        latest[i] = -1;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    latest[n - 1] = time;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    heap.push((long long) (n - 1));\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int town = (int) (top % n), minute = time - (int) (top / n);\\n        if (minute < latest[town]) continue;\\n        if (town == 0) return minute;\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int from = roads[e / 2][1 - e % 2];\\n            int leave = min(minute, roads[e / 2][3]) - roads[e / 2][2];\\n            if (leave > latest[from]) {\\n                latest[from] = leave;\\n                long long earlier = time - leave;\\n                heap.push(earlier * n + from);\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int LatestStart(int n, int[][] roads, int time) {\\n        int m = roads.Length;\\n        int[] first = new int[n], other = new int[2 * m], latest = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            latest[i] = -1;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        latest[n - 1] = time;\\n        Heap heap = new Heap();\\n        heap.Add((long) (n - 1));\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int town = (int) (top % n), minute = time - (int) (top / n);\\n            if (minute < latest[town]) continue;\\n            if (town == 0) return minute;\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int from = roads[e / 2][1 - e % 2];\\n                int leave = Math.Min(minute, roads[e / 2][3]) - roads[e / 2][2];\\n                if (leave > latest[from]) {\\n                    latest[from] = leave;\\n                    long earlier = time - leave;\\n                    heap.Add(earlier * n + from);\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint latestStart(int n, int** roads, int roadsSize, int* roadsColSize, int time) {\\n    int m = roadsSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* latest = calloc(n, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        latest[i] = -1;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    latest[n - 1] = time;\\n    Heap heap = {0};\\n    heap_add(&heap, (long long) (n - 1), 0, 0);\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int town = (int) (top % n), minute = time - (int) (top / n);\\n        if (minute < latest[town]) continue;\\n        if (town == 0) return minute;\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int from = roads[e / 2][1 - e % 2];\\n            int leave = min(minute, roads[e / 2][3]) - roads[e / 2][2];\\n            if (leave > latest[from]) {\\n                latest[from] = leave;\\n                long long earlier = time - leave;\\n                heap_add(&heap, earlier * n + from, 0, 0);\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n"}}')};export{e as default};