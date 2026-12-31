var e={n1521:{question:"A family has n shopping lists, and there are n shops. List i asks for `amount[i]` kilos of apples, and shop j sells one kilo for `price[j]`. Each list goes to exactly one shop, and each shop gets exactly one list.\nReturn the smallest amount of money that all lists cost together.",limits:`- 1 to 50,000 lists, and the same number of shops
- 1 <= amount[i], price[j] <= 10,000`,note:`Buy 5 kilos for 2, 3 kilos for 4 and 1 kilo for 6. That is 10 + 12 + 6 = 28.`,hints:[`Take only two lists and two shops. Who should go to the cheap shop?`,`The largest list belongs to the cheapest shop. What does this mean for all the others?`,`Sort both arrays. Walk through one from the left, and through the other one from the right.`],solution:`The largest list should go to the cheapest shop. Why? Take any plan where a larger list pays a higher price than a smaller list, and let them change their shops. The larger list saves more than the smaller one loses. So the plan gets better, or it stays equal. If you repeat this, you come to the plan where the lists go down while the prices go up. So sort both arrays, and combine the smallest amount with the highest price, and so on. Time O(n log n), memory O(1) besides the sorting.`,tests:{sig:`long cheapestPlan(int[] amount, int[] price)`,tests:[[[[3,1,5],[4,2,6]],`28`],[[[2],[7]],`14`],[[[2],[2]],`4`],[[[3,2,2],[1,3,3]],`15`],[[[1,4,4,4,3],[4,2,1,4,3]],`40`],[[[2,5,3,3,1,4],[4,2,2,4,2,2]],`42`],[[[3,4,6,5,3,5,4],[2,1,2,3,4,3,3]],`71`],[[[6,5,8,1,6,6,1],[7,5,4,8,5,5,8]],`173`],[[[9,6,1,2,9,9,5],[9,5,9,10,8,7,8]],`301`],[[[8,8,9,6,3,12,2],[12,3,1,5,8,6,7]],`217`],[[[14,15,3,2,13,14,4],[3,8,11,1,12,9,10]],`383`]],seed:521,speed:`831161211264`},answers:{java:`import java.util.*;

class Solution {
    static long cheapestPlan(int[] amount, int[] price) {
        Arrays.sort(amount);
        Arrays.sort(price);
        int n = amount.length;
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += (long) amount[i] * price[n - 1 - i];
        }
        return total;
    }
}
`,pseudo:`function cheapestPlan(amount, price)
    sort amount
    sort price
    n = length(amount)
    total = 0
    for i from 0 to n - 1
        total = total + amount[i] * price[n - 1 - i]
    return total`,python:`from prelude import *


def cheapest_plan(amount, price):
    amount.sort()
    price.sort()
    n = len(amount)
    total = 0
    for i in range(n):
        total += amount[i] * price[n - 1 - i]
    return total
`,cpp:`long long cheapestPlan(vector<int>& amount, vector<int>& price) {
    sort(amount.begin(), amount.end());
    sort(price.begin(), price.end());
    int n = (int) amount.size();
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += (long long) amount[i] * price[n - 1 - i];
    }
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CheapestPlan(int[] amount, int[] price) {
        Array.Sort(amount);
        Array.Sort(price);
        int n = amount.Length;
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += (long) amount[i] * price[n - 1 - i];
        }
        return total;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

long long cheapestPlan(int* amount, int amountSize, int* price, int priceSize) {
    qsort(amount, amountSize, sizeof(int), by_value);
    qsort(price, priceSize, sizeof(int), by_value);
    int n = amountSize;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += (long long) amount[i] * price[n - 1 - i];
    }
    return total;
}
`}},n1522:{question:"A tailor works on one piece at a time and never stops in the middle. `orders[i]` = [minutes, due] says how long order i takes and at which minute the customer comes. The work begins at minute 0. If an order is finished after its due minute, the customer waits for the difference.\nReturn the longest time that any customer has to wait, if the tailor chooses the best order of work. If nobody has to wait, return 0.",limits:`- 1 to 50,000 orders, 1 <= minutes <= 1,000
- 1 <= due <= 50,000,000`,note:`First the order for minute 5, then the one for 8, then the one for 9. They are finished at 3, 8 and 12. Only the last customer waits, for 3 minutes.`,hints:[`Is it good to begin with the shortest order? Try 1 minute, due at 100, and 10 minutes, due at 10.`,`Look at two orders side by side. When does it help to change their places?`,`Begin with the order that is due first. The length does not matter for the sorting.`],solution:`Sort the orders by the due minute, and work in this order. The length does not matter. Why? Take a plan where an order with a later due minute comes directly before one with an earlier due minute, and change these two. The one that moves to the front is finished earlier. The other one is finished when the pair was finished before, but it is due later, so its customer waits no longer than the worse one did before. So the change never makes the longest wait larger. Add up the minutes, and remember the largest difference between the end and the due minute. Time O(n log n), memory O(1) besides the sorting.`,tests:{sig:`int longestWait(int[][] orders)`,tests:[[[[[4,9],[3,5],[5,8]]],`3`],[[[[2,6],[3,5]]],`0`],[[[[2,3]]],`0`],[[[[1,4],[1,7],[3,7]]],`0`],[[[[3,12],[2,7],[3,18],[4,8],[4,11]]],`1`],[[[[4,4],[2,9],[3,13],[5,7],[2,21],[5,4]]],`7`],[[[[3,40],[3,41],[3,32],[6,16],[2,6],[2,35],[2,18]]],`0`],[[[[7,22],[4,28],[2,17],[5,38],[5,34],[5,33],[3,25]]],`0`],[[[[8,24],[3,19],[6,31],[6,40],[5,43],[9,50],[7,25]]],`0`],[[[[9,62],[2,78],[7,40],[9,45],[12,22],[9,39],[6,23]]],`0`],[[[[3,21],[12,60],[10,62],[15,56],[5,2],[12,104],[2,40]]],`3`]],seed:522,speed:`58714`},answers:{java:`import java.util.*;

class Solution {
    static int longestWait(int[][] orders) {
        Arrays.sort(orders, (a, b) -> Integer.compare(a[1], b[1]));
        int time = 0, worst = 0;
        for (int[] o : orders) {
            time += o[0];
            worst = Math.max(worst, time - o[1]);
        }
        return worst;
    }
}
`,pseudo:`function longestWait(orders)
    sort orders by item[1]
    time = 0
    worst = 0
    for each o in orders
        time = time + o[0]
        worst = max(worst, time - o[1])
    return worst`,python:`from prelude import *


def longest_wait(orders):
    orders.sort(key=lambda item: item[1])
    time = 0
    worst = 0
    for o in orders:
        time += o[0]
        worst = max(worst, time - o[1])
    return worst
`,cpp:`int longestWait(vector<vector<int>>& orders) {
    sort(orders.begin(), orders.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    int time = 0, worst = 0;
    for (auto& o : orders) {
        time += o[0];
        worst = max(worst, time - o[1]);
    }
    return worst;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestWait(int[][] orders) {
        Array.Sort(orders, (a, b) => a[1].CompareTo(b[1]));
        int time = 0, worst = 0;
        foreach (int[] o in orders) {
            time += o[0];
            worst = Math.Max(worst, time - o[1]);
        }
        return worst;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int longestWait(int** orders, int ordersSize, int* ordersColSize) {
    qsort(orders, ordersSize, sizeof(int*), by_second);
    int time = 0, worst = 0;
    for (int i = 0; i < ordersSize; i++) {
        int* o = orders[i];
        time += o[0];
        worst = max(worst, time - o[1]);
    }
    return worst;
}
`}},n1523:{question:"A baker needs `need[i]` litres of milk on day i. On this day, one litre costs `price[i]`. The baker can buy as much as they want on any day and keep it. But milk that was bought on day i can only be used on the days i to i + `k`.\nReturn the smallest amount of money for all the milk.",limits:`- 1 to 50,000 days, 0 <= k < number of days
- 1 <= price[i] <= 10,000, 0 <= need[i] <= 1,000`,note:`On day 0, buy 1 + 2 litres for 3 each, also for day 1. The milk is sour on day 2, so buy 4 litres for 5. On day 3, buy 1 litre for 2. That is 9 + 20 + 2 = 31.`,hints:[`Look at one single litre that is needed on day i. On which days could you have bought it?`,`For each litre, take the cheapest of these days. One litre never disturbs another one.`,`So you need the smallest price of the last k + 1 days. That is a sliding window with a deque.`],solution:`There is no limit for buying or for keeping, so one litre never disturbs another one. That is why each litre can take its own best price: the smallest price of the days i - k to i. So the answer is the sum of need times the smallest price of this window. To get the smallest price fast, keep a deque of days with rising prices. A new day removes all days with a higher or equal price from the back, and days that are too old leave at the front. Then the front is the cheapest day. Time O(n), memory O(k).`,tests:{sig:`long cheapestMilk(int[] price, int[] need, int k)`,tests:[[[[3,6,5,2],[1,2,4,1],1],`31`],[[[4,9],[2,3],0],`35`],[[[1],[4],0],`4`],[[[2,2,3],[0,1,0],2],`2`],[[[4,1,1,3,1],[4,2,3,3,2],1],`26`],[[[3,4,5,3,2,5],[0,3,0,1,1,4],3],`22`],[[[5,5,2,4,3,5,1,4],[1,1,2,4,3,2,0,3],1],`40`],[[[3,3,5,1,4,6,6,8,7,3],[2,0,0,1,4,0,4,1,1,1],2],`42`],[[[6,7,4,10,6,6,8,9,9,10,8,8],[4,4,1,4,2,3,2,4,0,2,1,3],3],`172`],[[[3,6,12,2,3,11,3,5,5,7,5,11,2,2],[2,4,3,3,1,4,0,3,4,2,0,0,1,1],2],`78`],[[[8,15,11,15,7,8,14,6,3,1,7,10,7,4,7,7],[3,4,2,0,4,4,1,1,3,4,2,0,2,0,3,1],2],`186`]],seed:523,speed:`173221071`},answers:{java:`import java.util.*;

class Solution {
    static long cheapestMilk(int[] price, int[] need, int k) {
        int n = price.length;
        int[] days = new int[n];
        int head = 0, tail = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            while (tail > head && price[days[tail - 1]] >= price[i]) tail--;
            days[tail] = i;
            tail++;
            if (days[head] < i - k) head++;
            total += (long) price[days[head]] * need[i];
        }
        return total;
    }
}
`,pseudo:`function cheapestMilk(price, need, k)
    n = length(price)
    days = new array of n times 0
    head = 0
    tail = 0
    total = 0
    for i from 0 to n - 1
        while tail > head and price[days[tail - 1]] >= price[i]
            tail = tail - 1
        days[tail] = i
        tail = tail + 1
        if days[head] < i - k
            head = head + 1
        total = total + price[days[head]] * need[i]
    return total`,python:`from prelude import *


def cheapest_milk(price, need, k):
    n = len(price)
    days = [0] * n
    head = 0
    tail = 0
    total = 0
    for i in range(n):
        while tail > head and price[days[tail - 1]] >= price[i]:
            tail -= 1
        days[tail] = i
        tail += 1
        if days[head] < i - k:
            head += 1
        total += price[days[head]] * need[i]
    return total
`,cpp:`long long cheapestMilk(vector<int>& price, vector<int>& need, int k) {
    int n = (int) price.size();
    vector<int> days(n);
    int head = 0, tail = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && price[days[tail - 1]] >= price[i]) tail--;
        days[tail] = i;
        tail++;
        if (days[head] < i - k) head++;
        total += (long long) price[days[head]] * need[i];
    }
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CheapestMilk(int[] price, int[] need, int k) {
        int n = price.Length;
        int[] days = new int[n];
        int head = 0, tail = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            while (tail > head && price[days[tail - 1]] >= price[i]) tail--;
            days[tail] = i;
            tail++;
            if (days[head] < i - k) head++;
            total += (long) price[days[head]] * need[i];
        }
        return total;
    }
}
`,c:`long long cheapestMilk(int* price, int priceSize, int* need, int needSize, int k) {
    int n = priceSize;
    int* days = calloc(n, sizeof(int));
    int head = 0, tail = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && price[days[tail - 1]] >= price[i]) tail--;
        days[tail] = i;
        tail++;
        if (days[head] < i - k) head++;
        total += (long long) price[days[head]] * need[i];
    }
    return total;
}
`}},n1524:{question:"A guard at the door of a small museum writes `+` when a person goes in and `-` when a person goes out. At the start, the museum is empty. There were never more than `limit` people inside. Then it rained on the list, and some signs can’t be read. They are written as `?`, and each of them was a `+` or a `-`.\nReturn the largest number of people who can be inside at the end, or -1 if the list can’t be right.",limits:`- 1 to 100,000 signs, 1 <= limit <= 100,000`,note:`With at most 2 people inside, the list can be + + - + -, so 1 person is inside at the end. Three are not possible, because of the limit.`,hints:[`After the first few signs, there can be several possible numbers of people. Which ones?`,`The possible numbers always have the form low, low + 2, low + 4 and so on, up to high.`,`After each sign, move low and high. If high is above the limit, or low is below 0, throw away this one number: go 2 back into the allowed part.`],solution:`Don’t decide what a ? was. Remember all possible numbers of people instead. They are always low, low + 2 and so on up to high, because each sign changes the number by exactly 1. A + moves both ends up by 1, and a - moves both down. A ? moves low down and high up. If high is now limit + 1, this number is not allowed, so high becomes 2 smaller. If low is -1, it becomes 1. If low is larger than high, no number is left, and the list can’t be right. At the end, high is the answer. Time O(n), memory O(1).`,tests:{sig:`int mostInside(String signs, int limit)`,tests:[[[`+??+?`,2],`1`],[[`+--`,5],`-1`],[[`?`,1],`1`],[[`??-`,2],`1`],[[`?+??+`,2],`1`],[[`?+????`,4],`4`],[[`?++????-`,4],`2`],[[`?-???+??-?`,3],`2`],[[`?++??-?+??+?`,2],`-1`],[[`???+-?+?+??-`,2],`0`],[[`??-???-??++?`,2],`-1`]],seed:524,speed:`50000`},answers:{java:`import java.util.*;

class Solution {
    static int mostInside(String signs, int limit) {
        int low = 0, high = 0;
        for (int i = 0; i < signs.length(); i++) {
            char c = signs.charAt(i);
            low += c == '+' ? 1 : -1;
            high += c == '-' ? -1 : 1;
            if (high > limit) high -= 2;
            if (low < 0) low += 2;
            if (low > high) return -1;
        }
        return high;
    }
}
`,pseudo:`function mostInside(signs, limit)
    low = 0
    high = 0
    for i from 0 to length(signs) - 1
        c = signs[i]
        low = low + (1 if c == '+' else -1)
        high = high + (-1 if c == '-' else 1)
        if high > limit
            high = high - 2
        if low < 0
            low = low + 2
        if low > high
            return -1
    return high`,python:`from prelude import *


def most_inside(signs, limit):
    low = 0
    high = 0
    for i in range(len(signs)):
        c = signs[i]
        low = low + (1 if c == "+" else -1)
        high = high + (-1 if c == "-" else 1)
        if high > limit:
            high -= 2
        if low < 0:
            low += 2
        if low > high:
            return -1
    return high
`,cpp:`int mostInside(string signs, int limit) {
    int low = 0, high = 0;
    for (int i = 0; i < (int) signs.size(); i++) {
        char c = signs[i];
        low += c == '+' ? 1 : -1;
        high += c == '-' ? -1 : 1;
        if (high > limit) high -= 2;
        if (low < 0) low += 2;
        if (low > high) return -1;
    }
    return high;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostInside(string signs, int limit) {
        int low = 0, high = 0;
        for (int i = 0; i < signs.Length; i++) {
            char c = signs[i];
            low += c == '+' ? 1 : -1;
            high += c == '-' ? -1 : 1;
            if (high > limit) high -= 2;
            if (low < 0) low += 2;
            if (low > high) return -1;
        }
        return high;
    }
}
`,c:`int mostInside(char* signs, int limit) {
    int low = 0, high = 0;
    for (int i = 0; i < (int) strlen(signs); i++) {
        char c = signs[i];
        low += c == '+' ? 1 : -1;
        high += c == '-' ? -1 : 1;
        if (high > limit) high -= 2;
        if (low < 0) low += 2;
        if (low > high) return -1;
    }
    return high;
}
`}}};export{e as default};