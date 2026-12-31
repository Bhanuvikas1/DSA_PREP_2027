var e={n1781:{question:"You move to a new flat. The boxes have the weights in the list `boxes`. There are two vans: the first one can carry at most `a` kilos, and the second one at most `b` kilos. Each van drives only once. A box can’t be opened or divided.\nReturn true if both vans together can take all boxes, and false if not.",limits:`- 1 to 100 boxes, 1 <= boxes[i] <= 100
- 1 <= a, b <= 10,000`,note:`The first van takes 4 and 5, and the second one takes 6 and 3. In the second example, both vans can carry 16 kilos together, and the boxes have only 15. But each van has room for only one box.`,hints:[`Each box goes into the first van or into the second one. What do you know about the second van if you know the first one?`,`Its weight is the total weight minus the weight in the first van.`,`So find all weights that the first van can have. That is the question: which sums can you make?`],solution:`If the first van carries the weight s, the second one carries the rest: total - s. So we need a sum s of some boxes with s <= a and total - s <= b. Make a list with true or false for each weight up to a. At the start, only 0 is possible. For each box, go through the weights from large to small: a weight is possible if it was possible before, or if "weight minus box" was possible. Then look for a good s. With n boxes, the time is O(n × a), and the memory is O(a).`,tests:{sig:`boolean vansEnough(int[] boxes, int a, int b)`,tests:[[[[4,5,6,3],9,9],`true`],[[[5,5,5],8,8],`false`],[[[3,8,6,1,8,2],19,11],`true`],[[[5,2,2,3,3,1],14,1],`false`],[[[1,1,6,4,3],15,1],`true`],[[[3,3,7,4,7,3],6,20],`false`],[[[1,9,6,3,2,1],13,10],`true`],[[[4,1,4,5,2,8],4,20],`true`],[[[7,4,8,9,9],29,9],`true`],[[[4,8,8],1,19],`false`],[[[7,5,3,9],7,19],`true`]],seed:781,speed:`true`},answers:{java:`import java.util.*;

class Solution {
    static boolean vansEnough(int[] boxes, int a, int b) {
        boolean[] can = new boolean[a + 1];
        can[0] = true;
        int total = 0;
        for (int box : boxes) {
            total += box;
            for (int s = a; s >= box; s--) {
                if (can[s - box]) can[s] = true;
            }
        }
        for (int s = 0; s <= a; s++) {
            if (can[s] && total - s <= b) return true;
        }
        return false;
    }
}
`,pseudo:`function vansEnough(boxes, a, b)
    can = new array of a + 1 times false
    can[0] = true
    total = 0
    for each box in boxes
        total = total + box
        for s from a down to box
            if can[s - box]
                can[s] = true
    for s from 0 to a
        if can[s] and total - s <= b
            return true
    return false`,python:`from prelude import *


def vans_enough(boxes, a, b):
    can = [False] * (a + 1)
    can[0] = True
    total = 0
    for box in boxes:
        total += box
        for s in range(a, box - 1, -1):
            if can[s - box]:
                can[s] = True
    for s in range(a + 1):
        if can[s] and total - s <= b:
            return True
    return False
`,cpp:`bool vansEnough(vector<int>& boxes, int a, int b) {
    vector<bool> can(a + 1);
    can[0] = true;
    int total = 0;
    for (int box : boxes) {
        total += box;
        for (int s = a; s >= box; s--) {
            if (can[s - box]) can[s] = true;
        }
    }
    for (int s = 0; s <= a; s++) {
        if (can[s] && total - s <= b) return true;
    }
    return false;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static bool VansEnough(int[] boxes, int a, int b) {
        bool[] can = new bool[a + 1];
        can[0] = true;
        int total = 0;
        foreach (int box in boxes) {
            total += box;
            for (int s = a; s >= box; s--) {
                if (can[s - box]) can[s] = true;
            }
        }
        for (int s = 0; s <= a; s++) {
            if (can[s] && total - s <= b) return true;
        }
        return false;
    }
}
`,c:`bool vansEnough(int* boxes, int boxesSize, int a, int b) {
    bool* can = calloc(a + 1, sizeof(bool));
    can[0] = true;
    int total = 0;
    for (int i = 0; i < boxesSize; i++) {
        int box = boxes[i];
        total += box;
        for (int s = a; s >= box; s--) {
            if (can[s - box]) can[s] = true;
        }
    }
    for (int s = 0; s <= a; s++) {
        if (can[s] && total - s <= b) return true;
    }
    return false;
}
`}},n1782:{question:"A friend gives you a voucher for a bookshop. The rules are strict: you must buy exactly `k` different books, and together they must cost exactly `money`. The shop has one copy of each book, and `price[i]` is the price of book i. Two books can have the same price, but they are still different books.\nReturn in how many ways you can use the voucher. The number can be large, so return the rest after dividing it by 1,000,007.",limits:`- 1 to 100 books, 1 <= price[i] <= 1,000
- 1 <= k <= 20, 1 <= money <= 2,000`,note:`The pairs are 5 + 8 with the first book for 5, 5 + 8 with the other book for 5, and 3 + 10.`,hints:[`Take the books one after the other. For each one: take it or leave it.`,`What must you remember? How many books you have, and how much they cost.`,`Let ways[c][m] be the number of ways to choose c books for exactly m. Go from large to small, so that no book is used twice.`],solution:`Let ways[c][m] be the number of ways to choose exactly c books for exactly m. At the start, there is 1 way: no book and no money. For each new book, you can leave it, and nothing changes. Or you take it: then the other c - 1 books must cost m - price. So add ways[c - 1][m - price]. Go through c and m from large to small. In this way, the values that you read don’t have this book yet. With n books, the time is O(n × k × money), and the memory is O(k × money).`,tests:{sig:`int waysToChoose(int[] price, int k, int money)`,tests:[[[[5,8,3,5,10],2,13],`3`],[[[4],2,4],`0`],[[[2,2,2,4,6,3,4],3,13],`2`],[[[2],1,2],`1`],[[[8,1,2,6,7,1,5],4,21],`3`],[[[5,8],1,8],`1`],[[[3,3,2],2,5],`2`],[[[6],1,25],`0`],[[[5,8,5],2,25],`0`],[[[7,6,5,4,6,2],4,13],`0`],[[[2,4,1,3,4,3,6,6],3,15],`2`]],seed:782,speed:`130541`},answers:{java:`import java.util.*;

class Solution {
    static int waysToChoose(int[] price, int k, int money) {
        int mod = 1000007;
        int[][] ways = new int[k + 1][money + 1];
        ways[0][0] = 1;
        for (int p : price) {
            for (int c = k; c >= 1; c--) {
                for (int m = money; m >= p; m--) {
                    ways[c][m] = (ways[c][m] + ways[c - 1][m - p]) % mod;
                }
            }
        }
        return ways[k][money];
    }
}
`,pseudo:`function waysToChoose(price, k, money)
    mod = 1000007
    ways = new table of k + 1 by money + 1, all 0
    ways[0][0] = 1
    for each p in price
        for c from k down to 1
            for m from money down to p
                ways[c][m] = (ways[c][m] + ways[c - 1][m - p]) % mod
    return ways[k][money]`,python:`from prelude import *


def ways_to_choose(price, k, money):
    mod = 1000007
    ways = [[0] * (money + 1) for _ in range(k + 1)]
    ways[0][0] = 1
    for p in price:
        for c in range(k, 0, -1):
            for m in range(money, p - 1, -1):
                ways[c][m] = (ways[c][m] + ways[c - 1][m - p]) % mod
    return ways[k][money]
`,cpp:`int waysToChoose(vector<int>& price, int k, int money) {
    int mod = 1000007;
    vector<vector<int>> ways(k + 1, vector<int>(money + 1));
    ways[0][0] = 1;
    for (int p : price) {
        for (int c = k; c >= 1; c--) {
            for (int m = money; m >= p; m--) {
                ways[c][m] = (ways[c][m] + ways[c - 1][m - p]) % mod;
            }
        }
    }
    return ways[k][money];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToChoose(int[] price, int k, int money) {
        int mod = 1000007;
        int[][] ways = Enumerable.Range(0, k + 1).Select(_ => new int[money + 1]).ToArray();
        ways[0][0] = 1;
        foreach (int p in price) {
            for (int c = k; c >= 1; c--) {
                for (int m = money; m >= p; m--) {
                    ways[c][m] = (ways[c][m] + ways[c - 1][m - p]) % mod;
                }
            }
        }
        return ways[k][money];
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int waysToChoose(int* price, int priceSize, int k, int money) {
    int mod = 1000007;
    int** ways = grid_int(k + 1, money + 1);
    ways[0][0] = 1;
    for (int i = 0; i < priceSize; i++) {
        int p = price[i];
        for (int c = k; c >= 1; c--) {
            for (int m = money; m >= p; m--) {
                ways[c][m] = (ways[c][m] + ways[c - 1][m - p]) % mod;
            }
        }
    }
    return ways[k][money];
}
`}},n1783:{question:"In a drawer lie some stamps. Of the kind i, you have `count[i]` pieces, and each one is worth `stamp[i]`. A letter needs an exact amount, not more and not less.\nReturn how many of the amounts 1, 2, 3 and so on up to `top` you can make with these stamps.",limits:`- 1 to 50 different kinds, 1 <= stamp[i] <= 1,000
- 1 <= count[i] <= 1,000, 1 <= top <= 20,000`,note:`You have 3, 3 and 5. The possible amounts are 3, 5, 6, 8 and 11.`,hints:[`With as many stamps as you like, you go through the amounts from small to large. What goes wrong here?`,`You could use too many pieces of one kind. So count them.`,`For one kind of stamp, remember for each amount how many of them were used at least.`],solution:`Keep a list that says which amounts are possible. Take one kind of stamp after the other. For this kind, go through the amounts from small to large. If an amount is possible already, it needs 0 stamps of this kind. If not, look at "amount minus stamp": if it is possible and has used fewer than count pieces, then this amount is possible too, with one more piece. So each kind needs only one walk through the list, and not one walk for each piece. With k kinds, the time is O(k × top), and the memory is O(top).`,tests:{sig:`int payable(int[] stamp, int[] count, int top)`,tests:[[[[3,5],[2,1],12],`5`],[[[4],[9],10],`2`],[[[5],[1],12],`1`],[[[8,7],[2,1],30],`5`],[[[4,7,8],[1,2,1],15],`7`],[[[2],[3],15],`3`],[[[4,2],[2,3],6],`3`],[[[5,2],[3,1],4],`1`],[[[7,6,1],[3,2,3],7],`5`],[[[1,5,8],[3,3,2],21],`20`],[[[6,3],[1,1],21],`3`]],seed:783,speed:`18153`},answers:{java:`import java.util.*;

class Solution {
    static int payable(int[] stamp, int[] count, int top) {
        boolean[] can = new boolean[top + 1];
        can[0] = true;
        int found = 0;
        for (int i = 0; i < stamp.length; i++) {
            int[] used = new int[top + 1];
            for (int x = stamp[i]; x <= top; x++) {
                int rest = x - stamp[i];
                if (!can[x] && can[rest] && used[rest] < count[i]) {
                    can[x] = true;
                    used[x] = used[rest] + 1;
                    found++;
                }
            }
        }
        return found;
    }
}
`,pseudo:`function payable(stamp, count, top)
    can = new array of top + 1 times false
    can[0] = true
    found = 0
    for i from 0 to length(stamp) - 1
        used = new array of top + 1 times 0
        for x from stamp[i] to top
            rest = x - stamp[i]
            if not can[x] and can[rest] and used[rest] < count[i]
                can[x] = true
                used[x] = used[rest] + 1
                found = found + 1
    return found`,python:`from prelude import *


def payable(stamp, count, top):
    can = [False] * (top + 1)
    can[0] = True
    found = 0
    for i in range(len(stamp)):
        used = [0] * (top + 1)
        for x in range(stamp[i], top + 1):
            rest = x - stamp[i]
            if not can[x] and can[rest] and used[rest] < count[i]:
                can[x] = True
                used[x] = used[rest] + 1
                found += 1
    return found
`,cpp:`int payable(vector<int>& stamp, vector<int>& count, int top) {
    vector<bool> can(top + 1);
    can[0] = true;
    int found = 0;
    for (int i = 0; i < (int) stamp.size(); i++) {
        vector<int> used(top + 1);
        for (int x = stamp[i]; x <= top; x++) {
            int rest = x - stamp[i];
            if (!can[x] && can[rest] && used[rest] < count[i]) {
                can[x] = true;
                used[x] = used[rest] + 1;
                found++;
            }
        }
    }
    return found;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Payable(int[] stamp, int[] count, int top) {
        bool[] can = new bool[top + 1];
        can[0] = true;
        int found = 0;
        for (int i = 0; i < stamp.Length; i++) {
            int[] used = new int[top + 1];
            for (int x = stamp[i]; x <= top; x++) {
                int rest = x - stamp[i];
                if (!can[x] && can[rest] && used[rest] < count[i]) {
                    can[x] = true;
                    used[x] = used[rest] + 1;
                    found++;
                }
            }
        }
        return found;
    }
}
`,c:`int payable(int* stamp, int stampSize, int* count, int countSize, int top) {
    bool* can = calloc(top + 1, sizeof(bool));
    can[0] = true;
    int found = 0;
    for (int i = 0; i < stampSize; i++) {
        int* used = calloc(top + 1, sizeof(int));
        for (int x = stamp[i]; x <= top; x++) {
            int rest = x - stamp[i];
            if (!can[x] && can[rest] && used[rest] < count[i]) {
                can[x] = true;
                used[x] = used[rest] + 1;
                found++;
            }
        }
    }
    return found;
}
`}},n1784:{question:"A farmer must pick at least `need` baskets of apples today. There are some helpers. Helper i picks `baskets[i]` baskets and wants `wage[i]` euros, but each helper can come only once, and you pay the full wage even if fewer baskets are needed. A company does the rest: it takes `price` euros for each basket that is still missing.\nReturn the smallest amount of money that the farmer has to pay.",limits:`- 1 to 200 helpers, 1 <= baskets[i] <= 1,000, 1 <= wage[i] <= 10,000
- 1 <= need <= 10,000, 1 <= price <= 1,000`,note:`Helpers 0 and 2 pick 9 baskets for 15. The company picks the last one for 3. That makes 18. In the second example, the company does everything for 8.`,hints:[`Take the helpers one after the other. For each one, there are only two possibilities.`,`Let best(x) be the lowest price for at least x baskets. What is it without any helper?`,`If a helper picks more than x baskets, 0 are left, and not a number below 0. Go from large to small, so that nobody comes twice.`],solution:`Let best(x) be the lowest price for at least x baskets. Without any helper, the company does everything: x × price. For each helper, there are two possibilities. Without this helper, nothing changes. With this helper, pay the wage, and x - baskets are left, but never fewer than 0. So best(x) is the smaller one of best(x) and wage + best(max(0, x - baskets)). Go through x from large to small. Then the value that you read is still without this helper. With n helpers, the time is O(n × need), and the memory is O(need).`,tests:{sig:`int leastMoney(int[] baskets, int[] wage, int need, int price)`,tests:[[[[4,6,5],[7,14,8],10,3],`18`],[[[3],[50],4,2],`8`],[[[7,5],[13,12],1,1],`1`],[[[4,6,7],[13,15,16],10,2],`20`],[[[5,9,9,5,9,6,4],[11,19,22,9,17,11,6],20,4],`37`],[[[9,3,7,5,4,2],[22,7,11,8,13,5],23,4],`46`],[[[1],[6],19,4],`76`],[[[2,5],[6,8],15,2],`28`],[[[2,4,6],[3,10,12],10,1],`10`],[[[3,5],[8,8],15,3],`37`],[[[4,2,2,2],[11,6,3,6],25,2],`49`]],seed:784,speed:`80319`},answers:{java:`import java.util.*;

class Solution {
    static int leastMoney(int[] baskets, int[] wage, int need, int price) {
        int[] best = new int[need + 1];
        for (int x = 1; x <= need; x++) best[x] = x * price;
        for (int i = 0; i < baskets.length; i++) {
            for (int x = need; x >= 1; x--) {
                int rest = Math.max(0, x - baskets[i]);
                best[x] = Math.min(best[x], best[rest] + wage[i]);
            }
        }
        return best[need];
    }
}
`,pseudo:`function leastMoney(baskets, wage, need, price)
    best = new array of need + 1 times 0
    for x from 1 to need
        best[x] = x * price
    for i from 0 to length(baskets) - 1
        for x from need down to 1
            rest = max(0, x - baskets[i])
            best[x] = min(best[x], best[rest] + wage[i])
    return best[need]`,python:`from prelude import *


def least_money(baskets, wage, need, price):
    best = [0] * (need + 1)
    for x in range(1, need + 1):
        best[x] = x * price
    for i in range(len(baskets)):
        for x in range(need, 0, -1):
            rest = max(0, x - baskets[i])
            best[x] = min(best[x], best[rest] + wage[i])
    return best[need]
`,cpp:`int leastMoney(vector<int>& baskets, vector<int>& wage, int need, int price) {
    vector<int> best(need + 1);
    for (int x = 1; x <= need; x++) best[x] = x * price;
    for (int i = 0; i < (int) baskets.size(); i++) {
        for (int x = need; x >= 1; x--) {
            int rest = max(0, x - baskets[i]);
            best[x] = min(best[x], best[rest] + wage[i]);
        }
    }
    return best[need];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeastMoney(int[] baskets, int[] wage, int need, int price) {
        int[] best = new int[need + 1];
        for (int x = 1; x <= need; x++) best[x] = x * price;
        for (int i = 0; i < baskets.Length; i++) {
            for (int x = need; x >= 1; x--) {
                int rest = Math.Max(0, x - baskets[i]);
                best[x] = Math.Min(best[x], best[rest] + wage[i]);
            }
        }
        return best[need];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int leastMoney(int* baskets, int basketsSize, int* wage, int wageSize, int need, int price) {
    int* best = calloc(need + 1, sizeof(int));
    for (int x = 1; x <= need; x++) best[x] = x * price;
    for (int i = 0; i < basketsSize; i++) {
        for (int x = need; x >= 1; x--) {
            int rest = max(0, x - baskets[i]);
            best[x] = min(best[x], best[rest] + wage[i]);
        }
    }
    return best[need];
}
`}}};export{e as default};