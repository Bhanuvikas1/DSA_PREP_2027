var e={n1221:{question:"Rain drops run down a window, one after another. `size[i]` is the size of drop i. A new drop stops behind the last one. If both have the **same** size s, they join and become one drop of size s + 1. This drop can join again with the one before it.\nReturn the sizes of the drops at the end, from the first to the last.",limits:`- 1 to 100,000 drops, sizes from 1 to 1,000,000,000`,note:`The two drops of size 1 become a 2. It joins with the 2 before it and becomes a 3. This joins with the first 3 and becomes a 4. Then the 5 comes. At the end: 4 and 5.`,hints:[`With which drop can a new drop join? Only with the last one.`,`After joining, the new drop meets the one before. Repeat with while.`,`Keep the drops in a stack.`],solution:`Keep the drops in a stack. For each new drop: while the top has the same size, take it off and make the new drop larger by 1. Then put the new drop on top. Each drop is put on once and taken off at most once, so all joins together are at most n. Time O(n), memory O(n).`,tests:{sig:`int[] dropsLeft(int[] size)`,tests:[[[[3,2,1,1,5]],`[4,5]`],[[[4,4,4]],`[5,4]`],[[[2]],`[2]`],[[[3,2,1]],`[3,2,1]`],[[[2,3,1,2,1]],`[2,3,1,2,1]`],[[[3,1,3,3,2,2]],`[3,1,4,3]`],[[[2,3,2,2,3,2,2,1]],`[2,5,1]`],[[[1,1,1,3,2,2,1,3,2,3]],`[2,1,4,1,3,2,3]`],[[[3,3,3,2,3,2,2,2,1,2,1,3]],`[4,3,2,4,2,1,2,1,3]`],[[[1,3,2,2,3,3,2,2,1,3,2,2,1,2]],`[1,5,3,1,4,1,2]`],[[[1,2,3,3,2,3,3,3,3,2,2,2,3,1,3,3]],`[1,2,4,2,5,3,2,3,1,4]`]],seed:221,speed:`#118355:e187a219`},answers:{java:`import java.util.*;

class Solution {
    static int[] dropsLeft(int[] size) {
        int[] row = new int[size.length];
        int count = 0;
        for (int drop : size) {
            int now = drop;
            while (count > 0 && row[count - 1] == now) {
                count--;
                now++;
            }
            row[count] = now;
            count++;
        }
        return Arrays.copyOf(row, count);
    }
}
`,pseudo:`function dropsLeft(size)
    row = new array of length(size) times 0
    count = 0
    for each drop in size
        now = drop
        while count > 0 and row[count - 1] == now
            count = count - 1
            now = now + 1
        row[count] = now
        count = count + 1
    return the first count of row`,python:`from prelude import *


def drops_left(size):
    row = [0] * len(size)
    count = 0
    for drop in size:
        now = drop
        while count > 0 and row[count - 1] == now:
            count -= 1
            now += 1
        row[count] = now
        count += 1
    return row[:count]
`,cpp:`vector<int> dropsLeft(vector<int>& size) {
    vector<int> row((int) size.size());
    int count = 0;
    for (int drop : size) {
        int now = drop;
        while (count > 0 && row[count - 1] == now) {
            count--;
            now++;
        }
        row[count] = now;
        count++;
    }
    return vector<int>(row.begin(), row.begin() + count);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] DropsLeft(int[] size) {
        int[] row = new int[size.Length];
        int count = 0;
        foreach (int drop in size) {
            int now = drop;
            while (count > 0 && row[count - 1] == now) {
                count--;
                now++;
            }
            row[count] = now;
            count++;
        }
        return row.Take(count).ToArray();
    }
}
`,c:`int* dropsLeft(int* size, int sizeSize, int* returnSize) {
    int* row = calloc(sizeSize, sizeof(int));
    int count = 0;
    for (int i = 0; i < sizeSize; i++) {
        int drop = size[i];
        int now = drop;
        while (count > 0 && row[count - 1] == now) {
            count--;
            now++;
        }
        row[count] = now;
        count++;
    }
    *returnSize = count;
    return row;
}
`}},n1222:{question:"You buy a concert ticket on one day and sell it on a **later** day. `price[i]` is the price on day i. A ticket that you buy on day i can be sold until day i + `k`. You do this only once.\nReturn the largest possible profit. If no profit is possible, return 0.",limits:`- 1 to 100,000 days, prices from 1 to 1,000,000,000
- k from 1 to 100,000`,note:`Buy for 4 and sell for 12, two days later. That is 8. To buy for 2 and sell for 12 is not possible, because this ticket is not valid any more. Buying for 2 and selling for 9 gives 7.`,hints:[`Fix the day on which you sell. On which days could you have bought?`,`You want the smallest price of the last k days. This is the minimum of a moving window.`,`If a new price is lower than an older one, can the older one still be useful later?`],solution:`For each day to sell, you need the smallest price of the k days before. Keep a deque with positions, and their prices rise from front to back. First remove the front if it is more than k days old. Then compare today with the front. After that, remove all prices at the back that are not lower than today, because today is cheaper and stays valid longer. Then add today. Time O(n), memory O(k).`,tests:{sig:`int bestProfit(int[] price, int k)`,tests:[[[[2,9,4,5,12],2],`8`],[[[5,3],1],`0`],[[[3],1],`0`],[[[3,3,2],1],`0`],[[[2,3,2,1,3],2],`2`],[[[1,4,1,4,4,5],3],`4`],[[[3,6,3,5,5,1,2,3],2],`3`],[[[2,4,8,8,4,2,1,5,6,6],1],`4`],[[[10,5,8,2,6,3,5,1,10,9,7,5],3],`9`],[[[9,1,8,2,3,11,2,5,1,9,1,7,6,11],2],`9`],[[[5,6,13,2,5,6,5,15,6,14,7,9,9,13,2,10],1],`10`]],seed:222,speed:`94868581`},answers:{java:`import java.util.*;

class Solution {
    static int bestProfit(int[] price, int k) {
        int n = price.length;
        int[] line = new int[n];
        int head = 0, tail = 0, best = 0;
        for (int i = 0; i < n; i++) {
            if (head < tail && line[head] < i - k) head++;
            if (head < tail) best = Math.max(best, price[i] - price[line[head]]);
            while (head < tail && price[line[tail - 1]] >= price[i]) tail--;
            line[tail] = i;
            tail++;
        }
        return best;
    }
}
`,pseudo:`function bestProfit(price, k)
    n = length(price)
    line = new array of n times 0
    head = 0
    tail = 0
    best = 0
    for i from 0 to n - 1
        if head < tail and line[head] < i - k
            head = head + 1
        if head < tail
            best = max(best, price[i] - price[line[head]])
        while head < tail and price[line[tail - 1]] >= price[i]
            tail = tail - 1
        line[tail] = i
        tail = tail + 1
    return best`,python:`from prelude import *


def best_profit(price, k):
    n = len(price)
    line = [0] * n
    head = 0
    tail = 0
    best = 0
    for i in range(n):
        if head < tail and line[head] < i - k:
            head += 1
        if head < tail:
            best = max(best, price[i] - price[line[head]])
        while head < tail and price[line[tail - 1]] >= price[i]:
            tail -= 1
        line[tail] = i
        tail += 1
    return best
`,cpp:`int bestProfit(vector<int>& price, int k) {
    int n = (int) price.size();
    vector<int> line(n);
    int head = 0, tail = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (head < tail && line[head] < i - k) head++;
        if (head < tail) best = max(best, price[i] - price[line[head]]);
        while (head < tail && price[line[tail - 1]] >= price[i]) tail--;
        line[tail] = i;
        tail++;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestProfit(int[] price, int k) {
        int n = price.Length;
        int[] line = new int[n];
        int head = 0, tail = 0, best = 0;
        for (int i = 0; i < n; i++) {
            if (head < tail && line[head] < i - k) head++;
            if (head < tail) best = Math.Max(best, price[i] - price[line[head]]);
            while (head < tail && price[line[tail - 1]] >= price[i]) tail--;
            line[tail] = i;
            tail++;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int bestProfit(int* price, int priceSize, int k) {
    int n = priceSize;
    int* line = calloc(n, sizeof(int));
    int head = 0, tail = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (head < tail && line[head] < i - k) head++;
        if (head < tail) best = max(best, price[i] - price[line[head]]);
        while (head < tail && price[line[tail - 1]] >= price[i]) tail--;
        line[tail] = i;
        tail++;
    }
    return best;
}
`}},n1223:{question:`Bumper cars stand in a row. \`car[i]\` is never 0. A number larger than 0 is a car that drives to the right, and a number below 0 is one that drives to the left. Without the sign, the number is the strength of the car. All cars start together and have the same speed.
When two cars crash, the weaker one is out. The stronger one goes on, but it **loses** the strength of the other one. If both are equally strong, both are out.
Return the cars that are left at the end, in their order, with their sign and the strength that is left.`,limits:`- 1 to 100,000 cars, strengths from 1 to 1,000,000,000`,note:`The 4 and the -6 crash. The -6 wins and has 2 left. It crashes with the 9, which has 7 left. Then the -5 comes: 2 left. The -2 and the 3 meet nobody.`,hints:[`Which two neighbours can crash? The left one must drive to the right, and the right one to the left.`,`Go from left to right. A car that drives to the right waits in a stack.`,`A car that drives to the left crashes with the top of the stack, again and again, until one of them wins for good.`],solution:`Go through the cars from left to right, and keep the cars that are left in a stack. A car that drives to the right is put on the stack. A car that drives to the left crashes with the top while the top drives to the right. If the top is weaker, it goes out, and the new car loses this strength. If the top is stronger, it loses the strength of the new car, and the new car is out. If both are equal, both are out. Each car goes out at most once. Time O(n), memory O(n).`,tests:{sig:`int[] carsLeft(int[] car)`,tests:[[[[-2,9,4,-6,-5,3]],`[-2,2,3]`],[[[3,-3]],`[]`],[[[-3]],`[-3]`],[[[-2,-1,-2]],`[-2,-1,-2]`],[[[-2,3,-4,2,-3]],`[-2,-1,-1]`],[[[1,3,4,2,2,-2]],`[1,3,4,2]`],[[[6,6,6,2,-6,-1,-3,-2]],`[6,2]`],[[[7,4,1,6,7,-3,2,-4,6,-5]],`[7,4,1,6,2,1]`],[[[9,-9,1,10,4,-2,6,-2,-2,6,-7,2]],`[1,10,2,1,2]`],[[[2,-8,3,-2,-3,12,3,2,7,-11,-4,-2,-9,5]],`[-6,-2,-2,5]`],[[[-11,8,-10,14,-8,10,-3,-9,-14,-5,-7,2,-1,-3,-9,10]],`[-11,-2,-10,-5,-7,-2,-9,10]`]],seed:223,speed:`#10816:4d1cb6bf`},answers:{java:`import java.util.*;

class Solution {
    static int[] carsLeft(int[] car) {
        int[] row = new int[car.length];
        int count = 0;
        for (int c : car) {
            int now = c;
            while (now < 0 && count > 0 && row[count - 1] > 0) {
                int sum = row[count - 1] + now;
                if (sum > 0) {
                    row[count - 1] = sum;
                    now = 0;
                } else {
                    count--;
                    now = sum;
                }
            }
            if (now != 0) {
                row[count] = now;
                count++;
            }
        }
        return Arrays.copyOf(row, count);
    }
}
`,pseudo:`function carsLeft(car)
    row = new array of length(car) times 0
    count = 0
    for each c in car
        now = c
        while now < 0 and count > 0 and row[count - 1] > 0
            sum = row[count - 1] + now
            if sum > 0
                row[count - 1] = sum
                now = 0
            else
                count = count - 1
                now = sum
        if now != 0
            row[count] = now
            count = count + 1
    return the first count of row`,python:`from prelude import *


def cars_left(car):
    row = [0] * len(car)
    count = 0
    for c in car:
        now = c
        while now < 0 and count > 0 and row[count - 1] > 0:
            total = row[count - 1] + now
            if total > 0:
                row[count - 1] = total
                now = 0
            else:
                count -= 1
                now = total
        if now != 0:
            row[count] = now
            count += 1
    return row[:count]
`,cpp:`vector<int> carsLeft(vector<int>& car) {
    vector<int> row((int) car.size());
    int count = 0;
    for (int c : car) {
        int now = c;
        while (now < 0 && count > 0 && row[count - 1] > 0) {
            int sum = row[count - 1] + now;
            if (sum > 0) {
                row[count - 1] = sum;
                now = 0;
            } else {
                count--;
                now = sum;
            }
        }
        if (now != 0) {
            row[count] = now;
            count++;
        }
    }
    return vector<int>(row.begin(), row.begin() + count);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] CarsLeft(int[] car) {
        int[] row = new int[car.Length];
        int count = 0;
        foreach (int c in car) {
            int now = c;
            while (now < 0 && count > 0 && row[count - 1] > 0) {
                int sum = row[count - 1] + now;
                if (sum > 0) {
                    row[count - 1] = sum;
                    now = 0;
                } else {
                    count--;
                    now = sum;
                }
            }
            if (now != 0) {
                row[count] = now;
                count++;
            }
        }
        return row.Take(count).ToArray();
    }
}
`,c:`int* carsLeft(int* car, int carSize, int* returnSize) {
    int* row = calloc(carSize, sizeof(int));
    int count = 0;
    for (int i = 0; i < carSize; i++) {
        int c = car[i];
        int now = c;
        while (now < 0 && count > 0 && row[count - 1] > 0) {
            int sum = row[count - 1] + now;
            if (sum > 0) {
                row[count - 1] = sum;
                now = 0;
            } else {
                count--;
                now = sum;
            }
        }
        if (now != 0) {
            row[count] = now;
            count++;
        }
    }
    *returnSize = count;
    return row;
}
`}},n1224:{question:"`temp[i]` is the temperature on day i. A stretch of `k` days in a row is calm if its warmest and its coldest day differ by **at most** `d` degrees.\nReturn the number of days that belong to at least one calm stretch.",limits:`- 1 to 100,000 days, temperatures from -1,000,000 to 1,000,000
- k from 1 to the number of days, d from 0 to 1,000,000`,note:`The stretch 6 8 7 is calm, because 8 - 6 = 2. All other stretches of 3 days differ by more than 2. So 3 days belong to a calm stretch.`,hints:[`For each stretch you need the largest and the smallest number. How do you get one of them in a moving window?`,`Use two deques: one for the maximum and one for the minimum.`,`Calm stretches can overlap. Remember up to which day you have counted already.`],solution:`Slide a window of k days, with one deque for the maximum and one for the minimum. Both hold positions. In the first one the temperatures fall, and in the second one they rise. If the two fronts differ by at most d, the stretch from i - k + 1 to i is calm. To count each day only once, remember the last day that was counted. Then add only the days after it. Time O(n), memory O(k).`,tests:{sig:`int calmDays(int[] temp, int k, int d)`,tests:[[[[5,6,8,7,2,3],3,2],`3`],[[[1,9],2,3],`0`],[[[3],1,3],`1`],[[[2,1,5],2,3],`2`],[[[5,2,6,2,5],2,2],`0`],[[[6,6,6,1,4,2],3,2],`3`],[[[3,1,3,1,4,4,3,3],1,2],`8`],[[[5,3,3,6,3,4,3,5,3,2],1,1],`10`],[[[3,2,5,3,4,2,1,4,1,5,6,6],2,1],`9`],[[[5,6,1,4,4,2,3,3,1,6,1,5,2,5],1,1],`14`],[[[1,6,1,6,3,1,4,3,3,6,2,3,1,2,6,2],4,1],`0`]],seed:224,speed:`41850`},answers:{java:`import java.util.*;

class Solution {
    static int calmDays(int[] temp, int k, int d) {
        int n = temp.length;
        int[] warm = new int[n];
        int[] cold = new int[n];
        int wh = 0, wt = 0, ch = 0, ct = 0;
        int days = 0, counted = -1;
        for (int i = 0; i < n; i++) {
            while (wh < wt && temp[warm[wt - 1]] <= temp[i]) wt--;
            warm[wt] = i;
            wt++;
            while (ch < ct && temp[cold[ct - 1]] >= temp[i]) ct--;
            cold[ct] = i;
            ct++;
            if (warm[wh] <= i - k) wh++;
            if (cold[ch] <= i - k) ch++;
            if (i >= k - 1 && temp[warm[wh]] - temp[cold[ch]] <= d) {
                days += i - Math.max(counted, i - k);
                counted = i;
            }
        }
        return days;
    }
}
`,pseudo:`function calmDays(temp, k, d)
    n = length(temp)
    warm = new array of n times 0
    cold = new array of n times 0
    wh = 0
    wt = 0
    ch = 0
    ct = 0
    days = 0
    counted = -1
    for i from 0 to n - 1
        while wh < wt and temp[warm[wt - 1]] <= temp[i]
            wt = wt - 1
        warm[wt] = i
        wt = wt + 1
        while ch < ct and temp[cold[ct - 1]] >= temp[i]
            ct = ct - 1
        cold[ct] = i
        ct = ct + 1
        if warm[wh] <= i - k
            wh = wh + 1
        if cold[ch] <= i - k
            ch = ch + 1
        if i >= k - 1 and temp[warm[wh]] - temp[cold[ch]] <= d
            days = days + i - max(counted, i - k)
            counted = i
    return days`,python:`from prelude import *


def calm_days(temp, k, d):
    n = len(temp)
    warm = [0] * n
    cold = [0] * n
    wh = 0
    wt = 0
    ch = 0
    ct = 0
    days = 0
    counted = -1
    for i in range(n):
        while wh < wt and temp[warm[wt - 1]] <= temp[i]:
            wt -= 1
        warm[wt] = i
        wt += 1
        while ch < ct and temp[cold[ct - 1]] >= temp[i]:
            ct -= 1
        cold[ct] = i
        ct += 1
        if warm[wh] <= i - k:
            wh += 1
        if cold[ch] <= i - k:
            ch += 1
        if i >= k - 1 and temp[warm[wh]] - temp[cold[ch]] <= d:
            days += i - max(counted, i - k)
            counted = i
    return days
`,cpp:`int calmDays(vector<int>& temp, int k, int d) {
    int n = (int) temp.size();
    vector<int> warm(n);
    vector<int> cold(n);
    int wh = 0, wt = 0, ch = 0, ct = 0;
    int days = 0, counted = -1;
    for (int i = 0; i < n; i++) {
        while (wh < wt && temp[warm[wt - 1]] <= temp[i]) wt--;
        warm[wt] = i;
        wt++;
        while (ch < ct && temp[cold[ct - 1]] >= temp[i]) ct--;
        cold[ct] = i;
        ct++;
        if (warm[wh] <= i - k) wh++;
        if (cold[ch] <= i - k) ch++;
        if (i >= k - 1 && temp[warm[wh]] - temp[cold[ch]] <= d) {
            days += i - max(counted, i - k);
            counted = i;
        }
    }
    return days;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CalmDays(int[] temp, int k, int d) {
        int n = temp.Length;
        int[] warm = new int[n];
        int[] cold = new int[n];
        int wh = 0, wt = 0, ch = 0, ct = 0;
        int days = 0, counted = -1;
        for (int i = 0; i < n; i++) {
            while (wh < wt && temp[warm[wt - 1]] <= temp[i]) wt--;
            warm[wt] = i;
            wt++;
            while (ch < ct && temp[cold[ct - 1]] >= temp[i]) ct--;
            cold[ct] = i;
            ct++;
            if (warm[wh] <= i - k) wh++;
            if (cold[ch] <= i - k) ch++;
            if (i >= k - 1 && temp[warm[wh]] - temp[cold[ch]] <= d) {
                days += i - Math.Max(counted, i - k);
                counted = i;
            }
        }
        return days;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int calmDays(int* temp, int tempSize, int k, int d) {
    int n = tempSize;
    int* warm = calloc(n, sizeof(int));
    int* cold = calloc(n, sizeof(int));
    int wh = 0, wt = 0, ch = 0, ct = 0;
    int days = 0, counted = -1;
    for (int i = 0; i < n; i++) {
        while (wh < wt && temp[warm[wt - 1]] <= temp[i]) wt--;
        warm[wt] = i;
        wt++;
        while (ch < ct && temp[cold[ct - 1]] >= temp[i]) ct--;
        cold[ct] = i;
        ct++;
        if (warm[wh] <= i - k) wh++;
        if (cold[ch] <= i - k) ch++;
        if (i >= k - 1 && temp[warm[wh]] - temp[cold[ch]] <= d) {
            days += i - max(counted, i - k);
            counted = i;
        }
    }
    return days;
}
`}}};export{e as default};