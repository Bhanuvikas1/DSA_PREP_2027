var e={n1021:{question:"The things in a shop stand in one long row. `price[i]` is the price of the thing at place i. You have a voucher and want to buy exactly two things that together cost `voucher`.\nYou are tired, so the two things should stand as close together as possible. Return the smallest distance between their places, or -1 if no two things fit.",limits:`- 1 to 100,000 things, prices from 1 to 10^9, voucher from 1 to 2 × 10^9`,note:`4 at place 0 and 6 at place 2 have the distance 2. 9 at place 1 and 1 at place 4 have the distance 3. 2 at place 3 and 8 at place 5 have the distance 2. So 2 is the smallest.`,hints:[`You stand at a price. Which price do you need?`,`If the price that you need was there several times, which place is the closest?`,`Store for each price the last place where you saw it.`],solution:`Walk through the row, and keep a map from each price to the last place where you saw it. At place i, look up voucher - price[i]. If it is in the map, compare the distance with the best one. Then store place i for the current price, also if the price is already in the map. The last place is always the closest one for everything that comes later. Time O(n), memory O(n).`,tests:{sig:`int shortestWalk(int[] price, int voucher)`,tests:[[[[4,9,6,2,1,8,4],10],`2`],[[[5,3],10],`-1`],[[[8],17],`-1`],[[[10,4,5],7],`-1`],[[[6,4,11,10,1],16],`3`],[[[1,7,12,5,1,7],7],`-1`],[[[3,3,4,7,8,12,2,11],15],`1`],[[[12,10,2,5,2,12,2,9,9,5],6],`-1`],[[[2,2,4,2,7,10,8,2,1,1,10,7],6],`1`],[[[5,1,4,12,7,2,6,3,7,1,9,9,5,8],14],`1`],[[[2,9,3,1,6,6,2,9,2,1,3,1,10,1,11,1],10],`2`]],seed:21,speed:`24518`},answers:{java:`import java.util.*;

class Solution {
    static int shortestWalk(int[] price, int voucher) {
        Map<Integer, Integer> lastPlace = new HashMap<>();
        int best = -1;
        for (int i = 0; i < price.length; i++) {
            int need = voucher - price[i];
            if (lastPlace.containsKey(need)) {
                int distance = i - lastPlace.get(need);
                if (best == -1 || distance < best) best = distance;
            }
            lastPlace.put(price[i], i);
        }
        return best;
    }
}
`,pseudo:`function shortestWalk(price, voucher)
    lastPlace = new map
    best = -1
    for i from 0 to length(price) - 1
        need = voucher - price[i]
        if need is in lastPlace
            distance = i - lastPlace[need]
            if best == -1 or distance < best
                best = distance
        lastPlace[price[i]] = i
    return best`,python:`from prelude import *


def shortest_walk(price, voucher):
    last_place = {}
    best = -1
    for i in range(len(price)):
        need = voucher - price[i]
        if need in last_place:
            distance = i - last_place[need]
            if best == -1 or distance < best:
                best = distance
        last_place[price[i]] = i
    return best
`,cpp:`int shortestWalk(vector<int>& price, int voucher) {
    unordered_map<int, int> lastPlace;
    int best = -1;
    for (int i = 0; i < (int) price.size(); i++) {
        int need = voucher - price[i];
        if (lastPlace.count(need)) {
            int distance = i - lastPlace[need];
            if (best == -1 || distance < best) best = distance;
        }
        lastPlace[price[i]] = i;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ShortestWalk(int[] price, int voucher) {
        Dictionary<int, int> lastPlace = new Dictionary<int, int>();
        int best = -1;
        for (int i = 0; i < price.Length; i++) {
            int need = voucher - price[i];
            if (lastPlace.ContainsKey(need)) {
                int distance = i - lastPlace[need];
                if (best == -1 || distance < best) best = distance;
            }
            lastPlace[price[i]] = i;
        }
        return best;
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int shortestWalk(int* price, int priceSize, int voucher) {
    Map lastPlace = {0};
    int best = -1;
    for (int i = 0; i < priceSize; i++) {
        int need = voucher - price[i];
        if (map_has(&lastPlace, need)) {
            int distance = i - map_get(&lastPlace, need);
            if (best == -1 || distance < best) best = distance;
        }
        map_put(&lastPlace, price[i], i);
    }
    return best;
}
`}},n1022:{question:`Every lottery ticket has a number. Two tickets belong to the same family if they have the same digits, in any order. Zeros don’t count at all.
For example, 102, 21 and 2001 are one family, because each of them has one 1 and one 2.
Return the size of the largest family.`,limits:`- 1 to 50,000 tickets, numbers from 1 to 10^9`,note:`102, 21 and 2001 are one family with three tickets. 35 and 530 are a family with two. 211 has two ones, so it is alone.`,hints:[`What is the same for all tickets of a family?`,`Make a key from each number: its digits without the zeros, from small to large. Both 102 and 2001 get the key 12.`,`Count in a map how many tickets have each key.`],solution:`Give each ticket a key that is the same for the whole family: its digits in order, without zeros. You can build it with a loop over the digits 1 to 9, or by sorting the digits. Then count the keys in a map, and remember the largest counter. A number has at most 10 digits, so the work for one ticket has a fixed limit. Time O(n), memory O(n).`,tests:{sig:`int largestFamily(int[] tickets)`,tests:[[[[102,21,35,2001,530,211]],`3`],[[[7]],`1`],[[[12]],`1`],[[[70,700,12]],`2`],[[[305,12,35,102,53]],`3`],[[[1200,700,1200,1200,70,102]],`4`],[[[102,2010,2010,12,1200,2010,53,1200]],`7`],[[[305,21,12,1200,12,1200,700,7,7,21]],`6`],[[[1200,21,35,102,70,700,305,102,21,700,7,21]],`6`],[[[12,305,2010,12,102,1200,1200,53,21,12,70,70,21,2010]],`10`],[[[700,305,53,700,102,7,70,1200,305,1200,35,35,70,70,700,102]],`7`]],seed:22,speed:`21`},answers:{java:`import java.util.*;

class Solution {
    static int largestFamily(int[] tickets) {
        Map<Long, Integer> size = new HashMap<>();
        int best = 0;
        for (int ticket : tickets) {
            long key = 0;
            for (int digit = 1; digit <= 9; digit++) {
                int rest = ticket;
                while (rest > 0) {
                    if (rest % 10 == digit) key = key * 10 + digit;
                    rest = rest / 10;
                }
            }
            size.merge(key, 1, Integer::sum);
            best = Math.max(best, size.get(key));
        }
        return best;
    }
}
`,pseudo:`function largestFamily(tickets)
    size = new map
    best = 0
    for each ticket in tickets
        key = 0
        for digit from 1 to 9
            rest = ticket
            while rest > 0
                if rest % 10 == digit
                    key = key * 10 + digit
                rest = floor(rest / 10)
        size[key] = (size[key] or 0) + 1
        best = max(best, size[key])
    return best`,python:`from prelude import *


def largest_family(tickets):
    size = {}
    best = 0
    for ticket in tickets:
        key = 0
        for digit in range(1, 10):
            rest = ticket
            while rest > 0:
                if rest % 10 == digit:
                    key = key * 10 + digit
                rest = rest // 10
        size[key] = size.get(key, 0) + 1
        best = max(best, size[key])
    return best
`,cpp:`int largestFamily(vector<int>& tickets) {
    unordered_map<long long, int> size;
    int best = 0;
    for (int ticket : tickets) {
        long long key = 0;
        for (int digit = 1; digit <= 9; digit++) {
            int rest = ticket;
            while (rest > 0) {
                if (rest % 10 == digit) key = key * 10 + digit;
                rest = rest / 10;
            }
        }
        ++size[key];
        best = max(best, size[key]);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestFamily(int[] tickets) {
        Dictionary<long, int> size = new Dictionary<long, int>();
        int best = 0;
        foreach (int ticket in tickets) {
            long key = 0;
            for (int digit = 1; digit <= 9; digit++) {
                int rest = ticket;
                while (rest > 0) {
                    if (rest % 10 == digit) key = key * 10 + digit;
                    rest = rest / 10;
                }
            }
            size[key] = Get(size, key) + 1;
            best = Math.Max(best, size[key]);
        }
        return best;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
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

int largestFamily(int* tickets, int ticketsSize) {
    Map size = {0};
    int best = 0;
    for (int i = 0; i < ticketsSize; i++) {
        int ticket = tickets[i];
        long long key = 0;
        for (int digit = 1; digit <= 9; digit++) {
            int rest = ticket;
            while (rest > 0) {
                if (rest % 10 == digit) key = key * 10 + digit;
                rest = rest / 10;
            }
        }
        map_add(&size, key, 1);
        best = max(best, map_get(&size, key));
    }
    return best;
}
`}},n1023:{question:"A shop has a strange offer. After you pay for a thing with price p, you may take **one later** thing for free, if its price is exactly half of p. Each paid thing gives you at most one free thing. A free thing gives you nothing.\n`price[i]` is the price of the thing that you put on the desk at place i. You take a free thing whenever the offer allows it. Return the money that you pay in total.",limits:`- 1 to 100,000 things, prices from 1 to 10^9`,note:`You pay 8. The first 4 is free because of the 8. You pay the second 4, because the 8 is used up. The first 2 is free because of the second 4. You pay the last 2. That makes 8 + 4 + 2 = 14.`,hints:[`A thing with price x comes. Which earlier price makes it free?`,`You need to know how many paid things with this price are not used yet. A map can count them.`,`If the thing is free, take 1 away from that counter. If you pay, add 1 to the counter of its own price.`],solution:`Keep a map that counts, for each price, the paid things that you have not used yet. For a thing with price x, look up 2 × x. If the counter is above 0, the thing is free, and you take 1 away. If not, pay x and add 1 to the counter of x. The total can be larger than 2 billion, so use a 64-bit number. Time O(n), memory O(n).`,tests:{sig:`long totalPaid(int[] price)`,tests:[[[[8,4,4,2,2]],`14`],[[[5,10]],`15`],[[[4]],`4`],[[[4,2,8]],`12`],[[[2,4,1,1,2]],`7`],[[[8,1,8,1,2,4]],`20`],[[[16,16,4,6,16,1,2,3]],`59`],[[[24,8,3,8,12,1,6,6,4,12]],`68`],[[[24,2,3,2,1,3,3,8,4,24,4,12]],`73`],[[[1,3,1,8,2,8,16,24,6,24,2,6,1,8]],`101`],[[[8,6,8,4,4,4,8,24,4,24,8,1,2,16,4,4]],`111`]],seed:23,speed:`13369687500000`},answers:{java:`import java.util.*;

class Solution {
    static long totalPaid(int[] price) {
        Map<Long, Integer> unused = new HashMap<>();
        long paid = 0;
        for (int x : price) {
            long twice = 2L * x;
            if (unused.getOrDefault(twice, 0) > 0) {
                unused.merge(twice, -1, Integer::sum);
            } else {
                paid += x;
                unused.merge((long) x, 1, Integer::sum);
            }
        }
        return paid;
    }
}
`,pseudo:`function totalPaid(price)
    unused = new map
    paid = 0
    for each x in price
        twice = 2 * x
        if (unused[twice] or 0) > 0
            unused[twice] = unused[twice] - 1
        else
            paid = paid + x
            unused[x] = (unused[x] or 0) + 1
    return paid`,python:`from prelude import *


def total_paid(price):
    unused = {}
    paid = 0
    for x in price:
        twice = 2 * x
        if unused.get(twice, 0) > 0:
            unused[twice] -= 1
        else:
            paid += x
            unused[x] = unused.get(x, 0) + 1
    return paid
`,cpp:`long long totalPaid(vector<int>& price) {
    unordered_map<long long, int> unused;
    long long paid = 0;
    for (int x : price) {
        long long twice = 2LL * x;
        if (unused[twice] > 0) {
            --unused[twice];
        } else {
            paid += x;
            ++unused[(long long) x];
        }
    }
    return paid;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long TotalPaid(int[] price) {
        Dictionary<long, int> unused = new Dictionary<long, int>();
        long paid = 0;
        foreach (int x in price) {
            long twice = 2L * x;
            if (Get(unused, twice) > 0) {
                unused[twice] = Get(unused, twice) - 1;
            } else {
                paid += x;
                unused[(long) x] = Get(unused, (long) x) + 1;
            }
        }
        return paid;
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

long long totalPaid(int* price, int priceSize) {
    Map unused = {0};
    long long paid = 0;
    for (int i = 0; i < priceSize; i++) {
        int x = price[i];
        long long twice = 2LL * x;
        if (map_get(&unused, twice) > 0) {
            map_add(&unused, twice, -1);
        } else {
            paid += x;
            map_add(&unused, (long long) x, 1);
        }
    }
    return paid;
}
`}},n1024:{question:`People come to a dance hall one after the other. Two people can dance together if their heights differ by exactly \`d\` centimetres.
When a person comes in, they look at the people who are waiting. If somebody who is d **taller** is waiting, they dance with that person. If not, but somebody who is d **smaller** is waiting, they dance with that one. If there is nobody, they wait too. Two people who dance stop waiting.
Return how many people are still waiting at the end.`,limits:`- 1 to 100,000 people, heights from 1 to 1,000
- d from 1 to 500`,note:`170 waits. 180 finds 170 and dances. 160 waits. 170 finds nobody who is 180, but 160 is waiting. 190 waits, and then 200 finds 190. So nobody is left.`,hints:[`A person with height h has two possible partners. Which heights are they?`,`You don’t need to know who is waiting, only how many people there are for each height.`,`Look up h + d first, then h - d. Lower the counter of the partner, or raise your own.`],solution:`Keep a map from each height to the number of people who are waiting. For a new person with height h, look up h + d, and then h - d. If one of them is waiting, take 1 away from its counter. If not, add 1 to the counter of h. At the end, the number of waiting people is the answer. Time O(n), and the memory is O(number of different heights).`,tests:{sig:`int stillWaiting(int[] heights, int d)`,tests:[[[[170,180,160,170,190,200],10],`0`],[[[150,150],5],`2`],[[[3],3],`1`],[[[1,3,3],2],`1`],[[[1,4,1,4,3],1],`3`],[[[2,3,3,5,3,2],1],`2`],[[[1,3,1,1,2,6,2,4],1],`4`],[[[3,3,5,3,5,4,5,4,8,6],2],`2`],[[[1,5,8,1,6,5,3,2,8,5,9,4],1],`4`],[[[4,4,7,2,5,7,8,12,9,10,9,10,7,9],2],`2`],[[[13,5,11,11,5,15,7,11,7,11,8,4,3,11,5,3],2],`8`]],seed:24,speed:`18104`},answers:{java:`import java.util.*;

class Solution {
    static int stillWaiting(int[] heights, int d) {
        Map<Integer, Integer> waiting = new HashMap<>();
        int people = 0;
        for (int h : heights) {
            if (waiting.getOrDefault(h + d, 0) > 0) {
                waiting.merge(h + d, -1, Integer::sum);
                people--;
            } else if (waiting.getOrDefault(h - d, 0) > 0) {
                waiting.merge(h - d, -1, Integer::sum);
                people--;
            } else {
                waiting.merge(h, 1, Integer::sum);
                people++;
            }
        }
        return people;
    }
}
`,pseudo:`function stillWaiting(heights, d)
    waiting = new map
    people = 0
    for each h in heights
        if (waiting[h + d] or 0) > 0
            waiting[h + d] = waiting[h + d] - 1
            people = people - 1
        else if (waiting[h - d] or 0) > 0
            waiting[h - d] = waiting[h - d] - 1
            people = people - 1
        else
            waiting[h] = (waiting[h] or 0) + 1
            people = people + 1
    return people`,python:`from prelude import *


def still_waiting(heights, d):
    waiting = {}
    people = 0
    for h in heights:
        if waiting.get(h + d, 0) > 0:
            waiting[h + d] -= 1
            people -= 1
        elif waiting.get(h - d, 0) > 0:
            waiting[h - d] -= 1
            people -= 1
        else:
            waiting[h] = waiting.get(h, 0) + 1
            people += 1
    return people
`,cpp:`int stillWaiting(vector<int>& heights, int d) {
    unordered_map<int, int> waiting;
    int people = 0;
    for (int h : heights) {
        if (waiting[h + d] > 0) {
            --waiting[h + d];
            people--;
        } else if (waiting[h - d] > 0) {
            --waiting[h - d];
            people--;
        } else {
            ++waiting[h];
            people++;
        }
    }
    return people;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StillWaiting(int[] heights, int d) {
        Dictionary<int, int> waiting = new Dictionary<int, int>();
        int people = 0;
        foreach (int h in heights) {
            if (Get(waiting, h + d) > 0) {
                waiting[h + d] = Get(waiting, h + d) - 1;
                people--;
            } else if (Get(waiting, h - d) > 0) {
                waiting[h - d] = Get(waiting, h - d) - 1;
                people--;
            } else {
                waiting[h] = Get(waiting, h) + 1;
                people++;
            }
        }
        return people;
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

int stillWaiting(int* heights, int heightsSize, int d) {
    Map waiting = {0};
    int people = 0;
    for (int i = 0; i < heightsSize; i++) {
        int h = heights[i];
        if (map_get(&waiting, h + d) > 0) {
            map_add(&waiting, h + d, -1);
            people--;
        } else if (map_get(&waiting, h - d) > 0) {
            map_add(&waiting, h - d, -1);
            people--;
        } else {
            map_add(&waiting, h, 1);
            people++;
        }
    }
    return people;
}
`}}};export{e as default};