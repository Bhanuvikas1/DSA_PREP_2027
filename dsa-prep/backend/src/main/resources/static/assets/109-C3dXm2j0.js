var e={n2091:{question:"In the morning, a big family uses one bathroom. The person i comes to the door at the minute `people[i][0]` and needs `people[i][1]` minutes inside. They go in one after another, in the order of the list, which is sorted by the time when they come.\nReturn how many minutes the unluckiest person waits at the door.",limits:`- 1 to 100,000 people
- 0 <= time <= 1,000,000,000 and 1 <= minutes <= 1,000`,note:`The second person waits from 4 to 10, and the third one from 6 to 13. The last one doesn’t wait.`,hints:[`For each person, what do you need to know about the people before?`,`Only one number: when the bathroom is free again.`,`A person goes in at the later one of two times: when they come, and when the bathroom is free.`],solution:`You don’t need to play each minute. For the next person, only one thing matters: when is the bathroom free? If the person comes before this time, the waiting time is the difference. Otherwise, there is no waiting. The person goes in at the later one of the two times, and the bathroom is free again after the minutes that this person needs. Keep the longest waiting time. Each person takes O(1) steps, so the time is O(n), and the memory is O(1). The end can be a little more than a billion, which still fits into an int.`,tests:{sig:`int longestWait(int[][] people)`,tests:[[[[[0,10],[4,3],[6,5],[30,2]]],`7`],[[[[5,5],[10,1]]],`0`],[[[[0,6]]],`0`],[[[[0,2],[3,1],[12,4]]],`0`],[[[[4,6],[6,4],[10,2],[11,4],[14,3]]],`6`],[[[[5,2],[6,5],[11,3],[16,6],[21,2],[24,5]]],`1`],[[[[0,3],[12,4],[18,2],[22,2],[22,5],[25,5],[26,6],[31,1]]],`9`],[[[[0,5],[2,2],[11,5],[12,6],[12,1],[14,4],[14,3],[15,4],[26,4],[40,2]]],`15`],[[[[0,4],[8,2],[11,5],[13,5],[16,1],[16,4],[22,2],[24,3],[28,3],[31,2],[35,4],[40,6]]],`6`],[[[[1,1],[1,6],[6,5],[17,1],[20,5],[21,2],[23,1],[28,2],[29,6],[30,4],[32,3],[42,4],[44,1],[49,5]]],`8`],[[[[0,6],[8,5],[9,5],[10,2],[11,4],[34,1],[36,2],[41,4],[48,2],[53,3],[54,6],[55,2],[56,1],[59,4],[61,1],[63,6]]],`9`]],seed:1091,speed:`81989`},answers:{java:`import java.util.*;

class Solution {
    static int longestWait(int[][] people) {
        int free = 0, longest = 0;
        for (int[] p : people) {
            int start = Math.max(free, p[0]);
            longest = Math.max(longest, start - p[0]);
            free = start + p[1];
        }
        return longest;
    }
}
`,pseudo:`function longestWait(people)
    free = 0
    longest = 0
    for each p in people
        start = max(free, p[0])
        longest = max(longest, start - p[0])
        free = start + p[1]
    return longest`,python:`from prelude import *


def longest_wait(people):
    free = 0
    longest = 0
    for p in people:
        start = max(free, p[0])
        longest = max(longest, start - p[0])
        free = start + p[1]
    return longest
`,cpp:`int longestWait(vector<vector<int>>& people) {
    int free = 0, longest = 0;
    for (auto& p : people) {
        int start = max(free, p[0]);
        longest = max(longest, start - p[0]);
        free = start + p[1];
    }
    return longest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestWait(int[][] people) {
        int free = 0, longest = 0;
        foreach (int[] p in people) {
            int start = Math.Max(free, p[0]);
            longest = Math.Max(longest, start - p[0]);
            free = start + p[1];
        }
        return longest;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestWait(int** people, int peopleSize, int* peopleColSize) {
    int free = 0, longest = 0;
    for (int i = 0; i < peopleSize; i++) {
        int* p = people[i];
        int start = max(free, p[0]);
        longest = max(longest, start - p[0]);
        free = start + p[1];
    }
    return longest;
}
`}},n2092:{question:"Children stand in a line, and the linked list `head` holds their heights. The teacher walks along the line. If a child is smaller than the last child who stayed in the line, this child must step out.\nAll children who stepped out then join the line again at its end, in the same order in which they left. Return the new line.",limits:`- 1 to 50,000 children
- 1 <= height <= 1,000`,note:`The children 4 and 1 step out. The others stay, and then 4 and 1 stand at the end.`,hints:[`Two groups of children appear: those who stay and those who step out. How can you keep both orders?`,`Build two lists at the same time. You need the last node of each list to hang something on.`,`At the end, connect the two lists. And don’t forget to cut the end of the second one.`],solution:`Build two lists in one walk: the children who stay, and the children who step out. The first child always stays. For each next child, compare the height with the last child who stayed. Hang the child on the end of the right list, and move the end of this list. No node is copied, only the links change. A helper node before the second list saves a special case for its first child. When all children are placed, the end of the first list points to the beginning of the second one. The end of the second list must point to nothing. Otherwise, an old link could be left there, and the list would have a circle. Each child is handled once, so the time is O(n), and the memory is O(1).`,tests:{sig:`ListNode newLine(ListNode head)`,tests:[[[[3,5,4,5,1,7]],`[3,5,5,7,4,1]`],[[[2,1]],`[2,1]`],[[[2]],`[2]`],[[[2,2,1]],`[2,2,1]`],[[[1,4,1,2,1]],`[1,4,1,2,1]`],[[[5,4,3,4,4,4]],`[5,4,3,4,4,4]`],[[[5,3,2,4,5,3,1,1]],`[5,5,3,2,4,3,1,1]`],[[[5,7,4,6,6,5,7,2,8,5]],`[5,7,7,8,4,6,6,5,2,5]`],[[[3,10,6,6,7,2,4,6,9,1,9,7]],`[3,10,6,6,7,2,4,6,9,1,9,7]`],[[[6,10,8,11,8,7,4,5,6,2,3,10,6,6]],`[6,10,11,8,8,7,4,5,6,2,3,10,6,6]`],[[[7,10,14,13,11,6,9,10,1,12,6,13,8,8,6,15]],`[7,10,14,15,13,11,6,9,10,1,12,6,13,8,8,6]`]],seed:1092,speed:`#194633:c405ff76`},answers:{java:`import java.util.*;

class Solution {
    static ListNode newLine(ListNode head) {
        ListNode helper = new ListNode(0);
        ListNode stayed = head, left = helper, at = head.next;
        while (at != null) {
            if (at.val >= stayed.val) {
                stayed.next = at;
                stayed = at;
            } else {
                left.next = at;
                left = at;
            }
            at = at.next;
        }
        left.next = null;
        stayed.next = helper.next;
        return head;
    }
}
`,pseudo:`function newLine(head)
    helper = new ListNode(0)
    stayed = head
    left = helper
    at = head.next
    while at is not none
        if at.val >= stayed.val
            stayed.next = at
            stayed = at
        else
            left.next = at
            left = at
        at = at.next
    left.next = none
    stayed.next = helper.next
    return head`,python:`from prelude import *


def new_line(head):
    helper = ListNode(0)
    stayed = head
    left = helper
    at = head.next
    while at is not None:
        if at.val >= stayed.val:
            stayed.next = at
            stayed = at
        else:
            left.next = at
            left = at
        at = at.next
    left.next = None
    stayed.next = helper.next
    return head
`,cpp:`ListNode* newLine(ListNode* head) {
    ListNode* helper = new ListNode(0);
    ListNode* stayed = head, *left = helper, *at = head->next;
    while (at != nullptr) {
        if (at->val >= stayed->val) {
            stayed->next = at;
            stayed = at;
        } else {
            left->next = at;
            left = at;
        }
        at = at->next;
    }
    left->next = nullptr;
    stayed->next = helper->next;
    return head;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode NewLine(ListNode head) {
        ListNode helper = new ListNode(0);
        ListNode stayed = head, left = helper, at = head.next;
        while (at != null) {
            if (at.val >= stayed.val) {
                stayed.next = at;
                stayed = at;
            } else {
                left.next = at;
                left = at;
            }
            at = at.next;
        }
        left.next = null;
        stayed.next = helper.next;
        return head;
    }
}
`,c:`struct ListNode* newLine(struct ListNode* head) {
    struct ListNode* helper = calloc(1, sizeof(struct ListNode));
    struct ListNode* stayed = head;
    struct ListNode* left = helper;
    struct ListNode* at = head->next;
    while (at != NULL) {
        if (at->val >= stayed->val) {
            stayed->next = at;
            stayed = at;
        } else {
            left->next = at;
            left = at;
        }
        at = at->next;
    }
    left->next = NULL;
    stayed->next = helper->next;
    return head;
}
`}},n2093:{question:"In a small country, each phone number has exactly `n` digits. No number may begin with one of the strings in `blocked`, for example with 110 for the police.\nReturn how many phone numbers are possible, modulo 1,000,000,007. A number can begin with 0.",limits:`- 1 <= n <= 1,000
- 1 to 10,000 blocked strings with 1 to 10 digits, and never more than n
- The same string can appear several times.`,note:`There are 1,000 numbers. 10 of them begin with 11, and 100 begin with 5. The string 110 changes nothing, because 11 is already blocked. So 890 are left.`,hints:[`How many numbers begin with a string of 3 digits, if a number has 7 digits?`,`10^4, because the other digits are free. So take this away for each blocked string. But when would you take something away twice?`,`When one blocked string is the beginning of another one. A trie shows this: stop as soon as you walk over a node where a blocked string ends.`],solution:`A blocked string with l digits blocks 10^(n - l) numbers, because all digits behind it are free. We could take this away from 10^n for each string. But if 11 is blocked, then 110 blocks nothing new. So only strings count that have no other blocked string as their beginning. Put all strings into a trie and mark the node where each string ends. Then walk through the trie from the top. If a node is marked, take 10^(n - depth) away, and don’t go any deeper. In this way, each blocked number is counted exactly once, and equal strings are the same node. We can do the walk without recursion, because each new node of the trie gets a larger number than its parent. The time and the memory are O(L), where L is the number of all digits in the blocked strings, plus O(n) for the powers of 10.`,tests:{sig:`int possibleNumbers(int n, String[] blocked)`,tests:[[[3,[`11`,`110`,`5`]],`890`],[[1,[`0`,`0`]],`9`],[[2,[`11`,`2`,`2`]],`89`],[[1,[`1`,`2`]],`8`],[[2,[`2`,`2`,`2`,`01`,`11`,`02`]],`87`],[[3,[`21`,`0`,`010`,`202`,`11`]],`879`],[[4,[`1101`,`12`,`2100`]],`9898`],[[1,[`1`,`2`,`1`]],`8`],[[2,[`2`,`0`,`11`,`20`,`10`]],`78`],[[3,[`00`]],`990`],[[2,[`00`,`11`,`02`,`12`,`00`,`1`]],`88`]],seed:1093,speed:`474960343`},answers:{java:`import java.util.*;

class Solution {
    static int possibleNumbers(int n, String[] blocked) {
        long mod = 1000000007;
        long[] power = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
        int places = 1, used = 1;
        for (String b : blocked) places += b.length();
        int[][] next = new int[places][10];
        boolean[] ends = new boolean[places];
        for (String b : blocked) {
            int at = 0;
            for (int i = 0; i < b.length(); i++) {
                int d = b.charAt(i) - '0';
                if (next[at][d] == 0) {
                    next[at][d] = used;
                    used++;
                }
                at = next[at][d];
            }
            ends[at] = true;
        }
        return (int) (count(next, ends, power, 0, n) % mod);
    }

    static long count(int[][] next, boolean[] ends, long[] power, int at, int digits) {
        if (ends[at]) return 0;
        if (digits == 0) return 1;
        long sum = 0;
        for (int d = 0; d < 10; d++) {
            if (next[at][d] == 0) sum += power[digits - 1];
            else sum += count(next, ends, power, next[at][d], digits - 1);
        }
        return sum % 1000000007;
    }
}
`,pseudo:`function possibleNumbers(n, blocked)
    mod = 1000000007
    power = new array of n + 1 times 0
    power[0] = 1
    for i from 1 to n
        power[i] = power[i - 1] * 10 % mod
    places = 1
    used = 1
    for each b in blocked
        places = places + length(b)
    next = new table of places by 10, all 0
    ends = new array of places times false
    for each b in blocked
        at = 0
        for i from 0 to length(b) - 1
            d = b[i] - '0'
            if next[at][d] == 0
                next[at][d] = used
                used = used + 1
            at = next[at][d]
        ends[at] = true
    return count(next, ends, power, 0, n) % mod

function count(next, ends, power, at, digits)
    if ends[at]
        return 0
    if digits == 0
        return 1
    sum = 0
    for d from 0 to 9
        if next[at][d] == 0
            sum = sum + power[digits - 1]
        else
            sum = sum + count(next, ends, power, next[at][d], digits - 1)
    return sum % 1000000007`,python:`from prelude import *


def possible_numbers(n, blocked):
    mod = 1000000007
    power = [0] * (n + 1)
    power[0] = 1
    for i in range(1, n + 1):
        power[i] = power[i - 1] * 10 % mod
    places = 1
    used = 1
    for b in blocked:
        places += len(b)
    next_ = [[0] * 10 for _ in range(places)]
    ends = [False] * places
    for b in blocked:
        at = 0
        for i in range(len(b)):
            d = ord(b[i]) - ord("0")
            if next_[at][d] == 0:
                next_[at][d] = used
                used += 1
            at = next_[at][d]
        ends[at] = True
    return count(next_, ends, power, 0, n) % mod


def count(next_, ends, power, at, digits):
    if ends[at]:
        return 0
    if digits == 0:
        return 1
    total = 0
    for d in range(10):
        if next_[at][d] == 0:
            total += power[digits - 1]
        else:
            total += count(next_, ends, power, next_[at][d], digits - 1)
    return total % 1000000007
`,cpp:`long long count(vector<vector<int>>& next, vector<bool>& ends, vector<long long>& power, int at, int digits) {
    if (ends[at]) return 0;
    if (digits == 0) return 1;
    long long sum = 0;
    for (int d = 0; d < 10; d++) {
        if (next[at][d] == 0) sum += power[digits - 1];
        else sum += count(next, ends, power, next[at][d], digits - 1);
    }
    return sum % 1000000007;
}

int possibleNumbers(int n, vector<string>& blocked) {
    long long mod = 1000000007;
    vector<long long> power(n + 1);
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
    int places = 1, used = 1;
    for (const string& b : blocked) places += (int) b.size();
    vector<vector<int>> next(places, vector<int>(10));
    vector<bool> ends(places);
    for (const string& b : blocked) {
        int at = 0;
        for (int i = 0; i < (int) b.size(); i++) {
            int d = b[i] - '0';
            if (next[at][d] == 0) {
                next[at][d] = used;
                used++;
            }
            at = next[at][d];
        }
        ends[at] = true;
    }
    return (int) (count(next, ends, power, 0, n) % mod);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PossibleNumbers(int n, string[] blocked) {
        long mod = 1000000007;
        long[] power = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
        int places = 1, used = 1;
        foreach (string b in blocked) places += b.Length;
        int[][] next = Enumerable.Range(0, places).Select(_ => new int[10]).ToArray();
        bool[] ends = new bool[places];
        foreach (string b in blocked) {
            int at = 0;
            for (int i = 0; i < b.Length; i++) {
                int d = b[i] - '0';
                if (next[at][d] == 0) {
                    next[at][d] = used;
                    used++;
                }
                at = next[at][d];
            }
            ends[at] = true;
        }
        return (int) (Count(next, ends, power, 0, n) % mod);
    }

    static long Count(int[][] next, bool[] ends, long[] power, int at, int digits) {
        if (ends[at]) return 0;
        if (digits == 0) return 1;
        long sum = 0;
        for (int d = 0; d < 10; d++) {
            if (next[at][d] == 0) sum += power[digits - 1];
            else sum += Count(next, ends, power, next[at][d], digits - 1);
        }
        return sum % 1000000007;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static long long count(int** next, bool* ends, long long* power, int at, int digits) {
    if (ends[at]) return 0;
    if (digits == 0) return 1;
    long long sum = 0;
    for (int d = 0; d < 10; d++) {
        if (next[at][d] == 0) sum += power[digits - 1];
        else sum += count(next, ends, power, next[at][d], digits - 1);
    }
    return sum % 1000000007;
}

int possibleNumbers(int n, char** blocked, int blockedSize) {
    long long mod = 1000000007;
    long long* power = calloc(n + 1, sizeof(long long));
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
    int places = 1, used = 1;
    for (int j = 0; j < blockedSize; j++) {
        char* b = blocked[j];
        places += (int) strlen(b);
    }
    int** next = grid_int(places, 10);
    bool* ends = calloc(places, sizeof(bool));
    for (int j = 0; j < blockedSize; j++) {
        char* b = blocked[j];
        int at = 0;
        for (int i = 0; i < (int) strlen(b); i++) {
            int d = b[i] - '0';
            if (next[at][d] == 0) {
                next[at][d] = used;
                used++;
            }
            at = next[at][d];
        }
        ends[at] = true;
    }
    return (int) (count(next, ends, power, 0, n) % mod);
}
`}},n2094:JSON.parse('{"question":"It is raining, and you walk from the place 0 to the place n - 1. The path `[a, b, m, roof]` connects a and b in both directions and is m metres long. If `roof` is 1, you stay dry there. If it is 0, you get wet.\\nYou want to walk as few metres as possible in the rain. If several ways are equally dry, take the shortest one of them. Return `[wet, total]`: the metres in the rain and the length of the whole way. If there is no way, return an empty list.","limits":"- 2 to 10,000 places, 0 to 40,000 paths\\n- 1 <= m <= 1,000","note":"The direct way over 1 is short, but it has 10 metres of rain. Over 2, you walk 30 dry metres and then 4 metres in the rain.","hints":["Which method finds the shortest way with different lengths? Here, a way has two numbers.","Compare two ways: first the wet metres, and only if they are equal the total. Does Dijkstra still work with such pairs?","Yes, because both numbers only grow. Pack the pair into one number: wet × a large number + total."],"solution":"Dijkstra needs only two things: we can compare two ways, and a way never becomes better when it gets longer. Pairs fulfil both. Compare first the metres in the rain, and only if they are equal, the total length. Each new path adds something to the total, and maybe to the wet part, so a pair never becomes smaller. To make it simple, pack a pair into one number: wet × B + total, where B is larger than any possible total. A path under a roof then costs m, and a path in the rain costs m × B + m. Now it is a normal shortest way with 64-bit numbers. At the end, divide by B to get the two numbers back. For p paths, the time is O(p log p), and the memory is O(n + p).","tests":{"sig":"int[] dryWay(int n, int[][] paths)","tests":[[[4,[[0,1,5,0],[1,3,5,0],[0,2,30,1],[2,3,4,0],[2,1,1,1]]],"[4,34]"],[[2,[]],"[]"],[[3,[[0,1,3,0],[1,2,1,1],[0,2,1,0],[1,1,2,0],[0,0,2,1],[2,1,2,1],[1,1,4,0]]],"[1,1]"],[[6,[[0,1,3,1],[1,2,2,1],[2,3,4,1],[3,4,1,0],[4,5,2,1],[0,0,2,1],[0,2,1,1]]],"[1,8]"],[[4,[[0,1,4,1],[1,2,4,1],[2,3,4,0],[0,0,3,1],[2,2,3,1],[1,3,5,1],[1,2,3,0],[2,2,4,1]]],"[0,9]"],[[2,[[0,1,3,0],[0,0,4,0]]],"[3,3]"],[[4,[[0,1,3,1],[1,2,5,1],[2,3,3,0],[3,1,2,0],[1,3,2,1],[2,1,2,1],[3,3,5,1],[1,3,5,1]]],"[0,5]"],[[4,[[2,3,2,0],[3,3,1,0],[0,3,2,0],[3,1,1,0],[2,2,5,0]]],"[2,2]"],[[3,[[0,1,4,1],[1,2,4,1],[0,1,5,1],[1,2,4,1],[0,1,2,0],[1,1,2,0],[1,0,4,0]]],"[0,8]"],[[5,[[0,1,2,1],[1,2,1,1],[2,3,1,1],[3,4,1,1],[2,0,1,1],[3,0,5,0],[4,3,1,1]]],"[0,3]"],[[2,[[0,1,4,1],[1,1,2,0],[1,1,5,1],[0,0,2,1],[1,0,5,1],[0,1,1,1]]],"[0,1]"]],"seed":1094,"speed":"[0,161804]"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] dryWay(int n, int[][] paths) {\\n        int p = paths.length;\\n        long base = 20000000;\\n        int[] first = new int[n], other = new int[2 * p];\\n        long[] best = new long[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            best[i] = Long.MAX_VALUE;\\n        }\\n        for (int e = 0; e < 2 * p; e++) {\\n            int from = paths[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        heap.offer((long) 0);\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int place = (int) (top % n);\\n            long now = top / n;\\n            if (now > best[place]) continue;\\n            if (place == n - 1) return new int[]{(int) (now / base), (int) (now % base)};\\n            for (int e = first[place]; e >= 0; e = other[e]) {\\n                int to = paths[e / 2][1 - e % 2];\\n                long then = now + paths[e / 2][2];\\n                if (paths[e / 2][3] == 0) then += paths[e / 2][2] * base;\\n                if (then < best[to]) {\\n                    best[to] = then;\\n                    heap.offer(then * n + to);\\n                }\\n            }\\n        }\\n        return new int[0];\\n    }\\n}\\n","pseudo":"function dryWay(n, paths)\\n    p = length(paths)\\n    base = 20000000\\n    first = new array of n times 0\\n    other = new array of 2 * p times 0\\n    best = new array of n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        best[i] = infinity\\n    for e from 0 to 2 * p - 1\\n        from = paths[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    best[0] = 0\\n    heap = new min-heap\\n    heap.add(0)\\n    while heap is not empty\\n        top = heap.pop()\\n        place = top % n\\n        now = floor(top / n)\\n        if now > best[place]\\n            continue\\n        if place == n - 1\\n            return [floor(now / base), now % base]\\n        e = first[place]\\n        while e >= 0\\n            to = paths[floor(e / 2)][1 - e % 2]\\n            then = now + paths[floor(e / 2)][2]\\n            if paths[floor(e / 2)][3] == 0\\n                then = then + paths[floor(e / 2)][2] * base\\n            if then < best[to]\\n                best[to] = then\\n                heap.add(then * n + to)\\n            e = other[e]\\n    return []","python":"from prelude import *\\n\\n\\ndef dry_way(n, paths):\\n    p = len(paths)\\n    base = 20000000\\n    first = [0] * n\\n    other = [0] * (2 * p)\\n    best = [0] * n\\n    for i in range(n):\\n        first[i] = -1\\n        best[i] = float(\\"inf\\")\\n    for e in range(2 * p):\\n        from_ = paths[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    best[0] = 0\\n    heap = []\\n    heappush(heap, 0)\\n    while heap:\\n        top = heappop(heap)\\n        place = top % n\\n        now = top // n\\n        if now > best[place]:\\n            continue\\n        if place == n - 1:\\n            return [(now // base), now % base]\\n        e = first[place]\\n        while e >= 0:\\n            to = paths[e // 2][1 - e % 2]\\n            then = now + paths[e // 2][2]\\n            if paths[e // 2][3] == 0:\\n                then += paths[e // 2][2] * base\\n            if then < best[to]:\\n                best[to] = then\\n                heappush(heap, then * n + to)\\n            e = other[e]\\n    return []\\n","cpp":"vector<int> dryWay(int n, vector<vector<int>>& paths) {\\n    int p = (int) paths.size();\\n    long long base = 20000000;\\n    vector<int> first(n), other(2 * p);\\n    vector<long long> best(n);\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        best[i] = LLONG_MAX;\\n    }\\n    for (int e = 0; e < 2 * p; e++) {\\n        int from = paths[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    heap.push((long long) 0);\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int place = (int) (top % n);\\n        long long now = top / n;\\n        if (now > best[place]) continue;\\n        if (place == n - 1) return {(int) (now / base), (int) (now % base)};\\n        for (int e = first[place]; e >= 0; e = other[e]) {\\n            int to = paths[e / 2][1 - e % 2];\\n            long long then = now + paths[e / 2][2];\\n            if (paths[e / 2][3] == 0) then += paths[e / 2][2] * base;\\n            if (then < best[to]) {\\n                best[to] = then;\\n                heap.push(then * n + to);\\n            }\\n        }\\n    }\\n    return vector<int>(0);\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] DryWay(int n, int[][] paths) {\\n        int p = paths.Length;\\n        long base_ = 20000000;\\n        int[] first = new int[n], other = new int[2 * p];\\n        long[] best = new long[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            best[i] = long.MaxValue;\\n        }\\n        for (int e = 0; e < 2 * p; e++) {\\n            int from = paths[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        Heap heap = new Heap();\\n        heap.Add((long) 0);\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int place = (int) (top % n);\\n            long now = top / n;\\n            if (now > best[place]) continue;\\n            if (place == n - 1) return new int[] {(int) (now / base_), (int) (now % base_)};\\n            for (int e = first[place]; e >= 0; e = other[e]) {\\n                int to = paths[e / 2][1 - e % 2];\\n                long then = now + paths[e / 2][2];\\n                if (paths[e / 2][3] == 0) then += paths[e / 2][2] * base_;\\n                if (then < best[to]) {\\n                    best[to] = then;\\n                    heap.Add(then * n + to);\\n                }\\n            }\\n        }\\n        return new int[0];\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint* dryWay(int n, int** paths, int pathsSize, int* pathsColSize, int* returnSize) {\\n    int p = pathsSize;\\n    long long base = 20000000;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * p, sizeof(int));\\n    long long* best = calloc(n, sizeof(long long));\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        best[i] = LLONG_MAX;\\n    }\\n    for (int e = 0; e < 2 * p; e++) {\\n        int from = paths[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    Heap heap = {0};\\n    heap_add(&heap, (long long) 0, 0, 0);\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int place = (int) (top % n);\\n        long long now = top / n;\\n        if (now > best[place]) continue;\\n        if (place == n - 1) {\\n            int* pair = malloc(2 * sizeof(int));\\n            pair[0] = (int) (now / base);\\n            pair[1] = (int) (now % base);\\n            *returnSize = 2;\\n            return pair;\\n        }\\n        for (int e = first[place]; e >= 0; e = other[e]) {\\n            int to = paths[e / 2][1 - e % 2];\\n            long long then = now + paths[e / 2][2];\\n            if (paths[e / 2][3] == 0) then += paths[e / 2][2] * base;\\n            if (then < best[to]) {\\n                best[to] = then;\\n                heap_add(&heap, then * n + to, 0, 0);\\n            }\\n        }\\n    }\\n    return calloc(0, sizeof(int));\\n}\\n"}}'),n2095:{question:"Each of `n` children has a shirt, and `colour[i]` is its colour. A pair `[a, b]` in `friends` means that a and b are friends. If two children are connected over friends, they belong to the same club.\nAll shirts in a club must have the same colour, but different clubs may have any colour. Dyeing one shirt costs 1 euro. Return the smallest total cost.",limits:`- 1 to 50,000 children, 0 to 100,000 pairs
- 0 <= colour[i] < 50,000`,note:`In the club 0, 1, 2, one shirt must be dyed. The club 3, 4 already has one colour, and the child 5 is alone.`,hints:[`First find the clubs. Which structure joins groups quickly?`,`For one club, which colour is the cheapest one?`,`The colour that most children already have. So the cost is the size of the club minus the count of this colour.`],solution:`The problem has two parts. First, find the clubs with union-find: each pair of friends joins two groups. At the end, each child finds the boss of its club. Second, for each club, choose the colour that is most common there, because these shirts can stay as they are. All others are dyed. So the total cost is n minus the sum of the largest counts of all clubs. To count, use a hash map with the pair of boss and colour as the key, packed into one number: boss × 50,000 + colour. While we count, keep the largest count of each boss. The clubs don’t influence each other, so the best choice for each club is the best one for all. For m pairs, the time is about O(n + m), and the memory is O(n).`,tests:{sig:`int dyeCost(int[] colour, int[][] friends)`,tests:[[[[3,5,3,5,5,1],[[0,1],[2,0],[4,3]]],`1`],[[[7],[]],`0`],[[[2,0],[[1,0]]],`1`],[[[2,2,1,2],[[3,2],[1,0]]],`1`],[[[2,1,1,0,0,0],[[1,4],[3,4],[1,5],[3,2],[3,5]]],`2`],[[[2,2,2,2,1,2,0],[[6,2],[1,0],[5,2],[5,4],[4,0],[2,6]]],`2`],[[[1,0,0,0,0,2,1,2,1],[[0,7],[6,4]]],`2`],[[[1,2,0,0,1,1,1,0,1,1,2],[]],`0`],[[[2,2,1,2,0,2,0,0,2,0,2,1,2],[[12,2],[5,8],[5,1],[10,0],[4,2],[7,10],[7,10],[0,12],[10,8],[1,2],[10,3]]],`3`],[[[1,0,0,0,0,0,0,2,2,0,0,1,2,1,0],[[9,2],[6,11],[5,14],[7,10],[3,4],[1,12],[4,9]]],`3`],[[[1,1,1,1,2,1,1,2,1,0,2,0,1,1,2,1,0],[[3,4],[0,5],[7,4],[6,12],[6,15],[5,8],[15,16],[16,10],[11,3]]],`4`]],seed:1095,speed:`35784`},answers:{java:`import java.util.*;

class Solution {
    static int dyeCost(int[] colour, int[][] friends) {
        int n = colour.length;
        int[] boss = new int[n], most = new int[n];
        for (int i = 0; i < n; i++) boss[i] = i;
        for (int[] f : friends) boss[find(boss, f[0])] = find(boss, f[1]);
        Map<Long, Integer> count = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int b = find(boss, i);
            long key = b * 50000L + colour[i];
            int c = count.getOrDefault(key, 0) + 1;
            count.put(key, c);
            most[b] = Math.max(most[b], c);
        }
        int cost = n;
        for (int m : most) cost -= m;
        return cost;
    }

    static int find(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }
}
`,pseudo:`function dyeCost(colour, friends)
    n = length(colour)
    boss = new array of n times 0
    most = new array of n times 0
    for i from 0 to n - 1
        boss[i] = i
    for each f in friends
        boss[find(boss, f[0])] = find(boss, f[1])
    count = new map
    for i from 0 to n - 1
        b = find(boss, i)
        key = b * 50000 + colour[i]
        c = (count[key] or 0) + 1
        count[key] = c
        most[b] = max(most[b], c)
    cost = n
    for each m in most
        cost = cost - m
    return cost

function find(boss, x)
    while boss[x] != x
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x`,python:`from prelude import *


def dye_cost(colour, friends):
    n = len(colour)
    boss = [0] * n
    most = [0] * n
    for i in range(n):
        boss[i] = i
    for f in friends:
        boss[find(boss, f[0])] = find(boss, f[1])
    count = {}
    for i in range(n):
        b = find(boss, i)
        key = b * 50000 + colour[i]
        c = count.get(key, 0) + 1
        count[key] = c
        most[b] = max(most[b], c)
    cost = n
    for m in most:
        cost -= m
    return cost


def find(boss, x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x
`,cpp:`int find(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

int dyeCost(vector<int>& colour, vector<vector<int>>& friends) {
    int n = (int) colour.size();
    vector<int> boss(n), most(n);
    for (int i = 0; i < n; i++) boss[i] = i;
    for (auto& f : friends) boss[find(boss, f[0])] = find(boss, f[1]);
    unordered_map<long long, int> count;
    for (int i = 0; i < n; i++) {
        int b = find(boss, i);
        long long key = b * 50000LL + colour[i];
        int c = count[key] + 1;
        count[key] = c;
        most[b] = max(most[b], c);
    }
    int cost = n;
    for (int m : most) cost -= m;
    return cost;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DyeCost(int[] colour, int[][] friends) {
        int n = colour.Length;
        int[] boss = new int[n], most = new int[n];
        for (int i = 0; i < n; i++) boss[i] = i;
        foreach (int[] f in friends) boss[Find(boss, f[0])] = Find(boss, f[1]);
        Dictionary<long, int> count = new Dictionary<long, int>();
        for (int i = 0; i < n; i++) {
            int b = Find(boss, i);
            long key = b * 50000L + colour[i];
            int c = Get(count, key) + 1;
            count[key] = c;
            most[b] = Math.Max(most[b], c);
        }
        int cost = n;
        foreach (int m in most) cost -= m;
        return cost;
    }

    static int Find(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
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

static int find(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

int dyeCost(int* colour, int colourSize, int** friends, int friendsSize, int* friendsColSize) {
    int n = colourSize;
    int* boss = calloc(n, sizeof(int));
    int* most = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) boss[i] = i;
    for (int j = 0; j < friendsSize; j++) {
        int* f = friends[j];
        boss[find(boss, f[0])] = find(boss, f[1]);
    }
    Map count = {0};
    for (int i = 0; i < n; i++) {
        int b = find(boss, i);
        long long key = b * 50000LL + colour[i];
        int c = map_get(&count, key) + 1;
        map_put(&count, key, c);
        most[b] = max(most[b], c);
    }
    int cost = n;
    for (int j = 0; j < n; j++) {
        int m = most[j];
        cost -= m;
    }
    return cost;
}
`}},n2096:{question:"Three friends each write a list of songs that they want to hear, in the order in which they want to hear them. A song can appear several times in a list.\nThey look for one playlist that pleases everybody. From each of the lists `a`, `b` and `c`, you must be able to get the playlist by crossing out songs, without changing the order. Return the length of the longest such playlist.",limits:`- 1 to 100 songs in each list
- 1 <= song <= 1,000`,note:`The playlists 1, 3, 5 and 4, 5 fit into all three lists. The first one is longer.`,hints:[`Do you know this question for two lists? What did the table look like?`,`For two lists, a field stood for the beginnings of both. With three lists, the table has three directions.`,`If the last songs of all three beginnings are equal, use this song. Otherwise, cross out the last song of one list, and take the best of the three results.`],solution:`It is tempting to first find the best playlist for two friends, and then compare it with the third one. This is wrong, because there can be several best playlists, and a shorter one may fit better. So handle all three lists at once. Let best[i][j][k] be the length of the longest playlist for the first i songs of a, the first j songs of b and the first k songs of c. If the last songs of all three are equal, it is right to use this song: 1 + best[i - 1][j - 1][k - 1]. If not, at least one of the three last songs is not used at the end, so cross out one of them and take the largest of the three results. If a beginning is empty, the answer is 0. The table has at most 101³ fields, which is about a million, and each field takes O(1). So the time is O(n³). We need only the last layer, so two layers with O(n²) memory are enough.`,tests:{sig:`int sharedPlaylist(int[] a, int[] b, int[] c)`,tests:[[[[1,4,2,3,5],[4,1,3,2,5],[1,3,9,4,5]],`3`],[[[7],[7],[8]],`0`],[[[2,3,3],[3,2,1,2,2,3],[2,1,3,3]],`2`],[[[3,2,2],[2,1,3,3,3,1,3],[3,2,2,1,2]],`1`],[[[3,3,3,3,2],[3,3,3,3],[2,1,3,3,2,1,2]],`2`],[[[2,3],[1,3,3,3],[1]],`0`],[[[2,3,1,1,3,2,1],[3,1,3],[3,2,1,3,1,2]],`3`],[[[2,1,1,2,3,1],[3,2],[3,3,3,2,1,2]],`1`],[[[3,1],[1],[3]],`0`],[[[2,1,2,2,2],[1],[2,1,2,3,1,1]],`1`],[[[3,3,2,2,3],[2,2,1,3,3,1],[2,2]],`2`]],seed:1096,speed:`43`},answers:{java:`import java.util.*;

class Solution {
    static int sharedPlaylist(int[] a, int[] b, int[] c) {
        int[][] last = new int[b.length + 1][c.length + 1];
        for (int song : a) {
            int[][] now = new int[b.length + 1][c.length + 1];
            for (int j = 1; j <= b.length; j++) {
                for (int k = 1; k <= c.length; k++) {
                    if (song == b[j - 1] && song == c[k - 1]) {
                        now[j][k] = last[j - 1][k - 1] + 1;
                    } else {
                        now[j][k] = Math.max(last[j][k], Math.max(now[j - 1][k], now[j][k - 1]));
                    }
                }
            }
            last = now;
        }
        return last[b.length][c.length];
    }
}
`,pseudo:`function sharedPlaylist(a, b, c)
    last = new table of length(b) + 1 by length(c) + 1, all 0
    for each song in a
        now = new table of length(b) + 1 by length(c) + 1, all 0
        for j from 1 to length(b)
            for k from 1 to length(c)
                if song == b[j - 1] and song == c[k - 1]
                    now[j][k] = last[j - 1][k - 1] + 1
                else
                    now[j][k] = max(last[j][k], max(now[j - 1][k], now[j][k - 1]))
        last = now
    return last[length(b)][length(c)]`,python:`from prelude import *


def shared_playlist(a, b, c):
    last = [[0] * (len(c) + 1) for _ in range(len(b) + 1)]
    for song in a:
        now = [[0] * (len(c) + 1) for _ in range(len(b) + 1)]
        for j in range(1, len(b) + 1):
            for k in range(1, len(c) + 1):
                if song == b[j - 1] and song == c[k - 1]:
                    now[j][k] = last[j - 1][k - 1] + 1
                else:
                    now[j][k] = max(last[j][k], max(now[j - 1][k], now[j][k - 1]))
        last = now
    return last[len(b)][len(c)]
`,cpp:`int sharedPlaylist(vector<int>& a, vector<int>& b, vector<int>& c) {
    vector<vector<int>> last((int) b.size() + 1, vector<int>((int) c.size() + 1));
    for (int song : a) {
        vector<vector<int>> now((int) b.size() + 1, vector<int>((int) c.size() + 1));
        for (int j = 1; j <= (int) b.size(); j++) {
            for (int k = 1; k <= (int) c.size(); k++) {
                if (song == b[j - 1] && song == c[k - 1]) {
                    now[j][k] = last[j - 1][k - 1] + 1;
                } else {
                    now[j][k] = max(last[j][k], max(now[j - 1][k], now[j][k - 1]));
                }
            }
        }
        last = now;
    }
    return last[(int) b.size()][(int) c.size()];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SharedPlaylist(int[] a, int[] b, int[] c) {
        int[][] last = Enumerable.Range(0, b.Length + 1).Select(_ => new int[c.Length + 1]).ToArray();
        foreach (int song in a) {
            int[][] now = Enumerable.Range(0, b.Length + 1).Select(_ => new int[c.Length + 1]).ToArray();
            for (int j = 1; j <= b.Length; j++) {
                for (int k = 1; k <= c.Length; k++) {
                    if (song == b[j - 1] && song == c[k - 1]) {
                        now[j][k] = last[j - 1][k - 1] + 1;
                    } else {
                        now[j][k] = Math.Max(last[j][k], Math.Max(now[j - 1][k], now[j][k - 1]));
                    }
                }
            }
            last = now;
        }
        return last[b.Length][c.Length];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int sharedPlaylist(int* a, int aSize, int* b, int bSize, int* c, int cSize) {
    int** last = grid_int(bSize + 1, cSize + 1);
    for (int i = 0; i < aSize; i++) {
        int song = a[i];
        int** now = grid_int(bSize + 1, cSize + 1);
        for (int j = 1; j <= bSize; j++) {
            for (int k = 1; k <= cSize; k++) {
                if (song == b[j - 1] && song == c[k - 1]) {
                    now[j][k] = last[j - 1][k - 1] + 1;
                } else {
                    now[j][k] = max(last[j][k], max(now[j - 1][k], now[j][k - 1]));
                }
            }
        }
        last = now;
    }
    return last[bSize][cSize];
}
`}},n2097:{question:"A driver must make all deliveries in `tours`, but chooses the order. For the delivery `[need, change]`, the tank must have at least `need` litres before the start. After it, the tank has `change` litres more or less, because some customers also sell petrol. `change` can be negative, but `need` is always large enough for it, so need + change >= 0.\nReturn the smallest number of litres in the tank at the beginning so that all deliveries are possible.",limits:`- 1 to 100,000 deliveries
- 0 <= need <= 10,000 and -10,000 <= change <= 10,000`,note:`Begin with 7 litres. The second delivery makes it 11, and the fourth one makes it 12. The first one leaves 9, and this is just enough for the third one.`,hints:[`Which deliveries should come first: those that bring petrol, or those that use it?`,`Those that bring petrol, and among them, the ones with the smallest need first. They only help the others.`,`And the ones that use petrol? Think of the day backwards. Then such a delivery brings petrol, and it needs need + change litres.`],solution:"Deliveries that bring petrol never hurt, so they come first. Among them, begin with the smallest need: whatever is possible now makes the next ones easier. For the deliveries that use petrol, look at the day backwards. Then such a delivery starts with need + change or more litres, and it gives petrol back. So backwards, the ones with the smallest need + change come first. Forwards, that means: sort them by need + change, from large to small. You can check this with two neighbours: exchanging them to this order never needs more petrol. When the order is fixed, the start is easy. Keep the sum of all changes so far. Before each delivery, start + sum must be at least `need`, so the start must be at least need - sum. Take the largest of these values, and at least 0. The sorting takes O(n log n), and the memory is O(n).",tests:{sig:`int startLitres(int[][] tours)`,tests:[[[[[8,-3],[2,4],[9,-8],[7,1]]],`7`],[[[[5,-5],[5,-5]]],`10`],[[[[9,-8]]],`9`],[[[[8,-5],[0,0],[9,5]]],`9`],[[[[4,-4],[7,2],[7,-1],[8,-4],[7,4]]],`7`],[[[[4,0],[5,-3],[1,5],[9,3],[4,5],[6,-2]]],`1`],[[[[6,1],[4,4],[0,3],[8,-3],[9,1],[1,4]]],`0`],[[[[1,1],[4,-3],[7,4],[1,0],[5,-1],[9,5]]],`6`],[[[[0,1],[5,4],[1,5],[4,4],[1,4],[5,-5]]],`0`],[[[[4,-1],[0,1],[5,-2],[7,3],[6,-3],[3,2]]],`4`],[[[[4,-2],[4,1],[7,-2],[9,5],[4,0],[2,-1]]],`8`]],seed:1097,speed:`123711136`},answers:{java:`import java.util.*;

class Solution {
    static int startLitres(int[][] tours) {
        int n = tours.length;
        int[][] order = new int[n][3];
        for (int i = 0; i < n; i++) {
            int need = tours[i][0], change = tours[i][1];
            order[i][0] = need - 100000;
            if (change < 0) order[i][0] = 100000 - need - change;
            order[i][1] = need;
            order[i][2] = change;
        }
        Arrays.sort(order, (a, b) -> Integer.compare(a[0], b[0]));
        int start = 0, sum = 0;
        for (int[] t : order) {
            start = Math.max(start, t[1] - sum);
            sum += t[2];
        }
        return start;
    }
}
`,pseudo:`function startLitres(tours)
    n = length(tours)
    order = new table of n by 3, all 0
    for i from 0 to n - 1
        need = tours[i][0]
        change = tours[i][1]
        order[i][0] = need - 100000
        if change < 0
            order[i][0] = 100000 - need - change
        order[i][1] = need
        order[i][2] = change
    sort order by item[0]
    start = 0
    sum = 0
    for each t in order
        start = max(start, t[1] - sum)
        sum = sum + t[2]
    return start`,python:`from prelude import *


def start_litres(tours):
    n = len(tours)
    order = [[0] * 3 for _ in range(n)]
    for i in range(n):
        need = tours[i][0]
        change = tours[i][1]
        order[i][0] = need - 100000
        if change < 0:
            order[i][0] = 100000 - need - change
        order[i][1] = need
        order[i][2] = change
    order.sort(key=lambda item: item[0])
    start = 0
    total = 0
    for t in order:
        start = max(start, t[1] - total)
        total += t[2]
    return start
`,cpp:`int startLitres(vector<vector<int>>& tours) {
    int n = (int) tours.size();
    vector<vector<int>> order(n, vector<int>(3));
    for (int i = 0; i < n; i++) {
        int need = tours[i][0], change = tours[i][1];
        order[i][0] = need - 100000;
        if (change < 0) order[i][0] = 100000 - need - change;
        order[i][1] = need;
        order[i][2] = change;
    }
    sort(order.begin(), order.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int start = 0, sum = 0;
    for (auto& t : order) {
        start = max(start, t[1] - sum);
        sum += t[2];
    }
    return start;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StartLitres(int[][] tours) {
        int n = tours.Length;
        int[][] order = Enumerable.Range(0, n).Select(_ => new int[3]).ToArray();
        for (int i = 0; i < n; i++) {
            int need = tours[i][0], change = tours[i][1];
            order[i][0] = need - 100000;
            if (change < 0) order[i][0] = 100000 - need - change;
            order[i][1] = need;
            order[i][2] = change;
        }
        Array.Sort(order, (a, b) => a[0].CompareTo(b[0]));
        int start = 0, sum = 0;
        foreach (int[] t in order) {
            start = Math.Max(start, t[1] - sum);
            sum += t[2];
        }
        return start;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int startLitres(int** tours, int toursSize, int* toursColSize) {
    int n = toursSize;
    int** order = grid_int(n, 3);
    for (int i = 0; i < n; i++) {
        int need = tours[i][0], change = tours[i][1];
        order[i][0] = need - 100000;
        if (change < 0) order[i][0] = 100000 - need - change;
        order[i][1] = need;
        order[i][2] = change;
    }
    qsort(order, n, sizeof(int*), by_first);
    int start = 0, sum = 0;
    for (int j = 0; j < n; j++) {
        int* t = order[j];
        start = max(start, t[1] - sum);
        sum += t[2];
    }
    return start;
}
`}},n2098:{question:`A snake lies in a small garden. 0 is grass and 1 is a stone. The snake covers grass fields, and each part of its body lies next to the part before, above, below, left or right.
The snake is shy and never touches itself: two parts of the body that don’t follow each other never lie on neighbouring fields. Return the number of fields of the longest snake that fits into the garden.`,limits:`- 1 to 5 rows and 1 to 4 columns`,note:`The snake lies around the stone with 7 fields. With 8 fields, its head would touch its tail. In the second garden, only 3 fields are possible.`,hints:[`Let the snake grow from each field. Which new fields are allowed for the head?`,`A grass field that is free and touches only one part of the snake: the head itself.`,`So before each step, count how many neighbours of the new field belong to the snake. If it is exactly 1, go there, and take the step back afterwards.`],solution:`Use backtracking. Try each grass field as the tail, and let the snake grow step by step at its head. A new field is allowed if it is grass, if it isn’t covered yet, and if exactly one of its neighbours belongs to the snake. This one is the head. If there were a second one, the snake would touch itself. For each allowed field, go there, search on, and then take the step back, so that the other directions start with the same snake. Remember the longest length that you ever see. The number of snakes grows quickly with the garden. But the rule about touching cuts off most ways, so for 5 × 4 fields, the search is still fast. There is no simple formula for the time. A rough upper end is F × 3^F for F fields, but the real number is far smaller. The memory is O(F).`,tests:{sig:`int longestSnake(int[][] garden)`,tests:[[[[[0,0,0],[0,1,0],[0,0,0]]],`7`],[[[[0,0],[0,0]]],`3`],[[[[0,0,0]]],`3`],[[[[0,0,0],[0,1,0],[0,1,0],[0,1,0]]],`9`],[[[[1,1],[0,0],[0,0],[0,0]]],`5`],[[[[0,0,0],[0,0,1],[0,1,0]]],`5`],[[[[0,0,1,0],[0,1,0,0]]],`3`],[[[[0,0,0,0]]],`4`],[[[[1,0,1],[1,0,0],[0,0,0]]],`4`],[[[[0,0,0,0],[0,0,0,0],[0,1,0,0],[0,0,0,1]]],`11`],[[[[0,0,0],[0,0,0]]],`5`]],seed:1098,speed:`14`},answers:{java:`import java.util.*;

class Solution {
    static int longestSnake(int[][] garden) {
        int longest = 0;
        for (int r = 0; r < garden.length; r++) {
            for (int c = 0; c < garden[0].length; c++) {
                if (garden[r][c] == 0) longest = Math.max(longest, grow(garden, r, c));
            }
        }
        return longest;
    }

    static int grow(int[][] garden, int r, int c) {
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int best = 0;
        garden[r][c] = 2;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y >= garden.length || x >= garden[0].length) continue;
            if (garden[y][x] != 0 || touching(garden, y, x) != 1) continue;
            best = Math.max(best, grow(garden, y, x));
        }
        garden[r][c] = 0;
        return best + 1;
    }

    static int touching(int[][] garden, int r, int c) {
        int parts = 0;
        if (r > 0 && garden[r - 1][c] == 2) parts++;
        if (c > 0 && garden[r][c - 1] == 2) parts++;
        if (r < garden.length - 1 && garden[r + 1][c] == 2) parts++;
        if (c < garden[0].length - 1 && garden[r][c + 1] == 2) parts++;
        return parts;
    }
}
`,pseudo:`function longestSnake(garden)
    longest = 0
    for r from 0 to length(garden) - 1
        for c from 0 to length(garden[0]) - 1
            if garden[r][c] == 0
                longest = max(longest, grow(garden, r, c))
    return longest

function grow(garden, r, c)
    dr = [1, -1, 0, 0]
    dc = [0, 0, 1, -1]
    best = 0
    garden[r][c] = 2
    for d from 0 to 3
        y = r + dr[d]
        x = c + dc[d]
        if y < 0 or x < 0 or y >= length(garden) or x >= length(garden[0])
            continue
        if garden[y][x] != 0 or touching(garden, y, x) != 1
            continue
        best = max(best, grow(garden, y, x))
    garden[r][c] = 0
    return best + 1

function touching(garden, r, c)
    parts = 0
    if r > 0 and garden[r - 1][c] == 2
        parts = parts + 1
    if c > 0 and garden[r][c - 1] == 2
        parts = parts + 1
    if r < length(garden) - 1 and garden[r + 1][c] == 2
        parts = parts + 1
    if c < length(garden[0]) - 1 and garden[r][c + 1] == 2
        parts = parts + 1
    return parts`,python:`from prelude import *


def longest_snake(garden):
    longest = 0
    for r in range(len(garden)):
        for c in range(len(garden[0])):
            if garden[r][c] == 0:
                longest = max(longest, grow(garden, r, c))
    return longest


def grow(garden, r, c):
    dr = [1, -1, 0, 0]
    dc = [0, 0, 1, -1]
    best = 0
    garden[r][c] = 2
    for d in range(4):
        y = r + dr[d]
        x = c + dc[d]
        if y < 0 or x < 0 or y >= len(garden) or x >= len(garden[0]):
            continue
        if garden[y][x] != 0 or touching(garden, y, x) != 1:
            continue
        best = max(best, grow(garden, y, x))
    garden[r][c] = 0
    return best + 1


def touching(garden, r, c):
    parts = 0
    if r > 0 and garden[r - 1][c] == 2:
        parts += 1
    if c > 0 and garden[r][c - 1] == 2:
        parts += 1
    if r < len(garden) - 1 and garden[r + 1][c] == 2:
        parts += 1
    if c < len(garden[0]) - 1 and garden[r][c + 1] == 2:
        parts += 1
    return parts
`,cpp:`int touching(vector<vector<int>>& garden, int r, int c) {
    int parts = 0;
    if (r > 0 && garden[r - 1][c] == 2) parts++;
    if (c > 0 && garden[r][c - 1] == 2) parts++;
    if (r < (int) garden.size() - 1 && garden[r + 1][c] == 2) parts++;
    if (c < (int) garden[0].size() - 1 && garden[r][c + 1] == 2) parts++;
    return parts;
}

int grow(vector<vector<int>>& garden, int r, int c) {
    vector<int> dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
    int best = 0;
    garden[r][c] = 2;
    for (int d = 0; d < 4; d++) {
        int y = r + dr[d], x = c + dc[d];
        if (y < 0 || x < 0 || y >= (int) garden.size() || x >= (int) garden[0].size()) continue;
        if (garden[y][x] != 0 || touching(garden, y, x) != 1) continue;
        best = max(best, grow(garden, y, x));
    }
    garden[r][c] = 0;
    return best + 1;
}

int longestSnake(vector<vector<int>>& garden) {
    int longest = 0;
    for (int r = 0; r < (int) garden.size(); r++) {
        for (int c = 0; c < (int) garden[0].size(); c++) {
            if (garden[r][c] == 0) longest = max(longest, grow(garden, r, c));
        }
    }
    return longest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestSnake(int[][] garden) {
        int longest = 0;
        for (int r = 0; r < garden.Length; r++) {
            for (int c = 0; c < garden[0].Length; c++) {
                if (garden[r][c] == 0) longest = Math.Max(longest, Grow(garden, r, c));
            }
        }
        return longest;
    }

    static int Grow(int[][] garden, int r, int c) {
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int best = 0;
        garden[r][c] = 2;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y >= garden.Length || x >= garden[0].Length) continue;
            if (garden[y][x] != 0 || Touching(garden, y, x) != 1) continue;
            best = Math.Max(best, Grow(garden, y, x));
        }
        garden[r][c] = 0;
        return best + 1;
    }

    static int Touching(int[][] garden, int r, int c) {
        int parts = 0;
        if (r > 0 && garden[r - 1][c] == 2) parts++;
        if (c > 0 && garden[r][c - 1] == 2) parts++;
        if (r < garden.Length - 1 && garden[r + 1][c] == 2) parts++;
        if (c < garden[0].Length - 1 && garden[r][c + 1] == 2) parts++;
        return parts;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int touching(int** garden, int gardenSize, int gardenCols, int r, int c) {
    int parts = 0;
    if (r > 0 && garden[r - 1][c] == 2) parts++;
    if (c > 0 && garden[r][c - 1] == 2) parts++;
    if (r < gardenSize - 1 && garden[r + 1][c] == 2) parts++;
    if (c < gardenCols - 1 && garden[r][c + 1] == 2) parts++;
    return parts;
}

static int grow(int** garden, int gardenSize, int gardenCols, int r, int c) {
    int dr[] = {1, -1, 0, 0};
    int dc[] = {0, 0, 1, -1};
    int best = 0;
    garden[r][c] = 2;
    for (int d = 0; d < 4; d++) {
        int y = r + dr[d], x = c + dc[d];
        if (y < 0 || x < 0 || y >= gardenSize || x >= gardenCols) continue;
        if (garden[y][x] != 0 || touching(garden, gardenSize, gardenCols, y, x) != 1) continue;
        best = max(best, grow(garden, gardenSize, gardenCols, y, x));
    }
    garden[r][c] = 0;
    return best + 1;
}

int longestSnake(int** garden, int gardenSize, int* gardenColSize) {
    int longest = 0;
    for (int r = 0; r < gardenSize; r++) {
        for (int c = 0; c < gardenColSize[0]; c++) {
            if (garden[r][c] == 0) longest = max(longest, grow(garden, gardenSize, gardenColSize[0], r, c));
        }
    }
    return longest;
}
`}},n2099:{question:"A scarf has a pattern that repeats again and again. You have already knitted the beginning, and each letter in `scarf` is a colour. At the end, the scarf must be one word that is repeated completely, **at least two times**.\nYou can only add colours at the end. Return the smallest number of colours that you must add.",limits:`- 1 to 100,000 small letters`,note:`With one more b, the scarf is rgb rgb. The second scarf is already ab ab.`,hints:[`If the repeated word has p letters, what must be true for the scarf that you have so far?`,`Each letter must be the same as the letter p places before. That means: the scarf without its first p letters is also the beginning of the scarf.`,`The table from the KMP method tells you all lengths of such pieces. For each possible p, calculate the length of the finished scarf.`],solution:`Assume that the repeated word has p letters. Then in the scarf so far, each letter is equal to the letter p places before. In other words: the last n - p letters are the same as the first n - p letters. Such a piece, which is a beginning and an end at the same time, is called a border. The table from KMP gives the longest border of the whole scarf, and then the next shorter ones, by jumping from border to border. For each border with b letters, p = n - b is a possible word length. The finished scarf has the smallest multiple of p that is at least n, and at least 2p. Take the shortest one of all possibilities. The empty border means p = n: knit the whole scarf a second time. Is the shortest p always the best one? Not always, so check all of them. The table takes O(n) time, and there are at most n borders. So the time and the memory are O(n).`,tests:{sig:`int coloursToAdd(String scarf)`,tests:[[[`rgbrg`],`1`],[[`abab`],`0`],[[`bbbabbbaa`],`9`],[[`aaaaa`],`0`],[[`b`],`1`],[[`baaaba`],`2`],[[`aaabaaabaaaa`],`6`],[[`ababa`],`1`],[[`babbbbabbbbaa`],`13`],[[`aa`],`0`],[[`bbbabbbbabba`],`12`]],seed:1099,speed:`0`},answers:{java:`import java.util.*;

class Solution {
    static int coloursToAdd(String scarf) {
        int n = scarf.length();
        int[] border = new int[n];
        for (int i = 1; i < n; i++) {
            int k = border[i - 1];
            while (k > 0 && scarf.charAt(k) != scarf.charAt(i)) k = border[k - 1];
            if (scarf.charAt(k) == scarf.charAt(i)) k++;
            border[i] = k;
        }
        int best = 2 * n, b = border[n - 1];
        while (b > 0) {
            int p = n - b;
            int length = (n + p - 1) / p * p;
            best = Math.min(best, Math.max(length, 2 * p));
            b = border[b - 1];
        }
        return best - n;
    }
}
`,pseudo:`function coloursToAdd(scarf)
    n = length(scarf)
    border = new array of n times 0
    for i from 1 to n - 1
        k = border[i - 1]
        while k > 0 and scarf[k] != scarf[i]
            k = border[k - 1]
        if scarf[k] == scarf[i]
            k = k + 1
        border[i] = k
    best = 2 * n
    b = border[n - 1]
    while b > 0
        p = n - b
        length = floor((n + p - 1) / p) * p
        best = min(best, max(length, 2 * p))
        b = border[b - 1]
    return best - n`,python:`from prelude import *


def colours_to_add(scarf):
    n = len(scarf)
    border = [0] * n
    for i in range(1, n):
        k = border[i - 1]
        while k > 0 and scarf[k] != scarf[i]:
            k = border[k - 1]
        if scarf[k] == scarf[i]:
            k += 1
        border[i] = k
    best = 2 * n
    b = border[n - 1]
    while b > 0:
        p = n - b
        length = ((n + p - 1) // p) * p
        best = min(best, max(length, 2 * p))
        b = border[b - 1]
    return best - n
`,cpp:`int coloursToAdd(string scarf) {
    int n = (int) scarf.size();
    vector<int> border(n);
    for (int i = 1; i < n; i++) {
        int k = border[i - 1];
        while (k > 0 && scarf[k] != scarf[i]) k = border[k - 1];
        if (scarf[k] == scarf[i]) k++;
        border[i] = k;
    }
    int best = 2 * n, b = border[n - 1];
    while (b > 0) {
        int p = n - b;
        int length = (n + p - 1) / p * p;
        best = min(best, max(length, 2 * p));
        b = border[b - 1];
    }
    return best - n;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ColoursToAdd(string scarf) {
        int n = scarf.Length;
        int[] border = new int[n];
        for (int i = 1; i < n; i++) {
            int k = border[i - 1];
            while (k > 0 && scarf[k] != scarf[i]) k = border[k - 1];
            if (scarf[k] == scarf[i]) k++;
            border[i] = k;
        }
        int best = 2 * n, b = border[n - 1];
        while (b > 0) {
            int p = n - b;
            int length = (n + p - 1) / p * p;
            best = Math.Min(best, Math.Max(length, 2 * p));
            b = border[b - 1];
        }
        return best - n;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int coloursToAdd(char* scarf) {
    int n = (int) strlen(scarf);
    int* border = calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) {
        int k = border[i - 1];
        while (k > 0 && scarf[k] != scarf[i]) k = border[k - 1];
        if (scarf[k] == scarf[i]) k++;
        border[i] = k;
    }
    int best = 2 * n, b = border[n - 1];
    while (b > 0) {
        int p = n - b;
        int length = (n + p - 1) / p * p;
        best = min(best, max(length, 2 * p));
        b = border[b - 1];
    }
    return best - n;
}
`}},n2100:{question:"In a company, the binary tree `root` shows who is the boss of whom: a node is the boss of its children. The value of a node tells how much fun this person brings to a party.\nNormally, a person and their direct boss should not both be invited, because they quarrel. But **one** such pair at the whole party is fine. Return the largest possible sum of fun.",limits:`- 1 to 50,000 people
- 0 <= value <= 10,000`,note:`Invite 5, 9 and 8. Only 5 and 9 quarrel. This gives 22. Without the exception, 9 + 8 = 17 is the best.`,hints:[`First solve it without the exception. What must a child tell its parent?`,`Two results: the best sum if the child is invited, and the best sum if it is not. How do you add the exception?`,`Double the results: with no quarrel below, and with at most one quarrel below. The one quarrel can lie on the left, on the right, or between the node and one child.`],solution:`Without the exception, each node returns two numbers: the best sum with this node and without it. With the exception, each node returns four numbers: with or without the node, and with no quarrel or at most one quarrel below. Let L and R be the results of the children. If the node is not invited, each child is free, so take the better one of its two numbers. The one quarrel can be on the left or on the right. If the node is invited, the children stay at home normally. The quarrel can be on the left, on the right, or between the node and one child: then this child is invited, but nothing else may quarrel. Take the largest sum each time. The answer is the better one of the two numbers with at most one quarrel at the root. Each node takes O(1) work, so the time is O(n). The memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int mostFun(TreeNode root)`,tests:[[[[`5`,`9`,`1`,`4`,`2`,`null`,`8`]],`22`],[[[`3`,`4`]],`7`],[[[`2`]],`2`],[[[`1`,`1`,`2`]],`3`],[[[`0`,`0`,`1`,`null`,`4`,`4`]],`9`],[[[`3`,`1`,`2`,`2`,`4`,`0`]],`11`],[[[`4`,`4`,`6`,`2`,`0`,`5`,`2`,`null`,`2`]],`17`],[[[`7`,`5`,`3`,`0`,`null`,`3`,`6`,`null`,`8`,`null`,`7`,`null`,`null`,`2`,`4`]],`33`],[[[`2`,`8`,`7`,`null`,`2`,`null`,`null`,`0`,`null`,`4`,`null`,`9`,`9`,`4`,`3`,`null`,`3`]],`37`],[[[`4`,`6`,`null`,`6`,`0`,`12`,`0`,`1`,`6`,`2`,`1`,`2`]],`31`],[[[`15`,`3`,`11`,`9`,`4`,`13`,`0`,`null`,`7`,`4`,`5`,`3`]],`53`]],seed:1100,speed:`159167642`},answers:{java:`import java.util.*;

class Solution {
    static int mostFun(TreeNode root) {
        int[] r = party(root);
        return Math.max(r[1], r[3]);
    }

    static int[] party(TreeNode node) {
        int[] r = new int[4];
        if (node == null) return r;
        int[] a = party(node.left), b = party(node.right);
        int a0 = Math.max(a[0], a[2]), a1 = Math.max(a[1], a[3]);
        int b0 = Math.max(b[0], b[2]), b1 = Math.max(b[1], b[3]);
        r[0] = a0 + b0;
        r[1] = Math.max(a1 + b0, a0 + b1);
        r[2] = node.val + a[0] + b[0];
        int one = Math.max(a[1] + b[0], a[0] + b[1]);
        int own = Math.max(a[2] + b[0], a[0] + b[2]);
        r[3] = node.val + Math.max(one, own);
        return r;
    }
}
`,pseudo:`function mostFun(root)
    r = party(root)
    return max(r[1], r[3])

function party(node)
    r = new array of 4 times 0
    if node is none
        return r
    a = party(node.left)
    b = party(node.right)
    a0 = max(a[0], a[2])
    a1 = max(a[1], a[3])
    b0 = max(b[0], b[2])
    b1 = max(b[1], b[3])
    r[0] = a0 + b0
    r[1] = max(a1 + b0, a0 + b1)
    r[2] = node.val + a[0] + b[0]
    one = max(a[1] + b[0], a[0] + b[1])
    own = max(a[2] + b[0], a[0] + b[2])
    r[3] = node.val + max(one, own)
    return r`,python:`from prelude import *


def most_fun(root):
    r = party(root)
    return max(r[1], r[3])


def party(node):
    r = [0] * 4
    if node is None:
        return r
    a = party(node.left)
    b = party(node.right)
    a0 = max(a[0], a[2])
    a1 = max(a[1], a[3])
    b0 = max(b[0], b[2])
    b1 = max(b[1], b[3])
    r[0] = a0 + b0
    r[1] = max(a1 + b0, a0 + b1)
    r[2] = node.val + a[0] + b[0]
    one = max(a[1] + b[0], a[0] + b[1])
    own = max(a[2] + b[0], a[0] + b[2])
    r[3] = node.val + max(one, own)
    return r
`,cpp:`vector<int> party(TreeNode* node) {
    vector<int> r(4);
    if (node == nullptr) return r;
    vector<int> a = party(node->left), b = party(node->right);
    int a0 = max(a[0], a[2]), a1 = max(a[1], a[3]);
    int b0 = max(b[0], b[2]), b1 = max(b[1], b[3]);
    r[0] = a0 + b0;
    r[1] = max(a1 + b0, a0 + b1);
    r[2] = node->val + a[0] + b[0];
    int one = max(a[1] + b[0], a[0] + b[1]);
    int own = max(a[2] + b[0], a[0] + b[2]);
    r[3] = node->val + max(one, own);
    return r;
}

int mostFun(TreeNode* root) {
    vector<int> r = party(root);
    return max(r[1], r[3]);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostFun(TreeNode root) {
        int[] r = Party(root);
        return Math.Max(r[1], r[3]);
    }

    static int[] Party(TreeNode node) {
        int[] r = new int[4];
        if (node == null) return r;
        int[] a = Party(node.left), b = Party(node.right);
        int a0 = Math.Max(a[0], a[2]), a1 = Math.Max(a[1], a[3]);
        int b0 = Math.Max(b[0], b[2]), b1 = Math.Max(b[1], b[3]);
        r[0] = a0 + b0;
        r[1] = Math.Max(a1 + b0, a0 + b1);
        r[2] = node.val + a[0] + b[0];
        int one = Math.Max(a[1] + b[0], a[0] + b[1]);
        int own = Math.Max(a[2] + b[0], a[0] + b[2]);
        r[3] = node.val + Math.Max(one, own);
        return r;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int* party(struct TreeNode* node) {
    int* r = calloc(4, sizeof(int));
    if (node == NULL) return r;
    int* a = party(node->left);
    int* b = party(node->right);
    int a0 = max(a[0], a[2]), a1 = max(a[1], a[3]);
    int b0 = max(b[0], b[2]), b1 = max(b[1], b[3]);
    r[0] = a0 + b0;
    r[1] = max(a1 + b0, a0 + b1);
    r[2] = node->val + a[0] + b[0];
    int one = max(a[1] + b[0], a[0] + b[1]);
    int own = max(a[2] + b[0], a[0] + b[2]);
    r[3] = node->val + max(one, own);
    return r;
}

int mostFun(struct TreeNode* root) {
    int* r = party(root);
    return max(r[1], r[3]);
}
`}}};export{e as default};