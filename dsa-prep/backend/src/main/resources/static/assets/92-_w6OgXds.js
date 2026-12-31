var e={n1921:{question:"In a ski race, the skiers start one after the other. The list `times` has their times, in the order of their start. All times are different, and a smaller time is better.\nAs soon as a skier arrives, the screen shows his or her place among all skiers who have arrived so far. Return these places in a list.",limits:`- 1 to 100,000 skiers, 1 <= times[i] <= 100,000`,note:`The first skier is on place 1. The second one is faster, so place 1 again. The third one is the slowest of three. The last one has only the 40 in front.`,hints:[`The place is 1 plus the number of faster skiers so far.`,`So for each skier, you ask: how many times smaller than mine have I seen? And then a new time comes.`,`"Count all up to a value" and "add one" are exactly the two things that a Fenwick tree does fast.`],solution:`Think of a long list with one counter for each possible time. When a skier arrives, we first ask for the sum of all counters below his or her time. This is the number of faster skiers. Plus 1, it is the place. Then we add 1 at this time. With a simple list, the sum is slow. With prefix sums, the change is slow. A Fenwick tree does both in O(log V) steps, for times up to V. So the time is O(n log V), and the memory is O(V).`,tests:{sig:`int[] placeNow(int[] times)`,tests:[[[[50,40,60,45]],`[1,1,3,2]`],[[[9]],`[1]`],[[[14,1,4,8]],`[1,1,2,3]`],[[[2]],`[1]`],[[[4,14,6,8,18,7,20]],`[1,2,2,3,5,3,7]`],[[[11]],`[1]`],[[[7,5]],`[1,1]`],[[[15,2,11,4,1,17]],`[1,1,2,2,1,6]`],[[[6,19,11,3]],`[1,2,2,1]`],[[[17,1,8,5,16,12,3]],`[1,1,2,2,4,4,2]`],[[[6,10,3,4]],`[1,2,1,2]`]],seed:921,speed:`#268159:d18a5aa0`},answers:{java:`import java.util.*;

class Solution {
    static int[] placeNow(int[] times) {
        int size = 100000;
        int[] tree = new int[size + 1];
        int[] place = new int[times.length];
        for (int i = 0; i < times.length; i++) {
            int faster = 0;
            for (int at = times[i] - 1; at > 0; at -= at & -at) faster += tree[at];
            place[i] = faster + 1;
            for (int at = times[i]; at <= size; at += at & -at) tree[at]++;
        }
        return place;
    }
}
`,pseudo:`function placeNow(times)
    size = 100000
    tree = new array of size + 1 times 0
    place = new array of length(times) times 0
    for i from 0 to length(times) - 1
        faster = 0
        at = times[i] - 1
        while at > 0
            faster = faster + tree[at]
            at = at - (at AND -at)
        place[i] = faster + 1
        at = times[i]
        while at <= size
            tree[at] = tree[at] + 1
            at = at + (at AND -at)
    return place`,python:`from prelude import *


def place_now(times):
    size = 100000
    tree = [0] * (size + 1)
    place = [0] * len(times)
    for i in range(len(times)):
        faster = 0
        at = times[i] - 1
        while at > 0:
            faster += tree[at]
            at -= (at & -at)
        place[i] = faster + 1
        at = times[i]
        while at <= size:
            tree[at] += 1
            at += (at & -at)
    return place
`,cpp:`vector<int> placeNow(vector<int>& times) {
    int size = 100000;
    vector<int> tree(size + 1);
    vector<int> place((int) times.size());
    for (int i = 0; i < (int) times.size(); i++) {
        int faster = 0;
        for (int at = times[i] - 1; at > 0; at -= at & -at) faster += tree[at];
        place[i] = faster + 1;
        for (int at = times[i]; at <= size; at += at & -at) tree[at]++;
    }
    return place;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] PlaceNow(int[] times) {
        int size = 100000;
        int[] tree = new int[size + 1];
        int[] place = new int[times.Length];
        for (int i = 0; i < times.Length; i++) {
            int faster = 0;
            for (int at = times[i] - 1; at > 0; at -= at & -at) faster += tree[at];
            place[i] = faster + 1;
            for (int at = times[i]; at <= size; at += at & -at) tree[at]++;
        }
        return place;
    }
}
`,c:`int* placeNow(int* times, int timesSize, int* returnSize) {
    int size = 100000;
    int* tree = calloc(size + 1, sizeof(int));
    int* place = calloc(timesSize, sizeof(int));
    for (int i = 0; i < timesSize; i++) {
        int faster = 0;
        for (int at = times[i] - 1; at > 0; at -= at & -at) faster += tree[at];
        place[i] = faster + 1;
        for (int at = times[i]; at <= size; at += at & -at) tree[at]++;
    }
    *returnSize = timesSize;
    return place;
}
`}},n1922:{question:"Poles stand in a row, and `height[i]` is the height of pole i. For a tent you need three poles, from left to right. They don’t have to stand side by side. The one in the middle must be higher than both others.\nReturn the number of ways to choose three such poles.",limits:`- 1 to 50,000 poles, 1 <= height[i] <= 100,000`,note:`With the first 3 in the middle, there are 2 tents: 1, 3, 2 and 1, 3, 1. With the 2 in the middle, there is one: 1, 2, 1. With the second 3, there are 2 more.`,hints:[`Choose the pole in the middle first. What do you need to know then?`,`You need the number of lower poles on its left, and the number of lower poles on its right. Multiply them.`,`Go from left to right with a Fenwick tree for the left side. For the right side, do the same from the other end.`],solution:`Take each pole as the middle one. If there are L lower poles on its left and R lower poles on its right, we can combine each left one with each right one: L × R tents. To find L for every pole, go from left to right. A Fenwick tree with one counter for each height tells how many lower poles we have seen. For R, do the same from right to left with a new tree. Then add all products. The result can be very large, so use long numbers. For heights up to V, the time is O(n log V), and the memory is O(n + V).`,tests:{sig:`long countTents(int[] height)`,tests:[[[[1,3,2,3,1]],`5`],[[[1,2,3]],`0`],[[[2,1,5]],`0`],[[[3,2,5,4,3]],`6`],[[[4,2,2,1,4,5,3]],`8`],[[[1,2,5,3,3,1,4,2]],`24`],[[[2,1,4,2,2,2,1,5,4,2]],`33`],[[[1,5,2,1,4,4,1,1,2,2,3,5]],`42`],[[[1,3,5,4,4,3,1,5,1,3,3,3,4,4]],`84`],[[[5,4,1,3,2,1,5,1,3,2,2,1,5,1,3,2]],`122`],[[[5,4,4,2,1,5,2,2,1,5,5,2,4,1,1,1,5,3]],`170`]],seed:922,speed:`6923056126293`},answers:{java:`import java.util.*;

class Solution {
    static long countTents(int[] height) {
        int n = height.length, size = 100000;
        int[] tree = new int[size + 1];
        int[] left = new int[n];
        for (int i = 0; i < n; i++) {
            left[i] = lower(tree, height[i]);
            add(tree, height[i]);
        }
        int[] other = new int[size + 1];
        long tents = 0;
        for (int i = n - 1; i >= 0; i--) {
            long right = lower(other, height[i]);
            tents += right * left[i];
            add(other, height[i]);
        }
        return tents;
    }
    static int lower(int[] tree, int h) {
        int sum = 0;
        for (int at = h - 1; at > 0; at -= at & -at) sum += tree[at];
        return sum;
    }
    static void add(int[] tree, int h) {
        for (int at = h; at < tree.length; at += at & -at) tree[at]++;
    }
}
`,pseudo:`function countTents(height)
    n = length(height)
    size = 100000
    tree = new array of size + 1 times 0
    left = new array of n times 0
    for i from 0 to n - 1
        left[i] = lower(tree, height[i])
        add(tree, height[i])
    other = new array of size + 1 times 0
    tents = 0
    for i from n - 1 down to 0
        right = lower(other, height[i])
        tents = tents + right * left[i]
        add(other, height[i])
    return tents

function lower(tree, h)
    sum = 0
    at = h - 1
    while at > 0
        sum = sum + tree[at]
        at = at - (at AND -at)
    return sum

function add(tree, h)
    at = h
    while at < length(tree)
        tree[at] = tree[at] + 1
        at = at + (at AND -at)`,python:`from prelude import *


def count_tents(height):
    n = len(height)
    size = 100000
    tree = [0] * (size + 1)
    left = [0] * n
    for i in range(n):
        left[i] = lower(tree, height[i])
        add(tree, height[i])
    other = [0] * (size + 1)
    tents = 0
    for i in range(n - 1, -1, -1):
        right = lower(other, height[i])
        tents += right * left[i]
        add(other, height[i])
    return tents


def lower(tree, h):
    total = 0
    at = h - 1
    while at > 0:
        total += tree[at]
        at -= (at & -at)
    return total


def add(tree, h):
    at = h
    while at < len(tree):
        tree[at] += 1
        at += (at & -at)
`,cpp:`int lower(vector<int>& tree, int h) {
    int sum = 0;
    for (int at = h - 1; at > 0; at -= at & -at) sum += tree[at];
    return sum;
}

void add(vector<int>& tree, int h) {
    for (int at = h; at < (int) tree.size(); at += at & -at) tree[at]++;
}

long long countTents(vector<int>& height) {
    int n = (int) height.size(), size = 100000;
    vector<int> tree(size + 1);
    vector<int> left(n);
    for (int i = 0; i < n; i++) {
        left[i] = lower(tree, height[i]);
        add(tree, height[i]);
    }
    vector<int> other(size + 1);
    long long tents = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long right = lower(other, height[i]);
        tents += right * left[i];
        add(other, height[i]);
    }
    return tents;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CountTents(int[] height) {
        int n = height.Length, size = 100000;
        int[] tree = new int[size + 1];
        int[] left = new int[n];
        for (int i = 0; i < n; i++) {
            left[i] = Lower(tree, height[i]);
            Add(tree, height[i]);
        }
        int[] other = new int[size + 1];
        long tents = 0;
        for (int i = n - 1; i >= 0; i--) {
            long right = Lower(other, height[i]);
            tents += right * left[i];
            Add(other, height[i]);
        }
        return tents;
    }

    static int Lower(int[] tree, int h) {
        int sum = 0;
        for (int at = h - 1; at > 0; at -= at & -at) sum += tree[at];
        return sum;
    }

    static void Add(int[] tree, int h) {
        for (int at = h; at < tree.Length; at += at & -at) tree[at]++;
    }
}
`,c:`static int lower(int* tree, int h) {
    int sum = 0;
    for (int at = h - 1; at > 0; at -= at & -at) sum += tree[at];
    return sum;
}

static void add(int* tree, int treeSize, int h) {
    for (int at = h; at < treeSize; at += at & -at) tree[at]++;
}

long long countTents(int* height, int heightSize) {
    int n = heightSize, size = 100000;
    int* tree = calloc(size + 1, sizeof(int));
    int* left = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        left[i] = lower(tree, height[i]);
        add(tree, size + 1, height[i]);
    }
    int* other = calloc(size + 1, sizeof(int));
    long long tents = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long right = lower(other, height[i]);
        tents += right * left[i];
        add(other, size + 1, height[i]);
    }
    return tents;
}
`}},n1923:{question:`A street has \`n\` lamps with the numbers 0 to n - 1. All of them are off. You get a list of events:
- [1, a, b]: the switch of every lamp from a to b is pressed once. Each lamp there changes: on becomes off, and off becomes on.
- [2, i, 0]: is lamp i on? The answer is 1 for on, and 0 for off.
Return the answers to all questions, in order.`,limits:`- 1 to 100,000 lamps, 1 to 100,000 events
- 0 <= a <= b < n`,note:`Lamp 1 was pressed once, lamp 2 two times, and lamp 4 once.`,hints:[`Lamp i is on if it was pressed an odd number of times. So you only have to count presses.`,`Don’t touch all lamps from a to b. Write +1 at a, and -1 just after b. What is the sum from 0 to i then?`,`So a press changes two places, and a question is a sum from the beginning. Use a Fenwick tree for these.`],solution:`We need the number of presses for one lamp. Use a difference list: for a press from a to b, write +1 at a and -1 at b + 1. Then the sum of all entries from 0 to i is the number of presses of lamp i. Now a press changes only two places, and a question needs one sum from the beginning. If all questions came at the end, prefix sums would be enough. But questions and presses are mixed. So we keep the difference list in a Fenwick tree, and both take O(log n) steps. For q events, the time is O(q log n), and the memory is O(n). Note that the tree counts from 1, so lamp i is at place i + 1.`,tests:{sig:`int[] lampsNow(int n, int[][] events)`,tests:[[[5,[[1,0,3],[1,2,4],[2,1,0],[2,2,0],[2,4,0]]],`[1,0,1]`],[[1,[[2,0,0]]],`[0]`],[[3,[[2,0,0],[2,2,0],[1,0,1],[2,0,0],[2,0,0],[2,2,0]]],`[0,0,1,1,0]`],[[3,[[2,1,0],[1,0,1],[1,1,1],[1,1,2],[1,1,2],[1,2,2],[2,0,0],[2,2,0]]],`[0,1,1]`],[[2,[[1,0,1],[1,0,1],[1,0,1],[2,1,0],[2,1,0],[1,1,1],[1,0,0],[1,0,1],[2,0,0],[2,1,0]]],`[1,1,1,1]`],[[4,[[2,3,0],[2,3,0],[1,1,2],[1,2,2],[1,0,3],[1,1,1],[1,1,2],[1,1,2],[2,0,0],[2,0,0],[2,3,0]]],`[0,0,1,1,1]`],[[6,[[1,1,5],[1,2,4],[1,1,2],[1,0,0],[2,4,0],[2,2,0],[2,2,0],[1,3,4],[2,4,0],[1,2,3],[2,5,0],[2,0,0],[2,5,0]]],`[0,1,1,1,1,1,1]`],[[3,[[2,1,0],[1,0,2],[1,1,2],[2,0,0],[1,0,2],[2,2,0],[2,1,0],[1,2,2],[2,1,0],[1,0,2],[1,0,2],[2,2,0],[1,0,1],[2,0,0],[2,2,0]]],`[0,1,1,1,1,0,1,0]`],[[2,[[2,1,0],[2,0,0],[2,0,0],[2,0,0],[1,0,1],[2,0,0],[1,0,1],[2,1,0],[2,1,0],[2,0,0],[2,1,0],[2,0,0],[1,1,1],[2,1,0],[2,0,0],[2,0,0],[2,1,0]]],`[0,0,0,0,1,0,0,0,0,0,1,0,0,1]`],[[5,[[1,1,3],[1,0,0],[1,0,1],[1,0,2],[1,2,4],[2,2,0],[2,0,0],[2,0,0],[2,0,0],[1,2,4],[2,2,0],[1,4,4],[1,2,3],[1,1,4],[1,3,4],[1,4,4],[2,1,0],[2,0,0],[2,4,0]]],`[1,1,1,1,0,0,1,0]`],[[5,[[2,2,0],[2,0,0],[2,0,0],[1,1,1],[1,3,4],[2,1,0],[2,3,0],[1,0,4],[2,2,0],[2,3,0],[1,0,2],[1,0,1],[1,0,4],[2,4,0],[1,2,4],[1,1,4],[1,1,3],[1,1,1],[2,2,0],[2,0,0],[2,4,0]]],`[0,0,0,1,1,1,0,1,0,0,1]`]],seed:923,speed:`#50197:219dcffd`},answers:{java:`import java.util.*;

class Solution {
    static int[] lampsNow(int n, int[][] events) {
        int[] tree = new int[n + 2];
        int questions = 0;
        for (int[] e : events) {
            if (e[0] == 2) questions++;
        }
        int[] answer = new int[questions];
        int next = 0;
        for (int[] e : events) {
            if (e[0] == 1) {
                for (int at = e[1] + 1; at <= n; at += at & -at) tree[at]++;
                for (int at = e[2] + 2; at <= n; at += at & -at) tree[at]--;
            } else {
                int presses = 0;
                for (int at = e[1] + 1; at > 0; at -= at & -at) presses += tree[at];
                answer[next] = presses % 2;
                next++;
            }
        }
        return answer;
    }
}
`,pseudo:`function lampsNow(n, events)
    tree = new array of n + 2 times 0
    questions = 0
    for each e in events
        if e[0] == 2
            questions = questions + 1
    answer = new array of questions times 0
    next = 0
    for each e in events
        if e[0] == 1
            at = e[1] + 1
            while at <= n
                tree[at] = tree[at] + 1
                at = at + (at AND -at)
            at = e[2] + 2
            while at <= n
                tree[at] = tree[at] - 1
                at = at + (at AND -at)
        else
            presses = 0
            at = e[1] + 1
            while at > 0
                presses = presses + tree[at]
                at = at - (at AND -at)
            answer[next] = presses % 2
            next = next + 1
    return answer`,python:`from prelude import *


def lamps_now(n, events):
    tree = [0] * (n + 2)
    questions = 0
    for e in events:
        if e[0] == 2:
            questions += 1
    answer = [0] * questions
    next_ = 0
    for e in events:
        if e[0] == 1:
            at = e[1] + 1
            while at <= n:
                tree[at] += 1
                at += (at & -at)
            at = e[2] + 2
            while at <= n:
                tree[at] -= 1
                at += (at & -at)
        else:
            presses = 0
            at = e[1] + 1
            while at > 0:
                presses += tree[at]
                at -= (at & -at)
            answer[next_] = presses % 2
            next_ += 1
    return answer
`,cpp:`vector<int> lampsNow(int n, vector<vector<int>>& events) {
    vector<int> tree(n + 2);
    int questions = 0;
    for (auto& e : events) {
        if (e[0] == 2) questions++;
    }
    vector<int> answer(questions);
    int next = 0;
    for (auto& e : events) {
        if (e[0] == 1) {
            for (int at = e[1] + 1; at <= n; at += at & -at) tree[at]++;
            for (int at = e[2] + 2; at <= n; at += at & -at) tree[at]--;
        } else {
            int presses = 0;
            for (int at = e[1] + 1; at > 0; at -= at & -at) presses += tree[at];
            answer[next] = presses % 2;
            next++;
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] LampsNow(int n, int[][] events) {
        int[] tree = new int[n + 2];
        int questions = 0;
        foreach (int[] e in events) {
            if (e[0] == 2) questions++;
        }
        int[] answer = new int[questions];
        int next = 0;
        foreach (int[] e in events) {
            if (e[0] == 1) {
                for (int at = e[1] + 1; at <= n; at += at & -at) tree[at]++;
                for (int at = e[2] + 2; at <= n; at += at & -at) tree[at]--;
            } else {
                int presses = 0;
                for (int at = e[1] + 1; at > 0; at -= at & -at) presses += tree[at];
                answer[next] = presses % 2;
                next++;
            }
        }
        return answer;
    }
}
`,c:`int* lampsNow(int n, int** events, int eventsSize, int* eventsColSize, int* returnSize) {
    int* tree = calloc(n + 2, sizeof(int));
    int questions = 0;
    for (int i = 0; i < eventsSize; i++) {
        int* e = events[i];
        if (e[0] == 2) questions++;
    }
    int* answer = calloc(questions, sizeof(int));
    int next = 0;
    for (int i = 0; i < eventsSize; i++) {
        int* e = events[i];
        if (e[0] == 1) {
            for (int at = e[1] + 1; at <= n; at += at & -at) tree[at]++;
            for (int at = e[2] + 2; at <= n; at += at & -at) tree[at]--;
        } else {
            int presses = 0;
            for (int at = e[1] + 1; at > 0; at -= at & -at) presses += tree[at];
            answer[next] = presses % 2;
            next++;
        }
    }
    *returnSize = questions;
    return answer;
}
`}},n1924:{question:"A cinema has one very long row with `n` seats, and the numbers are 1 to n from left to right. All seats are free. The guests come one after the other. Guest i has the number `wish[i]` on the ticket: if it is k, the guest takes the k-th free seat, counted from the left. Nobody ever stands up again.\nReturn the seat number of each guest. There are always enough free seats.",limits:`- 1 to 100,000 seats and at most as many guests
- 1 <= wish[i] <= number of seats that are still free`,note:`The first guest takes seat 2. Then the seats 1, 3, 4 and 5 are free, and the second free one is 3. The last guest takes seat 1.`,hints:[`Write 1 for a free seat and 0 for a taken one. What is the sum from the beginning up to the right seat?`,`It is exactly k. So you look for the first place where the sum reaches k, and then one place changes from 1 to 0.`,`With a Fenwick tree, a binary search over sums takes O(log² n). It is even faster to jump: try a big step first, then half of it, and so on.`],solution:`Write 1 for each free seat and 0 for each taken one. The k-th free seat is the first place where the sum from the beginning reaches k. After that, this 1 becomes a 0. A Fenwick tree can do both. For the search, jump through the tree: begin at place 0 with the largest power of two. If the block behind this place has fewer than k free seats, jump over the whole block, and make k smaller by its number. Then try half of the step. At the end, the seat is one place further. Each guest needs O(log n) steps for the search and O(log n) for the change. The start is easy: if all seats are free, each block has as many free seats as its length. Time O(n + g log n) for g guests, memory O(n).`,tests:{sig:`int[] takeSeats(int n, int[] wish)`,tests:[[[5,[2,2,1]],`[2,3,1]`],[[3,[3,2,1]],`[3,2,1]`],[[7,[5,2,2,1,2,1]],`[5,2,3,1,6,4]`],[[4,[1,2,2,1]],`[1,3,4,2]`],[[4,[3,1,1]],`[3,1,2]`],[[2,[2,1]],`[2,1]`],[[6,[4,4,3,3,2]],`[4,5,3,6,2]`],[[7,[6,3,1,3]],`[6,3,1,5]`],[[4,[1,2]],`[1,3]`],[[6,[4,4,3,3]],`[4,5,3,6]`],[[5,[3,3,2,2,1]],`[3,4,2,5,1]`]],seed:924,speed:`#288895:bb8b1246`},answers:{java:`import java.util.*;

class Solution {
    static int[] takeSeats(int n, int[] wish) {
        int[] tree = new int[n + 1];
        for (int i = 1; i <= n; i++) tree[i] = i & -i;
        int largest = 1;
        while (largest * 2 <= n) largest *= 2;
        int[] seat = new int[wish.length];
        for (int g = 0; g < wish.length; g++) {
            int k = wish[g], at = 0;
            for (int step = largest; step > 0; step /= 2) {
                if (at + step <= n && tree[at + step] < k) {
                    at += step;
                    k -= tree[at];
                }
            }
            seat[g] = at + 1;
            for (int i = at + 1; i <= n; i += i & -i) tree[i]--;
        }
        return seat;
    }
}
`,pseudo:`function takeSeats(n, wish)
    tree = new array of n + 1 times 0
    for i from 1 to n
        tree[i] = i AND -i
    largest = 1
    while largest * 2 <= n
        largest = largest * 2
    seat = new array of length(wish) times 0
    for g from 0 to length(wish) - 1
        k = wish[g]
        at = 0
        step = largest
        while step > 0
            if at + step <= n and tree[at + step] < k
                at = at + step
                k = k - tree[at]
            step = floor(step / 2)
        seat[g] = at + 1
        i = at + 1
        while i <= n
            tree[i] = tree[i] - 1
            i = i + (i AND -i)
    return seat`,python:`from prelude import *


def take_seats(n, wish):
    tree = [0] * (n + 1)
    for i in range(1, n + 1):
        tree[i] = i & -i
    largest = 1
    while largest * 2 <= n:
        largest *= 2
    seat = [0] * len(wish)
    for g in range(len(wish)):
        k = wish[g]
        at = 0
        step = largest
        while step > 0:
            if at + step <= n and tree[at + step] < k:
                at += step
                k -= tree[at]
            step = step // 2
        seat[g] = at + 1
        i = at + 1
        while i <= n:
            tree[i] -= 1
            i += (i & -i)
    return seat
`,cpp:`vector<int> takeSeats(int n, vector<int>& wish) {
    vector<int> tree(n + 1);
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    int largest = 1;
    while (largest * 2 <= n) largest *= 2;
    vector<int> seat((int) wish.size());
    for (int g = 0; g < (int) wish.size(); g++) {
        int k = wish[g], at = 0;
        for (int step = largest; step > 0; step /= 2) {
            if (at + step <= n && tree[at + step] < k) {
                at += step;
                k -= tree[at];
            }
        }
        seat[g] = at + 1;
        for (int i = at + 1; i <= n; i += i & -i) tree[i]--;
    }
    return seat;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] TakeSeats(int n, int[] wish) {
        int[] tree = new int[n + 1];
        for (int i = 1; i <= n; i++) tree[i] = i & -i;
        int largest = 1;
        while (largest * 2 <= n) largest *= 2;
        int[] seat = new int[wish.Length];
        for (int g = 0; g < wish.Length; g++) {
            int k = wish[g], at = 0;
            for (int step = largest; step > 0; step /= 2) {
                if (at + step <= n && tree[at + step] < k) {
                    at += step;
                    k -= tree[at];
                }
            }
            seat[g] = at + 1;
            for (int i = at + 1; i <= n; i += i & -i) tree[i]--;
        }
        return seat;
    }
}
`,c:`int* takeSeats(int n, int* wish, int wishSize, int* returnSize) {
    int* tree = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    int largest = 1;
    while (largest * 2 <= n) largest *= 2;
    int* seat = calloc(wishSize, sizeof(int));
    for (int g = 0; g < wishSize; g++) {
        int k = wish[g], at = 0;
        for (int step = largest; step > 0; step /= 2) {
            if (at + step <= n && tree[at + step] < k) {
                at += step;
                k -= tree[at];
            }
        }
        seat[g] = at + 1;
        for (int i = at + 1; i <= n; i += i & -i) tree[i]--;
    }
    *returnSize = wishSize;
    return seat;
}
`}}};export{e as default};