var e={n1671:{question:"There are `n` cities. `trains[i]` = [a, b, price] is a train from a to b, only in this direction. You want to go from city `from` to another city `to`, and you don’t want to change trains more than once.\nReturn the lowest price, or -1 if it is not possible with at most two trains.",limits:`- 2 <= n <= 50,000, 0 to 100,000 trains, 1 <= price <= 10,000
- from and to are different`,note:`0 to 1 to 3 costs 11, and the direct train costs 14. The way 0, 2, 1, 3 would cost only 8, but it has two changes.`,hints:[`First look only at direct trains. For each city, what is the lowest price with one train?`,`With two trains, the second one starts in a city that you reach with one train.`,`Go through all trains two times. In the second round, use only the prices of the first round.`],solution:"Work in rounds. In the first round, write down the lowest price of a direct train from `from` to each city. In the second round, look at all trains that end in `to`: such a train can be the second one, if its start has a price from the first round. The answer is the smallest of these sums and of the direct price. The prices of the first round are not changed in the second one, so nobody can use three trains by mistake. With m trains, the time is O(n + m), and the memory is O(n).",tests:{sig:`int lowestPrice(int n, int[][] trains, int from, int to)`,tests:[[[4,[[0,1,5],[1,3,6],[0,3,14],[0,2,1],[2,1,1]],0,3],`11`],[[3,[[0,1,2]],0,2],`-1`],[[3,[[1,2,18],[1,0,12]],0,1],`-1`],[[5,[[2,4,13],[1,2,1],[4,3,14],[0,4,11]],0,2],`-1`],[[5,[[3,2,9],[4,3,4],[0,1,8],[3,1,2],[4,1,15],[3,2,17]],2,3],`-1`],[[6,[[3,2,16],[0,4,12],[0,3,6],[4,0,12],[3,4,18],[5,3,5],[2,5,1]],5,3],`5`],[[4,[[2,0,4],[3,2,17],[2,3,19],[1,3,15],[0,2,11],[1,2,8],[0,2,8],[2,1,18],[1,0,8]],3,0],`21`],[[2,[[0,1,18],[1,0,7],[0,1,13],[0,1,4],[0,1,3],[0,1,5],[1,0,14],[0,1,14],[1,0,16],[1,0,11],[1,0,11]],0,1],`3`],[[6,[[2,4,3],[2,4,12],[0,4,7],[0,5,5],[3,0,16],[0,5,7],[3,2,2],[3,4,4],[1,3,13],[4,2,13],[5,0,19],[5,2,5],[3,0,2]],3,2],`2`],[[4,[[1,3,18],[3,0,14],[2,1,17],[2,0,19],[2,0,11],[2,1,7],[0,3,11],[2,1,13],[2,1,5],[3,0,13],[0,3,12],[0,1,2],[0,1,11],[2,1,1],[1,0,10]],1,0],`10`],[[6,[[1,3,13],[4,0,15],[4,1,8],[0,5,4],[5,0,15],[3,1,13],[1,5,13],[3,5,1],[1,0,9],[0,1,4],[4,5,14],[5,2,13],[5,2,15],[1,2,1],[2,3,6],[2,3,9],[5,1,1]],0,2],`5`]],seed:671,speed:`309`},answers:{java:`import java.util.*;

class Solution {
    static int lowestPrice(int n, int[][] trains, int from, int to) {
        int none = 1000000000;
        int[] direct = new int[n];
        Arrays.fill(direct, none);
        for (int[] t : trains) {
            if (t[0] == from) direct[t[1]] = Math.min(direct[t[1]], t[2]);
        }
        int best = direct[to];
        for (int[] t : trains) {
            if (t[1] == to) best = Math.min(best, direct[t[0]] + t[2]);
        }
        return best >= none ? -1 : best;
    }
}
`,pseudo:`function lowestPrice(n, trains, from, to)
    none = 1000000000
    direct = new array of n times none
    for each t in trains
        if t[0] == from
            direct[t[1]] = min(direct[t[1]], t[2])
    best = direct[to]
    for each t in trains
        if t[1] == to
            best = min(best, direct[t[0]] + t[2])
    return -1 if best >= none else best`,python:`from prelude import *


def lowest_price(n, trains, from_, to):
    None_ = 1000000000
    direct = [None_] * n
    for t in trains:
        if t[0] == from_:
            direct[t[1]] = min(direct[t[1]], t[2])
    best = direct[to]
    for t in trains:
        if t[1] == to:
            best = min(best, direct[t[0]] + t[2])
    return -1 if best >= None_ else best
`,cpp:`int lowestPrice(int n, vector<vector<int>>& trains, int from, int to) {
    int none = 1000000000;
    vector<int> direct(n);
    fill(direct.begin(), direct.end(), none);
    for (auto& t : trains) {
        if (t[0] == from) direct[t[1]] = min(direct[t[1]], t[2]);
    }
    int best = direct[to];
    for (auto& t : trains) {
        if (t[1] == to) best = min(best, direct[t[0]] + t[2]);
    }
    return best >= none ? -1 : best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestPrice(int n, int[][] trains, int from, int to) {
        int none = 1000000000;
        int[] direct = new int[n];
        for (int z = 0; z < direct.Length; z++) direct[z] = none;
        foreach (int[] t in trains) {
            if (t[0] == from) direct[t[1]] = Math.Min(direct[t[1]], t[2]);
        }
        int best = direct[to];
        foreach (int[] t in trains) {
            if (t[1] == to) best = Math.Min(best, direct[t[0]] + t[2]);
        }
        return best >= none ? -1 : best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int lowestPrice(int n, int** trains, int trainsSize, int* trainsColSize, int from, int to) {
    int none = 1000000000;
    int* direct = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) direct[i] = none;
    for (int i = 0; i < trainsSize; i++) {
        int* t = trains[i];
        if (t[0] == from) direct[t[1]] = min(direct[t[1]], t[2]);
    }
    int best = direct[to];
    for (int i = 0; i < trainsSize; i++) {
        int* t = trains[i];
        if (t[1] == to) best = min(best, direct[t[0]] + t[2]);
    }
    return best >= none ? -1 : best;
}
`}},n1672:{question:"It has snowed. There are `n` villages, and `roads[i]` = [a, b, cost, must] is a road between a and b. Clearing it costs `cost`. If `must` is 1, the road has to be cleared in any case, because an ambulance uses it.\nClear roads so that each village can be reached from every other one. Return the lowest total cost, or -1 if it is not possible.",limits:`- 1 <= n <= 50,000, 0 to 100,000 roads
- 1 <= cost <= 10,000, must is 0 or 1`,note:`The road for 9 has to be cleared. Then take the road for 2 and the road for 3. That makes 14, and all four villages are connected.`,hints:[`Which roads don’t you have to think about? Clear them first.`,`After that, you want to connect the groups that are left as cheaply as possible.`,`Go through the other roads from cheap to expensive. Take a road only if it connects two different groups.`],solution:`First take all roads with must = 1. Add their cost, and join their villages with union-find. Then sort the roads by cost and go through them from cheap to expensive. If a road connects two different groups, take it. If both ends are already in one group, it is not needed. This is Kruskal’s way to a minimum spanning tree, only that some roads are fixed at the start. At the end, there must be exactly one group. With m roads, the time is O(n + m log m), and the memory is O(n + m).`,tests:{sig:`int lowestCost(int n, int[][] roads)`,tests:[[[4,[[0,1,4,0],[1,2,9,1],[0,2,3,0],[2,3,5,0],[1,3,2,0]]],`14`],[[3,[[0,1,1,1]]],`-1`],[[1,[]],`0`],[[2,[[0,1,3,0],[0,1,7,1],[0,1,1,0],[0,1,6,1],[1,0,9,0],[0,1,1,0]]],`13`],[[4,[[0,1,7,0],[1,2,6,0],[2,3,3,0],[1,0,5,0],[2,3,7,1],[1,2,9,0]]],`18`],[[2,[[0,1,5,0],[0,1,3,1],[0,1,7,0],[0,1,5,0]]],`3`],[[5,[[2,1,5,1],[1,2,6,0],[4,0,4,0],[0,1,6,0]]],`-1`],[[3,[[0,1,7,0],[2,1,2,0],[2,1,6,1],[2,0,7,0]]],`13`],[[3,[[0,1,4,0],[1,2,4,0],[0,1,2,0]]],`6`],[[5,[[0,3,7,0],[2,1,1,0],[0,3,6,0],[3,4,8,0],[3,2,1,0]]],`16`],[[6,[[0,1,2,0],[1,2,6,0],[2,3,7,0],[3,4,5,0],[4,5,3,0],[5,2,4,1],[1,4,4,1],[0,5,7,0],[0,4,1,1],[0,5,7,1]]],`21`]],seed:672,speed:`14835466`},answers:{java:`import java.util.*;

class Solution {
    static int lowestCost(int n, int[][] roads) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int groups = n, cost = 0;
        for (int[] r : roads) {
            if (r[3] == 0) continue;
            cost += r[2];
            int a = find(parent, r[0]), b = find(parent, r[1]);
            if (a != b) {
                parent[a] = b;
                groups--;
            }
        }
        Arrays.sort(roads, (x, y) -> Integer.compare(x[2], y[2]));
        for (int[] r : roads) {
            int a = find(parent, r[0]), b = find(parent, r[1]);
            if (a == b) continue;
            parent[a] = b;
            groups--;
            cost += r[2];
        }
        return groups == 1 ? cost : -1;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function lowestCost(n, roads)
    parent = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
    groups = n
    cost = 0
    for each r in roads
        if r[3] == 0
            continue
        cost = cost + r[2]
        a = find(parent, r[0])
        b = find(parent, r[1])
        if a != b
            parent[a] = b
            groups = groups - 1
    sort roads by item[2]
    for each r in roads
        a = find(parent, r[0])
        b = find(parent, r[1])
        if a == b
            continue
        parent[a] = b
        groups = groups - 1
        cost = cost + r[2]
    return cost if groups == 1 else -1

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def lowest_cost(n, roads):
    parent = [0] * n
    for i in range(n):
        parent[i] = i
    groups = n
    cost = 0
    for r in roads:
        if r[3] == 0:
            continue
        cost += r[2]
        a = find(parent, r[0])
        b = find(parent, r[1])
        if a != b:
            parent[a] = b
            groups -= 1
    roads.sort(key=lambda item: item[2])
    for r in roads:
        a = find(parent, r[0])
        b = find(parent, r[1])
        if a == b:
            continue
        parent[a] = b
        groups -= 1
        cost += r[2]
    return cost if groups == 1 else -1


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int find(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int lowestCost(int n, vector<vector<int>>& roads) {
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    int groups = n, cost = 0;
    for (auto& r : roads) {
        if (r[3] == 0) continue;
        cost += r[2];
        int a = find(parent, r[0]), b = find(parent, r[1]);
        if (a != b) {
            parent[a] = b;
            groups--;
        }
    }
    sort(roads.begin(), roads.end(), [](const vector<int>& x, const vector<int>& y) { return x[2] < y[2]; });
    for (auto& r : roads) {
        int a = find(parent, r[0]), b = find(parent, r[1]);
        if (a == b) continue;
        parent[a] = b;
        groups--;
        cost += r[2];
    }
    return groups == 1 ? cost : -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestCost(int n, int[][] roads) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int groups = n, cost = 0;
        foreach (int[] r in roads) {
            if (r[3] == 0) continue;
            cost += r[2];
            int a = Find(parent, r[0]), b = Find(parent, r[1]);
            if (a != b) {
                parent[a] = b;
                groups--;
            }
        }
        Array.Sort(roads, (x, y) => x[2].CompareTo(y[2]));
        foreach (int[] r in roads) {
            int a = Find(parent, r[0]), b = Find(parent, r[1]);
            if (a == b) continue;
            parent[a] = b;
            groups--;
            cost += r[2];
        }
        return groups == 1 ? cost : -1;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[2] > y[2]) - (x[2] < y[2]);
}

static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int lowestCost(int n, int** roads, int roadsSize, int* roadsColSize) {
    int* parent = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    int groups = n, cost = 0;
    for (int j = 0; j < roadsSize; j++) {
        int* r = roads[j];
        if (r[3] == 0) continue;
        cost += r[2];
        int a = find(parent, r[0]), b = find(parent, r[1]);
        if (a != b) {
            parent[a] = b;
            groups--;
        }
    }
    qsort(roads, roadsSize, sizeof(int*), by_second);
    for (int j = 0; j < roadsSize; j++) {
        int* r = roads[j];
        int a = find(parent, r[0]), b = find(parent, r[1]);
        if (a == b) continue;
        parent[a] = b;
        groups--;
        cost += r[2];
    }
    return groups == 1 ? cost : -1;
}
`}},n1673:{question:"There are `n` islands. `bridges[i]` = [a, b, cost] is a bridge that could be built between a and b. The government has `budget` coins. Islands that are connected by bridges, directly or over other islands, form a group.\nReturn the smallest number of groups that is possible with this money.",limits:`- 1 <= n <= 50,000, 0 to 100,000 bridges
- 1 <= cost <= 10,000, 0 <= budget <= 1,000,000,000`,note:`The bridges for 2 and 3 connect 0, 1 and 2. 4 coins are left. The bridge for 4 connects nothing new, and the bridge for 6 is too expensive. So three groups are left: 0, 1, 2 and 3 and 4.`,hints:[`How much does the number of groups change with one useful bridge? Always by 1.`,`So you want as many useful bridges as possible. Which ones do you take first?`,`Go from cheap to expensive. Leave out bridges inside of one group, and stop when the money is not enough.`],solution:`Each useful bridge makes the number of groups smaller by exactly 1, no matter what it costs. So buy as many useful bridges as possible, and begin with the cheapest one. Sort the bridges by cost. If a bridge connects two different groups and you can pay for it, build it. If it is inside of one group, leave it out. If the money is not enough, stop, because all others cost at least as much. With m bridges, the time is O(n + m log m), and the memory is O(n + m).`,tests:{sig:`int fewestGroups(int n, int[][] bridges, int budget)`,tests:[[[5,[[0,1,3],[1,2,4],[0,2,2],[3,4,6]],9],`3`],[[3,[[0,1,5]],4],`3`],[[5,[[0,3,5]],4],`5`],[[3,[[0,2,6],[0,2,9],[0,2,2]],3],`2`],[[5,[[0,2,2],[0,3,5],[1,4,5],[2,3,9],[0,1,9]],4],`4`],[[7,[[6,1,3],[1,2,1],[2,0,5],[4,6,4],[6,0,5],[0,1,9]],4],`5`],[[3,[[1,0,2],[0,2,1],[1,0,1],[0,2,9],[1,0,3],[0,2,3],[1,2,6],[2,1,1]],19],`1`],[[3,[[1,2,7],[1,2,5],[1,0,7],[0,1,4],[2,1,6],[2,1,4],[1,2,6],[2,1,5],[0,1,8],[1,0,3]],16],`1`],[[7,[[5,6,2],[2,1,7],[3,2,1],[6,5,6],[6,5,9],[2,4,5],[4,3,3],[3,2,8],[6,3,9],[6,5,2],[3,4,3],[2,6,9]],11],`4`],[[6,[[2,5,6],[5,1,6],[1,5,5],[5,2,3],[4,3,4],[1,0,4],[3,0,8],[0,1,4],[3,1,3],[1,2,2],[1,5,4],[4,2,2],[5,3,9],[2,4,4]],10],`2`],[[5,[[3,4,9],[4,0,4],[3,4,8],[0,4,8],[3,2,7],[3,2,3],[2,4,3],[4,0,8],[3,4,8],[0,3,3],[1,0,5],[4,2,7],[1,3,7],[3,0,5],[1,4,8],[3,1,7]],8],`3`]],seed:673,speed:`4617`},answers:{java:`import java.util.*;

class Solution {
    static int fewestGroups(int n, int[][] bridges, int budget) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        Arrays.sort(bridges, (x, y) -> Integer.compare(x[2], y[2]));
        int groups = n, left = budget;
        for (int[] bridge : bridges) {
            int a = find(parent, bridge[0]), b = find(parent, bridge[1]);
            if (a == b) continue;
            if (bridge[2] > left) break;
            left -= bridge[2];
            parent[a] = b;
            groups--;
        }
        return groups;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function fewestGroups(n, bridges, budget)
    parent = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
    sort bridges by item[2]
    groups = n
    left = budget
    for each bridge in bridges
        a = find(parent, bridge[0])
        b = find(parent, bridge[1])
        if a == b
            continue
        if bridge[2] > left
            break
        left = left - bridge[2]
        parent[a] = b
        groups = groups - 1
    return groups

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def fewest_groups(n, bridges, budget):
    parent = [0] * n
    for i in range(n):
        parent[i] = i
    bridges.sort(key=lambda item: item[2])
    groups = n
    left = budget
    for bridge in bridges:
        a = find(parent, bridge[0])
        b = find(parent, bridge[1])
        if a == b:
            continue
        if bridge[2] > left:
            break
        left -= bridge[2]
        parent[a] = b
        groups -= 1
    return groups


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int find(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int fewestGroups(int n, vector<vector<int>>& bridges, int budget) {
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    sort(bridges.begin(), bridges.end(), [](const vector<int>& x, const vector<int>& y) { return x[2] < y[2]; });
    int groups = n, left = budget;
    for (auto& bridge : bridges) {
        int a = find(parent, bridge[0]), b = find(parent, bridge[1]);
        if (a == b) continue;
        if (bridge[2] > left) break;
        left -= bridge[2];
        parent[a] = b;
        groups--;
    }
    return groups;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestGroups(int n, int[][] bridges, int budget) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        Array.Sort(bridges, (x, y) => x[2].CompareTo(y[2]));
        int groups = n, left = budget;
        foreach (int[] bridge in bridges) {
            int a = Find(parent, bridge[0]), b = Find(parent, bridge[1]);
            if (a == b) continue;
            if (bridge[2] > left) break;
            left -= bridge[2];
            parent[a] = b;
            groups--;
        }
        return groups;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[2] > y[2]) - (x[2] < y[2]);
}

static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int fewestGroups(int n, int** bridges, int bridgesSize, int* bridgesColSize, int budget) {
    int* parent = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    qsort(bridges, bridgesSize, sizeof(int*), by_second);
    int groups = n, left = budget;
    for (int j = 0; j < bridgesSize; j++) {
        int* bridge = bridges[j];
        int a = find(parent, bridge[0]), b = find(parent, bridge[1]);
        if (a == b) continue;
        if (bridge[2] > left) break;
        left -= bridge[2];
        parent[a] = b;
        groups--;
    }
    return groups;
}
`}},n1674:{question:"You have a ticket book with `k` tickets, and you want to use up all of them. There are `n` stops, and `lines[i]` = [a, b, price] is a bus line between a and b, for both directions. For each ride you give away one ticket and also pay the price. You can use lines and stops as often as you like.\nYou start at stop 0. Return the lowest total price to be at stop n - 1 after exactly k rides, or -1 if it is not possible.",limits:`- 2 <= n <= 1,000, 1 to 2,000 lines, 1 <= price <= 1,000
- 1 <= k <= 100`,note:`With three rides: 0 to 1, back to 0, and to 2 costs 4 + 4 + 9 = 17. But 0, 1, 2 has only two rides. 0 to 2, to 1, and back to 2 costs 9 + 3 + 3 = 15, and that is the best.`,hints:[`The shortest way doesn’t help here, because the number of rides is fixed.`,`For each stop, write down the lowest price after exactly 1 ride. How do you get the prices for exactly 2 rides?`,`In each round, make a new list from the old one: the price at a, plus the line from a to b. Do this k times.`],solution:`Work in rounds. After round r, a list holds the lowest price for being at each stop after exactly r rides. At the start, only stop 0 has the price 0, and all others are not possible. For the next round, make a new list. Each line can bring you from a to b and from b to a, so compare the old price of one end plus the price of the line with the new price of the other end. It is important to read only from the old list. If you did not, one round could use several lines. With m lines, the time is O(k × (n + m)), and the memory is O(n).`,tests:{sig:`int lowestPrice(int n, int[][] lines, int k)`,tests:[[[3,[[0,1,4],[1,2,3],[0,2,9]],3],`15`],[[2,[[0,1,5]],2],`-1`],[[3,[[2,0,3],[0,1,7]],5],`15`],[[3,[[1,2,5],[2,1,9],[0,2,6],[0,1,2],[2,1,2]],3],`10`],[[5,[[4,0,5],[2,3,3],[3,1,7],[0,3,2],[0,1,8],[0,1,1]],4],`15`],[[5,[[3,2,4],[2,1,2],[3,2,5],[4,3,6],[2,0,1]],3],`11`],[[5,[[2,0,9],[4,3,6],[4,3,4]],1],`-1`],[[5,[[2,3,9],[3,4,1],[1,3,5],[1,2,9]],4],`-1`],[[2,[[0,1,7],[1,0,7],[1,0,5],[0,1,4]],1],`4`],[[3,[[1,2,9]],3],`-1`],[[4,[[2,3,1],[0,1,2],[2,3,3],[0,3,7],[1,3,6],[0,3,8]],2],`8`]],seed:674,speed:`3696`},answers:{java:`import java.util.*;

class Solution {
    static int lowestPrice(int n, int[][] lines, int k) {
        int none = 1000000000;
        int[] price = new int[n];
        Arrays.fill(price, none);
        price[0] = 0;
        for (int ride = 0; ride < k; ride++) {
            int[] next = new int[n];
            Arrays.fill(next, none);
            for (int[] line : lines) {
                int a = line[0], b = line[1];
                next[b] = Math.min(next[b], price[a] + line[2]);
                next[a] = Math.min(next[a], price[b] + line[2]);
            }
            price = next;
        }
        return price[n - 1] >= none ? -1 : price[n - 1];
    }
}
`,pseudo:`function lowestPrice(n, lines, k)
    none = 1000000000
    price = new array of n times none
    price[0] = 0
    repeat k times
        next = new array of n times none
        for each line in lines
            a = line[0]
            b = line[1]
            next[b] = min(next[b], price[a] + line[2])
            next[a] = min(next[a], price[b] + line[2])
        price = next
    return -1 if price[n - 1] >= none else price[n - 1]`,python:`from prelude import *


def lowest_price(n, lines, k):
    None_ = 1000000000
    price = [None_] * n
    price[0] = 0
    for _ in range(k):
        next_ = [None_] * n
        for line in lines:
            a = line[0]
            b = line[1]
            next_[b] = min(next_[b], price[a] + line[2])
            next_[a] = min(next_[a], price[b] + line[2])
        price = next_
    return -1 if price[n - 1] >= None_ else price[n - 1]
`,cpp:`int lowestPrice(int n, vector<vector<int>>& lines, int k) {
    int none = 1000000000;
    vector<int> price(n);
    fill(price.begin(), price.end(), none);
    price[0] = 0;
    for (int ride = 0; ride < k; ride++) {
        vector<int> next(n);
        fill(next.begin(), next.end(), none);
        for (auto& line : lines) {
            int a = line[0], b = line[1];
            next[b] = min(next[b], price[a] + line[2]);
            next[a] = min(next[a], price[b] + line[2]);
        }
        price = next;
    }
    return price[n - 1] >= none ? -1 : price[n - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestPrice(int n, int[][] lines, int k) {
        int none = 1000000000;
        int[] price = new int[n];
        for (int z = 0; z < price.Length; z++) price[z] = none;
        price[0] = 0;
        for (int ride = 0; ride < k; ride++) {
            int[] next = new int[n];
            for (int z = 0; z < next.Length; z++) next[z] = none;
            foreach (int[] line in lines) {
                int a = line[0], b = line[1];
                next[b] = Math.Min(next[b], price[a] + line[2]);
                next[a] = Math.Min(next[a], price[b] + line[2]);
            }
            price = next;
        }
        return price[n - 1] >= none ? -1 : price[n - 1];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int lowestPrice(int n, int** lines, int linesSize, int* linesColSize, int k) {
    int none = 1000000000;
    int* price = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) price[i] = none;
    price[0] = 0;
    for (int ride = 0; ride < k; ride++) {
        int* next = calloc(n, sizeof(int));
        for (int i = 0; i < n; i++) next[i] = none;
        for (int i = 0; i < linesSize; i++) {
            int* line = lines[i];
            int a = line[0], b = line[1];
            next[b] = min(next[b], price[a] + line[2]);
            next[a] = min(next[a], price[b] + line[2]);
        }
        price = next;
    }
    return price[n - 1] >= none ? -1 : price[n - 1];
}
`}}};export{e as default};