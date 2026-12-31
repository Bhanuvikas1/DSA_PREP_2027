var e={n2121:{question:"`meal[i]` is the number of the meal that a family eats on day i. When a meal is eaten again, the children complain about how many days they had to wait since the last time.\nReturn the **longest** waiting time between a meal and the next time that the same meal is eaten, or 0 if no meal is eaten twice.",limits:`- 1 to 100,000 days
- 1 <= meal[i] <= 1,000,000,000`,note:`The meal 9 is eaten on day 1 and then on day 4, so the children wait 3 days. For the meal 4, the waits are 2 days and 1 day.`,hints:[`What must you know about a meal when you see it again?`,`Only the day on which it was eaten the last time.`,`Keep a map: meal → last day. First calculate the wait, and then write the new day into the map.`],solution:`Walk through the days, and keep a map that holds the last day for each meal. When the meal of today is already in the map, the wait is today minus this last day. Compare it with the longest wait so far. Then write today into the map, because the next wait is counted from here. The order is important: if you write today first, the wait would always be 0. Comparing each pair of days would take O(n²), but the map gives the last day in O(1). So the time is O(n), and the memory is O(n) for the different meals.`,tests:{sig:`int longestWait(int[] meal)`,tests:[[[[4,9,4,4,9,7]],`3`],[[[1,2,3]],`0`],[[[4]],`0`],[[[8,8,2]],`1`],[[[5,1,6,1,4]],`2`],[[[2,1,2,6,8,3]],`2`],[[[6,1,3,7,1,2,7,1]],`3`],[[[7,2,4,4,4,7,4,5,6,6]],`5`],[[[1,1,2,1,2,1,1,1,2,1,1,1]],`4`],[[[2,3,1,2,4,3,2,1,2,1,4,2,2,3]],`8`],[[[2,6,5,1,2,6,2,7,3,6,1,3,1,7,7,4]],`7`]],seed:1121,speed:`99582`},answers:{java:`import java.util.*;

class Solution {
    static int longestWait(int[] meal) {
        Map<Integer, Integer> last = new HashMap<>();
        int best = 0;
        for (int day = 0; day < meal.length; day++) {
            if (last.containsKey(meal[day])) best = Math.max(best, day - last.get(meal[day]));
            last.put(meal[day], day);
        }
        return best;
    }
}
`,pseudo:`function longestWait(meal)
    last = new map
    best = 0
    for day from 0 to length(meal) - 1
        if meal[day] is in last
            best = max(best, day - last[meal[day]])
        last[meal[day]] = day
    return best`,python:`from prelude import *


def longest_wait(meal):
    last = {}
    best = 0
    for day in range(len(meal)):
        if meal[day] in last:
            best = max(best, day - last[meal[day]])
        last[meal[day]] = day
    return best
`,cpp:`int longestWait(vector<int>& meal) {
    unordered_map<int, int> last;
    int best = 0;
    for (int day = 0; day < (int) meal.size(); day++) {
        if (last.count(meal[day])) best = max(best, day - last[meal[day]]);
        last[meal[day]] = day;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestWait(int[] meal) {
        Dictionary<int, int> last = new Dictionary<int, int>();
        int best = 0;
        for (int day = 0; day < meal.Length; day++) {
            if (last.ContainsKey(meal[day])) best = Math.Max(best, day - last[meal[day]]);
            last[meal[day]] = day;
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
static long long map_get(Map* m, long long key) {                // 0 if the key is missing
    if (m->size == 0) return 0;
    int i = map_slot(m, key);
    return m->used[i] ? m->values[i] : 0;
}
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int longestWait(int* meal, int mealSize) {
    Map last = {0};
    int best = 0;
    for (int day = 0; day < mealSize; day++) {
        if (map_has(&last, meal[day])) best = max(best, day - map_get(&last, meal[day]));
        map_put(&last, meal[day], day);
    }
    return best;
}
`}},n2122:{question:`A toy train is a linked list, and each node holds the colour of a wagon. Leo likes parts of the train where all wagons have the same colour.
Return the largest number of wagons with the same colour that hang directly one behind the other.`,limits:`- 1 to 50,000 wagons
- 1 <= colour <= 1,000`,note:`Three wagons of the colour 5 hang together. The colour 3 also appears three times, but not in one piece.`,hints:[`Compare each wagon with the one before it.`,`If the colour is the same, the current part gets longer. If not, a new part begins.`,`The new part does not begin with 0 wagons, but with 1.`],solution:`Walk through the list once, and count how long the current part is. If a wagon has the same colour as the one before, add 1. Otherwise, a new part begins, and its length is 1, because the wagon itself belongs to it. After each wagon, compare the count with the best one so far. If you only compare when a colour ends, you easily forget the last part of the train. The time is O(n), and the memory is O(1).`,tests:{sig:`int longestPart(ListNode head)`,tests:[[[[3,3,5,5,5,3]],`3`],[[[8]],`1`],[[[3]],`1`],[[[1,1,1]],`3`],[[[1,1,1,1,1]],`5`],[[[2,2,2,3,3,3]],`3`],[[[3,2,3,1,3,1,2,3]],`1`],[[[1,1,1,1,1,1,1,1,1,1]],`10`],[[[1,1,1,1,1,1,1,1,1,1,1,1]],`12`],[[[1,1,1,1,1,1,1,1,1,1,1,1,1,1]],`14`],[[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],`16`]],seed:1122,speed:`11`},answers:{java:`import java.util.*;

class Solution {
    static int longestPart(ListNode head) {
        int best = 1, now = 1;
        ListNode node = head;
        while (node.next != null) {
            if (node.next.val == node.val) now++;
            else now = 1;
            best = Math.max(best, now);
            node = node.next;
        }
        return best;
    }
}
`,pseudo:`function longestPart(head)
    best = 1
    now = 1
    node = head
    while node.next is not none
        if node.next.val == node.val
            now = now + 1
        else
            now = 1
        best = max(best, now)
        node = node.next
    return best`,python:`from prelude import *


def longest_part(head):
    best = 1
    now = 1
    node = head
    while node.next is not None:
        if node.next.val == node.val:
            now += 1
        else:
            now = 1
        best = max(best, now)
        node = node.next
    return best
`,cpp:`int longestPart(ListNode* head) {
    int best = 1, now = 1;
    ListNode* node = head;
    while (node->next != nullptr) {
        if (node->next->val == node->val) now++;
        else now = 1;
        best = max(best, now);
        node = node->next;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestPart(ListNode head) {
        int best = 1, now = 1;
        ListNode node = head;
        while (node.next != null) {
            if (node.next.val == node.val) now++;
            else now = 1;
            best = Math.Max(best, now);
            node = node.next;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestPart(struct ListNode* head) {
    int best = 1, now = 1;
    struct ListNode* node = head;
    while (node->next != NULL) {
        if (node->next->val == node->val) now++;
        else now = 1;
        best = max(best, now);
        node = node->next;
    }
    return best;
}
`}},n2123:{question:"A hotel has a list `guests` with the names of all guests. In an old guest book, rain has made some letters unreadable. Each entry of `book` is the **beginning** of a name, and a letter that nobody can read is written as `?`. It can stand for any single letter.\nFor each entry, return how many names in the list can begin like this.",limits:`- 1 to 5,000 names with 1 to 10 small letters, and names can appear several times
- 1 to 1,000 entries with 1 to 10 characters, each one with at most 2 question marks`,note:`The entry m?r fits mara and mira. The entry t?m? fits nobody, because tom has only three letters.`,hints:[`Comparing each entry with each name takes a lot of time. Many names begin with the same letters. How can you use this?`,`Put the names into a trie, and count in each node how many names go through it.`,`A normal letter follows one link. For a question mark, follow all links and add up the results.`],solution:`A trie is a tree of letters: names with the same beginning share the same path. In each node, we count how many names go through it. To answer an entry without question marks, walk down letter by letter, and the count in the last node is the answer. For a question mark, any letter is possible, so follow all links from this node and add up the results. This is a small search with recursion. If a link is missing, no name fits, and this branch gives 0. With at most 2 question marks, there are at most 26 × 26 branches, and usually far fewer. Building the trie takes O(all letters of the names). The memory is O(26 × nodes).`,tests:{sig:`int[] fitting(String[] guests, String[] book)`,tests:[[[[`mara`,`mira`,`mila`,`tom`],[`m?r`,`mi`,`t?m?`,`?`]],`[2,2,0,4]`],[[[`a`],[`b`,`a`]],`[0,1]`],[[[`bac`,`acca`,`cabc`,`bccb`,`bab`],[`?cc`,`?`]],`[2,5]`],[[[`bbca`,`acbb`,`baaa`,`aaaa`,`aaaa`],[`?`]],`[5]`],[[[`cb`,`bcc`,`bc`,`ac`,`bbb`,`b`,`c`,`b`],[`cb`,`bb`,`?`,`??c`]],`[1,1,8,1]`],[[[`aa`,`abb`,`abb`,`b`,`bc`,`a`,`aaa`],[`a?a`,`a?`]],`[1,4]`],[[[`a`,`abc`],[`abc`,`?bc`,`a`,`?`]],`[1,1,2,2]`],[[[`cc`,`bc`,`baa`,`ab`,`c`,`ccb`],[`a?`,`cc?`,`cc`,`?b`]],`[1,1,2,1]`],[[[`ccc`],[`?`,`?`,`?c`,`?cc`,`ccc`]],`[1,1,1,1,1]`],[[[`c`,`acb`,`bca`,`bcba`,`caca`,`b`,`a`,`cc`],[`?`,`?`,`c?`]],`[8,8,2]`],[[[`ccac`,`b`,`a`,`cac`],[`ca?`]],`[1]`]],seed:1123,speed:`#3172:9b9e12bc`},answers:{java:`import java.util.*;

class Solution {
    static int[] fitting(String[] guests, String[] book) {
        int all = 1, nodes = 1;
        for (String name : guests) all += name.length();
        int[][] next = new int[all][26];
        int[] through = new int[all];
        for (String name : guests) {
            int node = 0;
            for (int i = 0; i < name.length(); i++) {
                int c = name.charAt(i) - 'a';
                if (next[node][c] == 0) {
                    next[node][c] = nodes;
                    nodes++;
                }
                node = next[node][c];
                through[node]++;
            }
        }
        int[] result = new int[book.length];
        for (int i = 0; i < book.length; i++) result[i] = walk(next, through, book[i], 0, 0);
        return result;
    }

    static int walk(int[][] next, int[] through, String entry, int place, int node) {
        if (place == entry.length()) return through[node];
        char c = entry.charAt(place);
        int sum = 0;
        for (int k = 0; k < 26; k++) {
            if (next[node][k] == 0) continue;
            if (c != '?' && c - 'a' != k) continue;
            sum += walk(next, through, entry, place + 1, next[node][k]);
        }
        return sum;
    }
}
`,pseudo:`function fitting(guests, book)
    all = 1
    nodes = 1
    for each name in guests
        all = all + length(name)
    next = new table of all by 26, all 0
    through = new array of all times 0
    for each name in guests
        node = 0
        for i from 0 to length(name) - 1
            c = name[i] - 'a'
            if next[node][c] == 0
                next[node][c] = nodes
                nodes = nodes + 1
            node = next[node][c]
            through[node] = through[node] + 1
    result = new array of length(book) times 0
    for i from 0 to length(book) - 1
        result[i] = walk(next, through, book[i], 0, 0)
    return result

function walk(next, through, entry, place, node)
    if place == length(entry)
        return through[node]
    c = entry[place]
    sum = 0
    for k from 0 to 25
        if next[node][k] == 0
            continue
        if c != '?' and c - 'a' != k
            continue
        sum = sum + walk(next, through, entry, place + 1, next[node][k])
    return sum`,python:`from prelude import *


def fitting(guests, book):
    all_ = 1
    nodes = 1
    for name in guests:
        all_ += len(name)
    next_ = [[0] * 26 for _ in range(all_)]
    through = [0] * all_
    for name in guests:
        node = 0
        for i in range(len(name)):
            c = ord(name[i]) - ord("a")
            if next_[node][c] == 0:
                next_[node][c] = nodes
                nodes += 1
            node = next_[node][c]
            through[node] += 1
    result = [0] * len(book)
    for i in range(len(book)):
        result[i] = walk(next_, through, book[i], 0, 0)
    return result


def walk(next_, through, entry, place, node):
    if place == len(entry):
        return through[node]
    c = entry[place]
    total = 0
    for k in range(26):
        if next_[node][k] == 0:
            continue
        if c != "?" and ord(c) - ord("a") != k:
            continue
        total += walk(next_, through, entry, place + 1, next_[node][k])
    return total
`,cpp:`int walk(vector<vector<int>>& next, vector<int>& through, const string& entry, int place, int node) {
    if (place == (int) entry.size()) return through[node];
    char c = entry[place];
    int sum = 0;
    for (int k = 0; k < 26; k++) {
        if (next[node][k] == 0) continue;
        if (c != '?' && c - 'a' != k) continue;
        sum += walk(next, through, entry, place + 1, next[node][k]);
    }
    return sum;
}

vector<int> fitting(vector<string>& guests, vector<string>& book) {
    int all = 1, nodes = 1;
    for (const string& name : guests) all += (int) name.size();
    vector<vector<int>> next(all, vector<int>(26));
    vector<int> through(all);
    for (const string& name : guests) {
        int node = 0;
        for (int i = 0; i < (int) name.size(); i++) {
            int c = name[i] - 'a';
            if (next[node][c] == 0) {
                next[node][c] = nodes;
                nodes++;
            }
            node = next[node][c];
            through[node]++;
        }
    }
    vector<int> result((int) book.size());
    for (int i = 0; i < (int) book.size(); i++) result[i] = walk(next, through, book[i], 0, 0);
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Fitting(string[] guests, string[] book) {
        int all = 1, nodes = 1;
        foreach (string name in guests) all += name.Length;
        int[][] next = Enumerable.Range(0, all).Select(_ => new int[26]).ToArray();
        int[] through = new int[all];
        foreach (string name in guests) {
            int node = 0;
            for (int i = 0; i < name.Length; i++) {
                int c = name[i] - 'a';
                if (next[node][c] == 0) {
                    next[node][c] = nodes;
                    nodes++;
                }
                node = next[node][c];
                through[node]++;
            }
        }
        int[] result = new int[book.Length];
        for (int i = 0; i < book.Length; i++) result[i] = Walk(next, through, book[i], 0, 0);
        return result;
    }

    static int Walk(int[][] next, int[] through, string entry, int place, int node) {
        if (place == entry.Length) return through[node];
        char c = entry[place];
        int sum = 0;
        for (int k = 0; k < 26; k++) {
            if (next[node][k] == 0) continue;
            if (c != '?' && c - 'a' != k) continue;
            sum += Walk(next, through, entry, place + 1, next[node][k]);
        }
        return sum;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int walk(int** next, int* through, char* entry, int place, int node) {
    if (place == (int) strlen(entry)) return through[node];
    char c = entry[place];
    int sum = 0;
    for (int k = 0; k < 26; k++) {
        if (next[node][k] == 0) continue;
        if (c != '?' && c - 'a' != k) continue;
        sum += walk(next, through, entry, place + 1, next[node][k]);
    }
    return sum;
}

int* fitting(char** guests, int guestsSize, char** book, int bookSize, int* returnSize) {
    int all = 1, nodes = 1;
    for (int j = 0; j < guestsSize; j++) {
        char* name = guests[j];
        all += (int) strlen(name);
    }
    int** next = grid_int(all, 26);
    int* through = calloc(all, sizeof(int));
    for (int j = 0; j < guestsSize; j++) {
        char* name = guests[j];
        int node = 0;
        for (int i = 0; i < (int) strlen(name); i++) {
            int c = name[i] - 'a';
            if (next[node][c] == 0) {
                next[node][c] = nodes;
                nodes++;
            }
            node = next[node][c];
            through[node]++;
        }
    }
    int* result = calloc(bookSize, sizeof(int));
    for (int i = 0; i < bookSize; i++) result[i] = walk(next, through, book[i], 0, 0);
    *returnSize = bookSize;
    return result;
}
`}},n2124:{question:"Your day goes from the minute 0 to the minute `day`. Each appointment in `list` is `[from, to]`, and appointments can overlap, because you often send a colleague to one of them. You are free when there is no appointment.\nYou may cancel **one** appointment. Return the length of the longest free time without a break that you can have after that.",limits:`- 1 to 50,000 appointments in any order
- 0 <= from < to <= day <= 1,000,000,000`,note:`If you cancel the first one, you are free from 0 to 20. If you cancel the last one, you have only 0 to 10, 30 to 40 and 50 to 60.`,hints:[`Trying each appointment and calculating the free times again takes O(n²). Sort by the beginning. What does a free time before the appointment j depend on?`,`On the latest end of all appointments that began earlier. Which one of these should you cancel to make the free time longer?`,`The one with the latest end. Then the second latest end counts. So keep the two latest ends while you walk.`],solution:`Sort the appointments by their beginning. A free time always ends when an appointment begins, or at the end of the day. Look at one such point. Without cancelling, the free time before it starts at the latest end of all earlier appointments. If we want to make exactly this free time longer, only one choice helps: cancel the appointment with the latest end. Then the free time starts at the **second** latest end. So we only need the two latest ends so far, and we don’t have to try all appointments. Begin with both at 0, the start of the day. For each appointment, the possible free time is from - second latest end, and at the end of the day it is day - second latest end. Every other free time that can appear is smaller. The time is O(n log n) for the sorting, and after that one walk is enough.`,tests:{sig:`int longestFree(int[][] list, int day)`,tests:[[[[[10,30],[40,50],[20,45]],60],`20`],[[[[0,5]],5],`5`],[[[[10,11],[6,8],[2,8],[8,11],[1,4]],11],`2`],[[[[4,7]],7],`7`],[[[[2,10],[10,15],[1,9],[11,15]],15],`2`],[[[[11,12],[15,16],[0,8],[9,16],[4,8],[6,8]],16],`4`],[[[[5,6],[14,22],[6,10],[8,16],[26,34]],34],`12`],[[[[17,22],[11,16],[11,22],[21,22]],22],`11`],[[[[8,9],[5,9],[0,7],[5,9]],9],`5`],[[[[18,20],[18,20],[9,20]],20],`18`],[[[[13,24]],40],`40`]],seed:1124,speed:`268281`},answers:{java:`import java.util.*;

class Solution {
    static int longestFree(int[][] list, int day) {
        Arrays.sort(list, (a, b) -> Integer.compare(a[0], b[0]));
        int latest = 0, second = 0, best = 0;
        for (int[] a : list) {
            best = Math.max(best, a[0] - second);
            if (a[1] > latest) {
                second = latest;
                latest = a[1];
            } else {
                second = Math.max(second, a[1]);
            }
        }
        return Math.max(best, day - second);
    }
}
`,pseudo:`function longestFree(list, day)
    sort list by item[0]
    latest = 0
    second = 0
    best = 0
    for each a in list
        best = max(best, a[0] - second)
        if a[1] > latest
            second = latest
            latest = a[1]
        else
            second = max(second, a[1])
    return max(best, day - second)`,python:`from prelude import *


def longest_free(list_, day):
    list_.sort(key=lambda item: item[0])
    latest = 0
    second = 0
    best = 0
    for a in list_:
        best = max(best, a[0] - second)
        if a[1] > latest:
            second = latest
            latest = a[1]
        else:
            second = max(second, a[1])
    return max(best, day - second)
`,cpp:`int longestFree(vector<vector<int>>& list, int day) {
    sort(list.begin(), list.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int latest = 0, second = 0, best = 0;
    for (auto& a : list) {
        best = max(best, a[0] - second);
        if (a[1] > latest) {
            second = latest;
            latest = a[1];
        } else {
            second = max(second, a[1]);
        }
    }
    return max(best, day - second);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestFree(int[][] list, int day) {
        Array.Sort(list, (a, b) => a[0].CompareTo(b[0]));
        int latest = 0, second = 0, best = 0;
        foreach (int[] a in list) {
            best = Math.Max(best, a[0] - second);
            if (a[1] > latest) {
                second = latest;
                latest = a[1];
            } else {
                second = Math.Max(second, a[1]);
            }
        }
        return Math.Max(best, day - second);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int longestFree(int** list, int listSize, int* listColSize, int day) {
    qsort(list, listSize, sizeof(int*), by_first);
    int latest = 0, second = 0, best = 0;
    for (int i = 0; i < listSize; i++) {
        int* a = list[i];
        best = max(best, a[0] - second);
        if (a[1] > latest) {
            second = latest;
            latest = a[1];
        } else {
            second = max(second, a[1]);
        }
    }
    return max(best, day - second);
}
`}},n2125:{question:"Each door has a number in `door`. You choose one secret number `x`. The effort for a door is `door[i] XOR x`: write both numbers with ones and zeros, and put a 1 at each place where they differ.\nThe number x may have at most `k` ones. Return the smallest possible sum of the effort for all doors.",limits:`- 1 to 100,000 doors
- 0 <= door[i] < 2^20
- 0 <= k <= 20`,note:`With x = 4, the efforts are 2, 3, 0 and 5, and the sum is 10. With two ones, x = 6 would give 0 + 1 + 2 + 7 = 10 too.`,hints:[`Do the places of the binary numbers influence each other?`,`No. For each place, count how many doors have a 1 there. What does the sum win or lose if x has a 1 there too?`,`With c ones among n doors, a 1 at the place b changes the sum by (n - 2c) × 2^b. Take the k best wins.`],solution:`XOR works on each place alone, and no place influences another one. So look at one place b, which is worth 2^b, and let c be the number of doors with a 1 there. If x has a 0 at this place, the doors with a 1 pay, which is c × 2^b. If x has a 1, the other doors pay, which is (n - c) × 2^b. So the win is (2c - n) × 2^b, and it can be negative. We begin with x = 0, so the sum is just the sum of all numbers. Then we sort the wins of all 20 places and take the k best ones, but only if they are larger than 0. The largest place is not always the best one, because its win can be small or negative. Counting takes O(20 × n), and sorting 20 numbers is nothing. The memory is O(20). The sum needs 64 bits.`,tests:{sig:`long leastEffort(int[] door, int k)`,tests:[[[[6,7,4,1],1],`10`],[[[5,5],2],`0`],[[[3],3],`0`],[[[14,14,14],0],`42`],[[[15,0,11,10,2],4],`24`],[[[6,9,1,5,13,7],4],`29`],[[[13,13,13,4,15,15,13,13],1],`51`],[[[11,2,1,15,12,14,5,3,14,7],4],`66`],[[[6,13,15,15,13,1,5,13,13,15,6,13],0],`128`],[[[13,11,13,5,0,5,13,7,13,0,5,3,3,7],4],`72`],[[[15,15,6,11,10,10,1,2,11,10,0,6,6,14,15,14],1],`114`]],seed:1125,speed:`40888242523`},answers:{java:`import java.util.*;

class Solution {
    static long leastEffort(int[] door, int k) {
        int n = door.length;
        long sum = 0;
        long[] change = new long[20];
        for (int d : door) sum += d;
        for (int b = 0; b < 20; b++) {
            long ones = 0;
            for (int d : door) ones += (d >> b) & 1;
            change[b] = (n - 2 * ones) * (1 << b);
        }
        Arrays.sort(change);
        for (int i = 0; i < k; i++) {
            if (change[i] < 0) sum += change[i];
        }
        return sum;
    }
}
`,pseudo:`function leastEffort(door, k)
    n = length(door)
    sum = 0
    change = new array of 20 times 0
    for each d in door
        sum = sum + d
    for b from 0 to 19
        ones = 0
        for each d in door
            ones = ones + (bit b of d)
        change[b] = (n - 2 * ones) * 2^b
    sort change
    for i from 0 to k - 1
        if change[i] < 0
            sum = sum + change[i]
    return sum`,python:`from prelude import *


def least_effort(door, k):
    n = len(door)
    total = 0
    change = [0] * 20
    for d in door:
        total += d
    for b in range(20):
        ones = 0
        for d in door:
            ones += ((d >> b & 1))
        change[b] = (n - 2 * ones) * 2**b
    change.sort()
    for i in range(k):
        if change[i] < 0:
            total += change[i]
    return total
`,cpp:`long long leastEffort(vector<int>& door, int k) {
    int n = (int) door.size();
    long long sum = 0;
    vector<long long> change(20);
    for (int d : door) sum += d;
    for (int b = 0; b < 20; b++) {
        long long ones = 0;
        for (int d : door) ones += (d >> b) & 1;
        change[b] = (n - 2 * ones) * (1 << b);
    }
    sort(change.begin(), change.end());
    for (int i = 0; i < k; i++) {
        if (change[i] < 0) sum += change[i];
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LeastEffort(int[] door, int k) {
        int n = door.Length;
        long sum = 0;
        long[] change = new long[20];
        foreach (int d in door) sum += d;
        for (int b = 0; b < 20; b++) {
            long ones = 0;
            foreach (int d in door) ones += (d >> b) & 1;
            change[b] = (n - 2 * ones) * (1 << b);
        }
        Array.Sort(change);
        for (int i = 0; i < k; i++) {
            if (change[i] < 0) sum += change[i];
        }
        return sum;
    }
}
`,c:`static int by_long(const void* a, const void* b) {
    long long x = *(const long long*) a, y = *(const long long*) b;
    return (x > y) - (x < y);
}

long long leastEffort(int* door, int doorSize, int k) {
    int n = doorSize;
    long long sum = 0;
    long long* change = calloc(20, sizeof(long long));
    for (int j = 0; j < doorSize; j++) {
        int d = door[j];
        sum += d;
    }
    for (int b = 0; b < 20; b++) {
        long long ones = 0;
        for (int j = 0; j < doorSize; j++) {
            int d = door[j];
            ones += (d >> b) & 1;
        }
        change[b] = (n - 2 * ones) * (1 << b);
    }
    qsort(change, 20, sizeof(long long), by_long);
    for (int i = 0; i < k; i++) {
        if (change[i] < 0) sum += change[i];
    }
    return sum;
}
`}},n2126:{question:"`n` islands are connected by bridges, and the bridge i is `bridges[i] = [a, b]`. A storm destroys all bridges, one after another, in the order of the list.\nYou live on the island 0. For each destroyed bridge, return how many islands you can still reach directly after it falls. Your own island counts too.",limits:`- 2 to 50,000 islands, 1 to 50,000 bridges, and two islands can have several bridges`,note:`After the first bridge, all others still hold 0, 1, 2, 3 and 4 together. After the second one, only the island 2 is left for you, and then nobody.`,hints:[`Union-find can connect groups quickly, but it can’t cut them. What if you watch the storm backwards?`,`Backwards, the bridges are built one after another. This is what union-find can do.`,`Begin with no bridges, which is the situation after the last one fell. Write down the size of your group, then add the last bridge, and so on.`],solution:`After each bridge, we could search all islands that can be reached. With 50,000 bridges, this takes too long. Union-find is very fast, but it can only join groups and never cut them. The trick is to play the film backwards: at the end, there is no bridge at all. Then the last bridge comes back, then the one before it, and so on. Now groups are only joined. Before we add the bridge i, exactly the bridges after i are standing, and this is the situation directly after the bridge i fell. So write down the size of the group of the island 0 at this place, and then join. Each group keeps its size at its leader. The time is almost O(n + m), and the memory is O(n). Reading events backwards is a good idea whenever something is only destroyed.`,tests:{sig:`int[] stillReached(int n, int[][] bridges)`,tests:[[[5,[[1,2],[0,1],[2,0],[3,4],[1,4]]],`[5,2,1,1,1]`],[[2,[[0,1],[1,0]]],`[2,1]`],[[4,[[1,3],[0,1],[3,2],[2,0],[0,2],[3,1]]],`[4,4,2,2,1,1]`],[[6,[[2,5],[2,1],[2,3],[5,4],[4,2],[1,3],[1,0],[3,2],[5,3]]],`[6,6,6,6,5,2,1,1,1]`],[[5,[[3,2]]],`[1]`],[[3,[[1,0]]],`[1]`],[[4,[[0,3],[0,3],[2,1],[1,2],[2,0],[0,2]]],`[4,3,3,2,2,1]`],[[5,[[0,3],[3,4],[0,2]]],`[2,2,1]`],[[6,[[3,1],[2,0],[1,2],[3,1],[1,3],[3,5],[5,2]]],`[5,1,1,1,1,1,1]`],[[6,[[2,4],[5,2],[5,3],[5,4],[3,1],[5,2],[1,5]]],`[1,1,1,1,1,1,1]`],[[5,[[3,1],[3,0]]],`[2,1]`]],seed:1126,speed:`#200002:74bffc07`},answers:{java:`import java.util.*;

class Solution {
    static int[] stillReached(int n, int[][] bridges) {
        int[] parent = new int[n], size = new int[n], result = new int[bridges.length];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = bridges.length - 1; i >= 0; i--) {
            result[i] = size[leader(parent, 0)];
            int a = leader(parent, bridges[i][0]), b = leader(parent, bridges[i][1]);
            if (a == b) continue;
            if (size[a] < size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            parent[b] = a;
            size[a] += size[b];
        }
        return result;
    }

    static int leader(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function stillReached(n, bridges)
    parent = new array of n times 0
    size = new array of n times 0
    result = new array of length(bridges) times 0
    for i from 0 to n - 1
        parent[i] = i
        size[i] = 1
    for i from length(bridges) - 1 down to 0
        result[i] = size[leader(parent, 0)]
        a = leader(parent, bridges[i][0])
        b = leader(parent, bridges[i][1])
        if a == b
            continue
        if size[a] < size[b]
            t = a
            a = b
            b = t
        parent[b] = a
        size[a] = size[a] + size[b]
    return result

function leader(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def still_reached(n, bridges):
    parent = [0] * n
    size = [0] * n
    result = [0] * len(bridges)
    for i in range(n):
        parent[i] = i
        size[i] = 1
    for i in range(len(bridges) - 1, -1, -1):
        result[i] = size[leader(parent, 0)]
        a = leader(parent, bridges[i][0])
        b = leader(parent, bridges[i][1])
        if a == b:
            continue
        if size[a] < size[b]:
            t = a
            a = b
            b = t
        parent[b] = a
        size[a] += size[b]
    return result


def leader(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int leader(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

vector<int> stillReached(int n, vector<vector<int>>& bridges) {
    vector<int> parent(n), size(n), result((int) bridges.size());
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = (int) bridges.size() - 1; i >= 0; i--) {
        result[i] = size[leader(parent, 0)];
        int a = leader(parent, bridges[i][0]), b = leader(parent, bridges[i][1]);
        if (a == b) continue;
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[b] = a;
        size[a] += size[b];
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] StillReached(int n, int[][] bridges) {
        int[] parent = new int[n], size = new int[n], result = new int[bridges.Length];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = bridges.Length - 1; i >= 0; i--) {
            result[i] = size[Leader(parent, 0)];
            int a = Leader(parent, bridges[i][0]), b = Leader(parent, bridges[i][1]);
            if (a == b) continue;
            if (size[a] < size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            parent[b] = a;
            size[a] += size[b];
        }
        return result;
    }

    static int Leader(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int leader(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int* stillReached(int n, int** bridges, int bridgesSize, int* bridgesColSize, int* returnSize) {
    int* parent = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    int* result = calloc(bridgesSize, sizeof(int));
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = bridgesSize - 1; i >= 0; i--) {
        result[i] = size[leader(parent, 0)];
        int a = leader(parent, bridges[i][0]), b = leader(parent, bridges[i][1]);
        if (a == b) continue;
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[b] = a;
        size[a] += size[b];
    }
    *returnSize = bridgesSize;
    return result;
}
`}},n2127:{question:"A garden is a grid, and each number tells how pretty a field is. It can be negative. You want to build a frame of `h` rows and `w` columns: only the fields at the **edge** of this rectangle belong to the frame, and the inside doesn’t. You can’t turn the frame.\nReturn the largest possible sum of the fields in the frame.",limits:`- 2 to 500 rows and 2 to 500 columns
- 2 <= h <= rows, 2 <= w <= columns
- -1,000 <= field <= 1,000`,note:`On the left side, the frame has 1 + 2 + 3 + 4 + 5 + 1 + 1 + 1 = 18. The -9 is inside and doesn’t count.`,hints:[`How many frames are there? How long does it take to add up one of them field by field?`,`A frame is a rectangle without a smaller rectangle inside. How can you get the sum of a rectangle quickly?`,`With 2D prefix sums, each rectangle takes 4 lookups. The inside has h - 2 rows and w - 2 columns, and it can be empty.`],solution:`There can be about 60,000 or more places for the frame, and each one has up to 1,000 fields, so adding up each frame is slow. Think of the frame as a large rectangle minus the smaller rectangle inside it. The sum of any rectangle is quick with 2D prefix sums: pre[r][c] holds the sum of all fields above the row r and to the left of the column c. Then a rectangle is bottom right - top right - bottom left + top left. The last one is added again, because it was taken away twice. If h or w is 2, the inside has no fields. The formula gives 0 by itself in this case, because two of its borders are the same line. All numbers can be negative, so begin with the smallest possible value and not with 0. The time and the memory are O(rows × columns).`,tests:{sig:`int bestFrame(int[][] garden, int h, int w)`,tests:[[[[[1,2,3,0],[4,-9,5,2],[1,1,1,-3]],3,3],`18`],[[[[-1,-2],[-3,-4]],2,2],`-10`],[[[[6,7,-2,-3],[-2,9,2,-2],[8,2,5,7]],3,3],`26`],[[[[2,-5,0],[7,6,-3]],2,3],`7`],[[[[4,-5,-5,-4,4],[8,1,-1,-4,8],[7,9,2,-3,2]],2,5],`29`],[[[[5,3,3,4],[-1,1,-3,5]],2,4],`17`],[[[[3,5,6,-4],[0,3,2,9]],2,4],`24`],[[[[1,1],[5,4],[2,-1],[2,-1],[5,4]],3,2],`12`],[[[[8,8,-4],[2,-1,1],[-1,3,-5],[4,7,-5]],2,2],`17`],[[[[1,5,8,9],[-5,8,-4,1],[2,7,4,8],[6,1,6,6]],3,2],`28`],[[[[-3,0,6],[-5,3,7],[0,2,1],[8,-4,-4]],3,2],`19`]],seed:1127,speed:`63575`},answers:{java:`import java.util.*;

class Solution {
    static int bestFrame(int[][] garden, int h, int w) {
        int rows = garden.length, cols = garden[0].length, best = Integer.MIN_VALUE;
        int[][] pre = new int[rows + 1][cols + 1];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                pre[r + 1][c + 1] = garden[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
            }
        }
        for (int r = 0; r + h <= rows; r++) {
            for (int c = 0; c + w <= cols; c++) {
                int all = area(pre, r, c, r + h, c + w);
                int inside = area(pre, r + 1, c + 1, r + h - 1, c + w - 1);
                best = Math.max(best, all - inside);
            }
        }
        return best;
    }

    static int area(int[][] pre, int top, int left, int bottom, int right) {
        return pre[bottom][right] - pre[top][right] - pre[bottom][left] + pre[top][left];
    }
}
`,pseudo:`function bestFrame(garden, h, w)
    rows = length(garden)
    cols = length(garden[0])
    best = -infinity
    pre = new table of rows + 1 by cols + 1, all 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            pre[r + 1][c + 1] = garden[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c]
    r = 0
    while r + h <= rows
        c = 0
        while c + w <= cols
            all = area(pre, r, c, r + h, c + w)
            inside = area(pre, r + 1, c + 1, r + h - 1, c + w - 1)
            best = max(best, all - inside)
            c = c + 1
        r = r + 1
    return best

function area(pre, top, left, bottom, right)
    return pre[bottom][right] - pre[top][right] - pre[bottom][left] + pre[top][left]`,python:`from prelude import *


def best_frame(garden, h, w):
    rows = len(garden)
    cols = len(garden[0])
    best = -float("inf")
    pre = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            pre[r + 1][c + 1] = garden[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c]
    r = 0
    while r + h <= rows:
        c = 0
        while c + w <= cols:
            all_ = area(pre, r, c, r + h, c + w)
            inside = area(pre, r + 1, c + 1, r + h - 1, c + w - 1)
            best = max(best, all_ - inside)
            c += 1
        r += 1
    return best


def area(pre, top, left, bottom, right):
    return pre[bottom][right] - pre[top][right] - pre[bottom][left] + pre[top][left]
`,cpp:`int area(vector<vector<int>>& pre, int top, int left, int bottom, int right) {
    return pre[bottom][right] - pre[top][right] - pre[bottom][left] + pre[top][left];
}

int bestFrame(vector<vector<int>>& garden, int h, int w) {
    int rows = (int) garden.size(), cols = (int) garden[0].size(), best = INT_MIN;
    vector<vector<int>> pre(rows + 1, vector<int>(cols + 1));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            pre[r + 1][c + 1] = garden[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
        }
    }
    for (int r = 0; r + h <= rows; r++) {
        for (int c = 0; c + w <= cols; c++) {
            int all = area(pre, r, c, r + h, c + w);
            int inside = area(pre, r + 1, c + 1, r + h - 1, c + w - 1);
            best = max(best, all - inside);
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestFrame(int[][] garden, int h, int w) {
        int rows = garden.Length, cols = garden[0].Length, best = int.MinValue;
        int[][] pre = Enumerable.Range(0, rows + 1).Select(_ => new int[cols + 1]).ToArray();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                pre[r + 1][c + 1] = garden[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
            }
        }
        for (int r = 0; r + h <= rows; r++) {
            for (int c = 0; c + w <= cols; c++) {
                int all = Area(pre, r, c, r + h, c + w);
                int inside = Area(pre, r + 1, c + 1, r + h - 1, c + w - 1);
                best = Math.Max(best, all - inside);
            }
        }
        return best;
    }

    static int Area(int[][] pre, int top, int left, int bottom, int right) {
        return pre[bottom][right] - pre[top][right] - pre[bottom][left] + pre[top][left];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int area(int** pre, int top, int left, int bottom, int right) {
    return pre[bottom][right] - pre[top][right] - pre[bottom][left] + pre[top][left];
}

int bestFrame(int** garden, int gardenSize, int* gardenColSize, int h, int w) {
    int rows = gardenSize, cols = gardenColSize[0], best = INT_MIN;
    int** pre = grid_int(rows + 1, cols + 1);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            pre[r + 1][c + 1] = garden[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
        }
    }
    for (int r = 0; r + h <= rows; r++) {
        for (int c = 0; c + w <= cols; c++) {
            int all = area(pre, r, c, r + h, c + w);
            int inside = area(pre, r + 1, c + 1, r + h - 1, c + w - 1);
            best = max(best, all - inside);
        }
    }
    return best;
}
`}},n2128:{question:"A clown can tell a joke on each evening. If the joke is fresh, the evening i brings `laugh[i]` laughs. But if the clown told it on the evening before too, people laugh only half as much. On the third evening in a row, it is a quarter, then an eighth, and so on, always rounded down. After one evening without the joke, it is fresh again.\nReturn the largest possible number of laughs.",limits:`- 1 to 50,000 evenings
- 0 <= laugh[i] <= 10,000`,note:`The clown tells the joke on the evenings 0 and 1, on the evening 2, and on the evening 4: 8 + 10 + 3 + 30 = 51. But 20 + 6 + 30 = 56 is better, with breaks on the evenings 0 and 3.`,hints:[`For each evening, there are two choices. What does the value of the evening depend on?`,`Only on how many evenings in a row the clown told the joke before. When do the laughs become 0?`,`Because 10,000 < 2^14, after 14 evenings in a row, nothing is left. So a state for the length of the row, from 0 to 14, is enough.`],solution:`The value of an evening depends on one thing from the past: how many evenings in a row the joke was told directly before. So let best[s] be the most laughs so far if the last s evenings in a row had the joke, and s = 0 means that the last evening was a break. For a new evening, there are two choices. A break: the new best[0] is the largest of all old values. Telling the joke: best[s + 1] = old best[s] + laugh / 2^s. How large can s become? After 14 evenings, a joke with 10,000 laughs brings 0, and then a break is never worse. So 15 states are enough. If we go through the states from large to small, one list is enough. The time is O(15 × n), which is O(n), and the memory is O(15). Always telling the joke is wrong, and choosing every second evening is wrong too.`,tests:{sig:`int mostLaughs(int[] laugh)`,tests:[[[[8,20,12,4,30]],`56`],[[[5]],`5`],[[[6]],`6`],[[[5,13,19]],`24`],[[[6,3,19,5,21]],`46`],[[[22,3,12,13,16,27]],`67`],[[[6,10,24,28,4,4,30,6]],`78`],[[[21,7,21,23,11,21,10,22,24,30]],`126`],[[[19,1,29,28,29,27,8,27,30,24,18,18]],`159`],[[[0,1,28,17,2,24,6,3,15,3,8,29]],`108`],[[[16,7,10,20,11,27,29,22,2,10,19,10]],`113`]],seed:1128,speed:`160221821`},answers:{java:`import java.util.*;

class Solution {
    static int mostLaughs(int[] laugh) {
        int[] best = new int[16];
        for (int s = 1; s < 16; s++) best[s] = -1000000000;
        for (int l : laugh) {
            int rest = 0;
            for (int s = 0; s < 16; s++) rest = Math.max(rest, best[s]);
            for (int s = 15; s > 0; s--) best[s] = best[s - 1] + (l >> (s - 1));
            best[0] = rest;
        }
        int most = 0;
        for (int b : best) most = Math.max(most, b);
        return most;
    }
}
`,pseudo:`function mostLaughs(laugh)
    best = new array of 16 times 0
    for s from 1 to 15
        best[s] = -1000000000
    for each l in laugh
        rest = 0
        for s from 0 to 15
            rest = max(rest, best[s])
        for s from 15 down to 1
            best[s] = best[s - 1] + floor(l / 2^(s - 1))
        best[0] = rest
    most = 0
    for each b in best
        most = max(most, b)
    return most`,python:`from prelude import *


def most_laughs(laugh):
    best = [0] * 16
    for s in range(1, 16):
        best[s] = -1000000000
    for l in laugh:
        rest = 0
        for s in range(16):
            rest = max(rest, best[s])
        for s in range(15, 0, -1):
            best[s] = best[s - 1] + (l // 2**(s - 1))
        best[0] = rest
    most = 0
    for b in best:
        most = max(most, b)
    return most
`,cpp:`int mostLaughs(vector<int>& laugh) {
    vector<int> best(16);
    for (int s = 1; s < 16; s++) best[s] = -1000000000;
    for (int l : laugh) {
        int rest = 0;
        for (int s = 0; s < 16; s++) rest = max(rest, best[s]);
        for (int s = 15; s > 0; s--) best[s] = best[s - 1] + (l >> (s - 1));
        best[0] = rest;
    }
    int most = 0;
    for (int b : best) most = max(most, b);
    return most;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostLaughs(int[] laugh) {
        int[] best = new int[16];
        for (int s = 1; s < 16; s++) best[s] = -1000000000;
        foreach (int l in laugh) {
            int rest = 0;
            for (int s = 0; s < 16; s++) rest = Math.Max(rest, best[s]);
            for (int s = 15; s > 0; s--) best[s] = best[s - 1] + (l >> (s - 1));
            best[0] = rest;
        }
        int most = 0;
        foreach (int b in best) most = Math.Max(most, b);
        return most;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostLaughs(int* laugh, int laughSize) {
    int* best = calloc(16, sizeof(int));
    for (int s = 1; s < 16; s++) best[s] = -1000000000;
    for (int i = 0; i < laughSize; i++) {
        int l = laugh[i];
        int rest = 0;
        for (int s = 0; s < 16; s++) rest = max(rest, best[s]);
        for (int s = 15; s > 0; s--) best[s] = best[s - 1] + (l >> (s - 1));
        best[0] = rest;
    }
    int most = 0;
    for (int i = 0; i < 16; i++) {
        int b = best[i];
        most = max(most, b);
    }
    return most;
}
`}},n2129:JSON.parse('{"question":"`n` gardens are connected by n - 1 paths `[a, b]`, so there is exactly one way between each two gardens. In the garden i, you get `sweets[i]` sweets. If `sweets[i]` is 0, a dog lives there.\\nYou go for a walk that begins in any garden and ends in any garden, and you never go through a garden twice. You are brave enough for at most `k` dogs. Return the largest number of sweets that you can get.","limits":"- 1 to 5,000 gardens, 0 <= k <= 10\\n- 0 <= sweets[i] <= 10,000","note":"The walk 3, 4, 5 meets one dog and gives 5 + 9 = 14 sweets. With two dogs, the walk 2, 1, 3, 4, 5 would give 21.","hints":["Choose any garden as the top. Each walk has one highest garden. What do the two halves of the walk look like?","Both halves go straight down. So for each garden, calculate the best way down with at most j dogs, for each j.","To join two ways down at a garden, the numbers of dogs must fit together: i on one side and at most k - i on the other side, and the garden itself may have a dog too."],"solution":"Make the garden 0 the top of a tree. Each walk has exactly one highest garden, and from there, it goes down in at most two different branches. So for each garden v, we need down[v][j]: the most sweets on a way that begins at v and goes only down, with at most j dogs. We work from the bottom to the top, so all branches are ready when we need them. For each branch, first try to join: the ways that we already have at v with at most i dogs, and the new branch with at most k - i dogs. The dog in v itself is already counted in the first part. Then use the branch to improve down[v]: if v has a dog, only j - 1 dogs are left for the branch. By joining before improving, we never use the same branch twice. A garden with a dog and j = 0 is impossible, so it gets a very small number. The order from top to bottom comes from a queue, and we use it backwards, so no deep recursion is needed. The time is O(n × k), and the memory is O(n × k).","tests":{"sig":"int mostSweets(int[] sweets, int[][] paths, int k)","tests":[[[[4,0,7,5,0,9],[[0,1],[1,2],[1,3],[3,4],[4,5]],1],"14"],[[[0,0],[[0,1]],0],"0"],[[[3,3],[[0,1]],1],"6"],[[[0,9,0,7,0,0],[[0,1],[0,2],[1,3],[3,4],[0,5]],1],"16"],[[[0,0,0,1,5,1],[[0,1],[0,2],[1,3],[3,4],[0,5]],0],"6"],[[[0,0,1,4,0,9,2],[[0,1],[1,2],[1,3],[2,4],[1,5],[3,6]],3],"15"],[[[5,6,0,8,9,8,7,4],[[0,1],[0,2],[0,3],[1,4],[3,5],[4,6],[6,7]],1],"47"],[[[0,5,0,0,0],[[0,1],[1,2],[2,3],[2,4]],3],"5"],[[[7,0,0,4,0,5],[[0,1],[1,2],[1,3],[2,4],[3,5]],2],"16"],[[[9,0],[[0,1]],0],"9"],[[[2,8,8,0],[[0,1],[1,2],[1,3]],1],"18"]],"seed":1129,"speed":"843904"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int mostSweets(int[] sweets, int[][] paths, int k) {\\n        int n = sweets.length, m = paths.length, best = 0;\\n        int[] first = new int[n], other = new int[2 * m], order = new int[n], above = new int[n];\\n        int[][] down = new int[n][k + 1];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            for (int j = 0; j <= k; j++) down[i][j] = sweets[i];\\n            if (sweets[i] == 0) down[i][0] = -1000000000;\\n            best = Math.max(best, sweets[i]);\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = paths[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        above[0] = -1;\\n        int head = 0, tail = 1;\\n        while (head < tail) {\\n            int now = order[head];\\n            head++;\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = paths[e / 2][1 - e % 2];\\n                if (to == above[now]) continue;\\n                above[to] = now;\\n                order[tail] = to;\\n                tail++;\\n            }\\n        }\\n        for (int i = n - 1; i > 0; i--) {\\n            int v = order[i], up = above[v];\\n            for (int j = 0; j <= k; j++) best = Math.max(best, down[up][j] + down[v][k - j]);\\n            int dog = 0;\\n            if (sweets[up] == 0) dog = 1;\\n            for (int j = dog; j <= k; j++) {\\n                down[up][j] = Math.max(down[up][j], sweets[up] + down[v][j - dog]);\\n            }\\n        }\\n        return best;\\n    }\\n}\\n","pseudo":"function mostSweets(sweets, paths, k)\\n    n = length(sweets)\\n    m = length(paths)\\n    best = 0\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    order = new array of n times 0\\n    above = new array of n times 0\\n    down = new table of n by k + 1, all 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        for j from 0 to k\\n            down[i][j] = sweets[i]\\n        if sweets[i] == 0\\n            down[i][0] = -1000000000\\n        best = max(best, sweets[i])\\n    for e from 0 to 2 * m - 1\\n        from = paths[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    above[0] = -1\\n    head = 0\\n    tail = 1\\n    while head < tail\\n        now = order[head]\\n        head = head + 1\\n        e = first[now]\\n        while e >= 0\\n            to = paths[floor(e / 2)][1 - e % 2]\\n            if to == above[now]\\n                e = other[e]\\n                continue\\n            above[to] = now\\n            order[tail] = to\\n            tail = tail + 1\\n            e = other[e]\\n    for i from n - 1 down to 1\\n        v = order[i]\\n        up = above[v]\\n        for j from 0 to k\\n            best = max(best, down[up][j] + down[v][k - j])\\n        dog = 0\\n        if sweets[up] == 0\\n            dog = 1\\n        for j from dog to k\\n            down[up][j] = max(down[up][j], sweets[up] + down[v][j - dog])\\n    return best","python":"from prelude import *\\n\\n\\ndef most_sweets(sweets, paths, k):\\n    n = len(sweets)\\n    m = len(paths)\\n    best = 0\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    order = [0] * n\\n    above = [0] * n\\n    down = [[0] * (k + 1) for _ in range(n)]\\n    for i in range(n):\\n        first[i] = -1\\n        for j in range(k + 1):\\n            down[i][j] = sweets[i]\\n        if sweets[i] == 0:\\n            down[i][0] = -1000000000\\n        best = max(best, sweets[i])\\n    for e in range(2 * m):\\n        from_ = paths[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    above[0] = -1\\n    head = 0\\n    tail = 1\\n    while head < tail:\\n        now = order[head]\\n        head += 1\\n        e = first[now]\\n        while e >= 0:\\n            to = paths[e // 2][1 - e % 2]\\n            if to == above[now]:\\n                e = other[e]\\n                continue\\n            above[to] = now\\n            order[tail] = to\\n            tail += 1\\n            e = other[e]\\n    for i in range(n - 1, 0, -1):\\n        v = order[i]\\n        up = above[v]\\n        for j in range(k + 1):\\n            best = max(best, down[up][j] + down[v][k - j])\\n        dog = 0\\n        if sweets[up] == 0:\\n            dog = 1\\n        for j in range(dog, k + 1):\\n            down[up][j] = max(down[up][j], sweets[up] + down[v][j - dog])\\n    return best\\n","cpp":"int mostSweets(vector<int>& sweets, vector<vector<int>>& paths, int k) {\\n    int n = (int) sweets.size(), m = (int) paths.size(), best = 0;\\n    vector<int> first(n), other(2 * m), order(n), above(n);\\n    vector<vector<int>> down(n, vector<int>(k + 1));\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        for (int j = 0; j <= k; j++) down[i][j] = sweets[i];\\n        if (sweets[i] == 0) down[i][0] = -1000000000;\\n        best = max(best, sweets[i]);\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = paths[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    above[0] = -1;\\n    int head = 0, tail = 1;\\n    while (head < tail) {\\n        int now = order[head];\\n        head++;\\n        for (int e = first[now]; e >= 0; e = other[e]) {\\n            int to = paths[e / 2][1 - e % 2];\\n            if (to == above[now]) continue;\\n            above[to] = now;\\n            order[tail] = to;\\n            tail++;\\n        }\\n    }\\n    for (int i = n - 1; i > 0; i--) {\\n        int v = order[i], up = above[v];\\n        for (int j = 0; j <= k; j++) best = max(best, down[up][j] + down[v][k - j]);\\n        int dog = 0;\\n        if (sweets[up] == 0) dog = 1;\\n        for (int j = dog; j <= k; j++) {\\n            down[up][j] = max(down[up][j], sweets[up] + down[v][j - dog]);\\n        }\\n    }\\n    return best;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int MostSweets(int[] sweets, int[][] paths, int k) {\\n        int n = sweets.Length, m = paths.Length, best = 0;\\n        int[] first = new int[n], other = new int[2 * m], order = new int[n], above = new int[n];\\n        int[][] down = Enumerable.Range(0, n).Select(_ => new int[k + 1]).ToArray();\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            for (int j = 0; j <= k; j++) down[i][j] = sweets[i];\\n            if (sweets[i] == 0) down[i][0] = -1000000000;\\n            best = Math.Max(best, sweets[i]);\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = paths[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        above[0] = -1;\\n        int head = 0, tail = 1;\\n        while (head < tail) {\\n            int now = order[head];\\n            head++;\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = paths[e / 2][1 - e % 2];\\n                if (to == above[now]) continue;\\n                above[to] = now;\\n                order[tail] = to;\\n                tail++;\\n            }\\n        }\\n        for (int i = n - 1; i > 0; i--) {\\n            int v = order[i], up = above[v];\\n            for (int j = 0; j <= k; j++) best = Math.Max(best, down[up][j] + down[v][k - j]);\\n            int dog = 0;\\n            if (sweets[up] == 0) dog = 1;\\n            for (int j = dog; j <= k; j++) {\\n                down[up][j] = Math.Max(down[up][j], sweets[up] + down[v][j - dog]);\\n            }\\n        }\\n        return best;\\n    }\\n}\\n","c":"static long long max(long long a, long long b) { return a > b ? a : b; }\\n\\nstatic int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\nint mostSweets(int* sweets, int sweetsSize, int** paths, int pathsSize, int* pathsColSize, int k) {\\n    int n = sweetsSize, m = pathsSize, best = 0;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* order = calloc(n, sizeof(int));\\n    int* above = calloc(n, sizeof(int));\\n    int** down = grid_int(n, k + 1);\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        for (int j = 0; j <= k; j++) down[i][j] = sweets[i];\\n        if (sweets[i] == 0) down[i][0] = -1000000000;\\n        best = max(best, sweets[i]);\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = paths[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    above[0] = -1;\\n    int head = 0, tail = 1;\\n    while (head < tail) {\\n        int now = order[head];\\n        head++;\\n        for (int e = first[now]; e >= 0; e = other[e]) {\\n            int to = paths[e / 2][1 - e % 2];\\n            if (to == above[now]) continue;\\n            above[to] = now;\\n            order[tail] = to;\\n            tail++;\\n        }\\n    }\\n    for (int i = n - 1; i > 0; i--) {\\n        int v = order[i], up = above[v];\\n        for (int j = 0; j <= k; j++) best = max(best, down[up][j] + down[v][k - j]);\\n        int dog = 0;\\n        if (sweets[up] == 0) dog = 1;\\n        for (int j = dog; j <= k; j++) {\\n            down[up][j] = max(down[up][j], sweets[up] + down[v][j - dog]);\\n        }\\n    }\\n    return best;\\n}\\n"}}'),n2130:{question:"Cards with numbers lie in a row. If two cards **next to each other** differ by at most `d`, you may take both away. Then you get the **product** of their two numbers as points. After that, the row closes the gap, so other cards become neighbours.\nReturn the largest number of points that you can get.",limits:`- 1 to 150 cards
- 1 <= card[i] <= 100, 0 <= d <= 100`,note:`Take 5 and 6 away for 30 points. Then 3 and 4 are neighbours, and they give 12 more. The 9 stays. With 3 and 5 first and then 6 and 4, you would get only 15 + 24 = 39 points.`,hints:[`Always taking the pair with the most points can be wrong. Think about the first card of a part of the row. What can happen to it?`,`It stays, or it leaves together with a card m. When is the second case possible?`,`Only if all cards between them have left before. So for each part, you need two values: the best points, and the best points if the part becomes completely empty.`],solution:`Taking the best pair first can destroy better pairs, so we must compare all possibilities. Look at the part of the row from card i to card j. For the first card i, there are two cases. It stays forever: then we get the best result of the part from i + 1 to j. Or it leaves together with a card m. For this, all cards between i and m must have left before. So we get three things: the best points for emptying the part between them, the product of the two cards, and the best points of the part behind m. So for each part we store two values: best, where cards may stay, and clear, where no card may stay. If a part can’t be emptied, clear is a very small number. For clear, the first case is not allowed, and the part behind m must be emptied too. An empty part has 0 points in both tables. Go from short parts to long ones. There are O(n²) parts and O(n) choices for m, so the time is O(n³), which is about 600,000 steps. The memory is O(n²).`,tests:{sig:`int mostPoints(int[] card, int d)`,tests:[[[[3,5,6,4,9],2],`42`],[[[1,8,3],1],`0`],[[[6,9,5,4,6,1,7,9],0],`0`],[[[7,7,6,7,9,9],0],`130`],[[[4,2,9],3],`8`],[[[8,5,5],1],`25`],[[[4,2,1,3,4,8],3],`20`],[[[6,6,7,5,5,3,9,7,5],0],`61`],[[[5,7,4,5,4,8,2,2],2],`59`],[[[1,7,7],0],`49`],[[[4,7,1,9,8,5],3],`100`]],seed:1130,speed:`102437`},answers:{java:`import java.util.*;

class Solution {
    static int mostPoints(int[] card, int d) {
        int n = card.length;
        int[][] best = new int[n + 2][n + 2], clear = new int[n + 2][n + 2];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 1; j <= n; j++) {
                best[i][j] = best[i + 1][j];
                clear[i][j] = -1000000000;
                for (int m = i + 1; m < j; m++) {
                    if (Math.abs(card[m] - card[i]) > d || clear[i + 1][m] < 0) continue;
                    int sum = clear[i + 1][m] + card[i] * card[m];
                    best[i][j] = Math.max(best[i][j], sum + best[m + 1][j]);
                    clear[i][j] = Math.max(clear[i][j], sum + clear[m + 1][j]);
                }
            }
        }
        return best[0][n];
    }
}
`,pseudo:`function mostPoints(card, d)
    n = length(card)
    best = new table of n + 2 by n + 2, all 0
    clear = new table of n + 2 by n + 2, all 0
    for i from n - 1 down to 0
        for j from i + 1 to n
            best[i][j] = best[i + 1][j]
            clear[i][j] = -1000000000
            for m from i + 1 to j - 1
                if abs(card[m] - card[i]) > d or clear[i + 1][m] < 0
                    continue
                sum = clear[i + 1][m] + card[i] * card[m]
                best[i][j] = max(best[i][j], sum + best[m + 1][j])
                clear[i][j] = max(clear[i][j], sum + clear[m + 1][j])
    return best[0][n]`,python:`from prelude import *


def most_points(card, d):
    n = len(card)
    best = [[0] * (n + 2) for _ in range(n + 2)]
    clear = [[0] * (n + 2) for _ in range(n + 2)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n + 1):
            best[i][j] = best[i + 1][j]
            clear[i][j] = -1000000000
            for m in range(i + 1, j):
                if abs(card[m] - card[i]) > d or clear[i + 1][m] < 0:
                    continue
                total = clear[i + 1][m] + card[i] * card[m]
                best[i][j] = max(best[i][j], total + best[m + 1][j])
                clear[i][j] = max(clear[i][j], total + clear[m + 1][j])
    return best[0][n]
`,cpp:`int mostPoints(vector<int>& card, int d) {
    int n = (int) card.size();
    vector<vector<int>> best(n + 2, vector<int>(n + 2)), clear(n + 2, vector<int>(n + 2));
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i + 1; j <= n; j++) {
            best[i][j] = best[i + 1][j];
            clear[i][j] = -1000000000;
            for (int m = i + 1; m < j; m++) {
                if (abs(card[m] - card[i]) > d || clear[i + 1][m] < 0) continue;
                int sum = clear[i + 1][m] + card[i] * card[m];
                best[i][j] = max(best[i][j], sum + best[m + 1][j]);
                clear[i][j] = max(clear[i][j], sum + clear[m + 1][j]);
            }
        }
    }
    return best[0][n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostPoints(int[] card, int d) {
        int n = card.Length;
        int[][] best = Enumerable.Range(0, n + 2).Select(_ => new int[n + 2]).ToArray(), clear = Enumerable.Range(0, n + 2).Select(_ => new int[n + 2]).ToArray();
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 1; j <= n; j++) {
                best[i][j] = best[i + 1][j];
                clear[i][j] = -1000000000;
                for (int m = i + 1; m < j; m++) {
                    if (Math.Abs(card[m] - card[i]) > d || clear[i + 1][m] < 0) continue;
                    int sum = clear[i + 1][m] + card[i] * card[m];
                    best[i][j] = Math.Max(best[i][j], sum + best[m + 1][j]);
                    clear[i][j] = Math.Max(clear[i][j], sum + clear[m + 1][j]);
                }
            }
        }
        return best[0][n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int mostPoints(int* card, int cardSize, int d) {
    int n = cardSize;
    int** best = grid_int(n + 2, n + 2);
    int** clear = grid_int(n + 2, n + 2);
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i + 1; j <= n; j++) {
            best[i][j] = best[i + 1][j];
            clear[i][j] = -1000000000;
            for (int m = i + 1; m < j; m++) {
                if (abs(card[m] - card[i]) > d || clear[i + 1][m] < 0) continue;
                int sum = clear[i + 1][m] + card[i] * card[m];
                best[i][j] = max(best[i][j], sum + best[m + 1][j]);
                clear[i][j] = max(clear[i][j], sum + clear[m + 1][j]);
            }
        }
    }
    return best[0][n];
}
`}}};export{e as default};