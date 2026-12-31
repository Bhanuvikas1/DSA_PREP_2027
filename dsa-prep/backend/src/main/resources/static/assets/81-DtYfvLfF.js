var e={n1811:{question:"A park has n places, and paths connect them like a tree. Place 0 is the gate. Each other place i has one path to the place `parent[i]`, which is nearer to the gate, and parent[i] is always smaller than i. For the gate, parent[0] is -1. A lamp at place i costs `cost[i]`, and it lights all paths that begin at this place.\nEach path needs a lamp at one of its two ends at least. Return the lowest price.",limits:`- 1 to 100,000 places, 1 <= cost[i] <= 1,000`,note:`Lamps at the places 1 and 2 cost 3 + 4 = 7. They light the paths 0-1, 1-3, 1-4 and 0-2. In the second example, there is no path.`,hints:[`For one place, there are two possibilities: a lamp or no lamp.`,`If a place has no lamp, what must be true for all its children?`,`So return two answers for each place: the lowest price for everything below it, with a lamp here and without one.`],solution:`For each place, compute two prices for the whole part of the tree below it: with a lamp here, and without one. Without a lamp, each child must have a lamp, because the path between them needs light. So add the "with" prices of all children. With a lamp, each child can do what is cheaper. Add its own cost too. The parent always has a smaller number. So go from the last place to the first one: then all children are done before their parent, and we don’t need recursion. The answer is the smaller one of both prices of the gate. Time O(n), memory O(n).`,tests:{sig:`int cheapestLamps(int[] parent, int[] cost)`,tests:[[[[-1,0,0,1,1],[5,3,4,2,9]],`7`],[[[-1],[6]],`0`],[[[-1,0,0,2],[6,8,2,7]],`8`],[[[-1,0],[3,3]],`3`],[[[-1,0,0,1,2],[4,4,8,6,2]],`10`],[[[-1,0,0,1,3,3],[3,5,5,5,2,6]],`8`],[[[-1,0],[8,8]],`8`],[[[-1,0,0,1],[1,7,6,8]],`8`],[[[-1,0,1,1,3,3,4],[3,2,5,8,3,3,9]],`8`],[[[-1,0,1,0,1,2,2,4],[1,6,4,2,4,5,2,3]],`9`],[[[-1,0,0,1],[1,3,7,4]],`4`]],seed:811,speed:`9015672`},answers:{java:`import java.util.*;

class Solution {
    static int cheapestLamps(int[] parent, int[] cost) {
        int n = parent.length;
        int[] lamp = new int[n];
        int[] dark = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            lamp[i] += cost[i];
            if (i == 0) break;
            int p = parent[i];
            dark[p] += lamp[i];
            lamp[p] += Math.min(lamp[i], dark[i]);
        }
        return Math.min(lamp[0], dark[0]);
    }
}
`,pseudo:`function cheapestLamps(parent, cost)
    n = length(parent)
    lamp = new array of n times 0
    dark = new array of n times 0
    for i from n - 1 down to 0
        lamp[i] = lamp[i] + cost[i]
        if i == 0
            break
        p = parent[i]
        dark[p] = dark[p] + lamp[i]
        lamp[p] = lamp[p] + min(lamp[i], dark[i])
    return min(lamp[0], dark[0])`,python:`from prelude import *


def cheapest_lamps(parent, cost):
    n = len(parent)
    lamp = [0] * n
    dark = [0] * n
    for i in range(n - 1, -1, -1):
        lamp[i] += cost[i]
        if i == 0:
            break
        p = parent[i]
        dark[p] += lamp[i]
        lamp[p] += min(lamp[i], dark[i])
    return min(lamp[0], dark[0])
`,cpp:`int cheapestLamps(vector<int>& parent, vector<int>& cost) {
    int n = (int) parent.size();
    vector<int> lamp(n);
    vector<int> dark(n);
    for (int i = n - 1; i >= 0; i--) {
        lamp[i] += cost[i];
        if (i == 0) break;
        int p = parent[i];
        dark[p] += lamp[i];
        lamp[p] += min(lamp[i], dark[i]);
    }
    return min(lamp[0], dark[0]);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CheapestLamps(int[] parent, int[] cost) {
        int n = parent.Length;
        int[] lamp = new int[n];
        int[] dark = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            lamp[i] += cost[i];
            if (i == 0) break;
            int p = parent[i];
            dark[p] += lamp[i];
            lamp[p] += Math.Min(lamp[i], dark[i]);
        }
        return Math.Min(lamp[0], dark[0]);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int cheapestLamps(int* parent, int parentSize, int* cost, int costSize) {
    int n = parentSize;
    int* lamp = calloc(n, sizeof(int));
    int* dark = calloc(n, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        lamp[i] += cost[i];
        if (i == 0) break;
        int p = parent[i];
        dark[p] += lamp[i];
        lamp[p] += min(lamp[i], dark[i]);
    }
    return min(lamp[0], dark[0]);
}
`}},n1812:{question:"In a company, everybody except person 0 has exactly one boss. The boss of person i is `boss[i]`, and this number is always smaller than i. For person 0, boss[0] is -1. Today, people go to lunch in pairs. A pair is always a person and their own boss. Nobody can go to lunch two times. If person i goes with their boss, this is worth `joy[i]` points. The number joy[0] is not used.\nReturn the largest number of points for the whole company.",limits:`- 1 to 100,000 people, 0 <= joy[i] <= 1,000`,note:`Person 4 goes with boss 1 for 7, and person 2 goes with boss 0 for 5. That makes 12. If person 1 goes with boss 0 for 6, only person 5 with boss 2 can follow, and that makes 9.`,hints:[`Look at one person with all people below them. Two cases are important for their own boss. Which ones?`,`Is this person still free, or already in a pair with somebody below?`,`If a person goes with one of the people directly below, this one must be free, and all others can do what is best for them.`],solution:`For each person, compute two values for the whole part below them. Free: this person is in no pair with somebody below. Then each person directly below can do what is best, so add their best values. Best: this person may also go with one of the people directly below, person c. Then c must be free, so instead of the best value of c we get the free value of c plus joy[c]. Remember the largest gain of all c. The best value is free plus this gain, if it is larger than 0. Go from the last person to the first one, so that everybody below is done before the boss. Time O(n), memory O(n).`,tests:{sig:`int mostJoy(int[] boss, int[] joy)`,tests:[[[[-1,0,0,1,1,2],[0,6,5,4,7,3]],`12`],[[[-1,0],[0,8]],`8`],[[[-1,0,1,1,2,1],[1,3,7,4,3,3]],`7`],[[[-1,0],[3,8]],`8`],[[[-1,0,1,0],[2,9,8,8]],`16`],[[[-1,0],[5,9]],`9`],[[[-1,0,0,1,0,4,3,4,4],[2,5,3,3,8,6,9,9,7]],`23`],[[[-1,0,0,1,3,3],[6,5,1,4,0,8]],`13`],[[[-1,0,0,0,1,1],[5,7,1,6,4,0]],`10`],[[[-1,0,1],[2,7,2]],`7`],[[[-1,0,1],[1,4,7]],`7`]],seed:812,speed:`13134665`},answers:{java:`import java.util.*;

class Solution {
    static int mostJoy(int[] boss, int[] joy) {
        int n = boss.length;
        int[] free = new int[n];
        int[] gain = new int[n];
        for (int i = n - 1; i > 0; i--) {
            int best = free[i] + gain[i];
            int b = boss[i];
            free[b] += best;
            gain[b] = Math.max(gain[b], free[i] + joy[i] - best);
        }
        return free[0] + gain[0];
    }
}
`,pseudo:`function mostJoy(boss, joy)
    n = length(boss)
    free = new array of n times 0
    gain = new array of n times 0
    for i from n - 1 down to 1
        best = free[i] + gain[i]
        b = boss[i]
        free[b] = free[b] + best
        gain[b] = max(gain[b], free[i] + joy[i] - best)
    return free[0] + gain[0]`,python:`from prelude import *


def most_joy(boss, joy):
    n = len(boss)
    free = [0] * n
    gain = [0] * n
    for i in range(n - 1, 0, -1):
        best = free[i] + gain[i]
        b = boss[i]
        free[b] += best
        gain[b] = max(gain[b], free[i] + joy[i] - best)
    return free[0] + gain[0]
`,cpp:`int mostJoy(vector<int>& boss, vector<int>& joy) {
    int n = (int) boss.size();
    vector<int> free(n);
    vector<int> gain(n);
    for (int i = n - 1; i > 0; i--) {
        int best = free[i] + gain[i];
        int b = boss[i];
        free[b] += best;
        gain[b] = max(gain[b], free[i] + joy[i] - best);
    }
    return free[0] + gain[0];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostJoy(int[] boss, int[] joy) {
        int n = boss.Length;
        int[] free = new int[n];
        int[] gain = new int[n];
        for (int i = n - 1; i > 0; i--) {
            int best = free[i] + gain[i];
            int b = boss[i];
            free[b] += best;
            gain[b] = Math.Max(gain[b], free[i] + joy[i] - best);
        }
        return free[0] + gain[0];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostJoy(int* boss, int bossSize, int* joy, int joySize) {
    int n = bossSize;
    int* free = calloc(n, sizeof(int));
    int* gain = calloc(n, sizeof(int));
    for (int i = n - 1; i > 0; i--) {
        int best = free[i] + gain[i];
        int b = boss[i];
        free[b] += best;
        gain[b] = max(gain[b], free[i] + joy[i] - best);
    }
    return free[0] + gain[0];
}
`}},n1813:{question:"You start at home (place 0) and must visit all other places once, for example the bank, the post office and the bakery. `way[i][j]` is the number of minutes from place i to place j. Some errands need another one first: you can visit place i only after the place `first[i]`. If first[i] is 0, there is no such rule for it. You don’t have to go home at the end.\nReturn the smallest number of minutes, or -1 if the rules can’t be followed.",limits:`- 2 to 13 places, 0 <= way[i][j] <= 1,000, way[i][i] is 0`,note:`Place 1 must come after place 2. So go 0, 3, 2, 1: that is 4 + 1 + 3 = 8 minutes. In the second example, each errand waits for the other one.`,hints:[`After some errands, what must you know to go on? Not the order in which you did them.`,`Which places are done, and where you are now. For 13 places, there are not many such situations.`,`Write the set of places as one number, with one bit for each place. Let best(set, last) be the fewest minutes.`],solution:`What counts for the rest of the day is only which places are done, and where you are now. The order before is not important. Write the set of done places as a number: bit i is 1 if place i is done. Let best(set, last) be the fewest minutes for this situation. The start is the set with only place 0. From each situation, go to each place that is not done, if the place that must come first is done. Add the way. A larger set is always a larger number, so go through the sets from small to large. The answer is the smallest value for the full set. With n places, there are 2ⁿ × n situations with n next places each, so the time is O(2ⁿ × n²), and the memory is O(2ⁿ × n).`,tests:{sig:`int fewestMinutes(int[][] way, int[] first)`,tests:[[[[[0,2,9,4],[2,0,3,7],[9,3,0,1],[4,7,1,0]],[0,2,0,0]],`8`],[[[[0,1,1],[1,0,1],[1,1,0]],[0,2,1]],`-1`],[[[[0,2,5],[7,0,4],[4,1,0]],[0,0,0]],`6`],[[[[0,7,7,9],[7,0,4,7],[6,3,0,7],[3,4,5,0]],[0,2,0,0]],`17`],[[[[0,9],[4,0]],[0,0]],`9`],[[[[0,8],[1,0]],[0,0]],`8`],[[[[0,3,4,3],[5,0,7,1],[4,1,0,4],[1,3,9,0]],[0,0,0,0]],`6`],[[[[0,8],[8,0]],[0,0]],`8`],[[[[0,1],[9,0]],[0,0]],`1`],[[[[0,4],[4,0]],[0,0]],`4`],[[[[0,2,7,8],[8,0,1,5],[3,9,0,1],[4,2,8,0]],[0,0,0,0]],`4`]],seed:813,speed:`1354`},answers:{java:`import java.util.*;

class Solution {
    static int fewestMinutes(int[][] way, int[] first) {
        int n = way.length, full = (1 << n) - 1, none = 1000000000;
        int[][] best = new int[full + 1][n];
        for (int set = 0; set <= full; set++) {
            for (int i = 0; i < n; i++) best[set][i] = none;
        }
        best[1][0] = 0;
        for (int set = 1; set <= full; set++) {
            for (int last = 0; last < n; last++) {
                if (best[set][last] == none) continue;
                for (int next = 1; next < n; next++) {
                    if (((set >> next) & 1) == 1) continue;
                    if (((set >> first[next]) & 1) == 0) continue;
                    int more = set + (1 << next);
                    best[more][next] = Math.min(best[more][next], best[set][last] + way[last][next]);
                }
            }
        }
        int answer = none;
        for (int last = 0; last < n; last++) answer = Math.min(answer, best[full][last]);
        return answer == none ? -1 : answer;
    }
}
`,pseudo:`function fewestMinutes(way, first)
    n = length(way)
    full = 2^n - 1
    none = 1000000000
    best = new table of full + 1 by n, all 0
    for set from 0 to full
        for i from 0 to n - 1
            best[set][i] = none
    best[1][0] = 0
    for set from 1 to full
        for last from 0 to n - 1
            if best[set][last] == none
                continue
            for next from 1 to n - 1
                if (bit next of set) == 1
                    continue
                if (bit first[next] of set) == 0
                    continue
                more = set + 2^next
                best[more][next] = min(best[more][next], best[set][last] + way[last][next])
    answer = none
    for last from 0 to n - 1
        answer = min(answer, best[full][last])
    return -1 if answer == none else answer`,python:`from prelude import *


def fewest_minutes(way, first):
    n = len(way)
    full = 2**n - 1
    None_ = 1000000000
    best = [[0] * n for _ in range(full + 1)]
    for set_ in range(full + 1):
        for i in range(n):
            best[set_][i] = None_
    best[1][0] = 0
    for set_ in range(1, full + 1):
        for last in range(n):
            if best[set_][last] == None_:
                continue
            for next_ in range(1, n):
                if ((set_ >> next_ & 1)) == 1:
                    continue
                if ((set_ >> first[next_] & 1)) == 0:
                    continue
                more = set_ + 2**next_
                best[more][next_] = min(best[more][next_], best[set_][last] + way[last][next_])
    answer = None_
    for last in range(n):
        answer = min(answer, best[full][last])
    return -1 if answer == None_ else answer
`,cpp:`int fewestMinutes(vector<vector<int>>& way, vector<int>& first) {
    int n = (int) way.size(), full = (1 << n) - 1, none = 1000000000;
    vector<vector<int>> best(full + 1, vector<int>(n));
    for (int set = 0; set <= full; set++) {
        for (int i = 0; i < n; i++) best[set][i] = none;
    }
    best[1][0] = 0;
    for (int set = 1; set <= full; set++) {
        for (int last = 0; last < n; last++) {
            if (best[set][last] == none) continue;
            for (int next = 1; next < n; next++) {
                if (((set >> next) & 1) == 1) continue;
                if (((set >> first[next]) & 1) == 0) continue;
                int more = set + (1 << next);
                best[more][next] = min(best[more][next], best[set][last] + way[last][next]);
            }
        }
    }
    int answer = none;
    for (int last = 0; last < n; last++) answer = min(answer, best[full][last]);
    return answer == none ? -1 : answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestMinutes(int[][] way, int[] first) {
        int n = way.Length, full = (1 << n) - 1, none = 1000000000;
        int[][] best = Enumerable.Range(0, full + 1).Select(_ => new int[n]).ToArray();
        for (int set = 0; set <= full; set++) {
            for (int i = 0; i < n; i++) best[set][i] = none;
        }
        best[1][0] = 0;
        for (int set = 1; set <= full; set++) {
            for (int last = 0; last < n; last++) {
                if (best[set][last] == none) continue;
                for (int next = 1; next < n; next++) {
                    if (((set >> next) & 1) == 1) continue;
                    if (((set >> first[next]) & 1) == 0) continue;
                    int more = set + (1 << next);
                    best[more][next] = Math.Min(best[more][next], best[set][last] + way[last][next]);
                }
            }
        }
        int answer = none;
        for (int last = 0; last < n; last++) answer = Math.Min(answer, best[full][last]);
        return answer == none ? -1 : answer;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int fewestMinutes(int** way, int waySize, int* wayColSize, int* first, int firstSize) {
    int n = waySize, full = (1 << n) - 1, none = 1000000000;
    int** best = grid_int(full + 1, n);
    for (int set = 0; set <= full; set++) {
        for (int i = 0; i < n; i++) best[set][i] = none;
    }
    best[1][0] = 0;
    for (int set = 1; set <= full; set++) {
        for (int last = 0; last < n; last++) {
            if (best[set][last] == none) continue;
            for (int next = 1; next < n; next++) {
                if (((set >> next) & 1) == 1) continue;
                if (((set >> first[next]) & 1) == 0) continue;
                int more = set + (1 << next);
                best[more][next] = min(best[more][next], best[set][last] + way[last][next]);
            }
        }
    }
    int answer = none;
    for (int last = 0; last < n; last++) answer = min(answer, best[full][last]);
    return answer == none ? -1 : answer;
}
`}},n1814:{question:"n children go on a school trip and sleep in large rooms. Some of them argue all the time when they are together: `argue[i][j]` is 1 if the children i and j argue, and 0 if not. The table is the same in both directions. Two children who argue may not be in the same room. A room has space for as many children as you like.\nReturn the smallest number of rooms.",limits:`- 1 to 12 children`,note:`The children 0 and 2 can share a room, and 1 and 3 too. In the second example, everybody argues with everybody, so each child needs an own room.`,hints:[`With 12 children, there are only 4,096 groups. So you can look at each group.`,`First find out for each group if it is quiet: nobody in it argues.`,`Let rooms(group) be the smallest number for this group. One room takes a quiet part of it. What about the rest?`],solution:`Write each group of children as a number with one bit for each child. First, find all quiet groups: a group is quiet if the group without its first child is quiet and this child argues with nobody in it. Then let rooms(group) be the smallest number of rooms for this group. One of the rooms holds the first child of the group, together with some others. So try each quiet part of the group that holds this child. The rest needs rooms(rest), so this makes one more. Go through the groups from small to large, because the rest is always a smaller number. For n children, each child is in the part, in the rest, or not in the group, so the time is O(3ⁿ). The memory is O(2ⁿ).`,tests:{sig:`int fewestRooms(int[][] argue)`,tests:[[[[[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]]],`2`],[[[[0,1,1],[1,0,1],[1,1,0]]],`3`],[[[[0]]],`1`],[[[[0,0,1,1,1,0],[0,0,0,0,0,1],[1,0,0,0,0,0],[1,0,0,0,1,1],[1,0,0,1,0,0],[0,1,0,1,0,0]]],`3`],[[[[0,0,1,1,0],[0,0,1,0,0],[1,1,0,1,1],[1,0,1,0,1],[0,0,1,1,0]]],`3`],[[[[0,0,1,0,0],[0,0,0,0,1],[1,0,0,0,1],[0,0,0,0,0],[0,1,1,0,0]]],`2`],[[[[0,0,0,0,0,1],[0,0,0,0,1,0],[0,0,0,1,1,0],[0,0,1,0,1,1],[0,1,1,1,0,1],[1,0,0,1,1,0]]],`3`],[[[[0,1,1,1,0,1],[1,0,1,0,1,0],[1,1,0,1,0,1],[1,0,1,0,1,1],[0,1,0,1,0,1],[1,0,1,1,1,0]]],`4`],[[[[0,1,0],[1,0,1],[0,1,0]]],`2`],[[[[0,1,1],[1,0,0],[1,0,0]]],`2`],[[[[0,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,0]]],`2`]],seed:814,speed:`5`},answers:{java:`import java.util.*;

class Solution {
    static int fewestRooms(int[][] argue) {
        int n = argue.length, full = (1 << n) - 1;
        boolean[] quiet = new boolean[full + 1];
        int[] rooms = new int[full + 1];
        quiet[0] = true;
        for (int group = 1; group <= full; group++) {
            int child = 0;
            while (((group >> child) & 1) == 0) child++;
            int others = group - (1 << child);
            quiet[group] = quiet[others];
            for (int i = 0; i < n; i++) {
                if (((others >> i) & 1) == 1 && argue[child][i] == 1) quiet[group] = false;
            }
            rooms[group] = n;
            int part = group;
            while (part > 0) {
                if (quiet[part] && ((part >> child) & 1) == 1) {
                    rooms[group] = Math.min(rooms[group], rooms[group - part] + 1);
                }
                part = (part - 1) & group;
            }
        }
        return rooms[full];
    }
}
`,pseudo:`function fewestRooms(argue)
    n = length(argue)
    full = 2^n - 1
    quiet = new array of full + 1 times false
    rooms = new array of full + 1 times 0
    quiet[0] = true
    for group from 1 to full
        child = 0
        while (bit child of group) == 0
            child = child + 1
        others = group - 2^child
        quiet[group] = quiet[others]
        for i from 0 to n - 1
            if (bit i of others) == 1 and argue[child][i] == 1
                quiet[group] = false
        rooms[group] = n
        part = group
        while part > 0
            if quiet[part] and (bit child of part) == 1
                rooms[group] = min(rooms[group], rooms[group - part] + 1)
            part = (part - 1) AND group
    return rooms[full]`,python:`from prelude import *


def fewest_rooms(argue):
    n = len(argue)
    full = 2**n - 1
    quiet = [False] * (full + 1)
    rooms = [0] * (full + 1)
    quiet[0] = True
    for group in range(1, full + 1):
        child = 0
        while ((group >> child & 1)) == 0:
            child += 1
        others = group - 2**child
        quiet[group] = quiet[others]
        for i in range(n):
            if ((others >> i & 1)) == 1 and argue[child][i] == 1:
                quiet[group] = False
        rooms[group] = n
        part = group
        while part > 0:
            if quiet[part] and ((part >> child & 1)) == 1:
                rooms[group] = min(rooms[group], rooms[group - part] + 1)
            part = (part - 1) & group
    return rooms[full]
`,cpp:`int fewestRooms(vector<vector<int>>& argue) {
    int n = (int) argue.size(), full = (1 << n) - 1;
    vector<bool> quiet(full + 1);
    vector<int> rooms(full + 1);
    quiet[0] = true;
    for (int group = 1; group <= full; group++) {
        int child = 0;
        while (((group >> child) & 1) == 0) child++;
        int others = group - (1 << child);
        quiet[group] = quiet[others];
        for (int i = 0; i < n; i++) {
            if (((others >> i) & 1) == 1 && argue[child][i] == 1) quiet[group] = false;
        }
        rooms[group] = n;
        int part = group;
        while (part > 0) {
            if (quiet[part] && ((part >> child) & 1) == 1) {
                rooms[group] = min(rooms[group], rooms[group - part] + 1);
            }
            part = (part - 1) & group;
        }
    }
    return rooms[full];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestRooms(int[][] argue) {
        int n = argue.Length, full = (1 << n) - 1;
        bool[] quiet = new bool[full + 1];
        int[] rooms = new int[full + 1];
        quiet[0] = true;
        for (int group = 1; group <= full; group++) {
            int child = 0;
            while (((group >> child) & 1) == 0) child++;
            int others = group - (1 << child);
            quiet[group] = quiet[others];
            for (int i = 0; i < n; i++) {
                if (((others >> i) & 1) == 1 && argue[child][i] == 1) quiet[group] = false;
            }
            rooms[group] = n;
            int part = group;
            while (part > 0) {
                if (quiet[part] && ((part >> child) & 1) == 1) {
                    rooms[group] = Math.Min(rooms[group], rooms[group - part] + 1);
                }
                part = (part - 1) & group;
            }
        }
        return rooms[full];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fewestRooms(int** argue, int argueSize, int* argueColSize) {
    int n = argueSize, full = (1 << n) - 1;
    bool* quiet = calloc(full + 1, sizeof(bool));
    int* rooms = calloc(full + 1, sizeof(int));
    quiet[0] = true;
    for (int group = 1; group <= full; group++) {
        int child = 0;
        while (((group >> child) & 1) == 0) child++;
        int others = group - (1 << child);
        quiet[group] = quiet[others];
        for (int i = 0; i < n; i++) {
            if (((others >> i) & 1) == 1 && argue[child][i] == 1) quiet[group] = false;
        }
        rooms[group] = n;
        int part = group;
        while (part > 0) {
            if (quiet[part] && ((part >> child) & 1) == 1) {
                rooms[group] = min(rooms[group], rooms[group - part] + 1);
            }
            part = (part - 1) & group;
        }
    }
    return rooms[full];
}
`}}};export{e as default};