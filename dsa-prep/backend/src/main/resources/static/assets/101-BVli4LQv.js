var e={n2011:{question:'You shout a text in the mountains, and an echo comes back. The echo begins with the end of your shout, and after that you hear other sounds. For example, after "hallo" you may hear "lloxx".\nReturn the length of the longest ending of `shout` that is also the beginning of `echo`. If there is none, return 0.',limits:`- 1 to 1,000 small letters in each text`,note:"The ending `llo` has the length 3, and the echo begins with it.",hints:[`Which lengths are possible? The ending can’t be longer than the shorter text.`,`You want the longest one. So which length should you try first?`,`For a length k, compare the last k letters of the shout with the first k letters of the echo, one by one.`],solution:"Try all lengths, from the largest possible one down to 1. For a length k, the ending of the shout starts at the place `length - k`. Compare it letter by letter with the beginning of the echo. The first length that fits is the answer, because we began with the largest. If no length fits, return 0. In the worst case, each of the n lengths needs up to n comparisons, so the time is O(n²). For 1,000 letters, this is at most a million small steps. The memory is O(1). For very long texts, the prefix table of the KMP algorithm finds the answer in O(n).",tests:{sig:`int echoLength(String shout, String echo)`,tests:[[[`hallo`,`lloxx`],`3`],[[`abab`,`ababc`],`4`],[[`bb`,`abaa`],`0`],[[`ab`,`bb`],`1`],[[`abb`,`ba`],`1`],[[`abbaaab`,`baaaba`],`5`],[[`bbaaab`,`aabb`],`3`],[[`baaabbbaa`,`abbbaaaaab`],`6`],[[`abbaaaaaa`,`baaaaaaaaab`],`7`],[[`aabababbb`,`abababbbbaaa`],`8`],[[`bababbaaaaaa`,`abbaaaaaaaaa`],`9`]],seed:1011,speed:`0`},answers:{java:`import java.util.*;

class Solution {
    static int echoLength(String shout, String echo) {
        int n = shout.length();
        for (int k = Math.min(n, echo.length()); k > 0; k--) {
            int same = 0;
            while (same < k && shout.charAt(n - k + same) == echo.charAt(same)) same++;
            if (same == k) return k;
        }
        return 0;
    }
}
`,pseudo:`function echoLength(shout, echo)
    n = length(shout)
    for k from min(n, length(echo)) down to 1
        same = 0
        while same < k and shout[n - k + same] == echo[same]
            same = same + 1
        if same == k
            return k
    return 0`,python:`from prelude import *


def echo_length(shout, echo):
    n = len(shout)
    for k in range(min(n, len(echo)), 0, -1):
        same = 0
        while same < k and shout[n - k + same] == echo[same]:
            same += 1
        if same == k:
            return k
    return 0
`,cpp:`int echoLength(string shout, string echo) {
    int n = (int) shout.size();
    for (int k = min(n, (int) echo.size()); k > 0; k--) {
        int same = 0;
        while (same < k && shout[n - k + same] == echo[same]) same++;
        if (same == k) return k;
    }
    return 0;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int EchoLength(string shout, string echo) {
        int n = shout.Length;
        for (int k = Math.Min(n, echo.Length); k > 0; k--) {
            int same = 0;
            while (same < k && shout[n - k + same] == echo[same]) same++;
            if (same == k) return k;
        }
        return 0;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int echoLength(char* shout, char* echo) {
    int n = (int) strlen(shout);
    for (int k = min(n, (int) strlen(echo)); k > 0; k--) {
        int same = 0;
        while (same < k && shout[n - k + same] == echo[same]) same++;
        if (same == k) return k;
    }
    return 0;
}
`}},n2012:{question:"It rains, and people want to share umbrellas. Two people can share one if their heights differ by at most `d`. Otherwise one of them gets wet. Each person can be under only one umbrella.\nReturn the largest number of pairs.",limits:`- 1 to 100,000 people
- 1 <= height[i] <= 1,000,000,000
- 0 <= d <= 1,000,000,000`,note:`The heights 175 and 181 fit, but then nobody fits to 168, because 160 is 8 smaller. 168 and 175 fit too, but also only one pair is possible.`,hints:[`Sort the people by height. Who is the best partner for the smallest person?`,`The next one in the row. If even this person is too tall, nobody fits.`,`If the two fit, take them as a pair and go two places further. If not, the smaller one stays alone.`],solution:`Sort the heights. The smallest person has the best chance with the second smallest one. If these two don’t fit, the smallest person fits to nobody, and stays alone. If they fit, we make this pair. Is this ever a mistake? In any other solution, we can change the pairs so that these two are together: the partners that they had are both at least as tall, and close enough to each other, so they fit too. So we never lose a pair. Sorting needs O(n log n) time, and the walk through the row is O(n). The extra memory is only what the sorting needs.`,tests:{sig:`int mostPairs(int[] height, int d)`,tests:[[[[160,175,168,181,150],7],`1`],[[[100,200],50],`0`],[[[6,6],0],`1`],[[[3,7,7,10],0],`1`],[[[18,8,3,6,7,12],1],`1`],[[[13,8,3,21,12,15,17],1],`1`],[[[7,27,21,8,1,18,6,10,10],0],`1`],[[[33,19,8,13,24,11,28,30,5,2],0],`0`],[[[16,37,15,2,7,38,28,29,29,30],0],`1`],[[[23,36,19,33,15,19,24,34,14,40],0],`1`],[[[31,26,36,51,30,13,17,29,51,44],2],`2`]],seed:1012,speed:`37246`},answers:{java:`import java.util.*;

class Solution {
    static int mostPairs(int[] height, int d) {
        Arrays.sort(height);
        int pairs = 0, i = 1;
        while (i < height.length) {
            if (height[i] - height[i - 1] <= d) {
                pairs++;
                i += 2;
            } else {
                i++;
            }
        }
        return pairs;
    }
}
`,pseudo:`function mostPairs(height, d)
    sort height
    pairs = 0
    i = 1
    while i < length(height)
        if height[i] - height[i - 1] <= d
            pairs = pairs + 1
            i = i + 2
        else
            i = i + 1
    return pairs`,python:`from prelude import *


def most_pairs(height, d):
    height.sort()
    pairs = 0
    i = 1
    while i < len(height):
        if height[i] - height[i - 1] <= d:
            pairs += 1
            i += 2
        else:
            i += 1
    return pairs
`,cpp:`int mostPairs(vector<int>& height, int d) {
    sort(height.begin(), height.end());
    int pairs = 0, i = 1;
    while (i < (int) height.size()) {
        if (height[i] - height[i - 1] <= d) {
            pairs++;
            i += 2;
        } else {
            i++;
        }
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostPairs(int[] height, int d) {
        Array.Sort(height);
        int pairs = 0, i = 1;
        while (i < height.Length) {
            if (height[i] - height[i - 1] <= d) {
                pairs++;
                i += 2;
            } else {
                i++;
            }
        }
        return pairs;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int mostPairs(int* height, int heightSize, int d) {
    qsort(height, heightSize, sizeof(int), by_value);
    int pairs = 0, i = 1;
    while (i < heightSize) {
        if (height[i] - height[i - 1] <= d) {
            pairs++;
            i += 2;
        } else {
            i++;
        }
    }
    return pairs;
}
`}},n2013:{question:`A paper chain is a linked list, and each piece has a number. You fold the chain in the middle, so that the last piece lies on the first one, the second to last one on the second one, and so on. The numbers of pieces that lie on each other are added. If the number of pieces is odd, the middle piece stays alone.
Return the new chain, beginning with the sum of the first and the last piece.`,limits:`- 1 to 100,000 pieces
- 0 <= value <= 1,000,000`,note:`The pairs are 1 + 5 and 2 + 4. The 3 is in the middle and stays alone. The result is 6, 6, 3.`,hints:[`In a list you can only go forward. But for the pairs, you need the second half backwards. What can you do with it?`,`Find the middle with a slow and a fast pointer. Then turn the second half around.`,`Now walk through both halves together, and add the numbers. Cut the list after the middle.`],solution:`There are three known steps. First, find the middle: a slow pointer makes one step while a fast one makes two. When the fast one is at the end, the slow one stands at the end of the first half (or on the middle piece). Second, cut the list there and turn the second half around, by changing each link. Third, walk through both lists together and add each number of the turned half to the first half. If there is a middle piece, it is at the end of the first half and has no partner. Each step visits the pieces at most once, so the time is O(n). We change only links and numbers, so the extra memory is O(1).`,tests:{sig:`ListNode foldChain(ListNode head)`,tests:[[[[1,2,3,4,5]],`[6,6,3]`],[[[7,1]],`[8]`],[[[3]],`[3]`],[[[2,2,0]],`[2,2]`],[[[0,2,0,4,0]],`[0,6,0]`],[[[4,4,1,0,2,2]],`[6,6,1]`],[[[5,0,5,1,3,2,1,5]],`[10,1,7,4]`],[[[2,7,2,3,0,2,3,1,4,1]],`[3,11,3,6,2]`],[[[9,8,2,8,5,0,3,6,8,6,1,10]],`[19,9,8,16,11,3]`],[[[4,3,6,1,3,2,2,12,2,7,1,0,6,12]],`[16,9,6,2,10,4,14]`],[[[13,4,9,0,9,8,15,15,10,15,5,7,15,12,9,7]],`[20,13,21,15,16,13,30,25]`]],seed:1013,speed:`#374589:6cf4eaae`},answers:{java:`import java.util.*;

class Solution {
    static ListNode foldChain(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode node = slow.next, turned = null;
        slow.next = null;
        while (node != null) {
            ListNode next = node.next;
            node.next = turned;
            turned = node;
            node = next;
        }
        ListNode at = head;
        while (turned != null) {
            at.val += turned.val;
            at = at.next;
            turned = turned.next;
        }
        return head;
    }
}
`,pseudo:`function foldChain(head)
    slow = head
    fast = head
    while fast.next is not none and fast.next.next is not none
        slow = slow.next
        fast = fast.next.next
    node = slow.next
    turned = none
    slow.next = none
    while node is not none
        next = node.next
        node.next = turned
        turned = node
        node = next
    at = head
    while turned is not none
        at.val = at.val + turned.val
        at = at.next
        turned = turned.next
    return head`,python:`from prelude import *


def fold_chain(head):
    slow = head
    fast = head
    while fast.next is not None and fast.next.next is not None:
        slow = slow.next
        fast = fast.next.next
    node = slow.next
    turned = None
    slow.next = None
    while node is not None:
        next_ = node.next
        node.next = turned
        turned = node
        node = next_
    at = head
    while turned is not None:
        at.val += turned.val
        at = at.next
        turned = turned.next
    return head
`,cpp:`ListNode* foldChain(ListNode* head) {
    ListNode* slow = head, *fast = head;
    while (fast->next != nullptr && fast->next->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* node = slow->next, *turned = nullptr;
    slow->next = nullptr;
    while (node != nullptr) {
        ListNode* next = node->next;
        node->next = turned;
        turned = node;
        node = next;
    }
    ListNode* at = head;
    while (turned != nullptr) {
        at->val += turned->val;
        at = at->next;
        turned = turned->next;
    }
    return head;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode FoldChain(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode node = slow.next, turned = null;
        slow.next = null;
        while (node != null) {
            ListNode next = node.next;
            node.next = turned;
            turned = node;
            node = next;
        }
        ListNode at = head;
        while (turned != null) {
            at.val += turned.val;
            at = at.next;
            turned = turned.next;
        }
        return head;
    }
}
`,c:`struct ListNode* foldChain(struct ListNode* head) {
    struct ListNode* slow = head;
    struct ListNode* fast = head;
    while (fast->next != NULL && fast->next->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    struct ListNode* node = slow->next;
    struct ListNode* turned = NULL;
    slow->next = NULL;
    while (node != NULL) {
        struct ListNode* next = node->next;
        node->next = turned;
        turned = node;
        node = next;
    }
    struct ListNode* at = head;
    while (turned != NULL) {
        at->val += turned->val;
        at = at->next;
        turned = turned->next;
    }
    return head;
}
`}},n2014:{question:"There are `n` guests with the numbers 0 to n - 1, and one long bench with n places. Some pairs of guests are angry with each other. The pair `[a, b]` means that a and b must not sit directly next to each other.\nReturn the number of ways to put all guests on the bench.",limits:`- 1 to 14 guests
- 0 to 50 pairs, and a pair can appear more than once`,note:`Guest 2 must sit between 0 and 1. So there are two ways: 0, 2, 1 and 1, 2, 0.`,hints:[`Fill the bench from left to right. What do you need to know about the people who already sit there, to choose the next one?`,`Only who sits there, and who sits at the end. The order of the others doesn’t matter any more.`,`Write the group of people as the bits of a number. ways[group][last] is the number of orders. There are only 2ⁿ × n such cases.`],solution:`Trying all orders means n! ways, and 14! is about 87 billion. But for the next guest, only two facts are important: which guests already sit, and who sits at the end. All orders with the same two facts can go on in the same ways, so we count them together. Write the group as a number, where bit i says that guest i sits. ways[group][last] begins with 1 for each guest alone. Then go through the groups from small to large. For each last guest and each guest who doesn’t sit yet, check that the two are not angry with each other, and add the ways to the larger group. At the end, add up the full group for all last guests. This takes O(2ⁿ × n²) time and O(2ⁿ × n) memory, about 3 million steps for 14 guests.`,tests:{sig:`long waysToSit(int n, int[][] angry)`,tests:[[[3,[[0,1]]],`2`],[[2,[[1,0]]],`0`],[[3,[[0,2],[0,1],[2,1]]],`0`],[[4,[[0,3]]],`12`],[[7,[[5,1],[2,5],[4,5],[0,6],[5,2],[1,0],[5,0]]],`288`],[[6,[[4,5],[5,3],[2,1],[5,3],[5,3]]],`216`],[[5,[[2,1],[4,3]]],`48`],[[4,[[3,2],[3,0],[3,1],[3,0]]],`0`],[[3,[[0,2],[1,0]]],`0`],[[7,[]],`5040`],[[7,[[0,6],[6,2],[4,2],[6,0],[1,5],[0,4],[4,0]]],`816`]],seed:1014,speed:`12203712000`},answers:{java:`import java.util.*;

class Solution {
    static long waysToSit(int n, int[][] angry) {
        boolean[][] enemies = new boolean[n][n];
        for (int[] pair : angry) {
            enemies[pair[0]][pair[1]] = true;
            enemies[pair[1]][pair[0]] = true;
        }
        long[][] ways = new long[1 << n][n];
        for (int i = 0; i < n; i++) ways[1 << i][i] = 1;
        for (int group = 1; group < (1 << n); group++) {
            for (int last = 0; last < n; last++) {
                if (ways[group][last] == 0) continue;
                for (int next = 0; next < n; next++) {
                    int bit = 1 << next;
                    if ((group & bit) == bit || enemies[last][next]) continue;
                    ways[group + bit][next] += ways[group][last];
                }
            }
        }
        long total = 0;
        for (int last = 0; last < n; last++) total += ways[(1 << n) - 1][last];
        return total;
    }
}
`,pseudo:`function waysToSit(n, angry)
    enemies = new table of n by n, all false
    for each pair in angry
        enemies[pair[0]][pair[1]] = true
        enemies[pair[1]][pair[0]] = true
    ways = new table of 2^n by n, all 0
    for i from 0 to n - 1
        ways[2^i][i] = 1
    for group from 1 to 2^n - 1
        for last from 0 to n - 1
            if ways[group][last] == 0
                continue
            for next from 0 to n - 1
                bit = 2^next
                if (group AND bit) == bit or enemies[last][next]
                    continue
                ways[group + bit][next] = ways[group + bit][next] + ways[group][last]
    total = 0
    for last from 0 to n - 1
        total = total + ways[2^n - 1][last]
    return total`,python:`from prelude import *


def ways_to_sit(n, angry):
    enemies = [[False] * n for _ in range(n)]
    for pair in angry:
        enemies[pair[0]][pair[1]] = True
        enemies[pair[1]][pair[0]] = True
    ways = [[0] * n for _ in range(2**n)]
    for i in range(n):
        ways[2**i][i] = 1
    for group in range(1, 2**n):
        for last in range(n):
            if ways[group][last] == 0:
                continue
            for next_ in range(n):
                bit = 2**next_
                if (group & bit) == bit or enemies[last][next_]:
                    continue
                ways[group + bit][next_] += ways[group][last]
    total = 0
    for last in range(n):
        total += ways[2**n - 1][last]
    return total
`,cpp:`long long waysToSit(int n, vector<vector<int>>& angry) {
    vector<vector<bool>> enemies(n, vector<bool>(n));
    for (auto& pair : angry) {
        enemies[pair[0]][pair[1]] = true;
        enemies[pair[1]][pair[0]] = true;
    }
    vector<vector<long long>> ways(1 << n, vector<long long>(n));
    for (int i = 0; i < n; i++) ways[1 << i][i] = 1;
    for (int group = 1; group < (1 << n); group++) {
        for (int last = 0; last < n; last++) {
            if (ways[group][last] == 0) continue;
            for (int next = 0; next < n; next++) {
                int bit = 1 << next;
                if ((group & bit) == bit || enemies[last][next]) continue;
                ways[group + bit][next] += ways[group][last];
            }
        }
    }
    long long total = 0;
    for (int last = 0; last < n; last++) total += ways[(1 << n) - 1][last];
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WaysToSit(int n, int[][] angry) {
        bool[][] enemies = Enumerable.Range(0, n).Select(_ => new bool[n]).ToArray();
        foreach (int[] pair in angry) {
            enemies[pair[0]][pair[1]] = true;
            enemies[pair[1]][pair[0]] = true;
        }
        long[][] ways = Enumerable.Range(0, 1 << n).Select(_ => new long[n]).ToArray();
        for (int i = 0; i < n; i++) ways[1 << i][i] = 1;
        for (int group = 1; group < (1 << n); group++) {
            for (int last = 0; last < n; last++) {
                if (ways[group][last] == 0) continue;
                for (int next = 0; next < n; next++) {
                    int bit = 1 << next;
                    if ((group & bit) == bit || enemies[last][next]) continue;
                    ways[group + bit][next] += ways[group][last];
                }
            }
        }
        long total = 0;
        for (int last = 0; last < n; last++) total += ways[(1 << n) - 1][last];
        return total;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

static long long** grid_long(int rows, int cols) {             // a table filled with 0
    long long** a = malloc(rows * sizeof(long long*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));
    return a;
}

long long waysToSit(int n, int** angry, int angrySize, int* angryColSize) {
    bool** enemies = grid_bool(n, n);
    for (int j = 0; j < angrySize; j++) {
        int* pair = angry[j];
        enemies[pair[0]][pair[1]] = true;
        enemies[pair[1]][pair[0]] = true;
    }
    long long** ways = grid_long(1 << n, n);
    for (int i = 0; i < n; i++) ways[1 << i][i] = 1;
    for (int group = 1; group < (1 << n); group++) {
        for (int last = 0; last < n; last++) {
            if (ways[group][last] == 0) continue;
            for (int next = 0; next < n; next++) {
                int bit = 1 << next;
                if ((group & bit) == bit || enemies[last][next]) continue;
                ways[group + bit][next] += ways[group][last];
            }
        }
    }
    long long total = 0;
    for (int last = 0; last < n; last++) total += ways[(1 << n) - 1][last];
    return total;
}
`}},n2015:{question:"A meadow is a grid. A number of 0 or more says how sunny a field is. The number -1 means that there are ants. A blanket covers `h` rows and `w` columns, and you can’t turn it.\nFind the best place for the blanket: it must be completely on the meadow, and there must be no ants under it. Return the largest possible sum of the sun under the blanket, or -1 if there is no place without ants.",limits:`- 1 to 500 rows and 1 to 500 columns
- -1 <= field <= 1,000
- 1 <= h, w <= 500`,note:`The two 9s are close to the ants, so a blanket over both is impossible. The best place is at the top left: 1 + 9 + 4 + 2 = 16.`,hints:[`How many places are there for the blanket? And how long does it take to add up one place?`,`Many places overlap. A table of sums from the top left corner gives the sum of any rectangle with four numbers.`,`You can count the ants in the same way: a second table with 1 for ants and 0 for the others.`],solution:`Build a table where sum[r][c] is the sum of all fields above row r and left of column c. Then the sum of any rectangle is: the large corner, minus the part above, minus the part on the left, plus the corner that was taken away twice. That is only four numbers, no matter how large the blanket is. A second table counts the ants in the same way. For the first table, a field with ants counts as 0. Now try each place. If the number of ants is 0, compare the sum with the best one. For a meadow with r rows and c columns, time and memory are O(r × c). Adding up each place on its own would take O(r × c × h × w).`,tests:{sig:`int bestPlace(int[][] meadow, int h, int w)`,tests:[[[[[1,9,9],[4,2,-1],[3,3,8]],2,2],`16`],[[[[-1,5]],1,2],`-1`],[[[[5,-1,6,3,0],[0,1,9,5,4]],1,2],`14`],[[[[9,0],[6,4],[9,-1],[3,0]],2,3],`-1`],[[[[8,3],[0,1]],1,2],`11`],[[[[5,6,8,-1],[6,5,6,8],[8,6,2,-1]],2,2],`25`],[[[[1,-1,6],[0,8,5],[0,-1,0]],2,1],`11`],[[[[1,4,6],[2,2,6]],1,3],`11`],[[[[6,2,6,5],[-1,0,3,1],[4,8,0,8],[7,6,-1,0],[1,7,6,4]],1,1],`8`],[[[[-1,8,3],[9,5,1]],1,3],`15`],[[[[-1,4,6,-1,6],[0,3,5,5,6],[8,-1,6,4,9]],2,3],`35`]],seed:1015,speed:`326149`},answers:{java:`import java.util.*;

class Solution {
    static int bestPlace(int[][] meadow, int h, int w) {
        int rows = meadow.length, cols = meadow[0].length, best = -1;
        int[][] sum = new int[rows + 1][cols + 1], ants = new int[rows + 1][cols + 1];
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                int field = meadow[r - 1][c - 1], ant = 0;
                if (field < 0) {
                    field = 0;
                    ant = 1;
                }
                sum[r][c] = field + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
                ants[r][c] = ant + ants[r - 1][c] + ants[r][c - 1] - ants[r - 1][c - 1];
                if (r < h || c < w) continue;
                int found = ants[r][c] - ants[r - h][c] - ants[r][c - w] + ants[r - h][c - w];
                if (found == 0) best = Math.max(best, sum[r][c] - sum[r - h][c] - sum[r][c - w] + sum[r - h][c - w]);
            }
        }
        return best;
    }
}
`,pseudo:`function bestPlace(meadow, h, w)
    rows = length(meadow)
    cols = length(meadow[0])
    best = -1
    sum = new table of rows + 1 by cols + 1, all 0
    ants = new table of rows + 1 by cols + 1, all 0
    for r from 1 to rows
        for c from 1 to cols
            field = meadow[r - 1][c - 1]
            ant = 0
            if field < 0
                field = 0
                ant = 1
            sum[r][c] = field + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1]
            ants[r][c] = ant + ants[r - 1][c] + ants[r][c - 1] - ants[r - 1][c - 1]
            if r < h or c < w
                continue
            found = ants[r][c] - ants[r - h][c] - ants[r][c - w] + ants[r - h][c - w]
            if found == 0
                best = max(best, sum[r][c] - sum[r - h][c] - sum[r][c - w] + sum[r - h][c - w])
    return best`,python:`from prelude import *


def best_place(meadow, h, w):
    rows = len(meadow)
    cols = len(meadow[0])
    best = -1
    total = [[0] * (cols + 1) for _ in range(rows + 1)]
    ants = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            field = meadow[r - 1][c - 1]
            ant = 0
            if field < 0:
                field = 0
                ant = 1
            total[r][c] = field + total[r - 1][c] + total[r][c - 1] - total[r - 1][c - 1]
            ants[r][c] = ant + ants[r - 1][c] + ants[r][c - 1] - ants[r - 1][c - 1]
            if r < h or c < w:
                continue
            found = ants[r][c] - ants[r - h][c] - ants[r][c - w] + ants[r - h][c - w]
            if found == 0:
                best = max(best, total[r][c] - total[r - h][c] - total[r][c - w] + total[r - h][c - w])
    return best
`,cpp:`int bestPlace(vector<vector<int>>& meadow, int h, int w) {
    int rows = (int) meadow.size(), cols = (int) meadow[0].size(), best = -1;
    vector<vector<int>> sum(rows + 1, vector<int>(cols + 1)), ants(rows + 1, vector<int>(cols + 1));
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            int field = meadow[r - 1][c - 1], ant = 0;
            if (field < 0) {
                field = 0;
                ant = 1;
            }
            sum[r][c] = field + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
            ants[r][c] = ant + ants[r - 1][c] + ants[r][c - 1] - ants[r - 1][c - 1];
            if (r < h || c < w) continue;
            int found = ants[r][c] - ants[r - h][c] - ants[r][c - w] + ants[r - h][c - w];
            if (found == 0) best = max(best, sum[r][c] - sum[r - h][c] - sum[r][c - w] + sum[r - h][c - w]);
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestPlace(int[][] meadow, int h, int w) {
        int rows = meadow.Length, cols = meadow[0].Length, best = -1;
        int[][] sum = Enumerable.Range(0, rows + 1).Select(_ => new int[cols + 1]).ToArray(), ants = Enumerable.Range(0, rows + 1).Select(_ => new int[cols + 1]).ToArray();
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                int field = meadow[r - 1][c - 1], ant = 0;
                if (field < 0) {
                    field = 0;
                    ant = 1;
                }
                sum[r][c] = field + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
                ants[r][c] = ant + ants[r - 1][c] + ants[r][c - 1] - ants[r - 1][c - 1];
                if (r < h || c < w) continue;
                int found = ants[r][c] - ants[r - h][c] - ants[r][c - w] + ants[r - h][c - w];
                if (found == 0) best = Math.Max(best, sum[r][c] - sum[r - h][c] - sum[r][c - w] + sum[r - h][c - w]);
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int bestPlace(int** meadow, int meadowSize, int* meadowColSize, int h, int w) {
    int rows = meadowSize, cols = meadowColSize[0], best = -1;
    int** sum = grid_int(rows + 1, cols + 1);
    int** ants = grid_int(rows + 1, cols + 1);
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            int field = meadow[r - 1][c - 1], ant = 0;
            if (field < 0) {
                field = 0;
                ant = 1;
            }
            sum[r][c] = field + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
            ants[r][c] = ant + ants[r - 1][c] + ants[r][c - 1] - ants[r - 1][c - 1];
            if (r < h || c < w) continue;
            int found = ants[r][c] - ants[r - h][c] - ants[r][c - w] + ants[r - h][c - w];
            if (found == 0) best = max(best, sum[r][c] - sum[r - h][c] - sum[r][c - w] + sum[r - h][c - w]);
        }
    }
    return best;
}
`}},n2016:{question:"A museum is open from the minute 0 to the minute `close`. The guard shift `[from, to]` begins at the minute `from` and ends before the minute `to`. The rule says: at least two guards must be there at any time.\nReturn for how many minutes the museum breaks this rule.",limits:`- 0 to 50,000 shifts, 1 <= close <= 1,000,000,000
- 0 <= from < to <= close`,note:`From 0 to 2 there is only one guard, and from 9 to 10 there is only one too. That makes 3 minutes. In between, there are always two or three.`,hints:[`The day has up to a billion minutes. At which moments does the number of guards change?`,`Only at the beginning and the end of a shift. Sort these moments.`,`Between two moments, the number of guards stays the same. If it is below 2, add the length of this piece.`],solution:"The number of guards changes only when a shift begins or ends. So make a list of events: `[from, +1]` and `[to, -1]`. Sort it by time. Walk through the events and keep the number of guards. Before you use an event, look at the piece of time since the last event. If there were fewer than two guards, add its length. If several events have the same time, the pieces between them have the length 0, so their order doesn’t matter. At the end, there is one last piece until the museum closes, where nobody is left. Sorting takes O(n log n) time, and the events need O(n) memory.",tests:{sig:`int minutesAgainstRule(int[][] shifts, int close)`,tests:[[[[[0,6],[2,9],[5,10]],10],`3`],[[[],5],`5`],[[[[2,6]],7],`7`],[[[[6,13],[11,13],[5,13]],13],`6`],[[[[10,17],[2,9],[17,19],[6,12],[3,9]],19],`11`],[[[[19,22],[1,4],[18,22],[2,6],[10,18],[4,11]],22],`14`],[[[[18,19],[23,28],[26,28],[4,8],[26,28],[0,5],[0,5],[9,18]],28],`21`],[[[[6,13],[32,33],[27,30],[18,19],[25,32],[25,26],[20,23],[13,21],[24,29],[12,19]],34],`21`],[[[[12,14],[3,8],[14,15],[30,35],[18,26],[13,18],[3,8],[15,17],[32,39],[34,35],[22,24],[3,8]],40],`26`],[[[[39,43],[32,40],[39,44],[34,41],[12,17],[35,43],[31,39],[18,22],[18,23],[33,42],[5,13],[0,8],[20,28],[33,40]],46],`26`],[[[[39,41],[23,25],[25,32],[21,30],[50,51],[12,18],[48,52],[47,52],[29,35],[14,18],[22,24],[20,23],[3,9],[15,17],[27,32],[4,5]],52],`32`]],seed:1016,speed:`558674662`},answers:{java:`import java.util.*;

class Solution {
    static int minutesAgainstRule(int[][] shifts, int close) {
        int n = shifts.length;
        int[][] events = new int[2 * n][2];
        for (int i = 0; i < n; i++) {
            events[2 * i][0] = shifts[i][0];
            events[2 * i][1] = 1;
            events[2 * i + 1][0] = shifts[i][1];
            events[2 * i + 1][1] = -1;
        }
        Arrays.sort(events, (a, b) -> Integer.compare(a[0], b[0]));
        int guards = 0, last = 0, bad = 0;
        for (int[] e : events) {
            if (guards < 2) bad += e[0] - last;
            guards += e[1];
            last = e[0];
        }
        return bad + close - last;
    }
}
`,pseudo:`function minutesAgainstRule(shifts, close)
    n = length(shifts)
    events = new table of 2 * n by 2, all 0
    for i from 0 to n - 1
        events[2 * i][0] = shifts[i][0]
        events[2 * i][1] = 1
        events[2 * i + 1][0] = shifts[i][1]
        events[2 * i + 1][1] = -1
    sort events by item[0]
    guards = 0
    last = 0
    bad = 0
    for each e in events
        if guards < 2
            bad = bad + e[0] - last
        guards = guards + e[1]
        last = e[0]
    return bad + close - last`,python:`from prelude import *


def minutes_against_rule(shifts, close):
    n = len(shifts)
    events = [[0] * 2 for _ in range(2 * n)]
    for i in range(n):
        events[2 * i][0] = shifts[i][0]
        events[2 * i][1] = 1
        events[2 * i + 1][0] = shifts[i][1]
        events[2 * i + 1][1] = -1
    events.sort(key=lambda item: item[0])
    guards = 0
    last = 0
    bad = 0
    for e in events:
        if guards < 2:
            bad += e[0] - last
        guards += e[1]
        last = e[0]
    return bad + close - last
`,cpp:`int minutesAgainstRule(vector<vector<int>>& shifts, int close) {
    int n = (int) shifts.size();
    vector<vector<int>> events(2 * n, vector<int>(2));
    for (int i = 0; i < n; i++) {
        events[2 * i][0] = shifts[i][0];
        events[2 * i][1] = 1;
        events[2 * i + 1][0] = shifts[i][1];
        events[2 * i + 1][1] = -1;
    }
    sort(events.begin(), events.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int guards = 0, last = 0, bad = 0;
    for (auto& e : events) {
        if (guards < 2) bad += e[0] - last;
        guards += e[1];
        last = e[0];
    }
    return bad + close - last;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MinutesAgainstRule(int[][] shifts, int close) {
        int n = shifts.Length;
        int[][] events = Enumerable.Range(0, 2 * n).Select(_ => new int[2]).ToArray();
        for (int i = 0; i < n; i++) {
            events[2 * i][0] = shifts[i][0];
            events[2 * i][1] = 1;
            events[2 * i + 1][0] = shifts[i][1];
            events[2 * i + 1][1] = -1;
        }
        Array.Sort(events, (a, b) => a[0].CompareTo(b[0]));
        int guards = 0, last = 0, bad = 0;
        foreach (int[] e in events) {
            if (guards < 2) bad += e[0] - last;
            guards += e[1];
            last = e[0];
        }
        return bad + close - last;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int minutesAgainstRule(int** shifts, int shiftsSize, int* shiftsColSize, int close) {
    int n = shiftsSize;
    int** events = grid_int(2 * n, 2);
    for (int i = 0; i < n; i++) {
        events[2 * i][0] = shifts[i][0];
        events[2 * i][1] = 1;
        events[2 * i + 1][0] = shifts[i][1];
        events[2 * i + 1][1] = -1;
    }
    qsort(events, 2 * n, sizeof(int*), by_first);
    int guards = 0, last = 0, bad = 0;
    for (int j = 0; j < 2 * n; j++) {
        int* e = events[j];
        if (guards < 2) bad += e[0] - last;
        guards += e[1];
        last = e[0];
    }
    return bad + close - last;
}
`}},n2017:{question:"A film tells two stories at the same time. The first story has `a` scenes and the second one has `b` scenes. The scenes of each story must stay in their order, but the film can change between the stories.\nThe viewers get bored if the film shows more than `k` scenes of the same story in a row. Return the number of ways to put all scenes together, modulo 1,000,000,007.",limits:`- 1 <= a, b <= 1,000
- 1 <= k <= 1,000`,note:`With k = 1, the stories must take turns. Only the order first, second, first is possible. In the second example, all six orders are fine.`,hints:[`Build the film scene by scene. What must you know to choose the next scene?`,`How many scenes of each story are used, and which story had the last block. Then add whole blocks of 1 to k scenes instead of single scenes.`,`Let one[i][j] be the ways that end with a block of the first story. It is the sum of two[i - 1][j] to two[i - k][j]. You get such a sum from the one before it: add one number and take one away.`],solution:`Let one[i][j] be the number of films with i scenes of the first story and j of the second one that end with the first story. two[i][j] is the same for the second story. A film that ends with the first story has a last block of 1 to k of its scenes, and before this block stands the second story. So one[i][j] is the sum of two[i - t][j] for t from 1 to k. Adding k numbers for every field would be slow. But the sum for i is almost the sum for i - 1: two[i - 1][j] is new, and two[i - 1 - k][j] is gone. So one[i][j] = one[i - 1][j] + two[i - 1][j] - two[i - 1 - k][j]. For the second story, it is the same in the other direction. The start needs care: the empty film can be followed by both stories, so both tables hold 1 at [0][0], but this 1 must not be counted as a longer block. The code takes it away for the two edges. Time and memory are O(a × b).`,tests:{sig:`int filmOrders(int a, int b, int k)`,tests:[[[2,1,1],`1`],[[2,2,2],`6`],[[4,2,4],`15`],[[4,1,1],`0`],[[5,1,2],`0`],[[1,3,3],`4`],[[6,4,3],`134`],[[2,5,4],`18`],[[6,4,1],`0`],[[2,4,3],`12`],[[6,2,3],`10`]],seed:1017,speed:`301240256`},answers:{java:`import java.util.*;

class Solution {
    static int filmOrders(int a, int b, int k) {
        long mod = 1000000007;
        long[][] one = new long[a + 1][b + 1], two = new long[a + 1][b + 1];
        one[0][0] = 1;
        two[0][0] = 1;
        for (int i = 0; i <= a; i++) {
            for (int j = 0; j <= b; j++) {
                if (i > 0) {
                    long ways = two[i - 1][j];
                    if (i > 1 || j > 0) ways += one[i - 1][j];
                    if (i > k) ways += mod - two[i - 1 - k][j];
                    one[i][j] = ways % mod;
                }
                if (j > 0) {
                    long ways = one[i][j - 1];
                    if (j > 1 || i > 0) ways += two[i][j - 1];
                    if (j > k) ways += mod - one[i][j - 1 - k];
                    two[i][j] = ways % mod;
                }
            }
        }
        return (int) ((one[a][b] + two[a][b]) % mod);
    }
}
`,pseudo:`function filmOrders(a, b, k)
    mod = 1000000007
    one = new table of a + 1 by b + 1, all 0
    two = new table of a + 1 by b + 1, all 0
    one[0][0] = 1
    two[0][0] = 1
    for i from 0 to a
        for j from 0 to b
            if i > 0
                ways = two[i - 1][j]
                if i > 1 or j > 0
                    ways = ways + one[i - 1][j]
                if i > k
                    ways = ways + mod - two[i - 1 - k][j]
                one[i][j] = ways % mod
            if j > 0
                ways = one[i][j - 1]
                if j > 1 or i > 0
                    ways = ways + two[i][j - 1]
                if j > k
                    ways = ways + mod - one[i][j - 1 - k]
                two[i][j] = ways % mod
    return (one[a][b] + two[a][b]) % mod`,python:`from prelude import *


def film_orders(a, b, k):
    mod = 1000000007
    one = [[0] * (b + 1) for _ in range(a + 1)]
    two = [[0] * (b + 1) for _ in range(a + 1)]
    one[0][0] = 1
    two[0][0] = 1
    for i in range(a + 1):
        for j in range(b + 1):
            if i > 0:
                ways = two[i - 1][j]
                if i > 1 or j > 0:
                    ways += one[i - 1][j]
                if i > k:
                    ways += mod - two[i - 1 - k][j]
                one[i][j] = ways % mod
            if j > 0:
                ways = one[i][j - 1]
                if j > 1 or i > 0:
                    ways += two[i][j - 1]
                if j > k:
                    ways += mod - one[i][j - 1 - k]
                two[i][j] = ways % mod
    return (one[a][b] + two[a][b]) % mod
`,cpp:`int filmOrders(int a, int b, int k) {
    long long mod = 1000000007;
    vector<vector<long long>> one(a + 1, vector<long long>(b + 1)), two(a + 1, vector<long long>(b + 1));
    one[0][0] = 1;
    two[0][0] = 1;
    for (int i = 0; i <= a; i++) {
        for (int j = 0; j <= b; j++) {
            if (i > 0) {
                long long ways = two[i - 1][j];
                if (i > 1 || j > 0) ways += one[i - 1][j];
                if (i > k) ways += mod - two[i - 1 - k][j];
                one[i][j] = ways % mod;
            }
            if (j > 0) {
                long long ways = one[i][j - 1];
                if (j > 1 || i > 0) ways += two[i][j - 1];
                if (j > k) ways += mod - one[i][j - 1 - k];
                two[i][j] = ways % mod;
            }
        }
    }
    return (int) ((one[a][b] + two[a][b]) % mod);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FilmOrders(int a, int b, int k) {
        long mod = 1000000007;
        long[][] one = Enumerable.Range(0, a + 1).Select(_ => new long[b + 1]).ToArray(), two = Enumerable.Range(0, a + 1).Select(_ => new long[b + 1]).ToArray();
        one[0][0] = 1;
        two[0][0] = 1;
        for (int i = 0; i <= a; i++) {
            for (int j = 0; j <= b; j++) {
                if (i > 0) {
                    long ways = two[i - 1][j];
                    if (i > 1 || j > 0) ways += one[i - 1][j];
                    if (i > k) ways += mod - two[i - 1 - k][j];
                    one[i][j] = ways % mod;
                }
                if (j > 0) {
                    long ways = one[i][j - 1];
                    if (j > 1 || i > 0) ways += two[i][j - 1];
                    if (j > k) ways += mod - one[i][j - 1 - k];
                    two[i][j] = ways % mod;
                }
            }
        }
        return (int) ((one[a][b] + two[a][b]) % mod);
    }
}
`,c:`static long long** grid_long(int rows, int cols) {             // a table filled with 0
    long long** a = malloc(rows * sizeof(long long*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));
    return a;
}

int filmOrders(int a, int b, int k) {
    long long mod = 1000000007;
    long long** one = grid_long(a + 1, b + 1);
    long long** two = grid_long(a + 1, b + 1);
    one[0][0] = 1;
    two[0][0] = 1;
    for (int i = 0; i <= a; i++) {
        for (int j = 0; j <= b; j++) {
            if (i > 0) {
                long long ways = two[i - 1][j];
                if (i > 1 || j > 0) ways += one[i - 1][j];
                if (i > k) ways += mod - two[i - 1 - k][j];
                one[i][j] = ways % mod;
            }
            if (j > 0) {
                long long ways = one[i][j - 1];
                if (j > 1 || i > 0) ways += two[i][j - 1];
                if (j > k) ways += mod - one[i][j - 1 - k];
                two[i][j] = ways % mod;
            }
        }
    }
    return (int) ((one[a][b] + two[a][b]) % mod);
}
`}},n2018:{question:"Boxes stand in a row, and `height[i]` is the height of box i. Grandma wants to walk over all of them. She can go up or down at most `step` between two boxes that stand next to each other.\nYou can put wood on the boxes to make them higher, but you can’t make them lower. Return the smallest amount of wood: the sum of all heights that you add.",limits:`- 1 to 100,000 boxes
- 0 <= height[i] <= 1,000,000
- 0 <= step <= 1,000,000`,note:`The new heights are 3, 5, 3 and 2. That is 2 + 0 + 1 + 0 = 3.`,hints:[`A box may be too low because of a high box on its left, or because of one on its right. Look at the two sides separately.`,`Go from left to right: each box must have at least the height of the box before it, minus step.`,`Then do the same from right to left. Can the second walk destroy what the first one repaired?`],solution:`A box must be at least as high as its left neighbour minus step, and at least as high as its right neighbour minus step. Walk from left to right and raise each box that is too low compared with its left neighbour. Then walk from right to left and do the same with the right neighbour. We raise only as much as we must, so no solution needs less wood. And the second walk doesn’t break the first rule: a box is raised only because of a higher box on its right, and this box becomes higher than its left neighbour plus step only if the left neighbour is raised as well, which happens in the next step of the walk. Two walks take O(n) time. We change the list itself, so the extra memory is O(1).`,tests:{sig:`long woodNeeded(int[] height, int step)`,tests:[[[[1,5,2,2],2],`3`],[[[3,4],1],`0`],[[[3],1],`0`],[[[2,1,1],1],`0`],[[[0,1,0,3,0],1],`4`],[[[2,4,0,1,2,2],2],`2`],[[[2,0,0,5,6,6,1,3],1],`12`],[[[1,5,7,5,2,6,0,4,4,7],0],`29`],[[[8,7,9,7,0,10,6,8,7,5,6,8],0],`39`],[[[0,8,8,1,5,12,1,12,4,7,4,3,1,6],0],`96`],[[[5,13,12,10,12,12,15,13,14,12,0,14,13,12,2,15],0],`66`]],seed:1018,speed:`48949215361`},answers:{java:`import java.util.*;

class Solution {
    static long woodNeeded(int[] height, int step) {
        long wood = 0;
        for (int i = 1; i < height.length; i++) {
            int need = height[i - 1] - step;
            if (height[i] < need) {
                wood += need - height[i];
                height[i] = need;
            }
        }
        for (int i = height.length - 2; i >= 0; i--) {
            int need = height[i + 1] - step;
            if (height[i] < need) {
                wood += need - height[i];
                height[i] = need;
            }
        }
        return wood;
    }
}
`,pseudo:`function woodNeeded(height, step)
    wood = 0
    for i from 1 to length(height) - 1
        need = height[i - 1] - step
        if height[i] < need
            wood = wood + need - height[i]
            height[i] = need
    for i from length(height) - 2 down to 0
        need = height[i + 1] - step
        if height[i] < need
            wood = wood + need - height[i]
            height[i] = need
    return wood`,python:`from prelude import *


def wood_needed(height, step):
    wood = 0
    for i in range(1, len(height)):
        need = height[i - 1] - step
        if height[i] < need:
            wood += need - height[i]
            height[i] = need
    for i in range(len(height) - 2, -1, -1):
        need = height[i + 1] - step
        if height[i] < need:
            wood += need - height[i]
            height[i] = need
    return wood
`,cpp:`long long woodNeeded(vector<int>& height, int step) {
    long long wood = 0;
    for (int i = 1; i < (int) height.size(); i++) {
        int need = height[i - 1] - step;
        if (height[i] < need) {
            wood += need - height[i];
            height[i] = need;
        }
    }
    for (int i = (int) height.size() - 2; i >= 0; i--) {
        int need = height[i + 1] - step;
        if (height[i] < need) {
            wood += need - height[i];
            height[i] = need;
        }
    }
    return wood;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WoodNeeded(int[] height, int step) {
        long wood = 0;
        for (int i = 1; i < height.Length; i++) {
            int need = height[i - 1] - step;
            if (height[i] < need) {
                wood += need - height[i];
                height[i] = need;
            }
        }
        for (int i = height.Length - 2; i >= 0; i--) {
            int need = height[i + 1] - step;
            if (height[i] < need) {
                wood += need - height[i];
                height[i] = need;
            }
        }
        return wood;
    }
}
`,c:`long long woodNeeded(int* height, int heightSize, int step) {
    long long wood = 0;
    for (int i = 1; i < heightSize; i++) {
        int need = height[i - 1] - step;
        if (height[i] < need) {
            wood += need - height[i];
            height[i] = need;
        }
    }
    for (int i = heightSize - 2; i >= 0; i--) {
        int need = height[i + 1] - step;
        if (height[i] < need) {
            wood += need - height[i];
            height[i] = need;
        }
    }
    return wood;
}
`}},n2019:JSON.parse('{"question":"There are `n` towns, and each road `[a, b, hours]` connects two towns in both directions. You are in town 0, you are rested, and you want to go to town n - 1.\\nYou can walk at most `limit` hours without sleep. You can sleep only in a town with a hotel: `hotel[i]` is 1 if town i has one. One sleep takes 8 hours, and then you are rested again. You can’t sleep on a road.\\nReturn the smallest number of hours until you reach town n - 1, or -1 if it is impossible.","limits":"- 2 to 2,000 towns, 0 to 5,000 roads\\n- 1 <= hours <= 24 and 1 <= limit <= 24","note":"Walk 5 hours to town 1 and sleep there. Then walk 6 + 4 = 10 hours. Together this is 5 + 8 + 10 = 23. The road with 30 hours is too long.","hints":["You want the shortest way, but it is not enough to know in which town you are. What else is important?","How long you have been awake. So a state is a town together with the hours since the last sleep. There are at most n × 25 states.","Use Dijkstra on these states. From a state, you can walk over a road if the hours stay within the limit, or sleep if there is a hotel."],"solution":"In a normal shortest way question, the state is the town. Here, two people in the same town can have different chances: one is rested, the other one must sleep soon. So the state is a pair: the town and the hours awake. From a state we can walk over a road if the hours awake stay within the limit. This costs the hours of the road. Or we can sleep in a hotel: this costs 8 hours, and the hours awake go back to 0. All costs are positive, so Dijkstra finds the shortest time to each state. The first time that a state of the last town comes out of the heap, we have the answer. There are S = n × (limit + 1) states and up to 2 × m × (limit + 1) moves for m roads. So the time is O((S + m × limit) log S), and the memory is O(S + m × limit) in the worst case.","tests":{"sig":"int hoursToGoal(int n, int[][] roads, int[] hotel, int limit)","tests":[[[4,[[0,1,5],[1,2,6],[0,3,30],[2,3,4]],[0,1,0,0],10],"23"],[[2,[[0,1,7]],[1,1],6],"-1"],[[3,[[2,0,2],[1,2,4],[0,2,6]],[1,1,1],9],"2"],[[5,[[3,1,2],[0,4,5],[2,1,2],[0,4,2],[3,0,6],[3,4,4],[4,3,6]],[1,1,0,1,1],9],"2"],[[4,[[2,1,5],[2,1,6],[3,0,6],[1,3,2],[0,3,2],[1,3,5]],[0,0,1,1],6],"2"],[[4,[[1,2,1],[0,3,2],[2,0,1],[1,0,6],[1,0,1]],[1,1,0,1],8],"2"],[[6,[[3,5,2],[2,5,5],[0,4,1],[2,5,3],[4,1,2],[1,5,1],[0,5,6]],[0,0,1,0,1,0],5],"4"],[[2,[[0,1,6],[0,1,6]],[1,1],8],"6"],[[2,[[0,1,6],[1,0,1],[1,0,2]],[0,0],9],"1"],[[2,[[0,1,2]],[1,0],10],"2"],[[2,[[1,0,1],[1,0,4],[0,1,6]],[1,0],10],"1"]],"seed":1019,"speed":"14"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int hoursToGoal(int n, int[][] roads, int[] hotel, int limit) {\\n        int m = roads.length, wide = limit + 1;\\n        int[] first = new int[n], other = new int[2 * m];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int a = roads[e / 2][e % 2];\\n            other[e] = first[a];\\n            first[a] = e;\\n        }\\n        int[] best = new int[n * wide];\\n        for (int i = 0; i < n * wide; i++) best[i] = Integer.MAX_VALUE;\\n        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\\n        best[0] = 0;\\n        heap.offer(new int[]{0, 0});\\n        while (!heap.isEmpty()) {\\n            int[] top = heap.poll();\\n            int time = top[0], state = top[1];\\n            if (time > best[state]) continue;\\n            int town = state / wide, awake = state % wide;\\n            if (town == n - 1) return time;\\n            if (hotel[town] == 1 && time + 8 < best[town * wide]) {\\n                best[town * wide] = time + 8;\\n                heap.offer(new int[]{time + 8, town * wide});\\n            }\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int hours = roads[e / 2][2];\\n                if (awake + hours > limit) continue;\\n                int next = roads[e / 2][1 - e % 2] * wide + awake + hours;\\n                if (time + hours < best[next]) {\\n                    best[next] = time + hours;\\n                    heap.offer(new int[]{time + hours, next});\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n}\\n","pseudo":"function hoursToGoal(n, roads, hotel, limit)\\n    m = length(roads)\\n    wide = limit + 1\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n    for e from 0 to 2 * m - 1\\n        a = roads[floor(e / 2)][e % 2]\\n        other[e] = first[a]\\n        first[a] = e\\n    best = new array of n * wide times 0\\n    for i from 0 to n * wide - 1\\n        best[i] = infinity\\n    heap = new heap, smallest item[0] on top\\n    best[0] = 0\\n    heap.add([0, 0])\\n    while heap is not empty\\n        top = heap.pop()\\n        time = top[0]\\n        state = top[1]\\n        if time > best[state]\\n            continue\\n        town = floor(state / wide)\\n        awake = state % wide\\n        if town == n - 1\\n            return time\\n        if hotel[town] == 1 and time + 8 < best[town * wide]\\n            best[town * wide] = time + 8\\n            heap.add([time + 8, town * wide])\\n        e = first[town]\\n        while e >= 0\\n            hours = roads[floor(e / 2)][2]\\n            if awake + hours > limit\\n                e = other[e]\\n                continue\\n            next = roads[floor(e / 2)][1 - e % 2] * wide + awake + hours\\n            if time + hours < best[next]\\n                best[next] = time + hours\\n                heap.add([time + hours, next])\\n            e = other[e]\\n    return -1","python":"from prelude import *\\n\\n\\ndef hours_to_goal(n, roads, hotel, limit):\\n    m = len(roads)\\n    wide = limit + 1\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    for i in range(n):\\n        first[i] = -1\\n    for e in range(2 * m):\\n        a = roads[e // 2][e % 2]\\n        other[e] = first[a]\\n        first[a] = e\\n    best = [0] * (n * wide)\\n    for i in range(n * wide):\\n        best[i] = float(\\"inf\\")\\n    heap = []\\n    best[0] = 0\\n    heappush(heap, (0, 0))\\n    while heap:\\n        top = heappop(heap)\\n        time = top[0]\\n        state = top[1]\\n        if time > best[state]:\\n            continue\\n        town = state // wide\\n        awake = state % wide\\n        if town == n - 1:\\n            return time\\n        if hotel[town] == 1 and time + 8 < best[town * wide]:\\n            best[town * wide] = time + 8\\n            heappush(heap, (time + 8, town * wide))\\n        e = first[town]\\n        while e >= 0:\\n            hours = roads[e // 2][2]\\n            if awake + hours > limit:\\n                e = other[e]\\n                continue\\n            next_ = roads[e // 2][1 - e % 2] * wide + awake + hours\\n            if time + hours < best[next_]:\\n                best[next_] = time + hours\\n                heappush(heap, (time + hours, next_))\\n            e = other[e]\\n    return -1\\n","cpp":"int hoursToGoal(int n, vector<vector<int>>& roads, vector<int>& hotel, int limit) {\\n    int m = (int) roads.size(), wide = limit + 1;\\n    vector<int> first(n), other(2 * m);\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int a = roads[e / 2][e % 2];\\n        other[e] = first[a];\\n        first[a] = e;\\n    }\\n    vector<int> best(n * wide);\\n    for (int i = 0; i < n * wide; i++) best[i] = INT_MAX;\\n    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> heap;\\n    best[0] = 0;\\n    heap.push({0, 0});\\n    while (!heap.empty()) {\\n        vector<int> top = heap.top();\\n        heap.pop();\\n        int time = top[0], state = top[1];\\n        if (time > best[state]) continue;\\n        int town = state / wide, awake = state % wide;\\n        if (town == n - 1) return time;\\n        if (hotel[town] == 1 && time + 8 < best[town * wide]) {\\n            best[town * wide] = time + 8;\\n            heap.push({time + 8, town * wide});\\n        }\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int hours = roads[e / 2][2];\\n            if (awake + hours > limit) continue;\\n            int next = roads[e / 2][1 - e % 2] * wide + awake + hours;\\n            if (time + hours < best[next]) {\\n                best[next] = time + hours;\\n                heap.push({time + hours, next});\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int HoursToGoal(int n, int[][] roads, int[] hotel, int limit) {\\n        int m = roads.Length, wide = limit + 1;\\n        int[] first = new int[n], other = new int[2 * m];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int a = roads[e / 2][e % 2];\\n            other[e] = first[a];\\n            first[a] = e;\\n        }\\n        int[] best = new int[n * wide];\\n        for (int i = 0; i < n * wide; i++) best[i] = int.MaxValue;\\n        Heap heap = new Heap();\\n        best[0] = 0;\\n        heap.Add(0, 0);\\n        while (heap.Count > 0) {\\n            long[] top = heap.Pop();\\n            int time = (int) top[0], state = (int) top[1];\\n            if (time > best[state]) continue;\\n            int town = state / wide, awake = state % wide;\\n            if (town == n - 1) return time;\\n            if (hotel[town] == 1 && time + 8 < best[town * wide]) {\\n                best[town * wide] = time + 8;\\n                heap.Add(time + 8, town * wide);\\n            }\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int hours = roads[e / 2][2];\\n                if (awake + hours > limit) continue;\\n                int next = roads[e / 2][1 - e % 2] * wide + awake + hours;\\n                if (time + hours < best[next]) {\\n                    best[next] = time + hours;\\n                    heap.Add(time + hours, next);\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint hoursToGoal(int n, int** roads, int roadsSize, int* roadsColSize, int* hotel, int hotelSize, int limit) {\\n    int m = roadsSize, wide = limit + 1;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int a = roads[e / 2][e % 2];\\n        other[e] = first[a];\\n        first[a] = e;\\n    }\\n    int* best = calloc(n * wide, sizeof(int));\\n    for (int i = 0; i < n * wide; i++) best[i] = INT_MAX;\\n    Heap heap = {0};\\n    best[0] = 0;\\n    heap_add(&heap, 0, 0, 0);\\n    while (heap.size > 0) {\\n        Item top = heap_pop(&heap);\\n        int time = top.key, state = top.a;\\n        if (time > best[state]) continue;\\n        int town = state / wide, awake = state % wide;\\n        if (town == n - 1) return time;\\n        if (hotel[town] == 1 && time + 8 < best[town * wide]) {\\n            best[town * wide] = time + 8;\\n            heap_add(&heap, time + 8, town * wide, 0);\\n        }\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int hours = roads[e / 2][2];\\n            if (awake + hours > limit) continue;\\n            int next = roads[e / 2][1 - e % 2] * wide + awake + hours;\\n            if (time + hours < best[next]) {\\n                best[next] = time + hours;\\n                heap_add(&heap, time + hours, next, 0);\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n"}}'),n2020:{question:"A radio has a volume from 0 to 100, and it begins at 50. `keys` is a list of what the user presses:\n- `[1, x]`: change the volume by x. If it would go below 0 or above 100, it stops there.\n- `[2, 0]`: undo the last change that is not undone yet. If there is none, nothing happens.\n- `[3, 0]`: redo the change that was undone last. If there is none, nothing happens. After a new change, there is nothing to redo any more.\nReturn the volume after each key. A change that keeps the volume the same (such as +5 at 100) still counts as a change.",limits:`- 1 to 100,000 keys
- -100 <= x <= 100`,note:`The volume goes to 100 (not to 110). Undo brings it back to 50. After that it is 40, 50 again, and 40 again with redo.`,hints:[`Can you undo a change by doing the opposite? Try it with +60 at the volume 50.`,`That gives a wrong result, because the volume stopped at 100. So don’t save the change. Save the volume.`,`Keep a list of all volumes and the place where you are now. Undo goes one place back, and redo goes one place forward.`],solution:`The trap is to undo +60 with -60. The volume stopped at 100, so this would give 40 and not 50. It is safer to save the volumes themselves. Keep a list of volumes, which begins with 50, and a place in it. A change writes the new volume behind the place, moves there, and says that the list ends here. So everything that could be redone is gone. Undo goes one place back if there is one. Redo goes one place forward if the list doesn’t end here. In fact, these are two stacks in one list: everything before the place can be undone, and everything behind it can be redone. Each key takes O(1) time, so the total time is O(n). The memory is O(n).`,tests:{sig:`int[] volumes(int[][] keys)`,tests:[[[[[1,60],[2,0],[1,-10],[2,0],[3,0]]],`[100,50,40,50,40]`],[[[[2,0],[3,0],[1,5]]],`[50,50,55]`],[[[[1,44],[3,0],[1,6],[2,0]]],`[94,94,100,94]`],[[[[1,53],[1,-15],[3,0],[2,0],[1,-51],[2,0]]],`[100,85,85,100,49,100]`],[[[[2,0],[3,0],[3,0],[1,-43],[2,0],[1,-37],[2,0],[3,0]]],`[50,50,50,7,50,13,50,13]`],[[[[1,-8],[1,-31],[2,0],[1,22],[3,0],[1,50],[1,42],[1,14],[1,-54]]],`[42,11,42,64,64,100,100,100,46]`],[[[[2,0],[1,-57],[2,0],[2,0],[1,-24],[2,0],[3,0],[1,-18],[2,0],[2,0],[1,30]]],`[50,0,50,50,26,50,26,8,26,50,80]`],[[[[1,2],[1,-9],[2,0],[2,0],[3,0],[1,-1],[1,-17],[1,-43],[1,36],[1,56],[1,-23],[2,0],[2,0]]],`[52,43,52,50,52,51,34,0,36,92,69,92,36]`],[[[[2,0],[3,0],[1,-40],[2,0],[2,0],[1,-9],[2,0],[2,0],[1,35],[1,-11],[2,0],[3,0],[1,3],[2,0],[1,-9]]],`[50,50,10,50,50,41,50,50,85,74,85,74,77,74,65]`],[[[[3,0],[1,60],[1,52],[1,-55],[2,0],[2,0],[2,0],[1,-18],[3,0],[1,42],[1,-11],[1,36],[3,0],[1,16],[2,0],[2,0],[1,-8]]],`[50,100,100,45,100,100,50,32,32,74,63,99,99,100,99,63,55]`],[[[[2,0],[1,30],[2,0],[1,-6],[1,45],[2,0],[2,0],[3,0],[3,0],[3,0],[2,0],[2,0],[2,0],[1,-29],[2,0],[1,-23],[1,33],[2,0],[1,42]]],`[50,80,50,44,89,44,50,44,89,89,44,50,50,21,50,27,60,27,69]`]],seed:1020,speed:`#296523:74dd02f2`},answers:{java:`import java.util.*;

class Solution {
    static int[] volumes(int[][] keys) {
        int n = keys.length;
        int[] saved = new int[n + 1], answer = new int[n];
        saved[0] = 50;
        int place = 0, end = 0;
        for (int i = 0; i < n; i++) {
            if (keys[i][0] == 1) {
                int volume = Math.max(0, Math.min(100, saved[place] + keys[i][1]));
                place++;
                saved[place] = volume;
                end = place;
            } else if (keys[i][0] == 2) {
                if (place > 0) place--;
            } else if (place < end) {
                place++;
            }
            answer[i] = saved[place];
        }
        return answer;
    }
}
`,pseudo:`function volumes(keys)
    n = length(keys)
    saved = new array of n + 1 times 0
    answer = new array of n times 0
    saved[0] = 50
    place = 0
    end = 0
    for i from 0 to n - 1
        if keys[i][0] == 1
            volume = max(0, min(100, saved[place] + keys[i][1]))
            place = place + 1
            saved[place] = volume
            end = place
        else if keys[i][0] == 2
            if place > 0
                place = place - 1
        else if place < end
            place = place + 1
        answer[i] = saved[place]
    return answer`,python:`from prelude import *


def volumes(keys):
    n = len(keys)
    saved = [0] * (n + 1)
    answer = [0] * n
    saved[0] = 50
    place = 0
    end = 0
    for i in range(n):
        if keys[i][0] == 1:
            volume = max(0, min(100, saved[place] + keys[i][1]))
            place += 1
            saved[place] = volume
            end = place
        elif keys[i][0] == 2:
            if place > 0:
                place -= 1
        elif place < end:
            place += 1
        answer[i] = saved[place]
    return answer
`,cpp:`vector<int> volumes(vector<vector<int>>& keys) {
    int n = (int) keys.size();
    vector<int> saved(n + 1), answer(n);
    saved[0] = 50;
    int place = 0, end = 0;
    for (int i = 0; i < n; i++) {
        if (keys[i][0] == 1) {
            int volume = max(0, min(100, saved[place] + keys[i][1]));
            place++;
            saved[place] = volume;
            end = place;
        } else if (keys[i][0] == 2) {
            if (place > 0) place--;
        } else if (place < end) {
            place++;
        }
        answer[i] = saved[place];
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Volumes(int[][] keys) {
        int n = keys.Length;
        int[] saved = new int[n + 1], answer = new int[n];
        saved[0] = 50;
        int place = 0, end = 0;
        for (int i = 0; i < n; i++) {
            if (keys[i][0] == 1) {
                int volume = Math.Max(0, Math.Min(100, saved[place] + keys[i][1]));
                place++;
                saved[place] = volume;
                end = place;
            } else if (keys[i][0] == 2) {
                if (place > 0) place--;
            } else if (place < end) {
                place++;
            }
            answer[i] = saved[place];
        }
        return answer;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int* volumes(int** keys, int keysSize, int* keysColSize, int* returnSize) {
    int n = keysSize;
    int* saved = calloc(n + 1, sizeof(int));
    int* answer = calloc(n, sizeof(int));
    saved[0] = 50;
    int place = 0, end = 0;
    for (int i = 0; i < n; i++) {
        if (keys[i][0] == 1) {
            int volume = max(0, min(100, saved[place] + keys[i][1]));
            place++;
            saved[place] = volume;
            end = place;
        } else if (keys[i][0] == 2) {
            if (place > 0) place--;
        } else if (place < end) {
            place++;
        }
        answer[i] = saved[place];
    }
    *returnSize = n;
    return answer;
}
`}}};export{e as default};