var e={n1471:{question:"A fence is `length` metres long. Several children paint it, and `painted[i]` = [from, to] is the part that child i has painted. The parts can overlap, and they are in no special order.\nReturn the length of the longest part of the fence, without a break, that has no paint.",limits:`- 1 <= length <= 1,000,000
- 1 to 50,000 painted parts, 0 <= from < to <= length`,note:`The paint covers 2 to 9 and 12 to 15. Without paint are 0 to 2, 9 to 12 and 15 to 20. The longest part has 5 metres.`,hints:[`In which order would you walk along the fence?`,`Sort the parts by their start. How far does the paint reach up to now?`,`If the next part starts behind this point, there is a hole. Don’t forget the end of the fence.`],solution:`Sort the painted parts by their start. Walk along the fence and remember how far the paint reaches so far, beginning with 0. If the next part starts behind this point, the hole between them has no paint, so compare it with the best one. Then move the point to the end of this part, if that is farther. At the end, also compare the rest up to the end of the fence. Time O(n log n) for the sorting, memory O(1) besides it.`,tests:{sig:`int longestUnpainted(int length, int[][] painted)`,tests:[[[20,[[12,15],[2,6],[4,9]]],`5`],[[5,[[0,5]]],`0`],[[13,[[11,13]]],`11`],[[33,[[14,15],[23,32]]],`14`],[[54,[[27,29],[39,41],[29,37]]],`27`],[[65,[[47,54],[30,31],[11,17]]],`16`],[[86,[[9,12],[59,66],[12,21],[24,31]]],`28`],[[108,[[49,55],[85,87],[26,33],[93,102],[74,77]]],`26`],[[130,[[27,30],[90,96],[0,6],[93,101],[110,117],[1,6]]],`60`],[[152,[[148,152],[88,91],[50,58],[17,21],[103,111],[78,84],[139,144]]],`29`],[[175,[[20,22],[47,55],[149,151],[142,145],[32,34],[168,171],[80,82],[113,115]]],`31`]],seed:471,speed:`175`},answers:{java:`import java.util.*;

class Solution {
    static int longestUnpainted(int length, int[][] painted) {
        Arrays.sort(painted, (a, b) -> Integer.compare(a[0], b[0]));
        int reach = 0, best = 0;
        for (int[] p : painted) {
            best = Math.max(best, p[0] - reach);
            reach = Math.max(reach, p[1]);
        }
        return Math.max(best, length - reach);
    }
}
`,pseudo:`function longestUnpainted(length, painted)
    sort painted by item[0]
    reach = 0
    best = 0
    for each p in painted
        best = max(best, p[0] - reach)
        reach = max(reach, p[1])
    return max(best, length - reach)`,python:`from prelude import *


def longest_unpainted(length, painted):
    painted.sort(key=lambda item: item[0])
    reach = 0
    best = 0
    for p in painted:
        best = max(best, p[0] - reach)
        reach = max(reach, p[1])
    return max(best, length - reach)
`,cpp:`int longestUnpainted(int length, vector<vector<int>>& painted) {
    sort(painted.begin(), painted.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int reach = 0, best = 0;
    for (auto& p : painted) {
        best = max(best, p[0] - reach);
        reach = max(reach, p[1]);
    }
    return max(best, length - reach);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestUnpainted(int length, int[][] painted) {
        Array.Sort(painted, (a, b) => a[0].CompareTo(b[0]));
        int reach = 0, best = 0;
        foreach (int[] p in painted) {
            best = Math.Max(best, p[0] - reach);
            reach = Math.Max(reach, p[1]);
        }
        return Math.Max(best, length - reach);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int longestUnpainted(int length, int** painted, int paintedSize, int* paintedColSize) {
    qsort(painted, paintedSize, sizeof(int*), by_first);
    int reach = 0, best = 0;
    for (int i = 0; i < paintedSize; i++) {
        int* p = painted[i];
        best = max(best, p[0] - reach);
        reach = max(reach, p[1]);
    }
    return max(best, length - reach);
}
`}},n1472:{question:"A family shares one bus card, so several rides can happen at the same time. `rides[i]` = [start, end] is ride i, and the rides are in no special order. Rides belong to the same trip if the break between them is short: a new ride belongs to the current trip if it starts at most `pause` minutes after everybody has arrived.\nReturn the length in minutes of the longest trip, from the first start to the last end.",limits:`- 1 to 50,000 rides, 0 <= start < end <= 1,000,000
- 0 <= pause <= 1,000`,note:`The rides 10 to 20, 12 to 28 and 23 to 30 make one trip from 10 to 30. The next ride starts 20 minutes later, so it is a new trip of 10 minutes.`,hints:[`This looks like merging. What is different from "they touch each other"?`,`Sort by the start. For the current trip, remember its start and its latest end.`,`A ride belongs to the trip if its start is not larger than the latest end + pause.`],solution:`Sort the rides by their start. Remember the start and the latest end of the current trip. If the next ride starts at most pause minutes after this end, it belongs to the trip, and the end moves if this ride ends later. If not, a new trip begins. After each ride, compare the length of the trip with the best one. It is the normal merging of intervals. Only the question "do they touch?" is a little more generous. Time O(n log n), memory O(1) besides the sorting.`,tests:{sig:`int longestTrip(int[][] rides, int pause)`,tests:[[[[[50,60],[10,20],[23,30],[12,28]],5],`20`],[[[[1,4]],0],`3`],[[[[2,9]],1],`7`],[[[[0,7],[6,7],[22,30]],1],`8`],[[[[19,27],[22,28],[21,23],[22,23],[26,28]],1],`9`],[[[[29,37],[25,30],[16,22],[24,26],[11,18],[7,10]],0],`13`],[[[[7,12],[11,12],[60,62],[43,50],[26,29],[0,6],[7,14],[27,32]],3],`14`],[[[[10,14],[29,33],[80,85],[40,46],[52,54],[57,58],[58,59],[25,30],[62,66],[67,73]],2],`11`],[[[[22,28],[81,87],[76,78],[46,54],[51,58],[56,60],[96,100],[20,26],[55,62],[37,39],[94,96],[5,9]],2],`16`],[[[[36,37],[44,49],[27,29],[38,46],[89,97],[8,10],[65,69],[109,111],[39,42],[22,29],[45,52],[34,41],[31,33],[44,52]],2],`30`],[[[[101,103],[64,66],[84,92],[122,129],[95,99],[114,119],[67,72],[7,15],[85,88],[38,45],[70,72],[4,10],[55,60],[117,124],[32,39],[49,54]],2],`15`]],seed:472,speed:`1019`},answers:{java:`import java.util.*;

class Solution {
    static int longestTrip(int[][] rides, int pause) {
        Arrays.sort(rides, (a, b) -> Integer.compare(a[0], b[0]));
        int from = rides[0][0], to = rides[0][1], best = 0;
        for (int[] r : rides) {
            if (r[0] > to + pause) from = r[0];
            to = Math.max(to, r[1]);
            best = Math.max(best, to - from);
        }
        return best;
    }
}
`,pseudo:`function longestTrip(rides, pause)
    sort rides by item[0]
    from = rides[0][0]
    to = rides[0][1]
    best = 0
    for each r in rides
        if r[0] > to + pause
            from = r[0]
        to = max(to, r[1])
        best = max(best, to - from)
    return best`,python:`from prelude import *


def longest_trip(rides, pause):
    rides.sort(key=lambda item: item[0])
    from_ = rides[0][0]
    to = rides[0][1]
    best = 0
    for r in rides:
        if r[0] > to + pause:
            from_ = r[0]
        to = max(to, r[1])
        best = max(best, to - from_)
    return best
`,cpp:`int longestTrip(vector<vector<int>>& rides, int pause) {
    sort(rides.begin(), rides.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int from = rides[0][0], to = rides[0][1], best = 0;
    for (auto& r : rides) {
        if (r[0] > to + pause) from = r[0];
        to = max(to, r[1]);
        best = max(best, to - from);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestTrip(int[][] rides, int pause) {
        Array.Sort(rides, (a, b) => a[0].CompareTo(b[0]));
        int from = rides[0][0], to = rides[0][1], best = 0;
        foreach (int[] r in rides) {
            if (r[0] > to + pause) from = r[0];
            to = Math.Max(to, r[1]);
            best = Math.Max(best, to - from);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int longestTrip(int** rides, int ridesSize, int* ridesColSize, int pause) {
    qsort(rides, ridesSize, sizeof(int*), by_first);
    int from = rides[0][0], to = rides[0][1], best = 0;
    for (int i = 0; i < ridesSize; i++) {
        int* r = rides[i];
        if (r[0] > to + pause) from = r[0];
        to = max(to, r[1]);
        best = max(best, to - from);
    }
    return best;
}
`}},n1473:{question:"Two people live together. `a` holds all times [from, to] when the first person is at home, and `b` holds those of the second person. The times of one person never overlap or touch, but each list is in no special order.\nReturn for how many minutes exactly one of the two is at home.",limits:`- 1 to 50,000 times for each person, 0 <= from < to <= 1,000,000`,note:`Alone at home: the first person from 0 to 3 and from 11 to 14, and the second one from 5 to 10. That is 3 + 3 + 5 = 11 minutes.`,hints:[`It is easy to add up the minutes of each person. What did you count too much?`,`Minutes when both are at home are in both sums. How often must you take them away?`,`Sort both lists. Walk through them with two pointers, and add up where they overlap.`],solution:`Add up the minutes of both people. The minutes when both are at home are in this sum two times, but they should not count at all. So take them away two times. To find them, sort both lists by the start and use one pointer for each list. The common part goes from the later start to the earlier end. If it is not empty, it counts. Then move the pointer of the time that ends first. Time O(n log n) for the sorting, memory O(1) besides it.`,tests:{sig:`int oneAtHome(int[][] a, int[][] b)`,tests:[[[[[10,14],[0,5]],[[3,11]]],`11`],[[[[2,4]],[[2,4]]],`0`],[[[[1,2]],[[0,5]]],`4`],[[[[0,5],[8,9],[12,13]],[[14,15],[0,5],[6,8]]],`5`],[[[[27,28],[2,12],[14,15],[0,1],[20,23]],[[25,27],[14,20],[21,23],[1,2],[4,12]]],`13`],[[[[23,29],[8,9],[30,31],[18,19],[4,7],[11,16]],[[9,17],[18,22],[35,36],[23,27],[3,7],[28,33]]],`13`],[[[[24,25],[26,31],[21,23],[9,12],[34,40],[2,3],[41,43],[0,1]],[[21,24],[27,29],[10,11],[12,13],[0,9],[32,33],[42,48],[36,37]]],`27`],[[[[16,19],[37,38],[24,25],[8,12],[26,30],[2,5],[53,54],[33,36],[55,57],[40,47]],[[20,23],[11,13],[15,16],[52,53],[40,43],[58,59],[46,48],[49,51],[6,9],[27,38]]],`32`],[[[[30,35],[11,12],[68,71],[66,67],[0,1],[55,65],[48,49],[28,29],[4,8],[37,47],[21,23],[51,54]],[[11,15],[3,6],[26,30],[68,71],[7,8],[62,63],[17,19],[59,61],[52,53],[46,51],[34,42],[23,25]]],`38`],[[[[58,61],[10,11],[18,22],[12,13],[33,35],[51,53],[54,57],[62,67],[74,77],[24,31],[80,83],[15,17],[0,9],[41,47]],[[38,39],[29,32],[43,48],[40,41],[60,64],[1,3],[22,28],[53,55],[9,11],[69,73],[81,84],[65,68],[4,8],[18,19]]],`40`],[[[[16,18],[44,45],[39,40],[21,24],[46,48],[91,94],[1,3],[69,70],[50,54],[4,11],[30,31],[82,90],[78,81],[32,37],[56,65],[25,28]],[[7,8],[90,91],[67,78],[58,62],[79,80],[88,89],[48,53],[21,26],[56,57],[41,42],[43,47],[17,20],[63,64],[93,95],[10,14],[33,38]]],`53`]],seed:473,speed:`500963`},answers:{java:`import java.util.*;

class Solution {
    static int oneAtHome(int[][] a, int[][] b) {
        Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
        Arrays.sort(b, (x, y) -> Integer.compare(x[0], y[0]));
        int total = 0;
        for (int[] t : a) total += t[1] - t[0];
        for (int[] t : b) total += t[1] - t[0];
        int i = 0, j = 0;
        while (i < a.length && j < b.length) {
            int from = Math.max(a[i][0], b[j][0]);
            int to = Math.min(a[i][1], b[j][1]);
            if (from < to) total -= 2 * (to - from);
            if (a[i][1] < b[j][1]) i++;
            else j++;
        }
        return total;
    }
}
`,pseudo:`function oneAtHome(a, b)
    sort a by item[0]
    sort b by item[0]
    total = 0
    for each t in a
        total = total + t[1] - t[0]
    for each t in b
        total = total + t[1] - t[0]
    i = 0
    j = 0
    while i < length(a) and j < length(b)
        from = max(a[i][0], b[j][0])
        to = min(a[i][1], b[j][1])
        if from < to
            total = total - 2 * (to - from)
        if a[i][1] < b[j][1]
            i = i + 1
        else
            j = j + 1
    return total`,python:`from prelude import *


def one_at_home(a, b):
    a.sort(key=lambda item: item[0])
    b.sort(key=lambda item: item[0])
    total = 0
    for t in a:
        total += t[1] - t[0]
    for t in b:
        total += t[1] - t[0]
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        from_ = max(a[i][0], b[j][0])
        to = min(a[i][1], b[j][1])
        if from_ < to:
            total -= 2 * (to - from_)
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return total
`,cpp:`int oneAtHome(vector<vector<int>>& a, vector<vector<int>>& b) {
    sort(a.begin(), a.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    sort(b.begin(), b.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    int total = 0;
    for (auto& t : a) total += t[1] - t[0];
    for (auto& t : b) total += t[1] - t[0];
    int i = 0, j = 0;
    while (i < (int) a.size() && j < (int) b.size()) {
        int from = max(a[i][0], b[j][0]);
        int to = min(a[i][1], b[j][1]);
        if (from < to) total -= 2 * (to - from);
        if (a[i][1] < b[j][1]) i++;
        else j++;
    }
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int OneAtHome(int[][] a, int[][] b) {
        Array.Sort(a, (x, y) => x[0].CompareTo(y[0]));
        Array.Sort(b, (x, y) => x[0].CompareTo(y[0]));
        int total = 0;
        foreach (int[] t in a) total += t[1] - t[0];
        foreach (int[] t in b) total += t[1] - t[0];
        int i = 0, j = 0;
        while (i < a.Length && j < b.Length) {
            int from = Math.Max(a[i][0], b[j][0]);
            int to = Math.Min(a[i][1], b[j][1]);
            if (from < to) total -= 2 * (to - from);
            if (a[i][1] < b[j][1]) i++;
            else j++;
        }
        return total;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int oneAtHome(int** a, int aSize, int* aColSize, int** b, int bSize, int* bColSize) {
    qsort(a, aSize, sizeof(int*), by_first);
    qsort(b, bSize, sizeof(int*), by_first);
    int total = 0;
    for (int k = 0; k < aSize; k++) {
        int* t = a[k];
        total += t[1] - t[0];
    }
    for (int k = 0; k < bSize; k++) {
        int* t = b[k];
        total += t[1] - t[0];
    }
    int i = 0, j = 0;
    while (i < aSize && j < bSize) {
        int from = max(a[i][0], b[j][0]);
        int to = min(a[i][1], b[j][1]);
        if (from < to) total -= 2 * (to - from);
        if (a[i][1] < b[j][1]) i++;
        else j++;
    }
    return total;
}
`}},n1474:{question:"All talks of a day happen in one room. `talks[i]` = [start, minutes] is the planned start and the length of talk i. The planned starts are all different, but the list is in no special order. The talks happen in the order of their planned starts. A talk never begins before its planned start. But if the talk before is not finished yet, it has to wait.\nReturn how many talks begin later than planned.",limits:`- 1 to 50,000 talks, 0 <= start <= 1,000,000
- each talk has 1 to 1,000 minutes`,note:`The talk of minute 0 ends at 20. The next one was planned for 15, so it begins at 20 and ends at 30. The one planned for 28 begins at 30 and ends at 35. The one planned for 30 begins at 35. So 3 talks begin late.`,hints:[`In which order do the talks happen? Bring them into this order first.`,`One number is enough to remember: when is the room free again?`,`A talk begins at the later one of its planned start and this number.`],solution:`Sort the talks by their planned start. Remember when the room is free again, beginning with 0. If this is later than the planned start of the next talk, the talk is late, so count it, and it ends at this time plus its length. If not, it begins as planned, and it ends at its start plus its length. One late talk can make many others late, and this one number carries it on. Time O(n log n) for the sorting, memory O(1) besides it.`,tests:{sig:`int lateTalks(int[][] talks)`,tests:[[[[[30,10],[0,20],[15,10],[28,5]]],`3`],[[[[3,4]]],`0`],[[[[3,1]]],`0`],[[[[4,7],[2,6],[18,3]]],`1`],[[[[2,1],[23,1],[14,1],[5,9],[11,9]]],`3`],[[[[24,7],[31,9],[22,5],[25,9],[32,4],[14,1]]],`4`],[[[[18,6],[29,6],[40,9],[14,2],[20,4],[7,1],[21,6],[39,7]]],`5`],[[[[4,6],[51,6],[17,4],[3,4],[33,7],[23,5],[5,9],[16,7],[31,4],[22,2]]],`8`],[[[[6,1],[55,5],[1,2],[42,6],[43,4],[23,3],[69,6],[71,9],[21,6],[53,9],[37,4],[32,7]]],`6`],[[[[17,4],[21,3],[37,5],[26,8],[0,2],[41,5],[73,7],[55,9],[60,9],[43,9],[79,8],[32,6],[23,5],[82,5]]],`11`],[[[[1,2],[21,2],[59,2],[48,9],[67,1],[34,9],[64,9],[96,9],[10,2],[62,5],[47,4],[26,8],[91,2],[24,1],[2,1],[46,3]]],`7`]],seed:474,speed:`45885`},answers:{java:`import java.util.*;

class Solution {
    static int lateTalks(int[][] talks) {
        Arrays.sort(talks, (a, b) -> Integer.compare(a[0], b[0]));
        int free = 0, late = 0;
        for (int[] t : talks) {
            if (free > t[0]) late++;
            free = Math.max(free, t[0]) + t[1];
        }
        return late;
    }
}
`,pseudo:`function lateTalks(talks)
    sort talks by item[0]
    free = 0
    late = 0
    for each t in talks
        if free > t[0]
            late = late + 1
        free = max(free, t[0]) + t[1]
    return late`,python:`from prelude import *


def late_talks(talks):
    talks.sort(key=lambda item: item[0])
    free = 0
    late = 0
    for t in talks:
        if free > t[0]:
            late += 1
        free = max(free, t[0]) + t[1]
    return late
`,cpp:`int lateTalks(vector<vector<int>>& talks) {
    sort(talks.begin(), talks.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int free = 0, late = 0;
    for (auto& t : talks) {
        if (free > t[0]) late++;
        free = max(free, t[0]) + t[1];
    }
    return late;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LateTalks(int[][] talks) {
        Array.Sort(talks, (a, b) => a[0].CompareTo(b[0]));
        int free = 0, late = 0;
        foreach (int[] t in talks) {
            if (free > t[0]) late++;
            free = Math.Max(free, t[0]) + t[1];
        }
        return late;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int lateTalks(int** talks, int talksSize, int* talksColSize) {
    qsort(talks, talksSize, sizeof(int*), by_first);
    int free = 0, late = 0;
    for (int i = 0; i < talksSize; i++) {
        int* t = talks[i];
        if (free > t[0]) late++;
        free = max(free, t[0]) + t[1];
    }
    return late;
}
`}}};export{e as default};