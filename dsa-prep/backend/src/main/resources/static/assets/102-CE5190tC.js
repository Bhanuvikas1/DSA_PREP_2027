var e={n2021:{question:"After a party, many shoes lie at the door. In the list `shoes`, a left shoe of the size s is written as s, and a right shoe of the size s is written as -s. A pair needs one left and one right shoe of the same size.\nReturn how many shoes are left over after you make as many pairs as possible.",limits:`- 1 to 100,000 shoes
- The size is between 1 and 1,000,000,000.`,note:`There is one pair of the size 38 and one of the size 41. One left shoe of the size 41 stays alone.`,hints:[`Look at one size alone. If it has 5 left and 3 right shoes, how many are left over?`,`It is only the difference between left and right. Can one number for each size hold this?`,`Use a map from the size to a balance: +1 for a left shoe, -1 for a right one. Add up the balances without their signs.`],solution:`For one size, pairs use up the same number of left and right shoes. So the shoes that are left over are the difference between the two numbers. Keep one balance for each size in a hash map: a left shoe adds 1, and a right shoe takes 1 away. At the end, add up all balances without their signs. We visit each shoe once and each size once, so the time is O(n). The map needs O(n) memory. Sorting would work too, but it takes O(n log n).`,tests:{sig:`int shoesLeft(int[] shoes)`,tests:[[[[38,-38,41,41,-41]],`1`],[[[40,40,-39]],`3`],[[[3]],`1`],[[[-3,-1,-3]],`3`],[[[-1,-2,2,-1,-1]],`3`],[[[2,-3,-1,2,1,-2]],`2`],[[[-3,-3,-3,1,-3,2,-1,2]],`6`],[[[3,2,3,-3,3,-1,-3,3,1,-3]],`2`],[[[3,-2,3,3,-3,3,-3,2,1,3,2,3]],`6`],[[[-2,2,-1,-2,3,-1,-2,3,3,2,3,3,2,3]],`8`],[[[-2,-3,-1,2,-1,-3,-1,2,-2,1,1,-1,1,-2,3,3]],`2`]],seed:1021,speed:`42022`},answers:{java:`import java.util.*;

class Solution {
    static int shoesLeft(int[] shoes) {
        Map<Integer, Integer> balance = new HashMap<>();
        for (int s : shoes) {
            int size = Math.abs(s), change = 1;
            if (s < 0) change = -1;
            balance.put(size, balance.getOrDefault(size, 0) + change);
        }
        int left = 0;
        for (int b : balance.values()) left += Math.abs(b);
        return left;
    }
}
`,pseudo:`function shoesLeft(shoes)
    balance = new map
    for each s in shoes
        size = abs(s)
        change = 1
        if s < 0
            change = -1
        balance[size] = (balance[size] or 0) + change
    left = 0
    for each value b in balance
        left = left + abs(b)
    return left`,python:`from prelude import *


def shoes_left(shoes):
    balance = {}
    for s in shoes:
        size = abs(s)
        change = 1
        if s < 0:
            change = -1
        balance[size] = balance.get(size, 0) + change
    left = 0
    for b in balance.values():
        left += abs(b)
    return left
`,cpp:`int shoesLeft(vector<int>& shoes) {
    unordered_map<int, int> balance;
    for (int s : shoes) {
        int size = abs(s), change = 1;
        if (s < 0) change = -1;
        balance[size] = (balance.count(size) ? balance[size] : 0) + change;
    }
    int left = 0;
    for (auto& [key, b] : balance) left += abs(b);
    return left;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ShoesLeft(int[] shoes) {
        Dictionary<int, int> balance = new Dictionary<int, int>();
        foreach (int s in shoes) {
            int size = Math.Abs(s), change = 1;
            if (s < 0) change = -1;
            balance[size] = Get(balance, size) + change;
        }
        int left = 0;
        foreach (int b in balance.Values) left += Math.Abs(b);
        return left;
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

int shoesLeft(int* shoes, int shoesSize) {
    Map balance = {0};
    for (int i = 0; i < shoesSize; i++) {
        int s = shoes[i];
        int size = abs(s), change = 1;
        if (s < 0) change = -1;
        map_put(&balance, size, map_get(&balance, size) + change);
    }
    int left = 0;
    for (int i = 0; i < balance.room; i++) {
        if (!balance.used[i]) continue;
        int b = balance.values[i];
        left += abs(b);
    }
    return left;
}
`}},n2022:{question:"Train i arrives at the minute `train[i]` and brings `people[i]` people who all want to take a bus. The way to the bus stop takes `walk` minutes. Bus j leaves at the minute `bus[j]` and has `seats` free seats. Both lists of times are sorted, and no time appears twice in a list.\nThe people get on in the order in which they arrived. Someone who reaches the stop exactly at the minute when a bus leaves can still take it. Return how many people get no bus at all.",limits:`- 1 to 100,000 trains and 1 to 100,000 buses
- 0 <= times, walk <= 1,000,000,000
- 1 <= people[i], seats <= 1,000`,note:`Three people take the bus at 4, and the other two take the bus at 12, together with one person of the second train. This train is at the stop at 12. The last person takes the bus at 13.`,hints:[`Think of one queue at the bus stop. Who stands in front?`,`Go through the buses in order. For each bus, first let all people come who are at the stop by now.`,`You don’t need a real queue, only the number of waiting people, and a pointer to the next train.`],solution:"All people want the same thing, so it is enough to know how many of them are waiting. Go through the buses from early to late, with a pointer to the next train. For each bus, first add the people of all trains with `train + walk <= bus`. Then the bus takes as many as it can: the smaller one of the waiting people and the seats. At the end, the people who still wait and the people from the trains that came too late have no bus. Both pointers only go forward, so the time is O(t + b) for t trains and b buses. The extra memory is O(1).",tests:{sig:`int withoutBus(int[] train, int[] people, int[] bus, int seats, int walk)`,tests:[[[[0,10],[5,2],[4,12,13],3,2],`0`],[[[8],[4],[9],10,5],`4`],[[[5],[4],[7],4,1],`0`],[[[2,8,14],[3,1,2],[5,6,14],4,4],`2`],[[[4,7,8,10,13],[2,4,4,4,1],[0,4,18,19],3,3],`9`],[[[0,8,16,19,22,26],[2,4,2,2,4,2],[3,7,19],2,1],`12`],[[[1,10,14,18,22,23,24,32],[1,3,2,1,2,1,3,1],[2,12,17,21,28,30,34],2,1],`1`],[[[0,2,7,11,12,14,15,18,35,39],[2,2,3,4,1,4,1,2,4,1],[23,39],1,2],`22`],[[[0,7,10,13,20,21,31,37,38,44,50,52],[4,3,4,1,1,2,2,3,2,2,3,2],[5,11],2,4],`25`],[[[9,11,23,25,31,37,39,42,50,52,53,54,55,59],[3,3,4,3,1,1,2,1,1,4,1,1,2,1],[8,56,60],2,2],`24`],[[[7,9,19,20,29,30,33,41,42,43,44,46,51,55,63,67],[2,4,1,2,1,1,4,2,4,4,4,4,4,4,1,1],[2,5,10,11,14,16,27,29,32,37,40,46,49,54,58,65,68],4,1],`4`]],seed:1022,speed:`8207`},answers:{java:`import java.util.*;

class Solution {
    static int withoutBus(int[] train, int[] people, int[] bus, int seats, int walk) {
        int next = 0, waiting = 0;
        for (int leaves : bus) {
            while (next < train.length && train[next] + walk <= leaves) {
                waiting += people[next];
                next++;
            }
            waiting -= Math.min(waiting, seats);
        }
        while (next < train.length) {
            waiting += people[next];
            next++;
        }
        return waiting;
    }
}
`,pseudo:`function withoutBus(train, people, bus, seats, walk)
    next = 0
    waiting = 0
    for each leaves in bus
        while next < length(train) and train[next] + walk <= leaves
            waiting = waiting + people[next]
            next = next + 1
        waiting = waiting - min(waiting, seats)
    while next < length(train)
        waiting = waiting + people[next]
        next = next + 1
    return waiting`,python:`from prelude import *


def without_bus(train, people, bus, seats, walk):
    next_ = 0
    waiting = 0
    for leaves in bus:
        while next_ < len(train) and train[next_] + walk <= leaves:
            waiting += people[next_]
            next_ += 1
        waiting -= min(waiting, seats)
    while next_ < len(train):
        waiting += people[next_]
        next_ += 1
    return waiting
`,cpp:`int withoutBus(vector<int>& train, vector<int>& people, vector<int>& bus, int seats, int walk) {
    int next = 0, waiting = 0;
    for (int leaves : bus) {
        while (next < (int) train.size() && train[next] + walk <= leaves) {
            waiting += people[next];
            next++;
        }
        waiting -= min(waiting, seats);
    }
    while (next < (int) train.size()) {
        waiting += people[next];
        next++;
    }
    return waiting;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WithoutBus(int[] train, int[] people, int[] bus, int seats, int walk) {
        int next = 0, waiting = 0;
        foreach (int leaves in bus) {
            while (next < train.Length && train[next] + walk <= leaves) {
                waiting += people[next];
                next++;
            }
            waiting -= Math.Min(waiting, seats);
        }
        while (next < train.Length) {
            waiting += people[next];
            next++;
        }
        return waiting;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int withoutBus(int* train, int trainSize, int* people, int peopleSize, int* bus, int busSize, int seats, int walk) {
    int next = 0, waiting = 0;
    for (int i = 0; i < busSize; i++) {
        int leaves = bus[i];
        while (next < trainSize && train[next] + walk <= leaves) {
            waiting += people[next];
            next++;
        }
        waiting -= min(waiting, seats);
    }
    while (next < trainSize) {
        waiting += people[next];
        next++;
    }
    return waiting;
}
`}},n2023:{question:"A program packs messages. `3(ab)` means that the part in the brackets is repeated three times: ababab. Before each bracket stands a number, and there can be brackets inside brackets. The packed message has only small letters, digits and brackets.\nThe unpacked message can be extremely long. Return only its length, modulo 1,000,000,007.",limits:`- 1 to 100,000 characters
- Each number is between 1 and 1,000 and stands directly before a bracket.`,note:`The inner part is ccc. So the outer part is abccc, and it comes twice. With the x, the length is 1 + 2 × 5 = 11.`,hints:[`Why can’t you just unpack the message? How long can it get?`,`You need only lengths. What must you remember when a bracket opens?`,`Remember the length before the bracket and the number. When the bracket closes: old length + number × length inside.`],solution:`Unpacking is impossible, because a few brackets already give billions of letters. But the length follows a simple rule. Keep the length of the part that we are in. A letter adds 1. Digits build up a number. When a bracket opens, put the current length and the number on a stack, and begin again with the length 0. When a bracket closes, take both from the stack: the new length is the old one plus the number times the length inside. The bracket that opened last closes first, and this is exactly the order of a stack. Use the modulo after each step, and a 64-bit number for the product. Each character is handled once, so time and memory are O(n).`,tests:{sig:`int unpackedLength(String message)`,tests:[[[`x2(ab3(c))`],`11`],[[`10(10(z))`],`100`],[[`b`],`1`],[[`cb3()`],`2`],[[`cb1(2())`],`2`],[[`b4(1())`],`1`],[[`1(3(2(bb)))`],`12`],[[`a3()2(3()a)`],`3`],[[`accbaa2(3(4()))`],`6`],[[`bccaac1(1())ca`],`8`],[[`aacbbaca4()cbbbb`],`13`]],seed:1023,speed:`576922374`},answers:{java:`import java.util.*;

class Solution {
    static int unpackedLength(String message) {
        int n = message.length(), size = 0;
        long[] before = new long[n], times = new long[n];
        long length = 0, number = 0;
        for (int i = 0; i < n; i++) {
            char c = message.charAt(i);
            if (c == '(') {
                before[size] = length;
                times[size] = number;
                size++;
                length = 0;
                number = 0;
            } else if (c == ')') {
                size--;
                length = (before[size] + times[size] * length) % 1000000007;
            } else if (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
            } else {
                length = (length + 1) % 1000000007;
            }
        }
        return (int) length;
    }
}
`,pseudo:`function unpackedLength(message)
    n = length(message)
    size = 0
    before = new array of n times 0
    times = new array of n times 0
    length = 0
    number = 0
    for i from 0 to n - 1
        c = message[i]
        if c == '('
            before[size] = length
            times[size] = number
            size = size + 1
            length = 0
            number = 0
        else if c == ')'
            size = size - 1
            length = (before[size] + times[size] * length) % 1000000007
        else if c >= '0' and c <= '9'
            number = number * 10 + c - '0'
        else
            length = (length + 1) % 1000000007
    return length`,python:`from prelude import *


def unpacked_length(message):
    n = len(message)
    size = 0
    before = [0] * n
    times = [0] * n
    length = 0
    number = 0
    for i in range(n):
        c = message[i]
        if c == "(":
            before[size] = length
            times[size] = number
            size += 1
            length = 0
            number = 0
        elif c == ")":
            size -= 1
            length = (before[size] + times[size] * length) % 1000000007
        elif c >= "0" and c <= "9":
            number = number * 10 + ord(c) - ord("0")
        else:
            length = (length + 1) % 1000000007
    return length
`,cpp:`int unpackedLength(string message) {
    int n = (int) message.size(), size = 0;
    vector<long long> before(n), times(n);
    long long length = 0, number = 0;
    for (int i = 0; i < n; i++) {
        char c = message[i];
        if (c == '(') {
            before[size] = length;
            times[size] = number;
            size++;
            length = 0;
            number = 0;
        } else if (c == ')') {
            size--;
            length = (before[size] + times[size] * length) % 1000000007;
        } else if (c >= '0' && c <= '9') {
            number = number * 10 + (c - '0');
        } else {
            length = (length + 1) % 1000000007;
        }
    }
    return (int) length;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int UnpackedLength(string message) {
        int n = message.Length, size = 0;
        long[] before = new long[n], times = new long[n];
        long length = 0, number = 0;
        for (int i = 0; i < n; i++) {
            char c = message[i];
            if (c == '(') {
                before[size] = length;
                times[size] = number;
                size++;
                length = 0;
                number = 0;
            } else if (c == ')') {
                size--;
                length = (before[size] + times[size] * length) % 1000000007;
            } else if (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
            } else {
                length = (length + 1) % 1000000007;
            }
        }
        return (int) length;
    }
}
`,c:`int unpackedLength(char* message) {
    int n = (int) strlen(message), size = 0;
    long long* before = calloc(n, sizeof(long long));
    long long* times = calloc(n, sizeof(long long));
    long long length = 0, number = 0;
    for (int i = 0; i < n; i++) {
        char c = message[i];
        if (c == '(') {
            before[size] = length;
            times[size] = number;
            size++;
            length = 0;
            number = 0;
        } else if (c == ')') {
            size--;
            length = (before[size] + times[size] * length) % 1000000007;
        } else if (c >= '0' && c <= '9') {
            number = number * 10 + (c - '0');
        } else {
            length = (length + 1) % 1000000007;
        }
    }
    return (int) length;
}
`}},n2024:{question:"In a repair shop, `k` people repair phones. The phones wait in one line, and phone i needs `minutes[i]`. The next phone always goes to the person who is free first. If several are free at the same moment, the person with the smallest number takes it.\nAfter every third phone, a person drinks a coffee for `coffee` minutes and is not free in this time. All start at the minute 0. Return the minute at which the last phone is ready.",limits:`- 1 to 50,000 phones, 1 to 50,000 people
- 1 <= minutes[i] <= 10,000 and 0 <= coffee <= 10,000`,note:`One person repairs three phones until the minute 6, drinks coffee until 11, and repairs the last phone until 13.`,hints:[`For each phone, you must find the person who is free first. Which structure gives you the smallest value again and again?`,`Put each person into a heap, sorted by the time when they are free. How can you solve ties by the number of the person?`,`Put the time and the number into one value: time × k + number. A smaller time always wins, and for equal times the smaller number wins.`],solution:`Play the day with a heap that holds all k people, sorted by the time when they are free. For each phone, take the person at the top. The phone is ready at this time plus its minutes. Count the phones of this person. If the count is divisible by three, add the coffee to the time when the person is free again. The coffee doesn’t change the time when the phone is ready. Then put the person back. To handle ties, the heap holds the value time × k + number. The time is the value divided by k, and the number is the remainder. For n phones, the time is O((n + k) log k), and the memory is O(k).`,tests:{sig:`int lastPhone(int[] minutes, int k, int coffee)`,tests:[[[[2,2,2,2],1,5],`13`],[[[4,1,3,1],2,9],`5`],[[[2,2,2,2],1,0],`8`],[[[2,1,3,1,2,3],1,1],`13`],[[[1,3,4,2,2,3,3,2],1,6],`32`],[[[1,2,5,3,1,2,4,3,4],2,5],`19`],[[[1,6,4,3,6,4,4,2,1,6,2],3,6],`22`],[[[1,2,1,5,2,5,7,7,6,6,2,1,2],3,0],`16`],[[[6,7,2,4,9,7,7,1,10,3,4,3,9,5,6],1,1],`87`],[[[6,11,11,8,1,2,10,2,4,4,7,4,3,9,3,6,10],3,5],`43`],[[[11,11,14,7,11,3,8,6,7,3,8,15,13,14,10,8,1,15,4],3,5],`70`]],seed:1024,speed:`552129`},answers:{java:`import java.util.*;

class Solution {
    static int lastPhone(int[] minutes, int k, int coffee) {
        PriorityQueue<Long> free = new PriorityQueue<>();
        int[] done = new int[k];
        for (int i = 0; i < k; i++) free.offer((long) i);
        long latest = 0;
        for (int m : minutes) {
            long top = free.poll();
            int person = (int) (top % k);
            long ready = top / k + m;
            latest = Math.max(latest, ready);
            done[person]++;
            if (done[person] % 3 == 0) ready += coffee;
            free.offer(ready * k + person);
        }
        return (int) latest;
    }
}
`,pseudo:`function lastPhone(minutes, k, coffee)
    free = new min-heap
    done = new array of k times 0
    for i from 0 to k - 1
        free.add(i)
    latest = 0
    for each m in minutes
        top = free.pop()
        person = top % k
        ready = floor(top / k) + m
        latest = max(latest, ready)
        done[person] = done[person] + 1
        if done[person] % 3 == 0
            ready = ready + coffee
        free.add(ready * k + person)
    return latest`,python:`from prelude import *


def last_phone(minutes, k, coffee):
    free = []
    done = [0] * k
    for i in range(k):
        heappush(free, i)
    latest = 0
    for m in minutes:
        top = heappop(free)
        person = top % k
        ready = (top // k) + m
        latest = max(latest, ready)
        done[person] += 1
        if done[person] % 3 == 0:
            ready += coffee
        heappush(free, ready * k + person)
    return latest
`,cpp:`int lastPhone(vector<int>& minutes, int k, int coffee) {
    priority_queue<long long, vector<long long>, greater<long long>> free;
    vector<int> done(k);
    for (int i = 0; i < k; i++) free.push((long long) i);
    long long latest = 0;
    for (int m : minutes) {
        long long top = free.top();
        free.pop();
        int person = (int) (top % k);
        long long ready = top / k + m;
        latest = max(latest, ready);
        done[person]++;
        if (done[person] % 3 == 0) ready += coffee;
        free.push(ready * k + person);
    }
    return (int) latest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LastPhone(int[] minutes, int k, int coffee) {
        Heap free = new Heap();
        int[] done = new int[k];
        for (int i = 0; i < k; i++) free.Add((long) i);
        long latest = 0;
        foreach (int m in minutes) {
            long top = free.Pop()[0];
            int person = (int) (top % k);
            long ready = top / k + m;
            latest = Math.Max(latest, ready);
            done[person]++;
            if (done[person] % 3 == 0) ready += coffee;
            free.Add(ready * k + person);
        }
        return (int) latest;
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
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// A heap. The item with the smallest key is on top.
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

int lastPhone(int* minutes, int minutesSize, int k, int coffee) {
    Heap free = {0};
    int* done = calloc(k, sizeof(int));
    for (int i = 0; i < k; i++) heap_add(&free, (long long) i, 0, 0);
    long long latest = 0;
    for (int j = 0; j < minutesSize; j++) {
        int m = minutes[j];
        long long top = heap_pop(&free).key;
        int person = (int) (top % k);
        long long ready = top / k + m;
        latest = max(latest, ready);
        done[person]++;
        if (done[person] % 3 == 0) ready += coffee;
        heap_add(&free, ready * k + person, 0, 0);
    }
    return (int) latest;
}
`}},n2025:{question:"You stand below a staircase with `n` steps. With one jump, you go up 1, 2 or 3 steps. You must never make two jumps of the same size directly one after the other. Some steps are freshly painted, and you must not land on them: `wet` holds their numbers.\nReturn in how many ways you can land exactly on step n, modulo 1,000,000,007.",limits:`- 1 <= n <= 100,000
- 0 to 100,000 wet steps, with different numbers between 1 and n`,note:`There are three ways: 1 + 3, 3 + 1 and 1 + 2 + 1. The way 2 + 2 is not allowed.`,hints:[`Without the special rules: from which steps can you come to step i?`,`To follow the rule about jumps, you must also know the size of the last jump. So count the ways for each step and each last jump.`,`ways[i][j] = all ways to step i - j whose last jump was not j. On a wet step, all numbers are 0.`],solution:`It is not enough to know the number of ways to each step, because the next jump depends on the last one. So let ways[i][j] be the number of ways to stand on step i with a last jump of j steps. Before this jump, we stood on step i - j, and the jump before it had another size. So add up ways[i - j] for the other two sizes. The start is special: there is no last jump. We store it as jump size 0 with the value 1, which is different from every real jump. On a wet step, all values stay 0, so no way goes through it. The answer is the sum for step n. There are 3 × n values, and each one is a sum of at most four numbers. So time and memory are O(n).`,tests:{sig:`int waysUp(int n, int[] wet)`,tests:[[[4,[]],`3`],[[5,[3]],`2`],[[2,[]],`1`],[[4,[3]],`1`],[[6,[]],`8`],[[7,[4,7]],`0`],[[9,[2]],`14`],[[11,[]],`37`],[[13,[2]],`55`],[[15,[2,5,11]],`51`],[[17,[4,12,15]],`68`]],seed:1025,speed:`133762235`},answers:{java:`import java.util.*;

class Solution {
    static int waysUp(int n, int[] wet) {
        boolean[] painted = new boolean[n + 1];
        for (int w : wet) painted[w] = true;
        long[][] ways = new long[n + 1][4];
        ways[0][0] = 1;
        for (int i = 1; i <= n; i++) {
            if (painted[i]) continue;
            for (int j = 1; j <= 3 && j <= i; j++) {
                long sum = 0;
                for (int last = 0; last <= 3; last++) {
                    if (last != j) sum += ways[i - j][last];
                }
                ways[i][j] = sum % 1000000007;
            }
        }
        return (int) ((ways[n][0] + ways[n][1] + ways[n][2] + ways[n][3]) % 1000000007);
    }
}
`,pseudo:`function waysUp(n, wet)
    painted = new array of n + 1 times false
    for each w in wet
        painted[w] = true
    ways = new table of n + 1 by 4, all 0
    ways[0][0] = 1
    for i from 1 to n
        if painted[i]
            continue
        for j from 1 to 3
            if j > i
                break
            sum = 0
            for last from 0 to 3
                if last != j
                    sum = sum + ways[i - j][last]
            ways[i][j] = sum % 1000000007
    return (ways[n][0] + ways[n][1] + ways[n][2] + ways[n][3]) % 1000000007`,python:`from prelude import *


def ways_up(n, wet):
    painted = [False] * (n + 1)
    for w in wet:
        painted[w] = True
    ways = [[0] * 4 for _ in range(n + 1)]
    ways[0][0] = 1
    for i in range(1, n + 1):
        if painted[i]:
            continue
        for j in range(1, 4):
            if j > i:
                break
            total = 0
            for last in range(4):
                if last != j:
                    total += ways[i - j][last]
            ways[i][j] = total % 1000000007
    return (ways[n][0] + ways[n][1] + ways[n][2] + ways[n][3]) % 1000000007
`,cpp:`int waysUp(int n, vector<int>& wet) {
    vector<bool> painted(n + 1);
    for (int w : wet) painted[w] = true;
    vector<vector<long long>> ways(n + 1, vector<long long>(4));
    ways[0][0] = 1;
    for (int i = 1; i <= n; i++) {
        if (painted[i]) continue;
        for (int j = 1; j <= 3 && j <= i; j++) {
            long long sum = 0;
            for (int last = 0; last <= 3; last++) {
                if (last != j) sum += ways[i - j][last];
            }
            ways[i][j] = sum % 1000000007;
        }
    }
    return (int) ((ways[n][0] + ways[n][1] + ways[n][2] + ways[n][3]) % 1000000007);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysUp(int n, int[] wet) {
        bool[] painted = new bool[n + 1];
        foreach (int w in wet) painted[w] = true;
        long[][] ways = Enumerable.Range(0, n + 1).Select(_ => new long[4]).ToArray();
        ways[0][0] = 1;
        for (int i = 1; i <= n; i++) {
            if (painted[i]) continue;
            for (int j = 1; j <= 3 && j <= i; j++) {
                long sum = 0;
                for (int last = 0; last <= 3; last++) {
                    if (last != j) sum += ways[i - j][last];
                }
                ways[i][j] = sum % 1000000007;
            }
        }
        return (int) ((ways[n][0] + ways[n][1] + ways[n][2] + ways[n][3]) % 1000000007);
    }
}
`,c:`static long long** grid_long(int rows, int cols) {             // a table filled with 0
    long long** a = malloc(rows * sizeof(long long*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));
    return a;
}

int waysUp(int n, int* wet, int wetSize) {
    bool* painted = calloc(n + 1, sizeof(bool));
    for (int k = 0; k < wetSize; k++) {
        int w = wet[k];
        painted[w] = true;
    }
    long long** ways = grid_long(n + 1, 4);
    ways[0][0] = 1;
    for (int i = 1; i <= n; i++) {
        if (painted[i]) continue;
        for (int j = 1; j <= 3 && j <= i; j++) {
            long long sum = 0;
            for (int last = 0; last <= 3; last++) {
                if (last != j) sum += ways[i - j][last];
            }
            ways[i][j] = sum % 1000000007;
        }
    }
    return (int) ((ways[n][0] + ways[n][1] + ways[n][2] + ways[n][3]) % 1000000007);
}
`}},n2026:JSON.parse('{"question":"A town has `n` bus stops with the numbers 0 to n - 1. The bus line `[a, b, m]` goes between the stops a and b in both directions, and one ride takes m minutes.\\nA ticket is valid for `valid` minutes of riding, on as many buses as you like. Waiting doesn’t count. A ride must not be longer than the time that is left on your ticket. At any stop, you can throw your ticket away and buy a new one.\\nYou start at the stop 0 without a ticket. Return the smallest number of tickets that you need to reach the stop n - 1, or -1 if it is impossible.","limits":"- 2 to 5,000 stops, 0 to 20,000 bus lines\\n- 1 <= m, valid <= 10,000","note":"With one ticket, you reach the stop 1 after 5 minutes. The last ride takes 6 minutes, but only 4 are left. So you need a second ticket. In the second example, the ride to the stop 2 is too long for any ticket.","hints":["When you arrive at a stop, which two numbers describe your situation?","The number of tickets, and the used minutes of the last one. Is it better to have fewer tickets, or more minutes left?","Fewer tickets always win: you can buy one more and then have a fresh ticket, which is at least as good. So compare first the tickets and then the minutes, and use Dijkstra."],"solution":"At each stop, our situation is a pair: the tickets bought so far, and the minutes used on the last one. Which pair is better? With the same number of tickets, fewer used minutes are better. And one ticket less is always at least as good, because we can buy a fresh one and are then in the best possible situation with the larger number. So the pairs have a clear order, and one best pair for each stop is enough. That is exactly what Dijkstra needs. For a ride of m minutes: if it fits on the ticket, add m to the used minutes. If not, but m is at most `valid`, buy a ticket and set the used minutes to m. We pack a pair into one number: tickets × (valid + 1) + used minutes. The start is the pair \\"0 tickets, everything used\\", so the first ride always buys a ticket. For e lines, the time is O(e log e), and the memory is O(n + e).","tests":{"sig":"int fewestTickets(int n, int[][] lines, int valid)","tests":[[[4,[[0,1,5],[1,3,6],[0,2,4],[2,1,3]],9],"2"],[[3,[[0,1,2],[1,2,8]],7],"-1"],[[2,[[0,1,5],[0,1,3],[0,1,7],[0,1,6],[1,0,7],[0,1,5]],10],"1"],[[4,[[0,1,2],[1,2,2],[2,3,7],[0,1,6],[0,1,2],[3,2,6]],7],"2"],[[3,[[0,1,2],[1,2,4],[0,2,3],[1,0,5]],11],"1"],[[6,[[0,1,5],[1,2,5],[2,3,2],[3,4,2],[4,5,7]],8],"4"],[[2,[[0,1,1],[1,0,4],[1,0,5],[1,0,2],[0,1,6]],12],"1"],[[4,[[0,1,2],[1,2,3],[2,3,6],[3,1,4],[0,3,5],[2,0,4],[1,0,7]],8],"1"],[[3,[[0,1,2],[1,2,2],[2,1,4],[1,2,6],[1,0,2],[1,0,3]],11],"1"],[[7,[[0,1,7],[1,2,6],[2,3,6],[3,4,4],[4,5,2],[5,6,3]],12],"3"],[[7,[[0,1,5],[1,2,2],[2,3,3],[3,4,6],[4,5,6],[5,6,1]],8],"4"]],"seed":1026,"speed":"137"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int fewestTickets(int n, int[][] lines, int valid) {\\n        int m = lines.length;\\n        int[] first = new int[n], other = new int[2 * m];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = lines[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        long base = valid + 1;\\n        long[] best = new long[n];\\n        for (int i = 0; i < n; i++) best[i] = Long.MAX_VALUE;\\n        best[0] = valid;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        heap.offer(best[0] * n);\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int stop = (int) (top % n);\\n            long now = top / n;\\n            if (now > best[stop]) continue;\\n            if (stop == n - 1) return (int) (now / base);\\n            for (int e = first[stop]; e >= 0; e = other[e]) {\\n                int ride = lines[e / 2][2], to = lines[e / 2][1 - e % 2];\\n                if (ride > valid) continue;\\n                long then = now + ride;\\n                if (now % base + ride > valid) then = (now / base + 1) * base + ride;\\n                if (then < best[to]) {\\n                    best[to] = then;\\n                    heap.offer(then * n + to);\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n}\\n","pseudo":"function fewestTickets(n, lines, valid)\\n    m = length(lines)\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n    for e from 0 to 2 * m - 1\\n        from = lines[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    base = valid + 1\\n    best = new array of n times 0\\n    for i from 0 to n - 1\\n        best[i] = infinity\\n    best[0] = valid\\n    heap = new min-heap\\n    heap.add(best[0] * n)\\n    while heap is not empty\\n        top = heap.pop()\\n        stop = top % n\\n        now = floor(top / n)\\n        if now > best[stop]\\n            continue\\n        if stop == n - 1\\n            return floor(now / base)\\n        e = first[stop]\\n        while e >= 0\\n            ride = lines[floor(e / 2)][2]\\n            to = lines[floor(e / 2)][1 - e % 2]\\n            if ride > valid\\n                e = other[e]\\n                continue\\n            then = now + ride\\n            if now % base + ride > valid\\n                then = (floor(now / base) + 1) * base + ride\\n            if then < best[to]\\n                best[to] = then\\n                heap.add(then * n + to)\\n            e = other[e]\\n    return -1","python":"from prelude import *\\n\\n\\ndef fewest_tickets(n, lines, valid):\\n    m = len(lines)\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    for i in range(n):\\n        first[i] = -1\\n    for e in range(2 * m):\\n        from_ = lines[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    base = valid + 1\\n    best = [0] * n\\n    for i in range(n):\\n        best[i] = float(\\"inf\\")\\n    best[0] = valid\\n    heap = []\\n    heappush(heap, best[0] * n)\\n    while heap:\\n        top = heappop(heap)\\n        stop = top % n\\n        now = top // n\\n        if now > best[stop]:\\n            continue\\n        if stop == n - 1:\\n            return now // base\\n        e = first[stop]\\n        while e >= 0:\\n            ride = lines[e // 2][2]\\n            to = lines[e // 2][1 - e % 2]\\n            if ride > valid:\\n                e = other[e]\\n                continue\\n            then = now + ride\\n            if now % base + ride > valid:\\n                then = ((now // base) + 1) * base + ride\\n            if then < best[to]:\\n                best[to] = then\\n                heappush(heap, then * n + to)\\n            e = other[e]\\n    return -1\\n","cpp":"int fewestTickets(int n, vector<vector<int>>& lines, int valid) {\\n    int m = (int) lines.size();\\n    vector<int> first(n), other(2 * m);\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = lines[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    long long base = valid + 1;\\n    vector<long long> best(n);\\n    for (int i = 0; i < n; i++) best[i] = LLONG_MAX;\\n    best[0] = valid;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    heap.push(best[0] * n);\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int stop = (int) (top % n);\\n        long long now = top / n;\\n        if (now > best[stop]) continue;\\n        if (stop == n - 1) return (int) (now / base);\\n        for (int e = first[stop]; e >= 0; e = other[e]) {\\n            int ride = lines[e / 2][2], to = lines[e / 2][1 - e % 2];\\n            if (ride > valid) continue;\\n            long long then = now + ride;\\n            if (now % base + ride > valid) then = (now / base + 1) * base + ride;\\n            if (then < best[to]) {\\n                best[to] = then;\\n                heap.push(then * n + to);\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int FewestTickets(int n, int[][] lines, int valid) {\\n        int m = lines.Length;\\n        int[] first = new int[n], other = new int[2 * m];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = lines[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        long base_ = valid + 1;\\n        long[] best = new long[n];\\n        for (int i = 0; i < n; i++) best[i] = long.MaxValue;\\n        best[0] = valid;\\n        Heap heap = new Heap();\\n        heap.Add(best[0] * n);\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int stop = (int) (top % n);\\n            long now = top / n;\\n            if (now > best[stop]) continue;\\n            if (stop == n - 1) return (int) (now / base_);\\n            for (int e = first[stop]; e >= 0; e = other[e]) {\\n                int ride = lines[e / 2][2], to = lines[e / 2][1 - e % 2];\\n                if (ride > valid) continue;\\n                long then = now + ride;\\n                if (now % base_ + ride > valid) then = (now / base_ + 1) * base_ + ride;\\n                if (then < best[to]) {\\n                    best[to] = then;\\n                    heap.Add(then * n + to);\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint fewestTickets(int n, int** lines, int linesSize, int* linesColSize, int valid) {\\n    int m = linesSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = lines[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    long long base = valid + 1;\\n    long long* best = calloc(n, sizeof(long long));\\n    for (int i = 0; i < n; i++) best[i] = LLONG_MAX;\\n    best[0] = valid;\\n    Heap heap = {0};\\n    heap_add(&heap, best[0] * n, 0, 0);\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int stop = (int) (top % n);\\n        long long now = top / n;\\n        if (now > best[stop]) continue;\\n        if (stop == n - 1) return (int) (now / base);\\n        for (int e = first[stop]; e >= 0; e = other[e]) {\\n            int ride = lines[e / 2][2], to = lines[e / 2][1 - e % 2];\\n            if (ride > valid) continue;\\n            long long then = now + ride;\\n            if (now % base + ride > valid) then = (now / base + 1) * base + ride;\\n            if (then < best[to]) {\\n                best[to] = then;\\n                heap_add(&heap, then * n + to, 0, 0);\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n"}}'),n2027:{question:"Some friends want to meet. `busy` holds the times of all friends together: `[from, to]` means that somebody has no time from the minute `from` to the minute `to`. The day begins at the minute 0 and ends at the minute `day`.\nReturn `[start, end]`, the longest time when all friends are free. If there are several longest times, return the first one. If there is no free time, return an empty list.",limits:`- 0 to 50,000 times
- 0 <= from < to <= day <= 1,000,000,000 and day >= 1`,note:`All friends are free from 0 to 1, from 2 to 4 and from 9 to 12. The last one is the longest.`,hints:[`It is not important which friend is busy. When does a free time begin?`,`Sort the times by their start. Keep the latest end that you have seen so far.`,`If the next busy time starts after this end, there is a gap. Don’t forget the time after the last one.`],solution:`We don’t need to know who is busy. Sort all busy times by their start, and keep one number: until when somebody is busy. It begins with 0. If the next busy time starts later than this number, all friends are free in between. Compare this gap with the longest one, and change it only if the new gap is really longer, so that the first one wins. Then move the number to the later one of the two ends. At the end, there is one more possible gap until the end of the day. The sorting takes O(n log n) time. Apart from it, we need O(1) memory.`,tests:{sig:`int[] longestFree(int[][] busy, int day)`,tests:[[[[[4,6],[1,2],[5,9]],12],`[9,12]`],[[[[0,7]],7],`[]`],[[[[4,5]],5],`[0,4]`],[[[[7,9],[4,5]],11],`[0,4]`],[[[[3,8],[16,17],[11,12]],17],`[12,16]`],[[[[18,20],[18,19],[10,11]],20],`[0,10]`],[[[[1,3],[12,17],[17,19],[19,22]],26],`[3,12]`],[[[[27,29],[29,30],[6,11],[2,6],[22,23]],32],`[11,22]`],[[[[5,9],[36,38],[16,19],[6,7],[26,30],[16,18]],38],`[9,16]`],[[[[41,44],[19,22],[27,31],[38,43],[32,33],[5,9],[35,39]],44],`[9,19]`],[[[[11,14],[43,48],[26,28],[44,46],[38,39],[34,38],[24,25],[4,6]],50],`[14,24]`]],seed:1027,speed:`[546252171,546398860]`},answers:{java:`import java.util.*;

class Solution {
    static int[] longestFree(int[][] busy, int day) {
        Arrays.sort(busy, (a, b) -> Integer.compare(a[0], b[0]));
        int until = 0, start = 0, end = 0;
        for (int[] b : busy) {
            if (b[0] - until > end - start) {
                start = until;
                end = b[0];
            }
            until = Math.max(until, b[1]);
        }
        if (day - until > end - start) {
            start = until;
            end = day;
        }
        if (start == end) return new int[0];
        return new int[]{start, end};
    }
}
`,pseudo:`function longestFree(busy, day)
    sort busy by item[0]
    until = 0
    start = 0
    end = 0
    for each b in busy
        if b[0] - until > end - start
            start = until
            end = b[0]
        until = max(until, b[1])
    if day - until > end - start
        start = until
        end = day
    if start == end
        return []
    return [start, end]`,python:`from prelude import *


def longest_free(busy, day):
    busy.sort(key=lambda item: item[0])
    until = 0
    start = 0
    end = 0
    for b in busy:
        if b[0] - until > end - start:
            start = until
            end = b[0]
        until = max(until, b[1])
    if day - until > end - start:
        start = until
        end = day
    if start == end:
        return []
    return [start, end]
`,cpp:`vector<int> longestFree(vector<vector<int>>& busy, int day) {
    sort(busy.begin(), busy.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int until = 0, start = 0, end = 0;
    for (auto& b : busy) {
        if (b[0] - until > end - start) {
            start = until;
            end = b[0];
        }
        until = max(until, b[1]);
    }
    if (day - until > end - start) {
        start = until;
        end = day;
    }
    if (start == end) return vector<int>(0);
    return {start, end};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] LongestFree(int[][] busy, int day) {
        Array.Sort(busy, (a, b) => a[0].CompareTo(b[0]));
        int until = 0, start = 0, end = 0;
        foreach (int[] b in busy) {
            if (b[0] - until > end - start) {
                start = until;
                end = b[0];
            }
            until = Math.Max(until, b[1]);
        }
        if (day - until > end - start) {
            start = until;
            end = day;
        }
        if (start == end) return new int[0];
        return new int[] {start, end};
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int* longestFree(int** busy, int busySize, int* busyColSize, int day, int* returnSize) {
    qsort(busy, busySize, sizeof(int*), by_first);
    int until = 0, start = 0, end = 0;
    for (int i = 0; i < busySize; i++) {
        int* b = busy[i];
        if (b[0] - until > end - start) {
            start = until;
            end = b[0];
        }
        until = max(until, b[1]);
    }
    if (day - until > end - start) {
        start = until;
        end = day;
    }
    if (start == end) return calloc(0, sizeof(int));
    int* pair = malloc(2 * sizeof(int));
    pair[0] = start;
    pair[1] = end;
    *returnSize = 2;
    return pair;
}
`}},n2028:{question:"Players stand in a row, and `skill[i]` is the skill of player i. A team is a group of players who stand next to each other. A team has a clear star if one player has at least twice the skill of every other player in the team. A team of one player always has a clear star.\nReturn the number of teams with a clear star.",limits:`- 1 to 100,000 players
- 1 <= skill[i] <= 1,000,000,000`,note:`All three teams of one player count. The teams 2, 4 and 4, 1 and 2, 4, 1 have the star 4. In the second example, only the teams of one player count.`,hints:[`A team has at most one clear star. So count for each player the teams in which this player is the star.`,`For player i, how far can the team grow to the left? Until the first player with more than half of the skill of i. The same is true on the right.`,`To find this player quickly, keep a stack with falling skills. All candidates are in this stack, and it is sorted, so you can use binary search in it.`],solution:`Two players can’t both have at least twice the skill of the other. So we can count for each player i the teams where i is the star, and add up. The team can grow to the left until it meets a player with 2 × skill > skill[i]. The same is true on the right. If there are a possible left ends and b possible right ends, there are a × b teams. How do we find the nearest such player on the left? Go from left to right with a stack that holds only players without a stronger or equal player behind them. If somebody has more than half of the skill, then the nearest such person is always in this stack: a player is thrown out only by a later and at least equally strong one. The skills in the stack are falling, so binary search finds the last one with 2 × skill > skill[i]. Do the search before player i throws others out. For the right side, do the same from the other end. Time O(n log n), memory O(n).`,tests:{sig:`long clearStars(int[] skill)`,tests:[[[[2,4,1]],`6`],[[[3,3,5]],`3`],[[[2,8]],`3`],[[[1,3,16,8]],`10`],[[[8,16,4,4,1,3]],`17`],[[[3,1,2,9,1,4,1]],`27`],[[[2,5,4,8,2,4,9,8,5]],`18`],[[[4,9,4,4,8,3,2,1,2,3,2]],`38`],[[[3,9,5,16,4,5,9,2,4,16,2,3,5]],`33`],[[[1,8,4,2,2,1,3,1,16,1,1,5,8,2,4]],`102`],[[[3,3,1,16,2,1,4,3,5,5,1,4,16,16,9,1,1]],`68`]],seed:1028,speed:`3991142`},answers:{java:`import java.util.*;

class Solution {
    static long clearStars(int[] skill) {
        int n = skill.length;
        int[] left = new int[n], stack = new int[n + 1];
        int size = 0;
        for (int i = 0; i < n; i++) {
            int found = search(skill, stack, size, skill[i]);
            left[i] = i;
            if (found > 0) left[i] = i - stack[found - 1] - 1;
            while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
            stack[size] = i;
            size++;
        }
        size = 0;
        long teams = 0;
        for (int i = n - 1; i >= 0; i--) {
            int found = search(skill, stack, size, skill[i]);
            long right = n - 1 - i;
            if (found > 0) right = stack[found - 1] - i - 1;
            teams += (left[i] + 1) * (right + 1);
            while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
            stack[size] = i;
            size++;
        }
        return teams;
    }

    static int search(int[] skill, int[] stack, int size, int mine) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (2L * skill[stack[mid]] > mine) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
`,pseudo:`function clearStars(skill)
    n = length(skill)
    left = new array of n times 0
    stack = new array of n + 1 times 0
    size = 0
    for i from 0 to n - 1
        found = search(skill, stack, size, skill[i])
        left[i] = i
        if found > 0
            left[i] = i - stack[found - 1] - 1
        while size > 0 and skill[stack[size - 1]] <= skill[i]
            size = size - 1
        stack[size] = i
        size = size + 1
    size = 0
    teams = 0
    for i from n - 1 down to 0
        found = search(skill, stack, size, skill[i])
        right = n - 1 - i
        if found > 0
            right = stack[found - 1] - i - 1
        teams = teams + (left[i] + 1) * (right + 1)
        while size > 0 and skill[stack[size - 1]] <= skill[i]
            size = size - 1
        stack[size] = i
        size = size + 1
    return teams

function search(skill, stack, size, mine)
    lo = 0
    hi = size
    while lo < hi
        mid = floor((lo + hi) / 2)
        if 2 * skill[stack[mid]] > mine
            lo = mid + 1
        else
            hi = mid
    return lo`,python:`from prelude import *


def clear_stars(skill):
    n = len(skill)
    left = [0] * n
    stack = [0] * (n + 1)
    size = 0
    for i in range(n):
        found = search(skill, stack, size, skill[i])
        left[i] = i
        if found > 0:
            left[i] = i - stack[found - 1] - 1
        while size > 0 and skill[stack[size - 1]] <= skill[i]:
            size -= 1
        stack[size] = i
        size += 1
    size = 0
    teams = 0
    for i in range(n - 1, -1, -1):
        found = search(skill, stack, size, skill[i])
        right = n - 1 - i
        if found > 0:
            right = stack[found - 1] - i - 1
        teams += (left[i] + 1) * (right + 1)
        while size > 0 and skill[stack[size - 1]] <= skill[i]:
            size -= 1
        stack[size] = i
        size += 1
    return teams


def search(skill, stack, size, mine):
    lo = 0
    hi = size
    while lo < hi:
        mid = (lo + hi) // 2
        if 2 * skill[stack[mid]] > mine:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,cpp:`int search(vector<int>& skill, vector<int>& stack, int size, int mine) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (2LL * skill[stack[mid]] > mine) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long clearStars(vector<int>& skill) {
    int n = (int) skill.size();
    vector<int> left(n), stack(n + 1);
    int size = 0;
    for (int i = 0; i < n; i++) {
        int found = search(skill, stack, size, skill[i]);
        left[i] = i;
        if (found > 0) left[i] = i - stack[found - 1] - 1;
        while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
        stack[size] = i;
        size++;
    }
    size = 0;
    long long teams = 0;
    for (int i = n - 1; i >= 0; i--) {
        int found = search(skill, stack, size, skill[i]);
        long long right = n - 1 - i;
        if (found > 0) right = stack[found - 1] - i - 1;
        teams += (left[i] + 1) * (right + 1);
        while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
        stack[size] = i;
        size++;
    }
    return teams;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long ClearStars(int[] skill) {
        int n = skill.Length;
        int[] left = new int[n], stack = new int[n + 1];
        int size = 0;
        for (int i = 0; i < n; i++) {
            int found = Search(skill, stack, size, skill[i]);
            left[i] = i;
            if (found > 0) left[i] = i - stack[found - 1] - 1;
            while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
            stack[size] = i;
            size++;
        }
        size = 0;
        long teams = 0;
        for (int i = n - 1; i >= 0; i--) {
            int found = Search(skill, stack, size, skill[i]);
            long right = n - 1 - i;
            if (found > 0) right = stack[found - 1] - i - 1;
            teams += (left[i] + 1) * (right + 1);
            while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
            stack[size] = i;
            size++;
        }
        return teams;
    }

    static int Search(int[] skill, int[] stack, int size, int mine) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (2L * skill[stack[mid]] > mine) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
`,c:`static int search(int* skill, int* stack, int size, int mine) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (2LL * skill[stack[mid]] > mine) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long clearStars(int* skill, int skillSize) {
    int n = skillSize;
    int* left = calloc(n, sizeof(int));
    int* stack = calloc(n + 1, sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        int found = search(skill, stack, size, skill[i]);
        left[i] = i;
        if (found > 0) left[i] = i - stack[found - 1] - 1;
        while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
        stack[size] = i;
        size++;
    }
    size = 0;
    long long teams = 0;
    for (int i = n - 1; i >= 0; i--) {
        int found = search(skill, stack, size, skill[i]);
        long long right = n - 1 - i;
        if (found > 0) right = stack[found - 1] - i - 1;
        teams += (left[i] + 1) * (right + 1);
        while (size > 0 && skill[stack[size - 1]] <= skill[i]) size--;
        stack[size] = i;
        size++;
    }
    return teams;
}
`}},n2029:{question:"Two children share an old family tree. Each node of the binary tree `root` has a number: how many photos hang there. They cut exactly one link between a node and its child. One child gets the part below the cut, and the other one gets the rest.\nReturn the smallest possible difference between the photos of the two children.",limits:`- 2 to 50,000 nodes
- 0 <= value <= 10,000`,note:`There are 15 photos. The part with 5 and 1 has 6, and the rest has 9, so the difference is 3. No other cut is better.`,hints:[`If you cut above a node, one child gets everything below. What is the sum of the other part?`,`It is the total sum minus the part below. So you need the sum of each part of the tree.`,`First add up the whole tree. Then walk again: each node returns its sum, and there you check |total - 2 × sum|.`],solution:`A cut divides the tree into the part below a node, with the sum s, and the rest, with the sum total - s. The difference is |total - 2 × s|. So we need the total and the sum below each node. The first walk adds up everything. In the second walk, each call returns the sum of its part to the node above. Before it returns, it compares the difference with the best one. The whole tree itself is not a cut, so we call the walk only for the children of the root. Each node is visited twice, so the time is O(n). The memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int fairCut(TreeNode root)`,tests:[[[[`4`,`2`,`5`,`null`,`3`,`1`]],`3`],[[[`7`,`7`]],`0`],[[[`0`,`2`]],`2`],[[[`1`,`3`,`3`,`2`]],`1`],[[[`4`,`4`,`null`,`1`,`null`,`1`,`null`,`3`,`null`,`null`,`2`]],`1`],[[[`5`,`null`,`5`,`null`,`3`,`4`,`null`,`3`,`null`,`2`,`null`,`0`]],`2`],[[[`3`,`null`,`1`,`null`,`6`,`2`,`null`,`2`,`2`,`3`,`6`,`4`]],`7`],[[[`6`,`null`,`7`,`null`,`5`,`null`,`5`,`5`,`3`,`8`,`null`,`6`,`7`,`8`,`null`,`null`,`null`,`8`]],`20`],[[[`2`,`10`,`1`,`5`,`1`,`9`,`null`,`3`,`null`,`5`,`null`,`8`,`null`,`0`,`8`,`7`,`null`,`null`,`null`,`2`]],`21`],[[[`1`,`null`,`9`,`10`,`null`,`null`,`10`,`null`,`3`,`0`,`3`,`1`,`1`,`11`,`9`,`11`,`1`,`2`,`12`]],`24`],[[`7.12.7.6.10.null.null.13.11.6.10.12.null.null.1.null.null.14.9.null.4.null.4.7.null.null.null.null.1`.split(`.`)],`22`]],seed:1029,speed:`38062928`},answers:{java:`import java.util.*;

class Solution {
    static int fairCut(TreeNode root) {
        int[] best = {0};
        int total = walk(root, 0, best);
        best[0] = Integer.MAX_VALUE;
        walk(root.left, total, best);
        walk(root.right, total, best);
        return best[0];
    }

    static int walk(TreeNode node, int total, int[] best) {
        if (node == null) return 0;
        int sum = node.val + walk(node.left, total, best) + walk(node.right, total, best);
        best[0] = Math.min(best[0], Math.abs(total - 2 * sum));
        return sum;
    }
}
`,pseudo:`function fairCut(root)
    best = [0]
    total = walk(root, 0, best)
    best[0] = infinity
    walk(root.left, total, best)
    walk(root.right, total, best)
    return best[0]

function walk(node, total, best)
    if node is none
        return 0
    sum = node.val + walk(node.left, total, best) + walk(node.right, total, best)
    best[0] = min(best[0], abs(total - 2 * sum))
    return sum`,python:`from prelude import *


def fair_cut(root):
    best = [0]
    total = walk(root, 0, best)
    best[0] = float("inf")
    walk(root.left, total, best)
    walk(root.right, total, best)
    return best[0]


def walk(node, total, best):
    if node is None:
        return 0
    sum_ = node.val + walk(node.left, total, best) + walk(node.right, total, best)
    best[0] = min(best[0], abs(total - 2 * sum_))
    return sum_
`,cpp:`int walk(TreeNode* node, int total, int& best) {
    if (node == nullptr) return 0;
    int sum = node->val + walk(node->left, total, best) + walk(node->right, total, best);
    best = min(best, abs(total - 2 * sum));
    return sum;
}

int fairCut(TreeNode* root) {
    int best = 0;
    int total = walk(root, 0, best);
    best = INT_MAX;
    walk(root->left, total, best);
    walk(root->right, total, best);
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FairCut(TreeNode root) {
        int best = 0;
        int total = Walk(root, 0, ref best);
        best = int.MaxValue;
        Walk(root.left, total, ref best);
        Walk(root.right, total, ref best);
        return best;
    }

    static int Walk(TreeNode node, int total, ref int best) {
        if (node == null) return 0;
        int sum = node.val + Walk(node.left, total, ref best) + Walk(node.right, total, ref best);
        best = Math.Min(best, Math.Abs(total - 2 * sum));
        return sum;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int walk(struct TreeNode* node, int total, int* best) {
    if (node == NULL) return 0;
    int sum = node->val + walk(node->left, total, best) + walk(node->right, total, best);
    *best = min(*best, abs(total - 2 * sum));
    return sum;
}

int fairCut(struct TreeNode* root) {
    int best = 0;
    int total = walk(root, 0, &best);
    best = INT_MAX;
    walk(root->left, total, &best);
    walk(root->right, total, &best);
    return best;
}
`}},n2030:{question:`At night, each building shows a number with its lamps, written with ones and zeros. A one is a lamp that is on. For example, 5 is 101, so two lamps are on.
Return the number of pairs of buildings that have the same number of lamps on.`,limits:`- 1 to 100,000 buildings
- 0 <= number[i] <= 1,000,000,000`,note:`The numbers 5, 3 and 6 have two lamps on. They make three pairs: 5 with 3, 5 with 6 and 3 with 6.`,hints:[`How do you count the ones of a number? Look at the last digit, and then divide by 2.`,`You don’t have to compare all pairs. How many different counts are possible?`,`At most 30. Keep a counter for each. A new building makes a pair with each earlier building in the same group.`],solution:`The last bit of a number is the remainder after dividing by 2. So add this remainder and halve the number until it is 0. That takes at most 30 steps. Numbers up to a billion have between 0 and 30 ones, so a list with 31 counters is enough. When a building comes, it makes a pair with each building that came before it and has the same count. So add the counter to the answer, and then make the counter 1 larger. The time is O(30 × n), which is O(n), and the memory is O(1). The number of pairs can be large, so use a 64-bit number.`,tests:{sig:`long samePairs(int[] number)`,tests:[[[[5,3,7,8,6]],`3`],[[[0,1]],`0`],[[[2]],`0`],[[[1,1,2]],`3`],[[[1,4,3,1,0]],`3`],[[[0,0,1,0,5,2]],`4`],[[[6,0,0,3,4,0,2,5]],`7`],[[[5,3,6,5,5,2,7,2,6,5]],`22`],[[[9,9,2,0,5,1,2,9,10,1,7,6]],`21`],[[[5,12,9,3,0,7,6,7,3,1,8,3,2,4]],`28`],[[[15,4,6,14,2,1,14,3,14,12,15,3,15,2,8,13]],`25`]],seed:1030,speed:`522001209`},answers:{java:`import java.util.*;

class Solution {
    static long samePairs(int[] number) {
        int[] seen = new int[32];
        long pairs = 0;
        for (int x : number) {
            int lamps = 0, rest = x;
            while (rest > 0) {
                lamps += rest % 2;
                rest /= 2;
            }
            pairs += seen[lamps];
            seen[lamps]++;
        }
        return pairs;
    }
}
`,pseudo:`function samePairs(number)
    seen = new array of 32 times 0
    pairs = 0
    for each x in number
        lamps = 0
        rest = x
        while rest > 0
            lamps = lamps + rest % 2
            rest = floor(rest / 2)
        pairs = pairs + seen[lamps]
        seen[lamps] = seen[lamps] + 1
    return pairs`,python:`from prelude import *


def same_pairs(number):
    seen = [0] * 32
    pairs = 0
    for x in number:
        lamps = 0
        rest = x
        while rest > 0:
            lamps += rest % 2
            rest = rest // 2
        pairs += seen[lamps]
        seen[lamps] += 1
    return pairs
`,cpp:`long long samePairs(vector<int>& number) {
    vector<int> seen(32);
    long long pairs = 0;
    for (int x : number) {
        int lamps = 0, rest = x;
        while (rest > 0) {
            lamps += rest % 2;
            rest /= 2;
        }
        pairs += seen[lamps];
        seen[lamps]++;
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SamePairs(int[] number) {
        int[] seen = new int[32];
        long pairs = 0;
        foreach (int x in number) {
            int lamps = 0, rest = x;
            while (rest > 0) {
                lamps += rest % 2;
                rest /= 2;
            }
            pairs += seen[lamps];
            seen[lamps]++;
        }
        return pairs;
    }
}
`,c:`long long samePairs(int* number, int numberSize) {
    int* seen = calloc(32, sizeof(int));
    long long pairs = 0;
    for (int i = 0; i < numberSize; i++) {
        int x = number[i];
        int lamps = 0, rest = x;
        while (rest > 0) {
            lamps += rest % 2;
            rest /= 2;
        }
        pairs += seen[lamps];
        seen[lamps]++;
    }
    return pairs;
}
`}}};export{e as default};