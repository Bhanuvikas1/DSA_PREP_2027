var e={n2131:{question:"`rain[i]` is 1 if it rained on day i, and 0 if it was dry. A campsite says that a holiday of `k` days in a row is good if it rains on at most `most` of these days.\nReturn how many of all possible holidays are good. A holiday can begin on any day, as long as all k days are in the list.",limits:`- 1 to 100,000 days
- 1 <= k <= number of days, 0 <= most <= k`,note:`The holidays that begin on the days 0, 1 and 2 have one rainy day each. The last one has two.`,hints:[`How many days are different between a holiday and the one that begins a day later?`,`Only two: one day leaves, and one day comes in.`,`Keep the number of rainy days. Add the new day, and take away the day that is now too old.`],solution:"Counting the rainy days for each holiday again takes O(n × k). But two holidays that begin one day apart share almost all days. So keep one running number: the rainy days in the current k days. When the window moves by one day, add the new day at the right end and take away the day that falls out at the left end. As soon as the window has k days, check if the number is at most `most`. The mistake that happens most often is to be wrong by one day: the window that ends on day i begins on day i - k + 1, so the day that leaves is i - k. The time is O(n), and the memory is O(1).",tests:{sig:`int goodHolidays(int[] rain, int k, int most)`,tests:[[[[0,1,0,0,1,1],3,1],`3`],[[[1,1],2,1],`0`],[[[1],1,0],`0`],[[[0,1,0],2,0],`0`],[[[0,1,1,1,0],4,3],`2`],[[[0,1,1,0,1,1],4,1],`0`],[[[0,1,0,0,0,1,1,1],1,0],`4`],[[[0,0,0,1,0,0,1,1,0,1],8,4],`3`],[[[0,0,1,1,1,0,0,0,1,1,1,1],6,3],`6`],[[[0,0,0,1,1,1,0,1,1,0,1,1,0,1],11,4],`0`],[[[1,0,0,1,0,0,1,0,1,1,1,0,0,1,0,0],16,2],`0`]],seed:1131,speed:`55655`},answers:{java:`import java.util.*;

class Solution {
    static int goodHolidays(int[] rain, int k, int most) {
        int wet = 0, good = 0;
        for (int i = 0; i < rain.length; i++) {
            wet += rain[i];
            if (i >= k) wet -= rain[i - k];
            if (i >= k - 1 && wet <= most) good++;
        }
        return good;
    }
}
`,pseudo:`function goodHolidays(rain, k, most)
    wet = 0
    good = 0
    for i from 0 to length(rain) - 1
        wet = wet + rain[i]
        if i >= k
            wet = wet - rain[i - k]
        if i >= k - 1 and wet <= most
            good = good + 1
    return good`,python:`from prelude import *


def good_holidays(rain, k, most):
    wet = 0
    good = 0
    for i in range(len(rain)):
        wet += rain[i]
        if i >= k:
            wet -= rain[i - k]
        if i >= k - 1 and wet <= most:
            good += 1
    return good
`,cpp:`int goodHolidays(vector<int>& rain, int k, int most) {
    int wet = 0, good = 0;
    for (int i = 0; i < (int) rain.size(); i++) {
        wet += rain[i];
        if (i >= k) wet -= rain[i - k];
        if (i >= k - 1 && wet <= most) good++;
    }
    return good;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int GoodHolidays(int[] rain, int k, int most) {
        int wet = 0, good = 0;
        for (int i = 0; i < rain.Length; i++) {
            wet += rain[i];
            if (i >= k) wet -= rain[i - k];
            if (i >= k - 1 && wet <= most) good++;
        }
        return good;
    }
}
`,c:`int goodHolidays(int* rain, int rainSize, int k, int most) {
    int wet = 0, good = 0;
    for (int i = 0; i < rainSize; i++) {
        wet += rain[i];
        if (i >= k) wet -= rain[i - k];
        if (i >= k - 1 && wet <= most) good++;
    }
    return good;
}
`}},n2132:{question:`Tina writes messages with short words. She makes a word short in two steps:
1. She leaves out all vowels (a, e, i, o, u), but the **first letter** of the word always stays.
2. If the same letter now stands several times directly one after the other, she writes it only once.
Two different places in the list \`words\` are a problem if the two short words are the same. Return the number of such pairs.`,limits:`- 1 to 50,000 words with 1 to 10 small letters`,note:`letter, later, litre and latter all become ltr, which gives 6 pairs. The word alter becomes altr, because its first letter stays.`,hints:[`Do you have to compare each word with each other word?`,`No. Make all words short, and count how often each short word appears.`,`If a short word was already there c times, the new one makes c new pairs.`],solution:`Comparing all pairs would take more than a billion steps. Instead, make each word short once, and use the short word as a key in a map. If the same key was already there c times, the new word forms a pair with each of these c words, so add c. Then increase the count. For the shortening, walk through the letters: skip a vowel if it is not the first letter, and skip a letter if it is the same as the last letter that we wrote. The order of the two steps matters: in the word total, the two t’s stand together only after the o between them is gone. By comparing with the last **written** letter, one walk is enough for both steps. A short word has at most 10 letters, so we can write it as one number in the base 27, which is a quick key. The time is O(all letters), and the memory is O(number of words).`,tests:{sig:`long sameShort(String[] words)`,tests:[[[[`letter`,`later`,`litre`,`alter`,`latter`]],`6`],[[[`a`,`a`,`e`]],`1`],[[[`aaeat`,`talal`]],`0`],[[[`lal`,`t`]],`0`],[[[`tta`]],`0`],[[[`aaaa`,`e`,`ll`,`al`]],`0`],[[[`aa`,`aell`,`t`,`tt`,`ttl`]],`1`],[[[`ela`,`et`,`lte`,`aaa`,`al`,`a`,`et`,`ttltt`]],`2`],[[[`l`,`e`,`eet`,`e`]],`1`],[[[`aa`,`lae`,`tl`,`ela`,`l`,`aet`,`elta`,`ta`]],`1`],[[[`tllet`,`e`,`atll`]],`0`]],seed:1132,speed:`5401648`},answers:{java:`import java.util.*;

class Solution {
    static long sameShort(String[] words) {
        Map<Long, Integer> seen = new HashMap<>();
        long pairs = 0;
        for (String word : words) {
            long key = 0;
            int last = 0;
            for (int i = 0; i < word.length(); i++) {
                int c = word.charAt(i) - 'a' + 1;
                boolean vowel = c == 1 || c == 5 || c == 9 || c == 15 || c == 21;
                if ((vowel && i > 0) || c == last) continue;
                key = key * 27 + c;
                last = c;
            }
            int before = seen.getOrDefault(key, 0);
            pairs += before;
            seen.put(key, before + 1);
        }
        return pairs;
    }
}
`,pseudo:`function sameShort(words)
    seen = new map
    pairs = 0
    for each word in words
        key = 0
        last = 0
        for i from 0 to length(word) - 1
            c = word[i] - 'a' + 1
            vowel = c == 1 or c == 5 or c == 9 or c == 15 or c == 21
            if vowel and i > 0 or c == last
                continue
            key = key * 27 + c
            last = c
        before = seen[key] or 0
        pairs = pairs + before
        seen[key] = before + 1
    return pairs`,python:`from prelude import *


def same_short(words):
    seen = {}
    pairs = 0
    for word in words:
        key = 0
        last = 0
        for i in range(len(word)):
            c = ord(word[i]) - ord("a") + 1
            vowel = c == 1 or c == 5 or c == 9 or c == 15 or c == 21
            if vowel and i > 0 or c == last:
                continue
            key = key * 27 + c
            last = c
        before = seen.get(key, 0)
        pairs += before
        seen[key] = before + 1
    return pairs
`,cpp:`long long sameShort(vector<string>& words) {
    unordered_map<long long, int> seen;
    long long pairs = 0;
    for (const string& word : words) {
        long long key = 0;
        int last = 0;
        for (int i = 0; i < (int) word.size(); i++) {
            int c = word[i] - 'a' + 1;
            bool vowel = c == 1 || c == 5 || c == 9 || c == 15 || c == 21;
            if ((vowel && i > 0) || c == last) continue;
            key = key * 27 + c;
            last = c;
        }
        int before = seen[key];
        pairs += before;
        seen[key] = before + 1;
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SameShort(string[] words) {
        Dictionary<long, int> seen = new Dictionary<long, int>();
        long pairs = 0;
        foreach (string word in words) {
            long key = 0;
            int last = 0;
            for (int i = 0; i < word.Length; i++) {
                int c = word[i] - 'a' + 1;
                bool vowel = c == 1 || c == 5 || c == 9 || c == 15 || c == 21;
                if ((vowel && i > 0) || c == last) continue;
                key = key * 27 + c;
                last = c;
            }
            int before = Get(seen, key);
            pairs += before;
            seen[key] = before + 1;
        }
        return pairs;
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

long long sameShort(char** words, int wordsSize) {
    Map seen = {0};
    long long pairs = 0;
    for (int j = 0; j < wordsSize; j++) {
        char* word = words[j];
        long long key = 0;
        int last = 0;
        for (int i = 0; i < (int) strlen(word); i++) {
            int c = word[i] - 'a' + 1;
            bool vowel = c == 1 || c == 5 || c == 9 || c == 15 || c == 21;
            if ((vowel && i > 0) || c == last) continue;
            key = key * 27 + c;
            last = c;
        }
        int before = map_get(&seen, key);
        pairs += before;
        map_put(&seen, key, before + 1);
    }
    return pairs;
}
`}},n2133:{question:`A linked list holds the heights of children in a line. A climbing part is a longest possible part of the line in which each child is taller than the child directly before. Each child belongs to exactly one such part, and a part can also have only one child.
Turn each climbing part around, but keep the order of the parts. Return the new line.`,limits:`- 1 to 50,000 children
- 1 <= height <= 1,000,000`,note:`The climbing parts are 2 5 9, then 4 6, then 6, then 1. After turning, they are 9 5 2, then 6 4, then 6, then 1.`,hints:[`How do you turn a whole list around? What is different here?`,`You need the last child of the part before, because it must be linked to the new first child of this part.`,`Before you change links, find the end of the part. While you turn the links, the comparison with the next child would get confusing.`],solution:`Turning a list around is a basic tool: walk through it, and let each node point to the node before. Here we do this part by part. First find the last node of the climbing part: go on as long as the next child is taller. Remember the node after it. Then turn the links inside the part. After that, the old last node is the new first one, and the old first node is the new last one. Two connections are left: the end of the part before must point to the new first node, and the new last node must point to the rest of the line. An extra node in front of the list makes the first part a normal case. Each node is visited two times, so the time is O(n), and the memory is O(1). It is also possible to copy the numbers into an array, but this needs O(n) memory, and an interviewer will usually ask for the version with links.`,tests:{sig:`ListNode turnParts(ListNode head)`,tests:[[[[2,5,9,4,6,6,1]],`[9,5,2,6,4,6,1]`],[[[3,2,1]],`[3,2,1]`],[[[9]],`[9]`],[[[8,7,3]],`[8,7,3]`],[[[9,8,2,2,9]],`[9,8,2,9,2]`],[[[6,9,2,8,9,8]],`[9,6,9,8,2,8]`],[[[3,9,4,8,4,9,3,1]],`[9,3,8,4,9,4,3,1]`],[[[7,6,5,6,9,3,7,8,8,4]],`[7,6,9,6,5,8,7,3,8,4]`],[[[4,6,3,4,1,3,2,6,4,5,8,3]],`[6,4,4,3,3,1,6,2,8,5,4,3]`],[[[5,9,5,8,6,4,3,6,1,3,1,1,2,8]],`[9,5,8,5,6,4,6,3,3,1,1,8,2,1]`],[[[9,3,4,7,5,6,7,8,4,6,6,9,9,1,9,6]],`[9,7,4,3,8,7,6,5,6,4,9,6,9,9,1,6]`]],seed:1133,speed:`#344486:41fcd998`},answers:{java:`import java.util.*;

class Solution {
    static ListNode turnParts(ListNode head) {
        ListNode start = new ListNode(0);
        start.next = head;
        ListNode before = start;
        while (before.next != null) {
            ListNode first = before.next, last = first;
            while (last.next != null && last.next.val > last.val) last = last.next;
            ListNode rest = last.next, done = rest, node = first;
            while (node != rest) {
                ListNode after = node.next;
                node.next = done;
                done = node;
                node = after;
            }
            before.next = last;
            before = first;
        }
        return start.next;
    }
}
`,pseudo:`function turnParts(head)
    start = new ListNode(0)
    start.next = head
    before = start
    while before.next is not none
        first = before.next
        last = first
        while last.next is not none and last.next.val > last.val
            last = last.next
        rest = last.next
        done = rest
        node = first
        while node != rest
            after = node.next
            node.next = done
            done = node
            node = after
        before.next = last
        before = first
    return start.next`,python:`from prelude import *


def turn_parts(head):
    start = ListNode(0)
    start.next = head
    before = start
    while before.next is not None:
        first = before.next
        last = first
        while last.next is not None and last.next.val > last.val:
            last = last.next
        rest = last.next
        done = rest
        node = first
        while node != rest:
            after = node.next
            node.next = done
            done = node
            node = after
        before.next = last
        before = first
    return start.next
`,cpp:`ListNode* turnParts(ListNode* head) {
    ListNode* start = new ListNode(0);
    start->next = head;
    ListNode* before = start;
    while (before->next != nullptr) {
        ListNode* first = before->next, *last = first;
        while (last->next != nullptr && last->next->val > last->val) last = last->next;
        ListNode* rest = last->next, *done = rest, *node = first;
        while (node != rest) {
            ListNode* after = node->next;
            node->next = done;
            done = node;
            node = after;
        }
        before->next = last;
        before = first;
    }
    return start->next;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode TurnParts(ListNode head) {
        ListNode start = new ListNode(0);
        start.next = head;
        ListNode before = start;
        while (before.next != null) {
            ListNode first = before.next, last = first;
            while (last.next != null && last.next.val > last.val) last = last.next;
            ListNode rest = last.next, done = rest, node = first;
            while (node != rest) {
                ListNode after = node.next;
                node.next = done;
                done = node;
                node = after;
            }
            before.next = last;
            before = first;
        }
        return start.next;
    }
}
`,c:`struct ListNode* turnParts(struct ListNode* head) {
    struct ListNode* start = calloc(1, sizeof(struct ListNode));
    start->next = head;
    struct ListNode* before = start;
    while (before->next != NULL) {
        struct ListNode* first = before->next;
        struct ListNode* last = first;
        while (last->next != NULL && last->next->val > last->val) last = last->next;
        struct ListNode* rest = last->next;
        struct ListNode* done = rest;
        struct ListNode* node = first;
        while (node != rest) {
            struct ListNode* after = node->next;
            node->next = done;
            done = node;
            node = after;
        }
        before->next = last;
        before = first;
    }
    return start->next;
}
`}},n2134:{question:"One bell rings every `a` minutes, and another one every `b` minutes. Both rang together at the minute 0, which doesn’t count.\nA baby wakes up whenever **exactly one** of the bells rings. If both ring at the same time, the sounds cancel each other, and the baby sleeps on. Return the minute at which the baby wakes up for the `k`-th time.",limits:`- 1 <= a, b <= 30,000 and a is not equal to b
- 1 <= k <= 1,000,000,000`,note:`The baby wakes up at 4, 6, 8, 16, 18 and so on. At the minute 12, both bells ring.`,hints:[`How many times does the baby wake up until the minute t? Can you calculate this without going through all minutes?`,`The first bell rings t / a times and the second one t / b times. How often do both ring together?`,`Together they ring at the multiples of the least common multiple, and each of these must be taken away two times. The count never falls when t grows, so use binary search.`],solution:`Going minute by minute can take up to 10^13 steps. But we can count quickly: until the minute t, the first bell rings t / a times and the second one t / b times, both rounded down. They ring together at all multiples of the least common multiple l, which is t / l times. Such a minute was counted twice, once for each bell, but it should count zero times. So take it away two times. This count never falls when t grows. So use binary search to find the smallest t with a count of at least k. At this minute, the count has just grown, so exactly one bell rings there. We find l with the Euclidean algorithm: l = a / gcd × b. For the upper limit, the minute (smaller of a and b) × k is not always enough because of the cancelled rings, but twice this is, because at least half of the rings of the faster bell stay. The time is O(log(a × k)), and the memory is O(1). In the special case that one number divides the other one, the formula still works.`,tests:{sig:`long wakeUp(int a, int b, int k)`,tests:[[[4,6,5],`18`],[[1,2,3],`5`],[[9,13,27],`156`],[[9,13,22],`130`],[[3,11,30],`81`],[[2,10,5],`12`],[[2,4,18],`70`],[[7,11,19],`91`],[[2,9,30],`60`],[[11,18,8],`55`],[[11,16,17],`112`]],seed:1134,speed:`15000250004999`},answers:{java:`import java.util.*;

class Solution {
    static long wakeUp(int a, int b, int k) {
        int x = a, y = b;
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        long both = (long) (a / x) * b;
        long lo = 1, hi = (long) Math.min(a, b) * 2 * k;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long times = mid / a + mid / b - 2 * (mid / both);
            if (times >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function wakeUp(a, b, k)
    x = a
    y = b
    while y != 0
        t = x % y
        x = y
        y = t
    both = floor(a / x) * b
    lo = 1
    hi = min(a, b) * 2 * k
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        times = floor(mid / a) + floor(mid / b) - 2 * floor(mid / both)
        if times >= k
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def wake_up(a, b, k):
    x = a
    y = b
    while y != 0:
        t = x % y
        x = y
        y = t
    both = (a // x) * b
    lo = 1
    hi = min(a, b) * 2 * k
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        times = (mid // a) + (mid // b) - 2 * (mid // both)
        if times >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`long long wakeUp(int a, int b, int k) {
    int x = a, y = b;
    while (y != 0) {
        int t = x % y;
        x = y;
        y = t;
    }
    long long both = (long long) (a / x) * b;
    long long lo = 1, hi = (long long) min(a, b) * 2 * k;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long times = mid / a + mid / b - 2 * (mid / both);
        if (times >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WakeUp(int a, int b, int k) {
        int x = a, y = b;
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        long both = (long) (a / x) * b;
        long lo = 1, hi = (long) Math.Min(a, b) * 2 * k;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long times = mid / a + mid / b - 2 * (mid / both);
            if (times >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long wakeUp(int a, int b, int k) {
    int x = a, y = b;
    while (y != 0) {
        int t = x % y;
        x = y;
        y = t;
    }
    long long both = (long long) (a / x) * b;
    long long lo = 1, hi = (long long) min(a, b) * 2 * k;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long times = mid / a + mid / b - 2 * (mid / both);
        if (times >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n2135:{question:"A swimming pool has more than enough lockers with the numbers 1, 2, 3 and so on. The guest i needs a locker from the minute `guests[i][0]` until the minute `guests[i][1]`. The list is sorted by the first number, and all these arrival times are different.\nEach guest takes the **free locker with the smallest number**. A locker that becomes free at the minute t can be taken by a guest who comes at the minute t. Return the locker number of each guest.",limits:`- 1 to 50,000 guests
- 0 <= from < to <= 1,000,000,000`,note:`The first three guests take 1, 2 and 3. At the minute 5, the locker 2 becomes free, and the fourth guest takes it. At the minute 6, the locker 3 becomes free.`,hints:[`Which two questions do you have to answer again and again?`,`Which lockers become free until now? And which free locker has the smallest number?`,`Use two heaps: one for the taken lockers, sorted by the end time, and one for the free lockers, sorted by the number.`],solution:`When a guest comes, two things happen. First, all lockers whose end time is not later than now become free. Then the guest takes the free one with the smallest number. Both steps ask for a smallest element again and again, so use two heaps. The first one holds the taken lockers, and the smallest end time is on top. The second one holds the numbers of the free lockers. In the beginning, no locker has been used yet. So if the second heap is empty, take a completely new number, which is one larger than the largest number used so far. This is right, because all smaller numbers are taken. We pack the end time and the number of the locker into one long number, with the time in front. Each guest causes at most one step into and one step out of each heap. So the time is O(n log n), and the memory is O(n).`,tests:{sig:`int[] lockers(int[][] guests)`,tests:[[[[[1,9],[2,5],[4,6],[5,8],[7,9]]],`[1,2,3,2,3]`],[[[[0,1]]],`[1]`],[[[[20,24]]],`[1]`],[[[[6,8],[14,15],[15,20]]],`[1,1,1]`],[[[[5,6],[13,19],[15,20],[17,22],[19,20]]],`[1,1,2,3,1]`],[[[[0,8],[6,15],[10,13],[12,19],[13,16],[14,21]]],`[1,2,1,3,1,4]`],[[[[1,10],[4,5],[5,13],[11,20],[13,19],[14,21],[18,22],[19,23]]],`[1,2,2,1,2,3,4,2]`],[[[[2,4],[3,12],[4,12],[5,11],[8,11],[9,17],[10,12],[12,19],[19,27]]],`[1,2,1,3,4,5,6,1,1]`],[[[[5,13],[7,13],[9,16],[11,15],[13,16],[16,21],[17,25],[19,25],[20,22]]],`[1,2,3,4,1,1,2,3,4]`],[[[[3,11],[4,13],[6,8],[7,8],[11,17],[12,21],[13,20],[16,21],[18,25]]],`[1,2,3,4,1,3,2,4,1]`],[[[[0,3],[1,9],[4,13],[5,13],[6,12],[8,11],[12,18],[15,19],[18,19]]],`[1,2,1,3,4,5,2,1,2]`]],seed:1135,speed:`#178372:6ecc9087`},answers:{java:`import java.util.*;

class Solution {
    static int[] lockers(int[][] guests) {
        int n = guests.length, used = 0;
        int[] result = new int[n];
        PriorityQueue<Long> taken = new PriorityQueue<>();
        PriorityQueue<Long> open = new PriorityQueue<>();
        for (int i = 0; i < n; i++) {
            while (!taken.isEmpty() && taken.peek() / 100000 <= guests[i][0]) {
                long top = taken.poll();
                open.offer(top % 100000);
            }
            int number = used + 1;
            if (open.isEmpty()) {
                used++;
            } else {
                long smallest = open.poll();
                number = (int) smallest;
            }
            result[i] = number;
            taken.offer((long) guests[i][1] * 100000 + number);
        }
        return result;
    }
}
`,pseudo:`function lockers(guests)
    n = length(guests)
    used = 0
    result = new array of n times 0
    taken = new min-heap
    open = new min-heap
    for i from 0 to n - 1
        while taken is not empty and floor(taken.top() / 100000) <= guests[i][0]
            top = taken.pop()
            open.add(top % 100000)
        number = used + 1
        if open is empty
            used = used + 1
        else
            smallest = open.pop()
            number = smallest
        result[i] = number
        taken.add(guests[i][1] * 100000 + number)
    return result`,python:`from prelude import *


def lockers(guests):
    n = len(guests)
    used = 0
    result = [0] * n
    taken = []
    open_ = []
    for i in range(n):
        while taken and (taken[0] // 100000) <= guests[i][0]:
            top = heappop(taken)
            heappush(open_, top % 100000)
        number = used + 1
        if not open_:
            used += 1
        else:
            smallest = heappop(open_)
            number = smallest
        result[i] = number
        heappush(taken, guests[i][1] * 100000 + number)
    return result
`,cpp:`vector<int> lockers(vector<vector<int>>& guests) {
    int n = (int) guests.size(), used = 0;
    vector<int> result(n);
    priority_queue<long long, vector<long long>, greater<long long>> taken;
    priority_queue<long long, vector<long long>, greater<long long>> open;
    for (int i = 0; i < n; i++) {
        while (!taken.empty() && taken.top() / 100000 <= guests[i][0]) {
            long long top = taken.top();
            taken.pop();
            open.push(top % 100000);
        }
        int number = used + 1;
        if (open.empty()) {
            used++;
        } else {
            long long smallest = open.top();
            open.pop();
            number = (int) smallest;
        }
        result[i] = number;
        taken.push((long long) guests[i][1] * 100000 + number);
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Lockers(int[][] guests) {
        int n = guests.Length, used = 0;
        int[] result = new int[n];
        Heap taken = new Heap();
        Heap open = new Heap();
        for (int i = 0; i < n; i++) {
            while (taken.Count > 0 && taken.Top()[0] / 100000 <= guests[i][0]) {
                long top = taken.Pop()[0];
                open.Add(top % 100000);
            }
            int number = used + 1;
            if (open.Count == 0) {
                used++;
            } else {
                long smallest = open.Pop()[0];
                number = (int) smallest;
            }
            result[i] = number;
            taken.Add((long) guests[i][1] * 100000 + number);
        }
        return result;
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

int* lockers(int** guests, int guestsSize, int* guestsColSize, int* returnSize) {
    int n = guestsSize, used = 0;
    int* result = calloc(n, sizeof(int));
    Heap taken = {0};
    Heap open = {0};
    for (int i = 0; i < n; i++) {
        while (taken.size > 0 && taken.data[0].key / 100000 <= guests[i][0]) {
            long long top = heap_pop(&taken).key;
            heap_add(&open, top % 100000, 0, 0);
        }
        int number = used + 1;
        if (open.size == 0) {
            used++;
        } else {
            long long smallest = heap_pop(&open).key;
            number = (int) smallest;
        }
        result[i] = number;
        heap_add(&taken, (long long) guests[i][1] * 100000 + number, 0, 0);
    }
    *returnSize = n;
    return result;
}
`}},n2136:{question:"A town has `n` places, and all streets are one-way streets: `[a, b]` goes only from a to b. A thief started at the place 0 and wants to get to the harbour, which is the place n - 1. The thief can take any way there, also with detours and circles, but never goes to a place from which the harbour can’t be reached any more.\nReturn how many places the thief could visit on the way. The first place and the harbour count too. If the harbour can’t be reached at all, return 0.",limits:`- 2 to 50,000 places, 0 to 100,000 streets`,note:`Possible are 0, 1, 2 and 5. The place 3 is a dead end. And from 4, the thief could reach the harbour, but nobody gets to 4.`,hints:[`Which two things must be true for a place?`,`It can be reached from 0, and from it, the harbour can be reached. The first one is a normal search.`,`For the second one, don’t begin a new search at each place. Turn all streets around, and search once from the harbour.`],solution:`A place is possible if two things are true: the thief can get there from the place 0, and from there, the harbour can still be reached. The first part is one normal search from 0. For the second part, a new search from each place would take O(n × m) steps. The trick is to turn all streets around. If the harbour can be reached from a place, then in the turned map, this place can be reached from the harbour. So one search from the harbour in the turned map finds all these places at once. Then count the places that both searches found. If the harbour can’t be reached from 0, no place fulfils both conditions, so the answer is 0 by itself. The time is O(n + m) for m streets, and so is the memory.`,tests:{sig:`int possiblePlaces(int n, int[][] streets)`,tests:[[[6,[[0,1],[1,2],[2,1],[1,5],[0,3],[4,5]]],`4`],[[3,[[0,1]]],`0`],[[3,[[2,1],[1,0],[2,0],[2,0]]],`0`],[[8,[[1,6],[3,1],[0,4],[5,4],[5,7],[6,5],[7,2],[2,3],[6,3],[0,6],[5,1]]],`7`],[[6,[[4,0],[0,1],[0,3],[5,2],[2,5],[5,1],[5,2],[1,3]]],`0`],[[4,[[3,0],[3,1],[1,0]]],`0`],[[6,[[1,5]]],`0`],[[3,[[1,0],[1,2],[0,2],[0,1],[1,2],[1,2],[1,2],[0,2]]],`3`],[[3,[[0,2],[0,1],[1,2],[2,1],[1,2],[1,0],[1,0],[0,1],[1,0],[2,0],[2,1],[1,2]]],`3`],[[8,[[6,3],[1,3],[1,5],[5,4],[3,1],[4,1],[3,0],[3,5],[6,7],[1,4]]],`0`],[[5,[[1,2],[4,0]]],`0`]],seed:1136,speed:`26752`},answers:{java:`import java.util.*;

class Solution {
    static int possiblePlaces(int n, int[][] streets) {
        boolean[] from = search(n, streets, 0, 0);
        boolean[] back = search(n, streets, n - 1, 1);
        int places = 0;
        for (int i = 0; i < n; i++) {
            if (from[i] && back[i]) places++;
        }
        return places;
    }

    static boolean[] search(int n, int[][] streets, int start, int side) {
        int m = streets.length;
        int[] first = new int[n], other = new int[m], queue = new int[n];
        boolean[] found = new boolean[n];
        for (int i = 0; i < n; i++) first[i] = -1;
        for (int e = 0; e < m; e++) {
            other[e] = first[streets[e][side]];
            first[streets[e][side]] = e;
        }
        found[start] = true;
        queue[0] = start;
        int head = 0, tail = 1;
        while (head < tail) {
            int now = queue[head];
            head++;
            for (int e = first[now]; e >= 0; e = other[e]) {
                int to = streets[e][1 - side];
                if (found[to]) continue;
                found[to] = true;
                queue[tail] = to;
                tail++;
            }
        }
        return found;
    }
}
`,pseudo:`function possiblePlaces(n, streets)
    from = search(n, streets, 0, 0)
    back = search(n, streets, n - 1, 1)
    places = 0
    for i from 0 to n - 1
        if from[i] and back[i]
            places = places + 1
    return places

function search(n, streets, start, side)
    m = length(streets)
    first = new array of n times 0
    other = new array of m times 0
    queue = new array of n times 0
    found = new array of n times false
    for i from 0 to n - 1
        first[i] = -1
    for e from 0 to m - 1
        other[e] = first[streets[e][side]]
        first[streets[e][side]] = e
    found[start] = true
    queue[0] = start
    head = 0
    tail = 1
    while head < tail
        now = queue[head]
        head = head + 1
        e = first[now]
        while e >= 0
            to = streets[e][1 - side]
            if found[to]
                e = other[e]
                continue
            found[to] = true
            queue[tail] = to
            tail = tail + 1
            e = other[e]
    return found`,python:`from prelude import *


def possible_places(n, streets):
    from_ = search(n, streets, 0, 0)
    back = search(n, streets, n - 1, 1)
    places = 0
    for i in range(n):
        if from_[i] and back[i]:
            places += 1
    return places


def search(n, streets, start, side):
    m = len(streets)
    first = [0] * n
    other = [0] * m
    queue = [0] * n
    found = [False] * n
    for i in range(n):
        first[i] = -1
    for e in range(m):
        other[e] = first[streets[e][side]]
        first[streets[e][side]] = e
    found[start] = True
    queue[0] = start
    head = 0
    tail = 1
    while head < tail:
        now = queue[head]
        head += 1
        e = first[now]
        while e >= 0:
            to = streets[e][1 - side]
            if found[to]:
                e = other[e]
                continue
            found[to] = True
            queue[tail] = to
            tail += 1
            e = other[e]
    return found
`,cpp:`vector<bool> search(int n, vector<vector<int>>& streets, int start, int side) {
    int m = (int) streets.size();
    vector<int> first(n), other(m), queue(n);
    vector<bool> found(n);
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int e = 0; e < m; e++) {
        other[e] = first[streets[e][side]];
        first[streets[e][side]] = e;
    }
    found[start] = true;
    queue[0] = start;
    int head = 0, tail = 1;
    while (head < tail) {
        int now = queue[head];
        head++;
        for (int e = first[now]; e >= 0; e = other[e]) {
            int to = streets[e][1 - side];
            if (found[to]) continue;
            found[to] = true;
            queue[tail] = to;
            tail++;
        }
    }
    return found;
}

int possiblePlaces(int n, vector<vector<int>>& streets) {
    vector<bool> from = search(n, streets, 0, 0);
    vector<bool> back = search(n, streets, n - 1, 1);
    int places = 0;
    for (int i = 0; i < n; i++) {
        if (from[i] && back[i]) places++;
    }
    return places;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PossiblePlaces(int n, int[][] streets) {
        bool[] from = Search(n, streets, 0, 0);
        bool[] back = Search(n, streets, n - 1, 1);
        int places = 0;
        for (int i = 0; i < n; i++) {
            if (from[i] && back[i]) places++;
        }
        return places;
    }

    static bool[] Search(int n, int[][] streets, int start, int side) {
        int m = streets.Length;
        int[] first = new int[n], other = new int[m], queue = new int[n];
        bool[] found = new bool[n];
        for (int i = 0; i < n; i++) first[i] = -1;
        for (int e = 0; e < m; e++) {
            other[e] = first[streets[e][side]];
            first[streets[e][side]] = e;
        }
        found[start] = true;
        queue[0] = start;
        int head = 0, tail = 1;
        while (head < tail) {
            int now = queue[head];
            head++;
            for (int e = first[now]; e >= 0; e = other[e]) {
                int to = streets[e][1 - side];
                if (found[to]) continue;
                found[to] = true;
                queue[tail] = to;
                tail++;
            }
        }
        return found;
    }
}
`,c:`static bool* search(int n, int** streets, int streetsSize, int start, int side) {
    int m = streetsSize;
    int* first = calloc(n, sizeof(int));
    int* other = calloc(m, sizeof(int));
    int* queue = calloc(n, sizeof(int));
    bool* found = calloc(n, sizeof(bool));
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int e = 0; e < m; e++) {
        other[e] = first[streets[e][side]];
        first[streets[e][side]] = e;
    }
    found[start] = true;
    queue[0] = start;
    int head = 0, tail = 1;
    while (head < tail) {
        int now = queue[head];
        head++;
        for (int e = first[now]; e >= 0; e = other[e]) {
            int to = streets[e][1 - side];
            if (found[to]) continue;
            found[to] = true;
            queue[tail] = to;
            tail++;
        }
    }
    return found;
}

int possiblePlaces(int n, int** streets, int streetsSize, int* streetsColSize) {
    bool* from = search(n, streets, streetsSize, 0, 0);
    bool* back = search(n, streets, streetsSize, n - 1, 1);
    int places = 0;
    for (int i = 0; i < n; i++) {
        if (from[i] && back[i]) places++;
    }
    return places;
}
`}},n2137:{question:"Bags with sweets stand in a row, and `bag[i]` is the number of sweets in bag i. In one move, you take one sweet out of a bag and put it into a bag directly next to it.\nAt the end, each bag must have an even number of sweets. Return the smallest number of moves, or -1 if it is impossible.",limits:`- 1 to 100,000 bags
- 1 <= bag[i] <= 1,000,000`,note:`Move one sweet from the first bag over the second one into the third bag, which takes two moves. Then move one from the fourth bag over the fifth one into the last one, which takes two moves too.`,hints:[`Which bags are the problem? What does one move change?`,`One move changes two neighbours: even becomes odd, and odd becomes even. So a sweet that is carried from one odd bag to another one repairs both.`,`Which odd bags should be partners? Begin on the left: the first odd bag needs a partner somewhere on the right.`],solution:`Only odd and even is important, not the real numbers. If we carry one sweet from an odd bag to another odd bag, both become even, and all bags between them stay as they were. This costs as many moves as the distance between the two bags. So the odd bags must be put into pairs, and the sum of the distances should be small. If the number of odd bags is odd, there is one bag without a partner, and it is impossible. The best pairs are simple: the first odd bag with the second one, the third with the fourth, and so on. Why? Look at the gap between two neighbouring bags. If an odd number of odd bags lies on its left side, at least one sweet must cross this gap. With our pairs, exactly one sweet crosses each such gap, and none crosses the others. So nobody can do better. In the code, we carry a sweet with us: while we hold one, each step costs one move. The time is O(n), and the memory is O(1).`,tests:{sig:`int evenBags(int[] bag)`,tests:[[[[3,2,5,1,4,1]],`4`],[[[2,1]],`-1`],[[[4]],`0`],[[[4,2]],`0`],[[[1,1]],`1`],[[[3,3,2,3,2,3]],`3`],[[[2,2,1,1,3,3]],`2`],[[[1,1,4,4]],`1`],[[[5,2,4,3,4]],`3`],[[[4,4]],`0`],[[[4,3,4,2,2,1]],`4`]],seed:1137,speed:`49869`},answers:{java:`import java.util.*;

class Solution {
    static int evenBags(int[] bag) {
        int moves = 0, hold = 0;
        for (int b : bag) {
            moves += hold;
            hold = (hold + b) % 2;
        }
        if (hold == 1) return -1;
        return moves;
    }
}
`,pseudo:`function evenBags(bag)
    moves = 0
    hold = 0
    for each b in bag
        moves = moves + hold
        hold = (hold + b) % 2
    if hold == 1
        return -1
    return moves`,python:`from prelude import *


def even_bags(bag):
    moves = 0
    hold = 0
    for b in bag:
        moves += hold
        hold = (hold + b) % 2
    if hold == 1:
        return -1
    return moves
`,cpp:`int evenBags(vector<int>& bag) {
    int moves = 0, hold = 0;
    for (int b : bag) {
        moves += hold;
        hold = (hold + b) % 2;
    }
    if (hold == 1) return -1;
    return moves;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int EvenBags(int[] bag) {
        int moves = 0, hold = 0;
        foreach (int b in bag) {
            moves += hold;
            hold = (hold + b) % 2;
        }
        if (hold == 1) return -1;
        return moves;
    }
}
`,c:`int evenBags(int* bag, int bagSize) {
    int moves = 0, hold = 0;
    for (int i = 0; i < bagSize; i++) {
        int b = bag[i];
        moves += hold;
        hold = (hold + b) % 2;
    }
    if (hold == 1) return -1;
    return moves;
}
`}},n2138:{question:"The very long street has the house numbers 1 to `n`. The owner of a company is superstitious and buys a house only if two things are true:\n- The sum of the digits in its number can be divided by `k`.\n- The digit `bad` does not appear in the number.\nReturn how many house numbers are possible.",limits:`- 1 <= n <= 1,000,000,000,000,000
- 1 <= k <= 100, 0 <= bad <= 9`,note:`The numbers are 5, 19, 23, 28, 32 and 37. The number 14 has the right sum, but it contains a 4.`,hints:[`You can’t test each number. Build the numbers digit by digit from the left. What must you remember?`,`The remainder of the sum so far, and if the number so far is still equal to the beginning of n. If it is already smaller, all digits are allowed next.`,`So count for each remainder how many beginnings are already smaller than n. The one beginning that is equal to n is followed separately. Numbers with fewer digits begin at a later place.`],solution:`We can’t go through 10^15 numbers, but we can count them in groups. Build all numbers from left to right, digit by digit. For the rest of a number, only two things matter: the remainder of the sum of its digits so far, and if it is already smaller than the beginning of n. If it is smaller, any digit can follow. If it is still equal, the next digit can be at most the digit of n. There is only one beginning that is equal to n, so we follow it alone, and we stop it when it contains the bad digit. For all others, count[s] tells how many beginnings have the remainder s. For each new digit of n, three groups come together: the smaller beginnings with any allowed digit, the equal beginning with a smaller allowed digit, and new numbers that begin only here, with a digit from 1 to 9. The last group is important if the bad digit is 0, because zeros in front of a number are not part of it. At the end, take the count for the remainder 0, and add n itself if it is fine. For d digits, the time is O(d × k × 10), and the memory is O(k).`,tests:{sig:`long goodNumbers(long n, int k, int bad)`,tests:[[[40,5,4],`6`],[[9,10,1],`0`],[[13,11,9],`0`],[[358,6,3],`37`],[[113,7,7],`11`],[[892,8,7],`77`],[[2382,9,5],`195`],[[1843,5,0],`282`],[[22,3,4],`7`],[[17,2,2],`7`],[[220,8,7],`18`]],seed:1138,speed:`705507870377`},answers:{java:`import java.util.*;

class Solution {
    static long goodNumbers(long n, int k, int bad) {
        long[] count = new long[k];
        long power = 1;
        while (n / power >= 10) power *= 10;
        boolean equal = true, begin = true;
        int sum = 0;
        while (power > 0) {
            int digit = (int) (n / power % 10);
            long[] now = new long[k];
            for (int d = 0; d < 10; d++) {
                if (d == bad) continue;
                for (int s = 0; s < k; s++) now[(s + d) % k] += count[s];
                if (equal && d < digit && (d > 0 || !begin)) now[(sum + d) % k]++;
                if (!begin && d > 0) now[d % k]++;
            }
            if (digit == bad) equal = false;
            sum += digit;
            count = now;
            begin = false;
            power /= 10;
        }
        long result = count[0];
        if (equal && sum % k == 0) result++;
        return result;
    }
}
`,pseudo:`function goodNumbers(n, k, bad)
    count = new array of k times 0
    power = 1
    while floor(n / power) >= 10
        power = power * 10
    equal = true
    begin = true
    sum = 0
    while power > 0
        digit = floor(n / power) % 10
        now = new array of k times 0
        for d from 0 to 9
            if d == bad
                continue
            for s from 0 to k - 1
                now[(s + d) % k] = now[(s + d) % k] + count[s]
            if equal and d < digit and (d > 0 or not begin)
                now[(sum + d) % k] = now[(sum + d) % k] + 1
            if not begin and d > 0
                now[d % k] = now[d % k] + 1
        if digit == bad
            equal = false
        sum = sum + digit
        count = now
        begin = false
        power = floor(power / 10)
    result = count[0]
    if equal and sum % k == 0
        result = result + 1
    return result`,python:`from prelude import *


def good_numbers(n, k, bad):
    count = [0] * k
    power = 1
    while (n // power) >= 10:
        power *= 10
    equal = True
    begin = True
    total = 0
    while power > 0:
        digit = (n // power) % 10
        now = [0] * k
        for d in range(10):
            if d == bad:
                continue
            for s in range(k):
                now[(s + d) % k] += count[s]
            if equal and d < digit and (d > 0 or not begin):
                now[(total + d) % k] += 1
            if not begin and d > 0:
                now[d % k] += 1
        if digit == bad:
            equal = False
        total += digit
        count = now
        begin = False
        power = power // 10
    result = count[0]
    if equal and total % k == 0:
        result += 1
    return result
`,cpp:`long long goodNumbers(long long n, int k, int bad) {
    vector<long long> count(k);
    long long power = 1;
    while (n / power >= 10) power *= 10;
    bool equal = true, begin = true;
    int sum = 0;
    while (power > 0) {
        int digit = (int) (n / power % 10);
        vector<long long> now(k);
        for (int d = 0; d < 10; d++) {
            if (d == bad) continue;
            for (int s = 0; s < k; s++) now[(s + d) % k] += count[s];
            if (equal && d < digit && (d > 0 || !begin)) now[(sum + d) % k]++;
            if (!begin && d > 0) now[d % k]++;
        }
        if (digit == bad) equal = false;
        sum += digit;
        count = now;
        begin = false;
        power /= 10;
    }
    long long result = count[0];
    if (equal && sum % k == 0) result++;
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long GoodNumbers(long n, int k, int bad) {
        long[] count = new long[k];
        long power = 1;
        while (n / power >= 10) power *= 10;
        bool equal = true, begin = true;
        int sum = 0;
        while (power > 0) {
            int digit = (int) (n / power % 10);
            long[] now = new long[k];
            for (int d = 0; d < 10; d++) {
                if (d == bad) continue;
                for (int s = 0; s < k; s++) now[(s + d) % k] += count[s];
                if (equal && d < digit && (d > 0 || !begin)) now[(sum + d) % k]++;
                if (!begin && d > 0) now[d % k]++;
            }
            if (digit == bad) equal = false;
            sum += digit;
            count = now;
            begin = false;
            power /= 10;
        }
        long result = count[0];
        if (equal && sum % k == 0) result++;
        return result;
    }
}
`,c:`long long goodNumbers(long long n, int k, int bad) {
    long long* count = calloc(k, sizeof(long long));
    long long power = 1;
    while (n / power >= 10) power *= 10;
    bool equal = true, begin = true;
    int sum = 0;
    while (power > 0) {
        int digit = (int) (n / power % 10);
        long long* now = calloc(k, sizeof(long long));
        for (int d = 0; d < 10; d++) {
            if (d == bad) continue;
            for (int s = 0; s < k; s++) now[(s + d) % k] += count[s];
            if (equal && d < digit && (d > 0 || !begin)) now[(sum + d) % k]++;
            if (!begin && d > 0) now[d % k]++;
        }
        if (digit == bad) equal = false;
        sum += digit;
        count = now;
        begin = false;
        power /= 10;
    }
    long long result = count[0];
    if (equal && sum % k == 0) result++;
    return result;
}
`}},n2139:JSON.parse('{"question":"Between `n` villages, there are roads `[a, b, height]`, where `height` is the highest point of the road. After heavy snow, only the roads up to a certain height are open.\\nFor each number in `limits`, return how many pairs of different villages can visit each other if exactly the roads with a height of at most this limit are open. They can also go through other villages.","limits":"- 2 to 50,000 villages, 0 to 50,000 roads, 1 to 50,000 limits\\n- 0 <= height, limit <= 1,000,000,000","note":"With the limit 600, the pairs are 0 1 and 3 4. With 700, the villages 0, 1 and 2 belong together, which gives 3 pairs, and 3 4 is one more.","hints":["A new search for each limit is too slow. How do the open roads change when the limit grows?","Roads are only added. So answer the limits from small to large, and not in the order of the list.","With union-find, joining two groups with x and y villages gives x × y new pairs."],"solution":"If we answer the limits in the given order, we have to begin again each time. But nobody forces us to do this: we know all limits from the start. So sort them from small to large, and sort the roads by their height too. Then roads are only added, and never closed. This is perfect for union-find. Keep the number of pairs in one variable. If a road connects two different groups with x and y villages, each village of the first group can now visit each one of the second group. So x × y new pairs appear. If both ends are already in the same group, nothing changes. For each limit, first open all roads up to this height, and then write the number of pairs to the original place of this limit. For the original place, we sort numbers that hold the limit and the place together. With m roads and q limits, the time is O(m log m + q log q), and the memory is O(n + m + q). The number of pairs can be more than a billion, so use 64 bits.","tests":{"sig":"long[] pairsAt(int n, int[][] roads, int[] limits)","tests":[[[5,[[0,1,300],[1,2,700],[3,4,500],[2,3,900]],[600,100,700]],"[2,0,4]"],[[2,[],[5]],"[0]"],[[7,[[1,0,2],[5,4,6],[5,0,3],[1,2,9],[3,2,1],[3,6,7],[4,3,9]],[4,9,1]],"[4,21,1]"],[[4,[[1,0,6],[2,1,2],[1,2,0],[0,3,9],[2,1,2],[2,1,8]],[1,5,6,6]],"[1,1,3,3]"],[[2,[[0,1,8],[0,1,5],[1,0,8],[1,0,6]],[2,2,4,2]],"[0,0,0,0]"],[[7,[[0,6,7],[4,1,6],[6,5,9],[6,5,0],[1,6,7]],[4,8]],"[1,10]"],[[4,[[1,0,2],[3,0,6],[2,0,5]],[8,8,0,5]],"[6,6,0,3]"],[[2,[[1,0,8]],[5,8]],"[0,1]"],[[4,[[2,1,9],[2,3,9]],[7,5]],"[0,0]"],[[3,[[2,0,8],[2,0,5],[1,2,9],[1,2,3],[1,2,3],[2,1,6],[0,2,7]],[8,2,3,2,7]],"[3,0,1,0,3]"],[[5,[[3,0,1],[3,2,7],[1,2,6]],[0,2,4]],"[0,1,1]"]],"seed":1139,"speed":"#390936:3fa3d1c6"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static long[] pairsAt(int n, int[][] roads, int[] limits) {\\n        int q = limits.length, next = 0;\\n        int[] parent = new int[n], size = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            parent[i] = i;\\n            size[i] = 1;\\n        }\\n        Arrays.sort(roads, (a, b) -> Integer.compare(a[2], b[2]));\\n        long[] order = new long[q], result = new long[q];\\n        for (int i = 0; i < q; i++) order[i] = (long) limits[i] * 100000 + i;\\n        Arrays.sort(order);\\n        long pairs = 0;\\n        for (long o : order) {\\n            while (next < roads.length && roads[next][2] <= o / 100000) {\\n                int a = leader(parent, roads[next][0]), b = leader(parent, roads[next][1]);\\n                next++;\\n                if (a == b) continue;\\n                pairs += (long) size[a] * size[b];\\n                if (size[a] < size[b]) {\\n                    int t = a;\\n                    a = b;\\n                    b = t;\\n                }\\n                parent[b] = a;\\n                size[a] += size[b];\\n            }\\n            result[(int) (o % 100000)] = pairs;\\n        }\\n        return result;\\n    }\\n\\n    static int leader(int[] parent, int x) {\\n        while (parent[x] != x) {\\n            parent[x] = parent[parent[x]];\\n            x = parent[x];\\n        }\\n        return x;\\n    }\\n}\\n","pseudo":"function pairsAt(n, roads, limits)\\n    q = length(limits)\\n    next = 0\\n    parent = new array of n times 0\\n    size = new array of n times 0\\n    for i from 0 to n - 1\\n        parent[i] = i\\n        size[i] = 1\\n    sort roads by item[2]\\n    order = new array of q times 0\\n    result = new array of q times 0\\n    for i from 0 to q - 1\\n        order[i] = limits[i] * 100000 + i\\n    sort order\\n    pairs = 0\\n    for each o in order\\n        while next < length(roads) and roads[next][2] <= floor(o / 100000)\\n            a = leader(parent, roads[next][0])\\n            b = leader(parent, roads[next][1])\\n            next = next + 1\\n            if a == b\\n                continue\\n            pairs = pairs + size[a] * size[b]\\n            if size[a] < size[b]\\n                t = a\\n                a = b\\n                b = t\\n            parent[b] = a\\n            size[a] = size[a] + size[b]\\n        result[o % 100000] = pairs\\n    return result\\n\\nfunction leader(parent, x)\\n    while parent[x] != x\\n        parent[x] = parent[parent[x]]\\n        x = parent[x]\\n    return x","python":"from prelude import *\\n\\n\\ndef pairs_at(n, roads, limits):\\n    q = len(limits)\\n    next_ = 0\\n    parent = [0] * n\\n    size = [0] * n\\n    for i in range(n):\\n        parent[i] = i\\n        size[i] = 1\\n    roads.sort(key=lambda item: item[2])\\n    order = [0] * q\\n    result = [0] * q\\n    for i in range(q):\\n        order[i] = limits[i] * 100000 + i\\n    order.sort()\\n    pairs = 0\\n    for o in order:\\n        while next_ < len(roads) and roads[next_][2] <= (o // 100000):\\n            a = leader(parent, roads[next_][0])\\n            b = leader(parent, roads[next_][1])\\n            next_ += 1\\n            if a == b:\\n                continue\\n            pairs += size[a] * size[b]\\n            if size[a] < size[b]:\\n                t = a\\n                a = b\\n                b = t\\n            parent[b] = a\\n            size[a] += size[b]\\n        result[o % 100000] = pairs\\n    return result\\n\\n\\ndef leader(parent, x):\\n    while parent[x] != x:\\n        parent[x] = parent[parent[x]]\\n        x = parent[x]\\n    return x\\n","cpp":"int leader(vector<int>& parent, int x) {\\n    while (parent[x] != x) {\\n        parent[x] = parent[parent[x]];\\n        x = parent[x];\\n    }\\n    return x;\\n}\\n\\nvector<long long> pairsAt(int n, vector<vector<int>>& roads, vector<int>& limits) {\\n    int q = (int) limits.size(), next = 0;\\n    vector<int> parent(n), size(n);\\n    for (int i = 0; i < n; i++) {\\n        parent[i] = i;\\n        size[i] = 1;\\n    }\\n    sort(roads.begin(), roads.end(), [](const vector<int>& a, const vector<int>& b) { return a[2] < b[2]; });\\n    vector<long long> order(q), result(q);\\n    for (int i = 0; i < q; i++) order[i] = (long long) limits[i] * 100000 + i;\\n    sort(order.begin(), order.end());\\n    long long pairs = 0;\\n    for (long long o : order) {\\n        while (next < (int) roads.size() && roads[next][2] <= o / 100000) {\\n            int a = leader(parent, roads[next][0]), b = leader(parent, roads[next][1]);\\n            next++;\\n            if (a == b) continue;\\n            pairs += (long long) size[a] * size[b];\\n            if (size[a] < size[b]) {\\n                int t = a;\\n                a = b;\\n                b = t;\\n            }\\n            parent[b] = a;\\n            size[a] += size[b];\\n        }\\n        result[(int) (o % 100000)] = pairs;\\n    }\\n    return result;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static long[] PairsAt(int n, int[][] roads, int[] limits) {\\n        int q = limits.Length, next = 0;\\n        int[] parent = new int[n], size = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            parent[i] = i;\\n            size[i] = 1;\\n        }\\n        Array.Sort(roads, (a, b) => a[2].CompareTo(b[2]));\\n        long[] order = new long[q], result = new long[q];\\n        for (int i = 0; i < q; i++) order[i] = (long) limits[i] * 100000 + i;\\n        Array.Sort(order);\\n        long pairs = 0;\\n        foreach (long o in order) {\\n            while (next < roads.Length && roads[next][2] <= o / 100000) {\\n                int a = Leader(parent, roads[next][0]), b = Leader(parent, roads[next][1]);\\n                next++;\\n                if (a == b) continue;\\n                pairs += (long) size[a] * size[b];\\n                if (size[a] < size[b]) {\\n                    int t = a;\\n                    a = b;\\n                    b = t;\\n                }\\n                parent[b] = a;\\n                size[a] += size[b];\\n            }\\n            result[(int) (o % 100000)] = pairs;\\n        }\\n        return result;\\n    }\\n\\n    static int Leader(int[] parent, int x) {\\n        while (parent[x] != x) {\\n            parent[x] = parent[parent[x]];\\n            x = parent[x];\\n        }\\n        return x;\\n    }\\n}\\n","c":"static int by_long(const void* a, const void* b) {\\n    long long x = *(const long long*) a, y = *(const long long*) b;\\n    return (x > y) - (x < y);\\n}\\n\\nstatic int by_second(const void* a, const void* b) {\\n    int* x = *(int* const*) a;\\n    int* y = *(int* const*) b;\\n    return (x[2] > y[2]) - (x[2] < y[2]);\\n}\\n\\nstatic int leader(int* parent, int x) {\\n    while (parent[x] != x) {\\n        parent[x] = parent[parent[x]];\\n        x = parent[x];\\n    }\\n    return x;\\n}\\n\\nlong long* pairsAt(int n, int** roads, int roadsSize, int* roadsColSize, int* limits, int limitsSize, int* returnSize) {\\n    int q = limitsSize, next = 0;\\n    int* parent = calloc(n, sizeof(int));\\n    int* size = calloc(n, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        parent[i] = i;\\n        size[i] = 1;\\n    }\\n    qsort(roads, roadsSize, sizeof(int*), by_second);\\n    long long* order = calloc(q, sizeof(long long));\\n    long long* result = calloc(q, sizeof(long long));\\n    for (int i = 0; i < q; i++) order[i] = (long long) limits[i] * 100000 + i;\\n    qsort(order, q, sizeof(long long), by_long);\\n    long long pairs = 0;\\n    for (int j = 0; j < q; j++) {\\n        long long o = order[j];\\n        while (next < roadsSize && roads[next][2] <= o / 100000) {\\n            int a = leader(parent, roads[next][0]), b = leader(parent, roads[next][1]);\\n            next++;\\n            if (a == b) continue;\\n            pairs += (long long) size[a] * size[b];\\n            if (size[a] < size[b]) {\\n                int t = a;\\n                a = b;\\n                b = t;\\n            }\\n            parent[b] = a;\\n            size[a] += size[b];\\n        }\\n        result[(int) (o % 100000)] = pairs;\\n    }\\n    *returnSize = q;\\n    return result;\\n}\\n"}}'),n2140:{question:`A big cloth is a grid, and each field has a colour. You want to cut out a rectangle for a flag, and all its fields must have the **same** colour. A rectangle can also have only one field.
Return how many different rectangles are possible. Two rectangles at different places count as different.`,limits:`- 1 to 300 rows and 1 to 300 columns
- 1 <= colour <= 100`,note:`In the part with the colour 1, there are 9 rectangles: 4 single fields, 4 with two fields and the whole square. In the column with the colour 2, there are 3.`,hints:[`Count the rectangles by their bottom right corner. What does each column need to tell you?`,`How many fields with the same colour are above each other, up to this row. A rectangle that ends here can be as high as its lowest column.`,`So for each corner, add up the smallest heights of all ranges that end here. A stack with growing heights does this quickly. When the colour changes, begin with an empty stack.`],solution:`Each rectangle has exactly one bottom right corner, so count for each field how many rectangles end there. Let high[c] be the number of fields with the same colour directly above each other in the column c, down to the current row. If a rectangle goes from the column a to the column c, it can have any height up to the smallest high value between a and c. So the number for this corner is the sum of these smallest values for all a. This sum must be calculated quickly. Let sum[c] be this number. Look for the nearest column p on the left with a smaller height than high[c]. For all a up to p, the smallest value is the same as for the corner in the column p, so they give sum[p]. For the columns after p, the smallest value is high[c], which gives high[c] × (c - p). The column p comes from a stack with growing heights, like in the problem of the largest rectangle. When the colour in the row changes, no rectangle can go over this border. So empty the stack and remember the border. Each column enters and leaves the stack once for each row. So the time is O(rows × columns), and the memory is O(columns).`,tests:{sig:`long flags(int[][] cloth)`,tests:[[[[[1,1,2],[1,1,2]]],`12`],[[[[3]]],`1`],[[[[1],[1],[2],[1]]],`5`],[[[[1,2,2,1,2],[1,2,2,1,1],[1,1,1,2,2],[1,1,2,1,2]]],`41`],[[[[1,1,2],[2,1,2],[1,2,1],[2,1,2]]],`15`],[[[[2],[1],[2],[1],[1]]],`6`],[[[[1,1,1,1],[1,1,1,2]]],`23`],[[[[1],[1],[1]]],`6`],[[[[2,1,1,1,1],[2,1,2,2,1],[1,1,1,1,2],[1,2,1,1,2],[2,1,2,2,1]]],`50`],[[[[1,2,2],[1,1,2],[1,2,2],[1,2,2]]],`30`],[[[[1,1,1],[2,1,2]]],`10`]],seed:1140,speed:`14092679`},answers:{java:`import java.util.*;

class Solution {
    static long flags(int[][] cloth) {
        int rows = cloth.length, cols = cloth[0].length;
        int[] high = new int[cols], stack = new int[cols];
        long[] sum = new long[cols];
        long all = 0;
        for (int r = 0; r < rows; r++) {
            int size = 0, border = -1;
            for (int c = 0; c < cols; c++) {
                if (r > 0 && cloth[r][c] == cloth[r - 1][c]) high[c]++;
                else high[c] = 1;
                if (c > 0 && cloth[r][c] != cloth[r][c - 1]) {
                    size = 0;
                    border = c - 1;
                }
                while (size > 0 && high[stack[size - 1]] >= high[c]) size--;
                if (size == 0) {
                    sum[c] = (long) high[c] * (c - border);
                } else {
                    int p = stack[size - 1];
                    sum[c] = sum[p] + (long) high[c] * (c - p);
                }
                stack[size] = c;
                size++;
                all += sum[c];
            }
        }
        return all;
    }
}
`,pseudo:`function flags(cloth)
    rows = length(cloth)
    cols = length(cloth[0])
    high = new array of cols times 0
    stack = new array of cols times 0
    sum = new array of cols times 0
    all = 0
    for r from 0 to rows - 1
        size = 0
        border = -1
        for c from 0 to cols - 1
            if r > 0 and cloth[r][c] == cloth[r - 1][c]
                high[c] = high[c] + 1
            else
                high[c] = 1
            if c > 0 and cloth[r][c] != cloth[r][c - 1]
                size = 0
                border = c - 1
            while size > 0 and high[stack[size - 1]] >= high[c]
                size = size - 1
            if size == 0
                sum[c] = high[c] * (c - border)
            else
                p = stack[size - 1]
                sum[c] = sum[p] + high[c] * (c - p)
            stack[size] = c
            size = size + 1
            all = all + sum[c]
    return all`,python:`from prelude import *


def flags(cloth):
    rows = len(cloth)
    cols = len(cloth[0])
    high = [0] * cols
    stack = [0] * cols
    total = [0] * cols
    all_ = 0
    for r in range(rows):
        size = 0
        border = -1
        for c in range(cols):
            if r > 0 and cloth[r][c] == cloth[r - 1][c]:
                high[c] += 1
            else:
                high[c] = 1
            if c > 0 and cloth[r][c] != cloth[r][c - 1]:
                size = 0
                border = c - 1
            while size > 0 and high[stack[size - 1]] >= high[c]:
                size -= 1
            if size == 0:
                total[c] = high[c] * (c - border)
            else:
                p = stack[size - 1]
                total[c] = total[p] + high[c] * (c - p)
            stack[size] = c
            size += 1
            all_ += total[c]
    return all_
`,cpp:`long long flags(vector<vector<int>>& cloth) {
    int rows = (int) cloth.size(), cols = (int) cloth[0].size();
    vector<int> high(cols), stack(cols);
    vector<long long> sum(cols);
    long long all = 0;
    for (int r = 0; r < rows; r++) {
        int size = 0, border = -1;
        for (int c = 0; c < cols; c++) {
            if (r > 0 && cloth[r][c] == cloth[r - 1][c]) high[c]++;
            else high[c] = 1;
            if (c > 0 && cloth[r][c] != cloth[r][c - 1]) {
                size = 0;
                border = c - 1;
            }
            while (size > 0 && high[stack[size - 1]] >= high[c]) size--;
            if (size == 0) {
                sum[c] = (long long) high[c] * (c - border);
            } else {
                int p = stack[size - 1];
                sum[c] = sum[p] + (long long) high[c] * (c - p);
            }
            stack[size] = c;
            size++;
            all += sum[c];
        }
    }
    return all;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Flags(int[][] cloth) {
        int rows = cloth.Length, cols = cloth[0].Length;
        int[] high = new int[cols], stack = new int[cols];
        long[] sum = new long[cols];
        long all = 0;
        for (int r = 0; r < rows; r++) {
            int size = 0, border = -1;
            for (int c = 0; c < cols; c++) {
                if (r > 0 && cloth[r][c] == cloth[r - 1][c]) high[c]++;
                else high[c] = 1;
                if (c > 0 && cloth[r][c] != cloth[r][c - 1]) {
                    size = 0;
                    border = c - 1;
                }
                while (size > 0 && high[stack[size - 1]] >= high[c]) size--;
                if (size == 0) {
                    sum[c] = (long) high[c] * (c - border);
                } else {
                    int p = stack[size - 1];
                    sum[c] = sum[p] + (long) high[c] * (c - p);
                }
                stack[size] = c;
                size++;
                all += sum[c];
            }
        }
        return all;
    }
}
`,c:`long long flags(int** cloth, int clothSize, int* clothColSize) {
    int rows = clothSize, cols = clothColSize[0];
    int* high = calloc(cols, sizeof(int));
    int* stack = calloc(cols, sizeof(int));
    long long* sum = calloc(cols, sizeof(long long));
    long long all = 0;
    for (int r = 0; r < rows; r++) {
        int size = 0, border = -1;
        for (int c = 0; c < cols; c++) {
            if (r > 0 && cloth[r][c] == cloth[r - 1][c]) high[c]++;
            else high[c] = 1;
            if (c > 0 && cloth[r][c] != cloth[r][c - 1]) {
                size = 0;
                border = c - 1;
            }
            while (size > 0 && high[stack[size - 1]] >= high[c]) size--;
            if (size == 0) {
                sum[c] = (long long) high[c] * (c - border);
            } else {
                int p = stack[size - 1];
                sum[c] = sum[p] + (long long) high[c] * (c - p);
            }
            stack[size] = c;
            size++;
            all += sum[c];
        }
    }
    return all;
}
`}}};export{e as default};