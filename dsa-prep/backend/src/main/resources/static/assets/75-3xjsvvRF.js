var e={n1751:{question:"A piece of a text is a part of it without gaps. Take a piece of `a` and a piece of `b`. If both have the same letters, they are a match. Pieces that begin at different places count as different, even if they look the same.\nReturn the number of all matches.",limits:`- a and b have 1 to 1,000 small letters`,note:`The first a and the last a of "aba" match the a in "ab". The b matches the b. And "ab" matches "ab". That makes 2 + 1 + 1 = 4.`,hints:[`Take a place i in a and a place j in b. How many matches end exactly there?`,`If the two letters are different, none. If they are equal, there is the match with one letter, and every match that ended one place earlier can be made longer.`,`So the number for (i, j) is 1 plus the number for (i - 1, j - 1). Add up all numbers.`],solution:`Let same(i, j) be the number of matches that end with letter i of a and letter j of b. If both letters are different, it is 0. If they are equal, one match has only this letter. All others are matches that ended one letter earlier in both texts, with this letter added. So it is 1 + same(i - 1, j - 1). Each match has exactly one end, so the sum of all numbers is the answer. For lengths m and n, the time and the memory are O(m × n).`,tests:{sig:`int matches(String a, String b)`,tests:[[[`aba`,`ab`],`4`],[[`xy`,`z`],`0`],[[`c`,`cbbbc`],`2`],[[`bacacba`,`cc`],`4`],[[`cb`,`cb`],`3`],[[`caccca`,`babbaca`],`13`],[[`ccbcabc`,`bc`],`8`],[[`abc`,`a`],`1`],[[`ca`,`baccaba`],`6`],[[`b`,`acac`],`0`],[[`acbcb`,`acab`],`7`]],seed:751,speed:`2496936`},answers:{java:`import java.util.*;

class Solution {
    static int matches(String a, String b) {
        int[][] same = new int[a.length() + 1][b.length() + 1];
        int sum = 0;
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    same[i][j] = same[i - 1][j - 1] + 1;
                    sum += same[i][j];
                }
            }
        }
        return sum;
    }
}
`,pseudo:`function matches(a, b)
    same = new table of length(a) + 1 by length(b) + 1, all 0
    sum = 0
    for i from 1 to length(a)
        for j from 1 to length(b)
            if a[i - 1] == b[j - 1]
                same[i][j] = same[i - 1][j - 1] + 1
                sum = sum + same[i][j]
    return sum`,python:`from prelude import *


def matches(a, b):
    same = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    total = 0
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                same[i][j] = same[i - 1][j - 1] + 1
                total += same[i][j]
    return total
`,cpp:`int matches(string a, string b) {
    vector<vector<int>> same((int) a.size() + 1, vector<int>((int) b.size() + 1));
    int sum = 0;
    for (int i = 1; i <= (int) a.size(); i++) {
        for (int j = 1; j <= (int) b.size(); j++) {
            if (a[i - 1] == b[j - 1]) {
                same[i][j] = same[i - 1][j - 1] + 1;
                sum += same[i][j];
            }
        }
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Matches(string a, string b) {
        int[][] same = Enumerable.Range(0, a.Length + 1).Select(_ => new int[b.Length + 1]).ToArray();
        int sum = 0;
        for (int i = 1; i <= a.Length; i++) {
            for (int j = 1; j <= b.Length; j++) {
                if (a[i - 1] == b[j - 1]) {
                    same[i][j] = same[i - 1][j - 1] + 1;
                    sum += same[i][j];
                }
            }
        }
        return sum;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int matches(char* a, char* b) {
    int** same = grid_int((int) strlen(a) + 1, (int) strlen(b) + 1);
    int sum = 0;
    for (int i = 1; i <= (int) strlen(a); i++) {
        for (int j = 1; j <= (int) strlen(b); j++) {
            if (a[i - 1] == b[j - 1]) {
                same[i][j] = same[i - 1][j - 1] + 1;
                sum += same[i][j];
            }
        }
    }
    return sum;
}
`}},n1752:{question:"Over a shop hangs a sign with the text `old`, but it should say `wanted`. A painter can do three things, as often as needed:\n- add a letter at any place, for `add` coins\n- remove a letter, for `remove` coins\n- paint over a letter, so that it becomes another one, for `paint` coins\nReturn the lowest price.",limits:`- old and wanted have 0 to 1,000 small letters
- all prices from 0 to 1,000`,note:`Remove the r for 1, and add an a before the d for 2. That makes 3. Painting two letters would cost 8.`,hints:[`Look at the last letters of both texts. What can you do with them?`,`If they are equal, leave them. If not, there are three possible last actions. Each one makes a text shorter.`,`Let best(i, j) be the lowest price to turn the first i letters of old into the first j letters of wanted. What are best(i, 0) and best(0, j)?`],solution:`Let best(i, j) be the lowest price to turn the first i letters of old into the first j letters of wanted. If wanted is empty, all i letters are removed. If old is empty, all j letters are added. In all other cases, look at the last letters. If they are equal, nothing has to be paid: best(i - 1, j - 1). There are also three actions: remove the last letter of old, which costs best(i - 1, j) + remove; add the last letter of wanted, which costs best(i, j - 1) + add; or paint, which costs best(i - 1, j - 1) + paint. Take the smallest one. Fill the table row by row. For lengths m and n, the time and the memory are O(m × n).`,tests:{sig:`int lowestPrice(String old, String wanted, int add, int remove, int paint)`,tests:[[[`bred`,`bead`,2,1,4],`3`],[[``,`hi`,3,5,1],`6`],[[`c`,``,2,5,5],`5`],[[`b`,`bbca`,2,5,4],`6`],[[`ccac`,`c`,0,2,5],`6`],[[`acbc`,`a`,1,0,3],`0`],[[`bbaca`,`a`,5,4,8],`16`],[[`cacb`,`cc`,4,0,3],`0`],[[`acbb`,`bbcca`,4,2,3],`13`],[[``,`abb`,1,3,3],`3`],[[`aaccc`,`bbb`,5,3,1],`9`]],seed:752,speed:`229080`},answers:{java:`import java.util.*;

class Solution {
    static int lowestPrice(String old, String wanted, int add, int remove, int paint) {
        int m = old.length(), n = wanted.length();
        int[][] best = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j <= n; j++) {
                if (i == 0) best[i][j] = j * add;
                else if (j == 0) best[i][j] = i * remove;
                else {
                    int cost = old.charAt(i - 1) == wanted.charAt(j - 1) ? 0 : paint;
                    int last = best[i - 1][j - 1] + cost;
                    last = Math.min(last, best[i - 1][j] + remove);
                    best[i][j] = Math.min(last, best[i][j - 1] + add);
                }
            }
        }
        return best[m][n];
    }
}
`,pseudo:`function lowestPrice(old, wanted, add, remove, paint)
    m = length(old)
    n = length(wanted)
    best = new table of m + 1 by n + 1, all 0
    for i from 0 to m
        for j from 0 to n
            if i == 0
                best[i][j] = j * add
            else if j == 0
                best[i][j] = i * remove
            else
                cost = 0 if old[i - 1] == wanted[j - 1] else paint
                last = best[i - 1][j - 1] + cost
                last = min(last, best[i - 1][j] + remove)
                best[i][j] = min(last, best[i][j - 1] + add)
    return best[m][n]`,python:`from prelude import *


def lowest_price(old, wanted, add, remove, paint):
    m = len(old)
    n = len(wanted)
    best = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0:
                best[i][j] = j * add
            elif j == 0:
                best[i][j] = i * remove
            else:
                cost = 0 if old[i - 1] == wanted[j - 1] else paint
                last = best[i - 1][j - 1] + cost
                last = min(last, best[i - 1][j] + remove)
                best[i][j] = min(last, best[i][j - 1] + add)
    return best[m][n]
`,cpp:`int lowestPrice(string old, string wanted, int add, int remove, int paint) {
    int m = (int) old.size(), n = (int) wanted.size();
    vector<vector<int>> best(m + 1, vector<int>(n + 1));
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0) best[i][j] = j * add;
            else if (j == 0) best[i][j] = i * remove;
            else {
                int cost = old[i - 1] == wanted[j - 1] ? 0 : paint;
                int last = best[i - 1][j - 1] + cost;
                last = min(last, best[i - 1][j] + remove);
                best[i][j] = min(last, best[i][j - 1] + add);
            }
        }
    }
    return best[m][n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestPrice(string old, string wanted, int add, int remove, int paint) {
        int m = old.Length, n = wanted.Length;
        int[][] best = Enumerable.Range(0, m + 1).Select(_ => new int[n + 1]).ToArray();
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j <= n; j++) {
                if (i == 0) best[i][j] = j * add;
                else if (j == 0) best[i][j] = i * remove;
                else {
                    int cost = old[i - 1] == wanted[j - 1] ? 0 : paint;
                    int last = best[i - 1][j - 1] + cost;
                    last = Math.Min(last, best[i - 1][j] + remove);
                    best[i][j] = Math.Min(last, best[i][j - 1] + add);
                }
            }
        }
        return best[m][n];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int lowestPrice(char* old, char* wanted, int add, int remove, int paint) {
    int m = (int) strlen(old), n = (int) strlen(wanted);
    int** best = grid_int(m + 1, n + 1);
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0) best[i][j] = j * add;
            else if (j == 0) best[i][j] = i * remove;
            else {
                int cost = old[i - 1] == wanted[j - 1] ? 0 : paint;
                int last = best[i - 1][j - 1] + cost;
                last = min(last, best[i - 1][j] + remove);
                best[i][j] = min(last, best[i][j - 1] + add);
            }
        }
    }
    return best[m][n];
}
`}},n1753:{question:"Two groups of dancers stand in two rows. `small` holds the heights of the smaller group, and `tall` the heights of the larger group or a group of the same size. Each dancer of the smaller group gets a partner from the other one. Nobody may cross the way of another pair: if a dancer stands further to the right, their partner stands further to the right too. Some dancers of the larger group can stay without a partner.\nFor each pair, look at the difference of both heights. Return the smallest possible sum of all differences.",limits:`- 1 <= length of small <= length of tall <= 1,000
- 1 <= height <= 1,000,000`,note:`5 dances with 4, or with 6, and 9 dances with 9. The difference is 1 + 0 = 1.`,hints:[`Look at the last dancer of the tall group. Do they get a partner?`,`If yes, it must be the last dancer of the small group. If no, leave them out.`,`Let best(i, j) be the smallest sum for the first i of small and the first j of tall. When is it not possible?`],solution:`Let best(i, j) be the smallest sum if the first i dancers of the small group find partners among the first j of the tall group. With i = 0, the sum is 0. If i is larger than j, it is not possible. In all other cases, look at dancer j of the tall group. Either they stay alone: best(i, j - 1). Or they dance with dancer i, because ways may not cross: best(i - 1, j - 1) plus the difference. Take the smaller one. For lengths m and n, the time and the memory are O(m × n).`,tests:{sig:`int smallestSum(int[] small, int[] tall)`,tests:[[[[5,9],[4,8,6,9]],`1`],[[[3],[10,1]],`2`],[[[5,4,10],[5,4,2]],`8`],[[[1,12,12,12],[8,11,12,9,1,11]],`9`],[[[2,2],[10,1]],`9`],[[[10],[8,9,8]],`1`],[[[11],[4,6,2]],`5`],[[[2],[6]],`4`],[[[11,12],[7,8,6,2]],`8`],[[[1,5,3],[5,8,8,8,4]],`8`],[[[4,12,7,4],[7,1,5,3]],`17`]],seed:753,speed:`64726995`},answers:{java:`import java.util.*;

class Solution {
    static int smallestSum(int[] small, int[] tall) {
        int m = small.length, n = tall.length, none = 1000000000;
        int[][] best = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            best[i][0] = none;
            for (int j = 1; j <= n; j++) {
                best[i][j] = none;
                if (j < i) continue;
                int pair = best[i - 1][j - 1] + Math.abs(small[i - 1] - tall[j - 1]);
                best[i][j] = Math.min(best[i][j - 1], pair);
            }
        }
        return best[m][n];
    }
}
`,pseudo:`function smallestSum(small, tall)
    m = length(small)
    n = length(tall)
    none = 1000000000
    best = new table of m + 1 by n + 1, all 0
    for i from 1 to m
        best[i][0] = none
        for j from 1 to n
            best[i][j] = none
            if j < i
                continue
            pair = best[i - 1][j - 1] + abs(small[i - 1] - tall[j - 1])
            best[i][j] = min(best[i][j - 1], pair)
    return best[m][n]`,python:`from prelude import *


def smallest_sum(small, tall):
    m = len(small)
    n = len(tall)
    None_ = 1000000000
    best = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        best[i][0] = None_
        for j in range(1, n + 1):
            best[i][j] = None_
            if j < i:
                continue
            pair = best[i - 1][j - 1] + abs(small[i - 1] - tall[j - 1])
            best[i][j] = min(best[i][j - 1], pair)
    return best[m][n]
`,cpp:`int smallestSum(vector<int>& small, vector<int>& tall) {
    int m = (int) small.size(), n = (int) tall.size(), none = 1000000000;
    vector<vector<int>> best(m + 1, vector<int>(n + 1));
    for (int i = 1; i <= m; i++) {
        best[i][0] = none;
        for (int j = 1; j <= n; j++) {
            best[i][j] = none;
            if (j < i) continue;
            int pair = best[i - 1][j - 1] + abs(small[i - 1] - tall[j - 1]);
            best[i][j] = min(best[i][j - 1], pair);
        }
    }
    return best[m][n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestSum(int[] small, int[] tall) {
        int m = small.Length, n = tall.Length, none = 1000000000;
        int[][] best = Enumerable.Range(0, m + 1).Select(_ => new int[n + 1]).ToArray();
        for (int i = 1; i <= m; i++) {
            best[i][0] = none;
            for (int j = 1; j <= n; j++) {
                best[i][j] = none;
                if (j < i) continue;
                int pair = best[i - 1][j - 1] + Math.Abs(small[i - 1] - tall[j - 1]);
                best[i][j] = Math.Min(best[i][j - 1], pair);
            }
        }
        return best[m][n];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int smallestSum(int* small, int smallSize, int* tall, int tallSize) {
    int m = smallSize, n = tallSize, none = 1000000000;
    int** best = grid_int(m + 1, n + 1);
    for (int i = 1; i <= m; i++) {
        best[i][0] = none;
        for (int j = 1; j <= n; j++) {
            best[i][j] = none;
            if (j < i) continue;
            int pair = best[i - 1][j - 1] + abs(small[i - 1] - tall[j - 1]);
            best[i][j] = min(best[i][j - 1], pair);
        }
    }
    return best[m][n];
}
`}},n1754:{question:"A spy hides the word `secret` in a long `text`. You find it by crossing out letters of the text, until only the word is left. But there is one more rule: two letters of the word that follow each other must never stand side by side in the text. At least one letter between them is crossed out.\nReturn in how many ways the word can be found. The number can be large, so return the rest after dividing it by 1,000,007.",limits:`- text has 1 to 2,000 small letters, secret has 1 to 200 small letters`,note:`The first n with the second o works, because one o is between them. The first o stands directly behind the first n, so it doesn’t count. No o comes after the other two letters n. So there is only 1 way. In the second example, a and b stand side by side.`,hints:[`First forget the rule with the gap. How do you count the ways for the first i letters of the text and the first j letters of the word?`,`Either letter i of the text is crossed out, or it is letter j of the word.`,`If it is letter j of the word, the letter before it in the text can’t be used. So how many letters of the text are left for the rest of the word?`],solution:`Let ways(i, j) be the number of ways to find the first j letters of the word in the first i letters of the text. An empty word is found in 1 way. Letter i of the text can always be crossed out: that gives ways(i - 1, j). If it is equal to letter j of the word, it can also be used. Then the letter before it must be crossed out, so the first j - 1 letters must stand in the first i - 2 letters: ways(i - 2, j - 1). If j is 1, there is no letter before, so this is 1 way. Keep only the rest of the division. For a text with n letters and a word with m letters, the time and the memory are O(n × m).`,tests:{sig:`int waysToFind(String text, String secret)`,tests:[[[`noonn`,`no`],`1`],[[`abc`,`ab`],`0`],[[`baaaabba`,`bb`],`2`],[[`ba`,`bb`],`0`],[[`bbaaa`,`b`],`2`],[[`aababbb`,`b`],`4`],[[`babb`,`a`],`1`],[[`bbbb`,`baa`],`0`],[[`aa`,`b`],`0`],[[`aabaaaaaaa`,`bab`],`0`],[[`aa`,`a`],`2`]],seed:754,speed:`545772`},answers:{java:`import java.util.*;

class Solution {
    static int waysToFind(String text, String secret) {
        int n = text.length(), m = secret.length(), mod = 1000007;
        int[][] ways = new int[n + 1][m + 1];
        ways[0][0] = 1;
        for (int i = 1; i <= n; i++) {
            ways[i][0] = 1;
            for (int j = 1; j <= m; j++) {
                ways[i][j] = ways[i - 1][j];
                if (text.charAt(i - 1) == secret.charAt(j - 1)) {
                    if (j == 1) ways[i][j] += 1;
                    else if (i >= 2) ways[i][j] += ways[i - 2][j - 1];
                    ways[i][j] %= mod;
                }
            }
        }
        return ways[n][m];
    }
}
`,pseudo:`function waysToFind(text, secret)
    n = length(text)
    m = length(secret)
    mod = 1000007
    ways = new table of n + 1 by m + 1, all 0
    ways[0][0] = 1
    for i from 1 to n
        ways[i][0] = 1
        for j from 1 to m
            ways[i][j] = ways[i - 1][j]
            if text[i - 1] == secret[j - 1]
                if j == 1
                    ways[i][j] = ways[i][j] + 1
                else if i >= 2
                    ways[i][j] = ways[i][j] + ways[i - 2][j - 1]
                ways[i][j] = ways[i][j] % mod
    return ways[n][m]`,python:`from prelude import *


def ways_to_find(text, secret):
    n = len(text)
    m = len(secret)
    mod = 1000007
    ways = [[0] * (m + 1) for _ in range(n + 1)]
    ways[0][0] = 1
    for i in range(1, n + 1):
        ways[i][0] = 1
        for j in range(1, m + 1):
            ways[i][j] = ways[i - 1][j]
            if text[i - 1] == secret[j - 1]:
                if j == 1:
                    ways[i][j] += 1
                elif i >= 2:
                    ways[i][j] += ways[i - 2][j - 1]
                ways[i][j] = ways[i][j] % mod
    return ways[n][m]
`,cpp:`int waysToFind(string text, string secret) {
    int n = (int) text.size(), m = (int) secret.size(), mod = 1000007;
    vector<vector<int>> ways(n + 1, vector<int>(m + 1));
    ways[0][0] = 1;
    for (int i = 1; i <= n; i++) {
        ways[i][0] = 1;
        for (int j = 1; j <= m; j++) {
            ways[i][j] = ways[i - 1][j];
            if (text[i - 1] == secret[j - 1]) {
                if (j == 1) ways[i][j] += 1;
                else if (i >= 2) ways[i][j] += ways[i - 2][j - 1];
                ways[i][j] %= mod;
            }
        }
    }
    return ways[n][m];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToFind(string text, string secret) {
        int n = text.Length, m = secret.Length, mod = 1000007;
        int[][] ways = Enumerable.Range(0, n + 1).Select(_ => new int[m + 1]).ToArray();
        ways[0][0] = 1;
        for (int i = 1; i <= n; i++) {
            ways[i][0] = 1;
            for (int j = 1; j <= m; j++) {
                ways[i][j] = ways[i - 1][j];
                if (text[i - 1] == secret[j - 1]) {
                    if (j == 1) ways[i][j] += 1;
                    else if (i >= 2) ways[i][j] += ways[i - 2][j - 1];
                    ways[i][j] %= mod;
                }
            }
        }
        return ways[n][m];
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int waysToFind(char* text, char* secret) {
    int n = (int) strlen(text), m = (int) strlen(secret), mod = 1000007;
    int** ways = grid_int(n + 1, m + 1);
    ways[0][0] = 1;
    for (int i = 1; i <= n; i++) {
        ways[i][0] = 1;
        for (int j = 1; j <= m; j++) {
            ways[i][j] = ways[i - 1][j];
            if (text[i - 1] == secret[j - 1]) {
                if (j == 1) ways[i][j] += 1;
                else if (i >= 2) ways[i][j] += ways[i - 2][j - 1];
                ways[i][j] %= mod;
            }
        }
    }
    return ways[n][m];
}
`}}};export{e as default};