var e={n2101:{question:"`pages[i]` is the number of pages of chapter i in a book. Mia reads the chapters in order.\nReturn the number of the chapter in which she has read **at least half** of all pages for the first time. The chapters are counted from 1.",limits:`- 1 to 100,000 chapters
- 1 <= pages[i] <= 10,000`,note:`The book has 50 pages. After two chapters, Mia has read 15 pages, and after three chapters 35.`,hints:[`When do you know what half of the book is?`,`Only after you have added up all chapters. So go through the list two times.`,`In the second walk, stop as soon as 2 × (pages so far) is at least the total. This avoids halves of odd numbers.`],solution:`We need two walks. The first one adds up all pages. The second one adds them up again from the beginning, and stops at the first chapter where the pages so far are at least half of the total. The total can be odd, and then half of it is not a whole number. To avoid mistakes with rounding, compare the double of the pages so far with the total. The double can be 2 billion at most, which just fits into an int, but a 64-bit number is safer. The loop always stops, because at the last chapter, everything is read. The time is O(n), and the memory is O(1).`,tests:{sig:`int halfChapter(int[] pages)`,tests:[[[[10,5,20,8,7]],`3`],[[[4,4]],`1`],[[[2]],`1`],[[[2,2,3]],`2`],[[[4,1,4,4,2]],`3`],[[[4,5,4,5,4,5]],`4`],[[[4,2,3,4,3,6,2,5]],`5`],[[[2,2,5,4,7,7,2,5,4,2]],`5`],[[[7,8,7,9,4,5,6,7,2,7,7,9]],`6`],[[[8,5,10,3,9,4,2,11,5,7,3,4,5,4]],`7`],[[[15,5,13,7,8,14,10,13,9,12,11,6,8,7,4,4]],`8`]],seed:1101,speed:`49947`},answers:{java:`import java.util.*;

class Solution {
    static int halfChapter(int[] pages) {
        long total = 0, read = 0;
        for (int p : pages) total += p;
        int chapter = 0;
        while (2 * read < total) {
            read += pages[chapter];
            chapter++;
        }
        return chapter;
    }
}
`,pseudo:`function halfChapter(pages)
    total = 0
    read = 0
    for each p in pages
        total = total + p
    chapter = 0
    while 2 * read < total
        read = read + pages[chapter]
        chapter = chapter + 1
    return chapter`,python:`from prelude import *


def half_chapter(pages):
    total = 0
    read = 0
    for p in pages:
        total += p
    chapter = 0
    while 2 * read < total:
        read += pages[chapter]
        chapter += 1
    return chapter
`,cpp:`int halfChapter(vector<int>& pages) {
    long long total = 0, read = 0;
    for (int p : pages) total += p;
    int chapter = 0;
    while (2 * read < total) {
        read += pages[chapter];
        chapter++;
    }
    return chapter;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int HalfChapter(int[] pages) {
        long total = 0, read = 0;
        foreach (int p in pages) total += p;
        int chapter = 0;
        while (2 * read < total) {
            read += pages[chapter];
            chapter++;
        }
        return chapter;
    }
}
`,c:`int halfChapter(int* pages, int pagesSize) {
    long long total = 0, read = 0;
    for (int i = 0; i < pagesSize; i++) {
        int p = pages[i];
        total += p;
    }
    int chapter = 0;
    while (2 * read < total) {
        read += pages[chapter];
        chapter++;
    }
    return chapter;
}
`}},n2102:{question:"The first row of a binary tree has one node, the second row has place for two nodes, the third row for four, and so on. A row is full if no place in it is empty.\nReturn the number of full rows in the tree `root`.",limits:`- 1 to 50,000 nodes`,note:`The first and the second row are full. The third row has only three of four nodes.`,hints:[`If a row is not full, can a row below it be full?`,`No, because the children of the missing node are missing too. So the full rows are all at the top.`,`For one node, how many full rows does its part have? 1 + the smaller number of its two children.`],solution:`If a place in a row is empty, the two places below it are empty too. So below a row with a gap, no row can be full. The full rows are the ones at the top. For the part below a node, think about the first gap: it is the first missing child on the shortest way down. So the number of full rows is 1 for the node itself, plus the smaller number of its two children. A missing child has 0 full rows. This is a very short recursive function. Each node is visited at most once, so the time is O(n), and the memory is O(h) for the open calls, where h is the height of the tree. Going row by row with a queue and counting the nodes works too.`,tests:{sig:`int fullRows(TreeNode root)`,tests:[[[[`1`,`2`,`3`,`4`,`5`,`null`,`6`,`7`]],`2`],[[[`9`]],`1`],[[[`1`,`3`,`1`,`3`]],`2`],[[[`3`,`1`,`3`]],`2`],[[`1441441413422113214312131211`.split(``)],`4`],[[[`5`,`null`,`1`,`1`,`4`,`null`,`null`,`2`,`3`]],`1`],[[[`5`,`5`,`5`,`4`,`1`,`6`,`1`,`1`,`5`,`5`,`2`,`6`,`2`,`5`,`3`,`4`,`1`,`4`]],`4`],[[[`4`,`7`,`5`,`7`,`5`,`1`,`8`,`6`,`7`,`1`,`2`,`7`,`7`,`8`,`2`]],`4`],[[[`8`,`7`,`4`,`7`,`8`,`4`,`3`,`7`,`1`,`3`,`4`,`9`,`8`,`2`]],`3`],[[[`5`,`7`,`4`,`2`,`6`,`6`,`3`,`7`,`null`,`null`,`11`,`null`,`6`,`11`,`10`,`8`,`2`]],`3`],[[[`8`,`null`,`2`,`6`,`9`,`13`,`null`,`15`,`2`,`null`,`14`,`6`,`null`,`8`,`null`,`null`,`8`,`15`,`14`,`11`,`15`,`2`]],`1`]],seed:1102,speed:`1`},answers:{java:`import java.util.*;

class Solution {
    static int fullRows(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.min(fullRows(root.left), fullRows(root.right));
    }
}
`,pseudo:`function fullRows(root)
    if root is none
        return 0
    return 1 + min(fullRows(root.left), fullRows(root.right))`,python:`from prelude import *


def full_rows(root):
    if root is None:
        return 0
    return 1 + min(full_rows(root.left), full_rows(root.right))
`,cpp:`int fullRows(TreeNode* root) {
    if (root == nullptr) return 0;
    return 1 + min(fullRows(root->left), fullRows(root->right));
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FullRows(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.Min(FullRows(root.left), FullRows(root.right));
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fullRows(struct TreeNode* root) {
    if (root == NULL) return 0;
    return 1 + min(fullRows(root->left), fullRows(root->right));
}
`}},n2103:{question:"The bus A comes for the first time at the minute `a` and then every `p` minutes. The bus B comes for the first time at the minute `b` and then every `q` minutes.\nReturn the first minute at which both buses are at the stop, or -1 if this never happens.",limits:`- 0 <= a, b <= 1,000,000,000
- 1 <= p, q <= 100,000`,note:`The bus A comes at 3, 8, 13, 18 and so on, and the bus B at 4, 11, 18. In the second example, A comes only at even minutes, and B only at odd ones.`,hints:[`You could go through all times of A and check B. When can you stop?`,`Look at the time of A, divided by q. Which remainders are possible? When do they repeat?`,`After q steps at the latest, the remainders repeat. So q tries are enough. But don’t forget that B must have started already.`],solution:`Go through the times of the bus A: a, a + p, a + 2p and so on. At each time t, the bus B is there if t is at least b and t - b is divisible by q. When can we give up? Look only at the remainder of t after dividing by q. There are only q different remainders, and they repeat in a circle. So if none of the first q times fits, no later one fits either. One thing is easy to forget: B may start much later than A. So first jump to the first time of A that is not before b. This is one division, not a long walk. Then try at most q times. The time is O(q), and the memory is O(1). The answer can be about 11 billion, so it needs 64 bits. With the Euclidean algorithm, you could even do it in O(log q) steps.`,tests:{sig:`long sameMinute(int a, int p, int b, int q)`,tests:[[[3,5,4,7],`18`],[[0,4,1,6],`-1`],[[12,5,10,1],`12`],[[2,1,11,2],`11`],[[2,6,10,2],`14`],[[9,1,0,7],`14`],[[9,3,10,5],`15`],[[12,5,6,8],`22`],[[12,6,7,1],`12`],[[1,7,5,4],`29`],[[8,2,0,6],`12`]],seed:1103,speed:`10368156789`},answers:{java:`import java.util.*;

class Solution {
    static long sameMinute(int a, int p, int b, int q) {
        long t = a;
        if (b > a) t = a + ((long) b - a + p - 1) / p * p;
        for (int i = 0; i < q; i++) {
            if ((t - b) % q == 0) return t;
            t += p;
        }
        return -1;
    }
}
`,pseudo:`function sameMinute(a, p, b, q)
    t = a
    if b > a
        t = a + floor((b - a + p - 1) / p) * p
    repeat q times
        if (t - b) % q == 0
            return t
        t = t + p
    return -1`,python:`from prelude import *


def same_minute(a, p, b, q):
    t = a
    if b > a:
        t = a + ((b - a + p - 1) // p) * p
    for _ in range(q):
        if (t - b) % q == 0:
            return t
        t += p
    return -1
`,cpp:`long long sameMinute(int a, int p, int b, int q) {
    long long t = a;
    if (b > a) t = a + ((long long) b - a + p - 1) / p * p;
    for (int i = 0; i < q; i++) {
        if ((t - b) % q == 0) return t;
        t += p;
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SameMinute(int a, int p, int b, int q) {
        long t = a;
        if (b > a) t = a + ((long) b - a + p - 1) / p * p;
        for (int i = 0; i < q; i++) {
            if ((t - b) % q == 0) return t;
            t += p;
        }
        return -1;
    }
}
`,c:`long long sameMinute(int a, int p, int b, int q) {
    long long t = a;
    if (b > a) t = a + ((long long) b - a + p - 1) / p * p;
    for (int i = 0; i < q; i++) {
        if ((t - b) % q == 0) return t;
        t += p;
    }
    return -1;
}
`}},n2104:{question:"In a city, `people[r][c]` tells how many people live at the crossing of the street r and the avenue c. A shop at this crossing is visited by everybody who lives on the same street or on the same avenue, and the people at the crossing itself are counted only once.\nReturn the largest possible number of visitors.",limits:`- 1 to 500 streets and 1 to 500 avenues
- 0 <= people[r][c] <= 10,000`,note:`At the middle crossing, the street has 6 + 0 + 7 people, and the avenue has 8 + 0 + 4. Together this is 25.`,hints:[`How long does it take to add up a street and an avenue for each crossing? Which sums do you calculate again and again?`,`The sum of a street is the same for all its crossings. So calculate each sum only once.`,`For each crossing: sum of the street + sum of the avenue - the people at the crossing, because they are in both sums.`],solution:`If you add up the street and the avenue for each crossing again, you need rows + columns steps for each one. With 500 × 500 crossings, this is 250 million steps. But there are only 500 street sums and 500 avenue sums. Calculate them once, in a single walk through the grid: each number is added to the sum of its street and to the sum of its avenue. Then each crossing takes O(1): add the two sums, and take the number at the crossing away once, because it is in both sums. The time is O(rows × columns), and the memory is O(rows + columns). Doing repeated work only once is a small idea, but it solves many problems.`,tests:{sig:`int bestCrossing(int[][] people)`,tests:[[[[[1,8,2],[6,0,7],[3,4,1]]],`25`],[[[[5]]],`5`],[[[[0,0,1,0],[0,1,0,0]]],`2`],[[[[3,3],[2,3]]],`9`],[[[[2,1,0],[3,4,1],[0,4,2]]],`13`],[[[[3],[0],[1],[0]]],`4`],[[[[1,3,5],[4,4,6],[0,3,2]]],`21`],[[[[0],[8],[5],[4]]],`17`],[[[[1],[7],[6],[4]]],`18`],[[[[0,2,10,0],[12,4,12,1]]],`39`],[[[[8,4,11],[0,8,14]]],`37`]],seed:1104,speed:`5418394`},answers:{java:`import java.util.*;

class Solution {
    static int bestCrossing(int[][] people) {
        int rows = people.length, cols = people[0].length, best = 0;
        int[] street = new int[rows], avenue = new int[cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                street[r] += people[r][c];
                avenue[c] += people[r][c];
            }
        }
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                best = Math.max(best, street[r] + avenue[c] - people[r][c]);
            }
        }
        return best;
    }
}
`,pseudo:`function bestCrossing(people)
    rows = length(people)
    cols = length(people[0])
    best = 0
    street = new array of rows times 0
    avenue = new array of cols times 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            street[r] = street[r] + people[r][c]
            avenue[c] = avenue[c] + people[r][c]
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            best = max(best, street[r] + avenue[c] - people[r][c])
    return best`,python:`from prelude import *


def best_crossing(people):
    rows = len(people)
    cols = len(people[0])
    best = 0
    street = [0] * rows
    avenue = [0] * cols
    for r in range(rows):
        for c in range(cols):
            street[r] += people[r][c]
            avenue[c] += people[r][c]
    for r in range(rows):
        for c in range(cols):
            best = max(best, street[r] + avenue[c] - people[r][c])
    return best
`,cpp:`int bestCrossing(vector<vector<int>>& people) {
    int rows = (int) people.size(), cols = (int) people[0].size(), best = 0;
    vector<int> street(rows), avenue(cols);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            street[r] += people[r][c];
            avenue[c] += people[r][c];
        }
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            best = max(best, street[r] + avenue[c] - people[r][c]);
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestCrossing(int[][] people) {
        int rows = people.Length, cols = people[0].Length, best = 0;
        int[] street = new int[rows], avenue = new int[cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                street[r] += people[r][c];
                avenue[c] += people[r][c];
            }
        }
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                best = Math.Max(best, street[r] + avenue[c] - people[r][c]);
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int bestCrossing(int** people, int peopleSize, int* peopleColSize) {
    int rows = peopleSize, cols = peopleColSize[0], best = 0;
    int* street = calloc(rows, sizeof(int));
    int* avenue = calloc(cols, sizeof(int));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            street[r] += people[r][c];
            avenue[c] += people[r][c];
        }
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            best = max(best, street[r] + avenue[c] - people[r][c]);
        }
    }
    return best;
}
`}},n2105:{question:"Cards lie on a table. The card i shows the number `front[i]`, and on its other side is the number `back[i]`. You may turn over at most `k` cards, each one at most once.\nAfter that, the **smallest** number that you can see is taken away, and all other numbers are added up. Return the largest possible sum.",limits:`- 2 to 50,000 cards
- 0 <= k <= number of cards
- 0 <= front[i], back[i] <= 10,000`,note:`Turn the second card over. Then you see 4, 9, 7 and 3. Without the 3, the sum is 20. Turning over the first card gives 6 + 7 + 3 = 16.`,hints:[`Without the rule about the smallest number, which cards would you turn over?`,`The k cards with the largest win. Now the rule: you may also imagine that you simply choose one card that is not counted. Why is this the same?`,`The largest sum always leaves out the smallest visible number. So try each card as the one that is left out, and turn over the best k of the others. After sorting, this takes O(1) for each card.`],solution:`The rule about the smallest number sounds difficult, because it depends on what we turn over. But look at it like this: choose any one card that is not counted. The sum is largest if this card shows the smallest number. So "take away the smallest" and "leave out any card, and take the best result" have the same maximum. Now fix the card that is left out. All other cards count with their front, and we turn over the k best wins among them, but only wins above 0. Sort the wins. If the card that is left out is one of the best k, its win falls out, and the next win in the order takes its place. Otherwise, the best k wins stay. So with the sum of all fronts and the sum of the best k wins, each card takes O(1). The time is O(n log n) for the sorting, and the memory is O(n).`,tests:{sig:`int bestSum(int[] front, int[] back, int k)`,tests:[[[[4,1,7,3],[6,9,2,4],1],`20`],[[[5,5],[1,9],0],`5`],[[[3,2],[0,0],0],`3`],[[[1,3,3],[2,2,0],1],`6`],[[[1,4,4,3,1],[2,3,0,0,1],4],`13`],[[[4,2,4,5,1,4],[1,2,0,1,3,1],1],`20`],[[[5,5,3,1,3,1,4,3],[2,4,5,4,3,1,3,1],4],`29`],[[[1,5,4,5,8,3,3,4,8],[2,4,1,8,3,1,7,7,2],4],`50`],[[[6,3,5,0,10,4,0,8,2],[5,3,10,5,10,10,4,4,1],4],`56`],[[[10,5,7,1,9,1,10,8,5],[0,3,9,4,0,1,4,2,7],8],`62`],[[[9,7,11,9,15,15,3,5,2],[4,13,0,7,15,11,4,7,6],9],`85`]],seed:1105,speed:`303386621`},answers:{java:`import java.util.*;

class Solution {
    static int bestSum(int[] front, int[] back, int k) {
        int n = front.length, sum = 0, best = 0;
        int[] wins = new int[n];
        for (int i = 0; i < n; i++) {
            wins[i] = Math.min(0, front[i] - back[i]);
            sum += front[i];
        }
        Arrays.sort(wins);
        for (int i = 0; i < k; i++) sum -= wins[i];
        for (int i = 0; i < n; i++) {
            int win = Math.max(0, back[i] - front[i]);
            int now = sum - front[i];
            if (k > 0 && win >= -wins[k - 1]) {
                now -= win;
                if (k < n) now -= wins[k];
            }
            best = Math.max(best, now);
        }
        return best;
    }
}
`,pseudo:`function bestSum(front, back, k)
    n = length(front)
    sum = 0
    best = 0
    wins = new array of n times 0
    for i from 0 to n - 1
        wins[i] = min(0, front[i] - back[i])
        sum = sum + front[i]
    sort wins
    for i from 0 to k - 1
        sum = sum - wins[i]
    for i from 0 to n - 1
        win = max(0, back[i] - front[i])
        now = sum - front[i]
        if k > 0 and win >= -wins[k - 1]
            now = now - win
            if k < n
                now = now - wins[k]
        best = max(best, now)
    return best`,python:`from prelude import *


def best_sum(front, back, k):
    n = len(front)
    total = 0
    best = 0
    wins = [0] * n
    for i in range(n):
        wins[i] = min(0, front[i] - back[i])
        total += front[i]
    wins.sort()
    for i in range(k):
        total -= wins[i]
    for i in range(n):
        win = max(0, back[i] - front[i])
        now = total - front[i]
        if k > 0 and win >= -wins[k - 1]:
            now -= win
            if k < n:
                now -= wins[k]
        best = max(best, now)
    return best
`,cpp:`int bestSum(vector<int>& front, vector<int>& back, int k) {
    int n = (int) front.size(), sum = 0, best = 0;
    vector<int> wins(n);
    for (int i = 0; i < n; i++) {
        wins[i] = min(0, front[i] - back[i]);
        sum += front[i];
    }
    sort(wins.begin(), wins.end());
    for (int i = 0; i < k; i++) sum -= wins[i];
    for (int i = 0; i < n; i++) {
        int win = max(0, back[i] - front[i]);
        int now = sum - front[i];
        if (k > 0 && win >= -wins[k - 1]) {
            now -= win;
            if (k < n) now -= wins[k];
        }
        best = max(best, now);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestSum(int[] front, int[] back, int k) {
        int n = front.Length, sum = 0, best = 0;
        int[] wins = new int[n];
        for (int i = 0; i < n; i++) {
            wins[i] = Math.Min(0, front[i] - back[i]);
            sum += front[i];
        }
        Array.Sort(wins);
        for (int i = 0; i < k; i++) sum -= wins[i];
        for (int i = 0; i < n; i++) {
            int win = Math.Max(0, back[i] - front[i]);
            int now = sum - front[i];
            if (k > 0 && win >= -wins[k - 1]) {
                now -= win;
                if (k < n) now -= wins[k];
            }
            best = Math.Max(best, now);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int bestSum(int* front, int frontSize, int* back, int backSize, int k) {
    int n = frontSize, sum = 0, best = 0;
    int* wins = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        wins[i] = min(0, front[i] - back[i]);
        sum += front[i];
    }
    qsort(wins, n, sizeof(int), by_value);
    for (int i = 0; i < k; i++) sum -= wins[i];
    for (int i = 0; i < n; i++) {
        int win = max(0, back[i] - front[i]);
        int now = sum - front[i];
        if (k > 0 && win >= -wins[k - 1]) {
            now -= win;
            if (k < n) now -= wins[k];
        }
        best = max(best, now);
    }
    return best;
}
`}},n2106:{question:"A player holds songs in a circle: after the last song comes the first one again. At the start, there is only the song 0, and it is the current song. Each entry of `log` is `[action, x]`:\n- `[1, x]`: put the new song x directly **behind** the current song. The current song stays the same.\n- `[2, k]`: go k songs forward.\n- `[3, k]`: go k songs back.\n- `[4, 0]`: delete the current song. The next song becomes the current one. If there is only one song, nothing happens.\nReturn the numbers of the current song after each entry.",limits:`- 1 to 50,000 entries
- 0 <= k <= 10, and all numbers x are different and between 1 and 50,000`,note:`After two entries, the circle is 0, 8, 5. Then the current song is 8, then 0 and then 5. After deleting the 5, it is 0. After deleting the 0, only the 8 is left, and it can’t be deleted.`,hints:[`With a normal list, inserting in the middle moves many songs. Which structure avoids this?`,`A linked list. To go back and to delete quickly, each song needs two links.`,"All song numbers are different. So two arrays are enough: `next[x]` and `before[x]`."],solution:"Inserting and deleting in the middle of an array moves all songs behind this place. In a linked list, only a few links change. Because we also go back, each song needs a link to the next song and one to the song before. The songs have different numbers, so we don’t need nodes: two arrays `next` and `before` hold the links. In a circle, there is no first and no last song, so there are no special cases. The song 0 begins with links to itself. To insert x behind the current song, connect current → x → old next, in both directions. To delete, connect the song before with the song behind. If the current song is its own next one, it is alone, so do nothing. Moving takes at most 10 steps. So each entry takes O(1), and the whole time is O(n × k) with the largest k. The memory is O(number of songs).",tests:{sig:`int[] currentSongs(int[][] log)`,tests:[[[[[1,5],[1,8],[2,1],[2,2],[3,1],[4,0],[4,0],[4,0]]],`[0,0,8,0,5,0,8,8]`],[[[[4,0]]],`[0]`],[[[[1,1],[1,2],[1,3],[1,4]]],`[0,0,0,0]`],[[[[1,1],[4,0],[1,3],[2,0],[4,0],[1,6]]],`[0,1,1,1,3,3]`],[[[[4,0],[4,0],[4,0],[1,4],[1,5],[1,6],[1,7],[1,8]]],`[0,0,0,0,0,0,0,0]`],[[[[1,1],[1,2],[4,0],[3,4],[3,4],[1,6],[1,7],[1,8],[2,0]]],`[0,0,2,2,2,2,2,2,2]`],[[[[1,1],[1,2],[3,4],[1,4],[1,5],[1,6],[4,0],[1,8],[4,0],[1,10],[1,11]]],`[0,0,1,1,1,1,6,6,8,8,8]`],[[[[3,1],[1,2],[1,3],[1,4],[4,0],[1,6],[3,2],[3,3],[1,9],[1,10],[2,2],[1,12],[4,0]]],`[0,0,0,0,4,4,3,2,2,2,9,9,12]`],[[[[1,1],[2,2],[1,3],[1,4],[1,5],[3,0],[3,3],[1,8],[1,9],[3,0],[2,3],[4,0],[4,0],[2,1],[1,15]]],`[0,0,0,0,0,0,4,4,4,4,3,1,0,5,5]`],[[[[1,1],[2,2],[1,3],[3,4],[3,1],[4,0],[1,7],[1,8],[4,0],[1,10],[3,3],[4,0],[2,3],[2,3],[2,2],[1,16],[1,17]]],`[0,0,0,1,3,1,1,1,8,8,10,7,7,7,8,8,8]`],[[[[1,1],[1,2],[1,3],[1,4],[2,2],[1,6],[1,7],[1,8],[3,3],[1,10],[1,11],[1,12],[3,0],[1,14],[2,3],[2,0],[3,2],[3,4],[2,0]]],`[0,0,0,0,3,3,3,3,1,1,1,1,1,1,11,11,14,7,7]`]],seed:1106,speed:`#287155:45348b3d`},answers:{java:`import java.util.*;

class Solution {
    static int[] currentSongs(int[][] log) {
        int[] next = new int[50001], before = new int[50001], result = new int[log.length];
        int now = 0;
        for (int i = 0; i < log.length; i++) {
            int action = log[i][0], x = log[i][1];
            if (action == 1) {
                int after = next[now];
                next[now] = x;
                before[x] = now;
                next[x] = after;
                before[after] = x;
            } else if (action == 2) {
                for (int s = 0; s < x; s++) now = next[now];
            } else if (action == 3) {
                for (int s = 0; s < x; s++) now = before[now];
            } else if (next[now] != now) {
                int a = before[now], b = next[now];
                next[a] = b;
                before[b] = a;
                now = b;
            }
            result[i] = now;
        }
        return result;
    }
}
`,pseudo:`function currentSongs(log)
    next = new array of 50001 times 0
    before = new array of 50001 times 0
    result = new array of length(log) times 0
    now = 0
    for i from 0 to length(log) - 1
        action = log[i][0]
        x = log[i][1]
        if action == 1
            after = next[now]
            next[now] = x
            before[x] = now
            next[x] = after
            before[after] = x
        else if action == 2
            repeat x times
                now = next[now]
        else if action == 3
            repeat x times
                now = before[now]
        else if next[now] != now
            a = before[now]
            b = next[now]
            next[a] = b
            before[b] = a
            now = b
        result[i] = now
    return result`,python:`from prelude import *


def current_songs(log):
    next_ = [0] * 50001
    before = [0] * 50001
    result = [0] * len(log)
    now = 0
    for i in range(len(log)):
        action = log[i][0]
        x = log[i][1]
        if action == 1:
            after = next_[now]
            next_[now] = x
            before[x] = now
            next_[x] = after
            before[after] = x
        elif action == 2:
            for _ in range(x):
                now = next_[now]
        elif action == 3:
            for _ in range(x):
                now = before[now]
        elif next_[now] != now:
            a = before[now]
            b = next_[now]
            next_[a] = b
            before[b] = a
            now = b
        result[i] = now
    return result
`,cpp:`vector<int> currentSongs(vector<vector<int>>& log) {
    vector<int> next(50001), before(50001), result((int) log.size());
    int now = 0;
    for (int i = 0; i < (int) log.size(); i++) {
        int action = log[i][0], x = log[i][1];
        if (action == 1) {
            int after = next[now];
            next[now] = x;
            before[x] = now;
            next[x] = after;
            before[after] = x;
        } else if (action == 2) {
            for (int s = 0; s < x; s++) now = next[now];
        } else if (action == 3) {
            for (int s = 0; s < x; s++) now = before[now];
        } else if (next[now] != now) {
            int a = before[now], b = next[now];
            next[a] = b;
            before[b] = a;
            now = b;
        }
        result[i] = now;
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] CurrentSongs(int[][] log) {
        int[] next = new int[50001], before = new int[50001], result = new int[log.Length];
        int now = 0;
        for (int i = 0; i < log.Length; i++) {
            int action = log[i][0], x = log[i][1];
            if (action == 1) {
                int after = next[now];
                next[now] = x;
                before[x] = now;
                next[x] = after;
                before[after] = x;
            } else if (action == 2) {
                for (int s = 0; s < x; s++) now = next[now];
            } else if (action == 3) {
                for (int s = 0; s < x; s++) now = before[now];
            } else if (next[now] != now) {
                int a = before[now], b = next[now];
                next[a] = b;
                before[b] = a;
                now = b;
            }
            result[i] = now;
        }
        return result;
    }
}
`,c:`int* currentSongs(int** log, int logSize, int* logColSize, int* returnSize) {
    int* next = calloc(50001, sizeof(int));
    int* before = calloc(50001, sizeof(int));
    int* result = calloc(logSize, sizeof(int));
    int now = 0;
    for (int i = 0; i < logSize; i++) {
        int action = log[i][0], x = log[i][1];
        if (action == 1) {
            int after = next[now];
            next[now] = x;
            before[x] = now;
            next[x] = after;
            before[after] = x;
        } else if (action == 2) {
            for (int s = 0; s < x; s++) now = next[now];
        } else if (action == 3) {
            for (int s = 0; s < x; s++) now = before[now];
        } else if (next[now] != now) {
            int a = before[now], b = next[now];
            next[a] = b;
            before[b] = a;
            now = b;
        }
        result[i] = now;
    }
    *returnSize = logSize;
    return result;
}
`}},n2107:{question:"Socks hang on a long line, and `socks[i]` is the colour of sock i, a number from 0 to 9. You take down some socks that hang next to each other, at least one.\nYou are happy if you can make pairs of the same colour with these socks, and **at most one** sock is left over. Return the number of ways to do this.",limits:`- 1 to 100,000 socks`,note:`Each single sock works, which gives 4 ways. The other ways are 3 3, then 3 1 3 and then 1 3 3.`,hints:[`You don’t need the exact counts of the colours. What is enough?`,`Only if each count is odd or even. For 10 colours, this is a number with 10 bits, and a new sock changes one bit.`,`Take this number at the beginning and at the end of a part. A part is good if the two numbers are the same, or if they differ in exactly one bit.`],solution:`For pairs, only one thing matters: is the count of each colour odd or even? Write this as a number with 10 bits, one for each colour. Go through the line. Each sock changes one bit, and we get a state for each place. If the states at two places are the same, each colour appears an even number of times between them, so nothing is left over. If the states differ in exactly one bit, one colour is odd, and one sock is left over. So for each place, add up how many earlier places had the same state, or a state that differs in one bit. These are 11 lookups. There are only 1,024 states, so a list of counters is enough. Don’t forget the state 0 before the first sock. The time is O(11 × n), which is O(n), and the memory is O(1,024). The answer can be about 5 billion, so it needs 64 bits.`,tests:{sig:`long happyWays(int[] socks)`,tests:[[[[3,1,3,3]],`7`],[[[7,7]],`3`],[[[1,0]],`2`],[[[1,2,2,0]],`7`],[[[1,1,1,2,0,2]],`12`],[[[0,1,0,0,0,1,1]],`21`],[[[1,3,0,1,0,1,0,3,1]],`21`],[[[1,2,1,0,1,1,2,1,0,1,2]],`31`],[[[0,0,1,1,1,0,1,1,2,1,2,0,0]],`57`],[[[3,0,0,1,3,1,1,0,3,0,3,1,3,0,0]],`65`],[[[2,1,2,1,0,0,1,2,0,1,2,0,2,2,0,1,2]],`78`]],seed:1107,speed:`53894441`},answers:{java:`import java.util.*;

class Solution {
    static long happyWays(int[] socks) {
        int[] seen = new int[1024];
        seen[0] = 1;
        int state = 0;
        long ways = 0;
        for (int colour : socks) {
            state = state ^ (1 << colour);
            ways += seen[state];
            for (int b = 0; b < 10; b++) ways += seen[state ^ (1 << b)];
            seen[state]++;
        }
        return ways;
    }
}
`,pseudo:`function happyWays(socks)
    seen = new array of 1024 times 0
    seen[0] = 1
    state = 0
    ways = 0
    for each colour in socks
        state = state XOR 2^colour
        ways = ways + seen[state]
        for b from 0 to 9
            ways = ways + seen[state XOR 2^b]
        seen[state] = seen[state] + 1
    return ways`,python:`from prelude import *


def happy_ways(socks):
    seen = [0] * 1024
    seen[0] = 1
    state = 0
    ways = 0
    for colour in socks:
        state = state ^ 2**colour
        ways += seen[state]
        for b in range(10):
            ways += seen[state ^ 2**b]
        seen[state] += 1
    return ways
`,cpp:`long long happyWays(vector<int>& socks) {
    vector<int> seen(1024);
    seen[0] = 1;
    int state = 0;
    long long ways = 0;
    for (int colour : socks) {
        state = state ^ (1 << colour);
        ways += seen[state];
        for (int b = 0; b < 10; b++) ways += seen[state ^ (1 << b)];
        seen[state]++;
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long HappyWays(int[] socks) {
        int[] seen = new int[1024];
        seen[0] = 1;
        int state = 0;
        long ways = 0;
        foreach (int colour in socks) {
            state = state ^ (1 << colour);
            ways += seen[state];
            for (int b = 0; b < 10; b++) ways += seen[state ^ (1 << b)];
            seen[state]++;
        }
        return ways;
    }
}
`,c:`long long happyWays(int* socks, int socksSize) {
    int* seen = calloc(1024, sizeof(int));
    seen[0] = 1;
    int state = 0;
    long long ways = 0;
    for (int i = 0; i < socksSize; i++) {
        int colour = socks[i];
        state = state ^ (1 << colour);
        ways += seen[state];
        for (int b = 0; b < 10; b++) ways += seen[state ^ (1 << b)];
        seen[state]++;
    }
    return ways;
}
`}},n2108:{question:"A small hospital has one doctor. The patient i comes at the minute `patients[i][0]` with the urgency `patients[i][1]`, where a larger number is more urgent. The list is sorted by the time when they come, and all times are different.\nEach treatment takes `t` minutes. When the doctor is free, the most urgent patient who is there goes in. If two are equally urgent, the one who came first goes in. If nobody is there, the doctor waits for the next patient. Return how many minutes each patient waits before the treatment, in the order of the list.",limits:`- 1 to 50,000 patients
- 0 <= time <= 1,000,000,000 and 1 <= urgency, t <= 1,000`,note:`The first patient goes in at 0. At the minute 10, the third one is next, then the fourth one at 20, and the second one at 30. The last patient comes when the doctor is free.`,hints:[`At which moments does something important happen?`,`When the doctor is free. Then all patients who came until now are waiting. Who is next?`,`Keep the waiting patients in a heap. If the heap is empty, jump to the time of the next patient.`],solution:"Follow the doctor and not the clock. The variable `now` is the time when the doctor is free. First, let all patients come in whose time is at most `now`, and put them into a heap. If nobody is there, jump to the time of the next patient. This jump is important, because the times can be up to a billion, and going minute by minute would take too long. Then take the most urgent patient from the heap. The waiting time is `now` minus the time of coming. After that, `now` grows by t. The order in the heap is: larger urgency first, and then smaller number in the list. We pack both into one number: (1,000 - urgency) × n + number. Each patient enters and leaves the heap once, so the time is O(n log n), and the memory is O(n).",tests:{sig:`int[] waiting(int[][] patients, int t)`,tests:[[[[[0,2],[1,3],[2,9],[4,9],[50,1]],10],`[0,29,8,16,0]`],[[[[7,1]],3],`[0]`],[[[[3,4]],1],`[0]`],[[[[3,4],[9,2],[12,2]],1],`[0,0,0]`],[[[[1,4],[8,2],[14,2],[15,3],[19,3]],5],`[0,0,0,4,5]`],[[[[0,3],[9,3],[15,3],[16,1],[19,4],[24,2]],3],`[0,0,0,2,2,0]`],[[[[2,2],[6,4],[15,4],[18,3],[20,1],[22,3],[29,2],[31,3]],6],`[0,2,0,3,25,5,10,2]`],[[[[1,3],[7,1],[9,3],[10,2],[16,1],[17,3],[19,1],[28,3],[29,1],[30,4]],3],`[0,0,1,3,0,2,3,0,5,1]`],[[[[0,1],[1,2],[2,1],[6,1],[9,3],[22,2],[29,2],[33,4],[40,4],[41,1],[42,2],[44,3]],4],`[0,3,6,10,3,0,0,0,0,11,6,0]`],[[[[0,4],[10,1],[19,1],[21,3],[23,1],[27,2],[28,2],[29,3],[32,1],[40,3],[44,1],[45,4],[50,2],[52,2]],4],`[0,0,0,2,16,0,7,2,27,3,19,2,1,3]`],[[[[0,3],[7,1],[14,4],[16,4],[17,4],[19,2],[27,3],[29,2],[33,4],[35,4],[36,3],[38,3],[52,4],[58,2],[60,2],[61,3]],3],`[0,0,0,1,3,4,0,1,0,1,3,4,0,0,4,0]`]],seed:1108,speed:`#181876:9fe6949f`},answers:{java:`import java.util.*;

class Solution {
    static int[] waiting(int[][] patients, int t) {
        int n = patients.length, next = 0, now = 0;
        int[] wait = new int[n];
        PriorityQueue<Long> room = new PriorityQueue<>();
        for (int done = 0; done < n; done++) {
            if (room.isEmpty()) now = Math.max(now, patients[next][0]);
            while (next < n && patients[next][0] <= now) {
                room.offer((long) (1000 - patients[next][1]) * n + next);
                next++;
            }
            long top = room.poll();
            int who = (int) (top % n);
            wait[who] = now - patients[who][0];
            now += t;
        }
        return wait;
    }
}
`,pseudo:`function waiting(patients, t)
    n = length(patients)
    next = 0
    now = 0
    wait = new array of n times 0
    room = new min-heap
    repeat n times
        if room is empty
            now = max(now, patients[next][0])
        while next < n and patients[next][0] <= now
            room.add((1000 - patients[next][1]) * n + next)
            next = next + 1
        top = room.pop()
        who = top % n
        wait[who] = now - patients[who][0]
        now = now + t
    return wait`,python:`from prelude import *


def waiting(patients, t):
    n = len(patients)
    next_ = 0
    now = 0
    wait = [0] * n
    room = []
    for _ in range(n):
        if not room:
            now = max(now, patients[next_][0])
        while next_ < n and patients[next_][0] <= now:
            heappush(room, (1000 - patients[next_][1]) * n + next_)
            next_ += 1
        top = heappop(room)
        who = top % n
        wait[who] = now - patients[who][0]
        now += t
    return wait
`,cpp:`vector<int> waiting(vector<vector<int>>& patients, int t) {
    int n = (int) patients.size(), next = 0, now = 0;
    vector<int> wait(n);
    priority_queue<long long, vector<long long>, greater<long long>> room;
    for (int done = 0; done < n; done++) {
        if (room.empty()) now = max(now, patients[next][0]);
        while (next < n && patients[next][0] <= now) {
            room.push((long long) (1000 - patients[next][1]) * n + next);
            next++;
        }
        long long top = room.top();
        room.pop();
        int who = (int) (top % n);
        wait[who] = now - patients[who][0];
        now += t;
    }
    return wait;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Waiting(int[][] patients, int t) {
        int n = patients.Length, next = 0, now = 0;
        int[] wait = new int[n];
        Heap room = new Heap();
        for (int done = 0; done < n; done++) {
            if (room.Count == 0) now = Math.Max(now, patients[next][0]);
            while (next < n && patients[next][0] <= now) {
                room.Add((long) (1000 - patients[next][1]) * n + next);
                next++;
            }
            long top = room.Pop()[0];
            int who = (int) (top % n);
            wait[who] = now - patients[who][0];
            now += t;
        }
        return wait;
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

int* waiting(int** patients, int patientsSize, int* patientsColSize, int t, int* returnSize) {
    int n = patientsSize, next = 0, now = 0;
    int* wait = calloc(n, sizeof(int));
    Heap room = {0};
    for (int done = 0; done < n; done++) {
        if (room.size == 0) now = max(now, patients[next][0]);
        while (next < n && patients[next][0] <= now) {
            heap_add(&room, (long long) (1000 - patients[next][1]) * n + next, 0, 0);
            next++;
        }
        long long top = heap_pop(&room).key;
        int who = (int) (top % n);
        wait[who] = now - patients[who][0];
        now += t;
    }
    *returnSize = n;
    return wait;
}
`}},n2109:JSON.parse('{"question":"A house is built in `n` tasks. The task i takes `days[i]` days. The rule `[a, b]` in `rules` means that the task a must be finished before the task b can begin. Tasks that don’t wait for each other can be done at the same time. The rules contain no circle.\\nA friend offers to help with exactly one task, which then takes only half of the time, rounded up. Return the smallest number of days until everything is finished.","limits":"- 1 to 500 tasks, 0 to 2,000 rules\\n- 1 <= days[i] <= 1,000","note":"Without help, the longest chain is 4 + 7 + 6 = 17. If the friend helps with the task 1, both chains have 14 and 13 days. If the friend helps with the task 3, it is 4 + 7 + 3 = 14 too.","hints":["Without the friend, how do you find the number of days?","It is the longest chain. Go through the tasks in an order in which each task comes after the tasks it waits for. Then: end = largest end of these tasks + own days.","With at most 500 tasks, you can simply try each task for the friend. The order stays the same, so calculate it only once."],"solution":"First without the friend. A task can begin when all tasks before it are finished. So its end is the largest end of these tasks plus its own days, and the answer is the largest end of all. To calculate this, we need an order in which each task comes after the tasks it waits for. We get it with a queue: begin with the tasks that wait for nothing, and take the others when their last rule is fulfilled. Now the friend. It is tempting to help with the longest task, or with the longest task of the longest chain. Both can be wrong, because after the help, another chain can be the longest one. But n is only 500. So try each task: halve its days, calculate all ends again, and keep the smallest result. The order doesn’t depend on the days, so we calculate it once. One calculation takes O(n + m) for m rules, and we do it n times. So the time is O(n × (n + m)), which is about 1.25 million steps. The memory is O(n + m).","tests":{"sig":"int daysWithHelp(int[] days, int[][] rules)","tests":[[[[4,7,3,6],[[0,1],[0,2],[1,3],[2,3]]],"14"],[[[5,9],[]],"5"],[[[2,3,3,6],[[0,3],[0,3],[1,0],[1,0],[0,3]]],"8"],[[[2,4,1,6,7,5],[[5,4],[2,0]]],"9"],[[[3,11,10,11],[[0,3],[2,1],[3,1]]],"20"],[[[5,6,6],[[0,2],[1,2],[0,2],[1,2],[0,1],[0,1]]],"14"],[[[8,5,9,6,1],[[3,4],[3,0]]],"10"],[[[11,6,2,1,6],[[3,4],[2,3],[3,4],[2,4],[2,3]]],"9"],[[[10,8,9],[[0,1],[2,1],[0,2],[0,2],[0,1],[2,1]]],"22"],[[[12],[]],"6"],[[[1,9,12,7,8,5],[[0,4],[4,2],[3,5],[1,3],[2,5],[3,2],[3,4],[3,4],[1,3]]],"35"]],"seed":1109,"speed":"53203"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int daysWithHelp(int[] days, int[][] rules) {\\n        int n = days.length, m = rules.length;\\n        int[] first = new int[n], other = new int[m], missing = new int[n], order = new int[n];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < m; e++) {\\n            other[e] = first[rules[e][0]];\\n            first[rules[e][0]] = e;\\n            missing[rules[e][1]]++;\\n        }\\n        int tail = 0;\\n        for (int i = 0; i < n; i++) {\\n            if (missing[i] == 0) {\\n                order[tail] = i;\\n                tail++;\\n            }\\n        }\\n        int head = 0;\\n        while (head < tail) {\\n            int task = order[head];\\n            head++;\\n            for (int e = first[task]; e >= 0; e = other[e]) {\\n                int to = rules[e][1];\\n                missing[to]--;\\n                if (missing[to] == 0) {\\n                    order[tail] = to;\\n                    tail++;\\n                }\\n            }\\n        }\\n        int best = Integer.MAX_VALUE;\\n        for (int help = 0; help < n; help++) {\\n            int[] start = new int[n];\\n            int end = 0;\\n            for (int task : order) {\\n                int ready = start[task] + days[task];\\n                if (task == help) ready = start[task] + (days[task] + 1) / 2;\\n                end = Math.max(end, ready);\\n                for (int e = first[task]; e >= 0; e = other[e]) {\\n                    int to = rules[e][1];\\n                    start[to] = Math.max(start[to], ready);\\n                }\\n            }\\n            best = Math.min(best, end);\\n        }\\n        return best;\\n    }\\n}\\n","pseudo":"function daysWithHelp(days, rules)\\n    n = length(days)\\n    m = length(rules)\\n    first = new array of n times 0\\n    other = new array of m times 0\\n    missing = new array of n times 0\\n    order = new array of n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n    for e from 0 to m - 1\\n        other[e] = first[rules[e][0]]\\n        first[rules[e][0]] = e\\n        missing[rules[e][1]] = missing[rules[e][1]] + 1\\n    tail = 0\\n    for i from 0 to n - 1\\n        if missing[i] == 0\\n            order[tail] = i\\n            tail = tail + 1\\n    head = 0\\n    while head < tail\\n        task = order[head]\\n        head = head + 1\\n        e = first[task]\\n        while e >= 0\\n            to = rules[e][1]\\n            missing[to] = missing[to] - 1\\n            if missing[to] == 0\\n                order[tail] = to\\n                tail = tail + 1\\n            e = other[e]\\n    best = infinity\\n    for help from 0 to n - 1\\n        start = new array of n times 0\\n        end = 0\\n        for each task in order\\n            ready = start[task] + days[task]\\n            if task == help\\n                ready = start[task] + floor((days[task] + 1) / 2)\\n            end = max(end, ready)\\n            e = first[task]\\n            while e >= 0\\n                to = rules[e][1]\\n                start[to] = max(start[to], ready)\\n                e = other[e]\\n        best = min(best, end)\\n    return best","python":"from prelude import *\\n\\n\\ndef days_with_help(days, rules):\\n    n = len(days)\\n    m = len(rules)\\n    first = [0] * n\\n    other = [0] * m\\n    missing = [0] * n\\n    order = [0] * n\\n    for i in range(n):\\n        first[i] = -1\\n    for e in range(m):\\n        other[e] = first[rules[e][0]]\\n        first[rules[e][0]] = e\\n        missing[rules[e][1]] += 1\\n    tail = 0\\n    for i in range(n):\\n        if missing[i] == 0:\\n            order[tail] = i\\n            tail += 1\\n    head = 0\\n    while head < tail:\\n        task = order[head]\\n        head += 1\\n        e = first[task]\\n        while e >= 0:\\n            to = rules[e][1]\\n            missing[to] -= 1\\n            if missing[to] == 0:\\n                order[tail] = to\\n                tail += 1\\n            e = other[e]\\n    best = float(\\"inf\\")\\n    for help in range(n):\\n        start = [0] * n\\n        end = 0\\n        for task in order:\\n            ready = start[task] + days[task]\\n            if task == help:\\n                ready = start[task] + ((days[task] + 1) // 2)\\n            end = max(end, ready)\\n            e = first[task]\\n            while e >= 0:\\n                to = rules[e][1]\\n                start[to] = max(start[to], ready)\\n                e = other[e]\\n        best = min(best, end)\\n    return best\\n","cpp":"int daysWithHelp(vector<int>& days, vector<vector<int>>& rules) {\\n    int n = (int) days.size(), m = (int) rules.size();\\n    vector<int> first(n), other(m), missing(n), order(n);\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < m; e++) {\\n        other[e] = first[rules[e][0]];\\n        first[rules[e][0]] = e;\\n        missing[rules[e][1]]++;\\n    }\\n    int tail = 0;\\n    for (int i = 0; i < n; i++) {\\n        if (missing[i] == 0) {\\n            order[tail] = i;\\n            tail++;\\n        }\\n    }\\n    int head = 0;\\n    while (head < tail) {\\n        int task = order[head];\\n        head++;\\n        for (int e = first[task]; e >= 0; e = other[e]) {\\n            int to = rules[e][1];\\n            missing[to]--;\\n            if (missing[to] == 0) {\\n                order[tail] = to;\\n                tail++;\\n            }\\n        }\\n    }\\n    int best = INT_MAX;\\n    for (int help = 0; help < n; help++) {\\n        vector<int> start(n);\\n        int end = 0;\\n        for (int task : order) {\\n            int ready = start[task] + days[task];\\n            if (task == help) ready = start[task] + (days[task] + 1) / 2;\\n            end = max(end, ready);\\n            for (int e = first[task]; e >= 0; e = other[e]) {\\n                int to = rules[e][1];\\n                start[to] = max(start[to], ready);\\n            }\\n        }\\n        best = min(best, end);\\n    }\\n    return best;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int DaysWithHelp(int[] days, int[][] rules) {\\n        int n = days.Length, m = rules.Length;\\n        int[] first = new int[n], other = new int[m], missing = new int[n], order = new int[n];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < m; e++) {\\n            other[e] = first[rules[e][0]];\\n            first[rules[e][0]] = e;\\n            missing[rules[e][1]]++;\\n        }\\n        int tail = 0;\\n        for (int i = 0; i < n; i++) {\\n            if (missing[i] == 0) {\\n                order[tail] = i;\\n                tail++;\\n            }\\n        }\\n        int head = 0;\\n        while (head < tail) {\\n            int task = order[head];\\n            head++;\\n            for (int e = first[task]; e >= 0; e = other[e]) {\\n                int to = rules[e][1];\\n                missing[to]--;\\n                if (missing[to] == 0) {\\n                    order[tail] = to;\\n                    tail++;\\n                }\\n            }\\n        }\\n        int best = int.MaxValue;\\n        for (int help = 0; help < n; help++) {\\n            int[] start = new int[n];\\n            int end = 0;\\n            foreach (int task in order) {\\n                int ready = start[task] + days[task];\\n                if (task == help) ready = start[task] + (days[task] + 1) / 2;\\n                end = Math.Max(end, ready);\\n                for (int e = first[task]; e >= 0; e = other[e]) {\\n                    int to = rules[e][1];\\n                    start[to] = Math.Max(start[to], ready);\\n                }\\n            }\\n            best = Math.Min(best, end);\\n        }\\n        return best;\\n    }\\n}\\n","c":"static long long max(long long a, long long b) { return a > b ? a : b; }\\n\\nstatic long long min(long long a, long long b) { return a < b ? a : b; }\\n\\nint daysWithHelp(int* days, int daysSize, int** rules, int rulesSize, int* rulesColSize) {\\n    int n = daysSize, m = rulesSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(m, sizeof(int));\\n    int* missing = calloc(n, sizeof(int));\\n    int* order = calloc(n, sizeof(int));\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < m; e++) {\\n        other[e] = first[rules[e][0]];\\n        first[rules[e][0]] = e;\\n        missing[rules[e][1]]++;\\n    }\\n    int tail = 0;\\n    for (int i = 0; i < n; i++) {\\n        if (missing[i] == 0) {\\n            order[tail] = i;\\n            tail++;\\n        }\\n    }\\n    int head = 0;\\n    while (head < tail) {\\n        int task = order[head];\\n        head++;\\n        for (int e = first[task]; e >= 0; e = other[e]) {\\n            int to = rules[e][1];\\n            missing[to]--;\\n            if (missing[to] == 0) {\\n                order[tail] = to;\\n                tail++;\\n            }\\n        }\\n    }\\n    int best = INT_MAX;\\n    for (int help = 0; help < n; help++) {\\n        int* start = calloc(n, sizeof(int));\\n        int end = 0;\\n        for (int j = 0; j < n; j++) {\\n            int task = order[j];\\n            int ready = start[task] + days[task];\\n            if (task == help) ready = start[task] + (days[task] + 1) / 2;\\n            end = max(end, ready);\\n            for (int e = first[task]; e >= 0; e = other[e]) {\\n                int to = rules[e][1];\\n                start[to] = max(start[to], ready);\\n            }\\n        }\\n        best = min(best, end);\\n    }\\n    return best;\\n}\\n"}}'),n2110:{question:"You throw a die with the numbers 1 to 6 exactly `n` times, and you write down the results in order. The magic die never shows the same number two times directly one after the other.\nReturn how many different lists of results have the sum `sum`, modulo 1,000,000,007.",limits:`- 1 <= n <= 300
- 1 <= sum <= 1,800`,note:`Only 1 3 1 and 2 1 2 work. The lists 1 1 3, 3 1 1, 2 2 1 and 1 2 2 have the right sum, but a number repeats.`,hints:[`Build the list throw by throw. What must you know about the throws so far?`,`The number of throws, the sum, and the last number. So count the lists for each combination of these.`,`ways[s][d] = all lists with the sum s - d whose last number is not d. Keep for each sum the total over all six numbers. Then this is one subtraction.`],solution:"If we build the list throw by throw, the next throw depends only on the sum so far and on the last number. So let ways[s][d] be the number of lists with the current number of throws, the sum s and the last number d. For one throw more: the list before had the sum s - d, and its last number was not d. So take all lists with the sum s - d, and take away those that end with d. If we keep the total for each sum, this is a single subtraction, and we don’t have to add up five numbers each time. After a subtraction with modulo, the result can be negative, so add the modulo once. We need only the values of the throw before, so two tables are enough. There are n throws, up to `sum` sums and 6 numbers. So the time is O(6 × n × sum), which is about 3 million steps, and the memory is O(6 × sum).",tests:{sig:`int magicLists(int n, int sum)`,tests:[[[3,5],`2`],[[2,12],`0`],[[3,7],`9`],[[2,4],`2`],[[1,5],`1`],[[2,6],`4`],[[4,14],`102`],[[2,10],`2`],[[4,16],`82`],[[4,11],`60`],[[3,6],`7`]],seed:1110,speed:`115918072`},answers:{java:`import java.util.*;

class Solution {
    static int magicLists(int n, int sum) {
        int mod = 1000000007;
        int[][] ways = new int[sum + 1][7];
        int[] total = new int[sum + 1];
        total[0] = 1;
        for (int i = 0; i < n; i++) {
            int[][] nextWays = new int[sum + 1][7];
            int[] nextTotal = new int[sum + 1];
            for (int s = 1; s <= sum; s++) {
                for (int d = 1; d <= 6 && d <= s; d++) {
                    int w = (total[s - d] - ways[s - d][d] + mod) % mod;
                    nextWays[s][d] = w;
                    nextTotal[s] = (nextTotal[s] + w) % mod;
                }
            }
            ways = nextWays;
            total = nextTotal;
        }
        return total[sum];
    }
}
`,pseudo:`function magicLists(n, sum)
    mod = 1000000007
    ways = new table of sum + 1 by 7, all 0
    total = new array of sum + 1 times 0
    total[0] = 1
    repeat n times
        nextWays = new table of sum + 1 by 7, all 0
        nextTotal = new array of sum + 1 times 0
        for s from 1 to sum
            for d from 1 to 6
                if d > s
                    break
                w = (total[s - d] - ways[s - d][d] + mod) % mod
                nextWays[s][d] = w
                nextTotal[s] = (nextTotal[s] + w) % mod
        ways = nextWays
        total = nextTotal
    return total[sum]`,python:`from prelude import *


def magic_lists(n, sum_):
    mod = 1000000007
    ways = [[0] * 7 for _ in range(sum_ + 1)]
    total = [0] * (sum_ + 1)
    total[0] = 1
    for _ in range(n):
        next_ways = [[0] * 7 for _ in range(sum_ + 1)]
        next_total = [0] * (sum_ + 1)
        for s in range(1, sum_ + 1):
            for d in range(1, 7):
                if d > s:
                    break
                w = (total[s - d] - ways[s - d][d] + mod) % mod
                next_ways[s][d] = w
                next_total[s] = (next_total[s] + w) % mod
        ways = next_ways
        total = next_total
    return total[sum_]
`,cpp:`int magicLists(int n, int sum) {
    int mod = 1000000007;
    vector<vector<int>> ways(sum + 1, vector<int>(7));
    vector<int> total(sum + 1);
    total[0] = 1;
    for (int i = 0; i < n; i++) {
        vector<vector<int>> nextWays(sum + 1, vector<int>(7));
        vector<int> nextTotal(sum + 1);
        for (int s = 1; s <= sum; s++) {
            for (int d = 1; d <= 6 && d <= s; d++) {
                int w = (total[s - d] - ways[s - d][d] + mod) % mod;
                nextWays[s][d] = w;
                nextTotal[s] = (nextTotal[s] + w) % mod;
            }
        }
        ways = nextWays;
        total = nextTotal;
    }
    return total[sum];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MagicLists(int n, int sum) {
        int mod = 1000000007;
        int[][] ways = Enumerable.Range(0, sum + 1).Select(_ => new int[7]).ToArray();
        int[] total = new int[sum + 1];
        total[0] = 1;
        for (int i = 0; i < n; i++) {
            int[][] nextWays = Enumerable.Range(0, sum + 1).Select(_ => new int[7]).ToArray();
            int[] nextTotal = new int[sum + 1];
            for (int s = 1; s <= sum; s++) {
                for (int d = 1; d <= 6 && d <= s; d++) {
                    int w = (total[s - d] - ways[s - d][d] + mod) % mod;
                    nextWays[s][d] = w;
                    nextTotal[s] = (nextTotal[s] + w) % mod;
                }
            }
            ways = nextWays;
            total = nextTotal;
        }
        return total[sum];
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int magicLists(int n, int sum) {
    int mod = 1000000007;
    int** ways = grid_int(sum + 1, 7);
    int* total = calloc(sum + 1, sizeof(int));
    total[0] = 1;
    for (int i = 0; i < n; i++) {
        int** nextWays = grid_int(sum + 1, 7);
        int* nextTotal = calloc(sum + 1, sizeof(int));
        for (int s = 1; s <= sum; s++) {
            for (int d = 1; d <= 6 && d <= s; d++) {
                int w = (total[s - d] - ways[s - d][d] + mod) % mod;
                nextWays[s][d] = w;
                nextTotal[s] = (nextTotal[s] + w) % mod;
            }
        }
        ways = nextWays;
        total = nextTotal;
    }
    return total[sum];
}
`}}};export{e as default};