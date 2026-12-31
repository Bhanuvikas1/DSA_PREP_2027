var e={n2181:{question:"A small car park has `places` places and is empty in the morning. In `log`, a 1 means that a car wants to come in, and a 2 means that a car leaves. If the car park is full, a car that wants to come in drives away.\nThe barrier writes down everything, but nobody counted. Return the number of cars that had to drive away.",limits:`- 1 to 100,000 entries, and a 2 appears only if a car is inside
- 1 <= places <= 1,000`,note:`The third car finds no place. Then one car leaves, the next one gets its place, and the one after that must drive away.`,hints:[`Which single number do you need at each moment?`,`The number of cars inside.`,"If a car comes and the number is already equal to `places`, count it as refused, and don’t change the number of cars."],solution:`We only need to know how many cars are inside. Play through the log. If a car comes and there is a free place, the number grows by one. If there is no free place, count one car that drives away, and the number inside stays the same. If a car leaves, the number falls by one. The most common mistake is to count the refused car as if it were inside. Then all later answers are wrong. The time is O(n), and the memory is O(1). Real machines work like this too: they store only the state that is really needed.`,tests:{sig:`int turnedAway(int[] log, int places)`,tests:[[[[1,1,1,2,1,1,2,2],2],`2`],[[[1,2,1],1],`0`],[[[1,1],2],`0`],[[[1,1,1,2],4],`0`],[[[1,1,2,1,2,1],2],`0`],[[[1,1,1,2,1,1,2],2],`2`],[[[1,2,1,1,2,1,1,1,1],4],`1`],[[[1,2,1,1,1,2,1,1,1,1,1],2],`5`],[[[1,2,1,1,1,1,1,1,1,1,1,1,2],3],`7`],[[[1,1,1,1,1,1,1,1,2,1,1,1,2,1,1],1],`10`],[[[1,2,1,2,1,2,1,1,1,1,1,1,2,2,1,1,2],2],`4`]],seed:1181,speed:`1200`},answers:{java:`import java.util.*;

class Solution {
    static int turnedAway(int[] log, int places) {
        int inside = 0, away = 0;
        for (int entry : log) {
            if (entry == 2) inside--;
            else if (inside < places) inside++;
            else away++;
        }
        return away;
    }
}
`,pseudo:`function turnedAway(log, places)
    inside = 0
    away = 0
    for each entry in log
        if entry == 2
            inside = inside - 1
        else if inside < places
            inside = inside + 1
        else
            away = away + 1
    return away`,python:`from prelude import *


def turned_away(log, places):
    inside = 0
    away = 0
    for entry in log:
        if entry == 2:
            inside -= 1
        elif inside < places:
            inside += 1
        else:
            away += 1
    return away
`,cpp:`int turnedAway(vector<int>& log, int places) {
    int inside = 0, away = 0;
    for (int entry : log) {
        if (entry == 2) inside--;
        else if (inside < places) inside++;
        else away++;
    }
    return away;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TurnedAway(int[] log, int places) {
        int inside = 0, away = 0;
        foreach (int entry in log) {
            if (entry == 2) inside--;
            else if (inside < places) inside++;
            else away++;
        }
        return away;
    }
}
`,c:`int turnedAway(int* log, int logSize, int places) {
    int inside = 0, away = 0;
    for (int i = 0; i < logSize; i++) {
        int entry = log[i];
        if (entry == 2) inside--;
        else if (inside < places) inside++;
        else away++;
    }
    return away;
}
`}},n2182:{question:`In a game, children say words one after another. Each word must begin with the **last letter** of the word before it. If it doesn’t, the chain breaks, and a new chain begins with this word.
Return the number of words in the longest chain.`,limits:`- 1 to 50,000 words with 1 to 10 small letters`,note:`The chain sun, nest, tree breaks at apple. The next chain is apple, egg, goat, tiger, rose.`,hints:[`Which two letters must you compare for each word?`,`The first letter of this word and the last letter of the word before.`,`Count the length of the current chain. When it breaks, the count begins with 1 and not with 0.`],solution:`Walk through the words and compare two letters each time: the last letter of the word before and the first letter of this word. If they are the same, the chain gets longer by one. If not, a new chain begins, and this word is its first word, so the length is 1. Remember the largest length after each word. A word with one letter is no special case, because its first and last letter are simply the same. The time is O(n), because we look at only two letters for each word, and the memory is O(1).`,tests:{sig:`int longestChain(String[] words)`,tests:[[[[`sun`,`nest`,`tree`,`apple`,`egg`,`goat`,`tiger`,`rose`]],`5`],[[[`a`,`b`]],`1`],[[[`baaa`]],`1`],[[[`b`,`bb`,`aaa`]],`2`],[[[`bb`,`a`,`ba`,`a`,`aaab`]],`3`],[[[`ba`,`bbb`,`b`,`ab`,`aaaa`,`aaba`]],`2`],[[[`a`,`abab`,`aba`,`b`,`bbba`,`bbb`,`ab`,`ba`]],`2`],[[[`a`,`ba`,`abba`,`abab`,`a`,`aaaa`,`ba`,`a`,`bbb`,`b`]],`3`],[[[`a`,`baba`,`aba`,`bba`,`a`,`bbb`,`bab`,`aaba`,`aa`,`aa`,`b`,`bba`]],`3`],[[[`a`,`aba`,`aaba`,`bba`,`ab`,`a`,`a`,`b`,`bab`,`baaa`,`b`,`aab`,`ba`,`b`]],`3`],[[[`a`,`aab`,`bab`,`aaa`,`baab`,`bb`,`aa`,`aaa`,`abaa`,`baab`,`b`,`a`,`abb`,`abaa`,`baab`,`abb`]],`3`]],seed:1182,speed:`8`},answers:{java:`import java.util.*;

class Solution {
    static int longestChain(String[] words) {
        int best = 1, now = 1;
        for (int i = 1; i < words.length; i++) {
            String before = words[i - 1];
            if (before.charAt(before.length() - 1) == words[i].charAt(0)) now++;
            else now = 1;
            best = Math.max(best, now);
        }
        return best;
    }
}
`,pseudo:`function longestChain(words)
    best = 1
    now = 1
    for i from 1 to length(words) - 1
        before = words[i - 1]
        if before[length(before) - 1] == words[i][0]
            now = now + 1
        else
            now = 1
        best = max(best, now)
    return best`,python:`from prelude import *


def longest_chain(words):
    best = 1
    now = 1
    for i in range(1, len(words)):
        before = words[i - 1]
        if before[len(before) - 1] == words[i][0]:
            now += 1
        else:
            now = 1
        best = max(best, now)
    return best
`,cpp:`int longestChain(vector<string>& words) {
    int best = 1, now = 1;
    for (int i = 1; i < (int) words.size(); i++) {
        string before = words[i - 1];
        if (before[(int) before.size() - 1] == words[i][0]) now++;
        else now = 1;
        best = max(best, now);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestChain(string[] words) {
        int best = 1, now = 1;
        for (int i = 1; i < words.Length; i++) {
            string before = words[i - 1];
            if (before[before.Length - 1] == words[i][0]) now++;
            else now = 1;
            best = Math.Max(best, now);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestChain(char** words, int wordsSize) {
    int best = 1, now = 1;
    for (int i = 1; i < wordsSize; i++) {
        char* before = words[i - 1];
        if (before[(int) strlen(before) - 1] == words[i][0]) now++;
        else now = 1;
        best = max(best, now);
    }
    return best;
}
`}},n2183:{question:"A region has `n` villages and exactly n roads. Everybody can get everywhere, and no two villages are connected by more than one road. So there is exactly one circle in the map, the ring road, and all other villages lie on side roads.\nReturn `[ring, far]`: the number of villages on the ring road, and the largest number of roads that somebody needs to get from their village to the ring road.",limits:`- 3 to 50,000 villages`,note:`The ring is 0, 1 and 2. The village 4 needs two roads to get to the ring.`,hints:[`Which villages are certainly not on the ring?`,`A village with only one road. If you take it away, maybe another village has only one road now.`,`Take away such villages until there are none left. What remains is the ring. Pass on the distance each time: the neighbour is at least one road longer.`],solution:`A village with only one road can’t be on the ring, because on a ring, each village has two ring roads. So take it away together with its road. After that, its neighbour may have only one road left, and then it goes too. This continues like a zipper from the ends of the side roads to the ring. What is left at the end is exactly the ring. At the same time, we can measure the side roads: let depth[v] be the longest way that comes to v from villages that were already taken away. When v is taken away, its neighbour gets depth[v] + 1, if this is larger. At the end, the largest depth on the ring is the answer. How do we find the only neighbour that is left? A neat trick: store for each village the XOR of all its neighbours. When a neighbour is taken away, XOR it out. If there is one neighbour left, the value is exactly this neighbour. The time and the memory are O(n).`,tests:{sig:`int[] ringRoad(int n, int[][] roads)`,tests:[[[6,[[0,1],[1,2],[2,0],[2,3],[3,4],[1,5]]],`[3,2]`],[[3,[[0,1],[1,2],[2,0]]],`[3,0]`],[[4,[[0,1],[1,3],[3,0],[3,2]]],`[3,1]`],[[4,[[2,3],[3,0],[0,2],[0,1]]],`[3,1]`],[[5,[[0,1],[1,2],[2,3],[3,4],[4,0]]],`[5,0]`],[[7,[[1,5],[5,0],[0,2],[2,3],[3,6],[6,1],[6,4]]],`[6,1]`],[[9,[[1,0],[0,3],[3,1],[1,2],[3,5],[1,7],[5,8],[8,6],[8,4]]],`[3,3]`],[[3,[[2,0],[0,1],[1,2]]],`[3,0]`],[[8,[[3,5],[5,6],[6,4],[4,7],[7,2],[2,3],[3,1],[7,0]]],`[6,1]`],[[6,[[5,3],[3,1],[1,0],[0,5],[3,2],[1,4]]],`[4,1]`],[[8,[[1,7],[7,4],[4,3],[3,0],[0,5],[5,6],[6,1],[5,2]]],`[7,1]`]],seed:1183,speed:`[12345,175]`},answers:{java:`import java.util.*;

class Solution {
    static int[] ringRoad(int n, int[][] roads) {
        int[] degree = new int[n], mixed = new int[n], depth = new int[n], queue = new int[n];
        for (int[] r : roads) {
            degree[r[0]]++;
            degree[r[1]]++;
            mixed[r[0]] ^= r[1];
            mixed[r[1]] ^= r[0];
        }
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            if (degree[i] == 1) {
                queue[tail] = i;
                tail++;
            }
        }
        while (head < tail) {
            int now = queue[head], to = mixed[now];
            head++;
            degree[now] = 0;
            depth[to] = Math.max(depth[to], depth[now] + 1);
            mixed[to] ^= now;
            degree[to]--;
            if (degree[to] == 1) {
                queue[tail] = to;
                tail++;
            }
        }
        int far = 0;
        for (int i = 0; i < n; i++) {
            if (degree[i] > 0) far = Math.max(far, depth[i]);
        }
        return new int[]{n - tail, far};
    }
}
`,pseudo:`function ringRoad(n, roads)
    degree = new array of n times 0
    mixed = new array of n times 0
    depth = new array of n times 0
    queue = new array of n times 0
    for each r in roads
        degree[r[0]] = degree[r[0]] + 1
        degree[r[1]] = degree[r[1]] + 1
        mixed[r[0]] = mixed[r[0]] XOR r[1]
        mixed[r[1]] = mixed[r[1]] XOR r[0]
    head = 0
    tail = 0
    for i from 0 to n - 1
        if degree[i] == 1
            queue[tail] = i
            tail = tail + 1
    while head < tail
        now = queue[head]
        to = mixed[now]
        head = head + 1
        degree[now] = 0
        depth[to] = max(depth[to], depth[now] + 1)
        mixed[to] = mixed[to] XOR now
        degree[to] = degree[to] - 1
        if degree[to] == 1
            queue[tail] = to
            tail = tail + 1
    far = 0
    for i from 0 to n - 1
        if degree[i] > 0
            far = max(far, depth[i])
    return [n - tail, far]`,python:`from prelude import *


def ring_road(n, roads):
    degree = [0] * n
    mixed = [0] * n
    depth = [0] * n
    queue = [0] * n
    for r in roads:
        degree[r[0]] += 1
        degree[r[1]] += 1
        mixed[r[0]] = mixed[r[0]] ^ r[1]
        mixed[r[1]] = mixed[r[1]] ^ r[0]
    head = 0
    tail = 0
    for i in range(n):
        if degree[i] == 1:
            queue[tail] = i
            tail += 1
    while head < tail:
        now = queue[head]
        to = mixed[now]
        head += 1
        degree[now] = 0
        depth[to] = max(depth[to], depth[now] + 1)
        mixed[to] = mixed[to] ^ now
        degree[to] -= 1
        if degree[to] == 1:
            queue[tail] = to
            tail += 1
    far = 0
    for i in range(n):
        if degree[i] > 0:
            far = max(far, depth[i])
    return [n - tail, far]
`,cpp:`vector<int> ringRoad(int n, vector<vector<int>>& roads) {
    vector<int> degree(n), mixed(n), depth(n), queue(n);
    for (auto& r : roads) {
        degree[r[0]]++;
        degree[r[1]]++;
        mixed[r[0]] ^= r[1];
        mixed[r[1]] ^= r[0];
    }
    int head = 0, tail = 0;
    for (int i = 0; i < n; i++) {
        if (degree[i] == 1) {
            queue[tail] = i;
            tail++;
        }
    }
    while (head < tail) {
        int now = queue[head], to = mixed[now];
        head++;
        degree[now] = 0;
        depth[to] = max(depth[to], depth[now] + 1);
        mixed[to] ^= now;
        degree[to]--;
        if (degree[to] == 1) {
            queue[tail] = to;
            tail++;
        }
    }
    int far = 0;
    for (int i = 0; i < n; i++) {
        if (degree[i] > 0) far = max(far, depth[i]);
    }
    return {n - tail, far};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] RingRoad(int n, int[][] roads) {
        int[] degree = new int[n], mixed = new int[n], depth = new int[n], queue = new int[n];
        foreach (int[] r in roads) {
            degree[r[0]]++;
            degree[r[1]]++;
            mixed[r[0]] ^= r[1];
            mixed[r[1]] ^= r[0];
        }
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            if (degree[i] == 1) {
                queue[tail] = i;
                tail++;
            }
        }
        while (head < tail) {
            int now = queue[head], to = mixed[now];
            head++;
            degree[now] = 0;
            depth[to] = Math.Max(depth[to], depth[now] + 1);
            mixed[to] ^= now;
            degree[to]--;
            if (degree[to] == 1) {
                queue[tail] = to;
                tail++;
            }
        }
        int far = 0;
        for (int i = 0; i < n; i++) {
            if (degree[i] > 0) far = Math.Max(far, depth[i]);
        }
        return new int[] {n - tail, far};
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int* ringRoad(int n, int** roads, int roadsSize, int* roadsColSize, int* returnSize) {
    int* degree = calloc(n, sizeof(int));
    int* mixed = calloc(n, sizeof(int));
    int* depth = calloc(n, sizeof(int));
    int* queue = calloc(n, sizeof(int));
    for (int j = 0; j < roadsSize; j++) {
        int* r = roads[j];
        degree[r[0]]++;
        degree[r[1]]++;
        mixed[r[0]] ^= r[1];
        mixed[r[1]] ^= r[0];
    }
    int head = 0, tail = 0;
    for (int i = 0; i < n; i++) {
        if (degree[i] == 1) {
            queue[tail] = i;
            tail++;
        }
    }
    while (head < tail) {
        int now = queue[head], to = mixed[now];
        head++;
        degree[now] = 0;
        depth[to] = max(depth[to], depth[now] + 1);
        mixed[to] ^= now;
        degree[to]--;
        if (degree[to] == 1) {
            queue[tail] = to;
            tail++;
        }
    }
    int far = 0;
    for (int i = 0; i < n; i++) {
        if (degree[i] > 0) far = max(far, depth[i]);
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = n - tail;
    pair[1] = far;
    *returnSize = 2;
    return pair;
}
`}},n2184:{question:"You come home after a long holiday, and all plants need care. The plant i needs `plants[i][0]` minutes of work, and the work must be finished at the minute `plants[i][1]` at the latest, or the plant dies. You start at the minute 0 and work on only one plant at a time.\nReturn the largest number of plants that you can save.",limits:`- 1 to 50,000 plants
- 1 <= minutes <= 10,000, 1 <= latest <= 100,000,000`,note:`For example, take care of the plants with 1, 2, 4 and 3 minutes. They are ready at 1, 3, 7 and 10. All five are impossible.`,hints:[`If you know which plants you want to save, in which order do you work?`,`The one with the earliest limit first. So go through the plants in this order. What do you do if a new plant doesn’t fit any more?`,`Give up one of the plants so far, or the new one: the one that needs the most minutes. A heap finds it.`],solution:`If a group of plants can be saved at all, it also works in the order of their limits, with the earliest one first. So sort the plants by the limit and go through them. First, always take the new plant: add its minutes to the total. If the total is now larger than its limit, one plant too many was taken. Then give one up. It is best to give up the one with the most minutes, because this leaves the most time for the later plants, and the number of saved plants is the same. This can also be the new plant itself. Is it certain that all others are in time after that? Yes: the total is not larger than before the new plant came, or the plants after the removed one only get earlier. A heap with the largest number on top gives this plant in O(log n). So the time is O(n log n), and the memory is O(n). Taking a decision back later like this is sometimes called greedy with regret.`,tests:{sig:`int plantsSaved(int[][] plants)`,tests:[[[[[5,6],[2,7],[4,9],[3,10],[1,4]]],`4`],[[[[3,2]]],`0`],[[[[7,20],[5,14],[6,5],[2,14],[1,19],[5,17],[5,14],[6,18]]],`5`],[[[[5,5],[7,18],[8,11],[2,8],[5,9],[8,15],[7,6]]],`3`],[[[[4,7],[2,7],[3,20]]],`3`],[[[[5,11]]],`1`],[[[[4,11],[6,22],[8,13],[1,17],[7,13]]],`4`],[[[[1,17],[4,6],[1,19],[5,22],[7,12]]],`5`],[[[[8,7],[6,5],[2,18],[2,1],[2,13],[2,16]]],`3`],[[[[6,21]]],`1`],[[[[6,16],[3,13]]],`2`]],seed:1184,speed:`29831`},answers:{java:`import java.util.*;

class Solution {
    static int plantsSaved(int[][] plants) {
        Arrays.sort(plants, (a, b) -> Integer.compare(a[1], b[1]));
        PriorityQueue<Integer> taken = new PriorityQueue<>();
        int total = 0, saved = 0;
        for (int[] p : plants) {
            taken.offer(-p[0]);
            total += p[0];
            saved++;
            if (total > p[1]) {
                int longest = -taken.poll();
                total -= longest;
                saved--;
            }
        }
        return saved;
    }
}
`,pseudo:`function plantsSaved(plants)
    sort plants by item[1]
    taken = new min-heap
    total = 0
    saved = 0
    for each p in plants
        taken.add(-p[0])
        total = total + p[0]
        saved = saved + 1
        if total > p[1]
            longest = -taken.pop()
            total = total - longest
            saved = saved - 1
    return saved`,python:`from prelude import *


def plants_saved(plants):
    plants.sort(key=lambda item: item[1])
    taken = []
    total = 0
    saved = 0
    for p in plants:
        heappush(taken, -p[0])
        total += p[0]
        saved += 1
        if total > p[1]:
            longest = -heappop(taken)
            total -= longest
            saved -= 1
    return saved
`,cpp:`int plantsSaved(vector<vector<int>>& plants) {
    sort(plants.begin(), plants.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    priority_queue<int, vector<int>, greater<int>> taken;
    int total = 0, saved = 0;
    for (auto& p : plants) {
        taken.push(-p[0]);
        total += p[0];
        saved++;
        if (total > p[1]) {
            int longest = -taken.top();
            taken.pop();
            total -= longest;
            saved--;
        }
    }
    return saved;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PlantsSaved(int[][] plants) {
        Array.Sort(plants, (a, b) => a[1].CompareTo(b[1]));
        Heap taken = new Heap();
        int total = 0, saved = 0;
        foreach (int[] p in plants) {
            taken.Add(-p[0]);
            total += p[0];
            saved++;
            if (total > p[1]) {
                int longest = (int) -taken.Pop()[0];
                total -= longest;
                saved--;
            }
        }
        return saved;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int plantsSaved(int** plants, int plantsSize, int* plantsColSize) {
    qsort(plants, plantsSize, sizeof(int*), by_second);
    Heap taken = {0};
    int total = 0, saved = 0;
    for (int i = 0; i < plantsSize; i++) {
        int* p = plants[i];
        heap_add(&taken, -p[0], 0, 0);
        total += p[0];
        saved++;
        if (total > p[1]) {
            int longest = -heap_pop(&taken).key;
            total -= longest;
            saved--;
        }
    }
    return saved;
}
`}},n2185:{question:"Three children walk along the same straight path that is `length` centimetres long. All begin at the place 0. The steps of the children are `a`, `b` and `c` centimetres long, so the first child steps on the places 0, a, 2a and so on, as long as they are not behind the end of the path.\nIf several children step on the same place, there is only one footprint. Return the number of footprints.",limits:`- 0 <= length <= 1,000,000,000,000
- 1 <= a, b, c <= 1,000,000`,note:`The places are 0, 4, 6, 8, 9, 12, 16, 18, 20 and 24.`,hints:[`How many footprints does one child make? The path can be too long to go through it.`,`length / a, plus one for the place 0. If you add up all three children, which places are counted too often?`,`Places on which two children step are the multiples of the least common multiple. Take them away, and then add the places of all three again.`],solution:`One child makes length / a footprints, rounded down, and one more at the place 0, which all three share. If we add up the three numbers, the places on which two children step are counted twice. Two children both step on the multiples of the least common multiple of their steps. So take away length / lcm(a, b), length / lcm(a, c) and length / lcm(b, c). Now look at a place on which all three step: it was counted three times and taken away three times, so it is missing. So add length / lcm(a, b, c). This is called the principle of inclusion and exclusion. The least common multiple is a / gcd × b, and the Euclidean algorithm finds the greatest common divisor quickly. By dividing first, the numbers stay smaller. The largest possible value is 10^18, which just fits into 64 bits. The time is O(log a), and the memory is O(1).`,tests:{sig:`long footprints(long length, int a, int b, int c)`,tests:[[[24,4,6,9],`10`],[[10,20,30,20],`1`],[[57,7,4,7],`21`],[[8,1,10,5],`9`],[[77,10,9,1],`78`],[[34,2,11,3],`25`],[[32,11,8,12],`8`],[[80,2,2,5],`49`],[[54,10,2,7],`32`],[[32,9,9,4],`12`],[[24,2,11,8],`14`]],seed:1185,speed:`1798201799`},answers:{java:`import java.util.*;

class Solution {
    static long footprints(long length, int a, int b, int c) {
        long ab = both(a, b), ac = both(a, c), bc = both(b, c), all = both(ab, c);
        long single = length / a + length / b + length / c;
        long twice = length / ab + length / ac + length / bc;
        return 1 + single - twice + length / all;
    }

    static long both(long x, long y) {
        long p = x, q = y;
        while (q != 0) {
            long t = p % q;
            p = q;
            q = t;
        }
        return x / p * y;
    }
}
`,pseudo:`function footprints(length, a, b, c)
    ab = both(a, b)
    ac = both(a, c)
    bc = both(b, c)
    all = both(ab, c)
    single = floor(length / a) + floor(length / b) + floor(length / c)
    twice = floor(length / ab) + floor(length / ac) + floor(length / bc)
    return 1 + single - twice + floor(length / all)

function both(x, y)
    p = x
    q = y
    while q != 0
        t = p % q
        p = q
        q = t
    return floor(x / p) * y`,python:`from prelude import *


def footprints(length, a, b, c):
    ab = both(a, b)
    ac = both(a, c)
    bc = both(b, c)
    all_ = both(ab, c)
    single = (length // a) + (length // b) + (length // c)
    twice = (length // ab) + (length // ac) + (length // bc)
    return 1 + single - twice + (length // all_)


def both(x, y):
    p = x
    q = y
    while q != 0:
        t = p % q
        p = q
        q = t
    return (x // p) * y
`,cpp:`long long both(long long x, long long y) {
    long long p = x, q = y;
    while (q != 0) {
        long long t = p % q;
        p = q;
        q = t;
    }
    return x / p * y;
}

long long footprints(long long length, int a, int b, int c) {
    long long ab = both(a, b), ac = both(a, c), bc = both(b, c), all = both(ab, c);
    long long single = length / a + length / b + length / c;
    long long twice = length / ab + length / ac + length / bc;
    return 1 + single - twice + length / all;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Footprints(long length, int a, int b, int c) {
        long ab = Both(a, b), ac = Both(a, c), bc = Both(b, c), all = Both(ab, c);
        long single = length / a + length / b + length / c;
        long twice = length / ab + length / ac + length / bc;
        return 1 + single - twice + length / all;
    }

    static long Both(long x, long y) {
        long p = x, q = y;
        while (q != 0) {
            long t = p % q;
            p = q;
            q = t;
        }
        return x / p * y;
    }
}
`,c:`static long long both(long long x, long long y) {
    long long p = x, q = y;
    while (q != 0) {
        long long t = p % q;
        p = q;
        q = t;
    }
    return x / p * y;
}

long long footprints(long long length, int a, int b, int c) {
    long long ab = both(a, b), ac = both(a, c), bc = both(b, c), all = both(ab, c);
    long long single = length / a + length / b + length / c;
    long long twice = length / ab + length / ac + length / bc;
    return 1 + single - twice + length / all;
}
`}},n2186:{question:"A long chocolate bar has pieces in a row. `taste[i]` says how much the children like piece i, and a piece with a nut that nobody likes has a negative number.\nYou break the bar at two places, so that there are three parts with at least one piece each. All three parts must have the same sum of taste. Return in how many ways you can do this.",limits:`- 1 to 100,000 pieces
- -10,000 <= taste[i] <= 10,000`,note:`Each part must have the sum 3. The first break can be after the 1 or after the 0. The second break can be after the 3, or after the 1 that follows the -1.`,hints:[`Do you know the sum of each part before you begin?`,`Yes, it is a third of the whole sum. If the whole sum can’t be divided by 3, the answer is 0.`,`Walk along the bar with a running sum. When it is two thirds, the second break can be here. How many first breaks were possible before?`],solution:`All three parts have the same sum, so each one must have exactly a third of the whole sum t. If t can’t be divided by 3, there is no way. Now walk along the bar and keep the running sum. A first break is possible wherever the running sum is t / 3. A second break is possible wherever the running sum is 2 × t / 3. The third part is then right by itself. So keep a counter for the first breaks so far. At each possible second break, add this counter to the answer, because it can be combined with each earlier first break. The order in the code matters when t is 0: then both conditions are true at the same places. First add the counter, and only then increase it, because the middle part must not be empty. The last piece can’t be before a break, so stop one piece before the end. The time is O(n), and the memory is O(1). The answer can be about 5 billion, so it needs 64 bits.`,tests:{sig:`long waysToBreak(int[] taste)`,tests:[[[[2,1,0,3,-1,1,3]],`4`],[[[1,2]],`0`],[[[1,-1]],`0`],[[[-1,0,0,1]],`0`],[[[0,1,1,1,1,1]],`0`],[[[2,1,-1,2,-1,0,0]],`0`],[[[0,0,0,0,0,1,-1,-1,1]],`15`],[[[-1,-1,2,1,-1,0,1,1,-1,1,1]],`5`],[[[0,1,-1,0,-1,1,-1,1,0,-1,-1,-1,-1]],`0`],[[[1,0,1,1,0,-1,0,-1,1,1,-1,-1,0,-1,1]],`0`],[[[-1,-1,1,1,1,0,-1,1,-1,-1,-1,0,0,2,-1,1,0]],`10`]],seed:1186,speed:`150064`},answers:{java:`import java.util.*;

class Solution {
    static long waysToBreak(int[] taste) {
        int total = 0, sum = 0, firsts = 0;
        for (int t : taste) total += t;
        if (total % 3 != 0) return 0;
        long ways = 0;
        for (int i = 0; i + 1 < taste.length; i++) {
            sum += taste[i];
            if (sum == total / 3 * 2) ways += firsts;
            if (sum == total / 3) firsts++;
        }
        return ways;
    }
}
`,pseudo:`function waysToBreak(taste)
    total = 0
    sum = 0
    firsts = 0
    for each t in taste
        total = total + t
    if total % 3 != 0
        return 0
    ways = 0
    for i from 0 to length(taste) - 2
        sum = sum + taste[i]
        if sum == floor(total / 3) * 2
            ways = ways + firsts
        if sum == floor(total / 3)
            firsts = firsts + 1
    return ways`,python:`from prelude import *


def ways_to_break(taste):
    total = 0
    sum_ = 0
    firsts = 0
    for t in taste:
        total += t
    if total % 3 != 0:
        return 0
    ways = 0
    for i in range(len(taste) - 1):
        sum_ += taste[i]
        if sum_ == (total // 3) * 2:
            ways += firsts
        if sum_ == (total // 3):
            firsts += 1
    return ways
`,cpp:`long long waysToBreak(vector<int>& taste) {
    int total = 0, sum = 0, firsts = 0;
    for (int t : taste) total += t;
    if (total % 3 != 0) return 0;
    long long ways = 0;
    for (int i = 0; i + 1 < (int) taste.size(); i++) {
        sum += taste[i];
        if (sum == total / 3 * 2) ways += firsts;
        if (sum == total / 3) firsts++;
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WaysToBreak(int[] taste) {
        int total = 0, sum = 0, firsts = 0;
        foreach (int t in taste) total += t;
        if (total % 3 != 0) return 0;
        long ways = 0;
        for (int i = 0; i + 1 < taste.Length; i++) {
            sum += taste[i];
            if (sum == total / 3 * 2) ways += firsts;
            if (sum == total / 3) firsts++;
        }
        return ways;
    }
}
`,c:`long long waysToBreak(int* taste, int tasteSize) {
    int total = 0, sum = 0, firsts = 0;
    for (int j = 0; j < tasteSize; j++) {
        int t = taste[j];
        total += t;
    }
    if (total % 3 != 0) return 0;
    long long ways = 0;
    for (int i = 0; i + 1 < tasteSize; i++) {
        sum += taste[i];
        if (sum == total / 3 * 2) ways += firsts;
        if (sum == total / 3) firsts++;
    }
    return ways;
}
`}},n2187:{question:"A student marks all important words in a `text` with a yellow pen. Each word in `words` is marked wherever it appears in the text, also inside other words, and marks can overlap.\nReturn how many letters of the text are yellow at the end.",limits:`- 1 to 50,000 small letters in the text
- 1 to 2,000 words with 1 to 10 small letters`,note:`The word heat covers the letters 1 to 4, and ate covers 3 to 5. The word tea covers 4 to 6. So only the first and the last letter stay white.`,hints:[`Looking for each word at each place takes up to 50,000 × 2,000 comparisons. How can you check all words at one place together?`,`Put all words into a trie. From each place in the text, walk down as long as there is a link, at most 10 steps.`,`For each place, you only need the longest word that begins there. Then remember how far the yellow colour reaches.`],solution:"Checking 2,000 words at each of 50,000 places is slow. With a trie, all words are checked at the same time: begin at a place in the text, and follow the links letter by letter. When a node is the end of a word, this word appears here. We only need the longest one, because it covers all shorter ones that begin at the same place. A word has at most 10 letters, so this takes at most 10 steps for each place. Now for the colour: walk through the text and keep the number `reach`, which is the first place that is not yellow any more. At the place i, first make reach larger if a longer word begins here. Then the letter i is yellow exactly if i < reach. So we don’t need a list of the marks, and overlaps are never counted twice. For a text of n letters, the time is O(10 × n + letters of all words), and the memory is O(26 × nodes).",tests:{sig:`int yellowLetters(String text, String[] words)`,tests:[[[`theateam`,[`tea`,`heat`,`ate`,`x`]],`6`],[[`aaa`,[`b`]],`0`],[[`cc`,[`abca`,`cacc`,`abcb`]],`0`],[[`abca`,[`acc`,`aa`,`ccbb`,`cc`]],`0`],[[`cbbbac`,[`ba`,`ca`,`bcbc`]],`2`],[[`acbcbab`,[`accc`]],`0`],[[`cccabccbb`,[`bc`,`bc`,`aa`]],`2`],[[`cbbabbcabaa`,[`ac`,`ca`,`ba`,`acac`]],`6`],[[`bbbbcacbbbcac`,[`bacc`,`acb`]],`3`],[[`bacacaaaccbaabc`,[`ac`,`bcba`,`cc`,`caa`]],`9`],[[`aaacbbcacccacbbac`,[`ba`,`aca`,`ab`,`caa`]],`2`]],seed:1187,speed:`9128`},answers:{java:`import java.util.*;

class Solution {
    static int yellowLetters(String text, String[] words) {
        int all = 1, nodes = 1, reach = 0, yellow = 0;
        for (String w : words) all += w.length();
        int[][] next = new int[all][26];
        boolean[] ends = new boolean[all];
        for (String w : words) {
            int node = 0;
            for (int i = 0; i < w.length(); i++) {
                int c = w.charAt(i) - 'a';
                if (next[node][c] == 0) {
                    next[node][c] = nodes;
                    nodes++;
                }
                node = next[node][c];
            }
            ends[node] = true;
        }
        for (int i = 0; i < text.length(); i++) {
            int node = 0;
            for (int j = i; j < text.length(); j++) {
                node = next[node][text.charAt(j) - 'a'];
                if (node == 0) break;
                if (ends[node]) reach = Math.max(reach, j + 1);
            }
            if (i < reach) yellow++;
        }
        return yellow;
    }
}
`,pseudo:`function yellowLetters(text, words)
    all = 1
    nodes = 1
    reach = 0
    yellow = 0
    for each w in words
        all = all + length(w)
    next = new table of all by 26, all 0
    ends = new array of all times false
    for each w in words
        node = 0
        for i from 0 to length(w) - 1
            c = w[i] - 'a'
            if next[node][c] == 0
                next[node][c] = nodes
                nodes = nodes + 1
            node = next[node][c]
        ends[node] = true
    for i from 0 to length(text) - 1
        node = 0
        for j from i to length(text) - 1
            node = next[node][text[j] - 'a']
            if node == 0
                break
            if ends[node]
                reach = max(reach, j + 1)
        if i < reach
            yellow = yellow + 1
    return yellow`,python:`from prelude import *


def yellow_letters(text, words):
    all_ = 1
    nodes = 1
    reach = 0
    yellow = 0
    for w in words:
        all_ += len(w)
    next_ = [[0] * 26 for _ in range(all_)]
    ends = [False] * all_
    for w in words:
        node = 0
        for i in range(len(w)):
            c = ord(w[i]) - ord("a")
            if next_[node][c] == 0:
                next_[node][c] = nodes
                nodes += 1
            node = next_[node][c]
        ends[node] = True
    for i in range(len(text)):
        node = 0
        for j in range(i, len(text)):
            node = next_[node][ord(text[j]) - ord("a")]
            if node == 0:
                break
            if ends[node]:
                reach = max(reach, j + 1)
        if i < reach:
            yellow += 1
    return yellow
`,cpp:`int yellowLetters(string text, vector<string>& words) {
    int all = 1, nodes = 1, reach = 0, yellow = 0;
    for (const string& w : words) all += (int) w.size();
    vector<vector<int>> next(all, vector<int>(26));
    vector<bool> ends(all);
    for (const string& w : words) {
        int node = 0;
        for (int i = 0; i < (int) w.size(); i++) {
            int c = w[i] - 'a';
            if (next[node][c] == 0) {
                next[node][c] = nodes;
                nodes++;
            }
            node = next[node][c];
        }
        ends[node] = true;
    }
    for (int i = 0; i < (int) text.size(); i++) {
        int node = 0;
        for (int j = i; j < (int) text.size(); j++) {
            node = next[node][text[j] - 'a'];
            if (node == 0) break;
            if (ends[node]) reach = max(reach, j + 1);
        }
        if (i < reach) yellow++;
    }
    return yellow;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int YellowLetters(string text, string[] words) {
        int all = 1, nodes = 1, reach = 0, yellow = 0;
        foreach (string w in words) all += w.Length;
        int[][] next = Enumerable.Range(0, all).Select(_ => new int[26]).ToArray();
        bool[] ends = new bool[all];
        foreach (string w in words) {
            int node = 0;
            for (int i = 0; i < w.Length; i++) {
                int c = w[i] - 'a';
                if (next[node][c] == 0) {
                    next[node][c] = nodes;
                    nodes++;
                }
                node = next[node][c];
            }
            ends[node] = true;
        }
        for (int i = 0; i < text.Length; i++) {
            int node = 0;
            for (int j = i; j < text.Length; j++) {
                node = next[node][text[j] - 'a'];
                if (node == 0) break;
                if (ends[node]) reach = Math.Max(reach, j + 1);
            }
            if (i < reach) yellow++;
        }
        return yellow;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int yellowLetters(char* text, char** words, int wordsSize) {
    int all = 1, nodes = 1, reach = 0, yellow = 0;
    for (int k = 0; k < wordsSize; k++) {
        char* w = words[k];
        all += (int) strlen(w);
    }
    int** next = grid_int(all, 26);
    bool* ends = calloc(all, sizeof(bool));
    for (int k = 0; k < wordsSize; k++) {
        char* w = words[k];
        int node = 0;
        for (int i = 0; i < (int) strlen(w); i++) {
            int c = w[i] - 'a';
            if (next[node][c] == 0) {
                next[node][c] = nodes;
                nodes++;
            }
            node = next[node][c];
        }
        ends[node] = true;
    }
    for (int i = 0; i < (int) strlen(text); i++) {
        int node = 0;
        for (int j = i; j < (int) strlen(text); j++) {
            node = next[node][text[j] - 'a'];
            if (node == 0) break;
            if (ends[node]) reach = max(reach, j + 1);
        }
        if (i < reach) yellow++;
    }
    return yellow;
}
`}},n2188:{question:"A carpenter has a board that is n metres long. `price[i]` is the money for a board with a length of i + 1 metres, and the list has n prices. The carpenter can sell the board in one piece or cut it into pieces with whole metres.\nEach cut makes the saw a little blunter and costs `cut` euros. Return the most money that the carpenter can keep in the end. All pieces are sold.",limits:`- 1 <= n <= 2,000
- 0 <= price[i] <= 100,000, 0 <= cut <= 1,000`,note:`Cut the 5 metres into 2 and 3 metres: 7 + 8 - 1 = 14. With three pieces 2, 2 and 1, it is 16 minus 2, which is 14 too.`,hints:[`Look at the first piece that the carpenter cuts off. What is left?`,`A shorter board, and for this one, you have the same question again.`,`best[i] = the larger one of price for i in one piece, and for each first piece l: price of l - cut + best[i - l].`],solution:`Let best[i] be the most money for a board of i metres. Either it is sold in one piece, without a cut, or there is a first piece with a length l that is cut off. Then we get the price of l, pay for one cut, and have a board with i - l metres, for which we already know the best result. So best[i] is the largest value over all these choices. It is important that selling in one piece costs no cut. If you forget this, each result is too small. Choosing the length with the best price per metre is not always right, because the rest may be bad, and because cuts cost money. For each length, we try all first pieces, so the time is O(n²), which is 2 million steps, and the memory is O(n).`,tests:{sig:`int mostMoney(int[] price, int cut)`,tests:[[[[2,7,8,11,12],1],`14`],[[[5,6],9],`6`],[[[2,8,4,2,2,13,19,14,25],2],`26`],[[[2,8],0],`8`],[[[4,7,1,16,3,9,9,23],0],`32`],[[[2],0],`2`],[[[2,8,5,2,5,4,22],3],`22`],[[[0,7,4,1,19,21,21,16,10],3],`27`],[[[4,3,8,14,10,19,22,7,29],0],`36`],[[[0,3],1],`3`],[[[2,0,7,5,4,15,7,10,9],2],`20`]],seed:1188,speed:`99762`},answers:{java:`import java.util.*;

class Solution {
    static int mostMoney(int[] price, int cut) {
        int n = price.length;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = price[i - 1];
            for (int l = 1; l < i; l++) {
                best[i] = Math.max(best[i], price[l - 1] - cut + best[i - l]);
            }
        }
        return best[n];
    }
}
`,pseudo:`function mostMoney(price, cut)
    n = length(price)
    best = new array of n + 1 times 0
    for i from 1 to n
        best[i] = price[i - 1]
        for l from 1 to i - 1
            best[i] = max(best[i], price[l - 1] - cut + best[i - l])
    return best[n]`,python:`from prelude import *


def most_money(price, cut):
    n = len(price)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        best[i] = price[i - 1]
        for l in range(1, i):
            best[i] = max(best[i], price[l - 1] - cut + best[i - l])
    return best[n]
`,cpp:`int mostMoney(vector<int>& price, int cut) {
    int n = (int) price.size();
    vector<int> best(n + 1);
    for (int i = 1; i <= n; i++) {
        best[i] = price[i - 1];
        for (int l = 1; l < i; l++) {
            best[i] = max(best[i], price[l - 1] - cut + best[i - l]);
        }
    }
    return best[n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostMoney(int[] price, int cut) {
        int n = price.Length;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = price[i - 1];
            for (int l = 1; l < i; l++) {
                best[i] = Math.Max(best[i], price[l - 1] - cut + best[i - l]);
            }
        }
        return best[n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostMoney(int* price, int priceSize, int cut) {
    int n = priceSize;
    int* best = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        best[i] = price[i - 1];
        for (int l = 1; l < i; l++) {
            best[i] = max(best[i], price[l - 1] - cut + best[i - l]);
        }
    }
    return best[n];
}
`}},n2189:JSON.parse('{"question":"A theatre has one long row with `n` seats, numbered from 0 to n - 1, and all are free. Each entry `log[i]` is the number of a seat. If this seat is free, somebody books it. If it is booked, the booking is cancelled, and the seat is free again.\\nReturn after each entry how many free seats there are directly next to each other at most.","limits":"- 1 to 50,000 seats, 1 to 50,000 entries","note":"After booking 3, the seats 4 to 7 are the longest part. After booking 6 too, it is 0 to 2. Then 3 is free again, and 0 to 5 are free.","hints":["A search through the whole row after each entry takes O(n). Only one seat changes. Which results can you keep?","Cut the row into two halves. If you know the longest free part of each half, what is still missing?","A free part can go over the middle. So each half must also know how many free seats it has at its left end and at its right end. Build a tree of halves."],"solution":"Only one seat changes each time, so most of our knowledge stays right. We use a segment tree: the whole row is cut into two halves, each half again into two, and so on, down to single seats. For each part, we store three numbers: the longest free part inside, the number of free seats at its left end, and the number at its right end. How do we join two halves? The longest free part lies in the left half, or in the right half, or it goes over the middle. Over the middle, it is the free right end of the left half plus the free left end of the right half. The free left end of the whole part is the one of the left half. But if the left half is completely free, the left end of the right half is added. The right end works in the same way. When a seat changes, only the parts that contain it must be joined again, and these are about log n parts. So each entry takes O(log n), and the longest free part of the whole row is at the top of the tree. If the number of seats is not a power of two, we fill up with seats that are always booked. Building takes O(n), and the memory is O(n).","tests":{"sig":"int[] longestFree(int n, int[] log)","tests":[[[8,[3,6,3,0]],"[4,3,6,5]"],[[1,[0,0]],"[0,1]"],[[3,[0,2,0,1,0,1,1,0]],"[2,1,2,1,0,1,0,1]"],[[7,[1,5,4,4,0,2]],"[5,3,2,3,3,2]"],[[8,[0,5,4,7,2,6,7]],"[7,4,3,3,1,1,1]"],[[6,[2]],"[3]"],[[2,[0,0,1]],"[1,2,1]"],[[8,[7]],"[7]"],[[1,[0,0,0,0,0,0]],"[0,1,0,1,0,1]"],[[2,[0,1,0,0,1,0,0,0]],"[1,0,1,0,1,2,1,2]"],[[1,[0,0,0,0,0,0,0,0,0]],"[0,1,0,1,0,1,0,1,0]"]],"seed":1189,"speed":"#154757:f4ba59de"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] longestFree(int n, int[] log) {\\n        int size = 1;\\n        while (size < n) size *= 2;\\n        int[] best = new int[2 * size], left = new int[2 * size], right = new int[2 * size];\\n        int[] result = new int[log.length];\\n        for (int i = 0; i < n; i++) {\\n            best[size + i] = 1;\\n            left[size + i] = 1;\\n            right[size + i] = 1;\\n        }\\n        int first = size / 2;\\n        while (first > 0) {\\n            for (int p = first; p < 2 * first; p++) join(best, left, right, p, size / (2 * first));\\n            first /= 2;\\n        }\\n        for (int i = 0; i < log.length; i++) {\\n            int p = size + log[i], seats = 1;\\n            best[p] = 1 - best[p];\\n            left[p] = best[p];\\n            right[p] = best[p];\\n            p /= 2;\\n            while (p > 0) {\\n                join(best, left, right, p, seats);\\n                seats *= 2;\\n                p /= 2;\\n            }\\n            result[i] = best[1];\\n        }\\n        return result;\\n    }\\n\\n    static void join(int[] best, int[] left, int[] right, int p, int half) {\\n        int a = 2 * p, b = 2 * p + 1;\\n        best[p] = Math.max(Math.max(best[a], best[b]), right[a] + left[b]);\\n        left[p] = left[a];\\n        if (left[a] == half) left[p] += left[b];\\n        right[p] = right[b];\\n        if (right[b] == half) right[p] += right[a];\\n    }\\n}\\n","pseudo":"function longestFree(n, log)\\n    size = 1\\n    while size < n\\n        size = size * 2\\n    best = new array of 2 * size times 0\\n    left = new array of 2 * size times 0\\n    right = new array of 2 * size times 0\\n    result = new array of length(log) times 0\\n    for i from 0 to n - 1\\n        best[size + i] = 1\\n        left[size + i] = 1\\n        right[size + i] = 1\\n    first = floor(size / 2)\\n    while first > 0\\n        for p from first to 2 * first - 1\\n            join(best, left, right, p, floor(size / (2 * first)))\\n        first = floor(first / 2)\\n    for i from 0 to length(log) - 1\\n        p = size + log[i]\\n        seats = 1\\n        best[p] = 1 - best[p]\\n        left[p] = best[p]\\n        right[p] = best[p]\\n        p = floor(p / 2)\\n        while p > 0\\n            join(best, left, right, p, seats)\\n            seats = seats * 2\\n            p = floor(p / 2)\\n        result[i] = best[1]\\n    return result\\n\\nfunction join(best, left, right, p, half)\\n    a = 2 * p\\n    b = 2 * p + 1\\n    best[p] = max(max(best[a], best[b]), right[a] + left[b])\\n    left[p] = left[a]\\n    if left[a] == half\\n        left[p] = left[p] + left[b]\\n    right[p] = right[b]\\n    if right[b] == half\\n        right[p] = right[p] + right[a]","python":"from prelude import *\\n\\n\\ndef longest_free(n, log):\\n    size = 1\\n    while size < n:\\n        size *= 2\\n    best = [0] * (2 * size)\\n    left = [0] * (2 * size)\\n    right = [0] * (2 * size)\\n    result = [0] * len(log)\\n    for i in range(n):\\n        best[size + i] = 1\\n        left[size + i] = 1\\n        right[size + i] = 1\\n    first = size // 2\\n    while first > 0:\\n        for p in range(first, 2 * first):\\n            join(best, left, right, p, (size // (2 * first)))\\n        first = first // 2\\n    for i in range(len(log)):\\n        p = size + log[i]\\n        seats = 1\\n        best[p] = 1 - best[p]\\n        left[p] = best[p]\\n        right[p] = best[p]\\n        p = p // 2\\n        while p > 0:\\n            join(best, left, right, p, seats)\\n            seats *= 2\\n            p = p // 2\\n        result[i] = best[1]\\n    return result\\n\\n\\ndef join(best, left, right, p, half):\\n    a = 2 * p\\n    b = 2 * p + 1\\n    best[p] = max(max(best[a], best[b]), right[a] + left[b])\\n    left[p] = left[a]\\n    if left[a] == half:\\n        left[p] += left[b]\\n    right[p] = right[b]\\n    if right[b] == half:\\n        right[p] += right[a]\\n","cpp":"void join(vector<int>& best, vector<int>& left, vector<int>& right, int p, int half) {\\n    int a = 2 * p, b = 2 * p + 1;\\n    best[p] = max(max(best[a], best[b]), right[a] + left[b]);\\n    left[p] = left[a];\\n    if (left[a] == half) left[p] += left[b];\\n    right[p] = right[b];\\n    if (right[b] == half) right[p] += right[a];\\n}\\n\\nvector<int> longestFree(int n, vector<int>& log) {\\n    int size = 1;\\n    while (size < n) size *= 2;\\n    vector<int> best(2 * size), left(2 * size), right(2 * size);\\n    vector<int> result((int) log.size());\\n    for (int i = 0; i < n; i++) {\\n        best[size + i] = 1;\\n        left[size + i] = 1;\\n        right[size + i] = 1;\\n    }\\n    int first = size / 2;\\n    while (first > 0) {\\n        for (int p = first; p < 2 * first; p++) join(best, left, right, p, size / (2 * first));\\n        first /= 2;\\n    }\\n    for (int i = 0; i < (int) log.size(); i++) {\\n        int p = size + log[i], seats = 1;\\n        best[p] = 1 - best[p];\\n        left[p] = best[p];\\n        right[p] = best[p];\\n        p /= 2;\\n        while (p > 0) {\\n            join(best, left, right, p, seats);\\n            seats *= 2;\\n            p /= 2;\\n        }\\n        result[i] = best[1];\\n    }\\n    return result;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] LongestFree(int n, int[] log) {\\n        int size = 1;\\n        while (size < n) size *= 2;\\n        int[] best = new int[2 * size], left = new int[2 * size], right = new int[2 * size];\\n        int[] result = new int[log.Length];\\n        for (int i = 0; i < n; i++) {\\n            best[size + i] = 1;\\n            left[size + i] = 1;\\n            right[size + i] = 1;\\n        }\\n        int first = size / 2;\\n        while (first > 0) {\\n            for (int p = first; p < 2 * first; p++) Join(best, left, right, p, size / (2 * first));\\n            first /= 2;\\n        }\\n        for (int i = 0; i < log.Length; i++) {\\n            int p = size + log[i], seats = 1;\\n            best[p] = 1 - best[p];\\n            left[p] = best[p];\\n            right[p] = best[p];\\n            p /= 2;\\n            while (p > 0) {\\n                Join(best, left, right, p, seats);\\n                seats *= 2;\\n                p /= 2;\\n            }\\n            result[i] = best[1];\\n        }\\n        return result;\\n    }\\n\\n    static void Join(int[] best, int[] left, int[] right, int p, int half) {\\n        int a = 2 * p, b = 2 * p + 1;\\n        best[p] = Math.Max(Math.Max(best[a], best[b]), right[a] + left[b]);\\n        left[p] = left[a];\\n        if (left[a] == half) left[p] += left[b];\\n        right[p] = right[b];\\n        if (right[b] == half) right[p] += right[a];\\n    }\\n}\\n","c":"static long long max(long long a, long long b) { return a > b ? a : b; }\\n\\nstatic void join(int* best, int* left, int* right, int p, int half) {\\n    int a = 2 * p, b = 2 * p + 1;\\n    best[p] = max(max(best[a], best[b]), right[a] + left[b]);\\n    left[p] = left[a];\\n    if (left[a] == half) left[p] += left[b];\\n    right[p] = right[b];\\n    if (right[b] == half) right[p] += right[a];\\n}\\n\\nint* longestFree(int n, int* log, int logSize, int* returnSize) {\\n    int size = 1;\\n    while (size < n) size *= 2;\\n    int* best = calloc(2 * size, sizeof(int));\\n    int* left = calloc(2 * size, sizeof(int));\\n    int* right = calloc(2 * size, sizeof(int));\\n    int* result = calloc(logSize, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        best[size + i] = 1;\\n        left[size + i] = 1;\\n        right[size + i] = 1;\\n    }\\n    int first = size / 2;\\n    while (first > 0) {\\n        for (int p = first; p < 2 * first; p++) join(best, left, right, p, size / (2 * first));\\n        first /= 2;\\n    }\\n    for (int i = 0; i < logSize; i++) {\\n        int p = size + log[i], seats = 1;\\n        best[p] = 1 - best[p];\\n        left[p] = best[p];\\n        right[p] = best[p];\\n        p /= 2;\\n        while (p > 0) {\\n            join(best, left, right, p, seats);\\n            seats *= 2;\\n            p /= 2;\\n        }\\n        result[i] = best[1];\\n    }\\n    *returnSize = logSize;\\n    return result;\\n}\\n"}}'),n2190:JSON.parse('{"question":"You want to drive an electric scooter from the town 0 to the town n - 1. The road `[a, b, km]` connects a and b in both directions. In the towns in `chargers`, and also in the town 0, you can load the battery until it is full. You begin with a full battery.\\nThe battery is used up by one unit per kilometre. Return the smallest battery with which you can arrive, or -1 if there is no way.","limits":"- 2 to 10,000 towns, 0 to 30,000 roads, 1 <= km <= 1,000\\n- 0 to 10,000 different towns in `chargers`","note":"Over 2 and 3, you need 5 for the first part and 2 + 6 = 8 from the charger to the end. Over 1, you can load in 4: 6 kilometres there, but then 10 to the end.","hints":["Imagine that you are on a road between u and v. Where does the energy come from, and where do you go next to load?","For each town, calculate the distance to the nearest charger. One Dijkstra that begins at all chargers together does this.","A road between u and v is possible if the battery is at least near[u] + km + near[v]. So look for a way on which the largest of these numbers is as small as possible. This is union-find with sorted roads."],"solution":"Count the towns 0 and n - 1 as chargers too. For the last town this is allowed, because the trip ends there. Now let near[v] be the distance from v to the nearest charger. One Dijkstra that begins with all chargers at the distance 0 calculates it for all towns. Look at a road between u and v. If the battery holds at least near[u] + km + near[v], we can use this road safely: come from the charger nearest to u, drive over the road, and go to the charger nearest to v. In the other direction, take any good trip and look at a road in the middle of it. The last charger before was at least near[u] away, and the next one will be at least near[v] away. So the battery must have at least this size for each road of the trip. This turns the problem into a simpler one: give each road the number near[u] + km + near[v], and find a way from 0 to n - 1 on which the largest number is as small as possible. For this, sort the roads by this number and join the towns with union-find. As soon as 0 and n - 1 are connected, the number of the last road is the answer. Roads that can’t be reached from any charger are left out. For m roads, the time is O(m log m), and the memory is O(n + m).","tests":{"sig":"int battery(int n, int[][] roads, int[] chargers)","tests":[[[6,[[0,1,4],[1,5,8],[0,2,5],[2,3,2],[3,5,6],[1,4,2]],[2,4]],"8"],[[3,[[0,1,5]],[]],"-1"],[[2,[[0,1,2],[1,0,2],[0,1,8],[0,1,1],[1,0,8],[1,0,4],[1,0,6],[0,1,3]],[]],"1"],[[2,[[1,0,2],[1,0,3],[1,0,7],[1,0,4],[1,0,8],[0,1,2]],[]],"2"],[[4,[[1,2,1],[0,1,4],[1,3,9]],[0]],"13"],[[2,[[1,0,7],[1,0,5]],[1,0]],"5"],[[6,[[1,0,3],[4,5,5],[2,1,3],[0,2,5],[5,4,7],[0,5,8]],[2]],"8"],[[4,[[1,3,6],[3,2,9],[2,3,5],[0,1,9]],[1,3]],"9"],[[6,[[3,0,5],[2,1,5],[2,0,5]],[3]],"-1"],[[5,[[2,0,2],[4,1,5],[0,2,6],[0,4,1],[1,4,6]],[]],"1"],[[4,[[3,1,9],[1,3,8],[3,0,6],[0,1,4],[1,2,6],[3,1,2],[2,1,1],[1,0,4]],[]],"6"]],"seed":1190,"speed":"2017"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int battery(int n, int[][] roads, int[] chargers) {\\n        int m = roads.length, far = 1000000000;\\n        int[] first = new int[n], other = new int[2 * m], near = new int[n], parent = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            near[i] = far;\\n            parent[i] = i;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        near[0] = 0;\\n        near[n - 1] = 0;\\n        for (int c : chargers) near[c] = 0;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        for (int i = 0; i < n; i++) {\\n            if (near[i] == 0) heap.offer((long) i);\\n        }\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int town = (int) (top % n), now = (int) (top / n);\\n            if (now > near[town]) continue;\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n                if (then >= near[to]) continue;\\n                near[to] = then;\\n                heap.offer((long) then * n + to);\\n            }\\n        }\\n        long[] order = new long[m];\\n        for (int i = 0; i < m; i++) {\\n            long need = (long) near[roads[i][0]] + near[roads[i][1]] + roads[i][2];\\n            order[i] = need * 100000 + i;\\n        }\\n        Arrays.sort(order);\\n        for (long o : order) {\\n            if (o / 100000 >= far) break;\\n            int[] road = roads[(int) (o % 100000)];\\n            parent[leader(parent, road[0])] = leader(parent, road[1]);\\n            if (leader(parent, 0) == leader(parent, n - 1)) return (int) (o / 100000);\\n        }\\n        return -1;\\n    }\\n\\n    static int leader(int[] parent, int x) {\\n        while (parent[x] != x) {\\n            parent[x] = parent[parent[x]];\\n            x = parent[x];\\n        }\\n        return x;\\n    }\\n}\\n","pseudo":"function battery(n, roads, chargers)\\n    m = length(roads)\\n    far = 1000000000\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    near = new array of n times 0\\n    parent = new array of n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        near[i] = far\\n        parent[i] = i\\n    for e from 0 to 2 * m - 1\\n        from = roads[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    near[0] = 0\\n    near[n - 1] = 0\\n    for each c in chargers\\n        near[c] = 0\\n    heap = new min-heap\\n    for i from 0 to n - 1\\n        if near[i] == 0\\n            heap.add(i)\\n    while heap is not empty\\n        top = heap.pop()\\n        town = top % n\\n        now = floor(top / n)\\n        if now > near[town]\\n            continue\\n        e = first[town]\\n        while e >= 0\\n            to = roads[floor(e / 2)][1 - e % 2]\\n            then = now + roads[floor(e / 2)][2]\\n            if then >= near[to]\\n                e = other[e]\\n                continue\\n            near[to] = then\\n            heap.add(then * n + to)\\n            e = other[e]\\n    order = new array of m times 0\\n    for i from 0 to m - 1\\n        need = near[roads[i][0]] + near[roads[i][1]] + roads[i][2]\\n        order[i] = need * 100000 + i\\n    sort order\\n    for each o in order\\n        if floor(o / 100000) >= far\\n            break\\n        road = roads[o % 100000]\\n        parent[leader(parent, road[0])] = leader(parent, road[1])\\n        if leader(parent, 0) == leader(parent, n - 1)\\n            return floor(o / 100000)\\n    return -1\\n\\nfunction leader(parent, x)\\n    while parent[x] != x\\n        parent[x] = parent[parent[x]]\\n        x = parent[x]\\n    return x","python":"from prelude import *\\n\\n\\ndef battery(n, roads, chargers):\\n    m = len(roads)\\n    far = 1000000000\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    near = [0] * n\\n    parent = [0] * n\\n    for i in range(n):\\n        first[i] = -1\\n        near[i] = far\\n        parent[i] = i\\n    for e in range(2 * m):\\n        from_ = roads[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    near[0] = 0\\n    near[n - 1] = 0\\n    for c in chargers:\\n        near[c] = 0\\n    heap = []\\n    for i in range(n):\\n        if near[i] == 0:\\n            heappush(heap, i)\\n    while heap:\\n        top = heappop(heap)\\n        town = top % n\\n        now = top // n\\n        if now > near[town]:\\n            continue\\n        e = first[town]\\n        while e >= 0:\\n            to = roads[e // 2][1 - e % 2]\\n            then = now + roads[e // 2][2]\\n            if then >= near[to]:\\n                e = other[e]\\n                continue\\n            near[to] = then\\n            heappush(heap, then * n + to)\\n            e = other[e]\\n    order = [0] * m\\n    for i in range(m):\\n        need = near[roads[i][0]] + near[roads[i][1]] + roads[i][2]\\n        order[i] = need * 100000 + i\\n    order.sort()\\n    for o in order:\\n        if (o // 100000) >= far:\\n            break\\n        road = roads[o % 100000]\\n        parent[leader(parent, road[0])] = leader(parent, road[1])\\n        if leader(parent, 0) == leader(parent, n - 1):\\n            return o // 100000\\n    return -1\\n\\n\\ndef leader(parent, x):\\n    while parent[x] != x:\\n        parent[x] = parent[parent[x]]\\n        x = parent[x]\\n    return x\\n","cpp":"int leader(vector<int>& parent, int x) {\\n    while (parent[x] != x) {\\n        parent[x] = parent[parent[x]];\\n        x = parent[x];\\n    }\\n    return x;\\n}\\n\\nint battery(int n, vector<vector<int>>& roads, vector<int>& chargers) {\\n    int m = (int) roads.size(), far = 1000000000;\\n    vector<int> first(n), other(2 * m), near(n), parent(n);\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        near[i] = far;\\n        parent[i] = i;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    near[0] = 0;\\n    near[n - 1] = 0;\\n    for (int c : chargers) near[c] = 0;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    for (int i = 0; i < n; i++) {\\n        if (near[i] == 0) heap.push((long long) i);\\n    }\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int town = (int) (top % n), now = (int) (top / n);\\n        if (now > near[town]) continue;\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n            if (then >= near[to]) continue;\\n            near[to] = then;\\n            heap.push((long long) then * n + to);\\n        }\\n    }\\n    vector<long long> order(m);\\n    for (int i = 0; i < m; i++) {\\n        long long need = (long long) near[roads[i][0]] + near[roads[i][1]] + roads[i][2];\\n        order[i] = need * 100000 + i;\\n    }\\n    sort(order.begin(), order.end());\\n    for (long long o : order) {\\n        if (o / 100000 >= far) break;\\n        vector<int> &road = roads[(int) (o % 100000)];\\n        parent[leader(parent, road[0])] = leader(parent, road[1]);\\n        if (leader(parent, 0) == leader(parent, n - 1)) return (int) (o / 100000);\\n    }\\n    return -1;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int Battery(int n, int[][] roads, int[] chargers) {\\n        int m = roads.Length, far = 1000000000;\\n        int[] first = new int[n], other = new int[2 * m], near = new int[n], parent = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            near[i] = far;\\n            parent[i] = i;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        near[0] = 0;\\n        near[n - 1] = 0;\\n        foreach (int c in chargers) near[c] = 0;\\n        Heap heap = new Heap();\\n        for (int i = 0; i < n; i++) {\\n            if (near[i] == 0) heap.Add((long) i);\\n        }\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int town = (int) (top % n), now = (int) (top / n);\\n            if (now > near[town]) continue;\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n                if (then >= near[to]) continue;\\n                near[to] = then;\\n                heap.Add((long) then * n + to);\\n            }\\n        }\\n        long[] order = new long[m];\\n        for (int i = 0; i < m; i++) {\\n            long need = (long) near[roads[i][0]] + near[roads[i][1]] + roads[i][2];\\n            order[i] = need * 100000 + i;\\n        }\\n        Array.Sort(order);\\n        foreach (long o in order) {\\n            if (o / 100000 >= far) break;\\n            int[] road = roads[(int) (o % 100000)];\\n            parent[Leader(parent, road[0])] = Leader(parent, road[1]);\\n            if (Leader(parent, 0) == Leader(parent, n - 1)) return (int) (o / 100000);\\n        }\\n        return -1;\\n    }\\n\\n    static int Leader(int[] parent, int x) {\\n        while (parent[x] != x) {\\n            parent[x] = parent[parent[x]];\\n            x = parent[x];\\n        }\\n        return x;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static int by_long(const void* a, const void* b) {\\n    long long x = *(const long long*) a, y = *(const long long*) b;\\n    return (x > y) - (x < y);\\n}\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nstatic int leader(int* parent, int x) {\\n    while (parent[x] != x) {\\n        parent[x] = parent[parent[x]];\\n        x = parent[x];\\n    }\\n    return x;\\n}\\n\\nint battery(int n, int** roads, int roadsSize, int* roadsColSize, int* chargers, int chargersSize) {\\n    int m = roadsSize, far = 1000000000;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* near = calloc(n, sizeof(int));\\n    int* parent = calloc(n, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        near[i] = far;\\n        parent[i] = i;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    near[0] = 0;\\n    near[n - 1] = 0;\\n    for (int j = 0; j < chargersSize; j++) {\\n        int c = chargers[j];\\n        near[c] = 0;\\n    }\\n    Heap heap = {0};\\n    for (int i = 0; i < n; i++) {\\n        if (near[i] == 0) heap_add(&heap, (long long) i, 0, 0);\\n    }\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int town = (int) (top % n), now = (int) (top / n);\\n        if (now > near[town]) continue;\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n            if (then >= near[to]) continue;\\n            near[to] = then;\\n            heap_add(&heap, (long long) then * n + to, 0, 0);\\n        }\\n    }\\n    long long* order = calloc(m, sizeof(long long));\\n    for (int i = 0; i < m; i++) {\\n        long long need = (long long) near[roads[i][0]] + near[roads[i][1]] + roads[i][2];\\n        order[i] = need * 100000 + i;\\n    }\\n    qsort(order, m, sizeof(long long), by_long);\\n    for (int j = 0; j < m; j++) {\\n        long long o = order[j];\\n        if (o / 100000 >= far) break;\\n        int* road = roads[(int) (o % 100000)];\\n        parent[leader(parent, road[0])] = leader(parent, road[1]);\\n        if (leader(parent, 0) == leader(parent, n - 1)) return (int) (o / 100000);\\n    }\\n    return -1;\\n}\\n"}}')};export{e as default};