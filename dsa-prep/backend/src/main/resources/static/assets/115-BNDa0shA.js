var e={n2151:{question:`A lake lies in the middle of a map, and you can only walk along the four edges of the map. The number on each field says how many minutes it takes to cross this field. You start at the top left and want to go to the bottom right.
You can go along the top edge and then down the right edge, or first down the left edge and then along the bottom edge. Return the smaller number of minutes. The first and the last field count too.`,limits:`- 2 to 500 rows and 2 to 500 columns
- 0 <= minutes <= 1,000`,note:`Along the top, it takes 1 + 2 + 9 + 1 + 2 = 15 minutes. Along the left side, it takes 1 + 4 + 3 + 1 + 2 = 11.`,hints:[`There are only two ways. Which fields belong to each of them?`,`The first way is the first row and the last column. The second way is the first column and the last row.`,`Be careful with the corners. Each corner may be counted only once in a way.`],solution:`No search is necessary, because there are only two ways. The first way uses the whole first row and the whole last column. The second way uses the whole first column and the whole last row. The only difficult thing is the corners: the field at the top right lies in the first row and also in the last column, so it would be counted twice. A clean way is to let one loop begin one field later. The time is O(rows + columns), and the memory is O(1). Fields in the middle are never looked at.`,tests:{sig:`int aroundTheLake(int[][] map)`,tests:[[[[[1,2,9],[4,0,1],[3,1,2]]],`11`],[[[[5,1],[2,5]]],`11`],[[[[1,9,0,9],[9,0,8,7]]],`25`],[[[[3,7,7,4],[2,6,0,9],[4,0,9,5]]],`23`],[[[[4,4,2,7],[1,6,1,6],[5,5,7,9]]],`31`],[[[[4,0,7],[1,2,6]]],`13`],[[[[6,0],[7,2],[1,0],[0,0],[6,4]]],`12`],[[[[6,9],[5,7],[7,3],[2,5],[1,9]]],`30`],[[[[0,4,1,4],[0,1,7,1],[8,5,9,4]]],`14`],[[[[3,9,1],[3,9,6],[4,7,5]]],`22`],[[[[0,4,6],[3,3,3],[3,2,9],[6,7,6]]],`25`]],seed:1151,speed:`495916`},answers:{java:`import java.util.*;

class Solution {
    static int aroundTheLake(int[][] map) {
        int rows = map.length, cols = map[0].length, top = 0, left = 0;
        for (int c = 0; c < cols; c++) {
            top += map[0][c];
            left += map[rows - 1][c];
        }
        for (int r = 1; r < rows; r++) {
            top += map[r][cols - 1];
            left += map[r - 1][0];
        }
        return Math.min(top, left);
    }
}
`,pseudo:`function aroundTheLake(map)
    rows = length(map)
    cols = length(map[0])
    top = 0
    left = 0
    for c from 0 to cols - 1
        top = top + map[0][c]
        left = left + map[rows - 1][c]
    for r from 1 to rows - 1
        top = top + map[r][cols - 1]
        left = left + map[r - 1][0]
    return min(top, left)`,python:`from prelude import *


def around_the_lake(map_):
    rows = len(map_)
    cols = len(map_[0])
    top = 0
    left = 0
    for c in range(cols):
        top += map_[0][c]
        left += map_[rows - 1][c]
    for r in range(1, rows):
        top += map_[r][cols - 1]
        left += map_[r - 1][0]
    return min(top, left)
`,cpp:`int aroundTheLake(vector<vector<int>>& map) {
    int rows = (int) map.size(), cols = (int) map[0].size(), top = 0, left = 0;
    for (int c = 0; c < cols; c++) {
        top += map[0][c];
        left += map[rows - 1][c];
    }
    for (int r = 1; r < rows; r++) {
        top += map[r][cols - 1];
        left += map[r - 1][0];
    }
    return min(top, left);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int AroundTheLake(int[][] map) {
        int rows = map.Length, cols = map[0].Length, top = 0, left = 0;
        for (int c = 0; c < cols; c++) {
            top += map[0][c];
            left += map[rows - 1][c];
        }
        for (int r = 1; r < rows; r++) {
            top += map[r][cols - 1];
            left += map[r - 1][0];
        }
        return Math.Min(top, left);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int aroundTheLake(int** map, int mapSize, int* mapColSize) {
    int rows = mapSize, cols = mapColSize[0], top = 0, left = 0;
    for (int c = 0; c < cols; c++) {
        top += map[0][c];
        left += map[rows - 1][c];
    }
    for (int r = 1; r < rows; r++) {
        top += map[r][cols - 1];
        left += map[r - 1][0];
    }
    return min(top, left);
}
`}},n2152:{question:"Each child needs a bicycle that is big enough: the size of the bicycle must be at least the size of the child. `child[i]` is the size of child i, and `bike[j]` is the size of bicycle j. Two children can’t share a bicycle.\nIf a bicycle is x too big, the child gets x minus points for comfort. Return the smallest sum of minus points for all children, or -1 if not every child can get a bicycle.",limits:`- 1 to 50,000 children and 1 to 50,000 bicycles
- 1 <= size <= 1,000,000`,note:`The child 2 takes the bicycle 3, the child 5 takes the 5, and the child 7 takes the 9. This gives 1 + 0 + 2 = 3 minus points.`,hints:[`Which bicycle would you give to the smallest child?`,`The smallest one that is big enough. Can this take away something that a larger child needs?`,`A larger child could only exchange with the smallest one, and the sum would stay the same. So sort both lists, and walk through them with two pointers.`],solution:`Sort both lists. The smallest child takes the smallest bicycle that is big enough. Bicycles before it are too small for this child, and so they are too small for all others too, and we can forget them. Why is this choice right? Imagine a best plan in which the smallest child has a larger bicycle, and a larger child has this small one, or nobody has it. If nobody has it, changing to it saves minus points. If a larger child has it, the two can exchange: both bicycles are big enough for both, and the sum of the sizes stays the same. So our choice is never worse. Then the same thinking is true for the next child. With two pointers, each bicycle is looked at once. If the bicycles run out before the children, the answer is -1. The time is O(n log n) for the sorting. The sum can be about 5 × 10^10, so it needs 64 bits.`,tests:{sig:`long minusPoints(int[] child, int[] bike)`,tests:[[[[5,2,7],[9,3,6,5,1]],`3`],[[[4,4],[4,3]],`-1`],[[[1,5,6,2],[9,10,9,8,6,7]],`16`],[[[5,2,3],[11,5,3,7,10,4]],`2`],[[[6,9],[8,9]],`2`],[[[1],[5,9,12,11,2,11]],`1`],[[[8,8,8,5],[6,4,2]],`-1`],[[[1,1,2,3],[5,2,11]],`-1`],[[[2,7,9],[12,12,4]],`10`],[[[9,1,8],[8,3,9]],`2`],[[[4,6],[5,4,7,11,12]],`1`]],seed:1152,speed:`1476618329`},answers:{java:`import java.util.*;

class Solution {
    static long minusPoints(int[] child, int[] bike) {
        Arrays.sort(child);
        Arrays.sort(bike);
        long sum = 0;
        int next = 0;
        for (int b : bike) {
            if (next < child.length && b >= child[next]) {
                sum += b - child[next];
                next++;
            }
        }
        if (next < child.length) return -1;
        return sum;
    }
}
`,pseudo:`function minusPoints(child, bike)
    sort child
    sort bike
    sum = 0
    next = 0
    for each b in bike
        if next < length(child) and b >= child[next]
            sum = sum + b - child[next]
            next = next + 1
    if next < length(child)
        return -1
    return sum`,python:`from prelude import *


def minus_points(child, bike):
    child.sort()
    bike.sort()
    total = 0
    next_ = 0
    for b in bike:
        if next_ < len(child) and b >= child[next_]:
            total += b - child[next_]
            next_ += 1
    if next_ < len(child):
        return -1
    return total
`,cpp:`long long minusPoints(vector<int>& child, vector<int>& bike) {
    sort(child.begin(), child.end());
    sort(bike.begin(), bike.end());
    long long sum = 0;
    int next = 0;
    for (int b : bike) {
        if (next < (int) child.size() && b >= child[next]) {
            sum += b - child[next];
            next++;
        }
    }
    if (next < (int) child.size()) return -1;
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long MinusPoints(int[] child, int[] bike) {
        Array.Sort(child);
        Array.Sort(bike);
        long sum = 0;
        int next = 0;
        foreach (int b in bike) {
            if (next < child.Length && b >= child[next]) {
                sum += b - child[next];
                next++;
            }
        }
        if (next < child.Length) return -1;
        return sum;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

long long minusPoints(int* child, int childSize, int* bike, int bikeSize) {
    qsort(child, childSize, sizeof(int), by_value);
    qsort(bike, bikeSize, sizeof(int), by_value);
    long long sum = 0;
    int next = 0;
    for (int i = 0; i < bikeSize; i++) {
        int b = bike[i];
        if (next < childSize && b >= child[next]) {
            sum += b - child[next];
            next++;
        }
    }
    if (next < childSize) return -1;
    return sum;
}
`}},n2153:{question:"You build a path that is `n` metres long. There are short slabs with a length of 1 metre in `a` colours, and long slabs with a length of 3 metres in `b` colours. The slabs lie one behind the other and must fill the path exactly.\nTwo **long** slabs must never touch each other, because the path would break there. Return the number of different paths, modulo 1,000,000,007. A path seen from the other side counts as a different one.",limits:`- 1 <= n <= 100,000
- 1 <= a, b <= 1,000`,note:`Four short slabs give 2 × 2 × 2 × 2 = 16 paths. One long and one short slab give 2 paths for each order. Together this is 20.`,hints:[`Look at the last slab. What can lie before it?`,`Before a long slab, only a short one may lie, or it is the beginning. So count the paths that end with a short slab separately.`,`short[i] = a × (all paths with the length i - 1). long[i] = b × (paths with the length i - 3 that end with a short slab, or the empty path).`],solution:`Count the paths by their last slab. Let shortEnd[i] be the number of paths with a length of i metres that end with a short slab, and longEnd[i] the number that end with a long one. A short slab can follow anything: shortEnd[i] = a × (shortEnd[i - 1] + longEnd[i - 1]). A long slab can only follow a short one: longEnd[i] = b × shortEnd[i - 3]. For the beginning, the empty path must allow both kinds of slabs. We get this by counting the empty path as one that ends with a short slab. The answer is shortEnd[n] + longEnd[n]. All products use 64 bits, and we take the remainder after each step. The time is O(n), and the memory is O(n), or O(1) if you keep only the last values. If you count with just one number for each length, you can’t see if two long slabs touch.`,tests:{sig:`int paths(int n, int a, int b)`,tests:[[[4,2,1],`20`],[[6,1,5],`21`],[[11,2,1],`4836`],[[10,1,1],`19`],[[9,3,2],`30537`],[[8,1,2],`25`],[[10,2,3],`5536`],[[6,1,3],`13`],[[8,3,1],`8046`],[[5,2,2],`56`],[[9,1,1],`14`]],seed:1153,speed:`572626056`},answers:{java:`import java.util.*;

class Solution {
    static int paths(int n, int a, int b) {
        int mod = 1000000007;
        long[] shortEnd = new long[n + 1], longEnd = new long[n + 1];
        shortEnd[0] = 1;
        for (int i = 1; i <= n; i++) {
            shortEnd[i] = (shortEnd[i - 1] + longEnd[i - 1]) % mod * a % mod;
            if (i >= 3) longEnd[i] = shortEnd[i - 3] * b % mod;
        }
        return (int) ((shortEnd[n] + longEnd[n]) % mod);
    }
}
`,pseudo:`function paths(n, a, b)
    mod = 1000000007
    shortEnd = new array of n + 1 times 0
    longEnd = new array of n + 1 times 0
    shortEnd[0] = 1
    for i from 1 to n
        shortEnd[i] = (shortEnd[i - 1] + longEnd[i - 1]) % mod * a % mod
        if i >= 3
            longEnd[i] = shortEnd[i - 3] * b % mod
    return (shortEnd[n] + longEnd[n]) % mod`,python:`from prelude import *


def paths(n, a, b):
    mod = 1000000007
    short_end = [0] * (n + 1)
    long_end = [0] * (n + 1)
    short_end[0] = 1
    for i in range(1, n + 1):
        short_end[i] = (short_end[i - 1] + long_end[i - 1]) % mod * a % mod
        if i >= 3:
            long_end[i] = short_end[i - 3] * b % mod
    return (short_end[n] + long_end[n]) % mod
`,cpp:`int paths(int n, int a, int b) {
    int mod = 1000000007;
    vector<long long> shortEnd(n + 1), longEnd(n + 1);
    shortEnd[0] = 1;
    for (int i = 1; i <= n; i++) {
        shortEnd[i] = (shortEnd[i - 1] + longEnd[i - 1]) % mod * a % mod;
        if (i >= 3) longEnd[i] = shortEnd[i - 3] * b % mod;
    }
    return (int) ((shortEnd[n] + longEnd[n]) % mod);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Paths(int n, int a, int b) {
        int mod = 1000000007;
        long[] shortEnd = new long[n + 1], longEnd = new long[n + 1];
        shortEnd[0] = 1;
        for (int i = 1; i <= n; i++) {
            shortEnd[i] = (shortEnd[i - 1] + longEnd[i - 1]) % mod * a % mod;
            if (i >= 3) longEnd[i] = shortEnd[i - 3] * b % mod;
        }
        return (int) ((shortEnd[n] + longEnd[n]) % mod);
    }
}
`,c:`int paths(int n, int a, int b) {
    int mod = 1000000007;
    long long* shortEnd = calloc(n + 1, sizeof(long long));
    long long* longEnd = calloc(n + 1, sizeof(long long));
    shortEnd[0] = 1;
    for (int i = 1; i <= n; i++) {
        shortEnd[i] = (shortEnd[i - 1] + longEnd[i - 1]) % mod * a % mod;
        if (i >= 3) longEnd[i] = shortEnd[i - 3] * b % mod;
    }
    return (int) ((shortEnd[n] + longEnd[n]) % mod);
}
`}},n2154:{question:"A restaurant has a waiting list. Each entry of `log` is `[action, x]`:\n- `[1, x]`: the group x joins at the end of the list. A group that is already waiting doesn’t come again, but a group that left can come back.\n- `[2, x]`: the group x has a birthday and moves to the very front. It is always waiting already.\n- `[3, x]`: the group x goes home. If it isn’t waiting, nothing happens.\n- `[4, 0]`: a table is free, and the first group of the list goes in.\nReturn the numbers of the groups that get a table, in this order. If nobody is waiting, write 0.",limits:`- 1 to 50,000 entries, and 1 <= x <= 50,000`,note:`The group 3 moves to the front and goes in first. Then 5 goes home, so 8 is next. After that, the list is empty.`,hints:[`Which action is slow with a normal list?`,`Finding a group in the middle and taking it out. How could a group be marked instead?`,`Give each group a place number: new ones at the end get a growing number, and birthday groups get a falling number. If the number at a place is no longer the current one of its group, skip it.`],solution:`With a normal list, going home or moving to the front means searching for the group and closing the gap, which takes O(n). Instead, use a long row of places with the start in the middle. A new group takes the next place at the end. A birthday group takes the place directly before the front, and its old place is simply forgotten. For each group, we store its current place, or 0 if it isn’t waiting. Going home only sets this to 0. Nothing is moved, so some old entries stay in the row. When a table is free, look at the front: the entry is valid only if this group’s current place is exactly here. Otherwise, it is old, so skip it. Each entry in the row is skipped or used only once. So all n actions together take O(n), and the memory is O(n). Marking something as old and cleaning up later is called lazy deletion. A double linked list with a map also works.`,tests:{sig:`int[] tables(int[][] log)`,tests:[[[[[1,5],[1,8],[1,3],[2,3],[4,0],[3,5],[4,0],[4,0]]],`[3,8,0]`],[[[[3,9],[4,0]]],`[0]`],[[[[3,2],[3,7],[1,2],[1,6]]],`[]`],[[[[1,7],[4,0],[3,6],[1,7],[1,6],[3,7]]],`[7]`],[[[[3,5],[3,4],[3,6],[1,1],[3,1],[4,0],[1,1],[2,1]]],`[0]`],[[[[1,3],[4,0],[4,0],[4,0],[1,4],[4,0],[4,0],[4,0],[1,6]]],`[3,0,0,4,0,0]`],[[[[1,6],[1,4],[2,6],[3,4],[1,3],[4,0],[1,1],[1,2],[1,4],[4,0],[2,4]]],`[6,3]`],[[[[3,2],[4,0],[1,1],[1,6],[4,0],[2,6],[1,4],[1,1],[1,5],[4,0],[3,1],[4,0],[3,5]]],`[0,1,6,4]`],[[[[4,0],[4,0],[4,0],[4,0],[4,0],[1,1],[1,5],[2,1],[3,1],[4,0],[4,0],[4,0],[4,0],[4,0],[1,5]]],`[0,0,0,0,0,5,0,0,0,0]`],[[[[4,0],[4,0],[3,1],[3,4],[1,1],[2,1],[2,1],[2,1],[2,1],[4,0],[1,6],[1,2],[1,4],[3,6],[4,0],[2,4],[1,7]]],`[0,0,1,2]`],[[[[4,0],[4,0],[1,5],[3,7],[1,6],[1,3],[4,0],[1,2],[3,2],[4,0],[4,0],[1,5],[3,6],[3,5],[1,6],[4,0],[1,3],[4,0],[1,2]]],`[0,0,5,6,3,6,3]`]],seed:1154,speed:`#79091:14a43d2e`},answers:{java:`import java.util.*;

class Solution {
    static int[] tables(int[][] log) {
        int n = log.length, answers = 0;
        int[] row = new int[2 * n + 2], place = new int[50001];
        int front = n + 1, end = n + 1;
        for (int[] entry : log) {
            if (entry[0] == 4) answers++;
        }
        int[] result = new int[answers];
        answers = 0;
        for (int[] entry : log) {
            int action = entry[0], x = entry[1];
            if (action == 1) {
                row[end] = x;
                place[x] = end;
                end++;
            } else if (action == 2) {
                front--;
                row[front] = x;
                place[x] = front;
            } else if (action == 3) {
                place[x] = 0;
            } else {
                while (front < end && place[row[front]] != front) front++;
                if (front < end) {
                    result[answers] = row[front];
                    place[row[front]] = 0;
                    front++;
                }
                answers++;
            }
        }
        return result;
    }
}
`,pseudo:`function tables(log)
    n = length(log)
    answers = 0
    row = new array of 2 * n + 2 times 0
    place = new array of 50001 times 0
    front = n + 1
    end = n + 1
    for each entry in log
        if entry[0] == 4
            answers = answers + 1
    result = new array of answers times 0
    answers = 0
    for each entry in log
        action = entry[0]
        x = entry[1]
        if action == 1
            row[end] = x
            place[x] = end
            end = end + 1
        else if action == 2
            front = front - 1
            row[front] = x
            place[x] = front
        else if action == 3
            place[x] = 0
        else
            while front < end and place[row[front]] != front
                front = front + 1
            if front < end
                result[answers] = row[front]
                place[row[front]] = 0
                front = front + 1
            answers = answers + 1
    return result`,python:`from prelude import *


def tables(log):
    n = len(log)
    answers = 0
    row = [0] * (2 * n + 2)
    place = [0] * 50001
    front = n + 1
    end = n + 1
    for entry in log:
        if entry[0] == 4:
            answers += 1
    result = [0] * answers
    answers = 0
    for entry in log:
        action = entry[0]
        x = entry[1]
        if action == 1:
            row[end] = x
            place[x] = end
            end += 1
        elif action == 2:
            front -= 1
            row[front] = x
            place[x] = front
        elif action == 3:
            place[x] = 0
        else:
            while front < end and place[row[front]] != front:
                front += 1
            if front < end:
                result[answers] = row[front]
                place[row[front]] = 0
                front += 1
            answers += 1
    return result
`,cpp:`vector<int> tables(vector<vector<int>>& log) {
    int n = (int) log.size(), answers = 0;
    vector<int> row(2 * n + 2), place(50001);
    int front = n + 1, end = n + 1;
    for (auto& entry : log) {
        if (entry[0] == 4) answers++;
    }
    vector<int> result(answers);
    answers = 0;
    for (auto& entry : log) {
        int action = entry[0], x = entry[1];
        if (action == 1) {
            row[end] = x;
            place[x] = end;
            end++;
        } else if (action == 2) {
            front--;
            row[front] = x;
            place[x] = front;
        } else if (action == 3) {
            place[x] = 0;
        } else {
            while (front < end && place[row[front]] != front) front++;
            if (front < end) {
                result[answers] = row[front];
                place[row[front]] = 0;
                front++;
            }
            answers++;
        }
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Tables(int[][] log) {
        int n = log.Length, answers = 0;
        int[] row = new int[2 * n + 2], place = new int[50001];
        int front = n + 1, end = n + 1;
        foreach (int[] entry in log) {
            if (entry[0] == 4) answers++;
        }
        int[] result = new int[answers];
        answers = 0;
        foreach (int[] entry in log) {
            int action = entry[0], x = entry[1];
            if (action == 1) {
                row[end] = x;
                place[x] = end;
                end++;
            } else if (action == 2) {
                front--;
                row[front] = x;
                place[x] = front;
            } else if (action == 3) {
                place[x] = 0;
            } else {
                while (front < end && place[row[front]] != front) front++;
                if (front < end) {
                    result[answers] = row[front];
                    place[row[front]] = 0;
                    front++;
                }
                answers++;
            }
        }
        return result;
    }
}
`,c:`int* tables(int** log, int logSize, int* logColSize, int* returnSize) {
    int n = logSize, answers = 0;
    int* row = calloc(2 * n + 2, sizeof(int));
    int* place = calloc(50001, sizeof(int));
    int front = n + 1, end = n + 1;
    for (int i = 0; i < logSize; i++) {
        int* entry = log[i];
        if (entry[0] == 4) answers++;
    }
    int* result = calloc(answers, sizeof(int));
    answers = 0;
    for (int i = 0; i < logSize; i++) {
        int* entry = log[i];
        int action = entry[0], x = entry[1];
        if (action == 1) {
            row[end] = x;
            place[x] = end;
            end++;
        } else if (action == 2) {
            front--;
            row[front] = x;
            place[x] = front;
        } else if (action == 3) {
            place[x] = 0;
        } else {
            while (front < end && place[row[front]] != front) front++;
            if (front < end) {
                result[answers] = row[front];
                place[row[front]] = 0;
                front++;
            }
            answers++;
        }
    }
    *returnSize = answers;
    return result;
}
`}},n2155:{question:"On a shelf with n places, the places have the numbers 0 to n - 1. `book[i]` is the number of the book at the place i, and each number from 0 to n - 1 appears once. The book x belongs to the place x.\nThe librarian allows only some exchanges: `[a, b]` in `swaps` means that the books at the places a and b may be exchanged, as often as you like. Return how many books can stand at their right place at the same time, if you do your best.",limits:"- 1 to 50,000 books, 0 to 50,000 pairs in `swaps`",note:`The places 0, 1 and 3 are connected. The books there are 3, 0 and 2. The books 3 and 0 can get home, but the place 2 can’t be reached. The book 4 is already right.`,hints:[`If you can exchange a with b, and b with c, what can you do with the books at a, b and c?`,`You can bring them into any order. So places that are connected by exchanges form a group, and inside a group, everything is possible.`,`So the book at the place i can get home exactly if the places i and book[i] are in the same group.`],solution:`If the places a and b can be exchanged, and b and c too, then all orders of these three books are possible. This is true for every connected group of places: by exchanging neighbours again and again, each book can be brought to any place in the group. But a book can never leave its group. So the book at the place i can reach its home exactly if its home, the place book[i], is in the same group as i. Do the books disturb each other? No. In each group, all these books have different homes, so they can all be at home at the same time, and the other books fill the places that are left. So we only need the groups, and union-find gives them quickly. Then count the places i with the same leader for i and book[i]. The time is almost O(n + m) for m pairs, and the memory is O(n). We never need to know the exchanges themselves.`,tests:{sig:`int booksAtHome(int[] book, int[][] swaps)`,tests:[[[[3,0,1,2,4],[[0,1],[1,3]]],`3`],[[[1,0],[]],`0`],[[[0,3,4,5,1,2],[[0,1],[0,3]]],`2`],[[[0,1],[[0,1],[1,1],[1,0],[0,1]]],`2`],[[[3,2,0,1],[[2,0]]],`1`],[[[1,5,4,2,0,3],[[2,3],[4,0],[0,2],[5,1]]],`4`],[[[0],[[0,0],[0,0]]],`1`],[[[2,1,0],[[1,1],[1,1],[0,0]]],`1`],[[[0,1,2],[[1,2],[2,1],[0,2]]],`3`],[[[0,1,2,3,4],[[2,3],[4,1]]],`5`],[[[3,2,4,0,1],[[0,0],[0,1],[3,0],[1,4]]],`3`]],seed:1155,speed:`12926`},answers:{java:`import java.util.*;

class Solution {
    static int booksAtHome(int[] book, int[][] swaps) {
        int n = book.length, home = 0;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int[] s : swaps) parent[leader(parent, s[0])] = leader(parent, s[1]);
        for (int i = 0; i < n; i++) {
            if (leader(parent, i) == leader(parent, book[i])) home++;
        }
        return home;
    }

    static int leader(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function booksAtHome(book, swaps)
    n = length(book)
    home = 0
    parent = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
    for each s in swaps
        parent[leader(parent, s[0])] = leader(parent, s[1])
    for i from 0 to n - 1
        if leader(parent, i) == leader(parent, book[i])
            home = home + 1
    return home

function leader(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def books_at_home(book, swaps):
    n = len(book)
    home = 0
    parent = [0] * n
    for i in range(n):
        parent[i] = i
    for s in swaps:
        parent[leader(parent, s[0])] = leader(parent, s[1])
    for i in range(n):
        if leader(parent, i) == leader(parent, book[i]):
            home += 1
    return home


def leader(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int leader(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int booksAtHome(vector<int>& book, vector<vector<int>>& swaps) {
    int n = (int) book.size(), home = 0;
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    for (auto& s : swaps) parent[leader(parent, s[0])] = leader(parent, s[1]);
    for (int i = 0; i < n; i++) {
        if (leader(parent, i) == leader(parent, book[i])) home++;
    }
    return home;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BooksAtHome(int[] book, int[][] swaps) {
        int n = book.Length, home = 0;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        foreach (int[] s in swaps) parent[Leader(parent, s[0])] = Leader(parent, s[1]);
        for (int i = 0; i < n; i++) {
            if (Leader(parent, i) == Leader(parent, book[i])) home++;
        }
        return home;
    }

    static int Leader(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int leader(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int booksAtHome(int* book, int bookSize, int** swaps, int swapsSize, int* swapsColSize) {
    int n = bookSize, home = 0;
    int* parent = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int j = 0; j < swapsSize; j++) {
        int* s = swaps[j];
        parent[leader(parent, s[0])] = leader(parent, s[1]);
    }
    for (int i = 0; i < n; i++) {
        if (leader(parent, i) == leader(parent, book[i])) home++;
    }
    return home;
}
`}},n2156:JSON.parse('{"question":"You drive from the town 0 to the town n - 1. The road `[a, b, m]` connects a and b in both directions and takes m minutes.\\nIn each town, there is a traffic light. In the town i, it is green only at the minutes 0, `light[i]`, 2 × `light[i]` and so on, and you can **leave** the town only at such a minute. You start in the town 0 at the minute 0. Return the earliest minute at which you can arrive in the town n - 1, or -1 if it is impossible.","limits":"- 2 to 10,000 towns, 0 to 30,000 roads\\n- 1 <= light[i], m <= 10,000","note":"Over the town 1: arrive at 3, wait until 4, and arrive at 10. Over the town 2: arrive at 7, leave at once, and arrive at 9.","hints":["Without the lights, this is the normal shortest way. Is it still right to be in a town as early as possible?","Yes. If you arrive earlier, you can always wait, so you never leave later.","So use Dijkstra. When you leave a town, first round the time up to the next multiple of its light."],"solution":"Dijkstra always takes the town with the earliest arrival time and goes on from there. This works only if arriving earlier is never a disadvantage. Here this is true: if you arrive earlier, you can wait, and you leave at the same green light or at an earlier one. So we need only a small change. When we go on from a town, the time of leaving is the arrival time, rounded up to the next multiple of the light. Without floating point numbers, this is (time + light - 1) / light × light. The arrival in the next town is this time plus the minutes of the road. In the last town, nobody has to wait, because we only want to arrive. A way with more roads can be better, if its lights fit well. So a simple search by the number of roads is wrong. With m roads, the time is O(m log m), and the memory is O(n + m).","tests":{"sig":"int arrival(int[] light, int[][] roads)","tests":[[[[5,4,7,3],[[0,1,3],[1,3,6],[0,2,7],[2,3,2]]],"9"],[[[1,1],[]],"-1"],[[[7,7,1,9,1,9],[[4,5,8],[0,2,3],[2,4,3],[0,4,3],[4,1,6],[1,5,2],[3,2,7],[0,4,3]]],"11"],[[[2,3,7,6,3,4],[[0,4,2],[2,4,4]]],"-1"],[[[1,8,9,4,5],[[1,4,7]]],"-1"],[[[9,3,7],[[1,0,7],[0,1,2],[2,0,7],[0,1,4],[2,1,8],[2,0,4],[0,2,4]]],"4"],[[[7,4,2,6,7,7],[[2,3,2],[5,1,7],[0,2,4]]],"-1"],[[[1,7,4,5],[[1,0,4],[2,3,9],[3,1,4]]],"11"],[[[7,5],[[0,1,4],[1,0,8],[0,1,8],[0,1,7],[1,0,2],[0,1,9],[1,0,3]]],"2"],[[[4,4,1,5],[[1,3,2],[2,3,7],[3,1,3],[1,2,1],[3,2,6],[0,2,9],[1,0,6]]],"10"],[[[5,3,6,7],[[2,0,4],[0,1,3],[2,0,6],[0,3,3],[1,0,8],[3,2,2],[1,3,3],[2,3,8]]],"3"]],"seed":1156,"speed":"1846706"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int arrival(int[] light, int[][] roads) {\\n        int n = light.length, m = roads.length;\\n        int[] first = new int[n], other = new int[2 * m], best = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            best[i] = Integer.MAX_VALUE;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        heap.offer((long) 0);\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int town = (int) (top % n), now = (int) (top / n);\\n            if (town == n - 1) return now;\\n            if (now > best[town]) continue;\\n            int leave = (now + light[town] - 1) / light[town] * light[town];\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2], then = leave + roads[e / 2][2];\\n                if (then >= best[to]) continue;\\n                best[to] = then;\\n                heap.offer((long) then * n + to);\\n            }\\n        }\\n        return -1;\\n    }\\n}\\n","pseudo":"function arrival(light, roads)\\n    n = length(light)\\n    m = length(roads)\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    best = new array of n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        best[i] = infinity\\n    for e from 0 to 2 * m - 1\\n        from = roads[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    best[0] = 0\\n    heap = new min-heap\\n    heap.add(0)\\n    while heap is not empty\\n        top = heap.pop()\\n        town = top % n\\n        now = floor(top / n)\\n        if town == n - 1\\n            return now\\n        if now > best[town]\\n            continue\\n        leave = floor((now + light[town] - 1) / light[town]) * light[town]\\n        e = first[town]\\n        while e >= 0\\n            to = roads[floor(e / 2)][1 - e % 2]\\n            then = leave + roads[floor(e / 2)][2]\\n            if then >= best[to]\\n                e = other[e]\\n                continue\\n            best[to] = then\\n            heap.add(then * n + to)\\n            e = other[e]\\n    return -1","python":"from prelude import *\\n\\n\\ndef arrival(light, roads):\\n    n = len(light)\\n    m = len(roads)\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    best = [0] * n\\n    for i in range(n):\\n        first[i] = -1\\n        best[i] = float(\\"inf\\")\\n    for e in range(2 * m):\\n        from_ = roads[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    best[0] = 0\\n    heap = []\\n    heappush(heap, 0)\\n    while heap:\\n        top = heappop(heap)\\n        town = top % n\\n        now = top // n\\n        if town == n - 1:\\n            return now\\n        if now > best[town]:\\n            continue\\n        leave = ((now + light[town] - 1) // light[town]) * light[town]\\n        e = first[town]\\n        while e >= 0:\\n            to = roads[e // 2][1 - e % 2]\\n            then = leave + roads[e // 2][2]\\n            if then >= best[to]:\\n                e = other[e]\\n                continue\\n            best[to] = then\\n            heappush(heap, then * n + to)\\n            e = other[e]\\n    return -1\\n","cpp":"int arrival(vector<int>& light, vector<vector<int>>& roads) {\\n    int n = (int) light.size(), m = (int) roads.size();\\n    vector<int> first(n), other(2 * m), best(n);\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        best[i] = INT_MAX;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    heap.push((long long) 0);\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int town = (int) (top % n), now = (int) (top / n);\\n        if (town == n - 1) return now;\\n        if (now > best[town]) continue;\\n        int leave = (now + light[town] - 1) / light[town] * light[town];\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2], then = leave + roads[e / 2][2];\\n            if (then >= best[to]) continue;\\n            best[to] = then;\\n            heap.push((long long) then * n + to);\\n        }\\n    }\\n    return -1;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int Arrival(int[] light, int[][] roads) {\\n        int n = light.Length, m = roads.Length;\\n        int[] first = new int[n], other = new int[2 * m], best = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            best[i] = int.MaxValue;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        Heap heap = new Heap();\\n        heap.Add((long) 0);\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int town = (int) (top % n), now = (int) (top / n);\\n            if (town == n - 1) return now;\\n            if (now > best[town]) continue;\\n            int leave = (now + light[town] - 1) / light[town] * light[town];\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2], then = leave + roads[e / 2][2];\\n                if (then >= best[to]) continue;\\n                best[to] = then;\\n                heap.Add((long) then * n + to);\\n            }\\n        }\\n        return -1;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint arrival(int* light, int lightSize, int** roads, int roadsSize, int* roadsColSize) {\\n    int n = lightSize, m = roadsSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* best = calloc(n, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        best[i] = INT_MAX;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    Heap heap = {0};\\n    heap_add(&heap, (long long) 0, 0, 0);\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int town = (int) (top % n), now = (int) (top / n);\\n        if (town == n - 1) return now;\\n        if (now > best[town]) continue;\\n        int leave = (now + light[town] - 1) / light[town] * light[town];\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2], then = leave + roads[e / 2][2];\\n            if (then >= best[to]) continue;\\n            best[to] = then;\\n            heap_add(&heap, (long long) then * n + to, 0, 0);\\n        }\\n    }\\n    return -1;\\n}\\n"}}'),n2157:{question:"Over a baby’s bed hangs a mobile, which is a binary tree `root`. Each node is a toy with a weight in grams, and its children hang below it on the left and on the right. If a toy has two children, everything that hangs on the left side must weigh as much as everything on the right side. A single child hangs in the middle, so it is always fine.\nYou can only make toys heavier. Return the smallest number of grams that you must add in total, modulo 1,000,000,007.",limits:`- 1 to 50,000 toys
- 1 <= grams <= 1,000
- In the tests, the total weight at the end stays below 10^18.`,note:`Below the toy 2, the 3 must become 5. Then the left side weighs 2 + 5 + 5 = 12, but the right side only 9. So add 3 grams there. Together this is 5.`,hints:[`Begin at the bottom. If the two sides weigh l and r, how much must you add here?`,`The difference of l and r. But can you add it to the lighter side without destroying the balance inside it?`,`Yes: make the topmost toy of the lighter side heavier. Below it, nothing changes. So each node needs only the total weight of its two sides.`],solution:`Work from the bottom to the top. Suppose that both sides below a toy are already balanced inside, with as few added grams as possible. They weigh l and r. If l and r are different, the lighter side must become heavier by at least the difference. And exactly the difference is enough: add it to the topmost toy of the lighter side, because then nothing changes below this toy. So each toy with two children adds |l - r| grams, and after that, the whole part weighs its own grams + 2 × the larger side. A toy with one child adds nothing. Is it right to keep both sides as light as possible? Yes, because extra weight that is really needed can always be added later at the top. So one walk through the tree from the bottom is enough. The function returns the weight of a part, and the added grams are the weight at the end minus the weight at the beginning. This saves a second return value. The time is O(n), and the memory is O(h) for the open calls.`,tests:{sig:`int gramsToAdd(TreeNode root)`,tests:[[[[`4`,`2`,`9`,`3`,`5`]],`5`],[[[`7`,`1`]],`0`],[[[`1`,`null`,`8`,`5`,`7`,`9`,`9`,`null`,`6`,`9`]],`37`],[[[`2`,`3`,`5`]],`2`],[[[`6`,`null`,`8`,`null`,`8`,`8`,`null`,`null`,`9`,`8`,`7`,`8`]],`9`],[[[`2`]],`0`],[[[`8`,`1`,`7`,`5`,`null`,`2`]],`3`],[[[`5`,`null`,`4`,`9`,`null`,`null`,`3`,`2`,`4`,`null`,`6`,`5`,`null`,`null`,`null`,`null`,`6`,`1`]],`8`],[[[`4`,`9`]],`0`],[[[`7`,`null`,`4`]],`0`],[[[`5`,`9`,`2`,`7`,`2`,`4`]],`22`]],seed:1157,speed:`446047031`},answers:{java:`import java.util.*;

class Solution {
    static int gramsToAdd(TreeNode root) {
        return (int) ((balanced(root) - weight(root)) % 1000000007);
    }

    static long balanced(TreeNode toy) {
        if (toy == null) return 0;
        long left = balanced(toy.left), right = balanced(toy.right);
        if (toy.left == null || toy.right == null) return toy.val + left + right;
        return toy.val + 2 * Math.max(left, right);
    }

    static long weight(TreeNode toy) {
        if (toy == null) return 0;
        return toy.val + weight(toy.left) + weight(toy.right);
    }
}
`,pseudo:`function gramsToAdd(root)
    return (balanced(root) - weight(root)) % 1000000007

function balanced(toy)
    if toy is none
        return 0
    left = balanced(toy.left)
    right = balanced(toy.right)
    if toy.left is none or toy.right is none
        return toy.val + left + right
    return toy.val + 2 * max(left, right)

function weight(toy)
    if toy is none
        return 0
    return toy.val + weight(toy.left) + weight(toy.right)`,python:`from prelude import *


def grams_to_add(root):
    return (balanced(root) - weight(root)) % 1000000007


def balanced(toy):
    if toy is None:
        return 0
    left = balanced(toy.left)
    right = balanced(toy.right)
    if toy.left is None or toy.right is None:
        return toy.val + left + right
    return toy.val + 2 * max(left, right)


def weight(toy):
    if toy is None:
        return 0
    return toy.val + weight(toy.left) + weight(toy.right)
`,cpp:`long long balanced(TreeNode* toy) {
    if (toy == nullptr) return 0;
    long long left = balanced(toy->left), right = balanced(toy->right);
    if (toy->left == nullptr || toy->right == nullptr) return toy->val + left + right;
    return toy->val + 2 * max(left, right);
}

long long weight(TreeNode* toy) {
    if (toy == nullptr) return 0;
    return toy->val + weight(toy->left) + weight(toy->right);
}

int gramsToAdd(TreeNode* root) {
    return (int) ((balanced(root) - weight(root)) % 1000000007);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int GramsToAdd(TreeNode root) {
        return (int) ((Balanced(root) - Weight(root)) % 1000000007);
    }

    static long Balanced(TreeNode toy) {
        if (toy == null) return 0;
        long left = Balanced(toy.left), right = Balanced(toy.right);
        if (toy.left == null || toy.right == null) return toy.val + left + right;
        return toy.val + 2 * Math.Max(left, right);
    }

    static long Weight(TreeNode toy) {
        if (toy == null) return 0;
        return toy.val + Weight(toy.left) + Weight(toy.right);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long balanced(struct TreeNode* toy) {
    if (toy == NULL) return 0;
    long long left = balanced(toy->left), right = balanced(toy->right);
    if (toy->left == NULL || toy->right == NULL) return toy->val + left + right;
    return toy->val + 2 * max(left, right);
}

static long long weight(struct TreeNode* toy) {
    if (toy == NULL) return 0;
    return toy->val + weight(toy->left) + weight(toy->right);
}

int gramsToAdd(struct TreeNode* root) {
    return (int) ((balanced(root) - weight(root)) % 1000000007);
}
`}},n2158:JSON.parse('{"question":"A party is cancelled, and all `n` guests must know it. The pair `[a, b]` in `tells` means: when the guest a knows it, a tells it to b at once. But b doesn’t tell a, unless there is a pair for this too.\\nReturn the smallest number of guests that you must call yourself, so that at the end everybody knows it.","limits":"- 1 to 50,000 guests, 0 to 100,000 pairs","note":"Call 0, and then 1, 2 and 3 know it too. Nobody tells 4 and 5, so call them too.","hints":["You must call each guest to whom nobody tells it. Is this enough? Think about guests who tell each other in a circle.","In a circle, each one is told by somebody, but the news must come in from outside. How do you find a good guest to begin with?","Make a full depth-first search from every guest who wasn’t visited yet, and write down the order in which the guests are **finished**. The guest who is finished last can’t be reached from outside its own circle. So call in this order from the end."],"solution":"A guest to whom nobody tells it must be called. But this is not enough: in a circle such as 0 → 1 → 2 → 0, everybody is told by somebody, and we still need one call. So which guests are good for a call? Make a depth-first search over all guests, and write down each guest when it is finished, which means that all guests behind it are done. Now look at the list from the end. The guest who was finished last is a perfect choice. If some other guest x could tell it, but not the other way round, x would have been finished even later. So nobody outside its circle can tell it, and one call for this circle is really necessary. Call this guest, and mark everybody who gets to know it. Then go on backwards through the list: the next guest who doesn’t know it yet gets a call too, for the same reason. So we make two rounds of search over all guests, and count the calls in the second one. For the first round, the order of finishing is important, so we use our own stack with a pointer for each guest to its next pair. A deep recursion with 50,000 calls could crash. The time is O(n + m) for m pairs, and so is the memory.","tests":{"sig":"int calls(int n, int[][] tells)","tests":[[[6,[[0,1],[1,2],[2,0],[2,3],[4,3]]],"3"],[[3,[]],"3"],[[8,[[4,3],[4,0],[0,6],[6,1],[3,1],[7,2]]],"3"],[[1,[]],"1"],[[5,[[2,0],[3,2],[2,3],[4,1]]],"2"],[[6,[[0,4],[1,2]]],"4"],[[5,[[2,4],[3,4],[2,4],[1,0],[2,3],[1,0],[1,0],[3,4]]],"2"],[[6,[[4,1],[5,1],[3,2],[2,3],[2,3],[0,1]]],"4"],[[3,[[0,2],[0,2],[1,2],[0,1],[0,1],[2,1],[0,2]]],"1"],[[5,[[0,3]]],"4"],[[6,[[4,1],[0,5],[4,2],[2,5]]],"3"]],"seed":1158,"speed":"12424"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int calls(int n, int[][] tells) {\\n        int m = tells.length, done = 0, result = 0;\\n        int[] first = new int[n], other = new int[m], next = new int[n], stack = new int[n], finished = new int[n];\\n        boolean[] seen = new boolean[n], knows = new boolean[n];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < m; e++) {\\n            other[e] = first[tells[e][0]];\\n            first[tells[e][0]] = e;\\n        }\\n        for (int i = 0; i < n; i++) next[i] = first[i];\\n        for (int i = 0; i < n; i++) {\\n            if (seen[i]) continue;\\n            seen[i] = true;\\n            stack[0] = i;\\n            int size = 1;\\n            while (size > 0) {\\n                int now = stack[size - 1], e = next[now];\\n                if (e < 0) {\\n                    finished[done] = now;\\n                    done++;\\n                    size--;\\n                    continue;\\n                }\\n                next[now] = other[e];\\n                int to = tells[e][1];\\n                if (seen[to]) continue;\\n                seen[to] = true;\\n                stack[size] = to;\\n                size++;\\n            }\\n        }\\n        for (int i = n - 1; i >= 0; i--) {\\n            if (knows[finished[i]]) continue;\\n            result++;\\n            knows[finished[i]] = true;\\n            stack[0] = finished[i];\\n            int size = 1;\\n            while (size > 0) {\\n                size--;\\n                int now = stack[size];\\n                for (int e = first[now]; e >= 0; e = other[e]) {\\n                    int to = tells[e][1];\\n                    if (knows[to]) continue;\\n                    knows[to] = true;\\n                    stack[size] = to;\\n                    size++;\\n                }\\n            }\\n        }\\n        return result;\\n    }\\n}\\n","pseudo":"function calls(n, tells)\\n    m = length(tells)\\n    done = 0\\n    result = 0\\n    first = new array of n times 0\\n    other = new array of m times 0\\n    next = new array of n times 0\\n    stack = new array of n times 0\\n    finished = new array of n times 0\\n    seen = new array of n times false\\n    knows = new array of n times false\\n    for i from 0 to n - 1\\n        first[i] = -1\\n    for e from 0 to m - 1\\n        other[e] = first[tells[e][0]]\\n        first[tells[e][0]] = e\\n    for i from 0 to n - 1\\n        next[i] = first[i]\\n    for i from 0 to n - 1\\n        if seen[i]\\n            continue\\n        seen[i] = true\\n        stack[0] = i\\n        size = 1\\n        while size > 0\\n            now = stack[size - 1]\\n            e = next[now]\\n            if e < 0\\n                finished[done] = now\\n                done = done + 1\\n                size = size - 1\\n                continue\\n            next[now] = other[e]\\n            to = tells[e][1]\\n            if seen[to]\\n                continue\\n            seen[to] = true\\n            stack[size] = to\\n            size = size + 1\\n    for i from n - 1 down to 0\\n        if knows[finished[i]]\\n            continue\\n        result = result + 1\\n        knows[finished[i]] = true\\n        stack[0] = finished[i]\\n        size = 1\\n        while size > 0\\n            size = size - 1\\n            now = stack[size]\\n            e = first[now]\\n            while e >= 0\\n                to = tells[e][1]\\n                if knows[to]\\n                    e = other[e]\\n                    continue\\n                knows[to] = true\\n                stack[size] = to\\n                size = size + 1\\n                e = other[e]\\n    return result","python":"from prelude import *\\n\\n\\ndef calls(n, tells):\\n    m = len(tells)\\n    done = 0\\n    result = 0\\n    first = [0] * n\\n    other = [0] * m\\n    next_ = [0] * n\\n    stack = [0] * n\\n    finished = [0] * n\\n    seen = [False] * n\\n    knows = [False] * n\\n    for i in range(n):\\n        first[i] = -1\\n    for e in range(m):\\n        other[e] = first[tells[e][0]]\\n        first[tells[e][0]] = e\\n    for i in range(n):\\n        next_[i] = first[i]\\n    for i in range(n):\\n        if seen[i]:\\n            continue\\n        seen[i] = True\\n        stack[0] = i\\n        size = 1\\n        while size > 0:\\n            now = stack[size - 1]\\n            e = next_[now]\\n            if e < 0:\\n                finished[done] = now\\n                done += 1\\n                size -= 1\\n                continue\\n            next_[now] = other[e]\\n            to = tells[e][1]\\n            if seen[to]:\\n                continue\\n            seen[to] = True\\n            stack[size] = to\\n            size += 1\\n    for i in range(n - 1, -1, -1):\\n        if knows[finished[i]]:\\n            continue\\n        result += 1\\n        knows[finished[i]] = True\\n        stack[0] = finished[i]\\n        size = 1\\n        while size > 0:\\n            size -= 1\\n            now = stack[size]\\n            e = first[now]\\n            while e >= 0:\\n                to = tells[e][1]\\n                if knows[to]:\\n                    e = other[e]\\n                    continue\\n                knows[to] = True\\n                stack[size] = to\\n                size += 1\\n                e = other[e]\\n    return result\\n","cpp":"int calls(int n, vector<vector<int>>& tells) {\\n    int m = (int) tells.size(), done = 0, result = 0;\\n    vector<int> first(n), other(m), next(n), stack(n), finished(n);\\n    vector<bool> seen(n), knows(n);\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < m; e++) {\\n        other[e] = first[tells[e][0]];\\n        first[tells[e][0]] = e;\\n    }\\n    for (int i = 0; i < n; i++) next[i] = first[i];\\n    for (int i = 0; i < n; i++) {\\n        if (seen[i]) continue;\\n        seen[i] = true;\\n        stack[0] = i;\\n        int size = 1;\\n        while (size > 0) {\\n            int now = stack[size - 1], e = next[now];\\n            if (e < 0) {\\n                finished[done] = now;\\n                done++;\\n                size--;\\n                continue;\\n            }\\n            next[now] = other[e];\\n            int to = tells[e][1];\\n            if (seen[to]) continue;\\n            seen[to] = true;\\n            stack[size] = to;\\n            size++;\\n        }\\n    }\\n    for (int i = n - 1; i >= 0; i--) {\\n        if (knows[finished[i]]) continue;\\n        result++;\\n        knows[finished[i]] = true;\\n        stack[0] = finished[i];\\n        int size = 1;\\n        while (size > 0) {\\n            size--;\\n            int now = stack[size];\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = tells[e][1];\\n                if (knows[to]) continue;\\n                knows[to] = true;\\n                stack[size] = to;\\n                size++;\\n            }\\n        }\\n    }\\n    return result;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int Calls(int n, int[][] tells) {\\n        int m = tells.Length, done = 0, result = 0;\\n        int[] first = new int[n], other = new int[m], next = new int[n], stack = new int[n], finished = new int[n];\\n        bool[] seen = new bool[n], knows = new bool[n];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < m; e++) {\\n            other[e] = first[tells[e][0]];\\n            first[tells[e][0]] = e;\\n        }\\n        for (int i = 0; i < n; i++) next[i] = first[i];\\n        for (int i = 0; i < n; i++) {\\n            if (seen[i]) continue;\\n            seen[i] = true;\\n            stack[0] = i;\\n            int size = 1;\\n            while (size > 0) {\\n                int now = stack[size - 1], e = next[now];\\n                if (e < 0) {\\n                    finished[done] = now;\\n                    done++;\\n                    size--;\\n                    continue;\\n                }\\n                next[now] = other[e];\\n                int to = tells[e][1];\\n                if (seen[to]) continue;\\n                seen[to] = true;\\n                stack[size] = to;\\n                size++;\\n            }\\n        }\\n        for (int i = n - 1; i >= 0; i--) {\\n            if (knows[finished[i]]) continue;\\n            result++;\\n            knows[finished[i]] = true;\\n            stack[0] = finished[i];\\n            int size = 1;\\n            while (size > 0) {\\n                size--;\\n                int now = stack[size];\\n                for (int e = first[now]; e >= 0; e = other[e]) {\\n                    int to = tells[e][1];\\n                    if (knows[to]) continue;\\n                    knows[to] = true;\\n                    stack[size] = to;\\n                    size++;\\n                }\\n            }\\n        }\\n        return result;\\n    }\\n}\\n","c":"int calls(int n, int** tells, int tellsSize, int* tellsColSize) {\\n    int m = tellsSize, done = 0, result = 0;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(m, sizeof(int));\\n    int* next = calloc(n, sizeof(int));\\n    int* stack = calloc(n, sizeof(int));\\n    int* finished = calloc(n, sizeof(int));\\n    bool* seen = calloc(n, sizeof(bool));\\n    bool* knows = calloc(n, sizeof(bool));\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < m; e++) {\\n        other[e] = first[tells[e][0]];\\n        first[tells[e][0]] = e;\\n    }\\n    for (int i = 0; i < n; i++) next[i] = first[i];\\n    for (int i = 0; i < n; i++) {\\n        if (seen[i]) continue;\\n        seen[i] = true;\\n        stack[0] = i;\\n        int size = 1;\\n        while (size > 0) {\\n            int now = stack[size - 1], e = next[now];\\n            if (e < 0) {\\n                finished[done] = now;\\n                done++;\\n                size--;\\n                continue;\\n            }\\n            next[now] = other[e];\\n            int to = tells[e][1];\\n            if (seen[to]) continue;\\n            seen[to] = true;\\n            stack[size] = to;\\n            size++;\\n        }\\n    }\\n    for (int i = n - 1; i >= 0; i--) {\\n        if (knows[finished[i]]) continue;\\n        result++;\\n        knows[finished[i]] = true;\\n        stack[0] = finished[i];\\n        int size = 1;\\n        while (size > 0) {\\n            size--;\\n            int now = stack[size];\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = tells[e][1];\\n                if (knows[to]) continue;\\n                knows[to] = true;\\n                stack[size] = to;\\n                size++;\\n            }\\n        }\\n    }\\n    return result;\\n}\\n"}}'),n2159:{question:"You move to a new flat and pack things into boxes. The thing i weighs `weight[i]` kilos, and a box holds at most `limit` kilos. The pair `[a, b]` in `enemies` means that the things a and b must not be in the same box, such as a hammer and glasses.\nReturn the smallest number of boxes that you need. Each thing alone fits into a box.",limits:`- 1 to 13 things, 0 to 50 pairs
- 1 <= weight[i] <= limit <= 1,000,000`,note:`One way is 4 and 6 in the first box and 5 and 2 in the second one. The 3 may not be with the 5, and it doesn’t fit into the first box. So you need a third one.`,hints:[`With so few things, you can look at all sets of things. How can a set be one number?`,`Give each thing one bit. First find out for each set if it can be in one box.`,`boxes[set] = 1 + the best boxes[set without group], over all groups in the set that fit into one box. To save time, the group must always contain the first thing of the set.`],solution:`There are only 13 things, so there are at most 8,192 different sets, and each set can be written as a number with 13 bits. First find out which sets fit into one box: the sum of the weights must be at most the limit, and no pair of enemies may be inside. Then calculate boxes[set], the smallest number of boxes for exactly these things. One of the boxes contains the first thing of the set. So try all groups that contain this thing and fit into one box: 1 + boxes[set without the group]. The rest is a smaller number, so its value is ready if we go through the sets in growing order. All groups inside a set can be listed with a neat trick: part = (part - 1) & set gives the next smaller one. How much work is this? For each thing, there are three cases: not in the set, in the set but not in the group, or in both. So there are at most 3^n steps, which is about 1.6 million. The memory is O(2^n). Filling the boxes greedily, for example always with the heaviest thing first, can need more boxes than necessary.`,tests:{sig:`int fewestBoxes(int[] weight, int[][] enemies, int limit)`,tests:[[[[4,3,5,2,6],[[1,2],[0,3]],10],`3`],[[[1,1],[[0,1]],9],`2`],[[[2,7,3],[[2,1],[0,2],[0,1],[1,0]],12],`3`],[[[8,1,2,5,3],[[2,0],[1,3],[3,0]],19],`2`],[[[8,8,4],[[1,0],[0,2],[0,2],[1,0]],12],`2`],[[[8,7,9,6,5,2],[[0,1]],14],`3`],[[[9,6,3,5,1],[[4,0],[4,2],[4,1]],12],`3`],[[[5],[],13],`1`],[[[4],[],20],`1`],[[[104235,471042,102643,281504,461047,498230,363430,321400,138834,412739,466631,232111,372615],[[7,2],[6,10],[8,9],[1,9],[4,11],[4,6],[10,6],[5,3],[3,7],[5,10],[4,1],[9,11]],12],`13`],[[[218660,281123,311140,323566,337728,67187,75874,496364,175670,326788,381953,318715,479342],[[6,10],[1,12],[6,4],[0,1],[1,3],[6,4],[4,6],[0,6],[12,9],[7,2],[7,2],[3,12]],15],`13`]],seed:1159,speed:`5`},answers:{java:`import java.util.*;

class Solution {
    static int fewestBoxes(int[] weight, int[][] enemies, int limit) {
        int n = weight.length, all = 1 << n;
        boolean[] fits = new boolean[all];
        int[] boxes = new int[all];
        for (int s = 1; s < all; s++) {
            long sum = 0;
            for (int i = 0; i < n; i++) {
                if ((s >> i & 1) == 1) sum += weight[i];
            }
            fits[s] = sum <= limit;
            for (int[] e : enemies) {
                if ((s >> e[0] & 1) == 1 && (s >> e[1] & 1) == 1) fits[s] = false;
            }
        }
        for (int s = 1; s < all; s++) {
            int low = s & -s;
            boxes[s] = n;
            int part = s;
            while (part > 0) {
                if ((part & low) > 0 && fits[part]) boxes[s] = Math.min(boxes[s], 1 + boxes[s ^ part]);
                part = (part - 1) & s;
            }
        }
        return boxes[all - 1];
    }
}
`,pseudo:`function fewestBoxes(weight, enemies, limit)
    n = length(weight)
    all = 2^n
    fits = new array of all times false
    boxes = new array of all times 0
    for s from 1 to all - 1
        sum = 0
        for i from 0 to n - 1
            if (bit i of s) == 1
                sum = sum + weight[i]
        fits[s] = sum <= limit
        for each e in enemies
            if (bit e[0] of s) == 1 and (bit e[1] of s) == 1
                fits[s] = false
    for s from 1 to all - 1
        low = s AND -s
        boxes[s] = n
        part = s
        while part > 0
            if (part AND low) > 0 and fits[part]
                boxes[s] = min(boxes[s], 1 + boxes[s XOR part])
            part = (part - 1) AND s
    return boxes[all - 1]`,python:`from prelude import *


def fewest_boxes(weight, enemies, limit):
    n = len(weight)
    all_ = 2**n
    fits = [False] * all_
    boxes = [0] * all_
    for s in range(1, all_):
        total = 0
        for i in range(n):
            if ((s >> i & 1)) == 1:
                total += weight[i]
        fits[s] = total <= limit
        for e in enemies:
            if ((s >> e[0] & 1)) == 1 and ((s >> e[1] & 1)) == 1:
                fits[s] = False
    for s in range(1, all_):
        low = s & -s
        boxes[s] = n
        part = s
        while part > 0:
            if (part & low) > 0 and fits[part]:
                boxes[s] = min(boxes[s], 1 + boxes[s ^ part])
            part = (part - 1) & s
    return boxes[all_ - 1]
`,cpp:`int fewestBoxes(vector<int>& weight, vector<vector<int>>& enemies, int limit) {
    int n = (int) weight.size(), all = 1 << n;
    vector<bool> fits(all);
    vector<int> boxes(all);
    for (int s = 1; s < all; s++) {
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            if ((s >> i & 1) == 1) sum += weight[i];
        }
        fits[s] = sum <= limit;
        for (auto& e : enemies) {
            if ((s >> e[0] & 1) == 1 && (s >> e[1] & 1) == 1) fits[s] = false;
        }
    }
    for (int s = 1; s < all; s++) {
        int low = s & -s;
        boxes[s] = n;
        int part = s;
        while (part > 0) {
            if ((part & low) > 0 && fits[part]) boxes[s] = min(boxes[s], 1 + boxes[s ^ part]);
            part = (part - 1) & s;
        }
    }
    return boxes[all - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestBoxes(int[] weight, int[][] enemies, int limit) {
        int n = weight.Length, all = 1 << n;
        bool[] fits = new bool[all];
        int[] boxes = new int[all];
        for (int s = 1; s < all; s++) {
            long sum = 0;
            for (int i = 0; i < n; i++) {
                if ((s >> i & 1) == 1) sum += weight[i];
            }
            fits[s] = sum <= limit;
            foreach (int[] e in enemies) {
                if ((s >> e[0] & 1) == 1 && (s >> e[1] & 1) == 1) fits[s] = false;
            }
        }
        for (int s = 1; s < all; s++) {
            int low = s & -s;
            boxes[s] = n;
            int part = s;
            while (part > 0) {
                if ((part & low) > 0 && fits[part]) boxes[s] = Math.Min(boxes[s], 1 + boxes[s ^ part]);
                part = (part - 1) & s;
            }
        }
        return boxes[all - 1];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fewestBoxes(int* weight, int weightSize, int** enemies, int enemiesSize, int* enemiesColSize, int limit) {
    int n = weightSize, all = 1 << n;
    bool* fits = calloc(all, sizeof(bool));
    int* boxes = calloc(all, sizeof(int));
    for (int s = 1; s < all; s++) {
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            if ((s >> i & 1) == 1) sum += weight[i];
        }
        fits[s] = sum <= limit;
        for (int j = 0; j < enemiesSize; j++) {
            int* e = enemies[j];
            if ((s >> e[0] & 1) == 1 && (s >> e[1] & 1) == 1) fits[s] = false;
        }
    }
    for (int s = 1; s < all; s++) {
        int low = s & -s;
        boxes[s] = n;
        int part = s;
        while (part > 0) {
            if ((part & low) > 0 && fits[part]) boxes[s] = min(boxes[s], 1 + boxes[s ^ part]);
            part = (part - 1) & s;
        }
    }
    return boxes[all - 1];
}
`}},n2160:{question:"In old music, there is a game called crab: a melody is played, and later the same melody is played **backwards**. `notes[i]` is the note number i of a piece.\nFind the longest melody that appears somewhere in the piece and later appears backwards. The two parts must not share a note, but there can be other notes between them. Return its length, or 0 if there is none.",limits:`- 1 to 2,000 notes
- 1 <= notes[i] <= 100`,note:`The melody 1 2 3 9 appears first, and directly after it, 9 3 2 1 is the same melody backwards.`,hints:[`Look at the first note of the melody and at the last note of the backward part. What must be true?`,`They must be the same. Then go one step to the right with the first one and one step to the left with the other one, and compare again.`,`Let same[i][j] be the number of steps for which this works. It is 1 + same[i + 1][j - 1] if the notes are the same. To avoid sharing notes, the length can be at most half of the part from i to j.`],solution:`The first note of the melody at the place i is the last note of the backward part at the place j. The second note of the melody, at i + 1, must be the same as the note at j - 1, and so on. So we move from both ends towards each other. Let same[i][j] be how many steps in a row this works. If the notes at i and j are different, it is 0. Otherwise, it is 1 + same[i + 1][j - 1]. The two parts must not share a note. If they have the length L, the first one ends at i + L - 1 and the second one begins at j - L + 1. So 2 × L must be at most j - i + 1. If more steps match, we just take the largest length that is allowed, because the beginning of a good melody is a good melody too. The answer is the best over all pairs i < j. We calculate from large i to small i, and we need only the row i + 1, so one list is enough if we go through j from right to left. The time is O(n²), which is about 2 million steps, and the memory is O(n). This is similar to a palindrome, but there may be other notes in the middle.`,tests:{sig:`int crabMelody(int[] notes)`,tests:[[[[5,1,2,3,9,9,3,2,1,4]],`4`],[[[7,8,9]],`0`],[[[2,3,1,1,3,1,1,4]],`2`],[[[1,1,2,2,2]],`1`],[[[2,1,1,1,2,2,2,2,2,2,1]],`4`],[[[4,2,2,3,1,1,2,4,4]],`2`],[[[2,3,1,3,1,1,3,3,1]],`2`],[[[3,1]],`0`],[[[1]],`0`],[[[3,3,2,4,3,1,3]],`1`],[[[1,2,2]],`1`]],seed:1160,speed:`700`},answers:{java:`import java.util.*;

class Solution {
    static int crabMelody(int[] notes) {
        int n = notes.length, best = 0;
        int[] same = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = n - 1; j > i; j--) {
                if (notes[i] == notes[j]) same[j + 1] = same[j] + 1;
                else same[j + 1] = 0;
                best = Math.max(best, Math.min(same[j + 1], (j - i + 1) / 2));
            }
        }
        return best;
    }
}
`,pseudo:`function crabMelody(notes)
    n = length(notes)
    best = 0
    same = new array of n + 1 times 0
    for i from n - 1 down to 0
        for j from n - 1 down to i + 1
            if notes[i] == notes[j]
                same[j + 1] = same[j] + 1
            else
                same[j + 1] = 0
            best = max(best, min(same[j + 1], floor((j - i + 1) / 2)))
    return best`,python:`from prelude import *


def crab_melody(notes):
    n = len(notes)
    best = 0
    same = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, i, -1):
            if notes[i] == notes[j]:
                same[j + 1] = same[j] + 1
            else:
                same[j + 1] = 0
            best = max(best, min(same[j + 1], ((j - i + 1) // 2)))
    return best
`,cpp:`int crabMelody(vector<int>& notes) {
    int n = (int) notes.size(), best = 0;
    vector<int> same(n + 1);
    for (int i = n - 1; i >= 0; i--) {
        for (int j = n - 1; j > i; j--) {
            if (notes[i] == notes[j]) same[j + 1] = same[j] + 1;
            else same[j + 1] = 0;
            best = max(best, min(same[j + 1], (j - i + 1) / 2));
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CrabMelody(int[] notes) {
        int n = notes.Length, best = 0;
        int[] same = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = n - 1; j > i; j--) {
                if (notes[i] == notes[j]) same[j + 1] = same[j] + 1;
                else same[j + 1] = 0;
                best = Math.Max(best, Math.Min(same[j + 1], (j - i + 1) / 2));
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int crabMelody(int* notes, int notesSize) {
    int n = notesSize, best = 0;
    int* same = calloc(n + 1, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        for (int j = n - 1; j > i; j--) {
            if (notes[i] == notes[j]) same[j + 1] = same[j] + 1;
            else same[j + 1] = 0;
            best = max(best, min(same[j + 1], (j - i + 1) / 2));
        }
    }
    return best;
}
`}}};export{e as default};