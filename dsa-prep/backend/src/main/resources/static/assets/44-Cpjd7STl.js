var e={n1441:{question:"A phone has space for `k` photos. New photos arrive one after the other, and `rating[i]` says how good photo i is. If there are more than k photos after a new one has arrived, the phone deletes the worst one at once. This can also be the new one.\nReturn the ratings of the deleted photos, in the order in which they were deleted.",limits:`- 1 to 100,000 photos, ratings from 1 to 1,000,000
- 1 <= k <= 100,000`,note:`The phone keeps 5, 8 and 3. Then the 6 arrives, and the 3 is deleted. Then the 9 arrives, and the 5 is deleted. Then the 2 arrives, and it is deleted itself.`,hints:[`Which photo do you need to find each time? Only one of them.`,`You never need the full order. A heap gives you the smallest one quickly.`,`Add the new photo first. If there are now more than k, take out the smallest one.`],solution:`Keep the photos in a heap with the smallest rating on top. Add each new photo. If the heap now has more than k photos, take the top out and write it down. So the heap always holds the k best photos so far. Each photo costs O(log k), so the time is O(n log k), and the memory is O(k).`,tests:{sig:`List<Integer> deleted(int[] rating, int k)`,tests:[[[[5,8,3,6,9,2],3],`[3,5,2]`],[[[4,4],5],`[]`],[[[2],1],`[]`],[[[1,2,2],2],`[1]`],[[[3,3,1,4,3],2],`[1,3,3]`],[[[2,3,3,4,2,1],3],`[2,2,1]`],[[[3,4,2,6,5,1,5,6],1],`[3,2,4,5,1,5,6]`],[[[2,6,7,6,5,2,8,2,7,8],2],`[2,6,5,2,6,2,7,7]`],[[[9,2,2,3,2,2,10,4,2,5,5,4],2],`[2,2,2,2,3,4,2,5,5,4]`],[[[11,1,12,6,9,8,4,8,11,3,9,6,6,4],4],`[1,6,4,8,8,3,9,6,6,4]`],[[[9,10,15,2,7,14,5,2,1,8,7,7,1,9,11,13],4],`[2,7,5,2,1,8,7,7,1,9,9,10]`]],seed:441,speed:`#653778:7e4e5ba8`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> deleted(int[] rating, int k) {
        List<Integer> answer = new ArrayList<>();
        PriorityQueue<Integer> best = new PriorityQueue<>();
        for (int x : rating) {
            best.offer(x);
            if (best.size() > k) {
                int worst = best.poll();
                answer.add(worst);
            }
        }
        return answer;
    }
}
`,pseudo:`function deleted(rating, k)
    answer = new list
    best = new min-heap
    for each x in rating
        best.add(x)
        if size(best) > k
            worst = best.pop()
            answer.add(worst)
    return answer`,python:`from prelude import *


def deleted(rating, k):
    answer = []
    best = []
    for x in rating:
        heappush(best, x)
        if len(best) > k:
            worst = heappop(best)
            answer.append(worst)
    return answer
`,cpp:`vector<int> deleted(vector<int>& rating, int k) {
    vector<int> answer;
    priority_queue<int, vector<int>, greater<int>> best;
    for (int x : rating) {
        best.push(x);
        if ((int) best.size() > k) {
            int worst = best.top();
            best.pop();
            answer.push_back(worst);
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Deleted(int[] rating, int k) {
        List<int> answer = new List<int>();
        Heap best = new Heap();
        foreach (int x in rating) {
            best.Add(x);
            if (best.Count > k) {
                int worst = (int) best.Pop()[0];
                answer.Add(worst);
            }
        }
        return answer;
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

int* deleted(int* rating, int ratingSize, int k, int* returnSize) {
    List answer = {0};
    Heap best = {0};
    for (int i = 0; i < ratingSize; i++) {
        int x = rating[i];
        heap_add(&best, x, 0, 0);
        if (best.size > k) {
            int worst = heap_pop(&best).key;
            list_add(&answer, worst);
        }
    }
    *returnSize = answer.last;
    return answer.data;
}
`}},n1442:{question:"You have some ropes, and `rope[i]` is the length of rope i. In each step, take the longest rope and cut it in the middle. If its length is odd, one part is longer by 1. A rope with the length 1 can’t be cut any more. Then you stop.\nReturn the length of the longest rope after `cuts` steps.",limits:`- 1 to 50,000 ropes, lengths from 1 to 1,000,000
- 0 <= cuts <= 100,000`,note:`Cut the 10 into 5 and 5. Now the 7 is the longest one, and it becomes 3 and 4. Then one 5 becomes 2 and 3. The ropes are 5, 4, 4, 3, 3 and 2, so the longest one has the length 5.`,hints:[`After each cut, there are two new ropes. Is the order of the others changed?`,`You need the largest one again and again, and you add new ones. Which structure is made for this?`,`Take the top of a heap that has the largest one on top, and put both parts back.`],solution:`Put all ropes into a heap with the longest one on top. For each step, take out the longest rope and put its two parts back. If the longest one has the length 1, stop. At the end, the top is the answer. With n ropes and c cuts, the time is O((n + c) log(n + c)), and the memory is O(n + c).`,tests:{sig:`int longestRope(int[] rope, int cuts)`,tests:[[[[10,7,4],3],`5`],[[[1,1],5],`1`],[[[1],0],`1`],[[[1,5,7],2],`4`],[[[6,4,9,5,10],6],`5`],[[[5,2,11,15,11,11],4],`8`],[[[2,17,12,16,8,4,16,9],3],`12`],[[[7,19,8,17,4,8,23,13,2,21],2],`19`],[[[12,4,3,6,2,18,17,12,7,23,18,16],4],`16`],[[[9,15,5,11,11,13,22,10,5,8,7,4,30,16],10],`11`],[[[12,35,2,6,44,13,4,7,31,9,40,12,43,19,8,30],14],`17`]],seed:442,speed:`238425`},answers:{java:`import java.util.*;

class Solution {
    static int longestRope(int[] rope, int cuts) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.reverseOrder());
        for (int x : rope) heap.offer(x);
        for (int i = 0; i < cuts && heap.peek() > 1; i++) {
            int x = heap.poll();
            heap.offer(x / 2);
            heap.offer(x - x / 2);
        }
        int longest = heap.peek();
        return longest;
    }
}
`,pseudo:`function longestRope(rope, cuts)
    heap = new max-heap
    for each x in rope
        heap.add(x)
    for i from 0 to cuts - 1
        if heap.top() <= 1
            break
        x = heap.pop()
        heap.add(floor(x / 2))
        heap.add(x - floor(x / 2))
    longest = heap.top()
    return longest`,python:`from prelude import *


def longest_rope(rope, cuts):
    heap = []
    for x in rope:
        heappush(heap, -x)
    for i in range(cuts):
        if -heap[0] <= 1:
            break
        x = -heappop(heap)
        heappush(heap, -(x // 2))
        heappush(heap, -(x - (x // 2)))
    longest = -heap[0]
    return longest
`,cpp:`int longestRope(vector<int>& rope, int cuts) {
    priority_queue<int> heap;
    for (int x : rope) heap.push(x);
    for (int i = 0; i < cuts && heap.top() > 1; i++) {
        int x = heap.top();
        heap.pop();
        heap.push(x / 2);
        heap.push(x - x / 2);
    }
    int longest = heap.top();
    return longest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestRope(int[] rope, int cuts) {
        Heap heap = new Heap();
        foreach (int x in rope) heap.Add(-x);
        for (int i = 0; i < cuts && -heap.Top()[0] > 1; i++) {
            int x = (int) -heap.Pop()[0];
            heap.Add(-(x / 2));
            heap.Add(-(x - x / 2));
        }
        int longest = (int) -heap.Top()[0];
        return longest;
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

int longestRope(int* rope, int ropeSize, int cuts) {
    Heap heap = {0};
    for (int j = 0; j < ropeSize; j++) {
        int x = rope[j];
        heap_add(&heap, -x, 0, 0);
    }
    for (int i = 0; i < cuts && -heap.data[0].key > 1; i++) {
        int x = -heap_pop(&heap).key;
        heap_add(&heap, -(x / 2), 0, 0);
        heap_add(&heap, -(x - x / 2), 0, 0);
    }
    int longest = -heap.data[0].key;
    return longest;
}
`}},n1443:{question:"Each day, one customer comes to a painter and offers money for a picture: `offer[i]` is the offer of day i + 1. The painter finishes a picture every k days: on day k, on day 2k, on day 3k, and so on. On such a day, after the customer of this day has come, the painter sells the picture to one customer who has already made an offer. Each customer buys only one picture, and all customers wait patiently.\nReturn the largest amount of money that the painter can get until the last day.",limits:`- 1 to 100,000 days, offers from 1 to 1,000,000
- 1 <= k <= 100,000`,note:`On day 2, the painter sells to the 9. On day 4, the customers 4, 7 and 1 are waiting, so the 7 is best. On day 6, the 4 is best. Together that is 20.`,hints:[`On a selling day, which customer is the best one? Can it be a mistake to take the highest offer now?`,`The others wait, so nothing is lost. You only need the highest waiting offer.`,`Each day put the offer into a heap. Every k days, take out the top.`],solution:`Put the offer of each day into a heap with the largest one on top. On each day that can be divided by k, take the top and add it to the money. Is it right to always take the highest offer? Yes: nobody goes away, so a customer who is not taken today can still be taken later. A smaller offer today could never lead to more. Time O(n log n), memory O(n).`,tests:{sig:`long bestMoney(int[] offer, int k)`,tests:[[[[4,9,7,1,2,3],2],`20`],[[[5,6],3],`0`],[[[4],2],`0`],[[[6,2,3],3],`6`],[[[5,7,6,12,9],1],`39`],[[[12,3,11,6,4,1],3],`23`],[[[2,3,2,3,13,13,1,6],2],`32`],[[[13,10,13,10,3,21,20,24,24,15],2],`95`],[[[1,29,13,18,3,23,12,21,24,26,26,10],2],`143`],[[[32,3,14,6,35,8,22,26,17,15,7,21,23,11],1],`240`],[[[2,22,11,38,36,13,24,35,25,23,28,18,35,14,14,2],1],`340`]],seed:443,speed:`37504090373`},answers:{java:`import java.util.*;

class Solution {
    static long bestMoney(int[] offer, int k) {
        PriorityQueue<Integer> waiting = new PriorityQueue<>(Comparator.reverseOrder());
        long money = 0;
        for (int day = 1; day <= offer.length; day++) {
            waiting.offer(offer[day - 1]);
            if (day % k == 0) money += waiting.poll();
        }
        return money;
    }
}
`,pseudo:`function bestMoney(offer, k)
    waiting = new max-heap
    money = 0
    for day from 1 to length(offer)
        waiting.add(offer[day - 1])
        if day % k == 0
            money = money + waiting.pop()
    return money`,python:`from prelude import *


def best_money(offer, k):
    waiting = []
    money = 0
    for day in range(1, len(offer) + 1):
        heappush(waiting, -offer[day - 1])
        if day % k == 0:
            money += -heappop(waiting)
    return money
`,cpp:`long long bestMoney(vector<int>& offer, int k) {
    priority_queue<int> waiting;
    long long money = 0;
    for (int day = 1; day <= (int) offer.size(); day++) {
        waiting.push(offer[day - 1]);
        if (day % k == 0) {
            money += waiting.top();
            waiting.pop();
        }
    }
    return money;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BestMoney(int[] offer, int k) {
        Heap waiting = new Heap();
        long money = 0;
        for (int day = 1; day <= offer.Length; day++) {
            waiting.Add(-offer[day - 1]);
            if (day % k == 0) money += -waiting.Pop()[0];
        }
        return money;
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

long long bestMoney(int* offer, int offerSize, int k) {
    Heap waiting = {0};
    long long money = 0;
    for (int day = 1; day <= offerSize; day++) {
        heap_add(&waiting, -offer[day - 1], 0, 0);
        if (day % k == 0) money += -heap_pop(&waiting).key;
    }
    return money;
}
`}},n1444:{question:"Some bakers bake a number of cakes together. Baker i needs `first[i]` minutes for the first cake. But bakers get tired: for each further cake, baker i needs `more[i]` minutes more than for the cake before. You decide who bakes how many cakes.\nReturn the smallest possible sum of all working minutes for `cakes` cakes.",limits:`- 1 to 50,000 bakers, all minutes from 1 to 10,000
- 1 to 50,000 cakes`,note:`The first baker needs 3, 7, 11 and so on. The second one needs 5, 6, 7 and so on. The four cheapest cakes cost 3, 5, 6 and 7, together 21.`,hints:[`Give away the cakes one by one. Who should bake the next one?`,`The one whose next cake takes the fewest minutes. Only one number changes after each cake.`,`Keep the price of the next cake of each baker in a heap. Take the smallest one, and put it back with the new price.`],solution:`For each baker, only the next cake is interesting, because the later ones are always slower. Put the minutes of the next cake of each baker into a heap with the smallest on top. For each cake, take the top, add its minutes, and put this baker back with more[i] minutes more. So we always take the cheapest cakes that exist. With n bakers and c cakes, the time is O((n + c) log n), and the memory is O(n).`,tests:{sig:`long workingMinutes(int[] first, int[] more, int cakes)`,tests:[[[[3,5],[4,1],4],`21`],[[[2],[3],3],`15`],[[[3],[2],1],`3`],[[[3],[2],3],`15`],[[[2,1],[3,4],5],`21`],[[[5,3],[5,3],6],`45`],[[[3,1,1],[6,4,3],8],`39`],[[[8,6,8,4],[7,5,7,4],10],`103`],[[[7,10,4,2],[1,8,1,3],12],`78`],[[[1,6,4,3,8],[9,11,2,6,5],14],`119`],[[[4,1,12,14,9,15],[5,8,12,15,6,2],16],`216`]],seed:444,speed:`20692680`},answers:{java:`import java.util.*;

class Solution {
    static long workingMinutes(int[] first, int[] more, int cakes) {
        PriorityQueue<int[]> next = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < first.length; i++) next.offer(new int[]{first[i], i});
        long total = 0;
        for (int c = 0; c < cakes; c++) {
            int[] top = next.poll();
            int minutes = top[0], baker = top[1];
            total += minutes;
            next.offer(new int[]{minutes + more[baker], baker});
        }
        return total;
    }
}
`,pseudo:`function workingMinutes(first, more, cakes)
    next = new heap, smallest item[0] on top
    for i from 0 to length(first) - 1
        next.add([first[i], i])
    total = 0
    repeat cakes times
        top = next.pop()
        minutes = top[0]
        baker = top[1]
        total = total + minutes
        next.add([minutes + more[baker], baker])
    return total`,python:`from prelude import *


def working_minutes(first, more, cakes):
    next_ = []
    for i in range(len(first)):
        heappush(next_, (first[i], i))
    total = 0
    for _ in range(cakes):
        top = heappop(next_)
        minutes = top[0]
        baker = top[1]
        total += minutes
        heappush(next_, (minutes + more[baker], baker))
    return total
`,cpp:`long long workingMinutes(vector<int>& first, vector<int>& more, int cakes) {
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> next;
    for (int i = 0; i < (int) first.size(); i++) next.push({first[i], i});
    long long total = 0;
    for (int c = 0; c < cakes; c++) {
        vector<int> top = next.top();
        next.pop();
        int minutes = top[0], baker = top[1];
        total += minutes;
        next.push({minutes + more[baker], baker});
    }
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WorkingMinutes(int[] first, int[] more, int cakes) {
        Heap next = new Heap();
        for (int i = 0; i < first.Length; i++) next.Add(first[i], i);
        long total = 0;
        for (int c = 0; c < cakes; c++) {
            long[] top = next.Pop();
            int minutes = (int) top[0], baker = (int) top[1];
            total += minutes;
            next.Add(minutes + more[baker], baker);
        }
        return total;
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

long long workingMinutes(int* first, int firstSize, int* more, int moreSize, int cakes) {
    Heap next = {0};
    for (int i = 0; i < firstSize; i++) heap_add(&next, first[i], i, 0);
    long long total = 0;
    for (int c = 0; c < cakes; c++) {
        Item top = heap_pop(&next);
        int minutes = top.key, baker = top.a;
        total += minutes;
        heap_add(&next, minutes + more[baker], baker, 0);
    }
    return total;
}
`}}};export{e as default};