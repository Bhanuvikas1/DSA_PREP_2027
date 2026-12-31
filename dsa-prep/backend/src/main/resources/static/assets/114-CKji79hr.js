var e={n2141:{question:"In the binary tree `root`, each node is a player with a score. A player is called a fair parent if the player has **two** children and both have the same score.\nReturn the number of fair parents.",limits:`- 1 to 50,000 nodes
- 1 <= score <= 1,000`,note:`The root has two children with the score 3. The left 3 has two children with the score 7. The right 3 has only one child.`,hints:[`What must you look at for one node? Only its two children.`,`Be careful: a child can be missing. Check this before you compare the scores.`,`The answer for a node is the answer of the left part, plus the answer of the right part, plus 1 if the node itself is a fair parent.`],solution:`Visit each node once, with a small recursive function. For an empty place, the answer is 0. For a node, first take the answers of the left and the right part. Then look at the node itself: if both children are there and have the same score, add 1. It is important to check that both children exist before comparing, because an empty place has no score, and the program would crash. The time is O(n), because each node is visited once. The memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int fairParents(TreeNode root)`,tests:[[[[`5`,`3`,`3`,`7`,`7`,`null`,`8`]],`2`],[[[`4`,`4`]],`0`],[[`1.null.1.2.2.1.1.null.1.1.2.null.null.1.2.2.null.1.null.null.null.1.1.null.1.1.2.2.1`.split(`.`)],`3`],[[[`2`,`2`,`2`,`2`,`2`,`null`,`null`,`1`,`1`,`2`]],`3`],[[[`1`,`2`,`1`,`1`,`1`,`2`,`1`,`1`,`2`,`null`,`2`,`1`,`1`]],`2`],[[[`1`,`null`,`1`,`1`,`null`,`2`,`2`,`null`,`null`,`null`,`2`,`1`,`2`,`null`,`2`,`1`,`1`,`2`,`null`,`1`,`2`,`2`,`1`,`null`,`2`]],`2`],[[[`1`,`1`,`null`,`2`,`1`,`2`,`2`,`1`,`null`,`2`,`1`,`2`,`1`,`1`]],`1`],[[`1.null.1.2.null.null.1.null.2.1.2.null.1.1.null.1.1.null.null.1.2.1.1.1.2.2.1`.split(`.`)],`2`],[[[`1`,`1`,`2`,`1`,`1`,`null`,`null`,`1`,`1`,`null`,`1`,`null`,`2`,`2`,`1`,`1`,`null`,`1`,`2`,`1`]],`2`],[[[`2`,`null`,`2`,`null`,`2`,`2`,`null`,`null`,`2`,`2`,`2`,`2`,`2`,`1`,`1`,`null`,`2`,`null`,`1`,`1`,`2`,`null`,`2`]],`3`],[[`1.null.2.null.1.null.2.2.null.2.null.2.2.1.null.2.1.2.null.1.1.null.2.1.2.null.null.1.null.1.2.null.2.1.null.null.2.1`.split(`.`)],`2`]],seed:1141,speed:`3497`},answers:{java:`import java.util.*;

class Solution {
    static int fairParents(TreeNode root) {
        if (root == null) return 0;
        int fair = fairParents(root.left) + fairParents(root.right);
        if (root.left != null && root.right != null && root.left.val == root.right.val) fair++;
        return fair;
    }
}
`,pseudo:`function fairParents(root)
    if root is none
        return 0
    fair = fairParents(root.left) + fairParents(root.right)
    if root.left is not none and root.right is not none and root.left.val == root.right.val
        fair = fair + 1
    return fair`,python:`from prelude import *


def fair_parents(root):
    if root is None:
        return 0
    fair = fair_parents(root.left) + fair_parents(root.right)
    if root.left is not None and root.right is not None and root.left.val == root.right.val:
        fair += 1
    return fair
`,cpp:`int fairParents(TreeNode* root) {
    if (root == nullptr) return 0;
    int fair = fairParents(root->left) + fairParents(root->right);
    if (root->left != nullptr && root->right != nullptr && root->left->val == root->right->val) fair++;
    return fair;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FairParents(TreeNode root) {
        if (root == null) return 0;
        int fair = FairParents(root.left) + FairParents(root.right);
        if (root.left != null && root.right != null && root.left.val == root.right.val) fair++;
        return fair;
    }
}
`,c:`int fairParents(struct TreeNode* root) {
    if (root == NULL) return 0;
    int fair = fairParents(root->left) + fairParents(root->right);
    if (root->left != NULL && root->right != NULL && root->left->val == root->right->val) fair++;
    return fair;
}
`}},n2142:{question:"You buy all things in `price`. You have `k` vouchers, and each one halves the price of one thing, rounded **down**. You can use at most one voucher for each thing.\nReturn the smallest amount that you have to pay.",limits:`- 1 to 50,000 things
- 1 <= price[i] <= 10,000
- 0 <= k <= 50,000`,note:`Use the vouchers for 20 and 11. Then you pay 7 + 10 + 3 + 5 = 25.`,hints:[`For which things does a voucher save the most?`,`A voucher saves half of the price, so use them for the dearest things. Sort the prices.`,`There can be more vouchers than things. And how much is the half of 11?`],solution:`A voucher saves about half of the price, so it saves more for a dear thing than for a cheap one. So sort the prices, and use the vouchers from the dearest thing downwards. Two details are easy to miss. The half is rounded down, so 11 becomes 5, which a division of whole numbers does by itself. And there can be more vouchers than things, so stop when each thing has one. With an even and an odd price, such as 10 and 11, the odd one saves one more, and it is also the larger one, so the simple rule stays right. The time is O(n log n) for the sorting. If k is small, a heap with k prices is a little faster.`,tests:{sig:`int toPay(int[] price, int k)`,tests:[[[[7,20,3,11],2],`25`],[[[5],3],`2`],[[[26],0],`26`],[[[11,26,26],1],`50`],[[[24,12,1,25,19],1],`68`],[[[30,21,25,28,20,25],4],`94`],[[[2,14,9,16,16,23,12,22],0],`114`],[[[28,15,19,7,24,3,16,7,5,29],7],`82`],[[[8,28,15,15,20,17,9,20,27,10,29,2],7],`120`],[[[30,3,30,15,6,8,10,23,23,12,1,24,22,9],10],`115`],[[[14,8,13,25,30,10,12,5,8,4,24,28,28,28,8,15],5],`190`]],seed:1142,speed:`169865164`},answers:{java:`import java.util.*;

class Solution {
    static int toPay(int[] price, int k) {
        int n = price.length, sum = 0;
        Arrays.sort(price);
        for (int i = 0; i < n; i++) {
            if (i >= n - k) sum += price[i] / 2;
            else sum += price[i];
        }
        return sum;
    }
}
`,pseudo:`function toPay(price, k)
    n = length(price)
    sum = 0
    sort price
    for i from 0 to n - 1
        if i >= n - k
            sum = sum + floor(price[i] / 2)
        else
            sum = sum + price[i]
    return sum`,python:`from prelude import *


def to_pay(price, k):
    n = len(price)
    total = 0
    price.sort()
    for i in range(n):
        if i >= n - k:
            total += price[i] // 2
        else:
            total += price[i]
    return total
`,cpp:`int toPay(vector<int>& price, int k) {
    int n = (int) price.size(), sum = 0;
    sort(price.begin(), price.end());
    for (int i = 0; i < n; i++) {
        if (i >= n - k) sum += price[i] / 2;
        else sum += price[i];
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ToPay(int[] price, int k) {
        int n = price.Length, sum = 0;
        Array.Sort(price);
        for (int i = 0; i < n; i++) {
            if (i >= n - k) sum += price[i] / 2;
            else sum += price[i];
        }
        return sum;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int toPay(int* price, int priceSize, int k) {
    int n = priceSize, sum = 0;
    qsort(price, priceSize, sizeof(int), by_value);
    for (int i = 0; i < n; i++) {
        if (i >= n - k) sum += price[i] / 2;
        else sum += price[i];
    }
    return sum;
}
`}},n2143:{question:"Wagons with the numbers 1 to n come into a station in the order `arrive`. They should leave in the order `leave`. For this, there is one side track with a dead end: a wagon that comes is pushed onto it, and only the wagon that was pushed **last** can be taken out. Every wagon goes onto the side track first.\nThe track is expensive. Return for how many wagons it must have place at least, or -1 if this order is impossible.",limits:`- 1 to 100,000 wagons, and each number appears once in both lists`,note:`Push 1 and 2, take out 2 and 1, push 3 and 4, and take out 4 and 3. There are never more than 2 wagons on the track. In the second example, the 2 stands in front of the 1 after the 3 is gone.`,hints:[`The side track is a stack. When should you take a wagon out?`,`As soon as the wagon on top is the next one that must leave. Is it ever useful to wait?`,`No, because a new wagon would only block it. Play it through, and remember the largest size of the stack.`],solution:`The dead end track is a stack: the last wagon in is the first one out. Play the whole thing through. Push the wagons one after another. After each push, look at the top: if it is the next wagon that must leave, take it out at once, and repeat this. Waiting would never help, because each new wagon would stand in front of it and must leave first, which is the wrong order. For the same reason, the stack is never larger than necessary. So the largest size during the game is the answer. At the end, if some wagons are still on the track, the order is impossible. Note that the size must be measured directly after the push, before anything leaves. Each wagon is pushed and taken out at most once, so the time is O(n), and the memory is O(n).`,tests:{sig:`int trackLength(int[] arrive, int[] leave)`,tests:[[[[1,2,3,4],[2,1,4,3]],`2`],[[[1,2,3],[3,1,2]],`-1`],[[[2,3,1],[2,1,3]],`2`],[[[1,3,4,2],[1,3,2,4]],`2`],[[[4,3,2,1],[2,3,4,1]],`3`],[[[2,1],[2,1]],`1`],[[[1,3,2],[2,3,1]],`3`],[[[1],[1]],`1`],[[[6,5,2,3,1,4,7],[6,3,2,5,4,1,7]],`3`],[[[3,2,4,1],[3,2,1,4]],`2`],[[[1,3,2,4],[1,4,2,3]],`3`]],seed:1143,speed:`788`},answers:{java:`import java.util.*;

class Solution {
    static int trackLength(int[] arrive, int[] leave) {
        int n = arrive.length, size = 0, most = 0, next = 0;
        int[] track = new int[n];
        for (int wagon : arrive) {
            track[size] = wagon;
            size++;
            most = Math.max(most, size);
            while (size > 0 && track[size - 1] == leave[next]) {
                size--;
                next++;
                if (next == n) return most;
            }
        }
        return -1;
    }
}
`,pseudo:`function trackLength(arrive, leave)
    n = length(arrive)
    size = 0
    most = 0
    next = 0
    track = new array of n times 0
    for each wagon in arrive
        track[size] = wagon
        size = size + 1
        most = max(most, size)
        while size > 0 and track[size - 1] == leave[next]
            size = size - 1
            next = next + 1
            if next == n
                return most
    return -1`,python:`from prelude import *


def track_length(arrive, leave):
    n = len(arrive)
    size = 0
    most = 0
    next_ = 0
    track = [0] * n
    for wagon in arrive:
        track[size] = wagon
        size += 1
        most = max(most, size)
        while size > 0 and track[size - 1] == leave[next_]:
            size -= 1
            next_ += 1
            if next_ == n:
                return most
    return -1
`,cpp:`int trackLength(vector<int>& arrive, vector<int>& leave) {
    int n = (int) arrive.size(), size = 0, most = 0, next = 0;
    vector<int> track(n);
    for (int wagon : arrive) {
        track[size] = wagon;
        size++;
        most = max(most, size);
        while (size > 0 && track[size - 1] == leave[next]) {
            size--;
            next++;
            if (next == n) return most;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TrackLength(int[] arrive, int[] leave) {
        int n = arrive.Length, size = 0, most = 0, next = 0;
        int[] track = new int[n];
        foreach (int wagon in arrive) {
            track[size] = wagon;
            size++;
            most = Math.Max(most, size);
            while (size > 0 && track[size - 1] == leave[next]) {
                size--;
                next++;
                if (next == n) return most;
            }
        }
        return -1;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int trackLength(int* arrive, int arriveSize, int* leave, int leaveSize) {
    int n = arriveSize, size = 0, most = 0, next = 0;
    int* track = calloc(n, sizeof(int));
    for (int i = 0; i < arriveSize; i++) {
        int wagon = arrive[i];
        track[size] = wagon;
        size++;
        most = max(most, size);
        while (size > 0 && track[size - 1] == leave[next]) {
            size--;
            next++;
            if (next == n) return most;
        }
    }
    return -1;
}
`}},n2144:{question:"A seller has closed bracelets with exactly `d` beads each, and the colour of a bead is a digit from 0 to 9. The seller cuts each bracelet open in his head, at any place, and writes the digits as a number. So with d = 4, the number 12 stands for the bracelet 0012.\nTwo numbers can stand for the same bracelet if it was cut at different places. The bracelets are only turned, not flipped. Return how many different bracelets there are.",limits:`- 1 to 20,000 numbers, 1 <= d <= 9
- 0 <= number < 10^d`,note:`0012, 1200 and 0120 are the same bracelet. 0021 is different, because the 2 comes directly before the 1. And 1212 is the third one.`,hints:[`When are two numbers the same bracelet? If one is a rotation of the other. Can you avoid comparing all pairs?`,`Choose one fixed name for each bracelet, which is the same for all places where it can be cut.`,`For example the smallest of all d rotations. Then count the different names with a set. A rotation by one: take the last digit away and put it in front.`],solution:`Comparing all pairs, with all rotations, would take a very long time. The better idea is a fixed name for each bracelet: the smallest number among all its d rotations. Two numbers stand for the same bracelet exactly if they have the same smallest rotation. So calculate this name for each number, put it into a set, and return the size of the set. Rotating a number by one place is simple arithmetic: the last digit is x % 10, the rest is x / 10, and the last digit goes to the front, which means + digit × 10^(d-1). The zeros at the front are no problem, because the number of digits d is fixed. For n numbers, the time is O(n × d), and the memory is O(n). The same idea helps with many problems in which different things count as equal: find one name that is the same for all of them.`,tests:{sig:`int differentBracelets(int[] numbers, int d)`,tests:[[[[12,1200,21,120,1212],4],`3`],[[[7,7,8],1],`2`],[[[12201,211,10021,1001,10220,12110,101,11120],5],`6`],[[[1112,1010,1201,10,200,102,1210],4],`7`],[[[0,1,0,0,0,2,1,2],1],`3`],[[[0,1,0,1,1,1,1,2],1],`3`],[[[11],4],`1`],[[[0,0,0,1,0,0,0,1,1,0],1],`2`],[[[21],4],`1`],[[[1,0,2,0,0],1],`3`],[[[1001,11011,20111,220,10222,11102,1211],5],`7`]],seed:1144,speed:`2194`},answers:{java:`import java.util.*;

class Solution {
    static int differentBracelets(int[] numbers, int d) {
        int power = 1;
        for (int i = 1; i < d; i++) power *= 10;
        Set<Integer> names = new HashSet<>();
        for (int number : numbers) {
            int x = number, smallest = number;
            for (int i = 0; i < d; i++) {
                x = x / 10 + x % 10 * power;
                smallest = Math.min(smallest, x);
            }
            names.add(smallest);
        }
        return names.size();
    }
}
`,pseudo:`function differentBracelets(numbers, d)
    power = 1
    repeat d - 1 times
        power = power * 10
    names = new set
    for each number in numbers
        x = number
        smallest = number
        repeat d times
            x = floor(x / 10) + x % 10 * power
            smallest = min(smallest, x)
        names.add(smallest)
    return size(names)`,python:`from prelude import *


def different_bracelets(numbers, d):
    power = 1
    for _ in range(d - 1):
        power *= 10
    names = set()
    for number in numbers:
        x = number
        smallest = number
        for _ in range(d):
            x = (x // 10) + x % 10 * power
            smallest = min(smallest, x)
        names.add(smallest)
    return len(names)
`,cpp:`int differentBracelets(vector<int>& numbers, int d) {
    int power = 1;
    for (int i = 1; i < d; i++) power *= 10;
    unordered_set<int> names;
    for (int number : numbers) {
        int x = number, smallest = number;
        for (int i = 0; i < d; i++) {
            x = x / 10 + x % 10 * power;
            smallest = min(smallest, x);
        }
        names.insert(smallest);
    }
    return (int) names.size();
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DifferentBracelets(int[] numbers, int d) {
        int power = 1;
        for (int i = 1; i < d; i++) power *= 10;
        HashSet<int> names = new HashSet<int>();
        foreach (int number in numbers) {
            int x = number, smallest = number;
            for (int i = 0; i < d; i++) {
                x = x / 10 + x % 10 * power;
                smallest = Math.Min(smallest, x);
            }
            names.Add(smallest);
        }
        return names.Count;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}

int differentBracelets(int* numbers, int numbersSize, int d) {
    int power = 1;
    for (int i = 1; i < d; i++) power *= 10;
    Map names = {0};
    for (int j = 0; j < numbersSize; j++) {
        int number = numbers[j];
        int x = number, smallest = number;
        for (int i = 0; i < d; i++) {
            x = x / 10 + x % 10 * power;
            smallest = min(smallest, x);
        }
        map_put(&names, smallest, 1);
    }
    return names.size;
}
`}},n2145:{question:"Boxes with biscuits stand in a row, and `box[i]` is the number of biscuits in box i. A group of helpers opens some boxes that stand next to each other, at least one. For **each opened box**, one biscuit is eaten at once.\nThe other biscuits should be shared among `k` children without a rest. Return how many groups of neighbouring boxes work.",limits:`- 1 to 100,000 boxes
- 1 <= box[i] <= 1,000,000,000
- 1 <= k <= 1,000,000,000`,note:`The first two boxes have 6 biscuits. Two are eaten, and 4 are left for 4 children. The box with only one biscuit works too, because 0 are left. In total, there are 3 groups: 4 2, then 1, and then 2 6 1 3, where 12 - 4 = 8 are left.`,hints:[`How many biscuits are left in one box after one was eaten?`,`If you take 1 away from each box at the beginning, the question becomes: which sums of neighbours can be divided by k?`,`Such a sum is the difference of two prefix sums. It can be divided by k if both have the same remainder. So count the remainders.`],solution:`The rule with the eaten biscuits sounds special, but it disappears with a small trick: one biscuit is eaten for each box, so simply take 1 away from each box before we begin. Then the question is: how many groups of neighbours have a sum that can be divided by k? The sum of a group is the difference of two prefix sums, the one at its end and the one before its beginning. The difference can be divided by k exactly if both prefix sums have the same remainder. So walk through the boxes and keep the remainder of the sum so far. A map counts how often each remainder was there before. Each earlier place with the same remainder is the beginning of one group that ends here. The empty beginning has the remainder 0, so the map starts with one 0. The time is O(n), and the memory is O(n). The answer can be larger than an int, for example with k = 1.`,tests:{sig:`long goodGroups(int[] box, int k)`,tests:[[[[4,2,6,1,3],4],`3`],[[[2],5],`0`],[[[5],1],`1`],[[[1,7,10],7],`1`],[[[7,5,12,8,12],3],`7`],[[[12,1,10,4,3,10],6],`3`],[[[1,8,11,3,5,12,1,10],5],`6`],[[[10,3,4,11,10,11,9,8,8,7],7],`8`],[[[8,11,2,5,12,3,2,7,6,3,4,3],7],`15`],[[[4,7,10,5,2,3,11,7,3,9,10,10,4,10],3],`42`],[[[8,5,4,8,9,8,2,11,7,8,10,6,4,10,6,12],2],`66`]],seed:1145,speed:`5001740`},answers:{java:`import java.util.*;

class Solution {
    static long goodGroups(int[] box, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        long groups = 0;
        int rest = 0;
        for (int b : box) {
            rest = (rest + (b - 1) % k) % k;
            int before = seen.getOrDefault(rest, 0);
            groups += before;
            seen.put(rest, before + 1);
        }
        return groups;
    }
}
`,pseudo:`function goodGroups(box, k)
    seen = new map
    seen[0] = 1
    groups = 0
    rest = 0
    for each b in box
        rest = (rest + (b - 1) % k) % k
        before = seen[rest] or 0
        groups = groups + before
        seen[rest] = before + 1
    return groups`,python:`from prelude import *


def good_groups(box, k):
    seen = {}
    seen[0] = 1
    groups = 0
    rest = 0
    for b in box:
        rest = (rest + (b - 1) % k) % k
        before = seen.get(rest, 0)
        groups += before
        seen[rest] = before + 1
    return groups
`,cpp:`long long goodGroups(vector<int>& box, int k) {
    unordered_map<int, int> seen;
    seen[0] = 1;
    long long groups = 0;
    int rest = 0;
    for (int b : box) {
        rest = (rest + (b - 1) % k) % k;
        int before = seen[rest];
        groups += before;
        seen[rest] = before + 1;
    }
    return groups;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long GoodGroups(int[] box, int k) {
        Dictionary<int, int> seen = new Dictionary<int, int>();
        seen[0] = 1;
        long groups = 0;
        int rest = 0;
        foreach (int b in box) {
            rest = (rest + (b - 1) % k) % k;
            int before = Get(seen, rest);
            groups += before;
            seen[rest] = before + 1;
        }
        return groups;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}
static long long map_get(Map* m, long long key) {                // 0 if the key is missing
    if (m->size == 0) return 0;
    int i = map_slot(m, key);
    return m->used[i] ? m->values[i] : 0;
}

long long goodGroups(int* box, int boxSize, int k) {
    Map seen = {0};
    map_put(&seen, 0, 1);
    long long groups = 0;
    int rest = 0;
    for (int i = 0; i < boxSize; i++) {
        int b = box[i];
        rest = (rest + (b - 1) % k) % k;
        int before = map_get(&seen, rest);
        groups += before;
        map_put(&seen, rest, before + 1);
    }
    return groups;
}
`}},n2146:{question:"For each exam, you must read a book. `books[i] = [pages, day]` means that the book i has `pages` pages and must be finished by the end of the day `day`. The days are counted from 1.\nYou read the same number of pages each day, and you may read the books in any order, also parts of different books on one day. Return the smallest whole number of pages per day with which you are ready for every exam.",limits:`- 1 to 50,000 books
- 1 <= pages <= 10,000, 1 <= day <= 100,000`,note:`With 23 pages a day, you have read 69 pages after 3 days and 92 after 4 days, and 60 + 30 = 90 are needed. With 22 pages, 88 would not be enough on day 4.`,hints:[`In which order should you read the books?`,`The one with the nearest exam first. How many pages must you have read by a certain day?`,`All pages of the books with exams up to this day. So each exam day gives a smallest speed: all these pages divided by the day, rounded up.`],solution:`First the order: always read the book whose exam is next. If a plan works, we can exchange two parts of it until it has this order, and no book gets late. So now look at one exam day d. Until the end of this day, all books with an exam day of at most d must be finished. These are P pages, so you need at least P / d pages per day, rounded up. This must be true for each exam day, so the answer is the largest of these values. With this speed, everything really works, because at each exam day, enough pages were read. Sort the books by the day, add up the pages, and calculate the value after each book. If several books have the same day, the last of them gives the largest value, so no special case is needed. The time is O(n log n), and the memory is O(1) besides the sorting. Binary search over the speed works too, but it is not necessary.`,tests:{sig:`int pagesPerDay(int[][] books)`,tests:[[[[[100,10],[60,3],[30,4]]],`23`],[[[[7,2]]],`4`],[[[[33,8],[5,1],[10,2],[34,9],[28,1],[22,2]]],`33`],[[[[20,1],[17,9]]],`20`],[[[[13,3]]],`5`],[[[[14,4],[39,1]]],`39`],[[[[39,4]]],`10`],[[[[29,9],[28,2],[29,6]]],`14`],[[[[25,6],[24,5],[30,4],[35,9]]],`14`],[[[[11,9],[25,6],[35,8],[6,6],[6,1],[38,4]]],`14`],[[[[6,2],[7,4],[16,7],[33,9],[23,9]]],`10`]],seed:1146,speed:`7020`},answers:{java:`import java.util.*;

class Solution {
    static int pagesPerDay(int[][] books) {
        Arrays.sort(books, (a, b) -> Integer.compare(a[1], b[1]));
        int pages = 0, speed = 0;
        for (int[] b : books) {
            pages += b[0];
            speed = Math.max(speed, (pages + b[1] - 1) / b[1]);
        }
        return speed;
    }
}
`,pseudo:`function pagesPerDay(books)
    sort books by item[1]
    pages = 0
    speed = 0
    for each b in books
        pages = pages + b[0]
        speed = max(speed, floor((pages + b[1] - 1) / b[1]))
    return speed`,python:`from prelude import *


def pages_per_day(books):
    books.sort(key=lambda item: item[1])
    pages = 0
    speed = 0
    for b in books:
        pages += b[0]
        speed = max(speed, ((pages + b[1] - 1) // b[1]))
    return speed
`,cpp:`int pagesPerDay(vector<vector<int>>& books) {
    sort(books.begin(), books.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    int pages = 0, speed = 0;
    for (auto& b : books) {
        pages += b[0];
        speed = max(speed, (pages + b[1] - 1) / b[1]);
    }
    return speed;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PagesPerDay(int[][] books) {
        Array.Sort(books, (a, b) => a[1].CompareTo(b[1]));
        int pages = 0, speed = 0;
        foreach (int[] b in books) {
            pages += b[0];
            speed = Math.Max(speed, (pages + b[1] - 1) / b[1]);
        }
        return speed;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int pagesPerDay(int** books, int booksSize, int* booksColSize) {
    qsort(books, booksSize, sizeof(int*), by_second);
    int pages = 0, speed = 0;
    for (int i = 0; i < booksSize; i++) {
        int* b = books[i];
        pages += b[0];
        speed = max(speed, (pages + b[1] - 1) / b[1]);
    }
    return speed;
}
`}},n2147:{question:"You have old scales with two pans. An apple of `apple` grams lies in the left pan. You also have some weights, and `weight[i]` is the number of grams of the weight i. Each weight can lie in the left pan, in the right pan, or stay on the table.\nReturn in how many ways you can place the weights so that both pans are equally heavy. Weights with the same number of grams are different weights.",limits:`- 1 to 12 weights
- 1 <= weight[i], apple <= 1,000`,note:`Put 9 in the right pan, and 1 and 3 in the left pan to the apple: 5 + 1 + 3 = 9. In the second example, 2 + 2 in the right pan or only 4 in the right pan works. You can also put the 4 and one 2 in the right pan, and the other 2 in the left one, which gives 2 more ways.`,hints:[`How many possibilities does each weight have? How many are there together for 12 weights?`,`3 for each weight, so 3^12, which is about 530,000. You can try all of them.`,`Go through the weights one by one, and keep the difference between the pans. With the sum of the weights that are left, you can stop early if the balance is impossible.`],solution:`Each weight has three possibilities, so there are at most 3^12 = 531,441 ways, and we can try them all. A recursive function decides for one weight after another and keeps one number: how many grams are missing in the right pan. At the beginning, this is the weight of the apple. A weight in the right pan makes the number smaller, a weight in the left pan makes it larger, and a weight on the table changes nothing. After the last weight, the way counts if the number is 0. We can save a lot of time: if more is missing than all other weights together have, no way from here can work, so stop at once. The same is true in the other direction. The time is at most O(3^n), and the memory is O(n) for the open calls. If the weights are small, a table over all possible differences would be faster.`,tests:{sig:`int waysToWeigh(int[] weight, int apple)`,tests:[[[[1,3,9],5],`1`],[[[2,2,4],4],`4`],[[[8,7,6,6,7,9],13],`12`],[[[9],9],`1`],[[[1,1,5,5,9,8],5],`21`],[[[9,2,3,2,9],7],`7`],[[[2,1,9,5,8,7],13],`15`],[[[6,5,6,9,9],9],`6`],[[[20,28,21,24,26,20,3,29,21,24,15,17],17],`3252`],[[[8,22,26,4,1,21,16,3,11,17,15,2],17],`4582`],[[[13,25,16,12,11,29,28,16,9,15,23,16],17],`3709`]],seed:1147,speed:`3733`},answers:{java:`import java.util.*;

class Solution {
    static int waysToWeigh(int[] weight, int apple) {
        int all = 0;
        for (int w : weight) all += w;
        return place(weight, 0, apple, all);
    }

    static int place(int[] weight, int i, int missing, int left) {
        if (Math.abs(missing) > left) return 0;
        if (i == weight.length) return 1;
        int rest = left - weight[i];
        return place(weight, i + 1, missing, rest)
            + place(weight, i + 1, missing - weight[i], rest)
            + place(weight, i + 1, missing + weight[i], rest);
    }
}
`,pseudo:`function waysToWeigh(weight, apple)
    all = 0
    for each w in weight
        all = all + w
    return place(weight, 0, apple, all)

function place(weight, i, missing, left)
    if abs(missing) > left
        return 0
    if i == length(weight)
        return 1
    rest = left - weight[i]
    return place(weight, i + 1, missing, rest) + place(weight, i + 1, missing - weight[i], rest) + place(weight, i + 1, missing + weight[i], rest)`,python:`from prelude import *


def ways_to_weigh(weight, apple):
    all_ = 0
    for w in weight:
        all_ += w
    return place(weight, 0, apple, all_)


def place(weight, i, missing, left):
    if abs(missing) > left:
        return 0
    if i == len(weight):
        return 1
    rest = left - weight[i]
    return place(weight, i + 1, missing, rest) + place(weight, i + 1, missing - weight[i], rest) + place(weight, i + 1, missing + weight[i], rest)
`,cpp:`int place(vector<int>& weight, int i, int missing, int left) {
    if (abs(missing) > left) return 0;
    if (i == (int) weight.size()) return 1;
    int rest = left - weight[i];
    return place(weight, i + 1, missing, rest)
        + place(weight, i + 1, missing - weight[i], rest)
        + place(weight, i + 1, missing + weight[i], rest);
}

int waysToWeigh(vector<int>& weight, int apple) {
    int all = 0;
    for (int w : weight) all += w;
    return place(weight, 0, apple, all);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToWeigh(int[] weight, int apple) {
        int all = 0;
        foreach (int w in weight) all += w;
        return Place(weight, 0, apple, all);
    }

    static int Place(int[] weight, int i, int missing, int left) {
        if (Math.Abs(missing) > left) return 0;
        if (i == weight.Length) return 1;
        int rest = left - weight[i];
        return Place(weight, i + 1, missing, rest)
            + Place(weight, i + 1, missing - weight[i], rest)
            + Place(weight, i + 1, missing + weight[i], rest);
    }
}
`,c:`static int place(int* weight, int weightSize, int i, int missing, int left) {
    if (abs(missing) > left) return 0;
    if (i == weightSize) return 1;
    int rest = left - weight[i];
    return place(weight, weightSize, i + 1, missing, rest)
        + place(weight, weightSize, i + 1, missing - weight[i], rest)
        + place(weight, weightSize, i + 1, missing + weight[i], rest);
}

int waysToWeigh(int* weight, int weightSize, int apple) {
    int all = 0;
    for (int i = 0; i < weightSize; i++) {
        int w = weight[i];
        all += w;
    }
    return place(weight, weightSize, 0, apple, all);
}
`}},n2148:JSON.parse('{"question":"On a city map, 0 is a street, 1 is a wall and 2 is a street with a taxi stand. You start at the top left and want to go to the bottom right. Both are never walls. A step goes up, down, left or right and takes one minute.\\nYou have money for **one** taxi ride. It goes from any taxi stand to any other taxi stand and takes exactly `ride` minutes. Return the shortest time to the goal, or -1 if you can’t get there. You don’t have to take a taxi.","limits":"- 1 to 300 rows and 1 to 300 columns\\n- 0 <= ride <= 100,000","note":"One step to the taxi stand, 5 minutes in the taxi, and one step down to the goal. This takes 7 minutes. Walking is impossible because of the walls.","hints":["With all pairs of taxi stands, there would be billions of possibilities. Which stand is the best one for getting in? Does this depend on where you get out?","It doesn’t. Get in at the stand nearest to the start, and get out at the stand nearest to the goal.","One search from the start and one search from the goal are enough. What if both stands are the same one? Then walking is at least as fast."],"solution":"A way with a taxi has three parts: walk to a stand, ride, and walk to the goal. The ride takes the same time between all stands. So the two walks don’t influence each other: get in at the stand that is nearest to the start, and get out at the stand that is nearest to the goal. A breadth-first search from the start gives the distances to all stands and also the walking time to the goal. A second search from the goal gives the distances for getting out. What if both nearest stands are the same one? A ride to the same stand isn’t allowed, but this is no problem: then we could walk over this stand, which takes no longer than our sum. So walking is at least as good, and the smaller number is right anyway. The answer is the smaller one of walking and riding, or -1 if both are impossible. The time is O(rows × columns), and so is the memory.","tests":{"sig":"int fastest(int[][] city, int ride)","tests":[[[[[0,2,1,0],[1,0,1,2],[0,0,1,0]],5],"7"],[[[[0,1],[1,0]],3],"-1"],[[[[0,1,2,1],[0,0,1,0]],5],"-1"],[[[[0,0,0,1,1,0],[1,1,1,1,1,0]],6],"-1"],[[[[0,2,0,2],[1,1,1,0],[0,1,1,2],[2,0,0,0],[0,0,1,0]],1],"4"],[[[[0,0,1,2,2,0]],6],"-1"],[[[[0,2,2,2,2,1],[1,1,2,1,2,0],[1,0,2,1,0,1],[0,1,2,0,2,0]],3],"5"],[[[[0,0],[0,1],[1,0]],4],"-1"],[[[[0,0,1,2],[1,2,1,0],[1,0,1,0]],1],"5"],[[[[0,0,2,1,2,2],[1,1,0,1,2,0],[1,0,1,0,0,0]],3],"7"],[[[[0,0,1,0,0],[0,0,1,0,0],[0,1,1,0,0],[0,0,1,0,0]],2],"-1"]],"seed":1148,"speed":"195"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int fastest(int[][] city, int ride) {\\n        int rows = city.length, cols = city[0].length, far = 1000000000;\\n        int[] from = search(city, 0), back = search(city, rows * cols - 1);\\n        int enter = far, leave = far;\\n        for (int i = 0; i < rows * cols; i++) {\\n            if (city[i / cols][i % cols] != 2) continue;\\n            enter = Math.min(enter, from[i]);\\n            leave = Math.min(leave, back[i]);\\n        }\\n        int best = from[rows * cols - 1];\\n        if (enter < far && leave < far) best = Math.min(best, enter + ride + leave);\\n        if (best == far) return -1;\\n        return best;\\n    }\\n\\n    static int[] search(int[][] city, int start) {\\n        int rows = city.length, cols = city[0].length;\\n        int[] time = new int[rows * cols], queue = new int[rows * cols], dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\\n        for (int i = 0; i < rows * cols; i++) time[i] = 1000000000;\\n        time[start] = 0;\\n        queue[0] = start;\\n        int head = 0, tail = 1;\\n        while (head < tail) {\\n            int now = queue[head];\\n            head++;\\n            for (int d = 0; d < 4; d++) {\\n                int r = now / cols + dr[d], c = now % cols + dc[d];\\n                if (r < 0 || c < 0 || r >= rows || c >= cols || city[r][c] == 1) continue;\\n                int to = r * cols + c;\\n                if (time[to] < 1000000000) continue;\\n                time[to] = time[now] + 1;\\n                queue[tail] = to;\\n                tail++;\\n            }\\n        }\\n        return time;\\n    }\\n}\\n","pseudo":"function fastest(city, ride)\\n    rows = length(city)\\n    cols = length(city[0])\\n    far = 1000000000\\n    from = search(city, 0)\\n    back = search(city, rows * cols - 1)\\n    enter = far\\n    leave = far\\n    for i from 0 to rows * cols - 1\\n        if city[floor(i / cols)][i % cols] != 2\\n            continue\\n        enter = min(enter, from[i])\\n        leave = min(leave, back[i])\\n    best = from[rows * cols - 1]\\n    if enter < far and leave < far\\n        best = min(best, enter + ride + leave)\\n    if best == far\\n        return -1\\n    return best\\n\\nfunction search(city, start)\\n    rows = length(city)\\n    cols = length(city[0])\\n    time = new array of rows * cols times 0\\n    queue = new array of rows * cols times 0\\n    dr = [1, -1, 0, 0]\\n    dc = [0, 0, 1, -1]\\n    for i from 0 to rows * cols - 1\\n        time[i] = 1000000000\\n    time[start] = 0\\n    queue[0] = start\\n    head = 0\\n    tail = 1\\n    while head < tail\\n        now = queue[head]\\n        head = head + 1\\n        for d from 0 to 3\\n            r = floor(now / cols) + dr[d]\\n            c = now % cols + dc[d]\\n            if r < 0 or c < 0 or r >= rows or c >= cols or city[r][c] == 1\\n                continue\\n            to = r * cols + c\\n            if time[to] < 1000000000\\n                continue\\n            time[to] = time[now] + 1\\n            queue[tail] = to\\n            tail = tail + 1\\n    return time","python":"from prelude import *\\n\\n\\ndef fastest(city, ride):\\n    rows = len(city)\\n    cols = len(city[0])\\n    far = 1000000000\\n    from_ = search(city, 0)\\n    back = search(city, rows * cols - 1)\\n    enter = far\\n    leave = far\\n    for i in range(rows * cols):\\n        if city[i // cols][i % cols] != 2:\\n            continue\\n        enter = min(enter, from_[i])\\n        leave = min(leave, back[i])\\n    best = from_[rows * cols - 1]\\n    if enter < far and leave < far:\\n        best = min(best, enter + ride + leave)\\n    if best == far:\\n        return -1\\n    return best\\n\\n\\ndef search(city, start):\\n    rows = len(city)\\n    cols = len(city[0])\\n    time = [0] * (rows * cols)\\n    queue = [0] * (rows * cols)\\n    dr = [1, -1, 0, 0]\\n    dc = [0, 0, 1, -1]\\n    for i in range(rows * cols):\\n        time[i] = 1000000000\\n    time[start] = 0\\n    queue[0] = start\\n    head = 0\\n    tail = 1\\n    while head < tail:\\n        now = queue[head]\\n        head += 1\\n        for d in range(4):\\n            r = (now // cols) + dr[d]\\n            c = now % cols + dc[d]\\n            if r < 0 or c < 0 or r >= rows or c >= cols or city[r][c] == 1:\\n                continue\\n            to = r * cols + c\\n            if time[to] < 1000000000:\\n                continue\\n            time[to] = time[now] + 1\\n            queue[tail] = to\\n            tail += 1\\n    return time\\n","cpp":"vector<int> search(vector<vector<int>>& city, int start) {\\n    int rows = (int) city.size(), cols = (int) city[0].size();\\n    vector<int> time(rows * cols), queue(rows * cols), dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\\n    for (int i = 0; i < rows * cols; i++) time[i] = 1000000000;\\n    time[start] = 0;\\n    queue[0] = start;\\n    int head = 0, tail = 1;\\n    while (head < tail) {\\n        int now = queue[head];\\n        head++;\\n        for (int d = 0; d < 4; d++) {\\n            int r = now / cols + dr[d], c = now % cols + dc[d];\\n            if (r < 0 || c < 0 || r >= rows || c >= cols || city[r][c] == 1) continue;\\n            int to = r * cols + c;\\n            if (time[to] < 1000000000) continue;\\n            time[to] = time[now] + 1;\\n            queue[tail] = to;\\n            tail++;\\n        }\\n    }\\n    return time;\\n}\\n\\nint fastest(vector<vector<int>>& city, int ride) {\\n    int rows = (int) city.size(), cols = (int) city[0].size(), far = 1000000000;\\n    vector<int> from = search(city, 0), back = search(city, rows * cols - 1);\\n    int enter = far, leave = far;\\n    for (int i = 0; i < rows * cols; i++) {\\n        if (city[i / cols][i % cols] != 2) continue;\\n        enter = min(enter, from[i]);\\n        leave = min(leave, back[i]);\\n    }\\n    int best = from[rows * cols - 1];\\n    if (enter < far && leave < far) best = min(best, enter + ride + leave);\\n    if (best == far) return -1;\\n    return best;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int Fastest(int[][] city, int ride) {\\n        int rows = city.Length, cols = city[0].Length, far = 1000000000;\\n        int[] from = Search(city, 0), back = Search(city, rows * cols - 1);\\n        int enter = far, leave = far;\\n        for (int i = 0; i < rows * cols; i++) {\\n            if (city[i / cols][i % cols] != 2) continue;\\n            enter = Math.Min(enter, from[i]);\\n            leave = Math.Min(leave, back[i]);\\n        }\\n        int best = from[rows * cols - 1];\\n        if (enter < far && leave < far) best = Math.Min(best, enter + ride + leave);\\n        if (best == far) return -1;\\n        return best;\\n    }\\n\\n    static int[] Search(int[][] city, int start) {\\n        int rows = city.Length, cols = city[0].Length;\\n        int[] time = new int[rows * cols], queue = new int[rows * cols], dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\\n        for (int i = 0; i < rows * cols; i++) time[i] = 1000000000;\\n        time[start] = 0;\\n        queue[0] = start;\\n        int head = 0, tail = 1;\\n        while (head < tail) {\\n            int now = queue[head];\\n            head++;\\n            for (int d = 0; d < 4; d++) {\\n                int r = now / cols + dr[d], c = now % cols + dc[d];\\n                if (r < 0 || c < 0 || r >= rows || c >= cols || city[r][c] == 1) continue;\\n                int to = r * cols + c;\\n                if (time[to] < 1000000000) continue;\\n                time[to] = time[now] + 1;\\n                queue[tail] = to;\\n                tail++;\\n            }\\n        }\\n        return time;\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\nstatic int* search(int** city, int citySize, int cityCols, int start) {\\n    int rows = citySize, cols = cityCols;\\n    int* time = calloc(rows * cols, sizeof(int));\\n    int* queue = calloc(rows * cols, sizeof(int));\\n    int dr[] = {1, -1, 0, 0};\\n    int dc[] = {0, 0, 1, -1};\\n    for (int i = 0; i < rows * cols; i++) time[i] = 1000000000;\\n    time[start] = 0;\\n    queue[0] = start;\\n    int head = 0, tail = 1;\\n    while (head < tail) {\\n        int now = queue[head];\\n        head++;\\n        for (int d = 0; d < 4; d++) {\\n            int r = now / cols + dr[d], c = now % cols + dc[d];\\n            if (r < 0 || c < 0 || r >= rows || c >= cols || city[r][c] == 1) continue;\\n            int to = r * cols + c;\\n            if (time[to] < 1000000000) continue;\\n            time[to] = time[now] + 1;\\n            queue[tail] = to;\\n            tail++;\\n        }\\n    }\\n    return time;\\n}\\n\\nint fastest(int** city, int citySize, int* cityColSize, int ride) {\\n    int rows = citySize, cols = cityColSize[0], far = 1000000000;\\n    int* from = search(city, citySize, cityColSize[0], 0);\\n    int* back = search(city, citySize, cityColSize[0], rows * cols - 1);\\n    int enter = far, leave = far;\\n    for (int i = 0; i < rows * cols; i++) {\\n        if (city[i / cols][i % cols] != 2) continue;\\n        enter = min(enter, from[i]);\\n        leave = min(leave, back[i]);\\n    }\\n    int best = from[rows * cols - 1];\\n    if (enter < far && leave < far) best = min(best, enter + ride + leave);\\n    if (best == far) return -1;\\n    return best;\\n}\\n"}}'),n2149:JSON.parse('{"question":"A museum must be guarded from the hour 0 to the hour `end` without a gap. Each offer `[from, to, cost]` is a guard who can work exactly from the hour `from` to the hour `to` for this cost. Shifts may overlap, and one guard may begin in the same hour in which another one stops.\\nReturn the smallest total cost, or -1 if the museum can’t be guarded all the time.","limits":"- 1 to 50,000 offers\\n- 0 <= from < to <= 1,000,000,000 and 1 <= end <= 1,000,000,000\\n- 1 <= cost <= 10,000","note":"The guards 0 to 4, 4 to 7 and 6 to 10 cost 5 + 2 + 3 = 10.","hints":["Let cost(i) be the smallest cost to guard everything from 0 to the end of the offer i, with this offer as the last one. Which offers can come before it?","All offers that end at the hour `from` of the offer i or later. Among them, take the cheapest.","Go through the offers sorted by `from`. Keep the results in a heap with the cheapest on top. If the cheapest one ends too early, it is useless for all later offers too."],"solution":"Taking the longest or the cheapest guard first can be wrong, so we need dynamic programming. Let the total of the offer i be the smallest cost to guard from 0 to the end of this offer, with it as the last one. The guard before must work until the hour `from` of the offer i, or longer. So the total is its cost plus the smallest total among all offers whose end is at least `from`. Looking through all of them takes O(n²). Now sort the offers by `from`, and put each finished total into a heap, with the smallest one on top and the end time next to it. For a new offer, look at the top: if it ends before `from`, there would be a gap. And because all later offers begin even later, this entry will never be useful again, so we can throw it away. The first one that is long enough is the cheapest, and we use it. Begin with an entry with the end 0 and the total 0. The answer is the smallest total with an end of at least `end`. Can the guard before begin later than the offer i? No, because of the sorting, and this is never needed. The time is O(n log n), and the memory is O(n).","tests":{"sig":"int guardCost(int[][] offers, int end)","tests":[[[[[0,4,5],[3,9,6],[4,7,2],[6,10,3],[0,10,14]],10],"10"],[[[[0,3,1],[4,5,1]],5],"-1"],[[[[0,2,5],[0,4,2],[8,14,7],[6,9,7],[9,14,4],[6,9,8],[10,11,5],[3,9,3],[3,8,7]],13],"9"],[[[[0,7,2],[0,2,3]],11],"-1"],[[[[0,2,5],[0,3,9],[11,18,6],[11,19,9],[4,5,4],[9,15,5],[10,12,6],[1,2,1],[11,16,8]],12],"-1"],[[[[0,6,6],[0,7,6]],4],"6"],[[[[0,1,5],[0,1,2],[0,4,6],[0,2,9]],6],"-1"],[[[[0,4,8],[0,5,9]],9],"-1"],[[[[0,3,4],[0,2,7],[1,3,5],[2,5,1],[0,4,8],[8,13,7],[11,17,7]],12],"-1"],[[[[0,4,5],[0,6,8],[3,11,4]],5],"8"],[[[[0,4,8],[0,7,7],[4,9,6],[4,9,3]],13],"-1"]],"seed":1149,"speed":"12287"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int guardCost(int[][] offers, int end) {\\n        int n = offers.length, best = Integer.MAX_VALUE;\\n        Arrays.sort(offers, (a, b) -> Integer.compare(a[0], b[0]));\\n        int[] total = new int[n];\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        for (int i = 0; i < n; i++) {\\n            int before = 0;\\n            while (!heap.isEmpty() && offers[(int) (heap.peek() % 100000)][1] < offers[i][0]) {\\n                long old = heap.poll();\\n            }\\n            if (offers[i][0] > 0) {\\n                if (heap.isEmpty()) break;\\n                before = total[(int) (heap.peek() % 100000)];\\n            }\\n            total[i] = before + offers[i][2];\\n            heap.offer((long) total[i] * 100000 + i);\\n            if (offers[i][1] >= end) best = Math.min(best, total[i]);\\n        }\\n        if (best == Integer.MAX_VALUE) return -1;\\n        return best;\\n    }\\n}\\n","pseudo":"function guardCost(offers, end)\\n    n = length(offers)\\n    best = infinity\\n    sort offers by item[0]\\n    total = new array of n times 0\\n    heap = new min-heap\\n    for i from 0 to n - 1\\n        before = 0\\n        while heap is not empty and offers[heap.top() % 100000][1] < offers[i][0]\\n            old = heap.pop()\\n        if offers[i][0] > 0\\n            if heap is empty\\n                break\\n            before = total[heap.top() % 100000]\\n        total[i] = before + offers[i][2]\\n        heap.add(total[i] * 100000 + i)\\n        if offers[i][1] >= end\\n            best = min(best, total[i])\\n    if best == infinity\\n        return -1\\n    return best","python":"from prelude import *\\n\\n\\ndef guard_cost(offers, end):\\n    n = len(offers)\\n    best = float(\\"inf\\")\\n    offers.sort(key=lambda item: item[0])\\n    total = [0] * n\\n    heap = []\\n    for i in range(n):\\n        before = 0\\n        while heap and offers[heap[0] % 100000][1] < offers[i][0]:\\n            old = heappop(heap)\\n        if offers[i][0] > 0:\\n            if not heap:\\n                break\\n            before = total[heap[0] % 100000]\\n        total[i] = before + offers[i][2]\\n        heappush(heap, total[i] * 100000 + i)\\n        if offers[i][1] >= end:\\n            best = min(best, total[i])\\n    if best == float(\\"inf\\"):\\n        return -1\\n    return best\\n","cpp":"int guardCost(vector<vector<int>>& offers, int end) {\\n    int n = (int) offers.size(), best = INT_MAX;\\n    sort(offers.begin(), offers.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });\\n    vector<int> total(n);\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    for (int i = 0; i < n; i++) {\\n        int before = 0;\\n        while (!heap.empty() && offers[(int) (heap.top() % 100000)][1] < offers[i][0]) {\\n            long long old = heap.top();\\n            heap.pop();\\n        }\\n        if (offers[i][0] > 0) {\\n            if (heap.empty()) break;\\n            before = total[(int) (heap.top() % 100000)];\\n        }\\n        total[i] = before + offers[i][2];\\n        heap.push((long long) total[i] * 100000 + i);\\n        if (offers[i][1] >= end) best = min(best, total[i]);\\n    }\\n    if (best == INT_MAX) return -1;\\n    return best;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int GuardCost(int[][] offers, int end) {\\n        int n = offers.Length, best = int.MaxValue;\\n        Array.Sort(offers, (a, b) => a[0].CompareTo(b[0]));\\n        int[] total = new int[n];\\n        Heap heap = new Heap();\\n        for (int i = 0; i < n; i++) {\\n            int before = 0;\\n            while (heap.Count > 0 && offers[(int) (heap.Top()[0] % 100000)][1] < offers[i][0]) {\\n                long old = heap.Pop()[0];\\n            }\\n            if (offers[i][0] > 0) {\\n                if (heap.Count == 0) break;\\n                before = total[(int) (heap.Top()[0] % 100000)];\\n            }\\n            total[i] = before + offers[i][2];\\n            heap.Add((long) total[i] * 100000 + i);\\n            if (offers[i][1] >= end) best = Math.Min(best, total[i]);\\n        }\\n        if (best == int.MaxValue) return -1;\\n        return best;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nstatic int by_first(const void* a, const void* b) {\\n    int* x = *(int* const*) a;\\n    int* y = *(int* const*) b;\\n    return (x[0] > y[0]) - (x[0] < y[0]);\\n}\\n\\nint guardCost(int** offers, int offersSize, int* offersColSize, int end) {\\n    int n = offersSize, best = INT_MAX;\\n    qsort(offers, offersSize, sizeof(int*), by_first);\\n    int* total = calloc(n, sizeof(int));\\n    Heap heap = {0};\\n    for (int i = 0; i < n; i++) {\\n        int before = 0;\\n        while (heap.size > 0 && offers[(int) (heap.data[0].key % 100000)][1] < offers[i][0]) {\\n            long long old = heap_pop(&heap).key;\\n        }\\n        if (offers[i][0] > 0) {\\n            if (heap.size == 0) break;\\n            before = total[(int) (heap.data[0].key % 100000)];\\n        }\\n        total[i] = before + offers[i][2];\\n        heap_add(&heap, (long long) total[i] * 100000 + i, 0, 0);\\n        if (offers[i][1] >= end) best = min(best, total[i]);\\n    }\\n    if (best == INT_MAX) return -1;\\n    return best;\\n}\\n"}}'),n2150:{question:"Letters lie in a row and form the string `row`. You take away some letters without changing the order of the others, until exactly `k` letters are left.\nReturn how many **different** words can be left, modulo 1,000,000,007. If the same word can be made in several ways, it counts only once.",limits:`- 1 to 2,000 small letters
- 1 <= k <= 500 and k is at most the number of letters`,note:`The words are aaa, aan, ana, ann, baa, ban, bna, bnn, naa, nan and nna. The word ana can be made in several ways, but it counts only once.`,hints:[`First count the ways and ignore that words can be the same. For each letter, either take it or don’t.`,`Let ways[j] be the number of different words with j letters from the letters so far. A new letter c is put behind all words with j - 1 letters. Which of the results were there before?`,`Exactly those that already ended with c. So replace the old number of words that end with c, and don’t add to it.`],solution:`If we simply count all ways to choose k letters, the same word is counted many times. The trick is to group the words by their last letter. Let end[j][c] be the number of different words with j letters that end with the letter c, made from the letters so far. Now the next letter c comes. Every different word with j - 1 letters can get this c at its end. This gives all[j - 1] words with j letters that end with c, and they are all different. All old words with j letters that end with c are among them, because their first j - 1 letters could already be made before. So end[j][c] is **replaced** by all[j - 1] and not increased. The other letters stay the same. If we also keep all[j], the sum over all last letters, one update takes O(1): all[j] = all[j] - old end[j][c] + all[j - 1]. Go from large j to small j, so that all[j - 1] is still the old value. The empty word is one word with 0 letters. For n letters, the time is O(n × k), about a million steps, and the memory is O(26 × k). After a subtraction, add the modulo, so that nothing becomes negative.`,tests:{sig:`int differentWords(String row, int k)`,tests:[[[`banana`,3],`11`],[[`aaa`,2],`1`],[[`abb`,1],`2`],[[`bacc`,4],`1`],[[`abbbbabba`,7],`11`],[[`abbbb`,3],`2`],[[`bbaabb`,4],`6`],[[`aaab`,1],`2`],[[`aaa`,1],`1`],[[`bbaaa`,2],`3`],[[`abbbbaa`,6],`3`]],seed:1150,speed:`155484231`},answers:{java:`import java.util.*;

class Solution {
    static int differentWords(String row, int k) {
        int mod = 1000000007;
        int[][] end = new int[k + 1][26];
        int[] all = new int[k + 1];
        all[0] = 1;
        for (int i = 0; i < row.length(); i++) {
            int c = row.charAt(i) - 'a';
            for (int j = k; j > 0; j--) {
                int old = end[j][c];
                end[j][c] = all[j - 1];
                all[j] = (all[j] - old + mod) % mod;
                all[j] = (all[j] + all[j - 1]) % mod;
            }
        }
        return all[k];
    }
}
`,pseudo:`function differentWords(row, k)
    mod = 1000000007
    end = new table of k + 1 by 26, all 0
    all = new array of k + 1 times 0
    all[0] = 1
    for i from 0 to length(row) - 1
        c = row[i] - 'a'
        for j from k down to 1
            old = end[j][c]
            end[j][c] = all[j - 1]
            all[j] = (all[j] - old + mod) % mod
            all[j] = (all[j] + all[j - 1]) % mod
    return all[k]`,python:`from prelude import *


def different_words(row, k):
    mod = 1000000007
    end = [[0] * 26 for _ in range(k + 1)]
    all_ = [0] * (k + 1)
    all_[0] = 1
    for i in range(len(row)):
        c = ord(row[i]) - ord("a")
        for j in range(k, 0, -1):
            old = end[j][c]
            end[j][c] = all_[j - 1]
            all_[j] = (all_[j] - old + mod) % mod
            all_[j] = (all_[j] + all_[j - 1]) % mod
    return all_[k]
`,cpp:`int differentWords(string row, int k) {
    int mod = 1000000007;
    vector<vector<int>> end(k + 1, vector<int>(26));
    vector<int> all(k + 1);
    all[0] = 1;
    for (int i = 0; i < (int) row.size(); i++) {
        int c = row[i] - 'a';
        for (int j = k; j > 0; j--) {
            int old = end[j][c];
            end[j][c] = all[j - 1];
            all[j] = (all[j] - old + mod) % mod;
            all[j] = (all[j] + all[j - 1]) % mod;
        }
    }
    return all[k];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DifferentWords(string row, int k) {
        int mod = 1000000007;
        int[][] end = Enumerable.Range(0, k + 1).Select(_ => new int[26]).ToArray();
        int[] all = new int[k + 1];
        all[0] = 1;
        for (int i = 0; i < row.Length; i++) {
            int c = row[i] - 'a';
            for (int j = k; j > 0; j--) {
                int old = end[j][c];
                end[j][c] = all[j - 1];
                all[j] = (all[j] - old + mod) % mod;
                all[j] = (all[j] + all[j - 1]) % mod;
            }
        }
        return all[k];
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int differentWords(char* row, int k) {
    int mod = 1000000007;
    int** end = grid_int(k + 1, 26);
    int* all = calloc(k + 1, sizeof(int));
    all[0] = 1;
    for (int i = 0; i < (int) strlen(row); i++) {
        int c = row[i] - 'a';
        for (int j = k; j > 0; j--) {
            int old = end[j][c];
            end[j][c] = all[j - 1];
            all[j] = (all[j] - old + mod) % mod;
            all[j] = (all[j] + all[j - 1]) % mod;
        }
    }
    return all[k];
}
`}}};export{e as default};