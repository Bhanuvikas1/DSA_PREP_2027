var e={n1231:{question:"A door counts guests. `time` is a sorted list with the minute in which each guest came. Several guests can come in the same minute.\nEach question is a pair [from, to]. Return for each question how many guests came from minute `from` to minute `to`. Both minutes count.",limits:`- 1 to 100,000 guests and 1 to 50,000 questions
- minutes from 0 to 1,000,000,000, and from is not larger than to`,note:`From 5 to 9 came the guests 5, 5, 5 and 9: that is 4. From 3 to 4 nobody came. From 0 to 20 came all 6.`,hints:[`The list is sorted. So all guests of a question stand next to each other.`,`You need two borders: the first guest with at least "from", and the first guest after "to".`,`Minutes are whole numbers. So "after to" is the same as "at least to + 1". One helper is enough.`],solution:`Write one helper: the first position with a value of at least x. If there is none, it returns the length of the list. The guests of a question start at first(from) and end just before first(to + 1). The difference is the number of guests. Each question needs two binary searches. Time O(q × log n), memory O(1) besides the result.`,tests:{sig:`int[] guests(int[] time, int[][] ask)`,tests:[[[[2,5,5,5,9,12],[[5,9],[3,4],[0,20]]],`[4,0,6]`],[[[7],[[7,7]]],`[1]`],[[[3],[[0,2],[0,1],[1,1]]],`[0,0,0]`],[[[0,3,3],[[1,2],[1,2],[0,0]]],`[0,0,1]`],[[[0,0,1,2,2],[[4,4],[3,3],[1,2]]],`[0,0,3]`],[[[1,3,4,4,4,5],[[3,5],[3,3],[2,5]]],`[5,1,5]`],[[[0,1,2,3,4,4,5,6],[[1,1],[3,6],[2,3]]],`[1,5,2]`],[[[0,1,2,3,3,3,4,4,7,7],[[0,1],[2,5],[0,0]]],`[2,6,1]`],[[[0,0,1,2,2,2,3,4,6,7,8,8],[[2,7],[0,9],[0,7]]],`[7,12,10]`],[[[0,1,1,1,4,5,7,7,8,10,10,10,10,11],[[6,7],[6,12],[5,10]]],`[2,8,8]`],[[[0,0,1,3,3,5,6,7,8,9,10,12,13,13,13,13],[[0,15],[5,8],[3,7]]],`[16,4,5]`]],seed:231,speed:`#289209:918ff081`},answers:{java:`import java.util.*;

class Solution {
    static int[] guests(int[] time, int[][] ask) {
        int[] result = new int[ask.length];
        for (int i = 0; i < ask.length; i++) {
            result[i] = first(time, ask[i][1] + 1) - first(time, ask[i][0]);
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
`,pseudo:`function guests(time, ask)
    result = new array of length(ask) times 0
    for i from 0 to length(ask) - 1
        result[i] = first(time, ask[i][1] + 1) - first(time, ask[i][0])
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


def guests(time, ask):
    result = [0] * len(ask)
    for i in range(len(ask)):
        result[i] = first(time, ask[i][1] + 1) - first(time, ask[i][0])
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

vector<int> guests(vector<int>& time, vector<vector<int>>& ask) {
    vector<int> result((int) ask.size());
    for (int i = 0; i < (int) ask.size(); i++) {
        result[i] = first(time, ask[i][1] + 1) - first(time, ask[i][0]);
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Guests(int[] time, int[][] ask) {
        int[] result = new int[ask.Length];
        for (int i = 0; i < ask.Length; i++) {
            result[i] = First(time, ask[i][1] + 1) - First(time, ask[i][0]);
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

int* guests(int* time, int timeSize, int** ask, int askSize, int* askColSize, int* returnSize) {
    int* result = calloc(askSize, sizeof(int));
    for (int i = 0; i < askSize; i++) {
        result[i] = first(time, timeSize, ask[i][1] + 1) - first(time, timeSize, ask[i][0]);
    }
    *returnSize = askSize;
    return result;
}
`}},n1232:{question:"Mia saves money, and her amount never goes down. `mia[i]` is her amount on day i. Tom spends money, and his amount never goes up. `tom[i]` is his amount on the same day.\nReturn the first day on which Mia has **more** than Tom. If there is no such day, return -1. Look at as few days as possible.",limits:`- 1 to 100,000 days, amounts from 0 to 1,000,000,000
- both lists have the same length`,note:`On day 2 both have 4. On day 3, Mia has 8 and Tom has 4. So the answer is 3.`,hints:[`No list has the number you look for. But you can ask a yes-or-no question for each day.`,`"Does Mia have more than Tom?" Once the answer is yes, can it become no again?`,`So the answers are no, no, no, yes, yes. Find the first yes.`],solution:`Ask for each day: does Mia have more than Tom? Mia never gets less, and Tom never gets more. So after the first yes, every later day is also a yes. That is all that binary search needs. If the middle day is a yes, the answer is there or earlier. If it is a no, the answer is later. If no day is a yes, the search ends at n, and the answer is -1. Time O(log n), memory O(1).`,tests:{sig:`int firstDayAhead(int[] mia, int[] tom)`,tests:[[[[1,3,4,8,8],[9,7,4,4,2]],`3`],[[[1,2],[5,5]],`-1`],[[[1],[4]],`-1`],[[[0,1,2],[4,3,0]],`2`],[[[1,2,3,3,3],[4,4,3,2,1]],`3`],[[[1,3,3,3,5,5],[7,4,3,3,1,1]],`4`],[[[0,0,0,2,3,4,4,6],[8,6,5,5,3,2,1,0]],`5`],[[[2,3,4,4,4,6,6,6,8,8],[10,10,9,7,7,6,4,2,1,0]],`6`],[[[0,0,0,1,2,3,4,4,6,9,10,10],[12,12,12,10,8,8,8,8,4,4,4,3]],`8`],[[[0,0,1,2,2,4,5,6,6,6,7,7,9,10],[14,13,12,11,10,9,8,4,4,3,2,1,1,1]],`7`],[[[0,0,1,2,3,4,5,5,5,10,10,12,13,13,14,15],[16,15,15,14,14,13,12,9,7,7,7,5,5,5,3,1]],`9`]],seed:232,speed:`49998`},answers:{java:`import java.util.*;

class Solution {
    static int firstDayAhead(int[] mia, int[] tom) {
        int lo = 0, hi = mia.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mia[mid] > tom[mid]) hi = mid;
            else lo = mid + 1;
        }
        if (lo == mia.length) return -1;
        return lo;
    }
}
`,pseudo:`function firstDayAhead(mia, tom)
    lo = 0
    hi = length(mia)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if mia[mid] > tom[mid]
            hi = mid
        else
            lo = mid + 1
    if lo == length(mia)
        return -1
    return lo`,python:`from prelude import *


def first_day_ahead(mia, tom):
    lo = 0
    hi = len(mia)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if mia[mid] > tom[mid]:
            hi = mid
        else:
            lo = mid + 1
    if lo == len(mia):
        return -1
    return lo
`,cpp:`int firstDayAhead(vector<int>& mia, vector<int>& tom) {
    int lo = 0, hi = (int) mia.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (mia[mid] > tom[mid]) hi = mid;
        else lo = mid + 1;
    }
    if (lo == (int) mia.size()) return -1;
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstDayAhead(int[] mia, int[] tom) {
        int lo = 0, hi = mia.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mia[mid] > tom[mid]) hi = mid;
            else lo = mid + 1;
        }
        if (lo == mia.Length) return -1;
        return lo;
    }
}
`,c:`int firstDayAhead(int* mia, int miaSize, int* tom, int tomSize) {
    int lo = 0, hi = miaSize;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (mia[mid] > tom[mid]) hi = mid;
        else lo = mid + 1;
    }
    if (lo == miaSize) return -1;
    return lo;
}
`}},n1233:{question:"A shop has its products sorted by price, from cheap to dear. Many products can have the same price. Each customer wants a product with the **highest price they can pay**.\n`money[i]` is what customer i has. Return for each customer how many products they can choose from. If a customer can’t pay for any product, the number is 0. Nobody really buys anything, so the shop doesn’t change.",limits:`- 1 to 100,000 products and 1 to 50,000 customers
- prices from 1 to 1,000,000,000, money from 0 to 1,000,000,000`,note:`With 5, the highest possible price is 4, and there are 3 such products. With 7, there are 2. With 1, nothing is cheap enough.`,hints:[`First find the highest price that the customer can pay. Where does it stand in the list?`,`It stands just before the first price that is larger than the money.`,`Now you know this price. Where does its group begin?`],solution:`Use a helper that finds the first position with a price of at least x. The first product that is too expensive is at first(money + 1). If this is 0, the customer can buy nothing. If not, the product just before it has the highest possible price p. Its group begins at first(p). The difference of the two positions is the answer. Time O(q × log n), memory O(1) besides the result.`,tests:{sig:`int[] choices(int[] price, int[] money)`,tests:[[[[2,4,4,4,7,7],[5,7,1]],`[3,2,0]`],[[[3],[3]],`[1]`],[[[4],[3,11,2]],`[0,1,0]`],[[[2,4,6],[2,11,2]],`[1,1,1]`],[[[2,4,6,8,8],[5,11,9]],`[1,2,2]`],[[[4,4,4,8,8,10],[9,0,5]],`[2,0,3]`],[[[2,4,4,4,6,8,10,10],[9,2,10]],`[1,1,2]`],[[[2,2,2,4,6,6,6,6,8,8],[2,0,0]],`[3,0,0]`],[[[2,2,4,4,4,4,6,6,8,10,10,10],[6,10,7]],`[2,3,2]`],[[[2,2,2,6,6,6,6,8,8,8,8,10,10,10],[1,3,11]],`[0,3,3]`],[[[2,2,4,4,4,4,4,4,6,6,6,8,8,8,10,10],[9,2,2]],`[3,2,2]`]],seed:233,speed:`#100006:65f93a8d`},answers:{java:`import java.util.*;

class Solution {
    static int[] choices(int[] price, int[] money) {
        int[] result = new int[money.length];
        for (int i = 0; i < money.length; i++) {
            int end = first(price, money[i] + 1);
            if (end > 0) result[i] = end - first(price, price[end - 1]);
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
`,pseudo:`function choices(price, money)
    result = new array of length(money) times 0
    for i from 0 to length(money) - 1
        end = first(price, money[i] + 1)
        if end > 0
            result[i] = end - first(price, price[end - 1])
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


def choices(price, money):
    result = [0] * len(money)
    for i in range(len(money)):
        end = first(price, money[i] + 1)
        if end > 0:
            result[i] = end - first(price, price[end - 1])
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

vector<int> choices(vector<int>& price, vector<int>& money) {
    vector<int> result((int) money.size());
    for (int i = 0; i < (int) money.size(); i++) {
        int end = first(price, money[i] + 1);
        if (end > 0) result[i] = end - first(price, price[end - 1]);
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Choices(int[] price, int[] money) {
        int[] result = new int[money.Length];
        for (int i = 0; i < money.Length; i++) {
            int end = First(price, money[i] + 1);
            if (end > 0) result[i] = end - First(price, price[end - 1]);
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

int* choices(int* price, int priceSize, int* money, int moneySize, int* returnSize) {
    int* result = calloc(moneySize, sizeof(int));
    for (int i = 0; i < moneySize; i++) {
        int end = first(price, priceSize, money[i] + 1);
        if (end > 0) result[i] = end - first(price, priceSize, price[end - 1]);
    }
    *returnSize = moneySize;
    return result;
}
`}},n1234:{question:"A dance teacher looks for pairs. `height` has the heights of all dancers, in any order. Two dancers fit together if their heights differ by **at least** `low` and **at most** `high`.\nReturn the number of pairs that fit. Each pair counts once.",limits:`- 1 to 100,000 dancers, heights from 1 to 1,000,000,000
- low is at least 1 and not larger than high, and high is at most 1,000,000,000`,note:`160 and 170 differ by 10. 160 and 168 differ by 8. 170 and 175 differ by 5. 168 and 175 differ by 7. The other two pairs differ by 15 and by 2. So 4 pairs fit.`,hints:[`Does the order of the list matter? If not, you may sort it.`,`Fix the smaller dancer with height h. Which heights fit?`,`From h + low to h + high. In a sorted list, they stand next to each other. Find both borders.`],solution:`Sort the heights. For each dancer with height h, count the taller partners from h + low to h + high. In the sorted list this is one group. It begins at the first height of at least h + low, and it ends before the first height of at least h + high + 1. Because low is at least 1, the partner is always taller, so each pair is counted once. The sum h + high + 1 can be just over 2 billion, and that still fits into 32 bits. Use a 64-bit number for the result. Time O(n log n), memory O(1) besides sorting.`,tests:{sig:`long pairs(int[] height, int low, int high)`,tests:[[[[170,160,175,168],5,10],`4`],[[[5,5],1,3],`0`],[[[1],2,6],`0`],[[[5,4,5],2,5],`0`],[[[4,5,6,4,3],2,4],`4`],[[[8,3,5,8,2,5],1,5],`11`],[[[4,1,5,2,5,5,1,6],1,3],`15`],[[[1,9,11,11,10,9,2,5,5,9],1,5],`24`],[[[10,12,4,6,6,3,1,8,3,2,8,5],1,3],`30`],[[[1,6,11,8,8,11,4,15,8,3,7,1,4,7],3,4],`29`],[[[3,14,18,17,10,14,1,17,8,7,9,11,8,5,18,5],1,4],`44`]],seed:234,speed:`2552832312`},answers:{java:`import java.util.*;

class Solution {
    static long pairs(int[] height, int low, int high) {
        Arrays.sort(height);
        long count = 0;
        for (int h : height) {
            count += first(height, h + high + 1) - first(height, h + low);
        }
        return count;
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
`,pseudo:`function pairs(height, low, high)
    sort height
    count = 0
    for each h in height
        count = count + first(height, h + high + 1) - first(height, h + low)
    return count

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


def pairs(height, low, high):
    height.sort()
    count = 0
    for h in height:
        count += first(height, h + high + 1) - first(height, h + low)
    return count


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

long long pairs(vector<int>& height, int low, int high) {
    sort(height.begin(), height.end());
    long long count = 0;
    for (int h : height) {
        count += first(height, h + high + 1) - first(height, h + low);
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Pairs(int[] height, int low, int high) {
        Array.Sort(height);
        long count = 0;
        foreach (int h in height) {
            count += First(height, h + high + 1) - First(height, h + low);
        }
        return count;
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
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

static int first(int* a, int aSize, int x) {
    int lo = 0, hi = aSize;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

long long pairs(int* height, int heightSize, int low, int high) {
    qsort(height, heightSize, sizeof(int), by_value);
    long long count = 0;
    for (int i = 0; i < heightSize; i++) {
        int h = height[i];
        count += first(height, heightSize, h + high + 1) - first(height, heightSize, h + low);
    }
    return count;
}
`}}};export{e as default};