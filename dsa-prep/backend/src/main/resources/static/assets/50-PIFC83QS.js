var e={n1501:{question:"Each guest of a swimming pool needs a locker. `guests[i]` = [from, to] says when guest i takes a locker and when the guest gives it back. After that, the locker is cleaned for `clean` minutes. If the cleaning ends at minute t, a new guest can take the locker at minute t.\nReturn the smallest number of lockers with which nobody has to wait.",limits:`- 1 to 50,000 guests, 0 <= from < to <= 1,000,000
- 0 <= clean <= 1,000`,note:`With the cleaning, the lockers are busy from 0 to 13, 12 to 23, 5 to 12 and 11 to 18. At minute 11, three of them are busy: the first, the third and the fourth. At minute 12, the third one is free again, and the second guest takes it.`,hints:[`For how long is one locker really busy?`,`You need as many lockers as are busy at the same time, at the worst moment.`,`Sort all starts and all ends on their own. If the next start comes before the next end, you need one more locker.`],solution:`A locker is busy from "from" to "to + clean". The answer is the largest number of lockers that are busy at the same moment. For this, it does not matter which end belongs to which start. So sort all starts and all ends on their own, and walk through both with two pointers. If the next start is before the next end, one more locker is busy. If not, a locker becomes free first. Ends at the same minute come before starts. Remember the largest number. Time O(n log n), memory O(n).`,tests:{sig:`int lockersNeeded(int[][] guests, int clean)`,tests:[[[[[0,10],[12,20],[5,9],[11,15]],3],`3`],[[[[1,4],[4,6]],0],`1`],[[[[3,9]],3],`1`],[[[[5,7],[0,3],[5,10]],4],`3`],[[[[10,11],[10,18],[8,10],[7,14],[12,18]],4],`5`],[[[[14,16],[2,9],[9,10],[17,24],[3,4],[3,4]],2],`3`],[[[[22,23],[13,16],[2,5],[8,14],[22,28],[22,25],[8,15],[3,10]],2],`3`],[[[[9,14],[9,11],[7,14],[14,20],[8,14],[28,33],[17,20],[20,27],[8,12],[30,34]],3],`5`],[[[[20,24],[22,24],[29,31],[21,24],[15,17],[25,29],[8,14],[18,19],[20,21],[5,11],[6,7],[35,38]],4],`5`],[[[[23,30],[25,33],[40,42],[35,41],[41,45],[2,6],[38,41],[42,43],[36,38],[33,39],[31,36],[6,7],[1,3],[3,10]],3],`5`],[[[[38,39],[13,19],[36,43],[33,39],[42,47],[41,46],[39,46],[42,43],[39,45],[36,40],[44,49],[16,23],[3,6],[35,38],[9,12],[18,19]],1],`6`]],seed:501,speed:`45`},answers:{java:`import java.util.*;

class Solution {
    static int lockersNeeded(int[][] guests, int clean) {
        int n = guests.length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = guests[i][0];
            ends[i] = guests[i][1] + clean;
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int busy = 0, best = 0, j = 0;
        for (int i = 0; i < n; i++) {
            while (ends[j] <= starts[i]) {
                busy--;
                j++;
            }
            busy++;
            best = Math.max(best, busy);
        }
        return best;
    }
}
`,pseudo:`function lockersNeeded(guests, clean)
    n = length(guests)
    starts = new array of n times 0
    ends = new array of n times 0
    for i from 0 to n - 1
        starts[i] = guests[i][0]
        ends[i] = guests[i][1] + clean
    sort starts
    sort ends
    busy = 0
    best = 0
    j = 0
    for i from 0 to n - 1
        while ends[j] <= starts[i]
            busy = busy - 1
            j = j + 1
        busy = busy + 1
        best = max(best, busy)
    return best`,python:`from prelude import *


def lockers_needed(guests, clean):
    n = len(guests)
    starts = [0] * n
    ends = [0] * n
    for i in range(n):
        starts[i] = guests[i][0]
        ends[i] = guests[i][1] + clean
    starts.sort()
    ends.sort()
    busy = 0
    best = 0
    j = 0
    for i in range(n):
        while ends[j] <= starts[i]:
            busy -= 1
            j += 1
        busy += 1
        best = max(best, busy)
    return best
`,cpp:`int lockersNeeded(vector<vector<int>>& guests, int clean) {
    int n = (int) guests.size();
    vector<int> starts(n);
    vector<int> ends(n);
    for (int i = 0; i < n; i++) {
        starts[i] = guests[i][0];
        ends[i] = guests[i][1] + clean;
    }
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    int busy = 0, best = 0, j = 0;
    for (int i = 0; i < n; i++) {
        while (ends[j] <= starts[i]) {
            busy--;
            j++;
        }
        busy++;
        best = max(best, busy);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LockersNeeded(int[][] guests, int clean) {
        int n = guests.Length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = guests[i][0];
            ends[i] = guests[i][1] + clean;
        }
        Array.Sort(starts);
        Array.Sort(ends);
        int busy = 0, best = 0, j = 0;
        for (int i = 0; i < n; i++) {
            while (ends[j] <= starts[i]) {
                busy--;
                j++;
            }
            busy++;
            best = Math.Max(best, busy);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int lockersNeeded(int** guests, int guestsSize, int* guestsColSize, int clean) {
    int n = guestsSize;
    int* starts = calloc(n, sizeof(int));
    int* ends = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        starts[i] = guests[i][0];
        ends[i] = guests[i][1] + clean;
    }
    qsort(starts, n, sizeof(int), by_value);
    qsort(ends, n, sizeof(int), by_value);
    int busy = 0, best = 0, j = 0;
    for (int i = 0; i < n; i++) {
        while (ends[j] <= starts[i]) {
            busy--;
            j++;
        }
        busy++;
        best = max(best, busy);
    }
    return best;
}
`}},n1502:{question:"In one night there are many concerts in the city. `concerts[i]` = [start, end]. You hear each concert that you choose from its start to its end. Between any two places, you need `way` minutes. You can arrive exactly at the start.\nReturn the largest number of concerts that you can hear. You can begin at any place without a way.",limits:`- 1 to 50,000 concerts, 0 <= start < end <= 1,000,000
- 0 <= way <= 1,000`,note:`Hear 10 to 20, then 25 to 40, then 45 to 60. The concert from 22 to 30 starts too early, because you need 5 minutes for the way.`,hints:[`Which concert should be the first one, so that most of the night is left?`,`Not the shortest one and not the earliest start. Take the one that ends first.`,`After a concert you are free at its end + way. Take the next one, sorted by the end, that does not start before this.`],solution:`Sort the concerts by their end. Remember from which minute on you are free. Go through the list, and take each concert that does not start before this minute. After it, you are free at its end plus the way. The concert that ends first is always a good choice: in any other plan, you could replace the first concert by this one, and nothing that comes later would be disturbed. Time O(n log n), memory O(1) besides the sorting.`,tests:{sig:`int mostConcerts(int[][] concerts, int way)`,tests:[[[[[0,50],[10,20],[25,40],[22,30],[45,60]],5],`3`],[[[[3,9]],7],`1`],[[[[0,4]],3],`1`],[[[[1,4],[14,22],[14,21]],1],`2`],[[[[7,12],[25,28],[15,16],[12,15],[10,14]],2],`3`],[[[[1,9],[19,26],[13,21],[12,21],[11,13],[23,31]],3],`2`],[[[[9,10],[34,40],[15,23],[10,19],[18,25],[11,19],[30,32],[0,7]],2],`5`],[[[[21,25],[2,4],[31,40],[19,23],[14,21],[28,35],[13,16],[4,7],[2,4],[40,49]],3],`5`],[[[[6,14],[8,11],[27,35],[21,25],[19,25],[29,30],[21,28],[46,55],[10,11],[31,33],[6,11],[50,57]],1],`5`],[[[[56,60],[38,39],[43,44],[9,11],[29,33],[5,11],[65,66],[55,61],[4,5],[9,16],[48,49],[50,53],[43,47],[21,27]],1],`10`],[[[[58,67],[17,22],[31,33],[35,37],[75,76],[65,69],[77,78],[16,24],[12,15],[50,59],[78,79],[12,14],[61,64],[76,79],[24,31],[7,10]],1],`10`]],seed:502,speed:`5301`},answers:{java:`import java.util.*;

class Solution {
    static int mostConcerts(int[][] concerts, int way) {
        Arrays.sort(concerts, (a, b) -> Integer.compare(a[1], b[1]));
        int free = 0, count = 0;
        for (int[] c : concerts) {
            if (c[0] >= free) {
                count++;
                free = c[1] + way;
            }
        }
        return count;
    }
}
`,pseudo:`function mostConcerts(concerts, way)
    sort concerts by item[1]
    free = 0
    count = 0
    for each c in concerts
        if c[0] >= free
            count = count + 1
            free = c[1] + way
    return count`,python:`from prelude import *


def most_concerts(concerts, way):
    concerts.sort(key=lambda item: item[1])
    free = 0
    count = 0
    for c in concerts:
        if c[0] >= free:
            count += 1
            free = c[1] + way
    return count
`,cpp:`int mostConcerts(vector<vector<int>>& concerts, int way) {
    sort(concerts.begin(), concerts.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    int free = 0, count = 0;
    for (auto& c : concerts) {
        if (c[0] >= free) {
            count++;
            free = c[1] + way;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostConcerts(int[][] concerts, int way) {
        Array.Sort(concerts, (a, b) => a[1].CompareTo(b[1]));
        int free = 0, count = 0;
        foreach (int[] c in concerts) {
            if (c[0] >= free) {
                count++;
                free = c[1] + way;
            }
        }
        return count;
    }
}
`,c:`static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int mostConcerts(int** concerts, int concertsSize, int* concertsColSize, int way) {
    qsort(concerts, concertsSize, sizeof(int*), by_second);
    int free = 0, count = 0;
    for (int i = 0; i < concertsSize; i++) {
        int* c = concerts[i];
        if (c[0] >= free) {
            count++;
            free = c[1] + way;
        }
    }
    return count;
}
`}},n1503:{question:"A school has two equal rooms for one day. `talks[i]` = [start, end] is a talk that somebody would like to give. In each room there can be only one talk at a time, but a talk can start exactly when the one before it ends.\nReturn the largest number of talks that can take place in the two rooms together.",limits:`- 1 to 50,000 talks, 0 <= start < end <= 1,000,000`,note:`One room has 0 to 4 and 4 to 9. The other one has 1 to 5 and 6 to 7. That makes 4 talks. Five are not possible.`,hints:[`With one room, you sort by the end and take what fits. Keep this idea.`,`If a talk fits into both rooms, which room should it get?`,`Take the room that became free later. The other room stays open for talks with an earlier start.`],solution:`Sort the talks by their end. Remember for both rooms when they are free: "late" is the larger number, and "early" is the smaller one. If a talk starts at late or after it, it fits into both rooms. Put it into the room that became free later, because the early room is more useful for other talks. If it fits only into the early room, put it there. If it fits nowhere, leave it out. The new end is always the largest one so far, because of the sorting. Time O(n log n), memory O(1) besides it.`,tests:{sig:`int talksInTwoRooms(int[][] talks)`,tests:[[[[[0,4],[1,5],[2,6],[5,8],[4,9],[6,7]]],`4`],[[[[1,3],[1,3],[1,3]]],`2`],[[[[2,8]]],`1`],[[[[1,6],[6,13],[1,7]]],`3`],[[[[2,4],[7,10],[8,12],[0,1],[7,10]]],`4`],[[[[6,10],[0,7],[9,16],[5,12],[12,13],[11,17]]],`4`],[[[[0,4],[3,8],[6,7],[13,15],[5,12],[5,8],[8,15],[10,12]]],`6`],[[[[1,7],[1,5],[6,7],[14,18],[10,12],[8,11],[8,13],[4,7],[19,23],[0,4]]],`8`],[[[[23,30],[7,9],[12,18],[2,5],[20,21],[14,17],[18,24],[23,25],[6,9],[5,8],[15,22],[22,24]]],`8`],[[[[23,26],[26,29],[23,30],[6,8],[19,24],[4,6],[27,30],[20,22],[8,13],[15,19],[18,21],[11,13]]],`10`],[[[[5,6],[10,11],[23,30],[24,27],[18,20],[31,32],[4,7],[18,20],[26,30],[7,10],[17,22],[13,19]]],`9`]],seed:503,speed:`10031`},answers:{java:`import java.util.*;

class Solution {
    static int talksInTwoRooms(int[][] talks) {
        Arrays.sort(talks, (a, b) -> Integer.compare(a[1], b[1]));
        int early = 0, late = 0, count = 0;
        for (int[] t : talks) {
            if (t[0] >= late) {
                late = t[1];
                count++;
            } else if (t[0] >= early) {
                early = late;
                late = t[1];
                count++;
            }
        }
        return count;
    }
}
`,pseudo:`function talksInTwoRooms(talks)
    sort talks by item[1]
    early = 0
    late = 0
    count = 0
    for each t in talks
        if t[0] >= late
            late = t[1]
            count = count + 1
        else if t[0] >= early
            early = late
            late = t[1]
            count = count + 1
    return count`,python:`from prelude import *


def talks_in_two_rooms(talks):
    talks.sort(key=lambda item: item[1])
    early = 0
    late = 0
    count = 0
    for t in talks:
        if t[0] >= late:
            late = t[1]
            count += 1
        elif t[0] >= early:
            early = late
            late = t[1]
            count += 1
    return count
`,cpp:`int talksInTwoRooms(vector<vector<int>>& talks) {
    sort(talks.begin(), talks.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    int early = 0, late = 0, count = 0;
    for (auto& t : talks) {
        if (t[0] >= late) {
            late = t[1];
            count++;
        } else if (t[0] >= early) {
            early = late;
            late = t[1];
            count++;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TalksInTwoRooms(int[][] talks) {
        Array.Sort(talks, (a, b) => a[1].CompareTo(b[1]));
        int early = 0, late = 0, count = 0;
        foreach (int[] t in talks) {
            if (t[0] >= late) {
                late = t[1];
                count++;
            } else if (t[0] >= early) {
                early = late;
                late = t[1];
                count++;
            }
        }
        return count;
    }
}
`,c:`static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int talksInTwoRooms(int** talks, int talksSize, int* talksColSize) {
    qsort(talks, talksSize, sizeof(int*), by_second);
    int early = 0, late = 0, count = 0;
    for (int i = 0; i < talksSize; i++) {
        int* t = talks[i];
        if (t[0] >= late) {
            late = t[1];
            count++;
        } else if (t[0] >= early) {
            early = late;
            late = t[1];
            count++;
        }
    }
    return count;
}
`}},n1504:{question:"A bank is open from minute 0 to minute `length`. `shifts[i]` = [from, to] says when worker i stands at the counter. The boss wants at least `k` workers there at every moment.\nReturn for how many minutes there are fewer than k workers.",limits:`- 1 to 50,000 shifts, 0 <= from < to <= length <= 1,000,000,000
- 1 <= k <= 50,000`,note:`Two workers are there only from 5 to 8 and from 10 to 15. These are 8 minutes. In the other 12 minutes, there are too few.`,hints:[`The bank can be open for a billion minutes. So don’t look at each minute. When does the number of workers change?`,`It changes only when a shift starts or ends. Sort all starts, and sort all ends.`,`Jump from one change to the next. If there were too few workers before the change, add the minutes between them.`],solution:`The number of workers changes only at the start or the end of a shift. Sort all starts and all ends on their own. Remember the last change and how many workers are there now. The next change is the smaller one of the next start and the next end. If there are fewer than k workers now, add the minutes from the last change to this one. Then count one worker more or one less. After the last end nobody is there, so also add the rest of the day. Time O(n log n), memory O(n).`,tests:{sig:`int tooFew(int length, int[][] shifts, int k)`,tests:[[[20,[[0,8],[5,15],[10,18]],2],`12`],[[5,[[0,5]],1],`0`],[[7,[[3,7]],1],`3`],[[15,[[4,6],[7,8],[2,9]],2],`12`],[[24,[[16,24],[10,18],[15,24],[4,12],[17,24]],1],`4`],[[29,[[26,29],[4,9],[15,16],[13,14],[17,20],[27,29]],1],`16`],[[38,[[26,35],[4,14],[8,19],[13,18],[10,22],[31,36],[7,8],[20,32]],3],`29`],[[48,[[23,33],[7,12],[23,30],[5,13],[1,3],[33,37],[18,26],[46,48],[37,39],[41,48]],2],`34`],[[58,[[16,24],[13,24],[0,7],[37,44],[39,48],[53,56],[19,25],[27,31],[18,19],[26,31],[48,53],[15,21]],2],`40`],[[68,[[64,68],[12,17],[18,27],[35,40],[67,68],[31,40],[30,31],[33,42],[48,50],[37,40],[9,20],[32,41],[61,66],[27,33]],3],`60`],[[79,[[72,76],[9,11],[36,42],[72,79],[23,31],[29,33],[65,70],[0,2],[13,18],[75,79],[55,56],[0,5],[65,75],[37,49],[66,77],[56,62]],3],`70`]],seed:504,speed:`437433509`},answers:{java:`import java.util.*;

class Solution {
    static int tooFew(int length, int[][] shifts, int k) {
        int n = shifts.length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int s = 0; s < n; s++) {
            starts[s] = shifts[s][0];
            ends[s] = shifts[s][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int i = 0, j = 0, last = 0, workers = 0, total = 0;
        while (j < n) {
            boolean comes = i < n && starts[i] <= ends[j];
            int now = comes ? starts[i] : ends[j];
            if (workers < k) total += now - last;
            last = now;
            if (comes) {
                workers++;
                i++;
            } else {
                workers--;
                j++;
            }
        }
        return total + length - last;
    }
}
`,pseudo:`function tooFew(length, shifts, k)
    n = length(shifts)
    starts = new array of n times 0
    ends = new array of n times 0
    for s from 0 to n - 1
        starts[s] = shifts[s][0]
        ends[s] = shifts[s][1]
    sort starts
    sort ends
    i = 0
    j = 0
    last = 0
    workers = 0
    total = 0
    while j < n
        comes = i < n and starts[i] <= ends[j]
        now = starts[i] if comes else ends[j]
        if workers < k
            total = total + now - last
        last = now
        if comes
            workers = workers + 1
            i = i + 1
        else
            workers = workers - 1
            j = j + 1
    return total + length - last`,python:`from prelude import *


def too_few(length, shifts, k):
    n = len(shifts)
    starts = [0] * n
    ends = [0] * n
    for s in range(n):
        starts[s] = shifts[s][0]
        ends[s] = shifts[s][1]
    starts.sort()
    ends.sort()
    i = 0
    j = 0
    last = 0
    workers = 0
    total = 0
    while j < n:
        comes = i < n and starts[i] <= ends[j]
        now = starts[i] if comes else ends[j]
        if workers < k:
            total += now - last
        last = now
        if comes:
            workers += 1
            i += 1
        else:
            workers -= 1
            j += 1
    return total + length - last
`,cpp:`int tooFew(int length, vector<vector<int>>& shifts, int k) {
    int n = (int) shifts.size();
    vector<int> starts(n);
    vector<int> ends(n);
    for (int s = 0; s < n; s++) {
        starts[s] = shifts[s][0];
        ends[s] = shifts[s][1];
    }
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    int i = 0, j = 0, last = 0, workers = 0, total = 0;
    while (j < n) {
        bool comes = i < n && starts[i] <= ends[j];
        int now = comes ? starts[i] : ends[j];
        if (workers < k) total += now - last;
        last = now;
        if (comes) {
            workers++;
            i++;
        } else {
            workers--;
            j++;
        }
    }
    return total + length - last;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TooFew(int length, int[][] shifts, int k) {
        int n = shifts.Length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int s = 0; s < n; s++) {
            starts[s] = shifts[s][0];
            ends[s] = shifts[s][1];
        }
        Array.Sort(starts);
        Array.Sort(ends);
        int i = 0, j = 0, last = 0, workers = 0, total = 0;
        while (j < n) {
            bool comes = i < n && starts[i] <= ends[j];
            int now = comes ? starts[i] : ends[j];
            if (workers < k) total += now - last;
            last = now;
            if (comes) {
                workers++;
                i++;
            } else {
                workers--;
                j++;
            }
        }
        return total + length - last;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int tooFew(int length, int** shifts, int shiftsSize, int* shiftsColSize, int k) {
    int n = shiftsSize;
    int* starts = calloc(n, sizeof(int));
    int* ends = calloc(n, sizeof(int));
    for (int s = 0; s < n; s++) {
        starts[s] = shifts[s][0];
        ends[s] = shifts[s][1];
    }
    qsort(starts, n, sizeof(int), by_value);
    qsort(ends, n, sizeof(int), by_value);
    int i = 0, j = 0, last = 0, workers = 0, total = 0;
    while (j < n) {
        bool comes = i < n && starts[i] <= ends[j];
        int now = comes ? starts[i] : ends[j];
        if (workers < k) total += now - last;
        last = now;
        if (comes) {
            workers++;
            i++;
        } else {
            workers--;
            j++;
        }
    }
    return total + length - last;
}
`}}};export{e as default};