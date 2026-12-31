var e={n1461:{question:"You hold cards in your hand, always sorted from small to large. `steps` tells what happens. A number larger than 0 is a new card that you take into your hand. A 0 means that you play the card in the middle of your hand. If the number of cards is even, play the left one of the two middle cards.\nReturn the cards that you play, in order.",limits:`- 1 to 100,000 steps, cards from 1 to 1,000,000
- you never have to play when your hand is empty`,note:`The hand is 1 5 9, so you play the 5. Then the 4 comes: 1 4 9, and you play the 4. Now the hand is 1 9, and you play the left one, the 1.`,hints:[`Do you need the full order of the hand? Which cards are important?`,`Cut the hand in the middle. Of the left half, you need only the largest card. Of the right half, you need only the smallest one.`,`Use two heaps. After each step, move one card if the halves have the wrong sizes.`],solution:`Keep the left half in a heap with the largest card on top, and the right half in a heap with the smallest card on top. The left half may have the same size as the right half or one card more. So the top of the left heap is always the card to play. A new card goes to the left if it is not larger than this top, and to the right otherwise. After each step, move one card if a side is too large. Each step costs O(log n), so the time is O(n log n), and the memory is O(n).`,tests:{sig:`List<Integer> played(int[] steps)`,tests:[[[[5,1,9,0,4,0,0]],`[5,4,1]`],[[[2,2,0]],`[2]`],[[[6,2]],`[]`],[[[7,9,1,0]],`[7]`],[[[9,11,0,1,0,2]],`[9,1]`],[[[9,10,10,3,10,13,0]],`[10]`],[[[11,9,0,0,1,17,7,0,0]],`[9,11,7,1]`],[[[19,0,4,16,24,4,11,15,10,23,5]],`[19]`],[[[29,24,19,3,19,14,11,7,0,30,6,14,0]],`[14,14]`],[[[30,22,23,7,32,25,36,22,15,29,4,12,0,0,17]],`[22,23]`],[[[23,0,26,38,0,0,28,16,41,0,45,26,40,10,7,29,30]],`[23,26,38,28]`]],seed:461,speed:`#232639:7968d793`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> played(int[] steps) {
        PriorityQueue<Integer> left = new PriorityQueue<>(Comparator.reverseOrder());
        PriorityQueue<Integer> right = new PriorityQueue<>();
        List<Integer> answer = new ArrayList<>();
        for (int x : steps) {
            if (x == 0) {
                int middle = left.poll();
                answer.add(middle);
            } else if (left.isEmpty() || x <= left.peek()) left.offer(x);
            else right.offer(x);
            if (left.size() > right.size() + 1) right.offer(left.poll());
            if (left.size() < right.size()) left.offer(right.poll());
        }
        return answer;
    }
}
`,pseudo:`function played(steps)
    left = new max-heap
    right = new min-heap
    answer = new list
    for each x in steps
        if x == 0
            middle = left.pop()
            answer.add(middle)
        else if left is empty or x <= left.top()
            left.add(x)
        else
            right.add(x)
        if size(left) > size(right) + 1
            right.add(left.pop())
        if size(left) < size(right)
            left.add(right.pop())
    return answer`,python:`from prelude import *


def played(steps):
    left = []
    right = []
    answer = []
    for x in steps:
        if x == 0:
            middle = -heappop(left)
            answer.append(middle)
        elif not left or x <= -left[0]:
            heappush(left, -x)
        else:
            heappush(right, x)
        if len(left) > len(right) + 1:
            heappush(right, -heappop(left))
        if len(left) < len(right):
            heappush(left, -(heappop(right)))
    return answer
`,cpp:`vector<int> played(vector<int>& steps) {
    priority_queue<int> left;
    priority_queue<int, vector<int>, greater<int>> right;
    vector<int> answer;
    for (int x : steps) {
        if (x == 0) {
            int middle = left.top();
            left.pop();
            answer.push_back(middle);
        } else if (left.empty() || x <= left.top()) left.push(x);
        else right.push(x);
        if ((int) left.size() > (int) right.size() + 1) {
            right.push(left.top());
            left.pop();
        }
        if ((int) left.size() < (int) right.size()) {
            left.push(right.top());
            right.pop();
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Played(int[] steps) {
        Heap left = new Heap();
        Heap right = new Heap();
        List<int> answer = new List<int>();
        foreach (int x in steps) {
            if (x == 0) {
                int middle = (int) -left.Pop()[0];
                answer.Add(middle);
            } else if (left.Count == 0 || x <= -left.Top()[0]) left.Add(-x);
            else right.Add(x);
            if (left.Count > right.Count + 1) right.Add(-left.Pop()[0]);
            if (left.Count < right.Count) left.Add(-right.Pop()[0]);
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

int* played(int* steps, int stepsSize, int* returnSize) {
    Heap left = {0};
    Heap right = {0};
    List answer = {0};
    for (int i = 0; i < stepsSize; i++) {
        int x = steps[i];
        if (x == 0) {
            int middle = -heap_pop(&left).key;
            list_add(&answer, middle);
        } else if (left.size == 0 || x <= -left.data[0].key) heap_add(&left, -x, 0, 0);
        else heap_add(&right, x, 0, 0);
        if (left.size > right.size + 1) heap_add(&right, -heap_pop(&left).key, 0, 0);
        if (left.size < right.size) heap_add(&left, -heap_pop(&right).key, 0, 0);
    }
    *returnSize = answer.last;
    return answer.data;
}
`}},n1462:{question:"Children come to a playground in pairs: first the children 0 and 1, then the children 2 and 3, and so on. `strength[i]` is the strength of child i. After each pair, all children make two teams of the same size. The stronger half is one team, and the weaker half is the other one.\nAfter each pair, by how much is the sum of the strong team larger than the sum of the weak team? Return the list of answers.",limits:`- 2 to 100,000 children, always an even number
- strengths from 1 to 1,000,000`,note:`After the first pair, the teams are 8 and 3, so the answer is 5. Then the teams are 8, 5 and 4, 3. The sums are 13 and 7, so the answer is 6.`,hints:[`How much changes when only two new children come? Most children stay in their team.`,`Keep both teams in heaps: the weakest of the strong team on top, and the strongest of the weak team on top.`,`Also keep one number: the sum of the strong team minus the sum of the weak team. Change it each time when a child moves.`],solution:`Keep the weak team in a heap with its strongest child on top, and the strong team in a heap with its weakest child on top. For each child: put it into the strong team, and then move the weakest child of the strong team to the weak team. For every second child, move the strongest child of the weak team back to the strong team. So both teams have the right children and the right size. Keep the difference of the sums up to date. A child in the strong team counts plus, and in the weak team minus. Time O(n log n), memory O(n).`,tests:{sig:`long[] gaps(int[] strength)`,tests:[[[[3,8,5,4]],`[5,6]`],[[[2,2]],`[0]`],[[[4,4]],`[0]`],[[[8,2,1,8,5,5]],`[6,13,13]`],[[[5,12,1,5,4,6,4,8,7,1]],`[7,11,13,17,23]`],[[[8,8,14,7,10,11,5,4,7,8,4,3]],`[0,7,12,19,20,29]`],[[[8,6,2,13,14,11,10,5,13,12,4,16,15,9,17,3]],`[2,13,22,27,32,44,50,64]`],[[[2,15,18,3,3,17,3,7,8,5,17,11,15,21,14,22,23,13,3,8]],`[13,28,42,46,49,63,83,97,107,122]`],[[[9,14,3,12,14,15,24,26,17,22,8,13,6,12,27,6,16,13,15,16,7,11,20,26]],`[5,14,19,41,52,59,69,90,93,96,106,124]`],[[[33,22,15,30,29,32,21,9,19,2,9,3,29,6,21,34,32,14,35,15,7,9,18,9,17,17,15,6]],`[11,26,29,57,80,110,133,146,164,184,210,221,223,236]`],[[[12,28,38,33,15,39,20,11,11,30,36,33,36,4,26,18,4,26,33,43,20,7,13,38,41,29,42,40,22,9,38,11]],`[16,31,55,80,99,112,144,156,178,202,227,252,270,296,321,348]`]],seed:462,speed:`#577668:84ea61a7`},answers:{java:`import java.util.*;

class Solution {
    static long[] gaps(int[] strength) {
        PriorityQueue<Integer> weak = new PriorityQueue<>(Comparator.reverseOrder());
        PriorityQueue<Integer> strong = new PriorityQueue<>();
        long[] answer = new long[strength.length / 2];
        long gap = 0;
        for (int i = 0; i < strength.length; i++) {
            strong.offer(strength[i]);
            gap += strength[i];
            int down = strong.poll();
            weak.offer(down);
            gap -= 2L * down;
            if (i % 2 == 1) {
                int up = weak.poll();
                strong.offer(up);
                gap += 2L * up;
                answer[i / 2] = gap;
            }
        }
        return answer;
    }
}
`,pseudo:`function gaps(strength)
    weak = new max-heap
    strong = new min-heap
    answer = new array of floor(length(strength) / 2) times 0
    gap = 0
    for i from 0 to length(strength) - 1
        strong.add(strength[i])
        gap = gap + strength[i]
        down = strong.pop()
        weak.add(down)
        gap = gap - 2 * down
        if i % 2 == 1
            up = weak.pop()
            strong.add(up)
            gap = gap + 2 * up
            answer[floor(i / 2)] = gap
    return answer`,python:`from prelude import *


def gaps(strength):
    weak = []
    strong = []
    answer = [0] * (len(strength) // 2)
    gap = 0
    for i in range(len(strength)):
        heappush(strong, strength[i])
        gap += strength[i]
        down = heappop(strong)
        heappush(weak, -down)
        gap -= 2 * down
        if i % 2 == 1:
            up = -heappop(weak)
            heappush(strong, up)
            gap += 2 * up
            answer[i // 2] = gap
    return answer
`,cpp:`vector<long long> gaps(vector<int>& strength) {
    priority_queue<int> weak;
    priority_queue<int, vector<int>, greater<int>> strong;
    vector<long long> answer((int) strength.size() / 2);
    long long gap = 0;
    for (int i = 0; i < (int) strength.size(); i++) {
        strong.push(strength[i]);
        gap += strength[i];
        int down = strong.top();
        strong.pop();
        weak.push(down);
        gap -= 2LL * down;
        if (i % 2 == 1) {
            int up = weak.top();
            weak.pop();
            strong.push(up);
            gap += 2LL * up;
            answer[i / 2] = gap;
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long[] Gaps(int[] strength) {
        Heap weak = new Heap();
        Heap strong = new Heap();
        long[] answer = new long[strength.Length / 2];
        long gap = 0;
        for (int i = 0; i < strength.Length; i++) {
            strong.Add(strength[i]);
            gap += strength[i];
            int down = (int) strong.Pop()[0];
            weak.Add(-down);
            gap -= 2L * down;
            if (i % 2 == 1) {
                int up = (int) -weak.Pop()[0];
                strong.Add(up);
                gap += 2L * up;
                answer[i / 2] = gap;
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

long long* gaps(int* strength, int strengthSize, int* returnSize) {
    Heap weak = {0};
    Heap strong = {0};
    long long* answer = calloc(strengthSize / 2, sizeof(long long));
    long long gap = 0;
    for (int i = 0; i < strengthSize; i++) {
        heap_add(&strong, strength[i], 0, 0);
        gap += strength[i];
        int down = heap_pop(&strong).key;
        heap_add(&weak, -down, 0, 0);
        gap -= 2LL * down;
        if (i % 2 == 1) {
            int up = -heap_pop(&weak).key;
            heap_add(&strong, up, 0, 0);
            gap += 2LL * up;
            answer[i / 2] = gap;
        }
    }
    *returnSize = strengthSize / 2;
    return answer;
}
`}},n1463:{question:"Runners reach the finish of a training run, and `time[i]` is the time of runner i. After each runner, the trainer writes a limit on the board: the fastest third of all runners so far gets a medal. If the number can’t be divided by 3, the third is rounded up. The limit is the slowest time that still gets a medal.\nReturn the limit after each runner.",limits:`- 1 to 100,000 runners, times from 1 to 1,000,000`,note:`For 1, 2 and 3 runners, one medal is given, so the limits are 50, 40 and 40. For 4 runners there are 2 medals: 40 and 45. For 7 runners there are 3 medals: 30, 35 and 40.`,hints:[`In the lesson, the runners are cut in the middle. Must the cut be in the middle?`,`Keep the medal winners in one heap and all others in another one. Which one must be on top?`,`After each runner, compute how many medals there are, and move one runner if the group is too small.`],solution:`Keep the medal winners in a heap with the slowest one on top, and all others in a heap with the fastest one on top. For each new runner: put the time into the first heap, and move the slowest one of it to the others. Then compute the number of medals, which is the number of runners divided by 3 and rounded up. If the first heap has fewer, move the fastest one of the others into it. The top of the first heap is the limit. It is the same as for the median, only with another size. Time O(n log n), memory O(n).`,tests:{sig:`int[] limits(int[] time)`,tests:[[[[50,40,60,45,70,30,35]],`[50,40,40,45,45,40,40]`],[[[8]],`[8]`],[[[5]],`[5]`],[[[9,7,12]],`[9,7,7]`],[[[4,20,18,11,15]],`[4,4,4,11,11]`],[[[15,13,16,6,21,1]],`[15,13,13,13,13,6]`],[[[3,21,30,9,6,11,24,6]],`[3,3,3,9,6,6,9,6]`],[[[11,11,30,8,30,7,33,17,2,27]],`[11,11,11,11,11,8,11,11,8,11]`],[[[1,50,47,8,30,35,1,19,49,5,41,9]],`[1,1,1,8,8,8,8,8,8,8,8,8]`],[[[30,52,16,7,9,33,22,59,7,20,20,29,60,23]],`[30,30,16,16,9,9,16,16,9,16,16,16,20,20]`],[[[21,66,12,2,73,33,43,35,70,72,63,50,28,24,7,50]],`[21,21,12,12,12,12,21,21,21,33,33,33,33,28,24,28]`]],seed:463,speed:`#700001:ddee3d18`},answers:{java:`import java.util.*;

class Solution {
    static int[] limits(int[] time) {
        PriorityQueue<Integer> medal = new PriorityQueue<>(Comparator.reverseOrder());
        PriorityQueue<Integer> others = new PriorityQueue<>();
        int[] answer = new int[time.length];
        for (int i = 0; i < time.length; i++) {
            medal.offer(time[i]);
            others.offer(medal.poll());
            int size = (i + 3) / 3;
            while (medal.size() < size) medal.offer(others.poll());
            int slowest = medal.peek();
            answer[i] = slowest;
        }
        return answer;
    }
}
`,pseudo:`function limits(time)
    medal = new max-heap
    others = new min-heap
    answer = new array of length(time) times 0
    for i from 0 to length(time) - 1
        medal.add(time[i])
        others.add(medal.pop())
        size = floor((i + 3) / 3)
        while size(medal) < size
            medal.add(others.pop())
        slowest = medal.top()
        answer[i] = slowest
    return answer`,python:`from prelude import *


def limits(time):
    medal = []
    others = []
    answer = [0] * len(time)
    for i in range(len(time)):
        heappush(medal, -time[i])
        heappush(others, -heappop(medal))
        size = (i + 3) // 3
        while len(medal) < size:
            heappush(medal, -(heappop(others)))
        slowest = -medal[0]
        answer[i] = slowest
    return answer
`,cpp:`vector<int> limits(vector<int>& time) {
    priority_queue<int> medal;
    priority_queue<int, vector<int>, greater<int>> others;
    vector<int> answer((int) time.size());
    for (int i = 0; i < (int) time.size(); i++) {
        medal.push(time[i]);
        others.push(medal.top());
        medal.pop();
        int size = (i + 3) / 3;
        while ((int) medal.size() < size) {
            medal.push(others.top());
            others.pop();
        }
        int slowest = medal.top();
        answer[i] = slowest;
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Limits(int[] time) {
        Heap medal = new Heap();
        Heap others = new Heap();
        int[] answer = new int[time.Length];
        for (int i = 0; i < time.Length; i++) {
            medal.Add(-time[i]);
            others.Add(-medal.Pop()[0]);
            int size = (i + 3) / 3;
            while (medal.Count < size) medal.Add(-others.Pop()[0]);
            int slowest = (int) -medal.Top()[0];
            answer[i] = slowest;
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

int* limits(int* time, int timeSize, int* returnSize) {
    Heap medal = {0};
    Heap others = {0};
    int* answer = calloc(timeSize, sizeof(int));
    for (int i = 0; i < timeSize; i++) {
        heap_add(&medal, -time[i], 0, 0);
        heap_add(&others, -heap_pop(&medal).key, 0, 0);
        int size = (i + 3) / 3;
        while (medal.size < size) heap_add(&medal, -heap_pop(&others).key, 0, 0);
        int slowest = -medal.data[0].key;
        answer[i] = slowest;
    }
    *returnSize = timeSize;
    return answer;
}
`}},n1464:{question:"A lake has `boats` boats with the numbers 1, 2, 3 and so on. Guest i comes in minute `start[i]` and wants to use a boat for `minutes[i]` minutes. The guest gets the free boat with the smallest number. If no boat is free, the guest goes home. When a boat comes back, it must dry for `dry` minutes. After that it is free again, also for a guest who comes in this same minute.\nReturn the number of the boat for each guest, or 0 if the guest goes home.",limits:`- 1 to 50,000 boats, 1 to 50,000 guests
- start goes up strictly, all minutes from 1 to 1,000,000
- 0 <= dry <= 1,000`,note:`The first two guests get the boats 1 and 2. Boat 1 comes back in minute 4 and is dry in minute 6. So the guest of minute 4 goes home, and the guest of minute 6 gets boat 1. In minute 7, no boat is free.`,hints:[`There are two groups of boats: free ones, and ones that are away. What do you need to know from each group?`,`From the free ones, you need the smallest number. From the others, you need the one that is ready first.`,`Use two heaps. When a guest comes, first move all boats that are ready to the free ones.`],solution:`Keep the free boats in a heap with the smallest number on top. Keep the boats that are away in another heap, sorted by the minute in which they are dry again. When a guest comes, first move all boats that are ready by now into the free heap. Then take the smallest free number, or write 0 if there is none. Each boat moves at most two times for each ride. So the time is O((b + n) log b) for b boats and n guests, and the memory is O(b).`,tests:{sig:`int[] boatNumbers(int boats, int[] start, int[] minutes, int dry)`,tests:[[[2,[1,2,4,6,7],[3,10,5,2,1],2],`[1,2,0,1,0]`],[[1,[5],[5],0],`[1]`],[[2,[2],[6],1],`[1]`],[[1,[1,3,5],[3,6,4],0],`[1,0,1]`],[[3,[1,6,7,9,10],[2,1,1,3,2],1],`[1,1,2,1,2]`],[[1,[1,2,5,6,10,12],[6,6,1,5,3,3],1],`[1,0,0,0,1,0]`],[[3,[2,3,6,7,8,9,10,15],[6,4,4,6,4,2,2,6],2],`[1,2,3,0,0,2,1,1]`],[[3,[1,2,3,5,6,7,14,15,16,18],[5,4,1,5,5,3,5,3,4,6],0],`[1,2,3,3,1,2,1,2,3,2]`],[[3,[3,4,5,6,7,11,14,16,18,19,22,23],[3,5,1,3,3,5,1,4,5,1,5,5],3],`[1,2,3,0,0,1,2,3,2,1,0,1]`],[[2,[4,6,7,14,16,17,18,19,21,22,23,24,25,27],[5,6,2,3,4,3,6,6,4,5,5,6,4,6],1],`[1,2,0,1,2,0,1,0,2,0,0,0,1,2]`],[[1,[1,2,3,6,7,9,10,14,15,19,21,22,24,26,27,31],[3,5,3,4,4,6,5,5,3,5,6,1,3,5,1,2],0],`[1,0,0,1,0,0,1,0,1,1,0,0,1,0,1,1]`]],seed:464,speed:`#192675:947e52e0`},answers:{java:`import java.util.*;

class Solution {
    static int[] boatNumbers(int boats, int[] start, int[] minutes, int dry) {
        PriorityQueue<Integer> free = new PriorityQueue<>();
        PriorityQueue<int[]> away = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int b = 1; b <= boats; b++) free.offer(b);
        int[] answer = new int[start.length];
        for (int i = 0; i < start.length; i++) {
            while (!away.isEmpty() && away.peek()[0] <= start[i]) {
                int[] back = away.poll();
                free.offer(back[1]);
            }
            if (free.isEmpty()) continue;
            int boat = free.poll();
            answer[i] = boat;
            away.offer(new int[]{start[i] + minutes[i] + dry, boat});
        }
        return answer;
    }
}
`,pseudo:`function boatNumbers(boats, start, minutes, dry)
    free = new min-heap
    away = new heap, smallest item[0] on top
    for b from 1 to boats
        free.add(b)
    answer = new array of length(start) times 0
    for i from 0 to length(start) - 1
        while away is not empty and away.top()[0] <= start[i]
            back = away.pop()
            free.add(back[1])
        if free is empty
            continue
        boat = free.pop()
        answer[i] = boat
        away.add([start[i] + minutes[i] + dry, boat])
    return answer`,python:`from prelude import *


def boat_numbers(boats, start, minutes, dry):
    free = []
    away = []
    for b in range(1, boats + 1):
        heappush(free, b)
    answer = [0] * len(start)
    for i in range(len(start)):
        while away and away[0][0] <= start[i]:
            back = heappop(away)
            heappush(free, back[1])
        if not free:
            continue
        boat = heappop(free)
        answer[i] = boat
        heappush(away, (start[i] + minutes[i] + dry, boat))
    return answer
`,cpp:`vector<int> boatNumbers(int boats, vector<int>& start, vector<int>& minutes, int dry) {
    priority_queue<int, vector<int>, greater<int>> free;
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> away;
    for (int b = 1; b <= boats; b++) free.push(b);
    vector<int> answer((int) start.size());
    for (int i = 0; i < (int) start.size(); i++) {
        while (!away.empty() && away.top()[0] <= start[i]) {
            vector<int> back = away.top();
            away.pop();
            free.push(back[1]);
        }
        if (free.empty()) continue;
        int boat = free.top();
        free.pop();
        answer[i] = boat;
        away.push({start[i] + minutes[i] + dry, boat});
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] BoatNumbers(int boats, int[] start, int[] minutes, int dry) {
        Heap free = new Heap();
        Heap away = new Heap();
        for (int b = 1; b <= boats; b++) free.Add(b);
        int[] answer = new int[start.Length];
        for (int i = 0; i < start.Length; i++) {
            while (away.Count > 0 && away.Top()[0] <= start[i]) {
                long[] back = away.Pop();
                free.Add(back[1]);
            }
            if (free.Count == 0) continue;
            int boat = (int) free.Pop()[0];
            answer[i] = boat;
            away.Add(start[i] + minutes[i] + dry, boat);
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

int* boatNumbers(int boats, int* start, int startSize, int* minutes, int minutesSize, int dry, int* returnSize) {
    Heap free = {0};
    Heap away = {0};
    for (int b = 1; b <= boats; b++) heap_add(&free, b, 0, 0);
    int* answer = calloc(startSize, sizeof(int));
    for (int i = 0; i < startSize; i++) {
        while (away.size > 0 && away.data[0].key <= start[i]) {
            Item back = heap_pop(&away);
            heap_add(&free, back.a, 0, 0);
        }
        if (free.size == 0) continue;
        int boat = heap_pop(&free).key;
        answer[i] = boat;
        heap_add(&away, start[i] + minutes[i] + dry, boat, 0);
    }
    *returnSize = startSize;
    return answer;
}
`}}};export{e as default};