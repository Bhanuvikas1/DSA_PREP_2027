var e={n1451:{question:`Several machines give numbers to parcels: 1, 2, 3 and so on. Each machine keeps a list of its own numbers, from small to large. A number can be in the lists of several machines. But some numbers were forgotten.
Return the smallest number from 1 on that is in no list. The lists can be long, so stop as soon as you know the answer.`,limits:`- 1 to 1,000 lists, together up to 100,000 numbers from 1 to 1,000,000
- each list goes up strictly, and it can be empty`,note:`1, 2, 3 and 4 are there. The next number in the lists is 6, so the 5 is missing.`,hints:[`If you could read all lists as one sorted list, how would you find the hole?`,`The next number of the big list is always at the front of one of the lists.`,`Keep the fronts in a heap. If the smallest front is larger than the number that you expect, you have found the hole.`],solution:`Read all lists together as one sorted list. A heap holds the front number of each list. Take out the smallest one. If it is larger than the number that you expect, the expected number is missing, so return it. If it is equal, expect the next number. If it is smaller, it is a copy, so go on. After each step, put the next number of the same list into the heap. With k lists and n numbers, the time is O(n log k), and the memory is O(k).`,tests:{sig:`int firstHole(int[][] lists)`,tests:[[[[[1,4,6],[2,3,4],[7]]],`5`],[[[[2,3],[]]],`1`],[[[[],[1]]],`2`],[[[[1,2],[2,3]]],`4`],[[[[1,2,3,4,5]]],`6`],[[[[1],[3],[2,4],[5,6]]],`7`],[[[[1,7],[3,7],[4,5,6,8],[1,2]]],`9`],[[[[1,2,4,5,8,9],[3,5,7,10]]],`6`],[[[[1,2,3,4,5,6,7,8,9,10,11,12]]],`13`],[[[[1,2,3,4,5,6,7,8,9,10,11,12,13,14]]],`15`],[[[[1,2,3,4,6,7,8,9,10,11,12,13,14,16]]],`5`]],seed:451,speed:`49995`},answers:{java:`import java.util.*;

class Solution {
    static int firstHole(int[][] lists) {
        PriorityQueue<int[]> fronts = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < lists.length; i++)
            if (lists[i].length > 0) fronts.offer(new int[]{lists[i][0], i, 0});
        int expected = 1;
        while (!fronts.isEmpty()) {
            int[] top = fronts.poll();
            int value = top[0], list = top[1], next = top[2] + 1;
            if (value > expected) return expected;
            if (value == expected) expected++;
            if (next < lists[list].length) fronts.offer(new int[]{lists[list][next], list, next});
        }
        return expected;
    }
}
`,pseudo:`function firstHole(lists)
    fronts = new heap, smallest item[0] on top
    for i from 0 to length(lists) - 1
        if length(lists[i]) > 0
            fronts.add([lists[i][0], i, 0])
    expected = 1
    while fronts is not empty
        top = fronts.pop()
        value = top[0]
        list = top[1]
        next = top[2] + 1
        if value > expected
            return expected
        if value == expected
            expected = expected + 1
        if next < length(lists[list])
            fronts.add([lists[list][next], list, next])
    return expected`,python:`from prelude import *


def first_hole(lists):
    fronts = []
    for i in range(len(lists)):
        if len(lists[i]) > 0:
            heappush(fronts, (lists[i][0], i, 0))
    expected = 1
    while fronts:
        top = heappop(fronts)
        value = top[0]
        list_ = top[1]
        next_ = top[2] + 1
        if value > expected:
            return expected
        if value == expected:
            expected += 1
        if next_ < len(lists[list_]):
            heappush(fronts, (lists[list_][next_], list_, next_))
    return expected
`,cpp:`int firstHole(vector<vector<int>>& lists) {
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> fronts;
    for (int i = 0; i < (int) lists.size(); i++)
        if ((int) lists[i].size() > 0) fronts.push({lists[i][0], i, 0});
    int expected = 1;
    while (!fronts.empty()) {
        vector<int> top = fronts.top();
        fronts.pop();
        int value = top[0], list = top[1], next = top[2] + 1;
        if (value > expected) return expected;
        if (value == expected) expected++;
        if (next < (int) lists[list].size()) fronts.push({lists[list][next], list, next});
    }
    return expected;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstHole(int[][] lists) {
        Heap fronts = new Heap();
        for (int i = 0; i < lists.Length; i++)
            if (lists[i].Length > 0) fronts.Add(lists[i][0], i, 0);
        int expected = 1;
        while (fronts.Count > 0) {
            long[] top = fronts.Pop();
            int value = (int) top[0], list = (int) top[1], next = (int) (top[2] + 1);
            if (value > expected) return expected;
            if (value == expected) expected++;
            if (next < lists[list].Length) fronts.Add(lists[list][next], list, next);
        }
        return expected;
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

int firstHole(int** lists, int listsSize, int* listsColSize) {
    Heap fronts = {0};
    for (int i = 0; i < listsSize; i++)
        if (listsColSize[i] > 0) heap_add(&fronts, lists[i][0], i, 0);
    int expected = 1;
    while (fronts.size > 0) {
        Item top = heap_pop(&fronts);
        int value = top.key, list = top.a, next = top.b + 1;
        if (value > expected) return expected;
        if (value == expected) expected++;
        if (next < listsColSize[list]) heap_add(&fronts, lists[list][next], list, next);
    }
    return expected;
}
`}},n1452:{question:"Friends made photos on a trip. `times[i]` holds the times of the photos of friend i, from early to late. No two photos have the same time. Now all photos are put into one album, sorted by time.\nReturn the largest number of photos in a row in this album that were made by the same friend.",limits:`- 1 to 1,000 friends, together 1 to 100,000 photos
- times from 1 to 1,000,000`,note:`The friends in the order of the album are 0, 0, 1, 0, 1, 1, 1, 2. Friend 1 made three photos in a row.`,hints:[`You need the friends in the order of time. Which photo can be the next one?`,`Only the first unused photo of each friend. Keep these in a heap, together with the number of the friend.`,`Remember who made the last photo, and count how long the row is.`],solution:`Merge the lists. A heap holds the first unused photo of each friend: its time, the friend, and its place in the list. Take out the earliest one. If it is from the same friend as the photo before, the row grows by 1. If not, a new row begins with 1. Keep the largest row. Then put the next photo of this friend into the heap. Time O(n log k) for n photos and k friends, memory O(k).`,tests:{sig:`int longestRow(int[][] times)`,tests:[[[[[2,3,9],[5,11,12,14],[20]]],`3`],[[[[7]]],`1`],[[[[1]]],`1`],[[[[4,5,9]]],`3`],[[[[14,15,21,23,25]]],`5`],[[[[11,21],[14],[16,17,29]]],`2`],[[[[4,21],[6,36],[8,22,23,32]]],`3`],[[[[13,38],[14,16,19,20,22,26,33,43]]],`7`],[[[[2,25,38,47,51],[12,23,48],[13,24,30,45]]],`1`],[[[[1,25,33,57,60],[5,46,61,65],[23,38,54,63,70]]],`2`],[[[[5,15,36,40,48,49,59,70],[6,53,55,63],[14,19,32,73]]],`4`]],seed:452,speed:`3`},answers:{java:`import java.util.*;

class Solution {
    static int longestRow(int[][] times) {
        PriorityQueue<int[]> fronts = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < times.length; i++)
            if (times[i].length > 0) fronts.offer(new int[]{times[i][0], i, 0});
        int last = -1, row = 0, best = 0;
        while (!fronts.isEmpty()) {
            int[] top = fronts.poll();
            int who = top[1], next = top[2] + 1;
            if (who == last) row++;
            else row = 1;
            last = who;
            best = Math.max(best, row);
            if (next < times[who].length) fronts.offer(new int[]{times[who][next], who, next});
        }
        return best;
    }
}
`,pseudo:`function longestRow(times)
    fronts = new heap, smallest item[0] on top
    for i from 0 to length(times) - 1
        if length(times[i]) > 0
            fronts.add([times[i][0], i, 0])
    last = -1
    row = 0
    best = 0
    while fronts is not empty
        top = fronts.pop()
        who = top[1]
        next = top[2] + 1
        if who == last
            row = row + 1
        else
            row = 1
        last = who
        best = max(best, row)
        if next < length(times[who])
            fronts.add([times[who][next], who, next])
    return best`,python:`from prelude import *


def longest_row(times):
    fronts = []
    for i in range(len(times)):
        if len(times[i]) > 0:
            heappush(fronts, (times[i][0], i, 0))
    last = -1
    row = 0
    best = 0
    while fronts:
        top = heappop(fronts)
        who = top[1]
        next_ = top[2] + 1
        if who == last:
            row += 1
        else:
            row = 1
        last = who
        best = max(best, row)
        if next_ < len(times[who]):
            heappush(fronts, (times[who][next_], who, next_))
    return best
`,cpp:`int longestRow(vector<vector<int>>& times) {
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> fronts;
    for (int i = 0; i < (int) times.size(); i++)
        if ((int) times[i].size() > 0) fronts.push({times[i][0], i, 0});
    int last = -1, row = 0, best = 0;
    while (!fronts.empty()) {
        vector<int> top = fronts.top();
        fronts.pop();
        int who = top[1], next = top[2] + 1;
        if (who == last) row++;
        else row = 1;
        last = who;
        best = max(best, row);
        if (next < (int) times[who].size()) fronts.push({times[who][next], who, next});
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestRow(int[][] times) {
        Heap fronts = new Heap();
        for (int i = 0; i < times.Length; i++)
            if (times[i].Length > 0) fronts.Add(times[i][0], i, 0);
        int last = -1, row = 0, best = 0;
        while (fronts.Count > 0) {
            long[] top = fronts.Pop();
            int who = (int) top[1], next = (int) (top[2] + 1);
            if (who == last) row++;
            else row = 1;
            last = who;
            best = Math.Max(best, row);
            if (next < times[who].Length) fronts.Add(times[who][next], who, next);
        }
        return best;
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

int longestRow(int** times, int timesSize, int* timesColSize) {
    Heap fronts = {0};
    for (int i = 0; i < timesSize; i++)
        if (timesColSize[i] > 0) heap_add(&fronts, times[i][0], i, 0);
    int last = -1, row = 0, best = 0;
    while (fronts.size > 0) {
        Item top = heap_pop(&fronts);
        int who = top.a, next = top.b + 1;
        if (who == last) row++;
        else row = 1;
        last = who;
        best = max(best, row);
        if (next < timesColSize[who]) heap_add(&fronts, times[who][next], who, next);
    }
    return best;
}
`}},n1453:{question:`At an airport, people stand in several lines in front of one gate. Each person has a different number on the ticket. In a line, the numbers are in no special order. Again and again, the guard looks at the first person of each line and lets in the one with the smallest number. Then the next person of this line comes to the front.
Return the numbers in the order in which the people go through the gate.`,limits:`- 1 to 1,000 lines, together 1 to 100,000 people
- the numbers are from 1 to 1,000,000, and no line is empty`,note:`The fronts are 5, 4 and 7, so the 4 goes first. Then the fronts are 5, 9 and 7, so the 5 goes. Now the 1 stands in front, and it goes at once.`,hints:[`Would it help to sort all numbers? Look at the 1 in the example. Why does it have to wait?`,`Only the people at the front can go. So you need the smallest one of the fronts again and again.`,`Keep the fronts in a heap. When somebody goes, the next person of the same line comes into the heap.`],solution:`Sorting everything would be wrong, because a small number can stand behind a large one. Do what the guard does: a heap holds only the first person of each line. Take out the smallest number, write it down, and put the next person of this line into the heap. This is the same program as for merging sorted lists. Only the result is not sorted. Time O(n log k) for n people in k lines, memory O(k) without the answer.`,tests:{sig:`List<Integer> gateOrder(int[][] lines)`,tests:[[[[[5,1,8],[4,9],[7,2]]],`[4,5,1,7,2,8,9]`],[[[[3,1,2]]],`[3,1,2]`],[[[[3]]],`[3]`],[[[[7,12],[4]]],`[4,7,12]`],[[[[5,19,16,4,6]]],`[5,19,16,4,6]`],[[[[5],[4,15,17,9],[2]]],`[2,4,5,15,17,9]`],[[[[11,9,19,27,13,5,24,17]]],`[11,9,19,27,13,5,24,17]`],[[[[38,18,5],[21],[35,20,28,40],[6,14]]],`[6,14,21,35,20,28,38,18,5,40]`],[[[[11,42,20,45,16,29,9,5,4,36,43,46]]],`[11,42,20,45,16,29,9,5,4,36,43,46]`],[[[[30,27,2],[36,34,33,14],[55,21,53,10],[31,12,25]]],`[30,27,2,31,12,25,36,34,33,14,55,21,53,10]`],[[[[5,45,58,22,8,2,43,62,23,6,15,50,4,54,61,19]]],`[5,45,58,22,8,2,43,62,23,6,15,50,4,54,61,19]`]],seed:453,speed:`#688798:d04823a4`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> gateOrder(int[][] lines) {
        PriorityQueue<int[]> fronts = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < lines.length; i++) fronts.offer(new int[]{lines[i][0], i, 0});
        List<Integer> order = new ArrayList<>();
        while (!fronts.isEmpty()) {
            int[] top = fronts.poll();
            int number = top[0], line = top[1], next = top[2] + 1;
            order.add(number);
            if (next < lines[line].length) fronts.offer(new int[]{lines[line][next], line, next});
        }
        return order;
    }
}
`,pseudo:`function gateOrder(lines)
    fronts = new heap, smallest item[0] on top
    for i from 0 to length(lines) - 1
        fronts.add([lines[i][0], i, 0])
    order = new list
    while fronts is not empty
        top = fronts.pop()
        number = top[0]
        line = top[1]
        next = top[2] + 1
        order.add(number)
        if next < length(lines[line])
            fronts.add([lines[line][next], line, next])
    return order`,python:`from prelude import *


def gate_order(lines):
    fronts = []
    for i in range(len(lines)):
        heappush(fronts, (lines[i][0], i, 0))
    order = []
    while fronts:
        top = heappop(fronts)
        number = top[0]
        line = top[1]
        next_ = top[2] + 1
        order.append(number)
        if next_ < len(lines[line]):
            heappush(fronts, (lines[line][next_], line, next_))
    return order
`,cpp:`vector<int> gateOrder(vector<vector<int>>& lines) {
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> fronts;
    for (int i = 0; i < (int) lines.size(); i++) fronts.push({lines[i][0], i, 0});
    vector<int> order;
    while (!fronts.empty()) {
        vector<int> top = fronts.top();
        fronts.pop();
        int number = top[0], line = top[1], next = top[2] + 1;
        order.push_back(number);
        if (next < (int) lines[line].size()) fronts.push({lines[line][next], line, next});
    }
    return order;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> GateOrder(int[][] lines) {
        Heap fronts = new Heap();
        for (int i = 0; i < lines.Length; i++) fronts.Add(lines[i][0], i, 0);
        List<int> order = new List<int>();
        while (fronts.Count > 0) {
            long[] top = fronts.Pop();
            int number = (int) top[0], line = (int) top[1], next = (int) (top[2] + 1);
            order.Add(number);
            if (next < lines[line].Length) fronts.Add(lines[line][next], line, next);
        }
        return order;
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
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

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

int* gateOrder(int** lines, int linesSize, int* linesColSize, int* returnSize) {
    Heap fronts = {0};
    for (int i = 0; i < linesSize; i++) heap_add(&fronts, lines[i][0], i, 0);
    List order = {0};
    while (fronts.size > 0) {
        Item top = heap_pop(&fronts);
        int number = top.key, line = top.a, next = top.b + 1;
        list_add(&order, number);
        if (next < linesColSize[line]) heap_add(&fronts, lines[line][next], line, next);
    }
    *returnSize = order.last;
    return order.data;
}
`}},n1454:{question:"Several taps drip into one bucket. The first drop of tap i falls in minute `first[i]`. After that, one drop falls every `every[i]` minutes. The bucket is full after exactly `drops` drops.\nReturn the minute in which the bucket becomes full.",limits:`- 1 to 50,000 taps, all minutes from 1 to 10,000
- 1 to 50,000 drops`,note:`The first tap drips in the minutes 2, 7, 12 and so on. The second one drips in 3, 7, 11 and so on. In the order of time, the drops are 2, 3, 7, 7 and 11. So the bucket is full in minute 11.`,hints:[`Each tap makes a sorted list of minutes that never ends. You want the number at one place of all lists together.`,`You can’t write down the lists, but you always know the next drop of each tap.`,`Keep the next drop of each tap in a heap. Take out the earliest one, and put in the following one.`],solution:`Each tap is a sorted list without an end. So merge the lists, but make each number only when you need it. A heap holds the next drop of each tap. Take out the earliest one and put back the same tap with every[i] minutes more. The last drop that you take out fills the bucket. With n taps and d drops, the time is O((n + d) log n), and the memory is O(n).`,tests:{sig:`int fullAt(int[] first, int[] every, int drops)`,tests:[[[[2,3],[5,4],5],`11`],[[[4],[1],1],`4`],[[[1],[1],1],`1`],[[[3],[1],3],`5`],[[[2,1],[3,1],5],`4`],[[[5,1],[4,4],6],`13`],[[[4,4,2],[6,6,3],8],`11`],[[[3,7,3,4],[4,7,5,3],10],`13`],[[[9,5,6,10],[4,8,9,2],12],`18`],[[[1,10,2,12,12],[7,8,6,10,2],14],`20`],[[[2,13,6,11,13,6],[3,10,9,3,5,15],16],`20`]],seed:454,speed:`15007`},answers:{java:`import java.util.*;

class Solution {
    static int fullAt(int[] first, int[] every, int drops) {
        PriorityQueue<int[]> next = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < first.length; i++) next.offer(new int[]{first[i], i});
        int minute = 0;
        for (int d = 0; d < drops; d++) {
            int[] top = next.poll();
            int now = top[0], tap = top[1];
            minute = now;
            next.offer(new int[]{now + every[tap], tap});
        }
        return minute;
    }
}
`,pseudo:`function fullAt(first, every, drops)
    next = new heap, smallest item[0] on top
    for i from 0 to length(first) - 1
        next.add([first[i], i])
    minute = 0
    repeat drops times
        top = next.pop()
        now = top[0]
        tap = top[1]
        minute = now
        next.add([now + every[tap], tap])
    return minute`,python:`from prelude import *


def full_at(first, every, drops):
    next_ = []
    for i in range(len(first)):
        heappush(next_, (first[i], i))
    minute = 0
    for _ in range(drops):
        top = heappop(next_)
        now = top[0]
        tap = top[1]
        minute = now
        heappush(next_, (now + every[tap], tap))
    return minute
`,cpp:`int fullAt(vector<int>& first, vector<int>& every, int drops) {
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> next;
    for (int i = 0; i < (int) first.size(); i++) next.push({first[i], i});
    int minute = 0;
    for (int d = 0; d < drops; d++) {
        vector<int> top = next.top();
        next.pop();
        int now = top[0], tap = top[1];
        minute = now;
        next.push({now + every[tap], tap});
    }
    return minute;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FullAt(int[] first, int[] every, int drops) {
        Heap next = new Heap();
        for (int i = 0; i < first.Length; i++) next.Add(first[i], i);
        int minute = 0;
        for (int d = 0; d < drops; d++) {
            long[] top = next.Pop();
            int now = (int) top[0], tap = (int) top[1];
            minute = now;
            next.Add(now + every[tap], tap);
        }
        return minute;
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

int fullAt(int* first, int firstSize, int* every, int everySize, int drops) {
    Heap next = {0};
    for (int i = 0; i < firstSize; i++) heap_add(&next, first[i], i, 0);
    int minute = 0;
    for (int d = 0; d < drops; d++) {
        Item top = heap_pop(&next);
        int now = top.key, tap = top.a;
        minute = now;
        heap_add(&next, now + every[tap], tap, 0);
    }
    return minute;
}
`}}};export{e as default};