var e={n1731:{question:"A shop writes down each day how much it has won or lost: `days[i]` is positive or negative. You look for a stretch of days in a row, at least one day long, with the largest sum. If several stretches have this sum, you want the shortest one.\nReturn two numbers: the largest sum, and the number of days of the shortest stretch with this sum.",limits:`- 1 to 100,000 days, -1,000 <= days[i] <= 1,000`,note:`2 - 1 + 4 makes 5 in three days. 3 + 2 makes 5 in two days. 3 + 2 + 0 makes 5 too, but it is longer. In the second example, the best is one day with -1.`,hints:[`Think of all stretches that end on day i. Which one is the best of them?`,`It is only day i, or it is the best stretch that ends on day i - 1, and day i after it.`,`When is it better to start again? If the sum before is negative. And if it is 0, because then the new stretch is shorter.`],solution:`For each day, look at the best stretch that ends exactly there. Either it goes on from the day before, or it begins today. If the sum until yesterday is larger than 0, it helps, so go on: add today, and the length grows by 1. If it is 0 or less, begin again with today. With exactly 0, the sum would be the same, but the new stretch is shorter. Then compare with the best one until now: a larger sum wins, and with the same sum the shorter one wins. Time O(n), memory O(1).`,tests:{sig:`int[] bestStretch(int[] days)`,tests:[[[[2,-1,4,-5,3,2,0,-4]],`[5,2]`],[[[-3,-1,-1]],`[-1,1]`],[[[-1,-2,-1,0]],`[0,1]`],[[[1,-2]],`[1,1]`],[[[-1,-3,4,-2]],`[4,1]`],[[[-1,1,0]],`[1,1]`],[[[0,4,-4,-1,3,-4,-3]],`[4,1]`],[[[-1,-1,0,-3]],`[0,1]`],[[[-1,2,-1]],`[2,1]`],[[[4,-1,-3,4]],`[4,1]`],[[[1,4,4,2]],`[11,4]`]],seed:731,speed:`[111802,14203]`},answers:{java:`import java.util.*;

class Solution {
    static int[] bestStretch(int[] days) {
        int sum = 0, length = 0;
        int bestSum = -1000000, bestLength = 0;
        for (int day : days) {
            if (sum > 0) {
                sum += day;
                length++;
            } else {
                sum = day;
                length = 1;
            }
            if (sum > bestSum || (sum == bestSum && length < bestLength)) {
                bestSum = sum;
                bestLength = length;
            }
        }
        return new int[]{bestSum, bestLength};
    }
}
`,pseudo:`function bestStretch(days)
    sum = 0
    length = 0
    bestSum = -1000000
    bestLength = 0
    for each day in days
        if sum > 0
            sum = sum + day
            length = length + 1
        else
            sum = day
            length = 1
        if sum > bestSum or sum == bestSum and length < bestLength
            bestSum = sum
            bestLength = length
    return [bestSum, bestLength]`,python:`from prelude import *


def best_stretch(days):
    total = 0
    length = 0
    best_sum = -1000000
    best_length = 0
    for day in days:
        if total > 0:
            total += day
            length += 1
        else:
            total = day
            length = 1
        if total > best_sum or total == best_sum and length < best_length:
            best_sum = total
            best_length = length
    return [best_sum, best_length]
`,cpp:`vector<int> bestStretch(vector<int>& days) {
    int sum = 0, length = 0;
    int bestSum = -1000000, bestLength = 0;
    for (int day : days) {
        if (sum > 0) {
            sum += day;
            length++;
        } else {
            sum = day;
            length = 1;
        }
        if (sum > bestSum || (sum == bestSum && length < bestLength)) {
            bestSum = sum;
            bestLength = length;
        }
    }
    return {bestSum, bestLength};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] BestStretch(int[] days) {
        int sum = 0, length = 0;
        int bestSum = -1000000, bestLength = 0;
        foreach (int day in days) {
            if (sum > 0) {
                sum += day;
                length++;
            } else {
                sum = day;
                length = 1;
            }
            if (sum > bestSum || (sum == bestSum && length < bestLength)) {
                bestSum = sum;
                bestLength = length;
            }
        }
        return new int[] {bestSum, bestLength};
    }
}
`,c:`int* bestStretch(int* days, int daysSize, int* returnSize) {
    int sum = 0, length = 0;
    int bestSum = -1000000, bestLength = 0;
    for (int i = 0; i < daysSize; i++) {
        int day = days[i];
        if (sum > 0) {
            sum += day;
            length++;
        } else {
            sum = day;
            length = 1;
        }
        if (sum > bestSum || (sum == bestSum && length < bestLength)) {
            bestSum = sum;
            bestLength = length;
        }
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = bestSum;
    pair[1] = bestLength;
    *returnSize = 2;
    return pair;
}
`}},n1732:{question:"In a garden, flowers stand in a row. Flower i has the height `height[i]`, and `red[i]` is 1 for a red flower and 0 for a white one. You walk along the row once, from left to right, and pick some flowers for a bunch. Each flower that you pick must be higher than the one before, and it must have the other colour.\nReturn the largest number of flowers that you can pick.",limits:`- 1 to 2,000 flowers, 1 <= height[i] <= 1,000,000`,note:`Pick the heights 2 (red), 4 (white), 5 (red) and 7 (white). That makes 4. In the second example, the flowers have the same height, so only one is possible.`,hints:[`If you know only "the best number until here", you don’t know which flowers may come next. What do you need to know?`,`The last flower. So let best(i) be the largest number if flower i is the last one that you pick.`,`Before flower i, there can be any earlier flower j that is lower and has the other colour. Try all of them.`],solution:`Let best(i) be the largest number of flowers in a bunch that ends exactly with flower i. It is at least 1. For each earlier flower j, check if it is lower and has the other colour. Then flower i can follow it, and this makes best(j) + 1. Take the largest one. The answer is the largest value of all best(i), because each flower can be the last one. With n flowers, the time is O(n²), and the memory is O(n).`,tests:{sig:`int mostFlowers(int[] height, int[] red)`,tests:[[[[2,3,1,4,5,4,7],[1,1,0,0,1,0,0]],`4`],[[[5,5],[0,1]],`1`],[[[9,11,4,7,9,1,5,4],[0,0,1,0,1,0,0,1]],`3`],[[[6,6,4,6,2,11,10,12,2],[1,1,1,0,1,0,1,0,0]],`4`],[[[8],[0]],`1`],[[[8,5,5],[1,1,1]],`1`],[[[12,12,9,6,1,10],[0,1,0,1,0,1]],`2`],[[[12,1,5,2,3,12,5],[1,1,1,1,0,1,1]],`3`],[[[12,3,12,4,7,9,1,11,1],[1,1,1,0,0,1,1,0,1]],`4`],[[[7,10,1,2,8,2,5,2],[1,1,0,1,1,0,0,1]],`3`],[[[11,10,9,7,2,4,3,6,10],[0,0,1,0,0,1,1,1,0]],`3`]],seed:732,speed:`52`},answers:{java:`import java.util.*;

class Solution {
    static int mostFlowers(int[] height, int[] red) {
        int n = height.length, most = 0;
        int[] best = new int[n];
        for (int i = 0; i < n; i++) {
            best[i] = 1;
            for (int j = 0; j < i; j++) {
                if (height[j] < height[i] && red[j] != red[i]) best[i] = Math.max(best[i], best[j] + 1);
            }
            most = Math.max(most, best[i]);
        }
        return most;
    }
}
`,pseudo:`function mostFlowers(height, red)
    n = length(height)
    most = 0
    best = new array of n times 0
    for i from 0 to n - 1
        best[i] = 1
        for j from 0 to i - 1
            if height[j] < height[i] and red[j] != red[i]
                best[i] = max(best[i], best[j] + 1)
        most = max(most, best[i])
    return most`,python:`from prelude import *


def most_flowers(height, red):
    n = len(height)
    most = 0
    best = [0] * n
    for i in range(n):
        best[i] = 1
        for j in range(i):
            if height[j] < height[i] and red[j] != red[i]:
                best[i] = max(best[i], best[j] + 1)
        most = max(most, best[i])
    return most
`,cpp:`int mostFlowers(vector<int>& height, vector<int>& red) {
    int n = (int) height.size(), most = 0;
    vector<int> best(n);
    for (int i = 0; i < n; i++) {
        best[i] = 1;
        for (int j = 0; j < i; j++) {
            if (height[j] < height[i] && red[j] != red[i]) best[i] = max(best[i], best[j] + 1);
        }
        most = max(most, best[i]);
    }
    return most;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostFlowers(int[] height, int[] red) {
        int n = height.Length, most = 0;
        int[] best = new int[n];
        for (int i = 0; i < n; i++) {
            best[i] = 1;
            for (int j = 0; j < i; j++) {
                if (height[j] < height[i] && red[j] != red[i]) best[i] = Math.Max(best[i], best[j] + 1);
            }
            most = Math.Max(most, best[i]);
        }
        return most;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostFlowers(int* height, int heightSize, int* red, int redSize) {
    int n = heightSize, most = 0;
    int* best = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        best[i] = 1;
        for (int j = 0; j < i; j++) {
            if (height[j] < height[i] && red[j] != red[i]) best[i] = max(best[i], best[j] + 1);
        }
        most = max(most, best[i]);
    }
    return most;
}
`}},n1733:{question:"A clockmaker has gears in a row, and gear i has `teeth[i]` teeth. The clockmaker goes from left to right and takes some of them. After the first one, a gear may be taken only if its number of teeth can be divided by the number of the gear before, without a rest. Equal numbers are fine.\nReturn the largest number of teeth that all taken gears have together.",limits:`- 1 to 2,000 gears, 1 <= teeth[i] <= 1,000,000`,note:`3, 6 and 12 have 21 teeth. 4 and 8 have only 12, and 4 and 12 have 16.`,hints:[`Which gear decides what may come next? Only the last one.`,`So let best(i) be the largest sum if gear i is the last one.`,`Look at all earlier gears j for which teeth[i] can be divided by teeth[j]. Take the largest best(j).`],solution:`Let best(i) be the largest sum of a row of gears that ends with gear i. Gear i alone has teeth[i]. If it follows an earlier gear j, then teeth[i] must be divisible by teeth[j], and the sum is best(j) + teeth[i]. Try all earlier gears and take the largest sum. The answer is the largest best(i). With n gears, the time is O(n²), and the memory is O(n).`,tests:{sig:`int mostTeeth(int[] teeth)`,tests:[[[[3,4,6,8,5,12,9]],`21`],[[[7,5]],`7`],[[[10,7,11,6,7,14,16,18,8,6]],`28`],[[[2]],`2`],[[[19,9,18,11,16,15,15,21]],`30`],[[[12,6,1,6,11,14,14]],`29`],[[[24,19,4]],`24`],[[[1,14]],`15`],[[[7,5,2,22,12,7]],`24`],[[[7,23,8,1]],`23`],[[[18,11,7]],`18`]],seed:733,speed:`386355`},answers:{java:`import java.util.*;

class Solution {
    static int mostTeeth(int[] teeth) {
        int n = teeth.length, most = 0;
        int[] best = new int[n];
        for (int i = 0; i < n; i++) {
            int before = 0;
            for (int j = 0; j < i; j++) {
                if (teeth[i] % teeth[j] == 0) before = Math.max(before, best[j]);
            }
            best[i] = before + teeth[i];
            most = Math.max(most, best[i]);
        }
        return most;
    }
}
`,pseudo:`function mostTeeth(teeth)
    n = length(teeth)
    most = 0
    best = new array of n times 0
    for i from 0 to n - 1
        before = 0
        for j from 0 to i - 1
            if teeth[i] % teeth[j] == 0
                before = max(before, best[j])
        best[i] = before + teeth[i]
        most = max(most, best[i])
    return most`,python:`from prelude import *


def most_teeth(teeth):
    n = len(teeth)
    most = 0
    best = [0] * n
    for i in range(n):
        before = 0
        for j in range(i):
            if teeth[i] % teeth[j] == 0:
                before = max(before, best[j])
        best[i] = before + teeth[i]
        most = max(most, best[i])
    return most
`,cpp:`int mostTeeth(vector<int>& teeth) {
    int n = (int) teeth.size(), most = 0;
    vector<int> best(n);
    for (int i = 0; i < n; i++) {
        int before = 0;
        for (int j = 0; j < i; j++) {
            if (teeth[i] % teeth[j] == 0) before = max(before, best[j]);
        }
        best[i] = before + teeth[i];
        most = max(most, best[i]);
    }
    return most;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostTeeth(int[] teeth) {
        int n = teeth.Length, most = 0;
        int[] best = new int[n];
        for (int i = 0; i < n; i++) {
            int before = 0;
            for (int j = 0; j < i; j++) {
                if (teeth[i] % teeth[j] == 0) before = Math.Max(before, best[j]);
            }
            best[i] = before + teeth[i];
            most = Math.Max(most, best[i]);
        }
        return most;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostTeeth(int* teeth, int teethSize) {
    int n = teethSize, most = 0;
    int* best = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        int before = 0;
        for (int j = 0; j < i; j++) {
            if (teeth[i] % teeth[j] == 0) before = max(before, best[j]);
        }
        best[i] = before + teeth[i];
        most = max(most, best[i]);
    }
    return most;
}
`}},n1734:{question:"In the evening, buses come to a garage one after the other. The garage has long lanes with only one end open: a bus drives in, and the next one stops behind it. In the morning, a bus can leave only if no other bus stands behind it. `leave[i]` is the minute in which bus i has to leave, in the order in which they arrive. All minutes are different.\nReturn the smallest number of lanes with which every bus can leave in time.",limits:`- 1 to 100,000 buses, 1 <= leave[i] <= 1,000,000`,note:`Lane 1: 40, 20, 10. Lane 2: 50, 30. Lane 3: 60. The buses 20, 50 and 60 all need different lanes, because each one comes later and leaves later than the one before. So 3 is the smallest number.`,hints:[`When may a bus stop behind another one? If it leaves earlier.`,`So for each lane, only the last bus is important. If a bus fits into several lanes, which one do you take?`,`The one with the smallest minute that is still larger. The last minutes of the lanes are always sorted, so you can use binary search.`],solution:`For each lane, only the last bus counts. A new bus fits if it leaves before this one. If several lanes fit, take the one whose last bus leaves the earliest, because the other lanes stay open for later times. If none fits, open a new lane at the end. In this way, the last minutes of the lanes are always sorted from small to large. So find the first one that is larger with binary search. The number of lanes is also the length of the longest row of buses in which each one arrives later and leaves later. None of these can share a lane, so fewer lanes are not possible. Time O(n log n), memory O(n).`,tests:{sig:`int fewestLanes(int[] leave)`,tests:[[[[40,20,50,30,10,60]],`3`],[[[9,5,2]],`1`],[[[13,49,1,31]],`2`],[[[6,22]],`2`],[[[5]],`1`],[[[31]],`1`],[[[4,54,16,5,48,39,41]],`4`],[[[30,2,23,49,10]],`3`],[[[46]],`1`],[[[20,44,59,48]],`3`],[[[46,7,16,2,49,40,59,57]],`4`]],seed:734,speed:`430`},answers:{java:`import java.util.*;

class Solution {
    static int fewestLanes(int[] leave) {
        int[] last = new int[leave.length];
        int lanes = 0;
        for (int bus : leave) {
            int lo = 0, hi = lanes;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (last[mid] > bus) hi = mid;
                else lo = mid + 1;
            }
            last[lo] = bus;
            if (lo == lanes) lanes++;
        }
        return lanes;
    }
}
`,pseudo:`function fewestLanes(leave)
    last = new array of length(leave) times 0
    lanes = 0
    for each bus in leave
        lo = 0
        hi = lanes
        while lo < hi
            mid = floor((lo + hi) / 2)
            if last[mid] > bus
                hi = mid
            else
                lo = mid + 1
        last[lo] = bus
        if lo == lanes
            lanes = lanes + 1
    return lanes`,python:`from prelude import *


def fewest_lanes(leave):
    last = [0] * len(leave)
    lanes = 0
    for bus in leave:
        lo = 0
        hi = lanes
        while lo < hi:
            mid = (lo + hi) // 2
            if last[mid] > bus:
                hi = mid
            else:
                lo = mid + 1
        last[lo] = bus
        if lo == lanes:
            lanes += 1
    return lanes
`,cpp:`int fewestLanes(vector<int>& leave) {
    vector<int> last((int) leave.size());
    int lanes = 0;
    for (int bus : leave) {
        int lo = 0, hi = lanes;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (last[mid] > bus) hi = mid;
            else lo = mid + 1;
        }
        last[lo] = bus;
        if (lo == lanes) lanes++;
    }
    return lanes;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestLanes(int[] leave) {
        int[] last = new int[leave.Length];
        int lanes = 0;
        foreach (int bus in leave) {
            int lo = 0, hi = lanes;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (last[mid] > bus) hi = mid;
                else lo = mid + 1;
            }
            last[lo] = bus;
            if (lo == lanes) lanes++;
        }
        return lanes;
    }
}
`,c:`int fewestLanes(int* leave, int leaveSize) {
    int* last = calloc(leaveSize, sizeof(int));
    int lanes = 0;
    for (int i = 0; i < leaveSize; i++) {
        int bus = leave[i];
        int lo = 0, hi = lanes;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (last[mid] > bus) hi = mid;
            else lo = mid + 1;
        }
        last[lo] = bus;
        if (lo == lanes) lanes++;
    }
    return lanes;
}
`}}};export{e as default};