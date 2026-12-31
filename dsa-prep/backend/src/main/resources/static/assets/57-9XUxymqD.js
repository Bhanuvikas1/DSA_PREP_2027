var e={n1571:{question:"A long row of digits is printed on a paper strip, given as the text `digits`. You cut the strip into pieces. Each piece must be a number from 1 to `limit`, and it must not begin with a 0. You can also leave the strip in one piece.\nReturn in how many ways you can do this.",limits:`- 1 to 20 digits, 1 <= limit <= 1,000,000`,note:`The only way is 1, 20, 3. The piece 12 leaves "03", and 03 begins with a 0. The piece 120 is larger than 20.`,hints:[`Where can the first cut be? Try each place, and ask the same question for the rest of the strip.`,`Build the first piece digit by digit: number * 10 + digit.`,`When can you stop early? If the piece is larger than the limit, a longer piece is larger too.`],solution:`The function asks: in how many ways can I cut the strip from place i on? If nothing is left, this is one way. If the next digit is 0, no piece can begin here, so it is no way. If not, make the first piece longer, digit by digit. After each digit, count the ways for the rest behind it. As soon as the piece is larger than the limit, stop, because it only grows. This stop is the important cut in the tree. In the worst case there are about 2ⁿ ways, but usually far fewer. Memory O(n).`,tests:{sig:`int waysToCut(String digits, int limit)`,tests:[[[`1203`,20],`1`],[[`50`,9],`0`],[[`3`,25],`1`],[[`224`,150],`3`],[[`40332`,9],`0`],[[`232302`,25],`0`],[[`30341032`,150],`6`],[[`030243432`,9],`0`],[[`323023321`,40],`16`],[[`433442131`,400],`101`],[[`001134222`,25],`0`]],seed:571,speed:`12776`},answers:{java:`import java.util.*;

class Solution {
    static int waysToCut(String digits, int limit) {
        return ways(digits, 0, limit);
    }
    static int ways(String digits, int from, int limit) {
        if (from == digits.length()) return 1;
        if (digits.charAt(from) == '0') return 0;
        int number = 0, total = 0;
        for (int i = from; i < digits.length(); i++) {
            number = number * 10 + (digits.charAt(i) - '0');
            if (number > limit) break;
            total += ways(digits, i + 1, limit);
        }
        return total;
    }
}
`,pseudo:`function waysToCut(digits, limit)
    return ways(digits, 0, limit)

function ways(digits, from, limit)
    if from == length(digits)
        return 1
    if digits[from] == '0'
        return 0
    number = 0
    total = 0
    for i from from to length(digits) - 1
        number = number * 10 + digits[i] - '0'
        if number > limit
            break
        total = total + ways(digits, i + 1, limit)
    return total`,python:`from prelude import *


def ways_to_cut(digits, limit):
    return ways(digits, 0, limit)


def ways(digits, from_, limit):
    if from_ == len(digits):
        return 1
    if digits[from_] == "0":
        return 0
    number = 0
    total = 0
    for i in range(from_, len(digits)):
        number = number * 10 + ord(digits[i]) - ord("0")
        if number > limit:
            break
        total += ways(digits, i + 1, limit)
    return total
`,cpp:`int ways(const string& digits, int from, int limit) {
    if (from == (int) digits.size()) return 1;
    if (digits[from] == '0') return 0;
    int number = 0, total = 0;
    for (int i = from; i < (int) digits.size(); i++) {
        number = number * 10 + (digits[i] - '0');
        if (number > limit) break;
        total += ways(digits, i + 1, limit);
    }
    return total;
}

int waysToCut(string digits, int limit) {
    return ways(digits, 0, limit);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToCut(string digits, int limit) {
        return Ways(digits, 0, limit);
    }

    static int Ways(string digits, int from, int limit) {
        if (from == digits.Length) return 1;
        if (digits[from] == '0') return 0;
        int number = 0, total = 0;
        for (int i = from; i < digits.Length; i++) {
            number = number * 10 + (digits[i] - '0');
            if (number > limit) break;
            total += Ways(digits, i + 1, limit);
        }
        return total;
    }
}
`,c:`static int ways(char* digits, int from, int limit) {
    if (from == (int) strlen(digits)) return 1;
    if (digits[from] == '0') return 0;
    int number = 0, total = 0;
    for (int i = from; i < (int) strlen(digits); i++) {
        number = number * 10 + (digits[i] - '0');
        if (number > limit) break;
        total += ways(digits, i + 1, limit);
    }
    return total;
}

int waysToCut(char* digits, int limit) {
    return ways(digits, 0, limit);
}
`}},n1572:{question:"A map has `n` countries, numbered from 0. Each `borders[i]` = [a, b] says that countries a and b are neighbours. You have `k` colours. Each country gets one colour, and two neighbours must never have the same one.\nReturn in how many ways you can colour the map.",limits:`- 1 <= n <= 8, 1 <= k <= 4
- 0 to 28 borders, a and b are different, and no border is given twice`,note:`Countries 0, 1 and 2 are all neighbours, so they need three different colours. That makes 3 × 2 × 1 = 6 ways. Country 3 only has to be different from country 2, so there are 2 ways for it. 6 × 2 = 12.`,hints:[`Colour one country after the other. Which colours are possible for the next one?`,`Look only at neighbours that already have a colour.`,`If a colour is not allowed, don’t go on with it. So wrong maps are stopped at once.`],solution:`Colour the countries in the order of their numbers. For the next country, try each colour. Before you go on, check the rule: does any neighbour with a smaller number already have this colour? If yes, skip the colour. If no, write it down and count the ways for all countries after it. When all countries have a colour, this is one way. Nothing must be undone here, because the next colour replaces the old one, and we never look at countries with a larger number. Time at most O(kⁿ × borders), memory O(n).`,tests:{sig:`int waysToColour(int n, int[][] borders, int k)`,tests:[[[4,[[0,1],[1,2],[0,2],[2,3]],3],`12`],[[2,[[0,1]],1],`0`],[[3,[[2,1],[2,0],[1,0]],4],`24`],[[5,[[4,3],[0,2],[4,0],[2,4],[0,3]],4],`192`],[[2,[[0,1]],4],`12`],[[3,[[0,1]],2],`4`],[[5,[[0,2],[1,4],[0,4],[1,0]],2],`0`],[[2,[],3],`9`],[[4,[[2,3],[1,2]],2],`4`],[[6,[[3,1],[1,4],[0,5],[4,5],[4,0],[5,1],[2,4]],3],`24`],[[3,[[1,0],[2,0]],4],`36`]],seed:572,speed:`1728`},answers:{java:`import java.util.*;

class Solution {
    static int waysToColour(int n, int[][] borders, int k) {
        int[] colour = new int[n];
        return paint(borders, colour, 0, k);
    }
    static int paint(int[][] borders, int[] colour, int country, int k) {
        if (country == colour.length) return 1;
        int total = 0;
        for (int c = 1; c <= k; c++) {
            if (allowed(borders, colour, country, c)) {
                colour[country] = c;
                total += paint(borders, colour, country + 1, k);
            }
        }
        return total;
    }
    static boolean allowed(int[][] borders, int[] colour, int country, int c) {
        for (int[] b : borders) {
            if (b[0] == country && b[1] < country && colour[b[1]] == c) return false;
            if (b[1] == country && b[0] < country && colour[b[0]] == c) return false;
        }
        return true;
    }
}
`,pseudo:`function waysToColour(n, borders, k)
    colour = new array of n times 0
    return paint(borders, colour, 0, k)

function paint(borders, colour, country, k)
    if country == length(colour)
        return 1
    total = 0
    for c from 1 to k
        if allowed(borders, colour, country, c)
            colour[country] = c
            total = total + paint(borders, colour, country + 1, k)
    return total

function allowed(borders, colour, country, c)
    for each b in borders
        if b[0] == country and b[1] < country and colour[b[1]] == c
            return false
        if b[1] == country and b[0] < country and colour[b[0]] == c
            return false
    return true`,python:`from prelude import *


def ways_to_colour(n, borders, k):
    colour = [0] * n
    return paint(borders, colour, 0, k)


def paint(borders, colour, country, k):
    if country == len(colour):
        return 1
    total = 0
    for c in range(1, k + 1):
        if allowed(borders, colour, country, c):
            colour[country] = c
            total += paint(borders, colour, country + 1, k)
    return total


def allowed(borders, colour, country, c):
    for b in borders:
        if b[0] == country and b[1] < country and colour[b[1]] == c:
            return False
        if b[1] == country and b[0] < country and colour[b[0]] == c:
            return False
    return True
`,cpp:`bool allowed(vector<vector<int>>& borders, vector<int>& colour, int country, int c) {
    for (auto& b : borders) {
        if (b[0] == country && b[1] < country && colour[b[1]] == c) return false;
        if (b[1] == country && b[0] < country && colour[b[0]] == c) return false;
    }
    return true;
}

int paint(vector<vector<int>>& borders, vector<int>& colour, int country, int k) {
    if (country == (int) colour.size()) return 1;
    int total = 0;
    for (int c = 1; c <= k; c++) {
        if (allowed(borders, colour, country, c)) {
            colour[country] = c;
            total += paint(borders, colour, country + 1, k);
        }
    }
    return total;
}

int waysToColour(int n, vector<vector<int>>& borders, int k) {
    vector<int> colour(n);
    return paint(borders, colour, 0, k);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToColour(int n, int[][] borders, int k) {
        int[] colour = new int[n];
        return Paint(borders, colour, 0, k);
    }

    static int Paint(int[][] borders, int[] colour, int country, int k) {
        if (country == colour.Length) return 1;
        int total = 0;
        for (int c = 1; c <= k; c++) {
            if (Allowed(borders, colour, country, c)) {
                colour[country] = c;
                total += Paint(borders, colour, country + 1, k);
            }
        }
        return total;
    }

    static bool Allowed(int[][] borders, int[] colour, int country, int c) {
        foreach (int[] b in borders) {
            if (b[0] == country && b[1] < country && colour[b[1]] == c) return false;
            if (b[1] == country && b[0] < country && colour[b[0]] == c) return false;
        }
        return true;
    }
}
`,c:`static bool allowed(int** borders, int bordersSize, int* colour, int country, int c) {
    for (int i = 0; i < bordersSize; i++) {
        int* b = borders[i];
        if (b[0] == country && b[1] < country && colour[b[1]] == c) return false;
        if (b[1] == country && b[0] < country && colour[b[0]] == c) return false;
    }
    return true;
}

static int paint(int** borders, int bordersSize, int* colour, int colourSize, int country, int k) {
    if (country == colourSize) return 1;
    int total = 0;
    for (int c = 1; c <= k; c++) {
        if (allowed(borders, bordersSize, colour, country, c)) {
            colour[country] = c;
            total += paint(borders, bordersSize, colour, colourSize, country + 1, k);
        }
    }
    return total;
}

int waysToColour(int n, int** borders, int bordersSize, int* bordersColSize, int k) {
    int* colour = calloc(n, sizeof(int));
    return paint(borders, bordersSize, colour, n, 0, k);
}
`}},n1573:{question:"In the grid `forest`, each number tells how many berries grow on this field, and -1 is a rock. You stand on field [row, col], which is not a rock. You take its berries, and then you can make up to `steps` steps up, down, left or right. You take the berries of each field that you enter. You can’t enter rocks, and you never enter a field twice.\nReturn the largest number of berries that you can have.",limits:`- 1 to 8 rows and columns, -1 <= forest[r][c] <= 100
- 0 <= steps <= 10`,note:`Walk to the right and down: 1, 4, 0, 9. That makes 14 berries. The way down with 1, 2, 3, 5 makes only 11.`,hints:[`From each field, there are at most four ways to go on. Try them all.`,`How do you remember where you were? You can write a -1 on the field while you are on your way.`,`When you come back, write the old number again. Then other ways can use this field.`],solution:`The function gets a field and the number of steps that are left. If the field is outside, a rock, or was already visited on this way, it gives 0. If not, remember its berries and write -1 on it, so that the way can’t come back here. If steps are left, ask all four neighbours and take the best answer. Then write the old number back: this is the undo, and without it other ways would see a rock. Return the berries plus the best answer. The first step has four directions, and each later one at most three, so there are at most 4 × 3⁹ ways, about 80,000. Memory O(steps).`,tests:{sig:`int mostBerries(int[][] forest, int row, int col, int steps)`,tests:[[[[[1,4,0],[2,-1,9],[3,5,1]],0,0,3],`14`],[[[[7]],0,0,5],`7`],[[[[3,0],[1,0]],1,1,2],`4`],[[[[-1,1,3],[3,0,-1],[-1,2,-1],[3,-1,2]],1,0,5],`7`],[[[[4,4,1,-1],[-1,-1,0,2],[-1,2,2,-1]],2,2,2],`4`],[[[[-1,-1,1,0],[0,3,-1,4]],0,2,2],`5`],[[[[1,-1,0]],0,0,2],`1`],[[[[7,3,3,-1]],0,1,2],`10`],[[[[3,10,0,0],[7,-1,3,3],[1,8,2,-1],[4,0,10,7]],1,0,4],`28`],[[[[6,12],[9,5],[9,9]],1,0,5],`50`],[[[[11,13,14],[8,13,-1]],1,0,2],`34`]],seed:573,speed:`796`},answers:{java:`import java.util.*;

class Solution {
    static int mostBerries(int[][] forest, int row, int col, int steps) {
        if (row < 0 || col < 0 || row == forest.length || col == forest[0].length) return 0;
        if (forest[row][col] == -1) return 0;
        int berries = forest[row][col], best = 0;
        if (steps > 0) {
            forest[row][col] = -1;
            best = Math.max(best, mostBerries(forest, row - 1, col, steps - 1));
            best = Math.max(best, mostBerries(forest, row + 1, col, steps - 1));
            best = Math.max(best, mostBerries(forest, row, col - 1, steps - 1));
            best = Math.max(best, mostBerries(forest, row, col + 1, steps - 1));
            forest[row][col] = berries;
        }
        return berries + best;
    }
}
`,pseudo:`function mostBerries(forest, row, col, steps)
    if row < 0 or col < 0 or row == length(forest) or col == length(forest[0])
        return 0
    if forest[row][col] == -1
        return 0
    berries = forest[row][col]
    best = 0
    if steps > 0
        forest[row][col] = -1
        best = max(best, mostBerries(forest, row - 1, col, steps - 1))
        best = max(best, mostBerries(forest, row + 1, col, steps - 1))
        best = max(best, mostBerries(forest, row, col - 1, steps - 1))
        best = max(best, mostBerries(forest, row, col + 1, steps - 1))
        forest[row][col] = berries
    return berries + best`,python:`from prelude import *


def most_berries(forest, row, col, steps):
    if row < 0 or col < 0 or row == len(forest) or col == len(forest[0]):
        return 0
    if forest[row][col] == -1:
        return 0
    berries = forest[row][col]
    best = 0
    if steps > 0:
        forest[row][col] = -1
        best = max(best, most_berries(forest, row - 1, col, steps - 1))
        best = max(best, most_berries(forest, row + 1, col, steps - 1))
        best = max(best, most_berries(forest, row, col - 1, steps - 1))
        best = max(best, most_berries(forest, row, col + 1, steps - 1))
        forest[row][col] = berries
    return berries + best
`,cpp:`int mostBerries(vector<vector<int>>& forest, int row, int col, int steps) {
    if (row < 0 || col < 0 || row == (int) forest.size() || col == (int) forest[0].size()) return 0;
    if (forest[row][col] == -1) return 0;
    int berries = forest[row][col], best = 0;
    if (steps > 0) {
        forest[row][col] = -1;
        best = max(best, mostBerries(forest, row - 1, col, steps - 1));
        best = max(best, mostBerries(forest, row + 1, col, steps - 1));
        best = max(best, mostBerries(forest, row, col - 1, steps - 1));
        best = max(best, mostBerries(forest, row, col + 1, steps - 1));
        forest[row][col] = berries;
    }
    return berries + best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostBerries(int[][] forest, int row, int col, int steps) {
        if (row < 0 || col < 0 || row == forest.Length || col == forest[0].Length) return 0;
        if (forest[row][col] == -1) return 0;
        int berries = forest[row][col], best = 0;
        if (steps > 0) {
            forest[row][col] = -1;
            best = Math.Max(best, MostBerries(forest, row - 1, col, steps - 1));
            best = Math.Max(best, MostBerries(forest, row + 1, col, steps - 1));
            best = Math.Max(best, MostBerries(forest, row, col - 1, steps - 1));
            best = Math.Max(best, MostBerries(forest, row, col + 1, steps - 1));
            forest[row][col] = berries;
        }
        return berries + best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostBerries(int** forest, int forestSize, int* forestColSize, int row, int col, int steps) {
    if (row < 0 || col < 0 || row == forestSize || col == forestColSize[0]) return 0;
    if (forest[row][col] == -1) return 0;
    int berries = forest[row][col], best = 0;
    if (steps > 0) {
        forest[row][col] = -1;
        best = max(best, mostBerries(forest, forestSize, forestColSize, row - 1, col, steps - 1));
        best = max(best, mostBerries(forest, forestSize, forestColSize, row + 1, col, steps - 1));
        best = max(best, mostBerries(forest, forestSize, forestColSize, row, col - 1, steps - 1));
        best = max(best, mostBerries(forest, forestSize, forestColSize, row, col + 1, steps - 1));
        forest[row][col] = berries;
    }
    return berries + best;
}
`}},n1574:{question:"In the grid `field`, 0 is grass and 1 is a tree. You want to put up exactly `tents` tents, each on its own field of grass. No two tents may touch each other, not even at a corner.\nReturn in how many ways you can do this. The tents are all equal.",limits:`- 1 to 5 rows and columns, 1 <= tents <= 5`,note:`One tent stands in the left column and the other one in the right column. There are two fields in each of them, so there are 2 × 2 = 4 ways.`,hints:[`The tents are equal, so the order doesn’t count. Go through the fields in a fixed order.`,`For each field: put a tent there, or leave it empty.`,`If you go row by row, only four neighbours can already have a tent: the three above and the one on the left.`],solution:`Give each field a number, row by row, and ask for each one: tent or no tent? First count the ways without a tent on this field. Then check if a tent is allowed: there must be grass, and no neighbour may have a tent. Because we go row by row, only the three fields above and the field on the left can have one already. If it is allowed, write a 2 on the field, count the ways with one tent less, and write the 0 back. If no tents are left to place, this is one way. The check before each tent cuts most branches. Memory O(number of fields).`,tests:{sig:`int waysForTents(int[][] field, int tents)`,tests:[[[[[0,0,0],[0,1,0]],2],`4`],[[[[1,1]],1],`0`],[[[[0,0,0],[1,0,0],[1,0,0],[0,0,1]],1],`9`],[[[[0,1]],2],`0`],[[[[0,0],[1,1]],1],`2`],[[[[0,1,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],2],`68`],[[[[1,0],[0,1],[0,0],[0,0]],2],`6`],[[[[0,0,1,0],[0,0,0,0],[1,1,0,1],[0,0,0,0]],1],`12`],[[[[0,0,0],[0,0,0]],3],`0`],[[[[1,0],[0,0]],2],`0`],[[[[1,0,0,0],[0,0,0,0]],2],`8`]],seed:574,speed:`1974`},answers:{java:`import java.util.*;

class Solution {
    static int waysForTents(int[][] field, int tents) {
        return place(field, 0, tents);
    }
    static int place(int[][] field, int spot, int left) {
        if (left == 0) return 1;
        int cols = field[0].length;
        if (spot == field.length * cols) return 0;
        int row = spot / cols, col = spot % cols;
        int ways = place(field, spot + 1, left);
        if (field[row][col] == 0 && !touches(field, row, col)) {
            field[row][col] = 2;
            ways += place(field, spot + 1, left - 1);
            field[row][col] = 0;
        }
        return ways;
    }
    static boolean touches(int[][] field, int row, int col) {
        if (col > 0 && field[row][col - 1] == 2) return true;
        if (row == 0) return false;
        for (int c = Math.max(0, col - 1); c <= col + 1 && c < field[0].length; c++) {
            if (field[row - 1][c] == 2) return true;
        }
        return false;
    }
}
`,pseudo:`function waysForTents(field, tents)
    return place(field, 0, tents)

function place(field, spot, left)
    if left == 0
        return 1
    cols = length(field[0])
    if spot == length(field) * cols
        return 0
    row = floor(spot / cols)
    col = spot % cols
    ways = place(field, spot + 1, left)
    if field[row][col] == 0 and not touches(field, row, col)
        field[row][col] = 2
        ways = ways + place(field, spot + 1, left - 1)
        field[row][col] = 0
    return ways

function touches(field, row, col)
    if col > 0 and field[row][col - 1] == 2
        return true
    if row == 0
        return false
    for c from max(0, col - 1) to col + 1
        if c >= length(field[0])
            break
        if field[row - 1][c] == 2
            return true
    return false`,python:`from prelude import *


def ways_for_tents(field, tents):
    return place(field, 0, tents)


def place(field, spot, left):
    if left == 0:
        return 1
    cols = len(field[0])
    if spot == len(field) * cols:
        return 0
    row = spot // cols
    col = spot % cols
    ways = place(field, spot + 1, left)
    if field[row][col] == 0 and not touches(field, row, col):
        field[row][col] = 2
        ways += place(field, spot + 1, left - 1)
        field[row][col] = 0
    return ways


def touches(field, row, col):
    if col > 0 and field[row][col - 1] == 2:
        return True
    if row == 0:
        return False
    for c in range(max(0, col - 1), col + 2):
        if c >= len(field[0]):
            break
        if field[row - 1][c] == 2:
            return True
    return False
`,cpp:`bool touches(vector<vector<int>>& field, int row, int col) {
    if (col > 0 && field[row][col - 1] == 2) return true;
    if (row == 0) return false;
    for (int c = max(0, col - 1); c <= col + 1 && c < (int) field[0].size(); c++) {
        if (field[row - 1][c] == 2) return true;
    }
    return false;
}

int place(vector<vector<int>>& field, int spot, int left) {
    if (left == 0) return 1;
    int cols = (int) field[0].size();
    if (spot == (int) field.size() * cols) return 0;
    int row = spot / cols, col = spot % cols;
    int ways = place(field, spot + 1, left);
    if (field[row][col] == 0 && !touches(field, row, col)) {
        field[row][col] = 2;
        ways += place(field, spot + 1, left - 1);
        field[row][col] = 0;
    }
    return ways;
}

int waysForTents(vector<vector<int>>& field, int tents) {
    return place(field, 0, tents);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysForTents(int[][] field, int tents) {
        return Place(field, 0, tents);
    }

    static int Place(int[][] field, int spot, int left) {
        if (left == 0) return 1;
        int cols = field[0].Length;
        if (spot == field.Length * cols) return 0;
        int row = spot / cols, col = spot % cols;
        int ways = Place(field, spot + 1, left);
        if (field[row][col] == 0 && !Touches(field, row, col)) {
            field[row][col] = 2;
            ways += Place(field, spot + 1, left - 1);
            field[row][col] = 0;
        }
        return ways;
    }

    static bool Touches(int[][] field, int row, int col) {
        if (col > 0 && field[row][col - 1] == 2) return true;
        if (row == 0) return false;
        for (int c = Math.Max(0, col - 1); c <= col + 1 && c < field[0].Length; c++) {
            if (field[row - 1][c] == 2) return true;
        }
        return false;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static bool touches(int** field, int fieldCols, int row, int col) {
    if (col > 0 && field[row][col - 1] == 2) return true;
    if (row == 0) return false;
    for (int c = max(0, col - 1); c <= col + 1 && c < fieldCols; c++) {
        if (field[row - 1][c] == 2) return true;
    }
    return false;
}

static int place(int** field, int fieldSize, int fieldCols, int spot, int left) {
    if (left == 0) return 1;
    int cols = fieldCols;
    if (spot == fieldSize * cols) return 0;
    int row = spot / cols, col = spot % cols;
    int ways = place(field, fieldSize, fieldCols, spot + 1, left);
    if (field[row][col] == 0 && !touches(field, fieldCols, row, col)) {
        field[row][col] = 2;
        ways += place(field, fieldSize, fieldCols, spot + 1, left - 1);
        field[row][col] = 0;
    }
    return ways;
}

int waysForTents(int** field, int fieldSize, int* fieldColSize, int tents) {
    return place(field, fieldSize, fieldColSize[0], 0, tents);
}
`}}};export{e as default};