var e={n1261:{question:"A sports club makes at most `k` teams. Each person must be in exactly one team, and a team can have any size. For each team, look at the difference between its oldest and its youngest person.\nMake the **largest** of these differences as small as possible, and return it. `age` is in any order.",limits:`- 1 to 100,000 people, ages from 1 to 1,000,000,000 (in minutes)
- k from 1 to the number of people`,note:`Sorted: 2 3 4 9 11 14. One team has 2 3 4, with the difference 2. The other one has 9 11 14, with the difference 5. The answer is 5.`,hints:[`Does the order of the list matter? In a good solution, who is in a team with whom?`,`Sort. Then each team is a group of neighbours.`,`Guess a difference d. Put people into the team as long as they are at most d older than its youngest one. How many teams do you need?`],solution:`Sort the ages. Then each team can be a group of neighbours. Guess the largest allowed difference d. Start a team with the youngest person who is left, and take everybody who is at most d older. Count the teams. A larger d never needs more teams, so binary search finds the smallest d for which k teams are enough. Time O(n log n + n × log(largest age)), memory O(1) besides sorting.`,tests:{sig:`int fairest(int[] age, int k)`,tests:[[[[9,2,14,4,11,3],2],`5`],[[[7,7,8],3],`0`],[[[2],1],`0`],[[[2,7,6],2],`1`],[[[12,11,4,10,4],2],`2`],[[[7,4,7,2,4,2],2],`2`],[[[15,2,14,1,15,8,12,14],1],`14`],[[[5,6,10,6,8,8,11,17,24,4],2],`7`],[[[19,17,21,25,18,15,3,21,9,9,4,3],1],`22`],[[[22,28,14,26,28,22,17,1,34,22,27,31,13,4],3],`9`],[[[39,19,11,8,5,11,26,39,10,24,16,45,39,35,17,38],2],`19`]],seed:261,speed:`1418888`},answers:{java:`import java.util.*;

class Solution {
    static int fairest(int[] age, int k) {
        Arrays.sort(age);
        int lo = 0, hi = age[age.length - 1] - age[0];
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (teams(age, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static int teams(int[] age, int d) {
        int count = 1;
        int youngest = age[0];
        for (int a : age) {
            if (a - youngest > d) {
                count++;
                youngest = a;
            }
        }
        return count;
    }
}
`,pseudo:`function fairest(age, k)
    sort age
    lo = 0
    hi = age[length(age) - 1] - age[0]
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if teams(age, mid) <= k
            hi = mid
        else
            lo = mid + 1
    return lo

function teams(age, d)
    count = 1
    youngest = age[0]
    for each a in age
        if a - youngest > d
            count = count + 1
            youngest = a
    return count`,python:`from prelude import *


def fairest(age, k):
    age.sort()
    lo = 0
    hi = age[len(age) - 1] - age[0]
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if teams(age, mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


def teams(age, d):
    count = 1
    youngest = age[0]
    for a in age:
        if a - youngest > d:
            count += 1
            youngest = a
    return count
`,cpp:`int teams(vector<int>& age, int d) {
    int count = 1;
    int youngest = age[0];
    for (int a : age) {
        if (a - youngest > d) {
            count++;
            youngest = a;
        }
    }
    return count;
}

int fairest(vector<int>& age, int k) {
    sort(age.begin(), age.end());
    int lo = 0, hi = age[(int) age.size() - 1] - age[0];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (teams(age, mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Fairest(int[] age, int k) {
        Array.Sort(age);
        int lo = 0, hi = age[age.Length - 1] - age[0];
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (Teams(age, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static int Teams(int[] age, int d) {
        int count = 1;
        int youngest = age[0];
        foreach (int a in age) {
            if (a - youngest > d) {
                count++;
                youngest = a;
            }
        }
        return count;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

static int teams(int* age, int ageSize, int d) {
    int count = 1;
    int youngest = age[0];
    for (int i = 0; i < ageSize; i++) {
        int a = age[i];
        if (a - youngest > d) {
            count++;
            youngest = a;
        }
    }
    return count;
}

int fairest(int* age, int ageSize, int k) {
    qsort(age, ageSize, sizeof(int), by_value);
    int lo = 0, hi = age[ageSize - 1] - age[0];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (teams(age, ageSize, mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n1262:{question:"A shop writes down each change of a price. On day `day[i]`, the price becomes `price[i]`, and it stays like this until the next change. The days are sorted, and all are different. Before the first change, the price is 0.\nEach question is a pair [a, b] with a not later than b. Return for each question the price on day b minus the price on day a.",limits:`- 1 to 100,000 changes and 1 to 50,000 questions
- days and prices from 1 to 1,000,000,000`,note:`On day 4 the price is 50, and on day 10 it is 90: 40 more. On day 1 it is 0, and on day 8 it is 40. On the days 7 and 9 it is 40.`,hints:[`Which change tells you the price on day x?`,`The last one that is not after day x.`,`Find the first change after day x, and go one place back. What if there is no place before it?`],solution:`The price on day x comes from the last change that is not later than x. Find the first change with a day of at least x + 1 by binary search. The change just before it is the right one. If there is none, the price is 0. Do this for both days, and subtract. Time O(q × log n), memory O(1) besides the result.`,tests:{sig:`int[] differences(int[] day, int[] price, int[][] ask)`,tests:[[[[3,7,10],[50,40,90],[[4,10],[1,8],[7,9]]],`[40,40,0]`],[[[5],[8],[[5,5]]],`[0]`],[[[1],[3],[[1,3],[3,4],[4,4]]],`[0,0,0]`],[[[2,3,4],[1,3,1],[[4,10],[8,9],[3,9]]],`[0,0,-2]`],[[[4,7,11,12,14],[4,1,2,4,1],[[4,8],[11,12],[1,6]]],`[-3,2,4]`],[[[1,2,5,6,8,9],[3,1,5,3,2,2],[[2,17],[8,21],[7,17]]],`[1,0,-1]`],[[[2,4,8,10,12,15,18,20],[6,2,4,3,3,1,2,2],[[23,28],[14,27],[12,21]]],`[0,-1,-1]`],[[[3,4,5,8,12,13,16,18,21,24],[6,6,8,2,6,2,6,1,4,3],[[3,12],[15,29],[10,27]]],`[0,1,1]`],[[[1,4,6,7,10,14,17,20,23,25,28,30],[9,7,6,1,8,7,4,5,2,2,6,3],[[41,45],[16,23],[19,44]]],`[0,-5,-1]`],[[[1,5,6,8,10,12,15,17,19,20,21,24,28,30],[7,6,4,9,3,6,8,7,8,9,4,4,12,10],[[37,53],[14,16],[9,43]]],`[0,2,1]`],[[[1,5,9,11,12,14,15,18,19,20,24,27,30,31,32,36],[10,2,6,4,13,2,8,8,3,15,4,14,8,6,1,1],[[33,34],[7,62],[40,43]]],`[0,-1,0]`]],seed:262,speed:`#437070:144ecec4`},answers:{java:`import java.util.*;

class Solution {
    static int[] differences(int[] day, int[] price, int[][] ask) {
        int[] result = new int[ask.length];
        for (int i = 0; i < ask.length; i++) {
            int later = first(day, ask[i][1] + 1);
            int early = first(day, ask[i][0] + 1);
            if (later > 0) result[i] += price[later - 1];
            if (early > 0) result[i] -= price[early - 1];
        }
        return result;
    }

    static int first(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function differences(day, price, ask)
    result = new array of length(ask) times 0
    for i from 0 to length(ask) - 1
        later = first(day, ask[i][1] + 1)
        early = first(day, ask[i][0] + 1)
        if later > 0
            result[i] = result[i] + price[later - 1]
        if early > 0
            result[i] = result[i] - price[early - 1]
    return result

function first(a, x)
    lo = 0
    hi = length(a)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if a[mid] >= x
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def differences(day, price, ask):
    result = [0] * len(ask)
    for i in range(len(ask)):
        later = first(day, ask[i][1] + 1)
        early = first(day, ask[i][0] + 1)
        if later > 0:
            result[i] += price[later - 1]
        if early > 0:
            result[i] -= price[early - 1]
    return result


def first(a, x):
    lo = 0
    hi = len(a)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if a[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`int first(vector<int>& a, int x) {
    int lo = 0, hi = (int) a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

vector<int> differences(vector<int>& day, vector<int>& price, vector<vector<int>>& ask) {
    vector<int> result((int) ask.size());
    for (int i = 0; i < (int) ask.size(); i++) {
        int later = first(day, ask[i][1] + 1);
        int early = first(day, ask[i][0] + 1);
        if (later > 0) result[i] += price[later - 1];
        if (early > 0) result[i] -= price[early - 1];
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Differences(int[] day, int[] price, int[][] ask) {
        int[] result = new int[ask.Length];
        for (int i = 0; i < ask.Length; i++) {
            int later = First(day, ask[i][1] + 1);
            int early = First(day, ask[i][0] + 1);
            if (later > 0) result[i] += price[later - 1];
            if (early > 0) result[i] -= price[early - 1];
        }
        return result;
    }

    static int First(int[] a, int x) {
        int lo = 0, hi = a.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static int first(int* a, int aSize, int x) {
    int lo = 0, hi = aSize;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int* differences(int* day, int daySize, int* price, int priceSize, int** ask, int askSize, int* askColSize, int* returnSize) {
    int* result = calloc(askSize, sizeof(int));
    for (int i = 0; i < askSize; i++) {
        int later = first(day, daySize, ask[i][1] + 1);
        int early = first(day, daySize, ask[i][0] + 1);
        if (later > 0) result[i] += price[later - 1];
        if (early > 0) result[i] -= price[early - 1];
    }
    *returnSize = askSize;
    return result;
}
`}},n1263:{question:"Boxes stand in a row, and `weight[i]` is the weight of box i. You load them into at most `k` trucks. The order must stay: each truck gets a group of neighbouring boxes. All trucks are of the same type and can carry the same weight. Each truck also has only `m` places, so it can’t take more than `m` boxes.\nReturn the smallest weight that a truck must be able to carry. If it is not possible at all, return -1.",limits:`- 1 to 100,000 boxes, weights from 1 to 10,000
- k and m from 1 to 100,000`,note:`With only 2 places in each truck: 2 | 1 1 | 9 4 has the largest weight 13, and so has 2 1 | 1 9 | 4 with 10. This one is better. No other way is below 10.`,hints:[`When is it impossible? Only the number of places decides this.`,`Guess a weight. Load each truck until the next box is too heavy or no place is left.`,`A larger weight never needs more trucks. The smallest guess is the heaviest box.`],solution:`If k × m is smaller than the number of boxes, it is impossible. If not, search for the smallest weight limit. For a guess, load the boxes in order. Begin a new truck when the next box would be too heavy, or when the truck has m boxes. Loading as much as possible is never worse, because the next truck then starts later. If at most k trucks are used, the guess is large enough. Start with the heaviest box, and end with the sum of all. Time O(n × log(sum)), memory O(1).`,tests:{sig:`int smallestTruck(int[] weight, int k, int m)`,tests:[[[[2,1,1,9,4],3,2],`10`],[[[1,1,1],1,2],`-1`],[[[3],3,4],`3`],[[[3,5,7],1,5],`15`],[[[7,6,5,8,6],3,5],`13`],[[[9,4,1,6,5,5],4,4],`10`],[[[6,2,9,8,6,9,1,8],4,2],`17`],[[[10,1,4,11,4,1,9,2,6,2],1,3],`-1`],[[[4,2,5,13,7,9,1,11,4,10,13,14],2,3],`-1`],[[[1,14,16,9,11,1,4,6,1,1,8,4,5,5],1,2],`-1`],[[[10,13,2,14,17,14,15,8,17,9,15,9,2,6,19,17],2,3],`-1`]],seed:263,speed:`1669810`},answers:{java:`import java.util.*;

class Solution {
    static int smallestTruck(int[] weight, int k, int m) {
        if ((long) k * m < weight.length) return -1;
        int lo = 0, hi = 0;
        for (int w : weight) {
            lo = Math.max(lo, w);
            hi += w;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (trucks(weight, mid, m) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static int trucks(int[] weight, int limit, int m) {
        int count = 1, load = 0, boxes = 0;
        for (int w : weight) {
            if (load + w > limit || boxes == m) {
                count++;
                load = 0;
                boxes = 0;
            }
            load += w;
            boxes++;
        }
        return count;
    }
}
`,pseudo:`function smallestTruck(weight, k, m)
    if k * m < length(weight)
        return -1
    lo = 0
    hi = 0
    for each w in weight
        lo = max(lo, w)
        hi = hi + w
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if trucks(weight, mid, m) <= k
            hi = mid
        else
            lo = mid + 1
    return lo

function trucks(weight, limit, m)
    count = 1
    load = 0
    boxes = 0
    for each w in weight
        if load + w > limit or boxes == m
            count = count + 1
            load = 0
            boxes = 0
        load = load + w
        boxes = boxes + 1
    return count`,python:`from prelude import *


def smallest_truck(weight, k, m):
    if k * m < len(weight):
        return -1
    lo = 0
    hi = 0
    for w in weight:
        lo = max(lo, w)
        hi += w
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if trucks(weight, mid, m) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


def trucks(weight, limit, m):
    count = 1
    load = 0
    boxes = 0
    for w in weight:
        if load + w > limit or boxes == m:
            count += 1
            load = 0
            boxes = 0
        load += w
        boxes += 1
    return count
`,cpp:`int trucks(vector<int>& weight, int limit, int m) {
    int count = 1, load = 0, boxes = 0;
    for (int w : weight) {
        if (load + w > limit || boxes == m) {
            count++;
            load = 0;
            boxes = 0;
        }
        load += w;
        boxes++;
    }
    return count;
}

int smallestTruck(vector<int>& weight, int k, int m) {
    if ((long long) k * m < (int) weight.size()) return -1;
    int lo = 0, hi = 0;
    for (int w : weight) {
        lo = max(lo, w);
        hi += w;
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (trucks(weight, mid, m) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestTruck(int[] weight, int k, int m) {
        if ((long) k * m < weight.Length) return -1;
        int lo = 0, hi = 0;
        foreach (int w in weight) {
            lo = Math.Max(lo, w);
            hi += w;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (Trucks(weight, mid, m) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static int Trucks(int[] weight, int limit, int m) {
        int count = 1, load = 0, boxes = 0;
        foreach (int w in weight) {
            if (load + w > limit || boxes == m) {
                count++;
                load = 0;
                boxes = 0;
            }
            load += w;
            boxes++;
        }
        return count;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int trucks(int* weight, int weightSize, int limit, int m) {
    int count = 1, load = 0, boxes = 0;
    for (int i = 0; i < weightSize; i++) {
        int w = weight[i];
        if (load + w > limit || boxes == m) {
            count++;
            load = 0;
            boxes = 0;
        }
        load += w;
        boxes++;
    }
    return count;
}

int smallestTruck(int* weight, int weightSize, int k, int m) {
    if ((long long) k * m < weightSize) return -1;
    int lo = 0, hi = 0;
    for (int i = 0; i < weightSize; i++) {
        int w = weight[i];
        lo = max(lo, w);
        hi += w;
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (trucks(weight, weightSize, mid, m) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n1264:{question:"A very long fence has posts with the numbers 1, 2, 3 and so on. One child puts a red ribbon on every `a`-th post. Another child puts a blue ribbon on every `b`-th post. If a post has both ribbons, the wind takes both away.\nReturn the number of the `k`-th post that still has a ribbon.",limits:`- a and b from 1 to 100,000, and they are different
- k from 1 to 1,000,000,000`,note:`Red: 2, 4, 6, 8, 10. Blue: 3, 6, 9. The post 6 has both, so it has none. What is left: 2, 3, 4, 8, 9. The fifth one is 9.`,hints:[`How many posts from 1 to x have a red ribbon? You don’t need to walk along the fence.`,`It is x / a, rounded down. Posts with both are the multiples of the smallest common multiple.`,`So you can count the posts with a ribbon up to x in one step. This count never goes down. Search for the first x with at least k.`],solution:`Up to post x there are x / a red ribbons and x / b blue ones, rounded down. A post with both is counted twice, but it must count 0 times. So take away 2 × (x / l), where l is the smallest common multiple of a and b. This number never goes down when x grows. So search for the first x with at least k posts. At most every second multiple of the smaller number is lost, so 2 × k × min(a, b) is always far enough. Use 64-bit numbers. Time O(log(k × a)), memory O(1).`,tests:{sig:`long kthPost(int a, int b, int k)`,tests:[[[2,3,5],`9`],[[1,2,3],`5`],[[7,10,16],`77`],[[6,10,14],`70`],[[8,15,2],`15`],[[6,9,10],`60`],[[6,11,3],`12`],[[9,14,1],`9`],[[2,3,13],`26`],[[2,8,16],`42`],[[6,11,1],`6`]],seed:264,speed:`65837036971200`},answers:{java:`import java.util.*;

class Solution {
    static long kthPost(int a, int b, int k) {
        long x = a, y = b;
        while (y > 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        long both = (long) a / x * b;
        long lo = 1, hi = 2L * k * Math.min(a, b);
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid / a + mid / b - 2 * (mid / both) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function kthPost(a, b, k)
    x = a
    y = b
    while y > 0
        rest = x % y
        x = y
        y = rest
    both = floor(a / x) * b
    lo = 1
    hi = 2 * k * min(a, b)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if floor(mid / a) + floor(mid / b) - 2 * floor(mid / both) >= k
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def kth_post(a, b, k):
    x = a
    y = b
    while y > 0:
        rest = x % y
        x = y
        y = rest
    both = (a // x) * b
    lo = 1
    hi = 2 * k * min(a, b)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if (mid // a) + (mid // b) - 2 * (mid // both) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`long long kthPost(int a, int b, int k) {
    long long x = a, y = b;
    while (y > 0) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    long long both = (long long) a / x * b;
    long long lo = 1, hi = 2LL * k * min(a, b);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid / a + mid / b - 2 * (mid / both) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long KthPost(int a, int b, int k) {
        long x = a, y = b;
        while (y > 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        long both = (long) a / x * b;
        long lo = 1, hi = 2L * k * Math.Min(a, b);
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid / a + mid / b - 2 * (mid / both) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long kthPost(int a, int b, int k) {
    long long x = a, y = b;
    while (y > 0) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    long long both = (long long) a / x * b;
    long long lo = 1, hi = 2LL * k * min(a, b);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid / a + mid / b - 2 * (mid / both) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}}};export{e as default};