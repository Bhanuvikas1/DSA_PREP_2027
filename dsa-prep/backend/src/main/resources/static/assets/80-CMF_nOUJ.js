var e={n1801:{question:`A list has only numbers from 1 to 9. A part of it, without gaps, is called "round" if its first and its last number add up to 10, and its second and its second last number too, and so on until the middle. So a round part always has an even length.
Return the length of the longest round part, or 0 if there is none.`,limits:`- 1 to 2,000 numbers, 1 <= list[i] <= 9`,note:`In 6, 3, 7, 4 we have 6 + 4 = 10 and 3 + 7 = 10. The next pair outside is 2 + 5 = 7, and that doesn’t work.`,hints:[`How do you find the longest text that reads the same from both sides? This is very similar.`,`Look at each gap between two numbers as the middle.`,`From the middle, go outwards in both directions, as long as the two numbers add up to 10.`],solution:`Each round part has a middle between two numbers. There are only n - 1 such places. For each one, start with the two numbers beside it. As long as both exist and add up to 10, go one step outwards on both sides. The number of steps times 2 is the length. Remember the longest one. From one middle, you go at most n / 2 steps, so the time is O(n²). The memory is O(1).`,tests:{sig:`int longestRound(int[] list)`,tests:[[[[2,6,3,7,4,5]],`4`],[[[1,2,3]],`0`],[[[7,7,4,5,4,3,5,3,3,6]],`0`],[[[3,6,4,5,3,4]],`2`],[[[5]],`0`],[[[6,7,3]],`2`],[[[5,7,7,5,5,6,3]],`2`],[[[5,3,7,5,6,6,3,7,5]],`4`],[[[4,6,4,6,7,3,6]],`4`],[[[5,5,3,3,4,3,5,7,4,5]],`2`],[[[7,7]],`0`]],seed:801,speed:`1800`},answers:{java:`import java.util.*;

class Solution {
    static int longestRound(int[] list) {
        int longest = 0;
        for (int middle = 1; middle < list.length; middle++) {
            int left = middle - 1, right = middle;
            while (left >= 0 && right < list.length && list[left] + list[right] == 10) {
                left--;
                right++;
            }
            longest = Math.max(longest, right - left - 1);
        }
        return longest;
    }
}
`,pseudo:`function longestRound(list)
    longest = 0
    for middle from 1 to length(list) - 1
        left = middle - 1
        right = middle
        while left >= 0 and right < length(list) and list[left] + list[right] == 10
            left = left - 1
            right = right + 1
        longest = max(longest, right - left - 1)
    return longest`,python:`from prelude import *


def longest_round(list_):
    longest = 0
    for middle in range(1, len(list_)):
        left = middle - 1
        right = middle
        while left >= 0 and right < len(list_) and list_[left] + list_[right] == 10:
            left -= 1
            right += 1
        longest = max(longest, right - left - 1)
    return longest
`,cpp:`int longestRound(vector<int>& list) {
    int longest = 0;
    for (int middle = 1; middle < (int) list.size(); middle++) {
        int left = middle - 1, right = middle;
        while (left >= 0 && right < (int) list.size() && list[left] + list[right] == 10) {
            left--;
            right++;
        }
        longest = max(longest, right - left - 1);
    }
    return longest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestRound(int[] list) {
        int longest = 0;
        for (int middle = 1; middle < list.Length; middle++) {
            int left = middle - 1, right = middle;
            while (left >= 0 && right < list.Length && list[left] + list[right] == 10) {
                left--;
                right++;
            }
            longest = Math.Max(longest, right - left - 1);
        }
        return longest;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestRound(int* list, int listSize) {
    int longest = 0;
    for (int middle = 1; middle < listSize; middle++) {
        int left = middle - 1, right = middle;
        while (left >= 0 && right < listSize && list[left] + list[right] == 10) {
            left--;
            right++;
        }
        longest = max(longest, right - left - 1);
    }
    return longest;
}
`}},n1802:{question:'A piece of a text (without gaps) is a mirror if it reads the same from both sides, such as "level" or "aa". A piece is "nearly a mirror" if you can turn it into a mirror by changing at most one letter. So each mirror is also nearly a mirror.\nReturn how many pieces of `text` are nearly a mirror. Pieces at different places count one by one, even if they look the same.',limits:`- text has 1 to 2,000 small letters`,note:`All four single letters, the three pairs ab, bc and ca, the two pieces abc and bca, and the whole text: change the c into a b. That makes 10.`,hints:[`How many pieces are there? About 2 million. Checking each one letter by letter is too slow.`,`Start in the middle of a piece and go outwards. When does a piece with this middle stop being good?`,`Count the pairs that don’t match. As soon as there are two of them, all longer pieces with this middle are wrong too.`],solution:`Each piece has a middle: a letter, or the gap between two letters. That makes 2n - 1 middles. From each middle, go outwards pair by pair. If the two letters are different, count one mistake. One changed letter can repair one pair. So as long as there is at most one mistake, count this piece. With the second mistake, stop, because all longer pieces with this middle have both mistakes too. A single letter in the middle has no partner, so it is always fine. Time O(n²), memory O(1).`,tests:{sig:`int nearlyMirrors(String text)`,tests:[[[`abca`],`10`],[[`ab`],`3`],[[`accbcc`],`19`],[[`bc`],`3`],[[`cba`],`6`],[[`cabbbbcac`],`33`],[[`ababaab`],`23`],[[`cabaa`],`14`],[[`baabaa`],`19`],[[`ac`],`3`],[[`cccbccab`],`30`]],seed:802,speed:`255108`},answers:{java:`import java.util.*;

class Solution {
    static int nearlyMirrors(String text) {
        int count = 0, n = text.length();
        for (int middle = 0; middle < 2 * n - 1; middle++) {
            int left = middle / 2, right = (middle + 1) / 2, wrong = 0;
            while (left >= 0 && right < n) {
                if (text.charAt(left) != text.charAt(right)) wrong++;
                if (wrong > 1) break;
                count++;
                left--;
                right++;
            }
        }
        return count;
    }
}
`,pseudo:`function nearlyMirrors(text)
    count = 0
    n = length(text)
    for middle from 0 to 2 * n - 2
        left = floor(middle / 2)
        right = floor((middle + 1) / 2)
        wrong = 0
        while left >= 0 and right < n
            if text[left] != text[right]
                wrong = wrong + 1
            if wrong > 1
                break
            count = count + 1
            left = left - 1
            right = right + 1
    return count`,python:`from prelude import *


def nearly_mirrors(text):
    count = 0
    n = len(text)
    for middle in range(2 * n - 1):
        left = middle // 2
        right = (middle + 1) // 2
        wrong = 0
        while left >= 0 and right < n:
            if text[left] != text[right]:
                wrong += 1
            if wrong > 1:
                break
            count += 1
            left -= 1
            right += 1
    return count
`,cpp:`int nearlyMirrors(string text) {
    int count = 0, n = (int) text.size();
    for (int middle = 0; middle < 2 * n - 1; middle++) {
        int left = middle / 2, right = (middle + 1) / 2, wrong = 0;
        while (left >= 0 && right < n) {
            if (text[left] != text[right]) wrong++;
            if (wrong > 1) break;
            count++;
            left--;
            right++;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int NearlyMirrors(string text) {
        int count = 0, n = text.Length;
        for (int middle = 0; middle < 2 * n - 1; middle++) {
            int left = middle / 2, right = (middle + 1) / 2, wrong = 0;
            while (left >= 0 && right < n) {
                if (text[left] != text[right]) wrong++;
                if (wrong > 1) break;
                count++;
                left--;
                right++;
            }
        }
        return count;
    }
}
`,c:`int nearlyMirrors(char* text) {
    int count = 0, n = (int) strlen(text);
    for (int middle = 0; middle < 2 * n - 1; middle++) {
        int left = middle / 2, right = (middle + 1) / 2, wrong = 0;
        while (left >= 0 && right < n) {
            if (text[left] != text[right]) wrong++;
            if (wrong > 1) break;
            count++;
            left--;
            right++;
        }
    }
    return count;
}
`}},n1803:{question:`A carpenter has wooden planks in a row and wants to glue them together to one long plank. In each step, two planks that lie side by side become one. This takes as many minutes as the longer one of the two planks is long. The new plank is as long as both together. The order of the planks must stay the same.
Return the smallest number of minutes until there is only one plank.`,limits:`- 1 to 120 planks, 1 <= plank[i] <= 1,000`,note:`Glue 1 and 4 in 4 minutes: 2, 3, 5. Glue 2 and 3 in 3 minutes: 5, 5. Glue both in 5 minutes. That makes 12.`,hints:[`It is hard to think about the first step. Think about the last one.`,`In the last step, a left part and a right part come together. Each one was made from planks side by side.`,`Let best(l, r) be the fewest minutes for the planks l to r. Try each place for the last cut. Solve short parts first.`],solution:`Look at the last step. A left plank and a right plank become one, and the place between them is somewhere in the row. The left one was glued from the planks l to m, and the right one from m + 1 to r. So best(l, r) is the smallest value of best(l, m) + best(m + 1, r) + the longer one of both parts, over all m. A single plank needs 0 minutes. Fill the table from short parts to long ones. With prefix sums, you know the length of each part at once. There are n² parts with up to n places each, so the time is O(n³), and the memory is O(n²).`,tests:{sig:`int fewestMinutes(int[] plank)`,tests:[[[[2,3,1,4]],`12`],[[[7]],`0`],[[[1,2,6,6,7]],`28`],[[[7,3,1,6]],`19`],[[[5,8,9]],`21`],[[[2,2,4,3,7,4]],`31`],[[[8,1]],`8`],[[[9,7,8,7]],`33`],[[[8,6,7,1,7,2,2]],`54`],[[[1,2,3,9,6,2,4]],`39`],[[[2,4,2,5,5]],`25`]],seed:803,speed:`234466`},answers:{java:`import java.util.*;

class Solution {
    static int fewestMinutes(int[] plank) {
        int n = plank.length;
        int[] sum = new int[n + 1];
        for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + plank[i];
        int[][] best = new int[n][n];
        for (int size = 2; size <= n; size++) {
            for (int l = 0; l + size <= n; l++) {
                int r = l + size - 1;
                best[l][r] = 1000000000;
                for (int m = l; m < r; m++) {
                    int longer = Math.max(sum[m + 1] - sum[l], sum[r + 1] - sum[m + 1]);
                    best[l][r] = Math.min(best[l][r], best[l][m] + best[m + 1][r] + longer);
                }
            }
        }
        return best[0][n - 1];
    }
}
`,pseudo:`function fewestMinutes(plank)
    n = length(plank)
    sum = new array of n + 1 times 0
    for i from 0 to n - 1
        sum[i + 1] = sum[i] + plank[i]
    best = new table of n by n, all 0
    for size from 2 to n
        l = 0
        while l + size <= n
            r = l + size - 1
            best[l][r] = 1000000000
            for m from l to r - 1
                longer = max(sum[m + 1] - sum[l], sum[r + 1] - sum[m + 1])
                best[l][r] = min(best[l][r], best[l][m] + best[m + 1][r] + longer)
            l = l + 1
    return best[0][n - 1]`,python:`from prelude import *


def fewest_minutes(plank):
    n = len(plank)
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + plank[i]
    best = [[0] * n for _ in range(n)]
    for size in range(2, n + 1):
        l = 0
        while l + size <= n:
            r = l + size - 1
            best[l][r] = 1000000000
            for m in range(l, r):
                longer = max(total[m + 1] - total[l], total[r + 1] - total[m + 1])
                best[l][r] = min(best[l][r], best[l][m] + best[m + 1][r] + longer)
            l += 1
    return best[0][n - 1]
`,cpp:`int fewestMinutes(vector<int>& plank) {
    int n = (int) plank.size();
    vector<int> sum(n + 1);
    for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + plank[i];
    vector<vector<int>> best(n, vector<int>(n));
    for (int size = 2; size <= n; size++) {
        for (int l = 0; l + size <= n; l++) {
            int r = l + size - 1;
            best[l][r] = 1000000000;
            for (int m = l; m < r; m++) {
                int longer = max(sum[m + 1] - sum[l], sum[r + 1] - sum[m + 1]);
                best[l][r] = min(best[l][r], best[l][m] + best[m + 1][r] + longer);
            }
        }
    }
    return best[0][n - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestMinutes(int[] plank) {
        int n = plank.Length;
        int[] sum = new int[n + 1];
        for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + plank[i];
        int[][] best = Enumerable.Range(0, n).Select(_ => new int[n]).ToArray();
        for (int size = 2; size <= n; size++) {
            for (int l = 0; l + size <= n; l++) {
                int r = l + size - 1;
                best[l][r] = 1000000000;
                for (int m = l; m < r; m++) {
                    int longer = Math.Max(sum[m + 1] - sum[l], sum[r + 1] - sum[m + 1]);
                    best[l][r] = Math.Min(best[l][r], best[l][m] + best[m + 1][r] + longer);
                }
            }
        }
        return best[0][n - 1];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int fewestMinutes(int* plank, int plankSize) {
    int n = plankSize;
    int* sum = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + plank[i];
    int** best = grid_int(n, n);
    for (int size = 2; size <= n; size++) {
        for (int l = 0; l + size <= n; l++) {
            int r = l + size - 1;
            best[l][r] = 1000000000;
            for (int m = l; m < r; m++) {
                int longer = max(sum[m + 1] - sum[l], sum[r + 1] - sum[m + 1]);
                best[l][r] = min(best[l][r], best[l][m] + best[m + 1][r] + longer);
            }
        }
    }
    return best[0][n - 1];
}
`}},n1804:{question:`Some cards lie in a row, and each one shows a number of points. You and Leo take turns, and you begin. In each turn, a player takes the first or the last card of the row. You can plan ahead as far as you like. But Leo is small and always does the same thing: he takes the larger one of the two cards at the ends. If both are equal, he takes the first one.
Return the largest number of points that you can get.`,limits:`- 1 to 1,000 cards, 0 <= cards[i] <= 1,000`,note:`Take the 2. Now the row is 3, 9, 1, and Leo takes the 3. Then you take the 9. That makes 11. If you begin with the 3, Leo gets the 9.`,hints:[`What is left after some turns? Always a part of the row without gaps.`,`Let best(l, r) be the most points for you if the cards from l to r are left, and it is your turn.`,`After your card, you know exactly what Leo will do. So you also know which part you get next.`],solution:`What is left is always a part from l to r. Let best(l, r) be the most points that you can still get when it is your turn. You take the first or the last card. Then Leo takes the larger end of the rest. We know his move, so we know which part is left for your next turn. So best(l, r) is the larger one of cards[l] + best(what is left after Leo’s move in l + 1 to r) and cards[r] + best(what is left after Leo’s move in l to r - 1). Both parts are shorter, so solve short parts first. With n cards, the time and the memory are O(n²).`,tests:{sig:`int mostPoints(int[] cards)`,tests:[[[[3,9,1,2]],`11`],[[[4,6,5]],`9`],[[[4,4,7,9,7,0,5,6,0]],`23`],[[[9,3]],`9`],[[[1,7,7,2,0]],`8`],[[[7,0,3,8,1,8,6,2]],`23`],[[[5,7,9,0,7,6]],`21`],[[[4,4,3]],`7`],[[[4]],`4`],[[[0]],`0`],[[[6]],`6`]],seed:804,speed:`290201`},answers:{java:`import java.util.*;

class Solution {
    static int mostPoints(int[] cards) {
        int n = cards.length;
        int[][] best = new int[n][n];
        for (int l = n - 1; l >= 0; l--) {
            best[l][l] = cards[l];
            for (int r = l + 1; r < n; r++) {
                int first = cards[l] + afterLeo(cards, best, l + 1, r);
                int last = cards[r] + afterLeo(cards, best, l, r - 1);
                best[l][r] = Math.max(first, last);
            }
        }
        return best[0][n - 1];
    }

    static int afterLeo(int[] cards, int[][] best, int l, int r) {
        if (l == r) return 0;
        if (cards[l] >= cards[r]) return best[l + 1][r];
        return best[l][r - 1];
    }
}
`,pseudo:`function mostPoints(cards)
    n = length(cards)
    best = new table of n by n, all 0
    for l from n - 1 down to 0
        best[l][l] = cards[l]
        for r from l + 1 to n - 1
            first = cards[l] + afterLeo(cards, best, l + 1, r)
            last = cards[r] + afterLeo(cards, best, l, r - 1)
            best[l][r] = max(first, last)
    return best[0][n - 1]

function afterLeo(cards, best, l, r)
    if l == r
        return 0
    if cards[l] >= cards[r]
        return best[l + 1][r]
    return best[l][r - 1]`,python:`from prelude import *


def most_points(cards):
    n = len(cards)
    best = [[0] * n for _ in range(n)]
    for l in range(n - 1, -1, -1):
        best[l][l] = cards[l]
        for r in range(l + 1, n):
            first = cards[l] + after_leo(cards, best, l + 1, r)
            last = cards[r] + after_leo(cards, best, l, r - 1)
            best[l][r] = max(first, last)
    return best[0][n - 1]


def after_leo(cards, best, l, r):
    if l == r:
        return 0
    if cards[l] >= cards[r]:
        return best[l + 1][r]
    return best[l][r - 1]
`,cpp:`int afterLeo(vector<int>& cards, vector<vector<int>>& best, int l, int r) {
    if (l == r) return 0;
    if (cards[l] >= cards[r]) return best[l + 1][r];
    return best[l][r - 1];
}

int mostPoints(vector<int>& cards) {
    int n = (int) cards.size();
    vector<vector<int>> best(n, vector<int>(n));
    for (int l = n - 1; l >= 0; l--) {
        best[l][l] = cards[l];
        for (int r = l + 1; r < n; r++) {
            int first = cards[l] + afterLeo(cards, best, l + 1, r);
            int last = cards[r] + afterLeo(cards, best, l, r - 1);
            best[l][r] = max(first, last);
        }
    }
    return best[0][n - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostPoints(int[] cards) {
        int n = cards.Length;
        int[][] best = Enumerable.Range(0, n).Select(_ => new int[n]).ToArray();
        for (int l = n - 1; l >= 0; l--) {
            best[l][l] = cards[l];
            for (int r = l + 1; r < n; r++) {
                int first = cards[l] + AfterLeo(cards, best, l + 1, r);
                int last = cards[r] + AfterLeo(cards, best, l, r - 1);
                best[l][r] = Math.Max(first, last);
            }
        }
        return best[0][n - 1];
    }

    static int AfterLeo(int[] cards, int[][] best, int l, int r) {
        if (l == r) return 0;
        if (cards[l] >= cards[r]) return best[l + 1][r];
        return best[l][r - 1];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int afterLeo(int* cards, int** best, int l, int r) {
    if (l == r) return 0;
    if (cards[l] >= cards[r]) return best[l + 1][r];
    return best[l][r - 1];
}

int mostPoints(int* cards, int cardsSize) {
    int n = cardsSize;
    int** best = grid_int(n, n);
    for (int l = n - 1; l >= 0; l--) {
        best[l][l] = cards[l];
        for (int r = l + 1; r < n; r++) {
            int first = cards[l] + afterLeo(cards, best, l + 1, r);
            int last = cards[r] + afterLeo(cards, best, l, r - 1);
            best[l][r] = max(first, last);
        }
    }
    return best[0][n - 1];
}
`}}};export{e as default};