var e={n1851:{question:`A sheet of paper is divided into small squares, and each square has a number. First, you fold the right half over the left half. Then you fold the lower half up over the upper half. Now four squares lie on each other at every place.
Add the four numbers at each place. Return the largest sum.`,limits:`- 2 to 200 rows, 2 to 200 columns, both numbers are even
- -10,000 <= sheet[r][c] <= 10,000`,note:`After folding, two places are left. On the first one lie 1, 3, 4 and 7, and that makes 15. On the second one lie 9, 2, 1 and 1, and that makes 13.`,hints:[`Take a real sheet of paper. On which square does the last square of the first row land?`,`If you fold to the side, column c meets the column that is just as far from the other end.`,`So row r meets row (rows - 1 - r), and column c meets column (columns - 1 - c). Go only through the upper left quarter.`],solution:`Folding is a mirror. If the sheet has w columns, column c lands on column w - 1 - c. If it has h rows, row r lands on row h - 1 - r. So the four squares of one place are (r, c), (r, w - 1 - c), (h - 1 - r, c) and (h - 1 - r, w - 1 - c). Go through the upper left quarter, add these four numbers, and remember the largest sum. The first sum must be the start value, because all sums can be negative. Time O(h × w), memory O(1).`,tests:{sig:`int largestStack(int[][] sheet)`,tests:[[[[[1,9,2,3],[4,1,1,7]]],`15`],[[[[1,2],[3,4]]],`10`],[[[[3,1,0,-2,-3,-3],[-3,-2,-3,0,3,1],[-3,-1,-1,1,2,-1],[3,-2,-3,3,-2,0]]],`3`],[[[[2,3,-2,0],[0,2,2,-3],[3,-2,0,0],[-3,0,0,-3]]],`2`],[[[[2,4,-1,0],[4,-2,-4,3],[0,1,-1,0],[2,1,-1,3]]],`7`],[[[[-5,3,-2,2,4,-5],[-4,3,4,-1,-5,0]]],`5`],[[[[0,4,1,-4,3,0],[0,-2,0,-4,0,-4]]],`5`],[[[[-4,6],[-3,6]]],`5`],[[[[5,-7,1,-2],[9,1,-10,-8],[-4,-9,-3,-9],[0,-8,6,-4]]],`-1`],[[[[5,-12,1,6,-7,6],[11,-10,-9,8,-9,4]]],`26`],[[[[9,-6,-7,15],[-11,-12,15,13]]],`26`]],seed:851,speed:`34427`},answers:{java:`import java.util.*;

class Solution {
    static int largestStack(int[][] sheet) {
        int h = sheet.length, w = sheet[0].length;
        int best = -1000000;
        for (int r = 0; r < h / 2; r++) {
            for (int c = 0; c < w / 2; c++) {
                int upper = sheet[r][c] + sheet[r][w - 1 - c];
                int lower = sheet[h - 1 - r][c] + sheet[h - 1 - r][w - 1 - c];
                best = Math.max(best, upper + lower);
            }
        }
        return best;
    }
}
`,pseudo:`function largestStack(sheet)
    h = length(sheet)
    w = length(sheet[0])
    best = -1000000
    for r from 0 to floor(h / 2) - 1
        for c from 0 to floor(w / 2) - 1
            upper = sheet[r][c] + sheet[r][w - 1 - c]
            lower = sheet[h - 1 - r][c] + sheet[h - 1 - r][w - 1 - c]
            best = max(best, upper + lower)
    return best`,python:`from prelude import *


def largest_stack(sheet):
    h = len(sheet)
    w = len(sheet[0])
    best = -1000000
    for r in range((h // 2)):
        for c in range((w // 2)):
            upper = sheet[r][c] + sheet[r][w - 1 - c]
            lower = sheet[h - 1 - r][c] + sheet[h - 1 - r][w - 1 - c]
            best = max(best, upper + lower)
    return best
`,cpp:`int largestStack(vector<vector<int>>& sheet) {
    int h = (int) sheet.size(), w = (int) sheet[0].size();
    int best = -1000000;
    for (int r = 0; r < h / 2; r++) {
        for (int c = 0; c < w / 2; c++) {
            int upper = sheet[r][c] + sheet[r][w - 1 - c];
            int lower = sheet[h - 1 - r][c] + sheet[h - 1 - r][w - 1 - c];
            best = max(best, upper + lower);
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestStack(int[][] sheet) {
        int h = sheet.Length, w = sheet[0].Length;
        int best = -1000000;
        for (int r = 0; r < h / 2; r++) {
            for (int c = 0; c < w / 2; c++) {
                int upper = sheet[r][c] + sheet[r][w - 1 - c];
                int lower = sheet[h - 1 - r][c] + sheet[h - 1 - r][w - 1 - c];
                best = Math.Max(best, upper + lower);
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int largestStack(int** sheet, int sheetSize, int* sheetColSize) {
    int h = sheetSize, w = sheetColSize[0];
    int best = -1000000;
    for (int r = 0; r < h / 2; r++) {
        for (int c = 0; c < w / 2; c++) {
            int upper = sheet[r][c] + sheet[r][w - 1 - c];
            int lower = sheet[h - 1 - r][c] + sheet[h - 1 - r][w - 1 - c];
            best = max(best, upper + lower);
        }
    }
    return best;
}
`}},n1852:{question:"A square floor has `n` rows and `n` columns of tiles. A crane can turn the whole floor. The text `turns` says what it does, one letter after the other:\n- R: a quarter turn to the right\n- L: a quarter turn to the left\n- M: a mirror, so that left and right change places\n- T: top and bottom change places\nBefore this, a red tile is in row `r` and column `c`. Return its new row and column. The floor can be so large that you can’t store it.",limits:`- 1 <= n <= 1,000,000,000, 0 <= r, c < n
- 1 to 100,000 letters`,note:`After the turn to the right, the tile is in row 1 and column 3. The mirror brings it to column 0.`,hints:[`Don’t think of the whole floor. Follow only the red tile.`,`Draw a small square and turn it to the right. The first row becomes the last column. What happens to (r, c)?`,`Right: the new row is c, and the new column is n - 1 - r. Find the other three rules in the same way.`],solution:`We follow only one tile. For each letter, there is a small rule. R: (r, c) becomes (c, n - 1 - r). L: (r, c) becomes (n - 1 - c, r). M: the column becomes n - 1 - c. T: the row becomes n - 1 - r. Save the old row before you write the new one, or the second line works with a wrong value. If you are not sure about a rule, test it with a corner: with R, the upper left corner (0, 0) must go to the upper right corner (0, n - 1). Time O(number of letters), memory O(1).`,tests:{sig:`int[] whereIsIt(int n, String turns, int r, int c)`,tests:[[[4,`RM`,0,1],`[1,0]`],[[3,`T`,0,0],`[2,0]`],[[4,`MLM`,2,2],`[2,1]`],[[6,`MLRR`,1,3],`[2,4]`],[[4,`TTTTT`,1,1],`[2,1]`],[[5,`MRLM`,2,2],`[2,2]`],[[3,`MMLRRTM`,0,0],`[2,0]`],[[2,`LTRT`,1,1],`[0,0]`],[[4,`RML`,1,1],`[2,1]`],[[6,`L`,0,0],`[5,0]`],[[2,`LR`,0,1],`[0,1]`]],seed:852,speed:`[921343599,373656138]`},answers:{java:`import java.util.*;

class Solution {
    static int[] whereIsIt(int n, String turns, int r, int c) {
        int row = r, col = c;
        for (int i = 0; i < turns.length(); i++) {
            char turn = turns.charAt(i);
            int old = row;
            if (turn == 'R') {
                row = col;
                col = n - 1 - old;
            } else if (turn == 'L') {
                row = n - 1 - col;
                col = old;
            } else if (turn == 'M') {
                col = n - 1 - col;
            } else {
                row = n - 1 - row;
            }
        }
        int[] place = new int[2];
        place[0] = row;
        place[1] = col;
        return place;
    }
}
`,pseudo:`function whereIsIt(n, turns, r, c)
    row = r
    col = c
    for i from 0 to length(turns) - 1
        turn = turns[i]
        old = row
        if turn == 'R'
            row = col
            col = n - 1 - old
        else if turn == 'L'
            row = n - 1 - col
            col = old
        else if turn == 'M'
            col = n - 1 - col
        else
            row = n - 1 - row
    place = new array of 2 times 0
    place[0] = row
    place[1] = col
    return place`,python:`from prelude import *


def where_is_it(n, turns, r, c):
    row = r
    col = c
    for i in range(len(turns)):
        turn = turns[i]
        old = row
        if turn == "R":
            row = col
            col = n - 1 - old
        elif turn == "L":
            row = n - 1 - col
            col = old
        elif turn == "M":
            col = n - 1 - col
        else:
            row = n - 1 - row
    place = [0] * 2
    place[0] = row
    place[1] = col
    return place
`,cpp:`vector<int> whereIsIt(int n, string turns, int r, int c) {
    int row = r, col = c;
    for (int i = 0; i < (int) turns.size(); i++) {
        char turn = turns[i];
        int old = row;
        if (turn == 'R') {
            row = col;
            col = n - 1 - old;
        } else if (turn == 'L') {
            row = n - 1 - col;
            col = old;
        } else if (turn == 'M') {
            col = n - 1 - col;
        } else {
            row = n - 1 - row;
        }
    }
    vector<int> place(2);
    place[0] = row;
    place[1] = col;
    return place;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] WhereIsIt(int n, string turns, int r, int c) {
        int row = r, col = c;
        for (int i = 0; i < turns.Length; i++) {
            char turn = turns[i];
            int old = row;
            if (turn == 'R') {
                row = col;
                col = n - 1 - old;
            } else if (turn == 'L') {
                row = n - 1 - col;
                col = old;
            } else if (turn == 'M') {
                col = n - 1 - col;
            } else {
                row = n - 1 - row;
            }
        }
        int[] place = new int[2];
        place[0] = row;
        place[1] = col;
        return place;
    }
}
`,c:`int* whereIsIt(int n, char* turns, int r, int c, int* returnSize) {
    int row = r, col = c;
    for (int i = 0; i < (int) strlen(turns); i++) {
        char turn = turns[i];
        int old = row;
        if (turn == 'R') {
            row = col;
            col = n - 1 - old;
        } else if (turn == 'L') {
            row = n - 1 - col;
            col = old;
        } else if (turn == 'M') {
            col = n - 1 - col;
        } else {
            row = n - 1 - row;
        }
    }
    int* place = calloc(2, sizeof(int));
    place[0] = row;
    place[1] = col;
    *returnSize = 2;
    return place;
}
`}},n1853:{question:"A robot mows a garden. It begins in the upper left corner and drives to the right. It goes around the garden along the edge, then around the part that is left, and so on, until it is in the middle. It always turns to the right.\nFor the square in row r and column c, it needs `grass[r][c]` units of power. The battery has `power` units. As soon as the battery is too weak for the next square, the robot stops for good.\nReturn the number of squares that it mows.",limits:`- 1 to 200 rows, 1 to 200 columns
- 1 <= grass[r][c] <= 1,000, 0 <= power <= 100,000,000`,note:`The robot mows 2, 1, 3, 1 and 2. That makes 9 units. For the next square it needs 2, but only 1 is left.`,hints:[`Which way does the robot take? Write the order of the squares for a garden with 3 rows and 4 columns.`,`Use four borders: top, bottom, left and right. After each side, one border moves in.`,`Be careful if only one row or one column is left: don’t mow it two times.`],solution:`Keep four borders: top, bottom, left and right. One round has four sides: the top row to the right, the right column down, the bottom row to the left, and the left column up. After each side, move its border one step in. Before the bottom row and the left column, check that such a row or column is still there. At each square, compare its price with the rest of the battery. If it is too expensive, return the number of squares. Each square is visited at most once, so the time is O(rows × columns), and the memory is O(1).`,tests:{sig:`int mownSquares(int[][] grass, int power)`,tests:[[[[[2,1,3],[4,9,1],[1,2,2]],10],`5`],[[[[1,1],[1,1]],100],`4`],[[[[5,5,1]],1],`0`],[[[[4,2]],2],`0`],[[[[5,5,2,3],[4,2,5,2],[3,1,1,3]],41],`12`],[[[[4,2,5],[2,3,3]],8],`2`],[[[[3,1]],7],`2`],[[[[5,2],[5,1],[4,3],[1,1]],7],`2`],[[[[2],[5],[4]],4],`1`],[[[[4,3]],1],`0`],[[[[4,3,3],[2,5,5],[5,2,2],[3,2,1]],5],`1`]],seed:853,speed:`29999`},answers:{java:`import java.util.*;

class Solution {
    static int mownSquares(int[][] grass, int power) {
        int top = 0, bottom = grass.length - 1, left = 0, right = grass[0].length - 1;
        int count = 0, rest = power;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) {
                if (grass[top][c] > rest) return count;
                rest -= grass[top][c];
                count++;
            }
            top++;
            for (int r = top; r <= bottom; r++) {
                if (grass[r][right] > rest) return count;
                rest -= grass[r][right];
                count++;
            }
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) {
                    if (grass[bottom][c] > rest) return count;
                    rest -= grass[bottom][c];
                    count++;
                }
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) {
                    if (grass[r][left] > rest) return count;
                    rest -= grass[r][left];
                    count++;
                }
                left++;
            }
        }
        return count;
    }
}
`,pseudo:`function mownSquares(grass, power)
    top = 0
    bottom = length(grass) - 1
    left = 0
    right = length(grass[0]) - 1
    count = 0
    rest = power
    while top <= bottom and left <= right
        for c from left to right
            if grass[top][c] > rest
                return count
            rest = rest - grass[top][c]
            count = count + 1
        top = top + 1
        for r from top to bottom
            if grass[r][right] > rest
                return count
            rest = rest - grass[r][right]
            count = count + 1
        right = right - 1
        if top <= bottom
            for c from right down to left
                if grass[bottom][c] > rest
                    return count
                rest = rest - grass[bottom][c]
                count = count + 1
            bottom = bottom - 1
        if left <= right
            for r from bottom down to top
                if grass[r][left] > rest
                    return count
                rest = rest - grass[r][left]
                count = count + 1
            left = left + 1
    return count`,python:`from prelude import *


def mown_squares(grass, power):
    top = 0
    bottom = len(grass) - 1
    left = 0
    right = len(grass[0]) - 1
    count = 0
    rest = power
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            if grass[top][c] > rest:
                return count
            rest -= grass[top][c]
            count += 1
        top += 1
        for r in range(top, bottom + 1):
            if grass[r][right] > rest:
                return count
            rest -= grass[r][right]
            count += 1
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                if grass[bottom][c] > rest:
                    return count
                rest -= grass[bottom][c]
                count += 1
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                if grass[r][left] > rest:
                    return count
                rest -= grass[r][left]
                count += 1
            left += 1
    return count
`,cpp:`int mownSquares(vector<vector<int>>& grass, int power) {
    int top = 0, bottom = (int) grass.size() - 1, left = 0, right = (int) grass[0].size() - 1;
    int count = 0, rest = power;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {
            if (grass[top][c] > rest) return count;
            rest -= grass[top][c];
            count++;
        }
        top++;
        for (int r = top; r <= bottom; r++) {
            if (grass[r][right] > rest) return count;
            rest -= grass[r][right];
            count++;
        }
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) {
                if (grass[bottom][c] > rest) return count;
                rest -= grass[bottom][c];
                count++;
            }
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) {
                if (grass[r][left] > rest) return count;
                rest -= grass[r][left];
                count++;
            }
            left++;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MownSquares(int[][] grass, int power) {
        int top = 0, bottom = grass.Length - 1, left = 0, right = grass[0].Length - 1;
        int count = 0, rest = power;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) {
                if (grass[top][c] > rest) return count;
                rest -= grass[top][c];
                count++;
            }
            top++;
            for (int r = top; r <= bottom; r++) {
                if (grass[r][right] > rest) return count;
                rest -= grass[r][right];
                count++;
            }
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) {
                    if (grass[bottom][c] > rest) return count;
                    rest -= grass[bottom][c];
                    count++;
                }
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) {
                    if (grass[r][left] > rest) return count;
                    rest -= grass[r][left];
                    count++;
                }
                left++;
            }
        }
        return count;
    }
}
`,c:`int mownSquares(int** grass, int grassSize, int* grassColSize, int power) {
    int top = 0, bottom = grassSize - 1, left = 0, right = grassColSize[0] - 1;
    int count = 0, rest = power;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {
            if (grass[top][c] > rest) return count;
            rest -= grass[top][c];
            count++;
        }
        top++;
        for (int r = top; r <= bottom; r++) {
            if (grass[r][right] > rest) return count;
            rest -= grass[r][right];
            count++;
        }
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) {
                if (grass[bottom][c] > rest) return count;
                rest -= grass[bottom][c];
                count++;
            }
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) {
                if (grass[r][left] > rest) return count;
                rest -= grass[r][left];
                count++;
            }
            left++;
        }
    }
    return count;
}
`}},n1854:{question:`You have a square stamp. Each small square of it is black (1) or white (0). On a wall, you look for its prints. Somebody may have turned the stamp before printing: not at all, or by one, two or three quarter turns. The stamp was never mirrored.
Return the number of places on the wall where a part of the wall looks exactly like the stamp in one of its four positions. Such places may overlap. Each place counts once.`,limits:`- The wall has 1 to 200 rows and 1 to 200 columns
- The stamp has 1 to 5 rows, and as many columns
- All numbers are 0 or 1`,note:`The stamp has one white square. You find it at three of the four places: in the upper left, in the lower left, and in the lower right. In the upper right, two squares are white.`,hints:[`Write a small function that turns a square by a quarter.`,`Then you have four stamps. Compare each one with each place on the wall.`,`If two of the four stamps are equal, one place could count two times. So count the place, and then stop looking there.`],solution:`Make the four positions of the stamp: turn it by a quarter, three times. For a turn to the right, the square (r, c) goes to (c, k - 1 - r). Then go through all places where the stamp fits on the wall. Compare the place with each of the four stamps. As soon as one is equal, count the place and go to the next one, because a stamp that looks the same after a turn must not count two times. With a stamp of k rows, the time is O(h × w × k²), and the memory is O(k²).`,tests:{sig:`int countPrints(int[][] wall, int[][] stamp)`,tests:[[[[[1,0,0],[1,1,1],[0,1,0]],[[1,0],[1,1]]],`3`],[[[[0,0],[0,0]],[[1]]],`0`],[[[[1,0,0,0],[1,1,1,0],[0,1,0,1],[1,1,1,1],[1,0,1,0]],[[1,0],[0,0]]],`1`],[[[[0,0,0,1],[1,0,0,0]],[[0]]],`6`],[[[[0,1,1,1,0]],[[1,1],[1,0]]],`0`],[[[[0,0],[1,0]],[[1,0],[0,1]]],`0`],[[[[0,0,1],[1,0,1],[1,0,1],[1,0,1]],[[1,0],[1,0]]],`5`],[[[[0,1,0,1,0]],[[1]]],`2`],[[[[1,1,1,1,1],[0,1,1,0,1],[1,0,0,1,1],[1,0,1,1,1]],[[0]]],`5`],[[[[1,1,1]],[[1,0],[0,0]]],`0`],[[[[0,0,1,1,0]],[[0,1],[0,0]]],`0`]],seed:854,speed:`289`},answers:{java:`import java.util.*;

class Solution {
    static int countPrints(int[][] wall, int[][] stamp) {
        int k = stamp.length, h = wall.length, w = wall[0].length;
        int[][] found = new int[h][w];
        int[][] now = stamp;
        for (int turn = 0; turn < 4; turn++) {
            for (int top = 0; top + k <= h; top++) {
                for (int left = 0; left + k <= w; left++) {
                    if (fits(wall, now, k, top, left)) found[top][left] = 1;
                }
            }
            int[][] next = new int[k][k];
            for (int r = 0; r < k; r++) {
                for (int c = 0; c < k; c++) next[c][k - 1 - r] = now[r][c];
            }
            now = next;
        }
        int count = 0;
        for (int r = 0; r < h; r++) {
            for (int c = 0; c < w; c++) count += found[r][c];
        }
        return count;
    }
    static boolean fits(int[][] wall, int[][] stamp, int k, int top, int left) {
        for (int r = 0; r < k; r++) {
            for (int c = 0; c < k; c++) {
                if (wall[top + r][left + c] != stamp[r][c]) return false;
            }
        }
        return true;
    }
}
`,pseudo:`function countPrints(wall, stamp)
    k = length(stamp)
    h = length(wall)
    w = length(wall[0])
    found = new table of h by w, all 0
    now = stamp
    repeat 4 times
        top = 0
        while top + k <= h
            left = 0
            while left + k <= w
                if fits(wall, now, k, top, left)
                    found[top][left] = 1
                left = left + 1
            top = top + 1
        next = new table of k by k, all 0
        for r from 0 to k - 1
            for c from 0 to k - 1
                next[c][k - 1 - r] = now[r][c]
        now = next
    count = 0
    for r from 0 to h - 1
        for c from 0 to w - 1
            count = count + found[r][c]
    return count

function fits(wall, stamp, k, top, left)
    for r from 0 to k - 1
        for c from 0 to k - 1
            if wall[top + r][left + c] != stamp[r][c]
                return false
    return true`,python:`from prelude import *


def count_prints(wall, stamp):
    k = len(stamp)
    h = len(wall)
    w = len(wall[0])
    found = [[0] * w for _ in range(h)]
    now = stamp
    for _ in range(4):
        top = 0
        while top + k <= h:
            left = 0
            while left + k <= w:
                if fits(wall, now, k, top, left):
                    found[top][left] = 1
                left += 1
            top += 1
        next_ = [[0] * k for _ in range(k)]
        for r in range(k):
            for c in range(k):
                next_[c][k - 1 - r] = now[r][c]
        now = next_
    count = 0
    for r in range(h):
        for c in range(w):
            count += found[r][c]
    return count


def fits(wall, stamp, k, top, left):
    for r in range(k):
        for c in range(k):
            if wall[top + r][left + c] != stamp[r][c]:
                return False
    return True
`,cpp:`bool fits(vector<vector<int>>& wall, vector<vector<int>>& stamp, int k, int top, int left) {
    for (int r = 0; r < k; r++) {
        for (int c = 0; c < k; c++) {
            if (wall[top + r][left + c] != stamp[r][c]) return false;
        }
    }
    return true;
}

int countPrints(vector<vector<int>>& wall, vector<vector<int>>& stamp) {
    int k = (int) stamp.size(), h = (int) wall.size(), w = (int) wall[0].size();
    vector<vector<int>> found(h, vector<int>(w));
    vector<vector<int>> now = stamp;
    for (int turn = 0; turn < 4; turn++) {
        for (int top = 0; top + k <= h; top++) {
            for (int left = 0; left + k <= w; left++) {
                if (fits(wall, now, k, top, left)) found[top][left] = 1;
            }
        }
        vector<vector<int>> next(k, vector<int>(k));
        for (int r = 0; r < k; r++) {
            for (int c = 0; c < k; c++) next[c][k - 1 - r] = now[r][c];
        }
        now = next;
    }
    int count = 0;
    for (int r = 0; r < h; r++) {
        for (int c = 0; c < w; c++) count += found[r][c];
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CountPrints(int[][] wall, int[][] stamp) {
        int k = stamp.Length, h = wall.Length, w = wall[0].Length;
        int[][] found = Enumerable.Range(0, h).Select(_ => new int[w]).ToArray();
        int[][] now = stamp;
        for (int turn = 0; turn < 4; turn++) {
            for (int top = 0; top + k <= h; top++) {
                for (int left = 0; left + k <= w; left++) {
                    if (Fits(wall, now, k, top, left)) found[top][left] = 1;
                }
            }
            int[][] next = Enumerable.Range(0, k).Select(_ => new int[k]).ToArray();
            for (int r = 0; r < k; r++) {
                for (int c = 0; c < k; c++) next[c][k - 1 - r] = now[r][c];
            }
            now = next;
        }
        int count = 0;
        for (int r = 0; r < h; r++) {
            for (int c = 0; c < w; c++) count += found[r][c];
        }
        return count;
    }

    static bool Fits(int[][] wall, int[][] stamp, int k, int top, int left) {
        for (int r = 0; r < k; r++) {
            for (int c = 0; c < k; c++) {
                if (wall[top + r][left + c] != stamp[r][c]) return false;
            }
        }
        return true;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static bool fits(int** wall, int** stamp, int k, int top, int left) {
    for (int r = 0; r < k; r++) {
        for (int c = 0; c < k; c++) {
            if (wall[top + r][left + c] != stamp[r][c]) return false;
        }
    }
    return true;
}

int countPrints(int** wall, int wallSize, int* wallColSize, int** stamp, int stampSize, int* stampColSize) {
    int k = stampSize, h = wallSize, w = wallColSize[0];
    int** found = grid_int(h, w);
    int** now = stamp;
    for (int turn = 0; turn < 4; turn++) {
        for (int top = 0; top + k <= h; top++) {
            for (int left = 0; left + k <= w; left++) {
                if (fits(wall, now, k, top, left)) found[top][left] = 1;
            }
        }
        int** next = grid_int(k, k);
        for (int r = 0; r < k; r++) {
            for (int c = 0; c < k; c++) next[c][k - 1 - r] = now[r][c];
        }
        now = next;
    }
    int count = 0;
    for (int r = 0; r < h; r++) {
        for (int c = 0; c < w; c++) count += found[r][c];
    }
    return count;
}
`}}};export{e as default};