var e={n1031:{question:"A library puts its books on shelves in a special way. A title that was borrowed 3 times goes on shelf 3, a title that was borrowed 5 times goes on shelf 5, and so on.\n`borrowed` has one entry each time a book is borrowed: the number of its title. Return the number of the shelf that has the most titles. If several shelves have equally many, return the highest shelf.",limits:`- 1 to 100,000 entries, title numbers from 1 to 10^9`,note:`4 and 9 were borrowed twice, so shelf 2 has two titles. 7 and 2 were borrowed once, so shelf 1 has two titles too. Shelf 2 is higher.`,hints:[`First find out how often each title was borrowed.`,`You don’t need to know which titles are on a shelf. A number for each shelf is enough.`],solution:`Count each title in a map. Then make a list with n + 1 places, and count in it how many titles have each count. Walk through this list, and keep the shelf with the most titles. If you use >= while you walk upwards, the highest shelf wins. Time O(n), memory O(n).`,tests:{sig:`int busiestShelf(int[] borrowed)`,tests:[[[[4,9,4,7,9,2]],`2`],[[[6,6,6]],`3`],[[[2]],`1`],[[[1,1,1]],`3`],[[[3,3,3,2,2]],`3`],[[[1,1,3,5,1,3]],`3`],[[[6,5,4,3,4,4,1,1]],`1`],[[[4,4,3,3,4,8,4,5,2,2]],`2`],[[[2,2,5,5,10,6,1,3,2,10,3,3]],`3`],[[[10,3,12,6,6,6,7,7,10,11,12,2,11,12]],`2`],[[[11,6,10,14,2,13,4,15,11,12,8,1,11,5,15,8]],`1`]],seed:31,speed:`4`},answers:{java:`import java.util.*;

class Solution {
    static int busiestShelf(int[] borrowed) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int title : borrowed) count.merge(title, 1, Integer::sum);
        int[] titles = new int[borrowed.length + 1];
        for (int times : count.values()) titles[times]++;
        int best = 1;
        for (int shelf = 2; shelf <= borrowed.length; shelf++) {
            if (titles[shelf] > 0 && titles[shelf] >= titles[best]) best = shelf;
        }
        return best;
    }
}
`,pseudo:`function busiestShelf(borrowed)
    count = new map
    for each title in borrowed
        count[title] = (count[title] or 0) + 1
    titles = new array of length(borrowed) + 1 times 0
    for each value times in count
        titles[times] = titles[times] + 1
    best = 1
    for shelf from 2 to length(borrowed)
        if titles[shelf] > 0 and titles[shelf] >= titles[best]
            best = shelf
    return best`,python:`from prelude import *


def busiest_shelf(borrowed):
    count = {}
    for title in borrowed:
        count[title] = count.get(title, 0) + 1
    titles = [0] * (len(borrowed) + 1)
    for times in count.values():
        titles[times] += 1
    best = 1
    for shelf in range(2, len(borrowed) + 1):
        if titles[shelf] > 0 and titles[shelf] >= titles[best]:
            best = shelf
    return best
`,cpp:`int busiestShelf(vector<int>& borrowed) {
    unordered_map<int, int> count;
    for (int title : borrowed) ++count[title];
    vector<int> titles((int) borrowed.size() + 1);
    for (auto& [key, times] : count) titles[times]++;
    int best = 1;
    for (int shelf = 2; shelf <= (int) borrowed.size(); shelf++) {
        if (titles[shelf] > 0 && titles[shelf] >= titles[best]) best = shelf;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BusiestShelf(int[] borrowed) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        foreach (int title in borrowed) count[title] = Get(count, title) + 1;
        int[] titles = new int[borrowed.Length + 1];
        foreach (int times in count.Values) titles[times]++;
        int best = 1;
        for (int shelf = 2; shelf <= borrowed.Length; shelf++) {
            if (titles[shelf] > 0 && titles[shelf] >= titles[best]) best = shelf;
        }
        return best;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}
static long long map_get(Map* m, long long key) {                // 0 if the key is missing
    if (m->size == 0) return 0;
    int i = map_slot(m, key);
    return m->used[i] ? m->values[i] : 0;
}
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int busiestShelf(int* borrowed, int borrowedSize) {
    Map count = {0};
    for (int i = 0; i < borrowedSize; i++) {
        int title = borrowed[i];
        map_add(&count, title, 1);
    }
    int* titles = calloc(borrowedSize + 1, sizeof(int));
    for (int i = 0; i < count.room; i++) {
        if (!count.used[i]) continue;
        int times = count.values[i];
        titles[times]++;
    }
    int best = 1;
    for (int shelf = 2; shelf <= borrowedSize; shelf++) {
        if (titles[shelf] > 0 && titles[shelf] >= titles[best]) best = shelf;
    }
    return best;
}
`}},n1032:{question:"A village votes for the best cake. `votes[i]` is the number of the cake that person i likes most. The village hates ties. So a cake can only win if no other cake has the same number of votes.\nReturn the number of the cake that has the most votes among those that are not in a tie. If all of them are in a tie, return -1.",limits:`- 1 to 100,000 votes, cake numbers from 1 to 10^9`,note:`Cakes 3 and 8 both have three votes, so they are out. Cake 5 has two votes, and no other cake has two. It wins.`,hints:[`Count the votes, and put each cake on the shelf with its number of votes.`,`What does a shelf look like when its cake is not in a tie?`,`Read the shelves from the top. The first one with exactly one cake is the winner.`],solution:`Count the votes in a map. For each number of votes, count how many cakes have it, and remember one of these cakes. Then go down from n votes to 1. The first shelf with exactly one cake has the winner. Time O(n), memory O(n).`,tests:{sig:`int winner(int[] votes)`,tests:[[[[3,3,3,8,8,8,5,5,1]],`5`],[[[2,4]],`-1`],[[[3]],`3`],[[[1,1,1]],`1`],[[[2,2,2,2,3]],`2`],[[[2,1,3,3,3,1]],`3`],[[[1,2,2,4,2,2,1,3]],`2`],[[[2,1,2,3,8,3,1,2,2,1]],`2`],[[[2,1,2,5,5,2,3,3,2,2,9,2]],`2`],[[[7,1,7,10,6,4,3,6,7,6,7,1,1,3]],`7`],[[[8,1,5,4,4,9,12,8,11,3,11,2,12,5,1,12]],`12`]],seed:32,speed:`344`},answers:{java:`import java.util.*;

class Solution {
    static int winner(int[] votes) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int cake : votes) count.merge(cake, 1, Integer::sum);
        int n = votes.length;
        int[] cakes = new int[n + 1];
        int[] name = new int[n + 1];
        for (int cake : count.keySet()) {
            int c = count.get(cake);
            cakes[c]++;
            name[c] = cake;
        }
        for (int c = n; c >= 1; c--) {
            if (cakes[c] == 1) return name[c];
        }
        return -1;
    }
}
`,pseudo:`function winner(votes)
    count = new map
    for each cake in votes
        count[cake] = (count[cake] or 0) + 1
    n = length(votes)
    cakes = new array of n + 1 times 0
    name = new array of n + 1 times 0
    for each key cake in count
        c = count[cake]
        cakes[c] = cakes[c] + 1
        name[c] = cake
    for c from n down to 1
        if cakes[c] == 1
            return name[c]
    return -1`,python:`from prelude import *


def winner(votes):
    count = {}
    for cake in votes:
        count[cake] = count.get(cake, 0) + 1
    n = len(votes)
    cakes = [0] * (n + 1)
    name = [0] * (n + 1)
    for cake in count:
        c = count[cake]
        cakes[c] += 1
        name[c] = cake
    for c in range(n, 0, -1):
        if cakes[c] == 1:
            return name[c]
    return -1
`,cpp:`int winner(vector<int>& votes) {
    unordered_map<int, int> count;
    for (int cake : votes) ++count[cake];
    int n = (int) votes.size();
    vector<int> cakes(n + 1);
    vector<int> name(n + 1);
    for (auto& [cake, value] : count) {
        int c = count[cake];
        cakes[c]++;
        name[c] = cake;
    }
    for (int c = n; c >= 1; c--) {
        if (cakes[c] == 1) return name[c];
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Winner(int[] votes) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        foreach (int cake in votes) count[cake] = Get(count, cake) + 1;
        int n = votes.Length;
        int[] cakes = new int[n + 1];
        int[] name = new int[n + 1];
        foreach (int cake in count.Keys) {
            int c = count[cake];
            cakes[c]++;
            name[c] = cake;
        }
        for (int c = n; c >= 1; c--) {
            if (cakes[c] == 1) return name[c];
        }
        return -1;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}
static long long map_get(Map* m, long long key) {                // 0 if the key is missing
    if (m->size == 0) return 0;
    int i = map_slot(m, key);
    return m->used[i] ? m->values[i] : 0;
}
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int winner(int* votes, int votesSize) {
    Map count = {0};
    for (int i = 0; i < votesSize; i++) {
        int cake = votes[i];
        map_add(&count, cake, 1);
    }
    int n = votesSize;
    int* cakes = calloc(n + 1, sizeof(int));
    int* name = calloc(n + 1, sizeof(int));
    for (int i = 0; i < count.room; i++) {
        if (!count.used[i]) continue;
        int cake = count.keys[i];
        int c = map_get(&count, cake);
        cakes[c]++;
        name[c] = cake;
    }
    for (int c = n; c >= 1; c--) {
        if (cakes[c] == 1) return name[c];
    }
    return -1;
}
`}},n1033:{question:"A swimming pool has `p` prizes for the people who come most often. `visits` has one entry for each visit: the number of the person.\nThe pool wants to be fair. People with the same number of visits are one group, and either everybody in the group gets a prize or nobody does. The pool starts with the group that has the most visits, and then takes the next one. It stops at the first group for which there are not enough prizes left.\nReturn how many people get a prize.",limits:`- 1 to 200,000 visits, person numbers from 1 to 10^9, p from 1 to 200,000`,note:`Person 6 came three times and gets the first prize. 2 and 9 came twice and get the next two. Now 2 prizes are left, but 4, 5 and 8 all came once. There are not enough prizes for this group, so nobody in it gets one.`,hints:[`You need the number of visits of each person first.`,`Then you need the size of each group: how many people came once, twice, and so on?`,`Go through the groups from the most visits down. Stop at the first group that is larger than the number of prizes left.`],solution:`Count the visits of each person in a map. Then count how many people are on each shelf, where the shelf is the number of visits. Go from the highest shelf down. If the whole group fits, take its size away from the prizes. If not, stop. You never sort anything, so the time is O(n). The memory is O(n).`,tests:{sig:`int fairPrizes(int[] visits, int p)`,tests:[[[[6,2,6,9,2,6,9,4,5,8],5],`3`],[[[1,2,3],2],`0`],[[[2],3],`1`],[[[2,2,1],2],`2`],[[[1,1,1,2,1],1],`1`],[[[2,3,2,1,3,1],1],`0`],[[[2,2,2,2,2,3,3,1],1],`1`],[[[4,1,1,4,4,3,4,3,1,2],2],`2`],[[[2,1,3,5,4,3,2,1,4,4,1,4],3],`2`],[[[3,4,2,2,5,3,4,2,6,1,5,5,4,3],3],`0`],[[[1,3,2,2,8,5,3,3,2,6,7,8,3,5,2,6],1],`0`]],seed:33,speed:`8331`},answers:{java:`import java.util.*;

class Solution {
    static int fairPrizes(int[] visits, int p) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int person : visits) count.merge(person, 1, Integer::sum);
        int[] group = new int[visits.length + 1];
        for (int times : count.values()) group[times]++;
        int left = p;
        for (int times = visits.length; times >= 1; times--) {
            if (group[times] > left) break;
            left -= group[times];
        }
        return p - left;
    }
}
`,pseudo:`function fairPrizes(visits, p)
    count = new map
    for each person in visits
        count[person] = (count[person] or 0) + 1
    group = new array of length(visits) + 1 times 0
    for each value times in count
        group[times] = group[times] + 1
    left = p
    for times from length(visits) down to 1
        if group[times] > left
            break
        left = left - group[times]
    return p - left`,python:`from prelude import *


def fair_prizes(visits, p):
    count = {}
    for person in visits:
        count[person] = count.get(person, 0) + 1
    group = [0] * (len(visits) + 1)
    for times in count.values():
        group[times] += 1
    left = p
    for times in range(len(visits), 0, -1):
        if group[times] > left:
            break
        left -= group[times]
    return p - left
`,cpp:`int fairPrizes(vector<int>& visits, int p) {
    unordered_map<int, int> count;
    for (int person : visits) ++count[person];
    vector<int> group((int) visits.size() + 1);
    for (auto& [key, times] : count) group[times]++;
    int left = p;
    for (int times = (int) visits.size(); times >= 1; times--) {
        if (group[times] > left) break;
        left -= group[times];
    }
    return p - left;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FairPrizes(int[] visits, int p) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        foreach (int person in visits) count[person] = Get(count, person) + 1;
        int[] group = new int[visits.Length + 1];
        foreach (int times in count.Values) group[times]++;
        int left = p;
        for (int times = visits.Length; times >= 1; times--) {
            if (group[times] > left) break;
            left -= group[times];
        }
        return p - left;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}
static long long map_get(Map* m, long long key) {                // 0 if the key is missing
    if (m->size == 0) return 0;
    int i = map_slot(m, key);
    return m->used[i] ? m->values[i] : 0;
}
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int fairPrizes(int* visits, int visitsSize, int p) {
    Map count = {0};
    for (int i = 0; i < visitsSize; i++) {
        int person = visits[i];
        map_add(&count, person, 1);
    }
    int* group = calloc(visitsSize + 1, sizeof(int));
    for (int i = 0; i < count.room; i++) {
        if (!count.used[i]) continue;
        int times = count.values[i];
        group[times]++;
    }
    int left = p;
    for (int times = visitsSize; times >= 1; times--) {
        if (group[times] > left) break;
        left -= group[times];
    }
    return p - left;
}
`}},n1034:{question:"There are stones in a long river. `stones` has the place of each stone, in no special order, and a place can be there more than once. A frog always jumps exactly `s` metres forward, never more and never less.\nThe frog may start on any stone. Return the largest number of different stones that it can touch, with the first one.",limits:`- 1 to 100,000 stones, places from 0 to 10^9, s from 1 to 10^6`,note:`From 2 the frog jumps to 5, 8 and 11. That makes four stones. From 3 it reaches only 6 and 9.`,hints:[`Which question do you ask again and again while the frog jumps?`,`Put all places into a set. From which stones is it worth starting?`,`Start only at a stone x if there is no stone at x - s. Every other start gives a shorter way.`],solution:`Put all places into a set. A stone x is a good start only if x - s is missing, because otherwise the frog could have started earlier. From each start, jump while the next place is in the set, and count. Every stone belongs to exactly one way, so all jumps together are O(n), although there is a loop inside a loop. Memory O(n).`,tests:{sig:`int mostStones(int[] stones, int s)`,tests:[[[[2,11,5,8,3,6,9],3],`4`],[[[1,2,3],5],`1`],[[[3],2],`1`],[[[1,3,2],2],`2`],[[[0,2,2,3,0],2],`2`],[[[0,2,5,0,3,4],1],`4`],[[[0,4,6,4,2,1,5,1],3],`2`],[[[5,1,5,4,0,6,8,5,2,4],2],`5`],[[[5,3,9,0,0,3,5,8,9,7,1,9],2],`5`],[[[10,9,3,10,6,12,0,9,0,2,0,7,5,7],2],`4`],[[[3,15,11,0,11,7,5,2,14,11,10,15,5,8,12,8],2],`4`]],seed:34,speed:`100000`},answers:{java:`import java.util.*;

class Solution {
    static int mostStones(int[] stones, int s) {
        Set<Integer> places = new HashSet<>();
        for (int x : stones) places.add(x);
        int best = 0;
        for (int x : places) {
            if (places.contains(x - s)) continue;
            int count = 1, next = x + s;
            while (places.contains(next)) {
                count++;
                next += s;
            }
            best = Math.max(best, count);
        }
        return best;
    }
}
`,pseudo:`function mostStones(stones, s)
    places = new set
    for each x in stones
        places.add(x)
    best = 0
    for each x in places
        if x - s is in places
            continue
        count = 1
        next = x + s
        while next is in places
            count = count + 1
            next = next + s
        best = max(best, count)
    return best`,python:`from prelude import *


def most_stones(stones, s):
    places = set()
    for x in stones:
        places.add(x)
    best = 0
    for x in places:
        if x - s in places:
            continue
        count = 1
        next_ = x + s
        while next_ in places:
            count += 1
            next_ += s
        best = max(best, count)
    return best
`,cpp:`int mostStones(vector<int>& stones, int s) {
    unordered_set<int> places;
    for (int x : stones) places.insert(x);
    int best = 0;
    for (int x : places) {
        if (places.count(x - s)) continue;
        int count = 1, next = x + s;
        while (places.count(next)) {
            count++;
            next += s;
        }
        best = max(best, count);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostStones(int[] stones, int s) {
        HashSet<int> places = new HashSet<int>();
        foreach (int x in stones) places.Add(x);
        int best = 0;
        foreach (int x in places) {
            if (places.Contains(x - s)) continue;
            int count = 1, next = x + s;
            while (places.Contains(next)) {
                count++;
                next += s;
            }
            best = Math.Max(best, count);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int mostStones(int* stones, int stonesSize, int s) {
    Map places = {0};
    for (int i = 0; i < stonesSize; i++) {
        int x = stones[i];
        map_put(&places, x, 1);
    }
    int best = 0;
    for (int i = 0; i < places.room; i++) {
        if (!places.used[i]) continue;
        int x = places.keys[i];
        if (map_has(&places, x - s)) continue;
        int count = 1, next = x + s;
        while (map_has(&places, next)) {
            count++;
            next += s;
        }
        best = max(best, count);
    }
    return best;
}
`}}};export{e as default};