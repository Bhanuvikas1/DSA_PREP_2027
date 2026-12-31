var e={n2071:{question:"In the cinema, `seats[r][c]` is 1 if the seat is taken, and 0 if it is free. You look for a free seat where nobody sits directly on your left and directly on your right. At the end of a row, there is no neighbour on one side, and this is fine too.\nReturn how many free seats fit.",limits:`- 1 to 300 rows and 1 to 300 columns`,note:`In the first row, only the first seat fits. In the second row, all four seats fit. In the third row, the free seat has two neighbours.`,hints:[`Look at each seat alone. Which three things must be true?`,`The seat is free, the left neighbour is not taken, and the right neighbour is not taken.`,`Before you look at a neighbour, check that it exists. Otherwise you read outside of the row.`],solution:'Go through all seats, and check each one alone. A seat fits if it is free, and if there is no taken seat on the left and on the right. The only danger is the end of a row. So test `c > 0` before you look at the left neighbour, and `c < cols - 1` before you look at the right one. If the first part of an "and" is false, the computer doesn’t look at the second part, so nothing outside is read. Each seat needs O(1) work, so the time is O(rows × columns), and the memory is O(1).',tests:{sig:`int goodSeats(int[][] seats)`,tests:[[[[[0,0,1,0],[0,0,0,0],[1,0,1,1]]],`5`],[[[[0]]],`1`],[[[[0],[0]]],`2`],[[[[0,0,0,0,0,0]]],`6`],[[[[1],[0]]],`1`],[[[[1,0,1,1,1]]],`0`],[[[[0],[1]]],`1`],[[[[1,1],[0,1],[0,0],[0,0]]],`4`],[[[[1,1,1],[0,0,0],[0,0,0],[0,0,0]]],`9`],[[[[1,0,1,0,0]]],`1`],[[[[0],[1],[1]]],`1`]],seed:1071,speed:`26598`},answers:{java:`import java.util.*;

class Solution {
    static int goodSeats(int[][] seats) {
        int rows = seats.length, cols = seats[0].length, good = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (seats[r][c] == 1) continue;
                if (c > 0 && seats[r][c - 1] == 1) continue;
                if (c < cols - 1 && seats[r][c + 1] == 1) continue;
                good++;
            }
        }
        return good;
    }
}
`,pseudo:`function goodSeats(seats)
    rows = length(seats)
    cols = length(seats[0])
    good = 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            if seats[r][c] == 1
                continue
            if c > 0 and seats[r][c - 1] == 1
                continue
            if c < cols - 1 and seats[r][c + 1] == 1
                continue
            good = good + 1
    return good`,python:`from prelude import *


def good_seats(seats):
    rows = len(seats)
    cols = len(seats[0])
    good = 0
    for r in range(rows):
        for c in range(cols):
            if seats[r][c] == 1:
                continue
            if c > 0 and seats[r][c - 1] == 1:
                continue
            if c < cols - 1 and seats[r][c + 1] == 1:
                continue
            good += 1
    return good
`,cpp:`int goodSeats(vector<vector<int>>& seats) {
    int rows = (int) seats.size(), cols = (int) seats[0].size(), good = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (seats[r][c] == 1) continue;
            if (c > 0 && seats[r][c - 1] == 1) continue;
            if (c < cols - 1 && seats[r][c + 1] == 1) continue;
            good++;
        }
    }
    return good;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int GoodSeats(int[][] seats) {
        int rows = seats.Length, cols = seats[0].Length, good = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (seats[r][c] == 1) continue;
                if (c > 0 && seats[r][c - 1] == 1) continue;
                if (c < cols - 1 && seats[r][c + 1] == 1) continue;
                good++;
            }
        }
        return good;
    }
}
`,c:`int goodSeats(int** seats, int seatsSize, int* seatsColSize) {
    int rows = seatsSize, cols = seatsColSize[0], good = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (seats[r][c] == 1) continue;
            if (c > 0 && seats[r][c - 1] == 1) continue;
            if (c < cols - 1 && seats[r][c + 1] == 1) continue;
            good++;
        }
    }
    return good;
}
`}},n2072:{question:"At New Year, each of n people gives exactly one present and gets exactly one present. `gives[i]` is the number of the person who gets the present of person i. Somebody may also have to give a present to themselves.\nIf you follow the presents from one person to the next, you always come back to the beginning. Return `[circles, longest]`: the number of such circles, and the number of people in the longest one.",limits:"- 1 to 100,000 people with the numbers 0 to n - 1\n- Each number appears exactly once in `gives`.",note:`The circles are 0, 2 and 1, 4, 5 and 3 alone.`,hints:[`Start with the person 0 and follow the presents. When do you stop?`,`When you come to a person that you have already seen. Because everybody gets exactly one present, this must be the person where you started.`,`Mark all people on the way. Then start again with the next person who is not marked.`],solution:`Each person gives one present and gets one. So if we follow the presents, we can never run into the middle of an old way: this person would get two presents. The way can only close at its beginning, so everything falls apart into separate circles. Go through all people. If a person is not marked yet, a new circle begins. Follow the presents, mark each person, and count the steps, until you reach a marked one. Update the longest circle. It looks like a loop inside a loop, but each person is marked only once. So the time is O(n), and the memory is O(n).`,tests:{sig:`int[] circles(int[] gives)`,tests:[[[[2,4,0,3,5,1]],`[3,3]`],[[[0]],`[1,1]`],[[[0,1]],`[2,1]`],[[[0,3,1,2]],`[2,3]`],[[[3,2,1,0,5,4]],`[3,2]`],[[[0,4,5,2,3,6,1]],`[2,6]`],[[[2,8,3,4,0,1,7,6,5]],`[3,4]`],[[[0,9,3,8,5,4,2,10,7,6,1]],`[3,8]`],[[[0,3,2,9,10,4,7,6,8,1,5,11,12]],`[8,3]`],[[[1,5,4,3,13,12,2,14,0,7,10,8,6,9,11]],`[3,13]`],[[[11,1,4,13,16,5,6,14,7,9,15,12,2,0,10,8,3]],`[6,8]`]],seed:1072,speed:`[13,48276]`},answers:{java:`import java.util.*;

class Solution {
    static int[] circles(int[] gives) {
        boolean[] seen = new boolean[gives.length];
        int circles = 0, longest = 0;
        for (int i = 0; i < gives.length; i++) {
            if (seen[i]) continue;
            circles++;
            int at = i, people = 0;
            while (!seen[at]) {
                seen[at] = true;
                people++;
                at = gives[at];
            }
            longest = Math.max(longest, people);
        }
        return new int[]{circles, longest};
    }
}
`,pseudo:`function circles(gives)
    seen = new array of length(gives) times false
    circles = 0
    longest = 0
    for i from 0 to length(gives) - 1
        if seen[i]
            continue
        circles = circles + 1
        at = i
        people = 0
        while not seen[at]
            seen[at] = true
            people = people + 1
            at = gives[at]
        longest = max(longest, people)
    return [circles, longest]`,python:`from prelude import *


def circles(gives):
    seen = [False] * len(gives)
    circles = 0
    longest = 0
    for i in range(len(gives)):
        if seen[i]:
            continue
        circles += 1
        at = i
        people = 0
        while not seen[at]:
            seen[at] = True
            people += 1
            at = gives[at]
        longest = max(longest, people)
    return [circles, longest]
`,cpp:`vector<int> circles(vector<int>& gives) {
    vector<bool> seen((int) gives.size());
    int circles = 0, longest = 0;
    for (int i = 0; i < (int) gives.size(); i++) {
        if (seen[i]) continue;
        circles++;
        int at = i, people = 0;
        while (!seen[at]) {
            seen[at] = true;
            people++;
            at = gives[at];
        }
        longest = max(longest, people);
    }
    return {circles, longest};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Circles(int[] gives) {
        bool[] seen = new bool[gives.Length];
        int circles = 0, longest = 0;
        for (int i = 0; i < gives.Length; i++) {
            if (seen[i]) continue;
            circles++;
            int at = i, people = 0;
            while (!seen[at]) {
                seen[at] = true;
                people++;
                at = gives[at];
            }
            longest = Math.Max(longest, people);
        }
        return new int[] {circles, longest};
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int* circles(int* gives, int givesSize, int* returnSize) {
    bool* seen = calloc(givesSize, sizeof(bool));
    int circles = 0, longest = 0;
    for (int i = 0; i < givesSize; i++) {
        if (seen[i]) continue;
        circles++;
        int at = i, people = 0;
        while (!seen[at]) {
            seen[at] = true;
            people++;
            at = gives[at];
        }
        longest = max(longest, people);
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = circles;
    pair[1] = longest;
    *returnSize = 2;
    return pair;
}
`}},n2073:{question:"In the kitchen, there are jars and lids of different sizes. A lid still closes a jar if the two sizes differ by at most `d`.\nReturn how many different pairs of one jar and one lid fit together. Two jars of the same size are two different jars.",limits:`- 1 to 100,000 jars and 1 to 100,000 lids
- 1 <= size <= 1,000,000,000 and 0 <= d <= 1,000,000,000`,note:`The jar 5 fits with the lids 5 and 7, and so does the jar 6. The jar 9 fits only with the lid 7.`,hints:[`Sort both lists. Which lids fit a certain jar?`,`All lids from size - d to size + d. In the sorted list, they stand next to each other.`,`If you go to a larger jar, both ends of this block move only to the right. So two pointers are enough.`],solution:`Sort the jars and the lids. For a jar with the size s, all lids between s - d and s + d fit. In the sorted list, they are one block. So we need only its two ends: the first lid that is not too small, and the first lid that is too large. The number of lids between them is the number of pairs for this jar. When we go to the next jar, which is at least as large, both ends can only move to the right. So each of the two pointers walks through the lids once. Sorting takes O(j log j + l log l) for j jars and l lids, and the walk takes O(j + l). Be careful with s + d, which can be as large as 2 billion. This still fits into an int, but just barely, so 64-bit numbers are safer. The number of pairs needs 64 bits too.`,tests:{sig:`long fittingPairs(int[] jars, int[] lids, int d)`,tests:[[[[5,9,6],[7,5,12],2],`5`],[[[1],[5],3],`0`],[[[3],[5,6],3],`2`],[[[2,8,1],[5,3,7,3],0],`0`],[[[12,5,3,12,12],[12],2],`3`],[[[16,4,9,1,16,10],[6,15],0],`0`],[[[8,13,6,4,6,10,20,10],[19,4,12,7,6,13,9],1],`12`],[[[10,3,13,11,17,13,6,9,6,5],[15,22,10,14,23,10,7,10],0],`3`],[[[11,6,28,23,18,18,13,17,22,21,14,10],[28],1],`1`],[[[26,27,3,6,3,19,29,14,21,23,12,14,19,16],[6,20,28,27,7,8],2],`12`],[[[31,11,5,4,27,31,30,1,30,33,20,18,4,2,17,29],[3,9,36,34,6,31,24,32,18,15,26,18,24,27,14,36],1],`18`]],seed:1073,speed:`179142704`},answers:{java:`import java.util.*;

class Solution {
    static long fittingPairs(int[] jars, int[] lids, int d) {
        Arrays.sort(jars);
        Arrays.sort(lids);
        int from = 0, to = 0;
        long pairs = 0;
        for (int size : jars) {
            while (from < lids.length && lids[from] < size - d) from++;
            while (to < lids.length && (long) lids[to] - size <= d) to++;
            pairs += to - from;
        }
        return pairs;
    }
}
`,pseudo:`function fittingPairs(jars, lids, d)
    sort jars
    sort lids
    from = 0
    to = 0
    pairs = 0
    for each size in jars
        while from < length(lids) and lids[from] < size - d
            from = from + 1
        while to < length(lids) and lids[to] - size <= d
            to = to + 1
        pairs = pairs + to - from
    return pairs`,python:`from prelude import *


def fitting_pairs(jars, lids, d):
    jars.sort()
    lids.sort()
    from_ = 0
    to = 0
    pairs = 0
    for size in jars:
        while from_ < len(lids) and lids[from_] < size - d:
            from_ += 1
        while to < len(lids) and lids[to] - size <= d:
            to += 1
        pairs += to - from_
    return pairs
`,cpp:`long long fittingPairs(vector<int>& jars, vector<int>& lids, int d) {
    sort(jars.begin(), jars.end());
    sort(lids.begin(), lids.end());
    int from = 0, to = 0;
    long long pairs = 0;
    for (int size : jars) {
        while (from < (int) lids.size() && lids[from] < size - d) from++;
        while (to < (int) lids.size() && (long long) lids[to] - size <= d) to++;
        pairs += to - from;
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long FittingPairs(int[] jars, int[] lids, int d) {
        Array.Sort(jars);
        Array.Sort(lids);
        int from = 0, to = 0;
        long pairs = 0;
        foreach (int size in jars) {
            while (from < lids.Length && lids[from] < size - d) from++;
            while (to < lids.Length && (long) lids[to] - size <= d) to++;
            pairs += to - from;
        }
        return pairs;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

long long fittingPairs(int* jars, int jarsSize, int* lids, int lidsSize, int d) {
    qsort(jars, jarsSize, sizeof(int), by_value);
    qsort(lids, lidsSize, sizeof(int), by_value);
    int from = 0, to = 0;
    long long pairs = 0;
    for (int i = 0; i < jarsSize; i++) {
        int size = jars[i];
        while (from < lidsSize && lids[from] < size - d) from++;
        while (to < lidsSize && (long long) lids[to] - size <= d) to++;
        pairs += to - from;
    }
    return pairs;
}
`}},n2074:{question:"You are with the phone company A. In the month i, A costs `a[i]` euros and the company B costs `b[i]` euros. At the beginning of a month, you may go to B, and later you may come back to A. Each change costs `fee` euros. You can go to B at most once, and you don’t have to come back.\nReturn the smallest total cost for all months.",limits:`- 1 to 100,000 months
- 0 <= a[i], b[i] <= 10,000 and 0 <= fee <= 1,000,000`,note:`Stay with A in the first month, go to B for two months, and come back. This costs 5 + 4 + 2 + 3 + 4 + 3 + 4 = 25. It is cheaper to stay with B until the end: 5 + 4 + 2 + 3 + 7 + 1 = 22.`,hints:[`In each month, you are in one of three situations. Which ones?`,`You were never with B, you are with B now, or you are back at A. Keep the smallest cost for each of them.`,`To be with B this month, you were with B last month, or you come from A now and pay the fee. The same idea works for coming back.`],solution:`Trying each start and each end of the time with B takes O(n²). It is simpler to think in situations. In each month, there are only three: still with A and never changed, now with B, or back at A. Keep the smallest cost so far for each one. In a new month, "still with A" just adds a[i]. "With B" comes from B, or from "still with A" plus the fee, and adds b[i]. "Back at A" comes from "back at A", or from B plus the fee, and adds a[i]. Be careful with the order: calculate the new values from the old ones, so begin with the last situation. At the start, only "still with A" is possible, so the other two begin with a very large number. The answer is the smallest of the three. The time is O(n), and the memory is O(1).`,tests:{sig:`int phoneCost(int[] a, int[] b, int fee)`,tests:[[[[5,9,8,3,4],[6,2,3,7,1],4],`22`],[[[1],[0],5],`1`],[[[2],[2],0],`2`],[[[3,2,1],[1,3,0],6],`6`],[[[3,4,3,1,0],[4,4,3,4,1],5],`11`],[[[1,5,3,1,1,3],[2,2,5,2,4,0],5],`14`],[[[5,6,5,1,3,2,1,3],[1,1,2,3,3,4,4,5],3],`20`],[[[8,0,7,6,6,6,6,5,4,6],[0,3,0,4,5,7,0,6,7,5],5],`42`],[[[3,1,6,0,7,5,9,4,3,6,0,2],[2,10,10,8,6,5,2,0,1,10,3,8],3],`38`],[[[3,11,6,2,0,11,10,11,9,4,2,8,0,12],[6,4,1,12,0,12,6,8,9,7,7,0,10,7],3],`83`],[[[14,3,12,14,11,12,2,6,7,4,8,9,0,6,0,11],[12,11,2,11,3,9,0,4,5,5,0,10,8,0,5,3],2],`84`]],seed:1074,speed:`251311194`},answers:{java:`import java.util.*;

class Solution {
    static int phoneCost(int[] a, int[] b, int fee) {
        int still = 0, other = 1000000000, back = 1000000000;
        for (int i = 0; i < a.length; i++) {
            back = Math.min(back, other + fee) + a[i];
            other = Math.min(other, still + fee) + b[i];
            still += a[i];
            back = Math.min(back, 1000000000);
            other = Math.min(other, 1000000000);
        }
        return Math.min(still, Math.min(other, back));
    }
}
`,pseudo:`function phoneCost(a, b, fee)
    still = 0
    other = 1000000000
    back = 1000000000
    for i from 0 to length(a) - 1
        back = min(back, other + fee) + a[i]
        other = min(other, still + fee) + b[i]
        still = still + a[i]
        back = min(back, 1000000000)
        other = min(other, 1000000000)
    return min(still, min(other, back))`,python:`from prelude import *


def phone_cost(a, b, fee):
    still = 0
    other = 1000000000
    back = 1000000000
    for i in range(len(a)):
        back = min(back, other + fee) + a[i]
        other = min(other, still + fee) + b[i]
        still += a[i]
        back = min(back, 1000000000)
        other = min(other, 1000000000)
    return min(still, min(other, back))
`,cpp:`int phoneCost(vector<int>& a, vector<int>& b, int fee) {
    int still = 0, other = 1000000000, back = 1000000000;
    for (int i = 0; i < (int) a.size(); i++) {
        back = min(back, other + fee) + a[i];
        other = min(other, still + fee) + b[i];
        still += a[i];
        back = min(back, 1000000000);
        other = min(other, 1000000000);
    }
    return min(still, min(other, back));
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PhoneCost(int[] a, int[] b, int fee) {
        int still = 0, other = 1000000000, back = 1000000000;
        for (int i = 0; i < a.Length; i++) {
            back = Math.Min(back, other + fee) + a[i];
            other = Math.Min(other, still + fee) + b[i];
            still += a[i];
            back = Math.Min(back, 1000000000);
            other = Math.Min(other, 1000000000);
        }
        return Math.Min(still, Math.Min(other, back));
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int phoneCost(int* a, int aSize, int* b, int bSize, int fee) {
    int still = 0, other = 1000000000, back = 1000000000;
    for (int i = 0; i < aSize; i++) {
        back = min(back, other + fee) + a[i];
        other = min(other, still + fee) + b[i];
        still += a[i];
        back = min(back, 1000000000);
        other = min(other, 1000000000);
    }
    return min(still, min(other, back));
}
`}},n2075:{question:"In the binary tree `root`, each value tells how much a branch adds to the beauty of the tree. It can be negative. You may cut off as many branches as you like. When you cut off a node, everything below it is gone too. The node at the top must stay.\nReturn the largest possible sum of all nodes that stay.",limits:`- 1 to 50,000 nodes
- -10,000 <= value <= 10,000`,note:`The -4 stays, because below it is a 9. The -1 and the -5 are cut off. The sum is 3 - 4 + 9 + 2 = 10.`,hints:[`When should a negative node stay?`,`If the best sum of everything below it, together with the node, is above 0. So you must know the parts below first.`,`Write a function that returns the best sum of a part whose top node stays. Use the result of a child only if it is above 0.`],solution:`A negative node can be useful if there is something good below it. So decide from the bottom to the top. Let the function return the best sum for the part below a node, if this node itself stays. It is the value of the node, plus the best sums of the two children. But if the result of a child is negative, we cut this child off and count 0 instead. For the root, we just return the result, even if it is negative, because the root must stay. The two sides don’t influence each other, so each decision is independent. Each node is visited once, so the time is O(n). The memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int mostBeauty(TreeNode root)`,tests:[[[[`3`,`-4`,`2`,`9`,`-1`,`null`,`-5`]],`10`],[[[`-7`,`-2`]],`-7`],[[[`0`]],`0`],[[[`2`,`0`,`2`]],`4`],[[[`4`,`-1`,`0`,`-2`,`4`]],`7`],[[[`5`,`null`,`-5`,`null`,`4`,`3`,`-1`,`null`,`null`,`-4`]],`7`],[[[`4`,`-3`,`null`,`-1`,`null`,`null`,`3`,`-5`,`4`,`1`,`-4`]],`7`],[[[`0`,`8`,`null`,`6`,`4`,`6`,`-8`,`-2`,`4`,`8`,`null`,`4`]],`36`],[[[`5`,`null`,`-9`,`5`,`9`,`-4`,`0`,`8`,`null`,`-1`,`-3`,`4`,`null`,`6`,`-7`]],`28`],[[[`9`,`9`,`-3`,`3`,`-12`,`4`,`-2`,`10`,`null`,`5`,`11`,`-10`,`3`,`6`,`7`]],`50`],[[[`8`,`5`,`null`,`1`,`-10`,`1`,`8`,`-5`,`-12`,`-3`,`null`,`null`,`null`,`15`,`-9`,`8`,`-5`,`10`,`null`,`-10`,`null`,`-5`]],`30`]],seed:1075,speed:`20173698`},answers:{java:`import java.util.*;

class Solution {
    static int mostBeauty(TreeNode root) {
        int sum = root.val;
        if (root.left != null) sum += Math.max(0, mostBeauty(root.left));
        if (root.right != null) sum += Math.max(0, mostBeauty(root.right));
        return sum;
    }
}
`,pseudo:`function mostBeauty(root)
    sum = root.val
    if root.left is not none
        sum = sum + max(0, mostBeauty(root.left))
    if root.right is not none
        sum = sum + max(0, mostBeauty(root.right))
    return sum`,python:`from prelude import *


def most_beauty(root):
    total = root.val
    if root.left is not None:
        total += max(0, most_beauty(root.left))
    if root.right is not None:
        total += max(0, most_beauty(root.right))
    return total
`,cpp:`int mostBeauty(TreeNode* root) {
    int sum = root->val;
    if (root->left != nullptr) sum += max(0, mostBeauty(root->left));
    if (root->right != nullptr) sum += max(0, mostBeauty(root->right));
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostBeauty(TreeNode root) {
        int sum = root.val;
        if (root.left != null) sum += Math.Max(0, MostBeauty(root.left));
        if (root.right != null) sum += Math.Max(0, MostBeauty(root.right));
        return sum;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostBeauty(struct TreeNode* root) {
    int sum = root->val;
    if (root->left != NULL) sum += max(0, mostBeauty(root->left));
    if (root->right != NULL) sum += max(0, mostBeauty(root->right));
    return sum;
}
`}},n2076:{question:"A kiosk sells different kinds of sweets, and there is enough of each kind. A piece of the kind i costs `price[i]` cents. But each time you buy a piece of this kind, its price rises by `rise[i]` cents.\nYou want to buy exactly `k` pieces, and the kinds don’t matter. Return the smallest total cost.",limits:`- 1 to 50,000 kinds, 1 <= k <= 100,000
- 1 <= price[i] <= 10,000 and 0 <= rise[i] <= 1,000`,note:`The cheapest six pieces cost 4, 5, 6, 7, 7 and 8. The 4 and one 7 come from the first kind, and the others from the second one.`,hints:[`Which piece do you buy first? And after that?`,`Always the one that is cheapest now. A price only rises, so waiting never helps.`,`Put all prices into a heap. Take out the cheapest one, and put it back with its new price.`],solution:`Write down all pieces that you could ever buy: for each kind, its prices are a rising list. We need the k smallest numbers from all these lists. Because each list rises, its smallest number always comes first, so we never have to buy a dear piece before a cheap one of the same kind. So it is right to always take the piece that is cheapest now. A heap gives us this piece quickly. Take it out, add its price to the total, and put the kind back with the higher price. We store the price and the kind in one number: price × n + kind. For n kinds, the time is O((n + k) log n), and the memory is O(n). The total can be larger than an int.`,tests:{sig:`long sweetsCost(int[] price, int[] rise, int k)`,tests:[[[[4,5,9],[3,1,0],6],`37`],[[[2],[5],3],`21`],[[[5,1,8,3],[1,5,2,3],5],`21`],[[[4,2],[1,4],4],`17`],[[[3,4,8,6,1],[5,5,4,4,4],4],`13`],[[[7,6,4,7],[5,0,3,4],3],`16`],[[[4,6,5,6,4],[5,5,2,4,1],3],`13`],[[[1,1,3],[3,3,2],2],`2`],[[[4,7],[5,5],6],`63`],[[[8,5,9,8,7],[2,3,5,5,2],2],`12`],[[[2,9,5,7],[0,5,0,1],9],`18`]],seed:1076,speed:`5890916`},answers:{java:`import java.util.*;

class Solution {
    static long sweetsCost(int[] price, int[] rise, int k) {
        int n = price.length;
        PriorityQueue<Long> heap = new PriorityQueue<>();
        for (int i = 0; i < n; i++) heap.offer((long) price[i] * n + i);
        long total = 0;
        for (int bought = 0; bought < k; bought++) {
            long top = heap.poll();
            int kind = (int) (top % n);
            long now = top / n;
            total += now;
            heap.offer((now + rise[kind]) * n + kind);
        }
        return total;
    }
}
`,pseudo:`function sweetsCost(price, rise, k)
    n = length(price)
    heap = new min-heap
    for i from 0 to n - 1
        heap.add(price[i] * n + i)
    total = 0
    repeat k times
        top = heap.pop()
        kind = top % n
        now = floor(top / n)
        total = total + now
        heap.add((now + rise[kind]) * n + kind)
    return total`,python:`from prelude import *


def sweets_cost(price, rise, k):
    n = len(price)
    heap = []
    for i in range(n):
        heappush(heap, price[i] * n + i)
    total = 0
    for _ in range(k):
        top = heappop(heap)
        kind = top % n
        now = top // n
        total += now
        heappush(heap, (now + rise[kind]) * n + kind)
    return total
`,cpp:`long long sweetsCost(vector<int>& price, vector<int>& rise, int k) {
    int n = (int) price.size();
    priority_queue<long long, vector<long long>, greater<long long>> heap;
    for (int i = 0; i < n; i++) heap.push((long long) price[i] * n + i);
    long long total = 0;
    for (int bought = 0; bought < k; bought++) {
        long long top = heap.top();
        heap.pop();
        int kind = (int) (top % n);
        long long now = top / n;
        total += now;
        heap.push((now + rise[kind]) * n + kind);
    }
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SweetsCost(int[] price, int[] rise, int k) {
        int n = price.Length;
        Heap heap = new Heap();
        for (int i = 0; i < n; i++) heap.Add((long) price[i] * n + i);
        long total = 0;
        for (int bought = 0; bought < k; bought++) {
            long top = heap.Pop()[0];
            int kind = (int) (top % n);
            long now = top / n;
            total += now;
            heap.Add((now + rise[kind]) * n + kind);
        }
        return total;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

long long sweetsCost(int* price, int priceSize, int* rise, int riseSize, int k) {
    int n = priceSize;
    Heap heap = {0};
    for (int i = 0; i < n; i++) heap_add(&heap, (long long) price[i] * n + i, 0, 0);
    long long total = 0;
    for (int bought = 0; bought < k; bought++) {
        long long top = heap_pop(&heap).key;
        int kind = (int) (top % n);
        long long now = top / n;
        total += now;
        heap_add(&heap, (now + rise[kind]) * n + kind, 0, 0);
    }
    return total;
}
`}},n2077:JSON.parse('{"question":"A snack machine has `n` slots with the numbers 0 to n - 1. All are empty at first. Each entry of `log` is `[action, x]`:\\n- `[1, x]`: one snack is put into the slot x.\\n- `[2, x]`: somebody buys a snack from the slot x. If it is empty, nothing happens.\\n- `[3, 0]`: the owner asks: which slot has the most snacks? If several slots have the same number, the smallest slot number is the answer. If all slots are empty, the answer is -1.\\nReturn all answers for the action 3, in order.","limits":"- 1 to 50,000 slots\\n- 1 to 100,000 entries","note":"First, the slots 1 and 2 have one snack each, so the answer is 1. Then the slot 2 has two snacks. After two sales, the slot 2 is empty, and the slot 1 is the fullest one.","hints":["Going through all slots for each question is too slow. Which structure knows the largest value?","A heap does. But when a number changes, the old entry stays somewhere in the middle of the heap. Is this a problem?","Not if you check the top. After each change, put in a new entry. When you need the top, first throw away the entries that are not true any more."],"solution":"A heap gives the largest number quickly, but it can’t find and change an entry in the middle. The trick is to be lazy. Keep the true numbers in a list `count`. After each change, put a new entry with the new number into the heap, and leave the old entry where it is. When the owner asks, look at the top. If its number is not the true number of this slot, the entry is old, so throw it away and look again. The first true entry is the answer. For the order, a larger number must come first, and for equal numbers, the smaller slot. So we store (100,000 - number) × n + slot, and the heap gives the smallest value first. Each change adds one entry, and each entry is thrown away at most once. So the time is O(q log q) for q entries, and the memory is O(n + q).","tests":{"sig":"int[] fullest(int n, int[][] log)","tests":[[[4,[[1,2],[1,1],[3,0],[1,2],[3,0],[2,2],[2,2],[3,0]]],"[1,2,1]"],[[1,[[3,0]]],"[-1]"],[[1,[[2,0],[1,0],[3,0],[3,0],[3,0]]],"[0,0,0]"],[[1,[[1,0],[1,0],[2,0],[2,0],[2,0],[2,0],[3,0]]],"[-1]"],[[3,[[2,0],[3,0],[2,0],[2,2],[1,1],[1,1],[1,1],[1,0],[3,0]]],"[-1,1]"],[[2,[[1,0],[3,0],[1,1],[3,0],[1,1],[2,1],[1,1],[2,1],[3,0],[3,0]]],"[0,0,0,0]"],[[4,[[1,1],[1,3],[3,0],[2,1],[1,0],[3,0],[1,0],[1,0],[1,3],[2,2],[1,0],[3,0]]],"[1,0,0]"],[[2,[[1,1],[1,0],[2,0],[1,1],[1,0],[1,0],[3,0],[1,1],[2,1],[1,0],[2,0],[1,1],[2,0],[3,0]]],"[0,1]"],[[2,[[1,0],[1,0],[3,0],[2,1],[2,0],[1,0],[1,1],[2,0],[1,0],[3,0],[3,0],[1,0],[3,0],[1,0],[2,1],[3,0]]],"[0,0,0,0,0]"],[[2,[[3,0],[3,0],[2,0],[2,0],[2,1],[2,0],[1,0],[2,0],[1,1],[1,0],[1,0],[2,0],[1,0],[2,0],[1,0],[1,1],[2,1],[3,0]]],"[-1,-1,0]"],[[4,[[2,1],[1,1],[2,2],[1,1],[1,1],[2,1],[1,3],[2,3],[3,0],[2,0],[3,0],[1,2],[1,1],[1,2],[1,0],[1,0],[2,2],[2,0],[1,1],[3,0]]],"[1,1,1]"]],"seed":1077,"speed":"#52309:c9ce677d"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] fullest(int n, int[][] log) {\\n        int[] count = new int[n], result = new int[log.length];\\n        int answers = 0, most = 100000;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        for (int[] entry : log) {\\n            int x = entry[1];\\n            if (entry[0] == 3) {\\n                result[answers] = -1;\\n                while (!heap.isEmpty()) {\\n                    long top = heap.peek();\\n                    int slot = (int) (top % n), number = most - (int) (top / n);\\n                    if (number > 0 && count[slot] == number) {\\n                        result[answers] = slot;\\n                        break;\\n                    }\\n                    top = heap.poll();\\n                }\\n                answers++;\\n                continue;\\n            }\\n            if (entry[0] == 1) count[x]++;\\n            if (entry[0] == 2 && count[x] > 0) count[x]--;\\n            long key = most - count[x];\\n            heap.offer(key * n + x);\\n        }\\n        return Arrays.copyOf(result, answers);\\n    }\\n}\\n","pseudo":"function fullest(n, log)\\n    count = new array of n times 0\\n    result = new array of length(log) times 0\\n    answers = 0\\n    most = 100000\\n    heap = new min-heap\\n    for each entry in log\\n        x = entry[1]\\n        if entry[0] == 3\\n            result[answers] = -1\\n            while heap is not empty\\n                top = heap.top()\\n                slot = top % n\\n                number = most - floor(top / n)\\n                if number > 0 and count[slot] == number\\n                    result[answers] = slot\\n                    break\\n                top = heap.pop()\\n            answers = answers + 1\\n            continue\\n        if entry[0] == 1\\n            count[x] = count[x] + 1\\n        if entry[0] == 2 and count[x] > 0\\n            count[x] = count[x] - 1\\n        key = most - count[x]\\n        heap.add(key * n + x)\\n    return the first answers of result","python":"from prelude import *\\n\\n\\ndef fullest(n, log):\\n    count = [0] * n\\n    result = [0] * len(log)\\n    answers = 0\\n    most = 100000\\n    heap = []\\n    for entry in log:\\n        x = entry[1]\\n        if entry[0] == 3:\\n            result[answers] = -1\\n            while heap:\\n                top = heap[0]\\n                slot = top % n\\n                number = most - (top // n)\\n                if number > 0 and count[slot] == number:\\n                    result[answers] = slot\\n                    break\\n                top = heappop(heap)\\n            answers += 1\\n            continue\\n        if entry[0] == 1:\\n            count[x] += 1\\n        if entry[0] == 2 and count[x] > 0:\\n            count[x] -= 1\\n        key = most - count[x]\\n        heappush(heap, key * n + x)\\n    return result[:answers]\\n","cpp":"vector<int> fullest(int n, vector<vector<int>>& log) {\\n    vector<int> count(n), result((int) log.size());\\n    int answers = 0, most = 100000;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    for (auto& entry : log) {\\n        int x = entry[1];\\n        if (entry[0] == 3) {\\n            result[answers] = -1;\\n            while (!heap.empty()) {\\n                long long top = heap.top();\\n                int slot = (int) (top % n), number = most - (int) (top / n);\\n                if (number > 0 && count[slot] == number) {\\n                    result[answers] = slot;\\n                    break;\\n                }\\n                top = heap.top();\\n                heap.pop();\\n            }\\n            answers++;\\n            continue;\\n        }\\n        if (entry[0] == 1) count[x]++;\\n        if (entry[0] == 2 && count[x] > 0) count[x]--;\\n        long long key = most - count[x];\\n        heap.push(key * n + x);\\n    }\\n    return vector<int>(result.begin(), result.begin() + answers);\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] Fullest(int n, int[][] log) {\\n        int[] count = new int[n], result = new int[log.Length];\\n        int answers = 0, most = 100000;\\n        Heap heap = new Heap();\\n        foreach (int[] entry in log) {\\n            int x = entry[1];\\n            if (entry[0] == 3) {\\n                result[answers] = -1;\\n                while (heap.Count > 0) {\\n                    long top = heap.Top()[0];\\n                    int slot = (int) (top % n), number = most - (int) (top / n);\\n                    if (number > 0 && count[slot] == number) {\\n                        result[answers] = slot;\\n                        break;\\n                    }\\n                    top = heap.Pop()[0];\\n                }\\n                answers++;\\n                continue;\\n            }\\n            if (entry[0] == 1) count[x]++;\\n            if (entry[0] == 2 && count[x] > 0) count[x]--;\\n            long key = most - count[x];\\n            heap.Add(key * n + x);\\n        }\\n        return result.Take(answers).ToArray();\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint* fullest(int n, int** log, int logSize, int* logColSize, int* returnSize) {\\n    int* count = calloc(n, sizeof(int));\\n    int* result = calloc(logSize, sizeof(int));\\n    int answers = 0, most = 100000;\\n    Heap heap = {0};\\n    for (int i = 0; i < logSize; i++) {\\n        int* entry = log[i];\\n        int x = entry[1];\\n        if (entry[0] == 3) {\\n            result[answers] = -1;\\n            while (heap.size > 0) {\\n                long long top = heap.data[0].key;\\n                int slot = (int) (top % n), number = most - (int) (top / n);\\n                if (number > 0 && count[slot] == number) {\\n                    result[answers] = slot;\\n                    break;\\n                }\\n                top = heap_pop(&heap).key;\\n            }\\n            answers++;\\n            continue;\\n        }\\n        if (entry[0] == 1) count[x]++;\\n        if (entry[0] == 2 && count[x] > 0) count[x]--;\\n        long long key = most - count[x];\\n        heap_add(&heap, key * n + x, 0, 0);\\n    }\\n    *returnSize = answers;\\n    return result;\\n}\\n"}}'),n2078:JSON.parse('{"question":"You drive along a road from the kilometre 0 to the end. The radio station `[from, to, power]` can be heard from the kilometre `from` until just before the kilometre `to`. All powers are different.\\nAt each place, your radio plays the strongest station that can be heard there, or nothing. Return how often a station **begins** to play. If a station is interrupted by a stronger one and comes back later, it begins again.","limits":"- 1 to 50,000 stations\\n- 0 <= from < to <= 1,000,000,000\\n- 1 <= power <= 1,000,000,000","note":"The radio plays the station with the power 3, then 8 at the kilometre 4, then 5 at 6, then 3 again at 7. Then there is silence, and at 12 the last station begins.","hints":["Where can the station change? Only at certain kilometres.","Only where a station begins or ends. At each such place, you need the strongest station that can be heard. What helps you?","A heap with the strongest station on top. A station that has ended may stay in the heap, until it comes to the top. Then throw it away."],"solution":"The radio can change only where some station begins or ends. So collect all these places and go through them in order. At each place, first add all stations that begin here or before to a heap, with the strongest one on top. Then look at the top. If this station has already ended, throw it away and look again. Stations that have ended but lie deeper in the heap don’t disturb us, so we don’t search for them. The top is now the station that plays. If it is a different one than before, count one more beginning. If the heap is empty, nothing plays, and we remember this too. It is important to handle everything that happens at the same kilometre together, and to look at the top only once after it. There are at most 2n places, and each station enters and leaves the heap once. So the time is O(n log n), and the memory is O(n).","tests":{"sig":"int beginnings(int[][] stations)","tests":[[[[[0,10,3],[4,6,8],[5,7,5],[12,15,1]]],"5"],[[[[2,5,9],[3,4,1]]],"1"],[[[[12,13,8],[1,7,9],[11,14,18],[6,13,17],[9,11,4],[6,10,20],[2,4,19]]],"6"],[[[[2,5,8],[3,8,4],[13,14,16],[7,13,5]]],"4"],[[[[10,14,12],[1,2,11],[13,14,15],[8,11,13]]],"4"],[[[[9,14,18],[9,10,16]]],"1"],[[[[5,12,3],[1,5,12],[7,13,18]]],"3"],[[[[3,9,18],[2,4,13],[5,8,4],[4,5,10],[1,4,14],[11,12,2]]],"3"],[[[[11,14,16],[11,14,18],[6,13,14],[9,12,13],[6,10,8],[0,6,6],[5,6,4]]],"3"],[[[[10,14,5],[5,12,15],[4,11,6],[3,10,13],[2,3,20],[5,10,4]]],"4"],[[[[7,12,9],[8,14,15],[9,13,16]]],"4"]],"seed":1078,"speed":"19478"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int beginnings(int[][] stations) {\\n        int n = stations.length;\\n        Arrays.sort(stations, (a, b) -> Integer.compare(a[0], b[0]));\\n        int[] places = new int[2 * n];\\n        for (int i = 0; i < n; i++) {\\n            places[2 * i] = stations[i][0];\\n            places[2 * i + 1] = stations[i][1];\\n        }\\n        Arrays.sort(places);\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        int next = 0, playing = -1, count = 0;\\n        for (int p = 0; p < 2 * n; p++) {\\n            if (p < 2 * n - 1 && places[p + 1] == places[p]) continue;\\n            while (next < n && stations[next][0] <= places[p]) {\\n                long weak = 1000000000 - stations[next][2];\\n                heap.offer(weak * n + next);\\n                next++;\\n            }\\n            int now = -1;\\n            while (!heap.isEmpty()) {\\n                long top = heap.peek();\\n                now = (int) (top % n);\\n                if (stations[now][1] > places[p]) break;\\n                now = -1;\\n                top = heap.poll();\\n            }\\n            if (now >= 0 && now != playing) count++;\\n            playing = now;\\n        }\\n        return count;\\n    }\\n}\\n","pseudo":"function beginnings(stations)\\n    n = length(stations)\\n    sort stations by item[0]\\n    places = new array of 2 * n times 0\\n    for i from 0 to n - 1\\n        places[2 * i] = stations[i][0]\\n        places[2 * i + 1] = stations[i][1]\\n    sort places\\n    heap = new min-heap\\n    next = 0\\n    playing = -1\\n    count = 0\\n    for p from 0 to 2 * n - 1\\n        if p < 2 * n - 1 and places[p + 1] == places[p]\\n            continue\\n        while next < n and stations[next][0] <= places[p]\\n            weak = 1000000000 - stations[next][2]\\n            heap.add(weak * n + next)\\n            next = next + 1\\n        now = -1\\n        while heap is not empty\\n            top = heap.top()\\n            now = top % n\\n            if stations[now][1] > places[p]\\n                break\\n            now = -1\\n            top = heap.pop()\\n        if now >= 0 and now != playing\\n            count = count + 1\\n        playing = now\\n    return count","python":"from prelude import *\\n\\n\\ndef beginnings(stations):\\n    n = len(stations)\\n    stations.sort(key=lambda item: item[0])\\n    places = [0] * (2 * n)\\n    for i in range(n):\\n        places[2 * i] = stations[i][0]\\n        places[2 * i + 1] = stations[i][1]\\n    places.sort()\\n    heap = []\\n    next_ = 0\\n    playing = -1\\n    count = 0\\n    for p in range(2 * n):\\n        if p < 2 * n - 1 and places[p + 1] == places[p]:\\n            continue\\n        while next_ < n and stations[next_][0] <= places[p]:\\n            weak = 1000000000 - stations[next_][2]\\n            heappush(heap, weak * n + next_)\\n            next_ += 1\\n        now = -1\\n        while heap:\\n            top = heap[0]\\n            now = top % n\\n            if stations[now][1] > places[p]:\\n                break\\n            now = -1\\n            top = heappop(heap)\\n        if now >= 0 and now != playing:\\n            count += 1\\n        playing = now\\n    return count\\n","cpp":"int beginnings(vector<vector<int>>& stations) {\\n    int n = (int) stations.size();\\n    sort(stations.begin(), stations.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });\\n    vector<int> places(2 * n);\\n    for (int i = 0; i < n; i++) {\\n        places[2 * i] = stations[i][0];\\n        places[2 * i + 1] = stations[i][1];\\n    }\\n    sort(places.begin(), places.end());\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    int next = 0, playing = -1, count = 0;\\n    for (int p = 0; p < 2 * n; p++) {\\n        if (p < 2 * n - 1 && places[p + 1] == places[p]) continue;\\n        while (next < n && stations[next][0] <= places[p]) {\\n            long long weak = 1000000000 - stations[next][2];\\n            heap.push(weak * n + next);\\n            next++;\\n        }\\n        int now = -1;\\n        while (!heap.empty()) {\\n            long long top = heap.top();\\n            now = (int) (top % n);\\n            if (stations[now][1] > places[p]) break;\\n            now = -1;\\n            top = heap.top();\\n            heap.pop();\\n        }\\n        if (now >= 0 && now != playing) count++;\\n        playing = now;\\n    }\\n    return count;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int Beginnings(int[][] stations) {\\n        int n = stations.Length;\\n        Array.Sort(stations, (a, b) => a[0].CompareTo(b[0]));\\n        int[] places = new int[2 * n];\\n        for (int i = 0; i < n; i++) {\\n            places[2 * i] = stations[i][0];\\n            places[2 * i + 1] = stations[i][1];\\n        }\\n        Array.Sort(places);\\n        Heap heap = new Heap();\\n        int next = 0, playing = -1, count = 0;\\n        for (int p = 0; p < 2 * n; p++) {\\n            if (p < 2 * n - 1 && places[p + 1] == places[p]) continue;\\n            while (next < n && stations[next][0] <= places[p]) {\\n                long weak = 1000000000 - stations[next][2];\\n                heap.Add(weak * n + next);\\n                next++;\\n            }\\n            int now = -1;\\n            while (heap.Count > 0) {\\n                long top = heap.Top()[0];\\n                now = (int) (top % n);\\n                if (stations[now][1] > places[p]) break;\\n                now = -1;\\n                top = heap.Pop()[0];\\n            }\\n            if (now >= 0 && now != playing) count++;\\n            playing = now;\\n        }\\n        return count;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static int by_value(const void* a, const void* b) {\\n    int x = *(const int*) a, y = *(const int*) b;\\n    return (x > y) - (x < y);\\n}\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nstatic int by_first(const void* a, const void* b) {\\n    int* x = *(int* const*) a;\\n    int* y = *(int* const*) b;\\n    return (x[0] > y[0]) - (x[0] < y[0]);\\n}\\n\\nint beginnings(int** stations, int stationsSize, int* stationsColSize) {\\n    int n = stationsSize;\\n    qsort(stations, stationsSize, sizeof(int*), by_first);\\n    int* places = calloc(2 * n, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        places[2 * i] = stations[i][0];\\n        places[2 * i + 1] = stations[i][1];\\n    }\\n    qsort(places, 2 * n, sizeof(int), by_value);\\n    Heap heap = {0};\\n    int next = 0, playing = -1, count = 0;\\n    for (int p = 0; p < 2 * n; p++) {\\n        if (p < 2 * n - 1 && places[p + 1] == places[p]) continue;\\n        while (next < n && stations[next][0] <= places[p]) {\\n            long long weak = 1000000000 - stations[next][2];\\n            heap_add(&heap, weak * n + next, 0, 0);\\n            next++;\\n        }\\n        int now = -1;\\n        while (heap.size > 0) {\\n            long long top = heap.data[0].key;\\n            now = (int) (top % n);\\n            if (stations[now][1] > places[p]) break;\\n            now = -1;\\n            top = heap_pop(&heap).key;\\n        }\\n        if (now >= 0 && now != playing) count++;\\n        playing = now;\\n    }\\n    return count;\\n}\\n"}}'),n2079:{question:"A builder doesn’t like house numbers in which the same digit stands two times directly one after the other. So 121 is fine, but 112 and 300 are not.\nThe street has the house numbers from 1 to `last`. This number can be extremely long, so it is a string. Return how many of the numbers are fine, modulo 1,000,000,007.",limits:`- 1 to 100,000 digits, and the first one is not 0`,note:`From 1 to 25, only 11 and 22 are not fine, so 23 numbers are left.`,hints:[`First count all fine numbers with exactly 3 digits. How many choices are there for each digit?`,`Each digit has 9 choices: the first one can’t be 0, and each next one can’t be the digit before it. So there are 9 × 9 × 9.`,"For numbers as long as `last`, go through its digits. At each place, count the numbers that become smaller exactly here. All digits behind this place are free, with 9 choices each."],solution:"Fine numbers are easy to count if there is no upper end. The first digit has 9 choices, because 0 is not allowed. Each next digit has 9 choices, because it can’t be the same as the digit before. So there are 9^k fine numbers with k digits. All numbers that are shorter than `last` are allowed, so add 9^1, 9^2 and so on. For the numbers of the same length, compare them with `last` from left to right. A smaller number is equal to `last` up to some place, and there it has a smaller digit. So at each place, count the smaller digits that are not the same as the digit before (and not 0 at the first place). Behind it, each place has 9 choices. Go on to the next place only if `last` itself is still fine until here. If its digit is the same as the one before, stop. If we reach the end, `last` itself is fine, so add 1. Calculate the powers of 9 first. The time is O(n) with n digits, and the memory is O(n).",tests:{sig:`int fineNumbers(String last)`,tests:[[[`25`],`23`],[[`100`],`90`],[[`65`],`60`],[[`565`],`465`],[[`53`],`49`],[[`9041`],`6680`],[[`5`],`5`],[[`28`],`26`],[[`9`],`9`],[[`32`],`30`],[[`2`],`2`]],seed:1079,speed:`262347216`},answers:{java:`import java.util.*;

class Solution {
    static int fineNumbers(String last) {
        int n = last.length();
        long mod = 1000000007, count = 0;
        long[] power = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 9 % mod;
        for (int i = 1; i < n; i++) count += power[i];
        int before = -1;
        for (int i = 0; i < n; i++) {
            int digit = last.charAt(i) - '0', choices = digit;
            if (i == 0) choices--;
            if (before >= 0 && before < digit) choices--;
            count = (count + choices * power[n - 1 - i]) % mod;
            if (digit == before) return (int) count;
            before = digit;
        }
        return (int) ((count + 1) % mod);
    }
}
`,pseudo:`function fineNumbers(last)
    n = length(last)
    mod = 1000000007
    count = 0
    power = new array of n + 1 times 0
    power[0] = 1
    for i from 1 to n
        power[i] = power[i - 1] * 9 % mod
    for i from 1 to n - 1
        count = count + power[i]
    before = -1
    for i from 0 to n - 1
        digit = last[i] - '0'
        choices = digit
        if i == 0
            choices = choices - 1
        if before >= 0 and before < digit
            choices = choices - 1
        count = (count + choices * power[n - 1 - i]) % mod
        if digit == before
            return count
        before = digit
    return (count + 1) % mod`,python:`from prelude import *


def fine_numbers(last):
    n = len(last)
    mod = 1000000007
    count = 0
    power = [0] * (n + 1)
    power[0] = 1
    for i in range(1, n + 1):
        power[i] = power[i - 1] * 9 % mod
    for i in range(1, n):
        count += power[i]
    before = -1
    for i in range(n):
        digit = ord(last[i]) - ord("0")
        choices = digit
        if i == 0:
            choices -= 1
        if before >= 0 and before < digit:
            choices -= 1
        count = (count + choices * power[n - 1 - i]) % mod
        if digit == before:
            return count
        before = digit
    return (count + 1) % mod
`,cpp:`int fineNumbers(string last) {
    int n = (int) last.size();
    long long mod = 1000000007, count = 0;
    vector<long long> power(n + 1);
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 9 % mod;
    for (int i = 1; i < n; i++) count += power[i];
    int before = -1;
    for (int i = 0; i < n; i++) {
        int digit = last[i] - '0', choices = digit;
        if (i == 0) choices--;
        if (before >= 0 && before < digit) choices--;
        count = (count + choices * power[n - 1 - i]) % mod;
        if (digit == before) return (int) count;
        before = digit;
    }
    return (int) ((count + 1) % mod);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FineNumbers(string last) {
        int n = last.Length;
        long mod = 1000000007, count = 0;
        long[] power = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 9 % mod;
        for (int i = 1; i < n; i++) count += power[i];
        int before = -1;
        for (int i = 0; i < n; i++) {
            int digit = last[i] - '0', choices = digit;
            if (i == 0) choices--;
            if (before >= 0 && before < digit) choices--;
            count = (count + choices * power[n - 1 - i]) % mod;
            if (digit == before) return (int) count;
            before = digit;
        }
        return (int) ((count + 1) % mod);
    }
}
`,c:`int fineNumbers(char* last) {
    int n = (int) strlen(last);
    long long mod = 1000000007, count = 0;
    long long* power = calloc(n + 1, sizeof(long long));
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 9 % mod;
    for (int i = 1; i < n; i++) count += power[i];
    int before = -1;
    for (int i = 0; i < n; i++) {
        int digit = last[i] - '0', choices = digit;
        if (i == 0) choices--;
        if (before >= 0 && before < digit) choices--;
        count = (count + choices * power[n - 1 - i]) % mod;
        if (digit == before) return (int) count;
        before = digit;
    }
    return (int) ((count + 1) % mod);
}
`}},n2080:{question:"A village has `n` huts with the numbers 0 to n - 1. The huts in `power` have their own power station. A cable `[a, b, cost]` can be laid between the huts a and b. A hut has light if it has a power station, or if cables connect it with a hut that has one.\nThe electrician makes an offer: of all cables that you order, the dearest one is free. Return the smallest amount of money for light in all huts, or -1 if it is impossible.",limits:`- 1 to 50,000 huts, at least one power station, 0 to 100,000 cables
- 1 <= cost <= 10,000`,note:`Order the cables for 2, 3, 5 and 7. The cable for 7 is free, so you pay 10.`,hints:[`Forget the offer for a moment. With only one power station, which famous problem is this?`,`The cheapest way to connect everything. With several power stations, act as if they were connected already, for free.`,`And the offer? Take the cables from cheap to dear, and use a cable only if it connects two separate groups. The dearest cable is then the last one that you use.`],solution:`Without the offer and with one power station, we would look for the cheapest set of cables that connects all huts. The method of Kruskal does this: sort the cables by cost, and take each one that connects two groups which are still separate. Union-find tells us quickly if two huts are in the same group. Several power stations are easy: a hut needs only one of them. So join all power stations into one group at the beginning, for free. Now the offer. We pay for all cables except the dearest one. Without this last cable, exactly two groups are left. Kruskal finds the cheapest way to get down to two groups too, because it stops only one step earlier. So no other plan can be cheaper, and the answer is the sum without the last cable. If only one group exists from the beginning, the answer is 0. If more than one group is left at the end, return -1. The time is O(m log m) for m cables, and the memory is O(n + m).`,tests:{sig:`int lightForAll(int n, int[] power, int[][] cables)`,tests:[[[6,[0,4],[[0,1,5],[1,2,3],[2,3,9],[3,4,7],[4,5,2],[1,5,6]]],`10`],[[2,[1],[]],`-1`],[[4,[1],[[1,0,2],[2,1,7],[3,0,6],[3,1,8],[1,2,1]]],`3`],[[3,[1,0],[[1,0,7],[2,0,8],[1,0,3],[2,2,3],[2,2,9]]],`0`],[[3,[2],[[1,0,2],[2,0,4],[2,0,5],[1,2,1],[0,0,4]]],`1`],[[2,[0,1],[[1,0,6],[1,0,3],[0,0,2]]],`0`],[[2,[1,0],[[1,0,3],[0,1,1],[0,1,9],[1,1,7]]],`0`],[[4,[0],[[1,0,7],[2,1,4],[3,0,5],[3,3,6]]],`9`],[[2,[0,1],[]],`0`],[[4,[3],[[1,0,9],[2,0,8],[3,0,1],[0,2,3],[3,2,7]]],`4`],[[4,[3],[[1,0,5],[2,1,5],[3,1,7],[1,0,8],[1,1,6],[0,0,5]]],`10`]],seed:1080,speed:`140485944`},answers:{java:`import java.util.*;

class Solution {
    static int lightForAll(int n, int[] power, int[][] cables) {
        int[] boss = new int[n];
        for (int i = 0; i < n; i++) boss[i] = i;
        int groups = n, sum = 0, last = 0;
        for (int p : power) {
            int a = find(boss, power[0]), b = find(boss, p);
            if (a != b) {
                boss[b] = a;
                groups--;
            }
        }
        Arrays.sort(cables, (a, b) -> Integer.compare(a[2], b[2]));
        for (int[] c : cables) {
            int a = find(boss, c[0]), b = find(boss, c[1]);
            if (a == b) continue;
            boss[b] = a;
            groups--;
            sum += c[2];
            last = c[2];
        }
        if (groups > 1) return -1;
        return sum - last;
    }

    static int find(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }
}
`,pseudo:`function lightForAll(n, power, cables)
    boss = new array of n times 0
    for i from 0 to n - 1
        boss[i] = i
    groups = n
    sum = 0
    last = 0
    for each p in power
        a = find(boss, power[0])
        b = find(boss, p)
        if a != b
            boss[b] = a
            groups = groups - 1
    sort cables by item[2]
    for each c in cables
        a = find(boss, c[0])
        b = find(boss, c[1])
        if a == b
            continue
        boss[b] = a
        groups = groups - 1
        sum = sum + c[2]
        last = c[2]
    if groups > 1
        return -1
    return sum - last

function find(boss, x)
    while boss[x] != x
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x`,python:`from prelude import *


def light_for_all(n, power, cables):
    boss = [0] * n
    for i in range(n):
        boss[i] = i
    groups = n
    total = 0
    last = 0
    for p in power:
        a = find(boss, power[0])
        b = find(boss, p)
        if a != b:
            boss[b] = a
            groups -= 1
    cables.sort(key=lambda item: item[2])
    for c in cables:
        a = find(boss, c[0])
        b = find(boss, c[1])
        if a == b:
            continue
        boss[b] = a
        groups -= 1
        total += c[2]
        last = c[2]
    if groups > 1:
        return -1
    return total - last


def find(boss, x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x
`,cpp:`int find(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

int lightForAll(int n, vector<int>& power, vector<vector<int>>& cables) {
    vector<int> boss(n);
    for (int i = 0; i < n; i++) boss[i] = i;
    int groups = n, sum = 0, last = 0;
    for (int p : power) {
        int a = find(boss, power[0]), b = find(boss, p);
        if (a != b) {
            boss[b] = a;
            groups--;
        }
    }
    sort(cables.begin(), cables.end(), [](const vector<int>& a, const vector<int>& b) { return a[2] < b[2]; });
    for (auto& c : cables) {
        int a = find(boss, c[0]), b = find(boss, c[1]);
        if (a == b) continue;
        boss[b] = a;
        groups--;
        sum += c[2];
        last = c[2];
    }
    if (groups > 1) return -1;
    return sum - last;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LightForAll(int n, int[] power, int[][] cables) {
        int[] boss = new int[n];
        for (int i = 0; i < n; i++) boss[i] = i;
        int groups = n, sum = 0, last = 0;
        foreach (int p in power) {
            int a = Find(boss, power[0]), b = Find(boss, p);
            if (a != b) {
                boss[b] = a;
                groups--;
            }
        }
        Array.Sort(cables, (a, b) => a[2].CompareTo(b[2]));
        foreach (int[] c in cables) {
            int a = Find(boss, c[0]), b = Find(boss, c[1]);
            if (a == b) continue;
            boss[b] = a;
            groups--;
            sum += c[2];
            last = c[2];
        }
        if (groups > 1) return -1;
        return sum - last;
    }

    static int Find(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }
}
`,c:`static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[2] > y[2]) - (x[2] < y[2]);
}

static int find(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

int lightForAll(int n, int* power, int powerSize, int** cables, int cablesSize, int* cablesColSize) {
    int* boss = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) boss[i] = i;
    int groups = n, sum = 0, last = 0;
    for (int j = 0; j < powerSize; j++) {
        int p = power[j];
        int a = find(boss, power[0]), b = find(boss, p);
        if (a != b) {
            boss[b] = a;
            groups--;
        }
    }
    qsort(cables, cablesSize, sizeof(int*), by_second);
    for (int j = 0; j < cablesSize; j++) {
        int* c = cables[j];
        int a = find(boss, c[0]), b = find(boss, c[1]);
        if (a == b) continue;
        boss[b] = a;
        groups--;
        sum += c[2];
        last = c[2];
    }
    if (groups > 1) return -1;
    return sum - last;
}
`}}};export{e as default};