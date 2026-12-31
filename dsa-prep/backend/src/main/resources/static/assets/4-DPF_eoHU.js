var e={n1041:{question:"`rain[i]` is the rain on day i, in millimetres. A day is dry if it has no rain at all.\nMany people ask you about their holidays. `trips[j] = [first, last]` are the first and the last day of a holiday, and both days count.\nReturn a list with the number of dry days in each holiday.",limits:`- 1 to 100,000 days, rain from 0 to 500
- 1 to 100,000 holidays`,note:`Days 0 and 2 are dry, so the first holiday has 2 dry days. The second one has the dry days 2, 3 and 5. Day 4 is not dry.`,hints:[`The amount of rain is not important. What do you really want to add up?`,`Count 1 for a dry day and 0 for a wet day, and keep a running total.`,`The answer for a holiday is one subtraction.`],solution:`Turn each day into a number: 1 if it is dry, and 0 if not. Build the running totals of these numbers, with a 0 in front. A holiday from first to last has p[last + 1] - p[first] dry days. Preparing takes O(n), and each holiday takes O(1). The memory is O(n).`,tests:{sig:`int[] dryDays(int[] rain, int[][] trips)`,tests:[[[[0,4,0,0,12,0],[[0,2],[2,5],[4,4]]],`[2,3,0]`],[[[3],[[0,0]]],`[0]`],[[[0],[[0,0]]],`[1]`],[[[0,3,0],[[1,2],[0,1],[0,1]]],`[1,1,1]`],[[[1,0,0,3,2],[[1,4],[1,2],[0,3],[3,4]]],`[2,2,2,0]`],[[[0,0,0,0,1,0],[[3,5],[1,4],[3,5],[1,4]]],`[2,3,2,3]`],[[[4,0,0,0,0,0,0,1],[[1,5],[1,6],[2,7],[1,5]]],`[5,6,5,5]`],[[[0,1,2,1,0,0,0,4,1,0],[[1,6],[2,4],[0,0],[2,8]]],`[3,1,1,3]`],[[[3,4,0,2,1,0,3,2,4,0,1,1],[[2,6],[0,4],[1,1],[3,11]]],`[2,1,0,2]`],[[[3,3,4,0,0,0,0,1,0,2,0,4,4,0],[[11,12],[3,4],[9,13],[2,11]]],`[0,2,2,6]`],[[[0,2,1,0,1,0,2,3,1,3,0,2,3,0,0,0],[[8,8],[1,14],[6,9],[1,12]]],`[0,5,0,3]`]],seed:41,speed:`#560144:11525d8d`},answers:{java:`import java.util.*;

class Solution {
    static int[] dryDays(int[] rain, int[][] trips) {
        int[] dry = new int[rain.length + 1];
        for (int i = 0; i < rain.length; i++) {
            dry[i + 1] = dry[i] + (rain[i] == 0 ? 1 : 0);
        }
        int[] answer = new int[trips.length];
        for (int j = 0; j < trips.length; j++) {
            answer[j] = dry[trips[j][1] + 1] - dry[trips[j][0]];
        }
        return answer;
    }
}
`,pseudo:`function dryDays(rain, trips)
    dry = new array of length(rain) + 1 times 0
    for i from 0 to length(rain) - 1
        dry[i + 1] = dry[i] + (1 if rain[i] == 0 else 0)
    answer = new array of length(trips) times 0
    for j from 0 to length(trips) - 1
        answer[j] = dry[trips[j][1] + 1] - dry[trips[j][0]]
    return answer`,python:`from prelude import *


def dry_days(rain, trips):
    dry = [0] * (len(rain) + 1)
    for i in range(len(rain)):
        dry[i + 1] = dry[i] + (1 if rain[i] == 0 else 0)
    answer = [0] * len(trips)
    for j in range(len(trips)):
        answer[j] = dry[trips[j][1] + 1] - dry[trips[j][0]]
    return answer
`,cpp:`vector<int> dryDays(vector<int>& rain, vector<vector<int>>& trips) {
    vector<int> dry((int) rain.size() + 1);
    for (int i = 0; i < (int) rain.size(); i++) {
        dry[i + 1] = dry[i] + (rain[i] == 0 ? 1 : 0);
    }
    vector<int> answer((int) trips.size());
    for (int j = 0; j < (int) trips.size(); j++) {
        answer[j] = dry[trips[j][1] + 1] - dry[trips[j][0]];
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] DryDays(int[] rain, int[][] trips) {
        int[] dry = new int[rain.Length + 1];
        for (int i = 0; i < rain.Length; i++) {
            dry[i + 1] = dry[i] + (rain[i] == 0 ? 1 : 0);
        }
        int[] answer = new int[trips.Length];
        for (int j = 0; j < trips.Length; j++) {
            answer[j] = dry[trips[j][1] + 1] - dry[trips[j][0]];
        }
        return answer;
    }
}
`,c:`int* dryDays(int* rain, int rainSize, int** trips, int tripsSize, int* tripsColSize, int* returnSize) {
    int* dry = calloc(rainSize + 1, sizeof(int));
    for (int i = 0; i < rainSize; i++) {
        dry[i + 1] = dry[i] + (rain[i] == 0 ? 1 : 0);
    }
    int* answer = calloc(tripsSize, sizeof(int));
    for (int j = 0; j < tripsSize; j++) {
        answer[j] = dry[trips[j][1] + 1] - dry[trips[j][0]];
    }
    *returnSize = tripsSize;
    return answer;
}
`}},n1042:{question:"A museum has many rooms along one long corridor. `gap[i]` is the number of steps between room i and room i + 1. So there is one more room than there are gaps.\nEach night the guard gets a list `route` with the rooms to check, in this order. The guard starts in the first room of the list, and walks to the next one each time. Sometimes this is forward, and sometimes it is back.\nReturn the number of steps that the guard walks.",limits:`- 1 to 100,000 gaps, each from 1 to 1,000
- 1 to 100,000 rooms in the route`,note:`From room 0 to 3: 4 + 1 + 7 = 12 steps. Back to room 1: 7 + 1 = 8 steps. Then to room 4: 1 + 7 + 2 = 10 steps. Together 30.`,hints:[`How far is each room from room 0? Can you prepare this once?`,`The way between two rooms is the difference of their places.`,`The guard can walk back. So take the difference without its sign.`],solution:`Find the place of each room: the number of steps from room 0. This is a running total of the gaps. The way from room a to room b is the difference of their places, without the sign. Add these ways up. Use a 64-bit number for the sum. Time O(n + m) for n gaps and m rooms in the route, memory O(n).`,tests:{sig:`long guardSteps(int[] gap, int[] route)`,tests:[[[[4,1,7,2],[0,3,1,4]],`30`],[[[5],[1]],`0`],[[[1],[1]],`0`],[[[3,2,2],[1,3]],`4`],[[[3,1,2,3,4],[0,1]],`3`],[[[1,3,3,2,3,5],[0,1]],`1`],[[[1,1,4,1,3,4,1,2],[6]],`0`],[[[6,7,1,2,6,6,3,2,6,4],[3,10,3,6]],`72`],[[[2,3,5,9,4,6,10,1,7,5,3,6],[7,0,9,4,12,10,12,1,5,5,5,6]],`260`],[[[3,4,5,1,12,1,8,9,5,12,2,7,8,10],[9,0,0,5]],`73`],[[[9,5,7,9,6,6,2,9,4,7,6,3,8,8,8,14],[5,10]],`28`]],seed:42,speed:`1669888299144`},answers:{java:`import java.util.*;

class Solution {
    static long guardSteps(int[] gap, int[] route) {
        int[] place = new int[gap.length + 1];
        for (int i = 0; i < gap.length; i++) {
            place[i + 1] = place[i] + gap[i];
        }
        long steps = 0;
        for (int j = 1; j < route.length; j++) {
            steps += Math.abs(place[route[j]] - place[route[j - 1]]);
        }
        return steps;
    }
}
`,pseudo:`function guardSteps(gap, route)
    place = new array of length(gap) + 1 times 0
    for i from 0 to length(gap) - 1
        place[i + 1] = place[i] + gap[i]
    steps = 0
    for j from 1 to length(route) - 1
        steps = steps + abs(place[route[j]] - place[route[j - 1]])
    return steps`,python:`from prelude import *


def guard_steps(gap, route):
    place = [0] * (len(gap) + 1)
    for i in range(len(gap)):
        place[i + 1] = place[i] + gap[i]
    steps = 0
    for j in range(1, len(route)):
        steps += abs(place[route[j]] - place[route[j - 1]])
    return steps
`,cpp:`long long guardSteps(vector<int>& gap, vector<int>& route) {
    vector<int> place((int) gap.size() + 1);
    for (int i = 0; i < (int) gap.size(); i++) {
        place[i + 1] = place[i] + gap[i];
    }
    long long steps = 0;
    for (int j = 1; j < (int) route.size(); j++) {
        steps += abs(place[route[j]] - place[route[j - 1]]);
    }
    return steps;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long GuardSteps(int[] gap, int[] route) {
        int[] place = new int[gap.Length + 1];
        for (int i = 0; i < gap.Length; i++) {
            place[i + 1] = place[i] + gap[i];
        }
        long steps = 0;
        for (int j = 1; j < route.Length; j++) {
            steps += Math.Abs(place[route[j]] - place[route[j - 1]]);
        }
        return steps;
    }
}
`,c:`long long guardSteps(int* gap, int gapSize, int* route, int routeSize) {
    int* place = calloc(gapSize + 1, sizeof(int));
    for (int i = 0; i < gapSize; i++) {
        place[i + 1] = place[i] + gap[i];
    }
    long long steps = 0;
    for (int j = 1; j < routeSize; j++) {
        steps += abs(place[route[j]] - place[route[j - 1]]);
    }
    return steps;
}
`}},n1043:{question:"Ana and Ben work in a café. `tips[i]` is the tip on day i. In a period from day `first` to day `last`, they take turns: Ana works on the first day of the period, Ben on the second, Ana on the third, and so on.\n`periods[j] = [first, last]`, and both days count. Return a list with one number for each period: the tips of Ana minus the tips of Ben.",limits:`- 1 to 100,000 days, tips from 0 to 10,000
- 1 to 100,000 periods`,note:`In the first period, Ana gets 5 + 8 = 13 and Ben gets 2 + 1 = 3. The difference is 10. In the second period, Ana starts on day 1: 2 + 1 = 3, and Ben gets 8. The difference is -5.`,hints:[`Imagine that all periods start on day 0. Which sign does each day get?`,`Build a running total with the signs plus, minus, plus, minus.`,`What changes when a period starts on an odd day? Look at the signs of all its days.`],solution:`Give the even days a plus and the odd days a minus, and build the running totals of these numbers. For a period, take p[last + 1] - p[first]. If the first day is even, this is the answer. If it is odd, all signs in the period are the wrong way round, so turn the sign of the result. Preparing takes O(n), and each period O(1). Memory O(n).`,tests:{sig:`int[] differences(int[] tips, int[][] periods)`,tests:[[[[5,2,8,1,4],[[0,3],[1,3],[2,2]]],`[10,-5,8]`],[[[7,7],[[0,1]]],`[0]`],[[[2],[[0,0]]],`[2]`],[[[3,2,2],[[1,1],[1,2],[0,2]]],`[2,0,3]`],[[[0,1,0,0,3],[[0,1],[3,4],[1,3],[3,3]]],`[-1,-3,1,0]`],[[[5,4,0,0,0,0],[[3,3],[2,4],[3,3],[0,5]]],`[0,0,0,1]`],[[[6,5,0,2,2,3,6,6],[[7,7],[1,4],[0,5],[0,7]]],`[6,5,-2,-2]`],[[[5,7,3,7,8,7,6,8,6,1],[[0,1],[5,9],[4,5],[1,8]]],`[-2,4,1,6]`],[[[9,1,5,8,6,9,2,6,3,1,10,5],[[6,7],[2,4],[7,9],[6,8]]],`[-4,3,4,-1]`],[[[5,1,6,4,10,1,3,3,5,9,1,12,1,11],[[5,11],[10,11],[0,2],[9,12]]],`[16,-11,10,19]`],[[[13,11,12,7,11,3,11,8,10,9,8,8,15,9,6,4],[[2,12],[8,9],[10,10],[9,10]]],`[32,1,8,1]`]],seed:43,speed:`#764081:99c40eb2`},answers:{java:`import java.util.*;

class Solution {
    static int[] differences(int[] tips, int[][] periods) {
        int[] p = new int[tips.length + 1];
        for (int i = 0; i < tips.length; i++) {
            p[i + 1] = i % 2 == 0 ? p[i] + tips[i] : p[i] - tips[i];
        }
        int[] answer = new int[periods.length];
        for (int j = 0; j < periods.length; j++) {
            int first = periods[j][0], last = periods[j][1];
            int sum = p[last + 1] - p[first];
            answer[j] = first % 2 == 0 ? sum : -sum;
        }
        return answer;
    }
}
`,pseudo:`function differences(tips, periods)
    p = new array of length(tips) + 1 times 0
    for i from 0 to length(tips) - 1
        p[i + 1] = p[i] + tips[i] if i % 2 == 0 else p[i] - tips[i]
    answer = new array of length(periods) times 0
    for j from 0 to length(periods) - 1
        first = periods[j][0]
        last = periods[j][1]
        sum = p[last + 1] - p[first]
        answer[j] = sum if first % 2 == 0 else -sum
    return answer`,python:`from prelude import *


def differences(tips, periods):
    p = [0] * (len(tips) + 1)
    for i in range(len(tips)):
        p[i + 1] = p[i] + tips[i] if i % 2 == 0 else p[i] - tips[i]
    answer = [0] * len(periods)
    for j in range(len(periods)):
        first = periods[j][0]
        last = periods[j][1]
        total = p[last + 1] - p[first]
        answer[j] = total if first % 2 == 0 else -total
    return answer
`,cpp:`vector<int> differences(vector<int>& tips, vector<vector<int>>& periods) {
    vector<int> p((int) tips.size() + 1);
    for (int i = 0; i < (int) tips.size(); i++) {
        p[i + 1] = i % 2 == 0 ? p[i] + tips[i] : p[i] - tips[i];
    }
    vector<int> answer((int) periods.size());
    for (int j = 0; j < (int) periods.size(); j++) {
        int first = periods[j][0], last = periods[j][1];
        int sum = p[last + 1] - p[first];
        answer[j] = first % 2 == 0 ? sum : -sum;
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Differences(int[] tips, int[][] periods) {
        int[] p = new int[tips.Length + 1];
        for (int i = 0; i < tips.Length; i++) {
            p[i + 1] = i % 2 == 0 ? p[i] + tips[i] : p[i] - tips[i];
        }
        int[] answer = new int[periods.Length];
        for (int j = 0; j < periods.Length; j++) {
            int first = periods[j][0], last = periods[j][1];
            int sum = p[last + 1] - p[first];
            answer[j] = first % 2 == 0 ? sum : -sum;
        }
        return answer;
    }
}
`,c:`int* differences(int* tips, int tipsSize, int** periods, int periodsSize, int* periodsColSize, int* returnSize) {
    int* p = calloc(tipsSize + 1, sizeof(int));
    for (int i = 0; i < tipsSize; i++) {
        p[i + 1] = i % 2 == 0 ? p[i] + tips[i] : p[i] - tips[i];
    }
    int* answer = calloc(periodsSize, sizeof(int));
    for (int j = 0; j < periodsSize; j++) {
        int first = periods[j][0], last = periods[j][1];
        int sum = p[last + 1] - p[first];
        answer[j] = first % 2 == 0 ? sum : -sum;
    }
    *returnSize = periodsSize;
    return answer;
}
`}},n1044:{question:"In a ball game, `points[i]` tells what happens in minute i. A positive number is points for the home team. A negative number is points for the guests. 0 means that nobody scores.\n`whistle[i]` is 1 if the referee blows the whistle at the start of minute i, and 0 if not.\nA stretch of one or more minutes is level if it starts with a whistle, and both teams score equally many points in it. Return the number of level stretches.",limits:`- 1 to 100,000 minutes, points from -10 to 10`,note:`From minute 0, these stretches are level: 2 -2, then 2 -2 0, and then all five minutes. From minute 2, they are: 0, and 0 3 -3. That makes five.`,hints:[`When is a stretch level? Say it with its sum.`,`The sum of a stretch is 0 when the total before it is equal to the total at its end.`,`Which totals may go into the map? Only those before a minute with a whistle.`],solution:`A stretch is level when its sum is 0. That means the running total before its first minute is equal to the total after its last minute. Keep a map that counts the totals before each minute with a whistle. For minute i: first, if there is a whistle, add 1 to the counter of the current total. Then add points[i] to the total, and add the counter of the new total to the answer. The number of stretches can be larger than 2 billion, so use a 64-bit number. Time O(n), memory O(n).`,tests:{sig:`long levelStretches(int[] points, int[] whistle)`,tests:[[[[2,-2,0,3,-3],[1,0,1,0,0]],`5`],[[[1,1],[1,1]],`0`],[[[2],[1]],`0`],[[[-2,-2,0],[0,0,1]],`1`],[[[1,0,0,0,1],[1,1,0,0,1]],`3`],[[[0,0,0,-2,-2,2],[0,0,1,0,0,1]],`1`],[[[-1,-1,0,-2,0,2,2,0],[1,0,1,1,0,0,1,0]],`5`],[[[2,0,0,0,0,-2,0,1,0,-1],[1,0,1,1,1,0,0,0,0,0]],`9`],[[[-2,-1,1,-2,0,0,-2,-2,2,0,-2,1],[0,1,0,0,0,1,0,1,1,1,0,0]],`6`],[[[2,-2,0,-1,0,0,0,-2,0,-1,-1,1,1,-1],[0,1,1,0,0,1,1,0,1,1,0,1,0,0]],`7`],[[[-2,2,-1,1,-2,-2,0,2,-1,1,-2,-1,-1,1,2,-2],[1,0,1,1,0,1,0,1,0,0,1,1,1,0,0,1]],`8`]],seed:44,speed:`852894`},answers:{java:`import java.util.*;

class Solution {
    static long levelStretches(int[] points, int[] whistle) {
        Map<Integer, Integer> starts = new HashMap<>();
        int total = 0;
        long level = 0;
        for (int i = 0; i < points.length; i++) {
            if (whistle[i] == 1) starts.merge(total, 1, Integer::sum);
            total += points[i];
            level += starts.getOrDefault(total, 0);
        }
        return level;
    }
}
`,pseudo:`function levelStretches(points, whistle)
    starts = new map
    total = 0
    level = 0
    for i from 0 to length(points) - 1
        if whistle[i] == 1
            starts[total] = (starts[total] or 0) + 1
        total = total + points[i]
        level = level + (starts[total] or 0)
    return level`,python:`from prelude import *


def level_stretches(points, whistle):
    starts = {}
    total = 0
    level = 0
    for i in range(len(points)):
        if whistle[i] == 1:
            starts[total] = starts.get(total, 0) + 1
        total += points[i]
        level += starts.get(total, 0)
    return level
`,cpp:`long long levelStretches(vector<int>& points, vector<int>& whistle) {
    unordered_map<int, int> starts;
    int total = 0;
    long long level = 0;
    for (int i = 0; i < (int) points.size(); i++) {
        if (whistle[i] == 1) ++starts[total];
        total += points[i];
        level += starts[total];
    }
    return level;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LevelStretches(int[] points, int[] whistle) {
        Dictionary<int, int> starts = new Dictionary<int, int>();
        int total = 0;
        long level = 0;
        for (int i = 0; i < points.Length; i++) {
            if (whistle[i] == 1) starts[total] = Get(starts, total) + 1;
            total += points[i];
            level += Get(starts, total);
        }
        return level;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

long long levelStretches(int* points, int pointsSize, int* whistle, int whistleSize) {
    Map starts = {0};
    int total = 0;
    long long level = 0;
    for (int i = 0; i < pointsSize; i++) {
        if (whistle[i] == 1) map_add(&starts, total, 1);
        total += points[i];
        level += map_get(&starts, total);
    }
    return level;
}
`}}};export{e as default};