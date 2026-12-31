var e={n2191:{question:"Grandpa plays bingo. His card is a grid with different numbers. The numbers in `called` were called out so far, and he marks each one that is on his card.\nA line is a complete row or a complete column with only marked numbers. Return how many lines he has. Diagonals don’t count.",limits:`- 1 to 300 rows and 1 to 300 columns
- 1 <= number <= 1,000,000, and each number is called at most once`,note:`The row 9, 2, 15 is complete, and so is the column 4, 9, 8.`,hints:[`For each field, you must know quickly if its number was called.`,`Put all called numbers into a set.`,`Count for each row and for each column how many fields are marked. A line is complete if the count is as large as its length.`],solution:`Searching for each field in the list of called numbers would take a long time. So put the called numbers into a set first, and then each question takes O(1). Now walk through the card once. For each marked field, increase the counter of its row and the counter of its column. At the end, a row is complete if its counter is equal to the number of columns, and a column is complete if its counter is equal to the number of rows. On a card that is not square, it is easy to mix up these two. The time is O(rows × columns + called numbers), and the memory is O(rows + columns + called numbers).`,tests:{sig:`int bingoLines(int[][] card, int[] called)`,tests:[[[[[4,11,7],[9,2,15],[8,3,6]],[2,9,40,4,8,15]],`2`],[[[[5]],[6]],`0`],[[[[2,15,12,6],[17,16,14,5],[1,11,4,10],[19,9,8,13]],[12,6,17,5,11,4,10,19,8,99]],`0`],[[[[7,5,3],[1,8,9]],[7,3,1,8,9,99]],`3`],[[[[3],[6],[2]],[6,99]],`1`],[[[[5,6,10,4],[3,11,8,2]],[5,10,11,8,2,99]],`1`],[[[[5],[4]],[5,4,99]],`3`],[[[[1],[4]],[99]],`0`],[[[[1,9,11],[3,4,10],[6,12,5]],[1,9,3,10,5,99]],`0`],[[[[1,13,3,14],[5,7,4,10],[12,11,6,2]],[1,13,3,14,7,4,10,11,6,2,99]],`4`],[[[[2,6,4]],[4,99]],`1`]],seed:1191,speed:`3`},answers:{java:`import java.util.*;

class Solution {
    static int bingoLines(int[][] card, int[] called) {
        int rows = card.length, cols = card[0].length, lines = 0;
        Set<Integer> marked = new HashSet<>();
        for (int c : called) marked.add(c);
        int[] inRow = new int[rows], inCol = new int[cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (marked.contains(card[r][c])) {
                    inRow[r]++;
                    inCol[c]++;
                }
            }
        }
        for (int i : inRow) {
            if (i == cols) lines++;
        }
        for (int i : inCol) {
            if (i == rows) lines++;
        }
        return lines;
    }
}
`,pseudo:`function bingoLines(card, called)
    rows = length(card)
    cols = length(card[0])
    lines = 0
    marked = new set
    for each c in called
        marked.add(c)
    inRow = new array of rows times 0
    inCol = new array of cols times 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            if card[r][c] is in marked
                inRow[r] = inRow[r] + 1
                inCol[c] = inCol[c] + 1
    for each i in inRow
        if i == cols
            lines = lines + 1
    for each i in inCol
        if i == rows
            lines = lines + 1
    return lines`,python:`from prelude import *


def bingo_lines(card, called):
    rows = len(card)
    cols = len(card[0])
    lines = 0
    marked = set()
    for c in called:
        marked.add(c)
    in_row = [0] * rows
    in_col = [0] * cols
    for r in range(rows):
        for c in range(cols):
            if card[r][c] in marked:
                in_row[r] += 1
                in_col[c] += 1
    for i in in_row:
        if i == cols:
            lines += 1
    for i in in_col:
        if i == rows:
            lines += 1
    return lines
`,cpp:`int bingoLines(vector<vector<int>>& card, vector<int>& called) {
    int rows = (int) card.size(), cols = (int) card[0].size(), lines = 0;
    unordered_set<int> marked;
    for (int c : called) marked.insert(c);
    vector<int> inRow(rows), inCol(cols);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (marked.count(card[r][c])) {
                inRow[r]++;
                inCol[c]++;
            }
        }
    }
    for (int i : inRow) {
        if (i == cols) lines++;
    }
    for (int i : inCol) {
        if (i == rows) lines++;
    }
    return lines;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BingoLines(int[][] card, int[] called) {
        int rows = card.Length, cols = card[0].Length, lines = 0;
        HashSet<int> marked = new HashSet<int>();
        foreach (int c in called) marked.Add(c);
        int[] inRow = new int[rows], inCol = new int[cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (marked.Contains(card[r][c])) {
                    inRow[r]++;
                    inCol[c]++;
                }
            }
        }
        foreach (int i in inRow) {
            if (i == cols) lines++;
        }
        foreach (int i in inCol) {
            if (i == rows) lines++;
        }
        return lines;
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int bingoLines(int** card, int cardSize, int* cardColSize, int* called, int calledSize) {
    int rows = cardSize, cols = cardColSize[0], lines = 0;
    Map marked = {0};
    for (int j = 0; j < calledSize; j++) {
        int c = called[j];
        map_put(&marked, c, 1);
    }
    int* inRow = calloc(rows, sizeof(int));
    int* inCol = calloc(cols, sizeof(int));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (map_has(&marked, card[r][c])) {
                inRow[r]++;
                inCol[c]++;
            }
        }
    }
    for (int j = 0; j < rows; j++) {
        int i = inRow[j];
        if (i == cols) lines++;
    }
    for (int j = 0; j < cols; j++) {
        int i = inCol[j];
        if (i == rows) lines++;
    }
    return lines;
}
`}},n2192:{question:"A snail starts on the top left field of a garden, looks to the right, and eats all the leaves on each field that it visits. `garden[r][c]` is the number of leaves, and -1 means salt.\nThe snail goes straight on. When the next field is outside the garden or was already visited, it turns to the right. If there is no field to go to after that, it stops. When the next field has **salt**, it stops at once. Return how many leaves the snail eats. On the first field, there is never salt.",limits:`- 1 to 500 rows and 1 to 500 columns
- -1 <= leaves <= 1,000`,note:`The snail walks around the whole garden and eats 2 + 1 + 4 + 3 + 8 + 7 + 6 + 5 = 36 leaves. Then it turns and sees the salt in the middle.`,hints:[`Write the four directions in the right order: right, down, left, up. How do you turn to the right?`,`Go to the next direction in the list, and after the last one, begin again: (d + 1) % 4.`,`Mark the visited fields. If the field after one turn is not possible either, the walk is finished.`],solution:`Play the walk step by step. The four directions stand in a list in the order right, down, left, up, so turning to the right means going to the next one, with (d + 1) % 4. Before each step, look at the next field. If it is outside or visited, turn once and look again. In a spiral, one turn is always enough, and if the field is still not possible, everything around is visited, and the snail stops. If the field has salt, stop at once. For salt, the snail doesn’t turn, so this check comes after the turning. Mark each visited field, because the borders of the spiral get smaller and smaller. You could also keep four borders and move them inwards, but with the salt, the simple walk is clearer and has fewer places for mistakes. Each field is visited at most once, so the time is O(rows × columns), and the memory too, for the marks.`,tests:{sig:`int leavesEaten(int[][] garden)`,tests:[[[[[2,1,4],[5,-1,3],[6,7,8]]],`36`],[[[[3,-1],[9,9]]],`3`],[[[[4,6,7],[0,9,6],[-1,1,3],[8,4,0],[7,8,8]]],`57`],[[[[4,7],[6,-1]]],`11`],[[[[4,-1]]],`4`],[[[[4,5],[1,-1],[6,4]]],`9`],[[[[4,3,9,6],[9,5,8,4],[8,2,9,9],[3,5,5,4],[5,3,3,8]]],`112`],[[[[4,8,4,1],[9,6,4,0],[2,4,4,2],[1,9,4,0],[9,0,3,6]]],`80`],[[[[4,6,7],[9,2,8],[7,7,2],[6,0,4],[9,3,9]]],`83`],[[[[4,3],[-1,5],[5,2],[7,8],[8,6]]],`48`],[[[[4,2,9],[9,1,4],[5,-1,7]]],`26`]],seed:1192,speed:`124807027`},answers:{java:`import java.util.*;

class Solution {
    static int leavesEaten(int[][] garden) {
        int rows = garden.length, cols = garden[0].length, r = 0, c = 0, d = 0, sum = 0;
        int[] dr = {0, 1, 0, -1}, dc = {1, 0, -1, 0};
        boolean[][] seen = new boolean[rows][cols];
        while (true) {
            seen[r][c] = true;
            sum += garden[r][c];
            if (blocked(seen, r + dr[d], c + dc[d])) d = (d + 1) % 4;
            r += dr[d];
            c += dc[d];
            if (blocked(seen, r, c) || garden[r][c] < 0) return sum;
        }
    }

    static boolean blocked(boolean[][] seen, int r, int c) {
        return r < 0 || c < 0 || r >= seen.length || c >= seen[0].length || seen[r][c];
    }
}
`,pseudo:`function leavesEaten(garden)
    rows = length(garden)
    cols = length(garden[0])
    r = 0
    c = 0
    d = 0
    sum = 0
    dr = [0, 1, 0, -1]
    dc = [1, 0, -1, 0]
    seen = new table of rows by cols, all false
    while true
        seen[r][c] = true
        sum = sum + garden[r][c]
        if blocked(seen, r + dr[d], c + dc[d])
            d = (d + 1) % 4
        r = r + dr[d]
        c = c + dc[d]
        if blocked(seen, r, c) or garden[r][c] < 0
            return sum

function blocked(seen, r, c)
    return r < 0 or c < 0 or r >= length(seen) or c >= length(seen[0]) or seen[r][c]`,python:`from prelude import *


def leaves_eaten(garden):
    rows = len(garden)
    cols = len(garden[0])
    r = 0
    c = 0
    d = 0
    total = 0
    dr = [0, 1, 0, -1]
    dc = [1, 0, -1, 0]
    seen = [[False] * cols for _ in range(rows)]
    while True:
        seen[r][c] = True
        total += garden[r][c]
        if blocked(seen, r + dr[d], c + dc[d]):
            d = (d + 1) % 4
        r += dr[d]
        c += dc[d]
        if blocked(seen, r, c) or garden[r][c] < 0:
            return total


def blocked(seen, r, c):
    return r < 0 or c < 0 or r >= len(seen) or c >= len(seen[0]) or seen[r][c]
`,cpp:`bool blocked(vector<vector<bool>>& seen, int r, int c) {
    return r < 0 || c < 0 || r >= (int) seen.size() || c >= (int) seen[0].size() || seen[r][c];
}

int leavesEaten(vector<vector<int>>& garden) {
    int rows = (int) garden.size(), cols = (int) garden[0].size(), r = 0, c = 0, d = 0, sum = 0;
    vector<int> dr = {0, 1, 0, -1}, dc = {1, 0, -1, 0};
    vector<vector<bool>> seen(rows, vector<bool>(cols));
    while (true) {
        seen[r][c] = true;
        sum += garden[r][c];
        if (blocked(seen, r + dr[d], c + dc[d])) d = (d + 1) % 4;
        r += dr[d];
        c += dc[d];
        if (blocked(seen, r, c) || garden[r][c] < 0) return sum;
    }
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeavesEaten(int[][] garden) {
        int rows = garden.Length, cols = garden[0].Length, r = 0, c = 0, d = 0, sum = 0;
        int[] dr = {0, 1, 0, -1}, dc = {1, 0, -1, 0};
        bool[][] seen = Enumerable.Range(0, rows).Select(_ => new bool[cols]).ToArray();
        while (true) {
            seen[r][c] = true;
            sum += garden[r][c];
            if (Blocked(seen, r + dr[d], c + dc[d])) d = (d + 1) % 4;
            r += dr[d];
            c += dc[d];
            if (Blocked(seen, r, c) || garden[r][c] < 0) return sum;
        }
    }

    static bool Blocked(bool[][] seen, int r, int c) {
        return r < 0 || c < 0 || r >= seen.Length || c >= seen[0].Length || seen[r][c];
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

static bool blocked(bool** seen, int seenSize, int seenCols, int r, int c) {
    return r < 0 || c < 0 || r >= seenSize || c >= seenCols || seen[r][c];
}

int leavesEaten(int** garden, int gardenSize, int* gardenColSize) {
    int rows = gardenSize, cols = gardenColSize[0], r = 0, c = 0, d = 0, sum = 0;
    int dr[] = {0, 1, 0, -1};
    int dc[] = {1, 0, -1, 0};
    bool** seen = grid_bool(rows, cols);
    while (true) {
        seen[r][c] = true;
        sum += garden[r][c];
        if (blocked(seen, rows, cols, r + dr[d], c + dc[d])) d = (d + 1) % 4;
        r += dr[d];
        c += dc[d];
        if (blocked(seen, rows, cols, r, c) || garden[r][c] < 0) return sum;
    }
}
`}},n2193:{question:"Lanterns stand along a street, and `place` holds their places in metres, from small to large. All places are different.\nThree lanterns are evenly spaced if the one in the middle has the same distance to the other two. There may be other lanterns between them. Return how many groups of three lanterns are evenly spaced.",limits:`- 1 to 3,000 lanterns
- 0 <= place[i] <= 1,000,000,000`,note:`The groups are 1 3 5, then 1 5 9, then 1 6 11 and 3 6 9.`,hints:[`Three loops would make 4.5 billion groups. Choose one lantern first. Which one is the best choice?`,`The one in the middle. Then the other two must have the same distance to it.`,`Use one pointer that goes to the left and one that goes to the right. If the left distance is smaller, move the left one, and so on.`],solution:`Trying all groups of three takes O(n³). Fix the lantern in the middle. Now we need one lantern on the left and one on the right with the same distance. On both sides, the distances grow when we go away from the middle. So use two pointers that begin directly beside the middle and walk away from it. If the left distance is smaller, the left pointer must go on, because this left lantern is too near for the current right one and for all later ones too. If the right distance is smaller, the right pointer goes on. If both are the same, count one group and move both. All places are different, so each distance appears at most once on each side. For one middle, this takes O(n), so together the time is O(n²), which is at most 9 million steps, and the memory is O(1). With a set of all places, you can also look for 2 × middle - left, but the pointers are faster and need no extra memory.`,tests:{sig:`int evenGroups(int[] place)`,tests:[[[[1,3,5,6,9,11]],`4`],[[[0,10]],`0`],[[[2]],`0`],[[[0,2,5]],`0`],[[[0,1,2,4,10]],`2`],[[[3,4,5,8,9,13]],`3`],[[[1,7,11,12,14,16,17,18]],`5`],[[[2,4,5,8,9,12,13,14,16,22]],`11`],[[[1,4,5,6,7,8,13,14,17,21,25,26]],`12`],[[[1,3,4,7,10,12,13,15,16,19,21,23,25,30]],`21`],[[[0,1,2,4,8,9,11,14,17,20,21,24,25,28,29,32]],`23`]],seed:1193,speed:`335118`},answers:{java:`import java.util.*;

class Solution {
    static int evenGroups(int[] place) {
        int n = place.length, groups = 0;
        for (int middle = 1; middle < n - 1; middle++) {
            int left = middle - 1, right = middle + 1;
            while (left >= 0 && right < n) {
                int a = place[middle] - place[left], b = place[right] - place[middle];
                if (a == b) groups++;
                if (a <= b) left--;
                if (b <= a) right++;
            }
        }
        return groups;
    }
}
`,pseudo:`function evenGroups(place)
    n = length(place)
    groups = 0
    for middle from 1 to n - 2
        left = middle - 1
        right = middle + 1
        while left >= 0 and right < n
            a = place[middle] - place[left]
            b = place[right] - place[middle]
            if a == b
                groups = groups + 1
            if a <= b
                left = left - 1
            if b <= a
                right = right + 1
    return groups`,python:`from prelude import *


def even_groups(place):
    n = len(place)
    groups = 0
    for middle in range(1, n - 1):
        left = middle - 1
        right = middle + 1
        while left >= 0 and right < n:
            a = place[middle] - place[left]
            b = place[right] - place[middle]
            if a == b:
                groups += 1
            if a <= b:
                left -= 1
            if b <= a:
                right += 1
    return groups
`,cpp:`int evenGroups(vector<int>& place) {
    int n = (int) place.size(), groups = 0;
    for (int middle = 1; middle < n - 1; middle++) {
        int left = middle - 1, right = middle + 1;
        while (left >= 0 && right < n) {
            int a = place[middle] - place[left], b = place[right] - place[middle];
            if (a == b) groups++;
            if (a <= b) left--;
            if (b <= a) right++;
        }
    }
    return groups;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int EvenGroups(int[] place) {
        int n = place.Length, groups = 0;
        for (int middle = 1; middle < n - 1; middle++) {
            int left = middle - 1, right = middle + 1;
            while (left >= 0 && right < n) {
                int a = place[middle] - place[left], b = place[right] - place[middle];
                if (a == b) groups++;
                if (a <= b) left--;
                if (b <= a) right++;
            }
        }
        return groups;
    }
}
`,c:`int evenGroups(int* place, int placeSize) {
    int n = placeSize, groups = 0;
    for (int middle = 1; middle < n - 1; middle++) {
        int left = middle - 1, right = middle + 1;
        while (left >= 0 && right < n) {
            int a = place[middle] - place[left], b = place[right] - place[middle];
            if (a == b) groups++;
            if (a <= b) left--;
            if (b <= a) right++;
        }
    }
    return groups;
}
`}},n2194:{question:"In the binary tree `root`, a node is lonely if it has **exactly one** child. A lonely road is a way that goes only down, from a node to its child and so on, and all nodes on it are lonely.\nReturn the largest number of nodes on a lonely road, or 0 if no node is lonely.",limits:`- 1 to 50,000 nodes`,note:`The nodes 2, 4 and 7 have exactly one child each. The 8 has none, so it doesn’t count.`,hints:[`For a lonely node, how does the road go on?`,`Only to its single child. If the child is lonely too, the road gets longer.`,`Let each call return the length of the lonely road that begins at its node. For a node with zero or two children, this is 0. Remember the best value on the side.`],solution:`Let road(v) be the number of nodes on the lonely road that begins at v and goes down. If v has no child or two children, v is not lonely, and road(v) is 0. If v has exactly one child, road(v) is 1 + road(child). So one walk from the bottom to the top calculates all values. The function must do two different things: it returns the road that begins **here**, because the parent needs this number, and it remembers the largest road **anywhere**. If you mix these two up, the result is wrong as soon as the best road lies deep in the tree. For a node with two children, we return 0, but we still visit both sides. Here the best value is stored in a list with one element that all calls share. The time is O(n), and the memory is O(h) for the open calls.`,tests:{sig:`int longestLonely(TreeNode root)`,tests:[[[[`1`,`2`,`3`,`null`,`4`,`5`,`6`,`7`,`null`,`null`,`null`,`null`,`null`,`8`]],`3`],[[[`1`,`2`,`3`]],`0`],[[[`2`,`3`,`1`,`null`,`1`,`1`]],`1`],[[[`3`,`2`,`2`,`1`,`1`,`2`,`null`,`1`,`1`]],`1`],[[[`1`,`1`,`null`,`4`,`1`,`3`,`1`,`4`,`3`]],`1`],[[[`1`,`3`,`3`,`2`,`null`,`null`,`2`,`null`,`1`,`3`,`1`,`4`,`null`,`3`]],`3`],[[[`2`,`3`,`6`,`4`,`null`,`4`,`null`,`1`,`5`]],`1`],[[[`3`,`null`,`7`,`6`,`1`,`null`,`null`,`null`,`8`,`8`,`1`,`null`,`2`,`null`,`1`,`7`,`null`,`2`,`2`,`null`,`4`,`7`]],`3`],[[[`2`,`8`,`7`]],`0`],[[[`8`]],`0`],[[[`10`,`10`,`2`,`9`,`null`,`null`,`5`,`4`,`null`,`null`,`10`,`null`,`1`,`3`]],`3`]],seed:1194,speed:`9`},answers:{java:`import java.util.*;

class Solution {
    static int longestLonely(TreeNode root) {
        int[] best = {0};
        int top = road(root, best);
        return Math.max(top, best[0]);
    }

    static int road(TreeNode node, int[] best) {
        if (node == null) return 0;
        int left = road(node.left, best), right = road(node.right, best);
        if (node.left == null && node.right == null) return 0;
        if (node.left != null && node.right != null) return 0;
        int here = 1 + left + right;
        best[0] = Math.max(best[0], here);
        return here;
    }
}
`,pseudo:`function longestLonely(root)
    best = [0]
    top = road(root, best)
    return max(top, best[0])

function road(node, best)
    if node is none
        return 0
    left = road(node.left, best)
    right = road(node.right, best)
    if node.left is none and node.right is none
        return 0
    if node.left is not none and node.right is not none
        return 0
    here = 1 + left + right
    best[0] = max(best[0], here)
    return here`,python:`from prelude import *


def longest_lonely(root):
    best = [0]
    top = road(root, best)
    return max(top, best[0])


def road(node, best):
    if node is None:
        return 0
    left = road(node.left, best)
    right = road(node.right, best)
    if node.left is None and node.right is None:
        return 0
    if node.left is not None and node.right is not None:
        return 0
    here = 1 + left + right
    best[0] = max(best[0], here)
    return here
`,cpp:`int road(TreeNode* node, int& best) {
    if (node == nullptr) return 0;
    int left = road(node->left, best), right = road(node->right, best);
    if (node->left == nullptr && node->right == nullptr) return 0;
    if (node->left != nullptr && node->right != nullptr) return 0;
    int here = 1 + left + right;
    best = max(best, here);
    return here;
}

int longestLonely(TreeNode* root) {
    int best = 0;
    int top = road(root, best);
    return max(top, best);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestLonely(TreeNode root) {
        int best = 0;
        int top = Road(root, ref best);
        return Math.Max(top, best);
    }

    static int Road(TreeNode node, ref int best) {
        if (node == null) return 0;
        int left = Road(node.left, ref best), right = Road(node.right, ref best);
        if (node.left == null && node.right == null) return 0;
        if (node.left != null && node.right != null) return 0;
        int here = 1 + left + right;
        best = Math.Max(best, here);
        return here;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int road(struct TreeNode* node, int* best) {
    if (node == NULL) return 0;
    int left = road(node->left, best), right = road(node->right, best);
    if (node->left == NULL && node->right == NULL) return 0;
    if (node->left != NULL && node->right != NULL) return 0;
    int here = 1 + left + right;
    *best = max(*best, here);
    return here;
}

int longestLonely(struct TreeNode* root) {
    int best = 0;
    int top = road(root, &best);
    return max(top, best);
}
`}},n2195:{question:"The `n` houses of a village get new paint: yellow, blue or white. The pair `[a, b]` in `views` means that you can see the houses a and b together, so they must get **different** colours.\nReturn in how many ways the houses can be painted.",limits:`- 1 to 12 houses, 0 to 60 pairs, and a is not equal to b`,note:`For 0, 1 and 2, there are 3 × 2 × 1 = 6 ways, because all three must be different. For 3, there are 2 ways each time.`,hints:[`Paint the houses one after another. Which colours are allowed for the next house?`,`Those that no house with a common view has yet. Only houses that are already painted matter.`,`Try each allowed colour, count all ways for the rest, and then take the colour away again.`],solution:`Without the views, there are 3^12 = 531,441 ways, so trying is possible. Paint the houses in the order of their numbers. For the next house, try each of the three colours. A colour is allowed if no neighbour that is already painted has it. Then go on with the next house and add up all ways. When all houses are painted, one way is found. The good thing about this method, which is called backtracking, is that it stops early: as soon as two neighbours would have the same colour, all ways that continue from there are skipped. After trying a colour, it must be taken away, or it is overwritten by the next one, as we do here. To test the neighbours quickly, a table says for each two houses if there is a view. The time is at most O(3^n × n), and the memory is O(n²) for the table. A second trick would be to multiply the results of parts of the village that are not connected.`,tests:{sig:`int paintWays(int n, int[][] views)`,tests:[[[4,[[0,1],[1,2],[2,0],[2,3]]],`12`],[[2,[]],`9`],[[4,[[2,3],[3,0],[1,0],[2,1]]],`18`],[[3,[[2,0],[0,1],[2,0]]],`12`],[[6,[[1,3],[5,1],[5,4],[2,5],[3,4],[3,2],[1,5]]],`90`],[[1,[]],`3`],[[3,[]],`27`],[[5,[[3,2],[3,2],[4,1],[4,3],[0,2],[4,2]]],`24`],[[12,[[0,6],[9,3],[4,2],[2,0],[0,5],[3,4],[3,5],[9,3],[3,8]]],`19440`],[[12,[[5,4],[8,6],[2,9],[8,10],[6,7],[0,11],[10,6],[2,5],[9,3]]],`10368`],[[12,[[10,4],[0,11],[3,2],[0,3],[0,5],[1,11],[4,11],[10,2],[7,2]]],`14256`]],seed:1195,speed:`17496`},answers:{java:`import java.util.*;

class Solution {
    static int paintWays(int n, int[][] views) {
        boolean[][] seen = new boolean[n][n];
        for (int[] v : views) {
            seen[v[0]][v[1]] = true;
            seen[v[1]][v[0]] = true;
        }
        int[] colour = new int[n];
        return paint(seen, colour, 0);
    }

    static int paint(boolean[][] seen, int[] colour, int house) {
        if (house == colour.length) return 1;
        int ways = 0;
        for (int c = 1; c <= 3; c++) {
            boolean fine = true;
            for (int i = 0; i < house; i++) {
                if (seen[house][i] && colour[i] == c) fine = false;
            }
            if (!fine) continue;
            colour[house] = c;
            ways += paint(seen, colour, house + 1);
        }
        return ways;
    }
}
`,pseudo:`function paintWays(n, views)
    seen = new table of n by n, all false
    for each v in views
        seen[v[0]][v[1]] = true
        seen[v[1]][v[0]] = true
    colour = new array of n times 0
    return paint(seen, colour, 0)

function paint(seen, colour, house)
    if house == length(colour)
        return 1
    ways = 0
    for c from 1 to 3
        fine = true
        for i from 0 to house - 1
            if seen[house][i] and colour[i] == c
                fine = false
        if not fine
            continue
        colour[house] = c
        ways = ways + paint(seen, colour, house + 1)
    return ways`,python:`from prelude import *


def paint_ways(n, views):
    seen = [[False] * n for _ in range(n)]
    for v in views:
        seen[v[0]][v[1]] = True
        seen[v[1]][v[0]] = True
    colour = [0] * n
    return paint(seen, colour, 0)


def paint(seen, colour, house):
    if house == len(colour):
        return 1
    ways = 0
    for c in range(1, 4):
        fine = True
        for i in range(house):
            if seen[house][i] and colour[i] == c:
                fine = False
        if not fine:
            continue
        colour[house] = c
        ways += paint(seen, colour, house + 1)
    return ways
`,cpp:`int paint(vector<vector<bool>>& seen, vector<int>& colour, int house) {
    if (house == (int) colour.size()) return 1;
    int ways = 0;
    for (int c = 1; c <= 3; c++) {
        bool fine = true;
        for (int i = 0; i < house; i++) {
            if (seen[house][i] && colour[i] == c) fine = false;
        }
        if (!fine) continue;
        colour[house] = c;
        ways += paint(seen, colour, house + 1);
    }
    return ways;
}

int paintWays(int n, vector<vector<int>>& views) {
    vector<vector<bool>> seen(n, vector<bool>(n));
    for (auto& v : views) {
        seen[v[0]][v[1]] = true;
        seen[v[1]][v[0]] = true;
    }
    vector<int> colour(n);
    return paint(seen, colour, 0);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PaintWays(int n, int[][] views) {
        bool[][] seen = Enumerable.Range(0, n).Select(_ => new bool[n]).ToArray();
        foreach (int[] v in views) {
            seen[v[0]][v[1]] = true;
            seen[v[1]][v[0]] = true;
        }
        int[] colour = new int[n];
        return Paint(seen, colour, 0);
    }

    static int Paint(bool[][] seen, int[] colour, int house) {
        if (house == colour.Length) return 1;
        int ways = 0;
        for (int c = 1; c <= 3; c++) {
            bool fine = true;
            for (int i = 0; i < house; i++) {
                if (seen[house][i] && colour[i] == c) fine = false;
            }
            if (!fine) continue;
            colour[house] = c;
            ways += Paint(seen, colour, house + 1);
        }
        return ways;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

static int paint(bool** seen, int* colour, int colourSize, int house) {
    if (house == colourSize) return 1;
    int ways = 0;
    for (int c = 1; c <= 3; c++) {
        bool fine = true;
        for (int i = 0; i < house; i++) {
            if (seen[house][i] && colour[i] == c) fine = false;
        }
        if (!fine) continue;
        colour[house] = c;
        ways += paint(seen, colour, colourSize, house + 1);
    }
    return ways;
}

int paintWays(int n, int** views, int viewsSize, int* viewsColSize) {
    bool** seen = grid_bool(n, n);
    for (int i = 0; i < viewsSize; i++) {
        int* v = views[i];
        seen[v[0]][v[1]] = true;
        seen[v[1]][v[0]] = true;
    }
    int* colour = calloc(n, sizeof(int));
    return paint(seen, colour, n, 0);
}
`}},n2196:{question:"A hedge goes from the metre 0 to the metre `length`. The sprinkler i stands at the metre `list[i][0]` and makes everything wet that is at most `list[i][1]` metres away, in both directions.\nReturn the smallest number of sprinklers that you must turn on so that the whole hedge gets wet, or -1 if it is impossible. Two wet parts may just touch each other.",limits:`- 1 to 50,000 sprinklers
- 0 <= place, reach <= 1,000,000,000 and 1 <= length <= 1,000,000,000`,note:`The sprinklers make wet: -1 to 5, 3 to 7, 5 to 13, 1 to 11 and 11 to 13. The first one and the third one are enough.`,hints:[`Turn each sprinkler into a part [from, to]. Which sprinkler must make the metre 0 wet?`,`Among all that begin at 0 or before, take the one that reaches the farthest to the right.`,`Then the hedge is wet up to this place. Ask the same question again: which part begins here or before and reaches the farthest?`],solution:`Each sprinkler makes a part from place - reach to place + reach wet. The metre 0 must be wet, so we need at least one part that begins at 0 or before. Among these, the one that ends farthest to the right is the best choice: every other choice covers less, and nothing is lost on the left. After that, the hedge is wet up to some metre x. Now the same question comes again for x: among all parts that begin at x or before, take the one that ends farthest. If none of them goes beyond x, there is a gap, and the answer is -1. To do this quickly, sort the parts by their beginning. Then a pointer walks through the list only once: it takes in all parts that begin at x or before and remembers the farthest end. The time is O(n log n), and the memory is O(1) besides the sorting. Taking the sprinkler with the largest reach first can be wrong.`,tests:{sig:`int fewestSprinklers(int[][] list, int length)`,tests:[[[[[2,3],[5,2],[9,4],[6,5],[12,1]],12],`2`],[[[[4,1]],5],`-1`],[[[[1,3],[3,3],[3,3],[2,0],[1,5]],3],`1`],[[[[6,1]],18],`-1`],[[[[5,6]],13],`-1`],[[[[0,0],[10,2],[1,2],[1,3],[6,2],[4,0]],12],`3`],[[[[8,0]],14],`-1`],[[[[10,1]],15],`-1`],[[[[1,6],[6,4],[5,2]],7],`1`],[[[[0,3],[0,1],[1,3],[1,2],[2,4],[0,3]],3],`1`],[[[[9,4],[8,4],[12,6],[12,3],[12,5],[7,1],[10,3],[9,3]],12],`-1`]],seed:1196,speed:`1549`},answers:{java:`import java.util.*;

class Solution {
    static int fewestSprinklers(int[][] list, int length) {
        int n = list.length, next = 0, used = 0;
        long wet = 0, farthest = 0;
        int[][] part = new int[n][2];
        for (int i = 0; i < n; i++) {
            part[i][0] = list[i][0] - list[i][1];
            part[i][1] = list[i][0] + list[i][1];
        }
        Arrays.sort(part, (a, b) -> Integer.compare(a[0], b[0]));
        while (wet < length) {
            while (next < n && part[next][0] <= wet) {
                farthest = Math.max(farthest, part[next][1]);
                next++;
            }
            if (farthest <= wet) return -1;
            wet = farthest;
            used++;
        }
        return used;
    }
}
`,pseudo:`function fewestSprinklers(list, length)
    n = length(list)
    next = 0
    used = 0
    wet = 0
    farthest = 0
    part = new table of n by 2, all 0
    for i from 0 to n - 1
        part[i][0] = list[i][0] - list[i][1]
        part[i][1] = list[i][0] + list[i][1]
    sort part by item[0]
    while wet < length
        while next < n and part[next][0] <= wet
            farthest = max(farthest, part[next][1])
            next = next + 1
        if farthest <= wet
            return -1
        wet = farthest
        used = used + 1
    return used`,python:`from prelude import *


def fewest_sprinklers(list_, length):
    n = len(list_)
    next_ = 0
    used = 0
    wet = 0
    farthest = 0
    part = [[0] * 2 for _ in range(n)]
    for i in range(n):
        part[i][0] = list_[i][0] - list_[i][1]
        part[i][1] = list_[i][0] + list_[i][1]
    part.sort(key=lambda item: item[0])
    while wet < length:
        while next_ < n and part[next_][0] <= wet:
            farthest = max(farthest, part[next_][1])
            next_ += 1
        if farthest <= wet:
            return -1
        wet = farthest
        used += 1
    return used
`,cpp:`int fewestSprinklers(vector<vector<int>>& list, int length) {
    int n = (int) list.size(), next = 0, used = 0;
    long long wet = 0, farthest = 0;
    vector<vector<int>> part(n, vector<int>(2));
    for (int i = 0; i < n; i++) {
        part[i][0] = list[i][0] - list[i][1];
        part[i][1] = list[i][0] + list[i][1];
    }
    sort(part.begin(), part.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    while (wet < length) {
        while (next < n && part[next][0] <= wet) {
            farthest = max<long long>(farthest, part[next][1]);
            next++;
        }
        if (farthest <= wet) return -1;
        wet = farthest;
        used++;
    }
    return used;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestSprinklers(int[][] list, int length) {
        int n = list.Length, next = 0, used = 0;
        long wet = 0, farthest = 0;
        int[][] part = Enumerable.Range(0, n).Select(_ => new int[2]).ToArray();
        for (int i = 0; i < n; i++) {
            part[i][0] = list[i][0] - list[i][1];
            part[i][1] = list[i][0] + list[i][1];
        }
        Array.Sort(part, (a, b) => a[0].CompareTo(b[0]));
        while (wet < length) {
            while (next < n && part[next][0] <= wet) {
                farthest = Math.Max(farthest, part[next][1]);
                next++;
            }
            if (farthest <= wet) return -1;
            wet = farthest;
            used++;
        }
        return used;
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

int fewestSprinklers(int** list, int listSize, int* listColSize, int length) {
    int n = listSize, next = 0, used = 0;
    long long wet = 0, farthest = 0;
    int** part = grid_int(n, 2);
    for (int i = 0; i < n; i++) {
        part[i][0] = list[i][0] - list[i][1];
        part[i][1] = list[i][0] + list[i][1];
    }
    qsort(part, n, sizeof(int*), by_first);
    while (wet < length) {
        while (next < n && part[next][0] <= wet) {
            farthest = max(farthest, part[next][1]);
            next++;
        }
        if (farthest <= wet) return -1;
        wet = farthest;
        used++;
    }
    return used;
}
`}},n2197:{question:"The songs of an album have a fixed order, and `minutes[i]` is the length of song i. You choose a first song and a last song and hear everything between them in this order. But you may **skip one** song on the way.\nYou have `time` minutes. Return the largest number of songs from the first one to the last one, and the skipped song counts too.",limits:`- 1 to 100,000 songs
- 1 <= minutes[i] <= 10,000, 0 <= time <= 1,000,000,000`,note:`From the 4 to the 1, there are 5 songs. Without the 9, they take 4 + 2 + 3 + 1 = 10 minutes.`,hints:[`If you know the first and the last song, which song do you skip?`,"The longest one. So a part is possible if its sum minus its largest number is at most `time`.",`If a part is possible, each smaller part inside it is possible too. So a sliding window works. A deque gives the largest number in the window.`],solution:`For a fixed part, it is best to skip the longest song. So the part is possible if sum - largest <= time. When a part gets longer, this value never falls: a new song adds either its own minutes or the minutes of the old longest song. So we can use a sliding window: the right end takes in one song after another, and as long as the window is not possible, the left end moves on. The sum is easy to update. The largest number is harder, because the longest song may leave the window. For this, we use a deque with the numbers of songs whose minutes get smaller and smaller. A new song throws out all shorter songs at the back, because they are older and shorter and can never be the longest one again. The longest song is at the front, and it leaves when the left end goes past it. Each song enters and leaves the deque at most once, so the time is O(n), and the memory is O(n). A window with one song is always possible, because it can be skipped.`,tests:{sig:`int mostSongs(int[] minutes, int time)`,tests:[[[[4,2,9,3,1,6,2],10],`5`],[[[5],0],`1`],[[[2],8],`1`],[[[5,4,1],27],`3`],[[[4,9,7,1,7],8],`3`],[[[1,8,4,9,1,7],30],`6`],[[[4,5,4,9,9,1,1,1],6],`4`],[[[1,4,2,4,4,6,6,5,1,8],21],`7`],[[[4,8,3,5,2,5,5,3,2,1,3,6],16],`7`],[[[3,4,2,6,1,9,4,7,3,6,5,1,3,9],10],`5`],[[[5,9,1,7,1,5,6,2,1,7,7,8,8,1,8,8],21],`7`]],seed:1197,speed:`4091`},answers:{java:`import java.util.*;

class Solution {
    static int mostSongs(int[] minutes, int time) {
        int n = minutes.length, left = 0, sum = 0, front = 0, back = 0, best = 0;
        int[] deque = new int[n];
        for (int right = 0; right < n; right++) {
            sum += minutes[right];
            while (back > front && minutes[deque[back - 1]] <= minutes[right]) back--;
            deque[back] = right;
            back++;
            while (sum - minutes[deque[front]] > time) {
                sum -= minutes[left];
                if (deque[front] == left) front++;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,pseudo:`function mostSongs(minutes, time)
    n = length(minutes)
    left = 0
    sum = 0
    front = 0
    back = 0
    best = 0
    deque = new array of n times 0
    for right from 0 to n - 1
        sum = sum + minutes[right]
        while back > front and minutes[deque[back - 1]] <= minutes[right]
            back = back - 1
        deque[back] = right
        back = back + 1
        while sum - minutes[deque[front]] > time
            sum = sum - minutes[left]
            if deque[front] == left
                front = front + 1
            left = left + 1
        best = max(best, right - left + 1)
    return best`,python:`from prelude import *


def most_songs(minutes, time):
    n = len(minutes)
    left = 0
    total = 0
    front = 0
    back = 0
    best = 0
    deque_ = [0] * n
    for right in range(n):
        total += minutes[right]
        while back > front and minutes[deque_[back - 1]] <= minutes[right]:
            back -= 1
        deque_[back] = right
        back += 1
        while total - minutes[deque_[front]] > time:
            total -= minutes[left]
            if deque_[front] == left:
                front += 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,cpp:`int mostSongs(vector<int>& minutes, int time) {
    int n = (int) minutes.size(), left = 0, sum = 0, front = 0, back = 0, best = 0;
    vector<int> deque(n);
    for (int right = 0; right < n; right++) {
        sum += minutes[right];
        while (back > front && minutes[deque[back - 1]] <= minutes[right]) back--;
        deque[back] = right;
        back++;
        while (sum - minutes[deque[front]] > time) {
            sum -= minutes[left];
            if (deque[front] == left) front++;
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostSongs(int[] minutes, int time) {
        int n = minutes.Length, left = 0, sum = 0, front = 0, back = 0, best = 0;
        int[] deque = new int[n];
        for (int right = 0; right < n; right++) {
            sum += minutes[right];
            while (back > front && minutes[deque[back - 1]] <= minutes[right]) back--;
            deque[back] = right;
            back++;
            while (sum - minutes[deque[front]] > time) {
                sum -= minutes[left];
                if (deque[front] == left) front++;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostSongs(int* minutes, int minutesSize, int time) {
    int n = minutesSize, left = 0, sum = 0, front = 0, back = 0, best = 0;
    int* deque = calloc(n, sizeof(int));
    for (int right = 0; right < n; right++) {
        sum += minutes[right];
        while (back > front && minutes[deque[back - 1]] <= minutes[right]) back--;
        deque[back] = right;
        back++;
        while (sum - minutes[deque[front]] > time) {
            sum -= minutes[left];
            if (deque[front] == left) front++;
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`}},n2198:{question:`A gardener has a square bed with n rows and n columns, and n kinds of flowers with the numbers 1 to n. In each row and in each column, each kind must appear exactly once.
Some flowers are already planted, and 0 is an empty field. Return in how many ways the gardener can fill the empty fields. The flowers that are already there never break the rule.`,limits:`- 1 <= n <= 5`,note:`The last column already has a 2, so the first row must be 1 2 3. Then the only way for the other rows is 2 3 1 and 3 1 2.`,hints:[`Go through the fields one after another. Which kinds are allowed on an empty field?`,`Those that are not yet in this row and not yet in this column. How can you test this without a loop?`,`Keep one number with bits for each row and for each column. The kinds that are free are the bits that are 0 in both.`],solution:`We fill the fields in reading order and try each allowed kind. Then we count all ways for the rest, and after that, we take the flower away again. This is backtracking. To see quickly which kinds are allowed, each row and each column has one number, in which the bit k is 1 if the kind k is already there. With OR, we join the number of the row and the number of the column, and every bit that is 0 in the result is allowed. The flowers that are already planted must be put into these numbers **before** the search begins. Otherwise, the search would choose a kind that appears later in the same row, and it would notice this much too late. For a completely empty bed with n = 5, there are 161,280 ways, and we count each one by walking to it. This is fast enough. For n = 6, it would already be more than 800 million, so the limit is important. The memory is O(n) for the bits and O(n²) for the open calls.`,tests:{sig:`int flowerWays(int[][] bed)`,tests:[[[[[1,0,0],[0,0,0],[0,0,2]]],`1`],[[[[1,2],[2,1]]],`1`],[[[[0]]],`1`],[[[[0,0,0],[0,0,0],[0,0,0]]],`12`],[[[[0,0,3,4],[1,3,0,2],[0,0,0,0],[0,4,0,0]]],`1`],[[[[0,3,2,0],[4,1,0,2],[3,2,4,0],[2,0,0,0]]],`1`],[[[[1]]],`1`],[[[[0,1],[0,0]]],`1`],[[[[0,0,0,0],[0,0,0,0],[0,0,0,0],[4,0,0,0]]],`144`],[[[[0,0,0],[1,0,0],[0,0,0]]],`4`],[[[[0,0,0],[0,0,1],[0,0,0]]],`4`]],seed:1198,speed:`6048`},answers:{java:`import java.util.*;

class Solution {
    static int flowerWays(int[][] bed) {
        int n = bed.length;
        int[] rowHas = new int[n], colHas = new int[n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (bed[r][c] == 0) continue;
                rowHas[r] ^= 1 << bed[r][c];
                colHas[c] ^= 1 << bed[r][c];
            }
        }
        return plant(bed, rowHas, colHas, 0);
    }

    static int plant(int[][] bed, int[] rowHas, int[] colHas, int place) {
        int n = bed.length;
        if (place == n * n) return 1;
        int r = place / n, c = place % n, ways = 0;
        if (bed[r][c] != 0) return plant(bed, rowHas, colHas, place + 1);
        int used = rowHas[r] | colHas[c];
        for (int k = 1; k <= n; k++) {
            if ((used >> k & 1) == 1) continue;
            rowHas[r] ^= 1 << k;
            colHas[c] ^= 1 << k;
            ways += plant(bed, rowHas, colHas, place + 1);
            rowHas[r] ^= 1 << k;
            colHas[c] ^= 1 << k;
        }
        return ways;
    }
}
`,pseudo:`function flowerWays(bed)
    n = length(bed)
    rowHas = new array of n times 0
    colHas = new array of n times 0
    for r from 0 to n - 1
        for c from 0 to n - 1
            if bed[r][c] == 0
                continue
            rowHas[r] = rowHas[r] XOR 2^bed[r][c]
            colHas[c] = colHas[c] XOR 2^bed[r][c]
    return plant(bed, rowHas, colHas, 0)

function plant(bed, rowHas, colHas, place)
    n = length(bed)
    if place == n * n
        return 1
    r = floor(place / n)
    c = place % n
    ways = 0
    if bed[r][c] != 0
        return plant(bed, rowHas, colHas, place + 1)
    used = rowHas[r] OR colHas[c]
    for k from 1 to n
        if (bit k of used) == 1
            continue
        rowHas[r] = rowHas[r] XOR 2^k
        colHas[c] = colHas[c] XOR 2^k
        ways = ways + plant(bed, rowHas, colHas, place + 1)
        rowHas[r] = rowHas[r] XOR 2^k
        colHas[c] = colHas[c] XOR 2^k
    return ways`,python:`from prelude import *


def flower_ways(bed):
    n = len(bed)
    row_has = [0] * n
    col_has = [0] * n
    for r in range(n):
        for c in range(n):
            if bed[r][c] == 0:
                continue
            row_has[r] = row_has[r] ^ 2**bed[r][c]
            col_has[c] = col_has[c] ^ 2**bed[r][c]
    return plant(bed, row_has, col_has, 0)


def plant(bed, row_has, col_has, place):
    n = len(bed)
    if place == n * n:
        return 1
    r = place // n
    c = place % n
    ways = 0
    if bed[r][c] != 0:
        return plant(bed, row_has, col_has, place + 1)
    used = row_has[r] | col_has[c]
    for k in range(1, n + 1):
        if ((used >> k & 1)) == 1:
            continue
        row_has[r] = row_has[r] ^ 2**k
        col_has[c] = col_has[c] ^ 2**k
        ways += plant(bed, row_has, col_has, place + 1)
        row_has[r] = row_has[r] ^ 2**k
        col_has[c] = col_has[c] ^ 2**k
    return ways
`,cpp:`int plant(vector<vector<int>>& bed, vector<int>& rowHas, vector<int>& colHas, int place) {
    int n = (int) bed.size();
    if (place == n * n) return 1;
    int r = place / n, c = place % n, ways = 0;
    if (bed[r][c] != 0) return plant(bed, rowHas, colHas, place + 1);
    int used = rowHas[r] | colHas[c];
    for (int k = 1; k <= n; k++) {
        if ((used >> k & 1) == 1) continue;
        rowHas[r] ^= 1 << k;
        colHas[c] ^= 1 << k;
        ways += plant(bed, rowHas, colHas, place + 1);
        rowHas[r] ^= 1 << k;
        colHas[c] ^= 1 << k;
    }
    return ways;
}

int flowerWays(vector<vector<int>>& bed) {
    int n = (int) bed.size();
    vector<int> rowHas(n), colHas(n);
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            if (bed[r][c] == 0) continue;
            rowHas[r] ^= 1 << bed[r][c];
            colHas[c] ^= 1 << bed[r][c];
        }
    }
    return plant(bed, rowHas, colHas, 0);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FlowerWays(int[][] bed) {
        int n = bed.Length;
        int[] rowHas = new int[n], colHas = new int[n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (bed[r][c] == 0) continue;
                rowHas[r] ^= 1 << bed[r][c];
                colHas[c] ^= 1 << bed[r][c];
            }
        }
        return Plant(bed, rowHas, colHas, 0);
    }

    static int Plant(int[][] bed, int[] rowHas, int[] colHas, int place) {
        int n = bed.Length;
        if (place == n * n) return 1;
        int r = place / n, c = place % n, ways = 0;
        if (bed[r][c] != 0) return Plant(bed, rowHas, colHas, place + 1);
        int used = rowHas[r] | colHas[c];
        for (int k = 1; k <= n; k++) {
            if ((used >> k & 1) == 1) continue;
            rowHas[r] ^= 1 << k;
            colHas[c] ^= 1 << k;
            ways += Plant(bed, rowHas, colHas, place + 1);
            rowHas[r] ^= 1 << k;
            colHas[c] ^= 1 << k;
        }
        return ways;
    }
}
`,c:`static int plant(int** bed, int bedSize, int* rowHas, int* colHas, int place) {
    int n = bedSize;
    if (place == n * n) return 1;
    int r = place / n, c = place % n, ways = 0;
    if (bed[r][c] != 0) return plant(bed, bedSize, rowHas, colHas, place + 1);
    int used = rowHas[r] | colHas[c];
    for (int k = 1; k <= n; k++) {
        if ((used >> k & 1) == 1) continue;
        rowHas[r] ^= 1 << k;
        colHas[c] ^= 1 << k;
        ways += plant(bed, bedSize, rowHas, colHas, place + 1);
        rowHas[r] ^= 1 << k;
        colHas[c] ^= 1 << k;
    }
    return ways;
}

int flowerWays(int** bed, int bedSize, int* bedColSize) {
    int n = bedSize;
    int* rowHas = calloc(n, sizeof(int));
    int* colHas = calloc(n, sizeof(int));
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            if (bed[r][c] == 0) continue;
            rowHas[r] ^= 1 << bed[r][c];
            colHas[c] ^= 1 << bed[r][c];
        }
    }
    return plant(bed, bedSize, rowHas, colHas, 0);
}
`}},n2199:JSON.parse('{"question":"A botanist looks at the binary tree `root`. The branch of a node is the node with everything below it. Two branches have the same shape if they look exactly the same when you ignore the numbers in the nodes. Left and right are different: a node with only a left child has another shape than a node with only a right child.\\nReturn how many pairs of different nodes have branches with the same shape.","limits":"- 1 to 50,000 nodes","note":"The four leaves have the same shape, which gives 6 pairs. The branches of 1 and 2 are the seventh pair.","hints":["Comparing two branches node by node takes a long time. Can you give each shape a number?","The shape of a node is completely fixed by the shape of its left side and the shape of its right side.","So work from the bottom to the top. Use a map from the pair (number of the left shape, number of the right shape) to the number of the shape. If the pair is new, give it the next free number."],"solution":"Comparing all pairs of branches node by node is much too slow. The key idea is to give each shape a short name, a number. An empty place has the number 0. The shape of a node depends only on the shapes of its two sides. So if we know the numbers of the left and of the right side, this pair of numbers describes the shape completely. We look up the pair in a map. If it is there, the node has this known shape. If not, it is a new shape and gets the next free number. We work from the bottom to the top, so the numbers of the sides are always ready. The pair is packed into one long number: left × 100,000 + right. For the pairs of nodes: if a shape was already seen c times, a new node with this shape makes c new pairs. Because left and right have their own places in the pair, a left child and a right child give different shapes. Each node takes O(1), so the time is O(n), and the memory is O(n). In the code, the nodes are first put into a list in which parents come before their children, and then we go through it backwards.","tests":{"sig":"long sameShapes(TreeNode root)","tests":[[[["5","1","2","3","4","6","7"]],"7"],[[["1","2","null","null","3"]],"0"],[[["2","2","2","1","1","null","null","null","null","2","1","null","2"]],"6"],[[["1","2"]],"0"],[[["4","null","1","null","2","2","2","3","3","1","2","4","4"]],"11"],[[["3","4","5","4","null","null","4","4"]],"1"],[[["5","5"]],"0"],[[["3","3","1"]],"1"],[[["6","8","3","9","8","null","8"]],"3"],[[["9"]],"0"],[[["6","4","12","null","15","7","7","13"]],"3"]],"seed":1199,"speed":"174996630"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static long sameShapes(TreeNode root) {\\n        TreeNode[] nodes = new TreeNode[50001];\\n        int[] above = new int[50001], left = new int[50001], right = new int[50001], seen = new int[50002];\\n        nodes[0] = root;\\n        int head = 0, tail = 1, names = 0;\\n        while (head < tail) {\\n            TreeNode now = nodes[head];\\n            if (now.left != null) {\\n                nodes[tail] = now.left;\\n                above[tail] = 2 * head;\\n                tail++;\\n            }\\n            if (now.right != null) {\\n                nodes[tail] = now.right;\\n                above[tail] = 2 * head + 1;\\n                tail++;\\n            }\\n            head++;\\n        }\\n        Map<Long, Integer> number = new HashMap<>();\\n        long pairs = 0;\\n        for (int i = tail - 1; i >= 0; i--) {\\n            long key = (long) left[i] * 100000 + right[i];\\n            if (!number.containsKey(key)) {\\n                names++;\\n                number.put(key, names);\\n            }\\n            int shape = number.get(key);\\n            pairs += seen[shape];\\n            seen[shape]++;\\n            if (above[i] % 2 == 0) left[above[i] / 2] = shape;\\n            else right[above[i] / 2] = shape;\\n        }\\n        return pairs;\\n    }\\n}\\n","pseudo":"function sameShapes(root)\\n    nodes = new array of 50001 times none\\n    above = new array of 50001 times 0\\n    left = new array of 50001 times 0\\n    right = new array of 50001 times 0\\n    seen = new array of 50002 times 0\\n    nodes[0] = root\\n    head = 0\\n    tail = 1\\n    names = 0\\n    while head < tail\\n        now = nodes[head]\\n        if now.left is not none\\n            nodes[tail] = now.left\\n            above[tail] = 2 * head\\n            tail = tail + 1\\n        if now.right is not none\\n            nodes[tail] = now.right\\n            above[tail] = 2 * head + 1\\n            tail = tail + 1\\n        head = head + 1\\n    number = new map\\n    pairs = 0\\n    for i from tail - 1 down to 0\\n        key = left[i] * 100000 + right[i]\\n        if key is not in number\\n            names = names + 1\\n            number[key] = names\\n        shape = number[key]\\n        pairs = pairs + seen[shape]\\n        seen[shape] = seen[shape] + 1\\n        if above[i] % 2 == 0\\n            left[floor(above[i] / 2)] = shape\\n        else\\n            right[floor(above[i] / 2)] = shape\\n    return pairs","python":"from prelude import *\\n\\n\\ndef same_shapes(root):\\n    nodes = [None] * 50001\\n    above = [0] * 50001\\n    left = [0] * 50001\\n    right = [0] * 50001\\n    seen = [0] * 50002\\n    nodes[0] = root\\n    head = 0\\n    tail = 1\\n    names = 0\\n    while head < tail:\\n        now = nodes[head]\\n        if now.left is not None:\\n            nodes[tail] = now.left\\n            above[tail] = 2 * head\\n            tail += 1\\n        if now.right is not None:\\n            nodes[tail] = now.right\\n            above[tail] = 2 * head + 1\\n            tail += 1\\n        head += 1\\n    number = {}\\n    pairs = 0\\n    for i in range(tail - 1, -1, -1):\\n        key = left[i] * 100000 + right[i]\\n        if key not in number:\\n            names += 1\\n            number[key] = names\\n        shape = number[key]\\n        pairs += seen[shape]\\n        seen[shape] += 1\\n        if above[i] % 2 == 0:\\n            left[above[i] // 2] = shape\\n        else:\\n            right[above[i] // 2] = shape\\n    return pairs\\n","cpp":"long long sameShapes(TreeNode* root) {\\n    vector<TreeNode*> nodes(50001);\\n    vector<int> above(50001), left(50001), right(50001), seen(50002);\\n    nodes[0] = root;\\n    int head = 0, tail = 1, names = 0;\\n    while (head < tail) {\\n        TreeNode* now = nodes[head];\\n        if (now->left != nullptr) {\\n            nodes[tail] = now->left;\\n            above[tail] = 2 * head;\\n            tail++;\\n        }\\n        if (now->right != nullptr) {\\n            nodes[tail] = now->right;\\n            above[tail] = 2 * head + 1;\\n            tail++;\\n        }\\n        head++;\\n    }\\n    unordered_map<long long, int> number;\\n    long long pairs = 0;\\n    for (int i = tail - 1; i >= 0; i--) {\\n        long long key = (long long) left[i] * 100000 + right[i];\\n        if (!number.count(key)) {\\n            names++;\\n            number[key] = names;\\n        }\\n        int shape = number[key];\\n        pairs += seen[shape];\\n        seen[shape]++;\\n        if (above[i] % 2 == 0) left[above[i] / 2] = shape;\\n        else right[above[i] / 2] = shape;\\n    }\\n    return pairs;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static long SameShapes(TreeNode root) {\\n        TreeNode[] nodes = new TreeNode[50001];\\n        int[] above = new int[50001], left = new int[50001], right = new int[50001], seen = new int[50002];\\n        nodes[0] = root;\\n        int head = 0, tail = 1, names = 0;\\n        while (head < tail) {\\n            TreeNode now = nodes[head];\\n            if (now.left != null) {\\n                nodes[tail] = now.left;\\n                above[tail] = 2 * head;\\n                tail++;\\n            }\\n            if (now.right != null) {\\n                nodes[tail] = now.right;\\n                above[tail] = 2 * head + 1;\\n                tail++;\\n            }\\n            head++;\\n        }\\n        Dictionary<long, int> number = new Dictionary<long, int>();\\n        long pairs = 0;\\n        for (int i = tail - 1; i >= 0; i--) {\\n            long key = (long) left[i] * 100000 + right[i];\\n            if (!number.ContainsKey(key)) {\\n                names++;\\n                number[key] = names;\\n            }\\n            int shape = number[key];\\n            pairs += seen[shape];\\n            seen[shape]++;\\n            if (above[i] % 2 == 0) left[above[i] / 2] = shape;\\n            else right[above[i] / 2] = shape;\\n        }\\n        return pairs;\\n    }\\n}\\n","c":"// A hash map from whole numbers to whole numbers. C has none of its own.\\ntypedef struct { long long *keys, *values; char* used; int size, room; } Map;\\n\\nstatic int map_slot(Map* m, long long key) {                    // where the key is, or where it can go\\n    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));\\n    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);\\n    return i;\\n}\\nstatic void map_put(Map* m, long long key, long long value) {\\n    if (2 * (m->size + 1) > m->room) {                           // make it twice as large\\n        Map old = *m;\\n        m->room = old.room ? 2 * old.room : 16;\\n        m->keys = malloc(m->room * sizeof(long long));\\n        m->values = malloc(m->room * sizeof(long long));\\n        m->used = calloc(m->room, 1);\\n        for (int i = 0; i < old.room; i++) {\\n            if (!old.used[i]) continue;\\n            int j = map_slot(m, old.keys[i]);\\n            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];\\n        }\\n        free(old.keys); free(old.values); free(old.used);\\n    }\\n    int i = map_slot(m, key);\\n    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }\\n    m->values[i] = value;\\n}\\nstatic long long map_get(Map* m, long long key) {                // 0 if the key is missing\\n    if (m->size == 0) return 0;\\n    int i = map_slot(m, key);\\n    return m->used[i] ? m->values[i] : 0;\\n}\\nstatic bool map_has(Map* m, long long key) {\\n    return m->size > 0 && m->used[map_slot(m, key)];\\n}\\n\\nlong long sameShapes(struct TreeNode* root) {\\n    struct TreeNode** nodes = calloc(50001, sizeof(struct TreeNode*));\\n    int* above = calloc(50001, sizeof(int));\\n    int* left = calloc(50001, sizeof(int));\\n    int* right = calloc(50001, sizeof(int));\\n    int* seen = calloc(50002, sizeof(int));\\n    nodes[0] = root;\\n    int head = 0, tail = 1, names = 0;\\n    while (head < tail) {\\n        struct TreeNode* now = nodes[head];\\n        if (now->left != NULL) {\\n            nodes[tail] = now->left;\\n            above[tail] = 2 * head;\\n            tail++;\\n        }\\n        if (now->right != NULL) {\\n            nodes[tail] = now->right;\\n            above[tail] = 2 * head + 1;\\n            tail++;\\n        }\\n        head++;\\n    }\\n    Map number = {0};\\n    long long pairs = 0;\\n    for (int i = tail - 1; i >= 0; i--) {\\n        long long key = (long long) left[i] * 100000 + right[i];\\n        if (!map_has(&number, key)) {\\n            names++;\\n            map_put(&number, key, names);\\n        }\\n        int shape = map_get(&number, key);\\n        pairs += seen[shape];\\n        seen[shape]++;\\n        if (above[i] % 2 == 0) left[above[i] / 2] = shape;\\n        else right[above[i] / 2] = shape;\\n    }\\n    return pairs;\\n}\\n"}}'),n2200:{question:"Paul gives each day of his life a mark from 0 to 10, and `mark[i]` is the mark of day i. A stretch of days in a row was a good time if the **average** of its marks is at least `goal`.\nReturn the number of days in the longest good time, or 0 if there is none.",limits:`- 1 to 100,000 days
- 0 <= mark[i], goal <= 10`,note:`The days with 8, 2, 6 and 9 have the average 25 / 4 = 6.25. With one more day on either side, the average falls below 6.`,hints:["An average is hard to compare. What happens if you take `goal` away from each mark?",`Then the average is at least goal exactly if the sum is at least 0. With prefix sums: find i < j with pre[i] <= pre[j] and j - i as large as possible.`,`Which places can be a good beginning? Only those with a smaller prefix sum than all places before. Put them on a stack, and then go through the ends from right to left.`],solution:"First make the condition simpler: take `goal` away from each mark. Then the average of a stretch is at least goal exactly if its sum is at least 0. With prefix sums, the sum from i to j is pre[j] - pre[i]. So we look for two places i < j with pre[i] <= pre[j] that are as far apart as possible. Trying all pairs takes O(n²). Which places are useful as a beginning? If an earlier place has a prefix sum that is as small or smaller, it is better in every way. So only the places that are smaller than everything before them are useful, and they form a stack in which the values fall. Now go through the ends from right to left. As long as the place on top of the stack fits to this end, take it off and remember the length. We can take it off, because all later ends lie further to the left and would give a shorter stretch with this beginning. Each place enters and leaves the stack at most once. So the time is O(n), and the memory is O(n). A normal sliding window doesn’t work here, because a longer stretch can be good again after a shorter one was bad.",tests:{sig:`int longestGoodTime(int[] mark, int goal)`,tests:[[[[3,8,2,6,9,1,4,5],6],`4`],[[[1,2],5],`0`],[[[1],2],`0`],[[[2,3,3],4],`0`],[[[2,2,0,3,4],8],`0`],[[[1,1,1,2,0,5],7],`0`],[[[3,1,6,1,0,5,3,5],3],`8`],[[[8,3,7,4,6,8,1,8,6,5],4],`10`],[[[10,3,8,6,2,3,3,1,2,4,8,2],6],`4`],[[[8,7,5,1,9,2,2,4,4,9,10,0,9,8],3],`14`],[[[3,2,2,13,2,8,11,9,5,6,1,3,2,2,9,4],2],`16`]],seed:1200,speed:`30122`},answers:{java:`import java.util.*;

class Solution {
    static int longestGoodTime(int[] mark, int goal) {
        int n = mark.length, size = 0, best = 0;
        int[] pre = new int[n + 1], stack = new int[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + mark[i] - goal;
        for (int i = 0; i <= n; i++) {
            if (size == 0 || pre[i] < pre[stack[size - 1]]) {
                stack[size] = i;
                size++;
            }
        }
        for (int j = n; j > 0; j--) {
            while (size > 0 && pre[stack[size - 1]] <= pre[j]) {
                best = Math.max(best, j - stack[size - 1]);
                size--;
            }
        }
        return best;
    }
}
`,pseudo:`function longestGoodTime(mark, goal)
    n = length(mark)
    size = 0
    best = 0
    pre = new array of n + 1 times 0
    stack = new array of n + 1 times 0
    for i from 0 to n - 1
        pre[i + 1] = pre[i] + mark[i] - goal
    for i from 0 to n
        if size == 0 or pre[i] < pre[stack[size - 1]]
            stack[size] = i
            size = size + 1
    for j from n down to 1
        while size > 0 and pre[stack[size - 1]] <= pre[j]
            best = max(best, j - stack[size - 1])
            size = size - 1
    return best`,python:`from prelude import *


def longest_good_time(mark, goal):
    n = len(mark)
    size = 0
    best = 0
    pre = [0] * (n + 1)
    stack = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + mark[i] - goal
    for i in range(n + 1):
        if size == 0 or pre[i] < pre[stack[size - 1]]:
            stack[size] = i
            size += 1
    for j in range(n, 0, -1):
        while size > 0 and pre[stack[size - 1]] <= pre[j]:
            best = max(best, j - stack[size - 1])
            size -= 1
    return best
`,cpp:`int longestGoodTime(vector<int>& mark, int goal) {
    int n = (int) mark.size(), size = 0, best = 0;
    vector<int> pre(n + 1), stack(n + 1);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + mark[i] - goal;
    for (int i = 0; i <= n; i++) {
        if (size == 0 || pre[i] < pre[stack[size - 1]]) {
            stack[size] = i;
            size++;
        }
    }
    for (int j = n; j > 0; j--) {
        while (size > 0 && pre[stack[size - 1]] <= pre[j]) {
            best = max(best, j - stack[size - 1]);
            size--;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestGoodTime(int[] mark, int goal) {
        int n = mark.Length, size = 0, best = 0;
        int[] pre = new int[n + 1], stack = new int[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + mark[i] - goal;
        for (int i = 0; i <= n; i++) {
            if (size == 0 || pre[i] < pre[stack[size - 1]]) {
                stack[size] = i;
                size++;
            }
        }
        for (int j = n; j > 0; j--) {
            while (size > 0 && pre[stack[size - 1]] <= pre[j]) {
                best = Math.Max(best, j - stack[size - 1]);
                size--;
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestGoodTime(int* mark, int markSize, int goal) {
    int n = markSize, size = 0, best = 0;
    int* pre = calloc(n + 1, sizeof(int));
    int* stack = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + mark[i] - goal;
    for (int i = 0; i <= n; i++) {
        if (size == 0 || pre[i] < pre[stack[size - 1]]) {
            stack[size] = i;
            size++;
        }
    }
    for (int j = n; j > 0; j--) {
        while (size > 0 && pre[stack[size - 1]] <= pre[j]) {
            best = max(best, j - stack[size - 1]);
            size--;
        }
    }
    return best;
}
`}}};export{e as default};