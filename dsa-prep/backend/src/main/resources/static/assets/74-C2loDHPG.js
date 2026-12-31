var e={n1741:{question:"A garden is a grid. In `garden[r][c]` stands the number of coins on this field, and -1 is a hedge that you can’t enter. You begin in the upper left corner and walk to the lower right corner. You can go only right or down, and you collect all coins on your way. Both corners have no hedge.\nReturn the largest number of coins, or -1 if there is no way.",limits:`- 1 to 300 rows and columns, -1 <= garden[r][c] <= 100`,note:`Down, down, right and right gives 0 + 2 + 5 + 9 + 0 = 16. The way over the top gives only 0 + 3 + 1 + 4 + 0 = 8.`,hints:[`From which two fields can you come to a field?`,`From above and from the left. Take the one with more coins. But one or both may not be reachable.`,`Go row by row. Write -1 for each field that you can’t reach.`],solution:`Let best(r, c) be the most coins when you arrive on this field. You came from above or from the left, so take the larger one of both and add the coins of this field. A hedge gets -1, and also a field for which both neighbours before it have -1. If you go row by row, both results are always there already. The start has only its own coins. The answer is the value of the last field. For a grid with F fields, the time and the memory are O(F).`,tests:{sig:`int mostCoins(int[][] garden)`,tests:[[[[[0,3,1],[2,-1,4],[5,9,0]]],`16`],[[[[1,-1],[-1,1]]],`-1`],[[[[1],[8],[-1],[2]]],`-1`],[[[[1,-1,2]]],`-1`],[[[[1,1,6,8],[4,4,6,4],[-1,1,-1,2]]],`22`],[[[[1,6,6,5,9],[-1,9,5,-1,6],[2,3,8,0,2]]],`35`],[[[[1,8,4,3,6],[3,-1,-1,8,2]]],`26`],[[[[1,-1,3,-1,1],[-1,4,2,-1,2]]],`-1`],[[[[1,9],[5,-1],[1,2]]],`9`],[[[[1,4],[0,2]]],`7`],[[[[1,0,2]]],`3`]],seed:741,speed:`34769`},answers:{java:`import java.util.*;

class Solution {
    static int mostCoins(int[][] garden) {
        int rows = garden.length, cols = garden[0].length;
        int[][] best = new int[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int before = -1;
                if (r == 0 && c == 0) before = 0;
                if (r > 0) before = Math.max(before, best[r - 1][c]);
                if (c > 0) before = Math.max(before, best[r][c - 1]);
                if (garden[r][c] < 0 || before < 0) best[r][c] = -1;
                else best[r][c] = before + garden[r][c];
            }
        }
        return best[rows - 1][cols - 1];
    }
}
`,pseudo:`function mostCoins(garden)
    rows = length(garden)
    cols = length(garden[0])
    best = new table of rows by cols, all 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            before = -1
            if r == 0 and c == 0
                before = 0
            if r > 0
                before = max(before, best[r - 1][c])
            if c > 0
                before = max(before, best[r][c - 1])
            if garden[r][c] < 0 or before < 0
                best[r][c] = -1
            else
                best[r][c] = before + garden[r][c]
    return best[rows - 1][cols - 1]`,python:`from prelude import *


def most_coins(garden):
    rows = len(garden)
    cols = len(garden[0])
    best = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            before = -1
            if r == 0 and c == 0:
                before = 0
            if r > 0:
                before = max(before, best[r - 1][c])
            if c > 0:
                before = max(before, best[r][c - 1])
            if garden[r][c] < 0 or before < 0:
                best[r][c] = -1
            else:
                best[r][c] = before + garden[r][c]
    return best[rows - 1][cols - 1]
`,cpp:`int mostCoins(vector<vector<int>>& garden) {
    int rows = (int) garden.size(), cols = (int) garden[0].size();
    vector<vector<int>> best(rows, vector<int>(cols));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int before = -1;
            if (r == 0 && c == 0) before = 0;
            if (r > 0) before = max(before, best[r - 1][c]);
            if (c > 0) before = max(before, best[r][c - 1]);
            if (garden[r][c] < 0 || before < 0) best[r][c] = -1;
            else best[r][c] = before + garden[r][c];
        }
    }
    return best[rows - 1][cols - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostCoins(int[][] garden) {
        int rows = garden.Length, cols = garden[0].Length;
        int[][] best = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int before = -1;
                if (r == 0 && c == 0) before = 0;
                if (r > 0) before = Math.Max(before, best[r - 1][c]);
                if (c > 0) before = Math.Max(before, best[r][c - 1]);
                if (garden[r][c] < 0 || before < 0) best[r][c] = -1;
                else best[r][c] = before + garden[r][c];
            }
        }
        return best[rows - 1][cols - 1];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int mostCoins(int** garden, int gardenSize, int* gardenColSize) {
    int rows = gardenSize, cols = gardenColSize[0];
    int** best = grid_int(rows, cols);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int before = -1;
            if (r == 0 && c == 0) before = 0;
            if (r > 0) before = max(before, best[r - 1][c]);
            if (c > 0) before = max(before, best[r][c - 1]);
            if (garden[r][c] < 0 || before < 0) best[r][c] = -1;
            else best[r][c] = before + garden[r][c];
        }
    }
    return best[rows - 1][cols - 1];
}
`}},n1742:{question:"A robot drives over a field from the upper left to the lower right corner. It can go only right or down. On each cell it needs `time[r][c]` seconds, also on the first and the last one. Each time that it changes its direction, from right to down or from down to right, it needs `turn` more seconds. The first direction costs nothing.\nReturn the smallest number of seconds.",limits:`- 1 to 300 rows and columns, 0 <= time[r][c] <= 100
- 0 <= turn <= 1,000`,note:`The way over all ones goes right, down, down, right. It needs 5 seconds and has two turns: 5 + 10 = 15. A way with only one turn goes over the corner and needs 21 seconds and 5 more for the turn, so 26.`,hints:[`Is one number for each cell enough? What do you have to know about the way to this cell?`,`The last direction. So keep two numbers for each cell: arrived from the left, and arrived from above.`,`If you arrive from the left, the step before was also to the right, or it was down and you have to add the turn.`],solution:`For each cell, keep two results: the smallest time if the last step was to the right, and the smallest time if the last step was down. To arrive with a step to the right, look at the left neighbour: either its last step was to the right too, or it was down, and then a turn is added. Take the smaller one and add the time of this cell. It is the same for steps down, with the neighbour above. In the first cell, both results are its own time, so the first direction is free. The answer is the smaller result of the last cell. For F cells, the time and the memory are O(F).`,tests:{sig:`int fastest(int[][] time, int turn)`,tests:[[[[[1,1,9],[9,1,9],[9,1,1]],5],`15`],[[[[4]],3],`4`],[[[[0,6,3],[0,2,3],[5,5,2]],3],`13`],[[[[5,6],[4,2],[6,8],[6,8]],0],`27`],[[[[4,7,8,4],[8,7,9,2],[7,6,2,3],[1,4,9,8]],3],`39`],[[[[2,7,0,9],[6,5,6,3],[0,1,5,9],[9,5,8,9]],5],`42`],[[[[1,1]],4],`2`],[[[[9,1,5,0]],0],`15`],[[[[4,0],[9,5],[5,8]],6],`23`],[[[[8,1,6],[7,9,5],[7,0,2],[4,3,7]],2],`31`],[[[[8,8,0,0],[6,2,6,4]],3],`23`]],seed:742,speed:`17806`},answers:{java:`import java.util.*;

class Solution {
    static int fastest(int[][] time, int turn) {
        int rows = time.length, cols = time[0].length, none = 1000000000;
        int[][] right = new int[rows][cols];
        int[][] down = new int[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                right[r][c] = none;
                down[r][c] = none;
                if (r == 0 && c == 0) {
                    right[r][c] = time[r][c];
                    down[r][c] = time[r][c];
                }
                if (c > 0) right[r][c] = Math.min(right[r][c - 1], down[r][c - 1] + turn) + time[r][c];
                if (r > 0) down[r][c] = Math.min(down[r - 1][c], right[r - 1][c] + turn) + time[r][c];
            }
        }
        return Math.min(right[rows - 1][cols - 1], down[rows - 1][cols - 1]);
    }
}
`,pseudo:`function fastest(time, turn)
    rows = length(time)
    cols = length(time[0])
    none = 1000000000
    right = new table of rows by cols, all 0
    down = new table of rows by cols, all 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            right[r][c] = none
            down[r][c] = none
            if r == 0 and c == 0
                right[r][c] = time[r][c]
                down[r][c] = time[r][c]
            if c > 0
                right[r][c] = min(right[r][c - 1], down[r][c - 1] + turn) + time[r][c]
            if r > 0
                down[r][c] = min(down[r - 1][c], right[r - 1][c] + turn) + time[r][c]
    return min(right[rows - 1][cols - 1], down[rows - 1][cols - 1])`,python:`from prelude import *


def fastest(time, turn):
    rows = len(time)
    cols = len(time[0])
    None_ = 1000000000
    right = [[0] * cols for _ in range(rows)]
    down = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            right[r][c] = None_
            down[r][c] = None_
            if r == 0 and c == 0:
                right[r][c] = time[r][c]
                down[r][c] = time[r][c]
            if c > 0:
                right[r][c] = min(right[r][c - 1], down[r][c - 1] + turn) + time[r][c]
            if r > 0:
                down[r][c] = min(down[r - 1][c], right[r - 1][c] + turn) + time[r][c]
    return min(right[rows - 1][cols - 1], down[rows - 1][cols - 1])
`,cpp:`int fastest(vector<vector<int>>& time, int turn) {
    int rows = (int) time.size(), cols = (int) time[0].size(), none = 1000000000;
    vector<vector<int>> right(rows, vector<int>(cols));
    vector<vector<int>> down(rows, vector<int>(cols));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            right[r][c] = none;
            down[r][c] = none;
            if (r == 0 && c == 0) {
                right[r][c] = time[r][c];
                down[r][c] = time[r][c];
            }
            if (c > 0) right[r][c] = min(right[r][c - 1], down[r][c - 1] + turn) + time[r][c];
            if (r > 0) down[r][c] = min(down[r - 1][c], right[r - 1][c] + turn) + time[r][c];
        }
    }
    return min(right[rows - 1][cols - 1], down[rows - 1][cols - 1]);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Fastest(int[][] time, int turn) {
        int rows = time.Length, cols = time[0].Length, none = 1000000000;
        int[][] right = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();
        int[][] down = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                right[r][c] = none;
                down[r][c] = none;
                if (r == 0 && c == 0) {
                    right[r][c] = time[r][c];
                    down[r][c] = time[r][c];
                }
                if (c > 0) right[r][c] = Math.Min(right[r][c - 1], down[r][c - 1] + turn) + time[r][c];
                if (r > 0) down[r][c] = Math.Min(down[r - 1][c], right[r - 1][c] + turn) + time[r][c];
            }
        }
        return Math.Min(right[rows - 1][cols - 1], down[rows - 1][cols - 1]);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int fastest(int** time, int timeSize, int* timeColSize, int turn) {
    int rows = timeSize, cols = timeColSize[0], none = 1000000000;
    int** right = grid_int(rows, cols);
    int** down = grid_int(rows, cols);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            right[r][c] = none;
            down[r][c] = none;
            if (r == 0 && c == 0) {
                right[r][c] = time[r][c];
                down[r][c] = time[r][c];
            }
            if (c > 0) right[r][c] = min(right[r][c - 1], down[r][c - 1] + turn) + time[r][c];
            if (r > 0) down[r][c] = min(down[r - 1][c], right[r - 1][c] + turn) + time[r][c];
        }
    }
    return min(right[rows - 1][cols - 1], down[rows - 1][cols - 1]);
}
`}},n1743:{question:`A wall is a grid of bricks: 1 is a brick, and 0 is a hole. A staircase of the size s has s rows: the first row has 1 brick, the next one has 2, and so on, until the last one has s bricks. All rows end in the same column on the right side, so the staircase goes up from left to right.
Return the size of the largest staircase that you can find in the wall without a hole. Return 0 if there is no brick at all.`,limits:`- 1 to 300 rows and columns`,note:`The staircase stands in the third column: 1 brick in the first row, 2 in the second one, and 3 in the third one.`,hints:[`Look at the lower right brick of a staircase. What stands above it and to the left of it?`,`If you take away this brick, you see two smaller staircases: one ends above it, and one ends on its left.`,`So let size(r, c) be the largest staircase with its lower right corner here. It is 1 more than the smaller one of these two.`],solution:`Let size(r, c) be the largest staircase whose lower right corner is on this cell. If there is a hole, it is 0. A staircase of size s consists of this corner, a staircase of size s - 1 that ends one cell above, and one of size s - 1 that ends one cell to the left. Together, these cover all bricks. So size(r, c) is 1 plus the smaller one of the values above and on the left. Outside of the wall, the value is 0. Go row by row and remember the largest value. For F cells, the time and the memory are O(F).`,tests:{sig:`int largestStaircase(int[][] wall)`,tests:[[[[[0,0,1,1],[0,1,1,0],[1,1,1,1]]],`3`],[[[[0]]],`0`],[[[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]]],`3`],[[[[1,1,1,1],[1,1,1,0],[0,0,1,1]]],`2`],[[[[1,1,1,1,1],[0,1,1,1,1],[1,1,1,1,0],[1,1,1,1,1],[1,1,1,0,1]]],`4`],[[[[1,0,1,1,1,1]]],`1`],[[[[1,0,1],[0,1,1],[1,0,1]]],`2`],[[[[1,1,1,1],[1,0,1,1],[1,1,1,1],[1,0,1,1]]],`3`],[[[[1,1,1,1,1,1],[1,0,1,0,0,0],[1,0,1,0,0,1],[1,1,1,1,1,0],[1,1,1,1,1,1],[0,1,1,1,1,1]]],`3`],[[[[1,1,1,1,1,0],[0,1,1,1,1,1],[1,1,1,1,1,1]]],`3`],[[[[1,0,1,1,1],[1,0,1,0,1]]],`1`]],seed:743,speed:`30`},answers:{java:`import java.util.*;

class Solution {
    static int largestStaircase(int[][] wall) {
        int rows = wall.length, cols = wall[0].length, largest = 0;
        int[][] size = new int[rows + 1][cols + 1];
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                if (wall[r - 1][c - 1] == 1) {
                    size[r][c] = 1 + Math.min(size[r - 1][c], size[r][c - 1]);
                    largest = Math.max(largest, size[r][c]);
                }
            }
        }
        return largest;
    }
}
`,pseudo:`function largestStaircase(wall)
    rows = length(wall)
    cols = length(wall[0])
    largest = 0
    size = new table of rows + 1 by cols + 1, all 0
    for r from 1 to rows
        for c from 1 to cols
            if wall[r - 1][c - 1] == 1
                size[r][c] = 1 + min(size[r - 1][c], size[r][c - 1])
                largest = max(largest, size[r][c])
    return largest`,python:`from prelude import *


def largest_staircase(wall):
    rows = len(wall)
    cols = len(wall[0])
    largest = 0
    size = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            if wall[r - 1][c - 1] == 1:
                size[r][c] = 1 + min(size[r - 1][c], size[r][c - 1])
                largest = max(largest, size[r][c])
    return largest
`,cpp:`int largestStaircase(vector<vector<int>>& wall) {
    int rows = (int) wall.size(), cols = (int) wall[0].size(), largest = 0;
    vector<vector<int>> size(rows + 1, vector<int>(cols + 1));
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            if (wall[r - 1][c - 1] == 1) {
                size[r][c] = 1 + min(size[r - 1][c], size[r][c - 1]);
                largest = max(largest, size[r][c]);
            }
        }
    }
    return largest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestStaircase(int[][] wall) {
        int rows = wall.Length, cols = wall[0].Length, largest = 0;
        int[][] size = Enumerable.Range(0, rows + 1).Select(_ => new int[cols + 1]).ToArray();
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                if (wall[r - 1][c - 1] == 1) {
                    size[r][c] = 1 + Math.Min(size[r - 1][c], size[r][c - 1]);
                    largest = Math.Max(largest, size[r][c]);
                }
            }
        }
        return largest;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int largestStaircase(int** wall, int wallSize, int* wallColSize) {
    int rows = wallSize, cols = wallColSize[0], largest = 0;
    int** size = grid_int(rows + 1, cols + 1);
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            if (wall[r - 1][c - 1] == 1) {
                size[r][c] = 1 + min(size[r - 1][c], size[r][c - 1]);
                largest = max(largest, size[r][c]);
            }
        }
    }
    return largest;
}
`}},n1744:{question:"An electric car drives through a city grid from the upper left to the lower right corner, only right or down. Its battery can hold `full` units, and it starts with a full battery. On each field that it enters, the battery changes by `change[r][c]`: a negative number uses energy, and a positive one loads the battery, but never to more than full. The number of the first field is not used. The battery must never fall below 0.\nReturn the most units that the car can have at the end, or -1 if it can’t arrive.",limits:`- 1 to 300 rows and columns, -1,000 <= change[r][c] <= 1,000
- 0 <= full <= 1,000,000`,note:`Right: 7 - 4 = 3. Down: 3 + 5 = 8, but only 7 fit. Right: 7 - 2 = 5. Down: 5 - 1 = 4.`,hints:[`If you can come to a field with 5 units or with 3 units, is it ever better to have 3?`,`No. So one number for each field is enough: the most units with which you can arrive.`,`Take the better one of above and left, and add the change. Above full, cut it. Below 0, this field can’t be reached.`],solution:`More energy is never worse, because everything that you can do with less is also possible with more. So for each field, only the largest possible number of units counts. Go row by row. Take the larger value from above and from the left, add the change of this field, and don’t go over full. If the result is below 0, or if no neighbour before it can be reached, write -1. The answer is the value of the last field. For F fields, the time and the memory are O(F).`,tests:{sig:`int mostEnergy(int[][] change, int full)`,tests:[[[[[0,-4,-3],[-6,5,-2],[2,-9,-1]],7],`4`],[[[[0,-5],[-5,0]],3],`-1`],[[[[4,-2,-3]],3],`-1`],[[[[-2,-4,-3,2,1]],10],`6`],[[[[-1,1]],11],`11`],[[[[-4],[-2],[-6]],6],`-1`],[[[[-3]],13],`13`],[[[[3,4,2,-4,0],[-2,-3,1,3,2],[-5,-3,-6,3,0],[-3,4,2,3,-3]],8],`5`],[[[[-5,0,1,-4],[-4,4,-5,-3]],9],`2`],[[[[3,-1]],8],`7`],[[[[-6,-3,-1],[-1,-4,0]],8],`4`]],seed:744,speed:`4676`},answers:{java:`import java.util.*;

class Solution {
    static int mostEnergy(int[][] change, int full) {
        int rows = change.length, cols = change[0].length;
        int[][] best = new int[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r == 0 && c == 0) {
                    best[r][c] = full;
                    continue;
                }
                int before = -1;
                if (r > 0) before = Math.max(before, best[r - 1][c]);
                if (c > 0) before = Math.max(before, best[r][c - 1]);
                best[r][c] = -1;
                if (before >= 0) best[r][c] = Math.max(-1, Math.min(full, before + change[r][c]));
            }
        }
        return best[rows - 1][cols - 1];
    }
}
`,pseudo:`function mostEnergy(change, full)
    rows = length(change)
    cols = length(change[0])
    best = new table of rows by cols, all 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            if r == 0 and c == 0
                best[r][c] = full
                continue
            before = -1
            if r > 0
                before = max(before, best[r - 1][c])
            if c > 0
                before = max(before, best[r][c - 1])
            best[r][c] = -1
            if before >= 0
                best[r][c] = max(-1, min(full, before + change[r][c]))
    return best[rows - 1][cols - 1]`,python:`from prelude import *


def most_energy(change, full):
    rows = len(change)
    cols = len(change[0])
    best = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                best[r][c] = full
                continue
            before = -1
            if r > 0:
                before = max(before, best[r - 1][c])
            if c > 0:
                before = max(before, best[r][c - 1])
            best[r][c] = -1
            if before >= 0:
                best[r][c] = max(-1, min(full, before + change[r][c]))
    return best[rows - 1][cols - 1]
`,cpp:`int mostEnergy(vector<vector<int>>& change, int full) {
    int rows = (int) change.size(), cols = (int) change[0].size();
    vector<vector<int>> best(rows, vector<int>(cols));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r == 0 && c == 0) {
                best[r][c] = full;
                continue;
            }
            int before = -1;
            if (r > 0) before = max(before, best[r - 1][c]);
            if (c > 0) before = max(before, best[r][c - 1]);
            best[r][c] = -1;
            if (before >= 0) best[r][c] = max(-1, min(full, before + change[r][c]));
        }
    }
    return best[rows - 1][cols - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostEnergy(int[][] change, int full) {
        int rows = change.Length, cols = change[0].Length;
        int[][] best = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r == 0 && c == 0) {
                    best[r][c] = full;
                    continue;
                }
                int before = -1;
                if (r > 0) before = Math.Max(before, best[r - 1][c]);
                if (c > 0) before = Math.Max(before, best[r][c - 1]);
                best[r][c] = -1;
                if (before >= 0) best[r][c] = Math.Max(-1, Math.Min(full, before + change[r][c]));
            }
        }
        return best[rows - 1][cols - 1];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int mostEnergy(int** change, int changeSize, int* changeColSize, int full) {
    int rows = changeSize, cols = changeColSize[0];
    int** best = grid_int(rows, cols);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r == 0 && c == 0) {
                best[r][c] = full;
                continue;
            }
            int before = -1;
            if (r > 0) before = max(before, best[r - 1][c]);
            if (c > 0) before = max(before, best[r][c - 1]);
            best[r][c] = -1;
            if (before >= 0) best[r][c] = max(-1, min(full, before + change[r][c]));
        }
    }
    return best[rows - 1][cols - 1];
}
`}}};export{e as default};