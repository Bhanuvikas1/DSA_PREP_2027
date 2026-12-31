var e={n1541:{question:"n children sit down on n chairs, one child on each chair. `likes[i][c]` is 1 if child i likes chair c, and 0 if not.\nReturn in how many ways they can sit so that each child likes their chair.",limits:`- 1 <= n <= 9
- likes has n rows with n numbers, each 0 or 1`,note:`Child 0 takes chair 0: then child 1 takes chair 2, and child 2 takes chair 1. Child 0 takes chair 1: then child 1 can take chair 0 or 2, and child 2 takes the other one. So there are 3 ways.`,hints:[`Let the children choose one after the other. Which chairs are possible for child i?`,`Remember which chairs are taken. After you have tried a chair, make it free again.`,`If all children sit, you have found one way.`],solution:`Let the children choose one after the other. Child i tries each chair that is free and that they like. Mark the chair as taken, count the ways for all children after them, and then make the chair free again for the next try. If all children have a chair, this is one way. Because a chair is only tried if the child likes it, wrong plans are stopped early. In the worst case, all children like all chairs, and there are n! ways. So the time is O(n × n!), and the memory is O(n).`,tests:{sig:`int happySeats(int[][] likes)`,tests:[[[[[1,1,0],[1,0,1],[1,1,1]]],`3`],[[[[0]]],`0`],[[[[1,1,1],[1,0,1],[1,1,1]]],`4`],[[[[1,0,1,1,1],[0,1,1,1,1],[1,1,1,1,1],[1,1,1,0,1],[1,1,1,1,1]]],`64`],[[[[1,1],[0,1]]],`1`],[[[[0,1,1],[1,0,0],[1,1,1]]],`2`],[[[[1,0,1,1,1],[1,1,1,1,1],[1,1,1,1,1],[1,1,1,0,1],[0,1,0,1,1]]],`50`],[[[[1,1],[1,0]]],`1`],[[[[0,1,1,1],[1,1,0,1],[1,1,0,1],[1,1,1,1]]],`10`],[[[[0,0,0,1,1,1],[1,0,0,1,1,1],[1,1,1,1,1,1],[0,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]]],`180`],[[[[1,1,1],[1,1,1],[1,1,1]]],`6`]],seed:541,speed:`10575`},answers:{java:`import java.util.*;

class Solution {
    static int happySeats(int[][] likes) {
        boolean[] taken = new boolean[likes.length];
        return seat(likes, 0, taken);
    }
    static int seat(int[][] likes, int child, boolean[] taken) {
        if (child == likes.length) return 1;
        int ways = 0;
        for (int c = 0; c < likes.length; c++) {
            if (taken[c] || likes[child][c] == 0) continue;
            taken[c] = true;
            ways += seat(likes, child + 1, taken);
            taken[c] = false;
        }
        return ways;
    }
}
`,pseudo:`function happySeats(likes)
    taken = new array of length(likes) times false
    return seat(likes, 0, taken)

function seat(likes, child, taken)
    if child == length(likes)
        return 1
    ways = 0
    for c from 0 to length(likes) - 1
        if taken[c] or likes[child][c] == 0
            continue
        taken[c] = true
        ways = ways + seat(likes, child + 1, taken)
        taken[c] = false
    return ways`,python:`from prelude import *


def happy_seats(likes):
    taken = [False] * len(likes)
    return seat(likes, 0, taken)


def seat(likes, child, taken):
    if child == len(likes):
        return 1
    ways = 0
    for c in range(len(likes)):
        if taken[c] or likes[child][c] == 0:
            continue
        taken[c] = True
        ways += seat(likes, child + 1, taken)
        taken[c] = False
    return ways
`,cpp:`int seat(vector<vector<int>>& likes, int child, vector<bool>& taken) {
    if (child == (int) likes.size()) return 1;
    int ways = 0;
    for (int c = 0; c < (int) likes.size(); c++) {
        if (taken[c] || likes[child][c] == 0) continue;
        taken[c] = true;
        ways += seat(likes, child + 1, taken);
        taken[c] = false;
    }
    return ways;
}

int happySeats(vector<vector<int>>& likes) {
    vector<bool> taken((int) likes.size());
    return seat(likes, 0, taken);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int HappySeats(int[][] likes) {
        bool[] taken = new bool[likes.Length];
        return Seat(likes, 0, taken);
    }

    static int Seat(int[][] likes, int child, bool[] taken) {
        if (child == likes.Length) return 1;
        int ways = 0;
        for (int c = 0; c < likes.Length; c++) {
            if (taken[c] || likes[child][c] == 0) continue;
            taken[c] = true;
            ways += Seat(likes, child + 1, taken);
            taken[c] = false;
        }
        return ways;
    }
}
`,c:`static int seat(int** likes, int likesSize, int child, bool* taken) {
    if (child == likesSize) return 1;
    int ways = 0;
    for (int c = 0; c < likesSize; c++) {
        if (taken[c] || likes[child][c] == 0) continue;
        taken[c] = true;
        ways += seat(likes, likesSize, child + 1, taken);
        taken[c] = false;
    }
    return ways;
}

int happySeats(int** likes, int likesSize, int* likesColSize) {
    bool* taken = calloc(likesSize, sizeof(bool));
    return seat(likes, likesSize, 0, taken);
}
`}},n1542:{question:"You must put stamps for exactly `total` cents on an envelope. There are different kinds of stamps, `kinds[i]` is the value of one kind, and you have as many of each as you want. But the envelope is small: there is only space for `space` stamps.\nReturn in how many ways you can choose the stamps. The order on the envelope does not matter.",limits:`- 1 to 8 kinds, all different, 1 <= kinds[i] <= 200
- 1 <= total <= 1,000, 1 <= space <= 8`,note:`The ways are 5 + 2, 5 + 1 + 1 and 2 + 2 + 2 + 1. For 2 + 2 + 1 + 1 + 1, there is not enough space.`,hints:[`5 + 2 and 2 + 5 are the same. How do you make sure that you count it only once?`,`Go through the kinds in one fixed order, and never go back to an earlier kind.`,`The function knows three things: which kind is allowed first, how many cents are missing, and how much space is left.`],solution:`The order does not matter, so put the stamps on in the order of the list and never go back to an earlier kind. The function knows the first kind that is still allowed, the cents that are missing, and the space. If no cents are missing, this is one way. If there is no space any more, it is none. If not, try each kind from the first allowed one on. After choosing kind i, the next call may use i again, because there are enough stamps of each kind. So it gets i, and not i + 1. Time at most about (number of kinds)^space, but far less, because of the fixed order. Memory O(space).`,tests:{sig:`int stampWays(int[] kinds, int total, int space)`,tests:[[[[5,2,1],7,4],`3`],[[[3],7,5],`0`],[[[5,4,7],14,3],`2`],[[[8,1,6,4,2],12,2],`2`],[[[5,7,3],6,3],`1`],[[[2,5,6,7],9,5],`2`],[[[6,3],11,3],`0`],[[[2,4,8,6],13,4],`0`],[[[1,8],11,5],`1`],[[[6,8,5,2],5,2],`1`],[[[5,4],5,5],`1`]],seed:542,speed:`74`},answers:{java:`import java.util.*;

class Solution {
    static int stampWays(int[] kinds, int total, int space) {
        return ways(kinds, 0, total, space);
    }
    static int ways(int[] kinds, int first, int left, int space) {
        if (left == 0) return 1;
        if (space == 0) return 0;
        int count = 0;
        for (int i = first; i < kinds.length; i++) {
            if (kinds[i] <= left) count += ways(kinds, i, left - kinds[i], space - 1);
        }
        return count;
    }
}
`,pseudo:`function stampWays(kinds, total, space)
    return ways(kinds, 0, total, space)

function ways(kinds, first, left, space)
    if left == 0
        return 1
    if space == 0
        return 0
    count = 0
    for i from first to length(kinds) - 1
        if kinds[i] <= left
            count = count + ways(kinds, i, left - kinds[i], space - 1)
    return count`,python:`from prelude import *


def stamp_ways(kinds, total, space):
    return ways(kinds, 0, total, space)


def ways(kinds, first, left, space):
    if left == 0:
        return 1
    if space == 0:
        return 0
    count = 0
    for i in range(first, len(kinds)):
        if kinds[i] <= left:
            count += ways(kinds, i, left - kinds[i], space - 1)
    return count
`,cpp:`int ways(vector<int>& kinds, int first, int left, int space) {
    if (left == 0) return 1;
    if (space == 0) return 0;
    int count = 0;
    for (int i = first; i < (int) kinds.size(); i++) {
        if (kinds[i] <= left) count += ways(kinds, i, left - kinds[i], space - 1);
    }
    return count;
}

int stampWays(vector<int>& kinds, int total, int space) {
    return ways(kinds, 0, total, space);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StampWays(int[] kinds, int total, int space) {
        return Ways(kinds, 0, total, space);
    }

    static int Ways(int[] kinds, int first, int left, int space) {
        if (left == 0) return 1;
        if (space == 0) return 0;
        int count = 0;
        for (int i = first; i < kinds.Length; i++) {
            if (kinds[i] <= left) count += Ways(kinds, i, left - kinds[i], space - 1);
        }
        return count;
    }
}
`,c:`static int ways(int* kinds, int kindsSize, int first, int left, int space) {
    if (left == 0) return 1;
    if (space == 0) return 0;
    int count = 0;
    for (int i = first; i < kindsSize; i++) {
        if (kinds[i] <= left) count += ways(kinds, kindsSize, i, left - kinds[i], space - 1);
    }
    return count;
}

int stampWays(int* kinds, int kindsSize, int total, int space) {
    return ways(kinds, kindsSize, 0, total, space);
}
`}},n1543:{question:"A tourist wants to see all places of a town. `minutes[a][b]` is the time to walk from place a to place b, and both directions take the same time. The tourist begins at place 0, visits each other place exactly once, and can stop at any place.\nReturn the smallest number of minutes for the whole walk.",limits:`- 1 to 9 places
- 1 <= minutes[a][b] <= 1,000 for two different places, and 0 from a place to itself`,note:`Walk from 0 to 1, then to 2, then to 3. That takes 2 + 3 + 5 = 10 minutes.`,hints:[`Is it always good to walk to the nearest place? Try to find a town where this is wrong.`,`The order of the places is important, so try all orders. Which places are possible as the next one?`,`Remember which places were visited, and make a place free again after you have tried it.`],solution:`Always walking to the nearest place can be wrong, because the last way may be very long. So try all orders. The function knows the place where the tourist is, how many places were visited, and which ones. If all are visited, nothing more is needed, so return 0. If not, try each place that is still free: mark it, take the minutes to it plus the best rest from there, and make it free again. Return the smallest sum. With 9 places there are 8! = 40,320 orders. Time O(n!), memory O(n).`,tests:{sig:`int shortestWalk(int[][] minutes)`,tests:[[[[[0,2,9,4],[2,0,3,8],[9,3,0,5],[4,8,5,0]]],`10`],[[[[0]]],`0`],[[[[0,3,3],[3,0,1],[3,1,0]]],`4`],[[[[0,2,3,3,1],[2,0,1,1,3],[3,1,0,3,2],[3,1,3,0,3],[1,3,2,3,0]]],`5`],[[[[0,3],[3,0]]],`3`],[[[[0,5,3],[5,0,4],[3,4,0]]],`7`],[[[[0,5,4,1,5],[5,0,4,4,3],[4,4,0,3,5],[1,4,3,0,4],[5,3,5,4,0]]],`11`],[[[[0,2],[2,0]]],`2`],[[[[0,4,2,10],[4,0,5,4],[2,5,0,10],[10,4,10,0]]],`11`],[[[[0,5,11,7,6,2],[5,0,9,1,8,11],[11,9,0,11,5,6],[7,1,11,0,4,5],[6,8,5,4,0,8],[2,11,6,5,8,0]]],`18`],[[[[0,13,8],[13,0,13],[8,13,0]]],`21`]],seed:543,speed:`2078`},answers:{java:`import java.util.*;

class Solution {
    static int shortestWalk(int[][] minutes) {
        boolean[] seen = new boolean[minutes.length];
        seen[0] = true;
        return walk(minutes, 0, 1, seen);
    }
    static int walk(int[][] minutes, int place, int count, boolean[] seen) {
        if (count == minutes.length) return 0;
        int best = 1000000;
        for (int next = 0; next < minutes.length; next++) {
            if (seen[next]) continue;
            seen[next] = true;
            best = Math.min(best, minutes[place][next] + walk(minutes, next, count + 1, seen));
            seen[next] = false;
        }
        return best;
    }
}
`,pseudo:`function shortestWalk(minutes)
    seen = new array of length(minutes) times false
    seen[0] = true
    return walk(minutes, 0, 1, seen)

function walk(minutes, place, count, seen)
    if count == length(minutes)
        return 0
    best = 1000000
    for next from 0 to length(minutes) - 1
        if seen[next]
            continue
        seen[next] = true
        best = min(best, minutes[place][next] + walk(minutes, next, count + 1, seen))
        seen[next] = false
    return best`,python:`from prelude import *


def shortest_walk(minutes):
    seen = [False] * len(minutes)
    seen[0] = True
    return walk(minutes, 0, 1, seen)


def walk(minutes, place, count, seen):
    if count == len(minutes):
        return 0
    best = 1000000
    for next_ in range(len(minutes)):
        if seen[next_]:
            continue
        seen[next_] = True
        best = min(best, minutes[place][next_] + walk(minutes, next_, count + 1, seen))
        seen[next_] = False
    return best
`,cpp:`int walk(vector<vector<int>>& minutes, int place, int count, vector<bool>& seen) {
    if (count == (int) minutes.size()) return 0;
    int best = 1000000;
    for (int next = 0; next < (int) minutes.size(); next++) {
        if (seen[next]) continue;
        seen[next] = true;
        best = min(best, minutes[place][next] + walk(minutes, next, count + 1, seen));
        seen[next] = false;
    }
    return best;
}

int shortestWalk(vector<vector<int>>& minutes) {
    vector<bool> seen((int) minutes.size());
    seen[0] = true;
    return walk(minutes, 0, 1, seen);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ShortestWalk(int[][] minutes) {
        bool[] seen = new bool[minutes.Length];
        seen[0] = true;
        return Walk(minutes, 0, 1, seen);
    }

    static int Walk(int[][] minutes, int place, int count, bool[] seen) {
        if (count == minutes.Length) return 0;
        int best = 1000000;
        for (int next = 0; next < minutes.Length; next++) {
            if (seen[next]) continue;
            seen[next] = true;
            best = Math.Min(best, minutes[place][next] + Walk(minutes, next, count + 1, seen));
            seen[next] = false;
        }
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int walk(int** minutes, int minutesSize, int place, int count, bool* seen) {
    if (count == minutesSize) return 0;
    int best = 1000000;
    for (int next = 0; next < minutesSize; next++) {
        if (seen[next]) continue;
        seen[next] = true;
        best = min(best, minutes[place][next] + walk(minutes, minutesSize, next, count + 1, seen));
        seen[next] = false;
    }
    return best;
}

int shortestWalk(int** minutes, int minutesSize, int* minutesColSize) {
    bool* seen = calloc(minutesSize, sizeof(bool));
    seen[0] = true;
    return walk(minutes, minutesSize, 0, 1, seen);
}
`}},n1544:{question:"You look for numbers with exactly `length` digits. Each digit is from 1 to 9, no digit is smaller than the digit before it, and all digits together have the sum `sum`.\nReturn all these numbers, from the smallest to the largest. If there are none, return an empty list.",limits:`- 1 <= length <= 8, 1 <= sum <= 80`,note:`The digits 1, 1, 4 have the sum 6, and so do 1, 2, 3 and 2, 2, 2.`,hints:[`Build the number digit by digit. Which digits are possible for the next place?`,`The next digit is never smaller than the last one. So begin the loop at the last digit.`,`When can you stop early? All other digits are at least as large as the next one.`],solution:`Build the number from left to right. The function knows how many digits are missing, which sum is missing, the last digit, and the number so far. If no digit is missing, keep the number if the sum is right. If not, try the next digit from the last one up to 9. If the missing digits were all as small as this digit and the sum were still too large, stop: larger digits only make it worse. Because the digits are tried from small to large, the numbers come out in the right order without sorting. There are at most 12,870 such numbers for 8 digits, so it is fast. Memory O(length) besides the answer.`,tests:{sig:`List<Integer> neverFall(int length, int sum)`,tests:[[[3,6],`[114,123,222]`],[[2,19],`[]`],[[1,4],`[4]`],[[4,16],`[1159,1168,1177,1249,1258,1267,1339,1348,1357,1366,1447,1456,1555,2239,2248,2257,2266,2338,2347,2356,2446,2455,3337,3346,3355,3445,4444]`],[[1,6],`[6]`],[[2,9],`[18,27,36,45]`],[[3,14],`[149,158,167,239,248,257,266,338,347,356,446,455]`],[[4,2],`[]`],[[3,12],`[129,138,147,156,228,237,246,255,336,345,444]`],[[1,10],`[]`],[[2,5],`[14,23]`]],seed:544,speed:`#4735:acf86555`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> neverFall(int length, int sum) {
        List<Integer> result = new ArrayList<>();
        build(result, length, sum, 1, 0);
        return result;
    }
    static void build(List<Integer> result, int missing, int sum, int last, int number) {
        if (missing == 0) {
            if (sum == 0) result.add(number);
            return;
        }
        for (int d = last; d <= 9; d++) {
            if (d * missing > sum) break;
            build(result, missing - 1, sum - d, d, number * 10 + d);
        }
    }
}
`,pseudo:`function neverFall(length, sum)
    result = new list
    build(result, length, sum, 1, 0)
    return result

function build(result, missing, sum, last, number)
    if missing == 0
        if sum == 0
            result.add(number)
        return
    for d from last to 9
        if d * missing > sum
            break
        build(result, missing - 1, sum - d, d, number * 10 + d)`,python:`from prelude import *


def never_fall(length, total):
    result = []
    build(result, length, total, 1, 0)
    return result


def build(result, missing, total, last, number):
    if missing == 0:
        if total == 0:
            result.append(number)
        return
    for d in range(last, 10):
        if d * missing > total:
            break
        build(result, missing - 1, total - d, d, number * 10 + d)
`,cpp:`void build(vector<int>& result, int missing, int sum, int last, int number) {
    if (missing == 0) {
        if (sum == 0) result.push_back(number);
        return;
    }
    for (int d = last; d <= 9; d++) {
        if (d * missing > sum) break;
        build(result, missing - 1, sum - d, d, number * 10 + d);
    }
}

vector<int> neverFall(int length, int sum) {
    vector<int> result;
    build(result, length, sum, 1, 0);
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> NeverFall(int length, int sum) {
        List<int> result = new List<int>();
        Build(result, length, sum, 1, 0);
        return result;
    }

    static void Build(List<int> result, int missing, int sum, int last, int number) {
        if (missing == 0) {
            if (sum == 0) result.Add(number);
            return;
        }
        for (int d = last; d <= 9; d++) {
            if (d * missing > sum) break;
            Build(result, missing - 1, sum - d, d, number * 10 + d);
        }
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

static void build(List* result, int missing, int sum, int last, int number) {
    if (missing == 0) {
        if (sum == 0) list_add(result, number);
        return;
    }
    for (int d = last; d <= 9; d++) {
        if (d * missing > sum) break;
        build(result, missing - 1, sum - d, d, number * 10 + d);
    }
}

int* neverFall(int length, int sum, int* returnSize) {
    List result = {0};
    build(&result, length, sum, 1, 0);
    *returnSize = result.last;
    return result.data;
}
`}}};export{e as default};