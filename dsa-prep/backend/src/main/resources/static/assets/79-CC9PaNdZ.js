var e={n1791:{question:"In your office stands an old heater. In hour i, you pay `fuel[i]` if the heater is on. If it is off, people get cold and drink tea, and that costs `tea[i]`. Each time that you switch the heater on, you pay `start` more. Switching it off is free. Before the first hour, the heater is off.\nReturn the lowest cost for the whole day.",limits:`- 1 to 100,000 hours, both lists have the same length
- all numbers from 0 to 1,000`,note:`On for two hours: 3 + 2 + 2. Off for one hour: 1. On again: 3 + 2. That makes 13. If the heater stays on, you pay 3 + 2 + 2 + 9 + 2 = 18.`,hints:[`In each hour, the heater is in one of two states. Which ones?`,`Remember two numbers: the lowest cost if it is on now, and the lowest cost if it is off now.`,`To be on now, it was on before, or it was off and you pay the start.`],solution:`There are two states: on and off. For each one, keep the lowest cost until now. At the beginning, "off" costs 0, and "on" is not possible, so give it a very large number. In each hour, "on" comes from "on", or from "off" plus the start. Take the smaller one and add the fuel. "Off" comes from both for free. Take the smaller one and add the tea. Compute both new numbers before you write over the old ones. The answer is the smaller one at the end. Time O(n), memory O(1).`,tests:{sig:`int lowestCost(int[] fuel, int[] tea, int start)`,tests:[[[[2,2,9,2],[6,7,1,8],3],`13`],[[[5],[4],0],`4`],[[[5,6,0,6],[8,2,5,4],4],`18`],[[[5],[3],0],`3`],[[[2,9,4,3,8,0],[9,7,2,7,4,1],6],`29`],[[[6,8,3,9,0,3,3,6,2],[8,0,7,3,4,9,1,7,5],7],`39`],[[[1,2],[7,7],5],`8`],[[[2,6,3,4,2],[4,3,8,4,8],5],`21`],[[[6],[7],3],`7`],[[[6,6,0,4,9],[2,9,2,3,2],7],`18`],[[[3],[5],5],`5`]],seed:791,speed:`20068682`},answers:{java:`import java.util.*;

class Solution {
    static int lowestCost(int[] fuel, int[] tea, int start) {
        int on = 1000000000, off = 0;
        for (int i = 0; i < fuel.length; i++) {
            int nextOn = Math.min(on, off + start) + fuel[i];
            int nextOff = Math.min(on, off) + tea[i];
            on = nextOn;
            off = nextOff;
        }
        return Math.min(on, off);
    }
}
`,pseudo:`function lowestCost(fuel, tea, start)
    on = 1000000000
    off = 0
    for i from 0 to length(fuel) - 1
        nextOn = min(on, off + start) + fuel[i]
        nextOff = min(on, off) + tea[i]
        on = nextOn
        off = nextOff
    return min(on, off)`,python:`from prelude import *


def lowest_cost(fuel, tea, start):
    on = 1000000000
    off = 0
    for i in range(len(fuel)):
        next_on = min(on, off + start) + fuel[i]
        next_off = min(on, off) + tea[i]
        on = next_on
        off = next_off
    return min(on, off)
`,cpp:`int lowestCost(vector<int>& fuel, vector<int>& tea, int start) {
    int on = 1000000000, off = 0;
    for (int i = 0; i < (int) fuel.size(); i++) {
        int nextOn = min(on, off + start) + fuel[i];
        int nextOff = min(on, off) + tea[i];
        on = nextOn;
        off = nextOff;
    }
    return min(on, off);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestCost(int[] fuel, int[] tea, int start) {
        int on = 1000000000, off = 0;
        for (int i = 0; i < fuel.Length; i++) {
            int nextOn = Math.Min(on, off + start) + fuel[i];
            int nextOff = Math.Min(on, off) + tea[i];
            on = nextOn;
            off = nextOff;
        }
        return Math.Min(on, off);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int lowestCost(int* fuel, int fuelSize, int* tea, int teaSize, int start) {
    int on = 1000000000, off = 0;
    for (int i = 0; i < fuelSize; i++) {
        int nextOn = min(on, off + start) + fuel[i];
        int nextOff = min(on, off) + tea[i];
        on = nextOn;
        off = nextOff;
    }
    return min(on, off);
}
`}},n1792:{question:"A museum looks for a guard for each night. For night i, it pays `pay[i]`. You choose the nights on which you work. But the law says: after at most `most` nights of work in a row, you must have at least one free night.\nReturn the largest amount of money that you can earn.",limits:`- 1 to 50,000 nights, 0 <= pay[i] <= 1,000
- 1 <= most <= 20`,note:`Work in the nights 0 and 1 for 14. Then have a free night. Work in night 3 for 7, have a free night, and work in night 5 for 8. That makes 29.`,hints:[`What do you have to know about yesterday to decide about today?`,`How many nights in a row you have worked. So there are most + 1 states.`,`If you work today, the state j comes only from j - 1. If you are free today, you come from any state to 0.`],solution:`The state is the number of nights that you have worked in a row until today: 0, 1, and so on up to most. For each state, keep the most money. If you work today, you go from state j - 1 to state j and get the pay. If you have a free night, you go from any state to state 0. So the new value for 0 is the largest one of all old values. Go through j from large to small, so that you read only old values. The answer is the largest value at the end. With n nights and at most k nights in a row, the time is O(n × k), and the memory is O(k).`,tests:{sig:`int mostPay(int[] pay, int most)`,tests:[[[[5,9,6,7,1,8],2],`29`],[[[3,3],2],`6`],[[[0,9,4,8,8,2,7,1,9],1],`33`],[[[9,1,3,2,9,5,8,7,3,4],2],`40`],[[[9],2],`9`],[[[3,9,6,7,6],4],`28`],[[[1,2,0,0,2,3,4,9,6],2],`23`],[[[4],4],`4`],[[[1,3,0,6,6,0,3,5,3,0],2],`24`],[[[3,2,6,9,2],3],`20`],[[[8,3,9,1,3,9],2],`29`]],seed:792,speed:`23785399`},answers:{java:`import java.util.*;

class Solution {
    static int mostPay(int[] pay, int most) {
        int[] best = new int[most + 1];
        for (int j = 1; j <= most; j++) best[j] = -1000000000;
        for (int money : pay) {
            int free = best[0];
            for (int j = most; j >= 1; j--) {
                free = Math.max(free, best[j]);
                best[j] = best[j - 1] + money;
            }
            best[0] = free;
        }
        int answer = best[0];
        for (int j = 1; j <= most; j++) answer = Math.max(answer, best[j]);
        return answer;
    }
}
`,pseudo:`function mostPay(pay, most)
    best = new array of most + 1 times 0
    for j from 1 to most
        best[j] = -1000000000
    for each money in pay
        free = best[0]
        for j from most down to 1
            free = max(free, best[j])
            best[j] = best[j - 1] + money
        best[0] = free
    answer = best[0]
    for j from 1 to most
        answer = max(answer, best[j])
    return answer`,python:`from prelude import *


def most_pay(pay, most):
    best = [0] * (most + 1)
    for j in range(1, most + 1):
        best[j] = -1000000000
    for money in pay:
        free = best[0]
        for j in range(most, 0, -1):
            free = max(free, best[j])
            best[j] = best[j - 1] + money
        best[0] = free
    answer = best[0]
    for j in range(1, most + 1):
        answer = max(answer, best[j])
    return answer
`,cpp:`int mostPay(vector<int>& pay, int most) {
    vector<int> best(most + 1);
    for (int j = 1; j <= most; j++) best[j] = -1000000000;
    for (int money : pay) {
        int free = best[0];
        for (int j = most; j >= 1; j--) {
            free = max(free, best[j]);
            best[j] = best[j - 1] + money;
        }
        best[0] = free;
    }
    int answer = best[0];
    for (int j = 1; j <= most; j++) answer = max(answer, best[j]);
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostPay(int[] pay, int most) {
        int[] best = new int[most + 1];
        for (int j = 1; j <= most; j++) best[j] = -1000000000;
        foreach (int money in pay) {
            int free = best[0];
            for (int j = most; j >= 1; j--) {
                free = Math.Max(free, best[j]);
                best[j] = best[j - 1] + money;
            }
            best[0] = free;
        }
        int answer = best[0];
        for (int j = 1; j <= most; j++) answer = Math.Max(answer, best[j]);
        return answer;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostPay(int* pay, int paySize, int most) {
    int* best = calloc(most + 1, sizeof(int));
    for (int j = 1; j <= most; j++) best[j] = -1000000000;
    for (int i = 0; i < paySize; i++) {
        int money = pay[i];
        int free = best[0];
        for (int j = most; j >= 1; j--) {
            free = max(free, best[j]);
            best[j] = best[j - 1] + money;
        }
        best[0] = free;
    }
    int answer = best[0];
    for (int j = 1; j <= most; j++) answer = max(answer, best[j]);
    return answer;
}
`}},n1793:{question:"A train has red, green and blue wagons, and `train` holds their colours as the letters r, g and b. The boss wants a nice train: first only red wagons, then only green ones, and then only blue ones. Each of the three parts can also be empty. To paint wagon i in another colour costs `cost[i]`.\nReturn the lowest price for a nice train.",limits:`- 1 to 100,000 wagons, 0 <= cost[i] <= 1,000`,note:`Paint the second wagon red for 2, and the fourth one green for 1. Then the train is rrrggb. In the second example, the first wagon becomes green or red.`,hints:[`Go from left to right. In which part of the train can you be?`,`Three states: in the red part, in the green part, or in the blue part. You can only go forward.`,`For the green part, the wagon before was in the red or in the green part. Take the cheaper one.`],solution:`Each wagon belongs to the red, the green or the blue part, and the parts come in this order. So there are three states. Keep the lowest price for each one: the last wagon is in the red part, in the green part, or in the blue part. For the next wagon, the red part comes only from red. The green part comes from red or green. The blue part comes from all three. Add the cost if the wagon has another colour than its part. Compute blue first, then green, and then red, because each one needs the old values. The answer is the smallest of the three. Time O(n), memory O(1).`,tests:{sig:`int lowestPrice(String train, int[] cost)`,tests:[[[`rgrbgb`,[4,2,3,1,5,2]],`3`],[[`bg`,[1,7]],`1`],[[`rgrrb`,[6,2,7,6,4]],`2`],[[`gr`,[0,7]],`0`],[[`g`,[1]],`0`],[[`bgrg`,[9,9,2,5]],`11`],[[`ggbbgbbr`,[6,0,4,7,7,9,4,1]],`8`],[[`rgr`,[8,4,3]],`3`],[[`rbrrgb`,[8,7,6,3,0,6]],`7`],[[`gbbbg`,[7,5,0,1,4]],`4`],[[`brrgrg`,[6,0,8,5,7,3]],`11`]],seed:793,speed:`8112927`},answers:{java:`import java.util.*;

class Solution {
    static int lowestPrice(String train, int[] cost) {
        int red = 0, green = 0, blue = 0;
        for (int i = 0; i < cost.length; i++) {
            char wagon = train.charAt(i);
            blue = Math.min(blue, Math.min(green, red)) + (wagon == 'b' ? 0 : cost[i]);
            green = Math.min(green, red) + (wagon == 'g' ? 0 : cost[i]);
            red = red + (wagon == 'r' ? 0 : cost[i]);
        }
        return Math.min(blue, Math.min(green, red));
    }
}
`,pseudo:`function lowestPrice(train, cost)
    red = 0
    green = 0
    blue = 0
    for i from 0 to length(cost) - 1
        wagon = train[i]
        blue = min(blue, min(green, red)) + (0 if wagon == 'b' else cost[i])
        green = min(green, red) + (0 if wagon == 'g' else cost[i])
        red = red + (0 if wagon == 'r' else cost[i])
    return min(blue, min(green, red))`,python:`from prelude import *


def lowest_price(train, cost):
    red = 0
    green = 0
    blue = 0
    for i in range(len(cost)):
        wagon = train[i]
        blue = min(blue, min(green, red)) + (0 if wagon == "b" else cost[i])
        green = min(green, red) + (0 if wagon == "g" else cost[i])
        red = red + (0 if wagon == "r" else cost[i])
    return min(blue, min(green, red))
`,cpp:`int lowestPrice(string train, vector<int>& cost) {
    int red = 0, green = 0, blue = 0;
    for (int i = 0; i < (int) cost.size(); i++) {
        char wagon = train[i];
        blue = min(blue, min(green, red)) + (wagon == 'b' ? 0 : cost[i]);
        green = min(green, red) + (wagon == 'g' ? 0 : cost[i]);
        red = red + (wagon == 'r' ? 0 : cost[i]);
    }
    return min(blue, min(green, red));
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestPrice(string train, int[] cost) {
        int red = 0, green = 0, blue = 0;
        for (int i = 0; i < cost.Length; i++) {
            char wagon = train[i];
            blue = Math.Min(blue, Math.Min(green, red)) + (wagon == 'b' ? 0 : cost[i]);
            green = Math.Min(green, red) + (wagon == 'g' ? 0 : cost[i]);
            red = red + (wagon == 'r' ? 0 : cost[i]);
        }
        return Math.Min(blue, Math.Min(green, red));
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int lowestPrice(char* train, int* cost, int costSize) {
    int red = 0, green = 0, blue = 0;
    for (int i = 0; i < costSize; i++) {
        char wagon = train[i];
        blue = min(blue, min(green, red)) + (wagon == 'b' ? 0 : cost[i]);
        green = min(green, red) + (wagon == 'g' ? 0 : cost[i]);
        red = red + (wagon == 'r' ? 0 : cost[i]);
    }
    return min(blue, min(green, red));
}
`}},n1794:{question:"You buy old phones, repair them, and sell them again. `price[i]` is the price of a phone on day i, for buying and for selling. You can have at most one phone at a time. The repair takes time: if you buy a phone on day i, you can sell it on day i + 2 at the earliest. On the day on which you sell a phone, you can buy the next one.\nReturn the most money that you can earn. You begin with no phone, and you don’t have to buy any.",limits:`- 1 to 100,000 days, 0 <= price[i] <= 1,000`,note:`Buy for 4 and sell for 6 on day 2. Buy for 3 on day 3 and sell for 8 on day 5. That makes 2 + 5 = 7. In the second example, there is no time for the repair.`,hints:[`In which states can you be at the end of a day?`,`Three: no phone, a phone that you bought today, and a phone that will be ready tomorrow.`,`Draw arrows between the states. Which one allows you to sell?`],solution:`At the end of a day, you are in one of three states. Free: you have no phone. Fresh: you bought it today. Ready: you bought it yesterday or before, so you can sell it tomorrow. On the next day, free comes from free, or from ready plus the price, if you sell. Fresh comes from the new free minus the price, because you can sell and buy on the same day. Ready comes from ready or from fresh of the day before. Keep the most money for each state. The answer is the value of free at the end. Time O(n), memory O(1).`,tests:{sig:`int mostMoney(int[] price)`,tests:[[[[4,9,6,3,5,8]],`7`],[[[5,9]],`0`],[[[10,10,8,6,12]],`4`],[[[12,0,2,3,11,2]],`11`],[[[6,5,7,2,11,1]],`6`],[[[7,7,2,3,4,12,5]],`10`],[[[8,10,5,6,10,3,10,11]],`13`],[[[12,9,3,10,7]],`4`],[[[11]],`0`],[[[4]],`0`],[[[3,5]],`0`]],seed:794,speed:`6593171`},answers:{java:`import java.util.*;

class Solution {
    static int mostMoney(int[] price) {
        int none = -1000000000;
        int free = 0, fresh = none, ready = none;
        for (int p : price) {
            int nextFree = Math.max(free, ready + p);
            ready = Math.max(ready, fresh);
            fresh = nextFree - p;
            free = nextFree;
        }
        return free;
    }
}
`,pseudo:`function mostMoney(price)
    none = -1000000000
    free = 0
    fresh = none
    ready = none
    for each p in price
        nextFree = max(free, ready + p)
        ready = max(ready, fresh)
        fresh = nextFree - p
        free = nextFree
    return free`,python:`from prelude import *


def most_money(price):
    None_ = -1000000000
    free = 0
    fresh = None_
    ready = None_
    for p in price:
        next_free = max(free, ready + p)
        ready = max(ready, fresh)
        fresh = next_free - p
        free = next_free
    return free
`,cpp:`int mostMoney(vector<int>& price) {
    int none = -1000000000;
    int free = 0, fresh = none, ready = none;
    for (int p : price) {
        int nextFree = max(free, ready + p);
        ready = max(ready, fresh);
        fresh = nextFree - p;
        free = nextFree;
    }
    return free;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostMoney(int[] price) {
        int none = -1000000000;
        int free = 0, fresh = none, ready = none;
        foreach (int p in price) {
            int nextFree = Math.Max(free, ready + p);
            ready = Math.Max(ready, fresh);
            fresh = nextFree - p;
            free = nextFree;
        }
        return free;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostMoney(int* price, int priceSize) {
    int none = -1000000000;
    int free = 0, fresh = none, ready = none;
    for (int i = 0; i < priceSize; i++) {
        int p = price[i];
        int nextFree = max(free, ready + p);
        ready = max(ready, fresh);
        fresh = nextFree - p;
        free = nextFree;
    }
    return free;
}
`}}};export{e as default};