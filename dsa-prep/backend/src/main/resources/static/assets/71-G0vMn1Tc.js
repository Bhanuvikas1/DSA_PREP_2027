var e={n1711:{question:"You cross a river on stones. They have the numbers 0 to n, you stand on stone 0, and you want to get to stone n. From stone i you have two ways to go on:\n- walk to stone i + 1. This costs `walk[i]` strength.\n- jump to stone i + 2. This costs `jump[i]` strength.\nThe list walk has n numbers, and jump has n - 1 numbers. Return the smallest strength that you need.",limits:`- 1 <= n <= 100,000, all costs from 0 to 1,000`,note:`Jump from 0 to 2 for 3. Then jump from 2 to 4 for 6. That makes 9. Walking from 2 over 3 to 4 would cost 5 + 2 = 7, so 10 in total.`,hints:[`From which stones can you come to stone i? Only from two of them.`,`If you know the best cost for these two stones, how do you get the best cost for stone i?`,`Go from left to right. You only need to remember the last two results.`],solution:`Let best(i) be the smallest strength to get to stone i. The last move to stone i was a walk from i - 1 or a jump from i - 2. So best(i) is the smaller one of best(i - 1) + walk[i - 1] and best(i - 2) + jump[i - 2]. The start is best(0) = 0, and best(1) = walk[0]. Go from left to right and remember only the last two results. Time O(n), memory O(1).`,tests:{sig:`int leastStrength(int[] walk, int[] jump)`,tests:[[[[4,1,5,2],[3,9,6]],`9`],[[[7],[]],`7`],[[[2,4,1,3,8,4,6],[13,9,9,12,8,10]],`24`],[[[0,2,7,2,6,2],[5,12,4,10,13]],`14`],[[[5,4,6,2,9,3,7,8],[1,7,14,11,8,8,7]],`24`],[[[8,5,2,9,5,2,3,0,2],[0,1,9,5,6,10,13,14]],`14`],[[[6,1,8,3,9],[14,12,12,10]],`25`],[[[9,4,1,6,4,1,2,2],[11,0,4,11,1,1,3]],`19`],[[[9,9],[12]],`12`],[[[5,2],[9]],`7`],[[[1,6,0,7,9,2],[13,2,14,10,8]],`15`]],seed:711,speed:`9168599`},answers:{java:`import java.util.*;

class Solution {
    static int leastStrength(int[] walk, int[] jump) {
        int before = 0, last = walk[0];
        for (int i = 2; i <= walk.length; i++) {
            int next = Math.min(last + walk[i - 1], before + jump[i - 2]);
            before = last;
            last = next;
        }
        return last;
    }
}
`,pseudo:`function leastStrength(walk, jump)
    before = 0
    last = walk[0]
    for i from 2 to length(walk)
        next = min(last + walk[i - 1], before + jump[i - 2])
        before = last
        last = next
    return last`,python:`from prelude import *


def least_strength(walk, jump):
    before = 0
    last = walk[0]
    for i in range(2, len(walk) + 1):
        next_ = min(last + walk[i - 1], before + jump[i - 2])
        before = last
        last = next_
    return last
`,cpp:`int leastStrength(vector<int>& walk, vector<int>& jump) {
    int before = 0, last = walk[0];
    for (int i = 2; i <= (int) walk.size(); i++) {
        int next = min(last + walk[i - 1], before + jump[i - 2]);
        before = last;
        last = next;
    }
    return last;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeastStrength(int[] walk, int[] jump) {
        int before = 0, last = walk[0];
        for (int i = 2; i <= walk.Length; i++) {
            int next = Math.Min(last + walk[i - 1], before + jump[i - 2]);
            before = last;
            last = next;
        }
        return last;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int leastStrength(int* walk, int walkSize, int* jump, int jumpSize) {
    int before = 0, last = walk[0];
    for (int i = 2; i <= walkSize; i++) {
        int next = min(last + walk[i - 1], before + jump[i - 2]);
        before = last;
        last = next;
    }
    return last;
}
`}},n1712:{question:"You have an ice cream van and can sell in the north town or in the south town. On day i you earn `north[i]` in the north, or `south[i]` in the south. You can begin in either town. In the night before day i, you can drive to the other town, but this costs `drive[i]`. The number drive[0] is never used.\nReturn the most money that you can have after the last day.",limits:`- 1 to 100,000 days, all three lists have the same length
- all numbers from 0 to 1,000`,note:`Begin in the south and earn 3, 8 and 6. Then drive for 2, and earn 9 in the north. That makes 3 + 8 + 6 - 2 + 9 = 24. If you begin in the north, you get at most 22.`,hints:[`After day i, the town where you are is important for the next day. So one number for each day is not enough.`,`Remember two numbers: the most money if you sold in the north today, and the same for the south.`,`To sell in the north today, you were in the north yesterday, or you were in the south and paid for the drive.`],solution:`Keep two results for each day: the most money if you are in the north today, and the most money if you are in the south today. For the north, there are two ways to get there: you stayed in the north, or you came from the south and paid drive[i]. Take the better one and add north[i]. It is the same for the south. Compute both from the results of yesterday before you change them. The answer is the larger one after the last day. Time O(n), memory O(1).`,tests:{sig:`int mostMoney(int[] north, int[] south, int[] drive)`,tests:[[[[5,1,2,9],[3,8,6,1],[0,4,1,2]],`24`],[[[4],[7],[0]],`7`],[[[9,1,2,1],[2,7,6,7],[3,2,4,1]],`27`],[[[2,3],[3,3],[4,2]],`6`],[[[9,6,7,4,0,1,9,9],[5,6,2,6,8,0,1,1],[2,3,0,0,5,0,3,2]],`55`],[[[6,9],[0,6],[5,2]],`15`],[[[1,8,5,8,6],[5,2,4,9,1],[2,3,4,5,2]],`29`],[[[8],[7],[3]],`8`],[[[5,5,7],[2,5,0],[3,5,3]],`17`],[[[0,2,5],[6,3,5],[3,5,5]],`14`],[[[1,2,4,6,0,3],[4,1,9,5,1,5],[4,5,2,0,0,1]],`26`]],seed:712,speed:`30190911`},answers:{java:`import java.util.*;

class Solution {
    static int mostMoney(int[] north, int[] south, int[] drive) {
        int up = north[0], down = south[0];
        for (int i = 1; i < north.length; i++) {
            int nextUp = Math.max(up, down - drive[i]) + north[i];
            int nextDown = Math.max(down, up - drive[i]) + south[i];
            up = nextUp;
            down = nextDown;
        }
        return Math.max(up, down);
    }
}
`,pseudo:`function mostMoney(north, south, drive)
    up = north[0]
    down = south[0]
    for i from 1 to length(north) - 1
        nextUp = max(up, down - drive[i]) + north[i]
        nextDown = max(down, up - drive[i]) + south[i]
        up = nextUp
        down = nextDown
    return max(up, down)`,python:`from prelude import *


def most_money(north, south, drive):
    up = north[0]
    down = south[0]
    for i in range(1, len(north)):
        next_up = max(up, down - drive[i]) + north[i]
        next_down = max(down, up - drive[i]) + south[i]
        up = next_up
        down = next_down
    return max(up, down)
`,cpp:`int mostMoney(vector<int>& north, vector<int>& south, vector<int>& drive) {
    int up = north[0], down = south[0];
    for (int i = 1; i < (int) north.size(); i++) {
        int nextUp = max(up, down - drive[i]) + north[i];
        int nextDown = max(down, up - drive[i]) + south[i];
        up = nextUp;
        down = nextDown;
    }
    return max(up, down);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostMoney(int[] north, int[] south, int[] drive) {
        int up = north[0], down = south[0];
        for (int i = 1; i < north.Length; i++) {
            int nextUp = Math.Max(up, down - drive[i]) + north[i];
            int nextDown = Math.Max(down, up - drive[i]) + south[i];
            up = nextUp;
            down = nextDown;
        }
        return Math.Max(up, down);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostMoney(int* north, int northSize, int* south, int southSize, int* drive, int driveSize) {
    int up = north[0], down = south[0];
    for (int i = 1; i < northSize; i++) {
        int nextUp = max(up, down - drive[i]) + north[i];
        int nextDown = max(down, up - drive[i]) + south[i];
        up = nextUp;
        down = nextDown;
    }
    return max(up, down);
}
`}},n1713:{question:"A flower bed is a row with `n` places. On each place stands a red or a yellow tulip. The gardener has one rule: red tulips stand in groups of exactly 2 or exactly 3. So a red tulip is never alone, and there are never more than 3 red ones side by side. Yellow tulips can stand everywhere.\nReturn in how many ways the row can be planted. The number can be large, so return the rest after dividing it by 1,000,007.",limits:`- 1 <= n <= 100,000`,note:`All yellow is 1 way. A group of 2 can begin at 4 places, and a group of 3 at 3 places. Two groups need at least 2 + 1 + 2 = 5 places, and that is 1 more way. Together 1 + 4 + 3 + 1 = 9.`,hints:[`Look at the end of the row. What can stand there?`,`A yellow tulip, or a red group of 2 or 3. What must stand in front of a red group?`,`In front of a red group is a yellow tulip, or nothing. So if the group has 2 places, 3 places are used, together with the yellow one.`],solution:`Let ways(i) be the number of ways for a row with i places. Look at its end. If the last tulip is yellow, the i - 1 places before it can be planted in any right way: ways(i - 1). If the row ends with a red group of 2, a yellow one must stand in front of it. So 3 places are used, and there are ways(i - 3) ways for the rest. With a group of 3, it is ways(i - 4). If the red group begins at the very start, no yellow one is needed, and that is 1 way. Add everything, and always keep only the rest of the division. Time O(n), memory O(n).`,tests:{sig:`int waysToPlant(int n)`,tests:[[[5],`9`],[[1],`1`],[[8],`40`],[[14],`714`],[[9],`64`],[[10],`104`],[[12],`273`],[[6],`15`],[[2],`2`],[[7],`25`],[[4],`6`]],seed:713,speed:`667736`},answers:{java:`import java.util.*;

class Solution {
    static int waysToPlant(int n) {
        int mod = 1000007;
        int[] ways = new int[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            int sum = ways[i - 1];
            for (int red = 2; red <= 3; red++) {
                if (i == red) sum += 1;
                if (i > red) sum += ways[i - red - 1];
            }
            ways[i] = sum % mod;
        }
        return ways[n];
    }
}
`,pseudo:`function waysToPlant(n)
    mod = 1000007
    ways = new array of n + 1 times 0
    ways[0] = 1
    for i from 1 to n
        sum = ways[i - 1]
        for red from 2 to 3
            if i == red
                sum = sum + 1
            if i > red
                sum = sum + ways[i - red - 1]
        ways[i] = sum % mod
    return ways[n]`,python:`from prelude import *


def ways_to_plant(n):
    mod = 1000007
    ways = [0] * (n + 1)
    ways[0] = 1
    for i in range(1, n + 1):
        total = ways[i - 1]
        for red in range(2, 4):
            if i == red:
                total += 1
            if i > red:
                total += ways[i - red - 1]
        ways[i] = total % mod
    return ways[n]
`,cpp:`int waysToPlant(int n) {
    int mod = 1000007;
    vector<int> ways(n + 1);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        int sum = ways[i - 1];
        for (int red = 2; red <= 3; red++) {
            if (i == red) sum += 1;
            if (i > red) sum += ways[i - red - 1];
        }
        ways[i] = sum % mod;
    }
    return ways[n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToPlant(int n) {
        int mod = 1000007;
        int[] ways = new int[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            int sum = ways[i - 1];
            for (int red = 2; red <= 3; red++) {
                if (i == red) sum += 1;
                if (i > red) sum += ways[i - red - 1];
            }
            ways[i] = sum % mod;
        }
        return ways[n];
    }
}
`,c:`int waysToPlant(int n) {
    int mod = 1000007;
    int* ways = calloc(n + 1, sizeof(int));
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        int sum = ways[i - 1];
        for (int red = 2; red <= 3; red++) {
            if (i == red) sum += 1;
            if (i > red) sum += ways[i - red - 1];
        }
        ways[i] = sum % mod;
    }
    return ways[n];
}
`}},n1714:{question:"You hike on a long trail. Stage i has `km[i]` kilometres, and at the end of each stage stands a hut. A night in the hut after stage i costs `price[i]`. You walk at most `limit` kilometres in one day, and you can sleep only in huts. At the end of the last stage, you are at home and pay nothing. The last number in price is not used.\nReturn the smallest price for all nights, or -1 if you can’t do the hike.",limits:`- 1 to 5,000 stages, 1 <= km[i] <= 100
- 0 <= price[i] <= 1,000, 1 <= limit <= 2,000`,note:`Day 1: stages 0 and 1 with 14 km, and sleep for 20. Day 2: stages 2 and 3 with 12 km, and sleep for 10. Day 3: the last stage. That makes 30. In the second example, a stage with 12 km is too long for one day.`,hints:[`Think of the day on which you arrive at a certain hut. Where did this day begin?`,`It began at an earlier hut, and the kilometres between both are at most the limit.`,`Let best(i) be the smallest price for all nights before you walk on from hut i. Try all huts where the day could begin.`],solution:`Let best(i) be the smallest price of all nights when you have done the first i stages, together with the night after them. For the last day before it, go back stage by stage and add the kilometres, as long as they are not more than the limit. If this day began after j stages, the price is best(j) plus the night after stage i. Take the smallest one. The start is best(0) = 0, and the last night costs nothing. If no beginning is possible, best(i) stays "not possible". With n stages, and at most d stages in one day, the time is O(n × d), and the memory is O(n).`,tests:{sig:`int cheapestHike(int[] km, int[] price, int limit)`,tests:[[[[8,6,7,5,9],[30,20,45,10,0],16],`30`],[[[5,12,3],[1,1,0],10],`-1`],[[[3,7,6,9],[10,4,1,8],15],`4`],[[[8,4,3,1,8,2,2],[10,16,4,12,20,6,1],17],`4`],[[[2,8,8,8,1],[19,19,2,17,16],12],`21`],[[[8,6],[1,2],14],`0`],[[[3],[13],18],`0`],[[[1,8,1,4,9,1],[11,18,17,3,5,13],10],`20`],[[[1,9],[9,18],14],`0`],[[[5,7],[2,17],15],`0`],[[[7,1],[5,18],12],`0`]],seed:714,speed:`11213`},answers:{java:`import java.util.*;

class Solution {
    static int cheapestHike(int[] km, int[] price, int limit) {
        int n = km.length, none = 1000000000;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = none;
            int day = 0;
            for (int j = i - 1; j >= 0; j--) {
                day += km[j];
                if (day > limit) break;
                best[i] = Math.min(best[i], best[j]);
            }
            if (best[i] < none && i < n) best[i] += price[i - 1];
        }
        return best[n] >= none ? -1 : best[n];
    }
}
`,pseudo:`function cheapestHike(km, price, limit)
    n = length(km)
    none = 1000000000
    best = new array of n + 1 times 0
    for i from 1 to n
        best[i] = none
        day = 0
        for j from i - 1 down to 0
            day = day + km[j]
            if day > limit
                break
            best[i] = min(best[i], best[j])
        if best[i] < none and i < n
            best[i] = best[i] + price[i - 1]
    return -1 if best[n] >= none else best[n]`,python:`from prelude import *


def cheapest_hike(km, price, limit):
    n = len(km)
    None_ = 1000000000
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        best[i] = None_
        day = 0
        for j in range(i - 1, -1, -1):
            day += km[j]
            if day > limit:
                break
            best[i] = min(best[i], best[j])
        if best[i] < None_ and i < n:
            best[i] += price[i - 1]
    return -1 if best[n] >= None_ else best[n]
`,cpp:`int cheapestHike(vector<int>& km, vector<int>& price, int limit) {
    int n = (int) km.size(), none = 1000000000;
    vector<int> best(n + 1);
    for (int i = 1; i <= n; i++) {
        best[i] = none;
        int day = 0;
        for (int j = i - 1; j >= 0; j--) {
            day += km[j];
            if (day > limit) break;
            best[i] = min(best[i], best[j]);
        }
        if (best[i] < none && i < n) best[i] += price[i - 1];
    }
    return best[n] >= none ? -1 : best[n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CheapestHike(int[] km, int[] price, int limit) {
        int n = km.Length, none = 1000000000;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = none;
            int day = 0;
            for (int j = i - 1; j >= 0; j--) {
                day += km[j];
                if (day > limit) break;
                best[i] = Math.Min(best[i], best[j]);
            }
            if (best[i] < none && i < n) best[i] += price[i - 1];
        }
        return best[n] >= none ? -1 : best[n];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int cheapestHike(int* km, int kmSize, int* price, int priceSize, int limit) {
    int n = kmSize, none = 1000000000;
    int* best = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        best[i] = none;
        int day = 0;
        for (int j = i - 1; j >= 0; j--) {
            day += km[j];
            if (day > limit) break;
            best[i] = min(best[i], best[j]);
        }
        if (best[i] < none && i < n) best[i] += price[i - 1];
    }
    return best[n] >= none ? -1 : best[n];
}
`}}};export{e as default};