var e={n1641:{question:"There are `n` people, numbered from 0. Each `talk[i]` = [a, b] says that a and b speak the same language, so they can talk to each other. A message can be passed on from person to person.\nEach `ask[i]` = [a, b] is a question: can a message from a reach b? Return the number of questions with the answer yes.",limits:`- 1 <= n <= 100,000
- 0 to 100,000 pairs in talk, 1 to 100,000 questions`,note:`0 reaches 2 over person 1. 4 and 3 talk directly. A message from 2 to 2 is already there. But 0 can’t reach 3.`,hints:[`A new search for each question takes too long. What do all people in one group have in common?`,`Give each group one leader. Two people are in the same group if they have the same leader.`,`Join the groups of a and b for each pair in talk. Then compare the leaders for each question.`],solution:`Use union-find. At the start, everybody is their own leader. For each pair, find the leaders of both people, and let one leader follow the other one. For a question, find both leaders and compare them. On each search, let people point closer to their leader, so the ways become very short. With m pairs and questions, the time is almost O(n + m), and the memory is O(n).`,tests:{sig:`int answersYes(int n, int[][] talk, int[][] ask)`,tests:[[[5,[[0,1],[1,2],[3,4]],[[0,2],[0,3],[4,3],[2,2]]],`3`],[[3,[],[[0,1],[1,2]]],`0`],[[2,[],[[1,1]]],`1`],[[4,[],[[1,0],[0,0],[1,2]]],`1`],[[6,[[0,5],[4,1],[0,1],[0,4]],[[1,3],[5,1],[1,4],[3,0],[5,0]]],`3`],[[7,[[3,5],[5,1],[1,6],[6,4],[5,4],[1,6]],[[1,1],[4,0],[6,4],[1,2],[6,4],[6,2]]],`3`],[[9,[[1,0],[2,1],[7,4],[1,2],[1,5]],[[0,4],[8,8],[6,7],[7,8],[7,1],[3,3],[1,8],[2,1]]],`3`],[[11,[[10,0],[6,4],[10,5],[9,5],[4,2],[8,3],[6,3],[5,4]],[[10,2],[2,4],[2,0],[5,3],[5,6],[0,6],[5,8],[3,7],[8,7],[6,2]]],`8`],[[13,[[8,1],[8,12],[10,6],[3,5],[2,3],[9,5],[6,12]],[[4,3],[6,8],[8,11],[7,2],[10,9],[1,6],[11,8],[3,8],[11,12],[4,1],[9,12],[12,0]]],`2`],[[15,[[3,2],[9,4],[11,10],[9,1],[6,1]],[[10,10],[10,7],[4,5],[0,9],[11,8],[6,12],[9,8],[14,0],[10,3],[5,10],[0,13],[2,8],[0,6],[7,0]]],`1`],[[17,[],[[8,0],[8,0],[0,3],[10,2],[4,0],[10,3],[2,10],[0,7],[12,10],[1,15],[11,0],[6,3],[8,4],[14,1],[4,3],[15,11]]],`0`]],seed:641,speed:`21555`},answers:{java:`import java.util.*;

class Solution {
    static int answersYes(int n, int[][] talk, int[][] ask) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int[] t : talk) {
            int a = find(parent, t[0]), b = find(parent, t[1]);
            parent[a] = b;
        }
        int count = 0;
        for (int[] q : ask) {
            int a = find(parent, q[0]), b = find(parent, q[1]);
            if (a == b) count++;
        }
        return count;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function answersYes(n, talk, ask)
    parent = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
    for each t in talk
        a = find(parent, t[0])
        b = find(parent, t[1])
        parent[a] = b
    count = 0
    for each q in ask
        a = find(parent, q[0])
        b = find(parent, q[1])
        if a == b
            count = count + 1
    return count

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def answers_yes(n, talk, ask):
    parent = [0] * n
    for i in range(n):
        parent[i] = i
    for t in talk:
        a = find(parent, t[0])
        b = find(parent, t[1])
        parent[a] = b
    count = 0
    for q in ask:
        a = find(parent, q[0])
        b = find(parent, q[1])
        if a == b:
            count += 1
    return count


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

int answersYes(int n, vector<vector<int>>& talk, vector<vector<int>>& ask) {
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    for (auto& t : talk) {
        int a = find(parent, t[0]), b = find(parent, t[1]);
        parent[a] = b;
    }
    int count = 0;
    for (auto& q : ask) {
        int a = find(parent, q[0]), b = find(parent, q[1]);
        if (a == b) count++;
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int AnswersYes(int n, int[][] talk, int[][] ask) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        foreach (int[] t in talk) {
            int a = Find(parent, t[0]), b = Find(parent, t[1]);
            parent[a] = b;
        }
        int count = 0;
        foreach (int[] q in ask) {
            int a = Find(parent, q[0]), b = Find(parent, q[1]);
            if (a == b) count++;
        }
        return count;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int answersYes(int n, int** talk, int talkSize, int* talkColSize, int** ask, int askSize, int* askColSize) {
    int* parent = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int j = 0; j < talkSize; j++) {
        int* t = talk[j];
        int a = find(parent, t[0]), b = find(parent, t[1]);
        parent[a] = b;
    }
    int count = 0;
    for (int j = 0; j < askSize; j++) {
        int* q = ask[j];
        int a = find(parent, q[0]), b = find(parent, q[1]);
        if (a == b) count++;
    }
    return count;
}
`}},n1642:{question:"A long house has rooms in a row. Room i has `size[i]` square metres. Between room w and room w + 1 stands wall w. The owner takes down the walls one after the other: `walls` holds their numbers in this order. If a wall is gone, both rooms become one large room.\nAfter each wall, write down the size of the largest room. Return all these numbers.",limits:`- 2 to 100,000 rooms, 1 <= size[i] <= 1,000
- all numbers in walls are different, at least one wall`,note:`Without wall 3, the last two rooms have 3 + 1 = 4, so the 5 is still the largest. Without wall 0, there is a room with 4 + 2 = 6. Without wall 1, it grows to 6 + 5 = 11.`,hints:[`A wall joins two groups of rooms. What do you need to know about each group?`,`Remember the size for the leader of each group.`,`Rooms only grow. So the largest room is the old largest one or the room that you have just made.`],solution:`Each room starts as its own group, and the leader knows the size of the group. If wall w falls, find the leaders of w and w + 1, join them, and add both sizes. Rooms never get smaller, so compare the new size with the largest one until now. That is enough, and you never have to look at all rooms again. Time almost O(n), memory O(n).`,tests:{sig:`int[] largestRoom(int[] size, int[] walls)`,tests:[[[[4,2,5,3,1],[3,0,1]],`[5,6,11]`],[[[7,1,1],[1,0]],`[7,9]`],[[[2,3],[0]],`[5]`],[[[2,1,3,1],[1]],`[4]`],[[[4,3,4,3,1,3],[1,3]],`[7,7]`],[[[1,4,4,4,3,5,3],[2,1,4,0,5]],`[8,12,12,13,13]`],[[[5,4,3,1,4,1,3,1,6],[6,0]],`[6,9]`],[[[1,3,2,1,7,3,7,4,2,1,8],[1,3,2,9,6]],`[8,8,13,13,13]`],[[[8,8,1,4,10,2,6,3,7,8,8,1,4],[7,3,4,2,9,8,10]],`[10,14,16,17,17,26,27]`],[[[7,5,1,8,4,7,11,3,6,6,1,5,8,1,1],[6,2,1,10,13]],`[14,14,14,14,14]`],[[[10,13,6,14,4,4,11,11,8,15,14,4,1,1,9,1,5],[5,12]],`[15,15]`]],seed:642,speed:`#244979:da45021d`},answers:{java:`import java.util.*;

class Solution {
    static int[] largestRoom(int[] size, int[] walls) {
        int n = size.length, largest = 0;
        int[] parent = new int[n];
        int[] total = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            total[i] = size[i];
            largest = Math.max(largest, size[i]);
        }
        int[] result = new int[walls.length];
        for (int i = 0; i < walls.length; i++) {
            int a = find(parent, walls[i]), b = find(parent, walls[i] + 1);
            parent[a] = b;
            total[b] += total[a];
            largest = Math.max(largest, total[b]);
            result[i] = largest;
        }
        return result;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function largestRoom(size, walls)
    n = length(size)
    largest = 0
    parent = new array of n times 0
    total = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
        total[i] = size[i]
        largest = max(largest, size[i])
    result = new array of length(walls) times 0
    for i from 0 to length(walls) - 1
        a = find(parent, walls[i])
        b = find(parent, walls[i] + 1)
        parent[a] = b
        total[b] = total[b] + total[a]
        largest = max(largest, total[b])
        result[i] = largest
    return result

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def largest_room(size, walls):
    n = len(size)
    largest = 0
    parent = [0] * n
    total = [0] * n
    for i in range(n):
        parent[i] = i
        total[i] = size[i]
        largest = max(largest, size[i])
    result = [0] * len(walls)
    for i in range(len(walls)):
        a = find(parent, walls[i])
        b = find(parent, walls[i] + 1)
        parent[a] = b
        total[b] += total[a]
        largest = max(largest, total[b])
        result[i] = largest
    return result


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

vector<int> largestRoom(vector<int>& size, vector<int>& walls) {
    int n = (int) size.size(), largest = 0;
    vector<int> parent(n);
    vector<int> total(n);
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        total[i] = size[i];
        largest = max(largest, size[i]);
    }
    vector<int> result((int) walls.size());
    for (int i = 0; i < (int) walls.size(); i++) {
        int a = find(parent, walls[i]), b = find(parent, walls[i] + 1);
        parent[a] = b;
        total[b] += total[a];
        largest = max(largest, total[b]);
        result[i] = largest;
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] LargestRoom(int[] size, int[] walls) {
        int n = size.Length, largest = 0;
        int[] parent = new int[n];
        int[] total = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            total[i] = size[i];
            largest = Math.Max(largest, size[i]);
        }
        int[] result = new int[walls.Length];
        for (int i = 0; i < walls.Length; i++) {
            int a = Find(parent, walls[i]), b = Find(parent, walls[i] + 1);
            parent[a] = b;
            total[b] += total[a];
            largest = Math.Max(largest, total[b]);
            result[i] = largest;
        }
        return result;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int* largestRoom(int* size, int sizeSize, int* walls, int wallsSize, int* returnSize) {
    int n = sizeSize, largest = 0;
    int* parent = calloc(n, sizeof(int));
    int* total = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        total[i] = size[i];
        largest = max(largest, size[i]);
    }
    int* result = calloc(wallsSize, sizeof(int));
    for (int i = 0; i < wallsSize; i++) {
        int a = find(parent, walls[i]), b = find(parent, walls[i] + 1);
        parent[a] = b;
        total[b] += total[a];
        largest = max(largest, total[b]);
        result[i] = largest;
    }
    *returnSize = wallsSize;
    return result;
}
`}},n1643:{question:`There are \`n\` people. Person i has \`coins[i]\` coins. When people become friends, they put all their money into one purse, and so do all friends of them. Then this happens, in this order. Each event has three numbers:
- [1, a, b]: a and b become friends. From now on, their groups share one purse.
- [2, a, x]: person a finds x coins and puts them into the purse of their group.
- [3, a, 0]: somebody asks how many coins are in the purse of person a.
Return the answers to all questions, in order.`,limits:`- 1 <= n <= 100,000, 0 <= coins[i], x <= 1,000
- 1 to 100,000 events, at least one question`,note:`0 and 1 share 5 + 1 = 6 coins, and with the 4 new ones it is 10. Person 2 has 8. Then 1 and 0 become friends again, but they already share a purse. So it stays 10.`,hints:[`Who holds the purse of a group? One person is enough.`,`Join two groups by joining their leaders, and put both purses together.`,`What happens if both are in the same group already? Then you must not count the money twice.`],solution:`Use union-find, and let the leader of each group hold the purse. When two people become friends, find both leaders. If they are different, one follows the other one, and the money is added. If they are the same, do nothing, or the money would be counted twice. Coins that are found go to the leader, and a question reads the purse of the leader. With m events, the time is almost O(n + m), and the memory is O(n).`,tests:{sig:`List<Integer> purses(int[] coins, int[][] events)`,tests:[[[[5,1,8],[[1,0,1],[2,1,4],[3,0,0],[3,2,0],[1,1,0],[3,1,0]]],`[10,8,10]`],[[[3],[[3,0,0]]],`[3]`],[[[0,3,1],[[2,1,2],[3,1,0]]],`[5]`],[[[1,2,3,2],[[1,3,3],[2,2,3],[3,0,0],[3,3,0]]],`[1,2]`],[[[4,1,2],[[1,1,2],[1,0,0],[2,1,3],[2,0,1],[1,2,1],[3,1,0]]],`[6]`],[[[5],[[3,0,0],[2,0,0],[2,0,0],[2,0,1],[3,0,0],[1,0,0],[3,0,0]]],`[5,6,6]`],[[[6,2,4],[[2,1,6],[1,2,2],[3,0,0],[1,2,2],[2,0,1],[1,0,0],[1,2,2],[1,2,1],[3,0,0]]],`[6,7]`],[[[0],[[2,0,5],[3,0,0],[3,0,0],[1,0,0],[2,0,5],[2,0,8],[1,0,0],[2,0,7],[1,0,0],[2,0,0],[3,0,0]]],`[5,5,25]`],[[[0,3,6,9,5,0],[[1,5,5],[1,3,2],[2,2,1],[1,0,1],[2,1,10],[2,2,8],[3,1,0],[2,5,5],[1,2,0],[3,1,0],[1,2,4],[1,1,3],[3,3,0]]],`[13,37,42]`],[[[1,6],[[1,0,1],[3,0,0],[3,0,0],[3,0,0],[2,0,10],[1,1,0],[1,1,0],[1,1,1],[2,1,12],[3,1,0],[3,0,0],[2,0,11],[3,1,0],[2,1,6],[3,1,0]]],`[7,7,7,29,29,40,46]`],[[[14,1,5],[[2,1,5],[3,1,0],[2,2,15],[3,1,0],[1,0,1],[3,1,0],[3,2,0],[2,2,3],[1,1,1],[3,2,0],[3,1,0],[1,0,0],[1,1,0],[1,0,2],[1,1,2],[2,0,6],[3,1,0]]],`[6,6,20,20,23,20,49]`]],seed:643,speed:`#84521:daf0a52a`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> purses(int[] coins, int[][] events) {
        int n = coins.length;
        int[] parent = new int[n];
        int[] purse = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            purse[i] = coins[i];
        }
        List<Integer> result = new ArrayList<>();
        for (int[] e : events) {
            int a = find(parent, e[1]);
            if (e[0] == 1) {
                int b = find(parent, e[2]);
                if (a != b) {
                    parent[a] = b;
                    purse[b] += purse[a];
                }
            } else if (e[0] == 2) {
                purse[a] += e[2];
            } else {
                result.add(purse[a]);
            }
        }
        return result;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function purses(coins, events)
    n = length(coins)
    parent = new array of n times 0
    purse = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
        purse[i] = coins[i]
    result = new list
    for each e in events
        a = find(parent, e[1])
        if e[0] == 1
            b = find(parent, e[2])
            if a != b
                parent[a] = b
                purse[b] = purse[b] + purse[a]
        else if e[0] == 2
            purse[a] = purse[a] + e[2]
        else
            result.add(purse[a])
    return result

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def purses(coins, events):
    n = len(coins)
    parent = [0] * n
    purse = [0] * n
    for i in range(n):
        parent[i] = i
        purse[i] = coins[i]
    result = []
    for e in events:
        a = find(parent, e[1])
        if e[0] == 1:
            b = find(parent, e[2])
            if a != b:
                parent[a] = b
                purse[b] += purse[a]
        elif e[0] == 2:
            purse[a] += e[2]
        else:
            result.append(purse[a])
    return result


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

vector<int> purses(vector<int>& coins, vector<vector<int>>& events) {
    int n = (int) coins.size();
    vector<int> parent(n);
    vector<int> purse(n);
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        purse[i] = coins[i];
    }
    vector<int> result;
    for (auto& e : events) {
        int a = find(parent, e[1]);
        if (e[0] == 1) {
            int b = find(parent, e[2]);
            if (a != b) {
                parent[a] = b;
                purse[b] += purse[a];
            }
        } else if (e[0] == 2) {
            purse[a] += e[2];
        } else {
            result.push_back(purse[a]);
        }
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Purses(int[] coins, int[][] events) {
        int n = coins.Length;
        int[] parent = new int[n];
        int[] purse = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            purse[i] = coins[i];
        }
        List<int> result = new List<int>();
        foreach (int[] e in events) {
            int a = Find(parent, e[1]);
            if (e[0] == 1) {
                int b = Find(parent, e[2]);
                if (a != b) {
                    parent[a] = b;
                    purse[b] += purse[a];
                }
            } else if (e[0] == 2) {
                purse[a] += e[2];
            } else {
                result.Add(purse[a]);
            }
        }
        return result;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int* purses(int* coins, int coinsSize, int** events, int eventsSize, int* eventsColSize, int* returnSize) {
    int n = coinsSize;
    int* parent = calloc(n, sizeof(int));
    int* purse = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        purse[i] = coins[i];
    }
    List result = {0};
    for (int j = 0; j < eventsSize; j++) {
        int* e = events[j];
        int a = find(parent, e[1]);
        if (e[0] == 1) {
            int b = find(parent, e[2]);
            if (a != b) {
                parent[a] = b;
                purse[b] += purse[a];
            }
        } else if (e[0] == 2) {
            purse[a] += e[2];
        } else {
            list_add(&result, purse[a]);
        }
    }
    *returnSize = result.last;
    return result.data;
}
`}},n1644:{question:"A pump stands at house 0 and gives water to all houses that are connected with it by pipes, directly or over other houses. There are `n` houses, and `pipes[i]` = [a, b] connects a and b. The pipes are old: pipe 0 breaks on day 1, pipe 1 on day 2, and so on.\nReturn the first day on which fewer than `k` houses have water. House 0 counts too, and it always has water. If there are fewer than k already before the first pipe breaks, return 0.",limits:`- 2 <= k <= n <= 100,000
- 1 to 100,000 pipes between two different houses. Two houses can have several pipes.`,note:`On day 1, house 4 loses its water, and 4 houses still have some. On day 2 the pipe 0-1 breaks, but the water takes the way 0-3-2-1. On day 3 the pipe 1-2 breaks. Now only the houses 0, 2 and 3 have water.`,hints:[`Union-find can only join groups, and never take them apart. Can you look at the story in another way?`,`Let the film run backwards: at the end, all pipes are broken. Then repair the last one, the one before, and so on.`,`After each repair, look at the size of the group of house 0. When does it reach k for the first time?`],solution:`Breaking is hard for union-find, but joining is easy. So go backwards in time. At the end, no pipe is left, and house 0 has water alone. Then put the pipes back, from the last one to the first one, and keep the size of each group. When pipe i is back, you see the state of day i, because the pipes 0 to i - 1 are broken. If at least k houses have water now, but not before, then day i + 1 is the first day with fewer than k. If k is never reached, the answer is 0. With m pipes, the time is almost O(n + m), and the memory is O(n).`,tests:{sig:`int firstBadDay(int n, int[][] pipes, int k)`,tests:[[[5,[[3,4],[0,1],[1,2],[0,3],[2,3]],4],`3`],[[3,[[0,1]],3],`0`],[[5,[[2,1],[1,3]],2],`0`],[[3,[[0,1],[0,2],[1,2],[2,1]],3],`2`],[[2,[[1,0],[1,0],[0,1],[0,1],[0,1],[0,1]],2],`6`],[[3,[[2,0],[1,0],[0,2],[1,2],[1,2],[2,1],[2,1]],3],`3`],[[3,[[0,2],[1,0],[2,0],[1,2],[2,1],[0,1],[0,2],[2,0],[2,1]],2],`8`],[[4,[[0,1],[2,3],[2,1],[1,2],[1,3],[2,0],[3,1],[2,0],[0,1],[1,3],[0,3]],4],`8`],[[5,[[2,3],[1,4],[1,4],[3,2],[2,0],[2,3],[1,3],[0,3],[4,0],[3,0],[0,1],[3,2],[0,1]],5],`9`],[[6,[[4,2],[2,3],[3,5],[5,0],[4,2],[0,4],[5,3],[0,5],[3,5],[5,4],[0,5],[1,0],[3,1],[1,4],[3,1]],5],`11`],[[6,[[1,3],[1,5],[3,5],[4,5],[0,2],[0,4],[4,3],[2,4],[5,0],[0,4],[5,2],[0,1],[5,4],[2,3],[1,3],[2,0],[0,2]],4],`14`]],seed:644,speed:`63735`},answers:{java:`import java.util.*;

class Solution {
    static int firstBadDay(int n, int[][] pipes, int k) {
        int[] parent = new int[n];
        int[] size = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = pipes.length - 1; i >= 0; i--) {
            int a = find(parent, pipes[i][0]), b = find(parent, pipes[i][1]);
            if (a != b) {
                parent[a] = b;
                size[b] += size[a];
            }
            int pump = find(parent, 0);
            if (size[pump] >= k) return i + 1;
        }
        return 0;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function firstBadDay(n, pipes, k)
    parent = new array of n times 0
    size = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
        size[i] = 1
    for i from length(pipes) - 1 down to 0
        a = find(parent, pipes[i][0])
        b = find(parent, pipes[i][1])
        if a != b
            parent[a] = b
            size[b] = size[b] + size[a]
        pump = find(parent, 0)
        if size[pump] >= k
            return i + 1
    return 0

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def first_bad_day(n, pipes, k):
    parent = [0] * n
    size = [0] * n
    for i in range(n):
        parent[i] = i
        size[i] = 1
    for i in range(len(pipes) - 1, -1, -1):
        a = find(parent, pipes[i][0])
        b = find(parent, pipes[i][1])
        if a != b:
            parent[a] = b
            size[b] += size[a]
        pump = find(parent, 0)
        if size[pump] >= k:
            return i + 1
    return 0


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

int firstBadDay(int n, vector<vector<int>>& pipes, int k) {
    vector<int> parent(n);
    vector<int> size(n);
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = (int) pipes.size() - 1; i >= 0; i--) {
        int a = find(parent, pipes[i][0]), b = find(parent, pipes[i][1]);
        if (a != b) {
            parent[a] = b;
            size[b] += size[a];
        }
        int pump = find(parent, 0);
        if (size[pump] >= k) return i + 1;
    }
    return 0;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstBadDay(int n, int[][] pipes, int k) {
        int[] parent = new int[n];
        int[] size = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = pipes.Length - 1; i >= 0; i--) {
            int a = Find(parent, pipes[i][0]), b = Find(parent, pipes[i][1]);
            if (a != b) {
                parent[a] = b;
                size[b] += size[a];
            }
            int pump = Find(parent, 0);
            if (size[pump] >= k) return i + 1;
        }
        return 0;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int firstBadDay(int n, int** pipes, int pipesSize, int* pipesColSize, int k) {
    int* parent = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = pipesSize - 1; i >= 0; i--) {
        int a = find(parent, pipes[i][0]), b = find(parent, pipes[i][1]);
        if (a != b) {
            parent[a] = b;
            size[b] += size[a];
        }
        int pump = find(parent, 0);
        if (size[pump] >= k) return i + 1;
    }
    return 0;
}
`}}};export{e as default};