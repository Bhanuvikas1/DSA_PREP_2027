var e={n1581:{question:"A blanket is made of small squares. `blanket[r][c]` is the number of the colour of a square. Squares of the same colour that touch each other up, down, left or right make one patch.\nReturn how many patches the blanket has.",limits:`- 1 to 300 rows and columns, 1 <= blanket[r][c] <= 1,000`,note:`The patches are: the three squares with 1 at the top, the two squares with 2 on the right, the three squares with 2 on the left, and the single 1 in the corner. So there are 4.`,hints:[`Take a square that belongs to no patch yet. It is the start of a new patch.`,`From this square, find all squares of its patch and mark them.`,`Go on only to neighbours with the same colour. The number of starts is the answer.`],solution:`Go through all squares. If a square is not marked yet, a new patch begins, so count it. Then find the whole patch: put the square on a stack and mark it. As long as the stack is not empty, take one square, and look at its four neighbours. Each neighbour with the same colour that is not marked yet is marked and put on the stack. After this, the whole patch is marked and will never be counted again. Each square is put on the stack only once, so the time is O(rows × cols), and the memory is the same.`,tests:{sig:`int countPatches(int[][] blanket)`,tests:[[[[[1,1,2],[2,1,2],[2,2,1]]],`4`],[[[[4]]],`1`],[[[[2],[1],[1],[1],[3]]],`3`],[[[[1,1,2,3,3],[3,1,1,1,2],[1,2,3,1,3],[3,1,3,3,3],[3,2,1,3,1]]],`13`],[[[[2,1,1],[1,1,2]]],`3`],[[[[3,3]]],`1`],[[[[1,2,1],[3,1,2],[2,3,3]]],`8`],[[[[2,1,3,3],[2,3,2,3],[2,3,1,1],[1,2,1,2],[1,1,2,3]]],`11`],[[[[1,2,2,3,3],[3,2,3,2,3]]],`6`],[[[[3],[3],[2]]],`2`],[[[[2,1,3,3,3],[2,1,3,2,1]]],`5`]],seed:581,speed:`12143`},answers:{java:`import java.util.*;

class Solution {
    static int countPatches(int[][] blanket) {
        int rows = blanket.length, cols = blanket[0].length, patches = 0;
        boolean[] seen = new boolean[rows * cols];
        int[] stack = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int start = 0; start < rows * cols; start++) {
            if (seen[start]) continue;
            patches++;
            int size = 0;
            stack[size++] = start;
            seen[start] = true;
            while (size > 0) {
                int cell = stack[--size];
                int r = cell / cols, c = cell % cols;
                for (int d = 0; d < 4; d++) {
                    int y = r + dr[d], x = c + dc[d];
                    if (y < 0 || x < 0 || y == rows || x == cols) continue;
                    if (seen[y * cols + x] || blanket[y][x] != blanket[r][c]) continue;
                    seen[y * cols + x] = true;
                    stack[size++] = y * cols + x;
                }
            }
        }
        return patches;
    }
}
`,pseudo:`function countPatches(blanket)
    rows = length(blanket)
    cols = length(blanket[0])
    patches = 0
    seen = new array of rows * cols times false
    stack = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    for start from 0 to rows * cols - 1
        if seen[start]
            continue
        patches = patches + 1
        size = 0
        stack[size] = start
        size = size + 1
        seen[start] = true
        while size > 0
            size = size - 1
            cell = stack[size]
            r = floor(cell / cols)
            c = cell % cols
            for d from 0 to 3
                y = r + dr[d]
                x = c + dc[d]
                if y < 0 or x < 0 or y == rows or x == cols
                    continue
                if seen[y * cols + x] or blanket[y][x] != blanket[r][c]
                    continue
                seen[y * cols + x] = true
                stack[size] = y * cols + x
                size = size + 1
    return patches`,python:`from prelude import *


def count_patches(blanket):
    rows = len(blanket)
    cols = len(blanket[0])
    patches = 0
    seen = [False] * (rows * cols)
    stack = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    for start in range(rows * cols):
        if seen[start]:
            continue
        patches += 1
        size = 0
        stack[size] = start
        size += 1
        seen[start] = True
        while size > 0:
            size -= 1
            cell = stack[size]
            r = cell // cols
            c = cell % cols
            for d in range(4):
                y = r + dr[d]
                x = c + dc[d]
                if y < 0 or x < 0 or y == rows or x == cols:
                    continue
                if seen[y * cols + x] or blanket[y][x] != blanket[r][c]:
                    continue
                seen[y * cols + x] = True
                stack[size] = y * cols + x
                size += 1
    return patches
`,cpp:`int countPatches(vector<vector<int>>& blanket) {
    int rows = (int) blanket.size(), cols = (int) blanket[0].size(), patches = 0;
    vector<bool> seen(rows * cols);
    vector<int> stack(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    for (int start = 0; start < rows * cols; start++) {
        if (seen[start]) continue;
        patches++;
        int size = 0;
        stack[size++] = start;
        seen[start] = true;
        while (size > 0) {
            int cell = stack[--size];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (seen[y * cols + x] || blanket[y][x] != blanket[r][c]) continue;
                seen[y * cols + x] = true;
                stack[size++] = y * cols + x;
            }
        }
    }
    return patches;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CountPatches(int[][] blanket) {
        int rows = blanket.Length, cols = blanket[0].Length, patches = 0;
        bool[] seen = new bool[rows * cols];
        int[] stack = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int start = 0; start < rows * cols; start++) {
            if (seen[start]) continue;
            patches++;
            int size = 0;
            stack[size++] = start;
            seen[start] = true;
            while (size > 0) {
                int cell = stack[--size];
                int r = cell / cols, c = cell % cols;
                for (int d = 0; d < 4; d++) {
                    int y = r + dr[d], x = c + dc[d];
                    if (y < 0 || x < 0 || y == rows || x == cols) continue;
                    if (seen[y * cols + x] || blanket[y][x] != blanket[r][c]) continue;
                    seen[y * cols + x] = true;
                    stack[size++] = y * cols + x;
                }
            }
        }
        return patches;
    }
}
`,c:`int countPatches(int** blanket, int blanketSize, int* blanketColSize) {
    int rows = blanketSize, cols = blanketColSize[0], patches = 0;
    bool* seen = calloc(rows * cols, sizeof(bool));
    int* stack = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    for (int start = 0; start < rows * cols; start++) {
        if (seen[start]) continue;
        patches++;
        int size = 0;
        stack[size++] = start;
        seen[start] = true;
        while (size > 0) {
            int cell = stack[--size];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (seen[y * cols + x] || blanket[y][x] != blanket[r][c]) continue;
                seen[y * cols + x] = true;
                stack[size++] = y * cols + x;
            }
        }
    }
    return patches;
}
`}},n1582:{question:"In the grid `map`, 1 is land and 0 is water. Water fields that touch each other up, down, left or right belong together. If such a piece of water comes to the edge of the map, it belongs to the sea. If not, it is a lake.\nReturn the number of lakes.",limits:`- 1 to 300 rows and columns`,note:`The single water field on the left is a lake. The one in the third row is a lake too, because corners don’t count. The two fields on the right come to the edge, so they are sea.`,hints:[`Find each piece of water, as in "number of islands".`,`While you walk through a piece, what must you look for?`,`Don’t stop when you find the edge. Go on and mark the whole piece, or the rest looks like a new lake.`],solution:`Go through all fields. If you find water that is not marked yet, walk through the whole piece with a stack and mark all of it. During this walk, remember if any field lies on the edge. If none does, count one lake. It is important to finish the walk also after you have found the edge: if you stop early, the rest of the sea is found later, and it can look like a lake. Another way: first mark all water that is connected to the edge, and then count the pieces that are left. Time and memory O(rows × cols).`,tests:{sig:`int countLakes(int[][] map)`,tests:[[[[[1,1,1,1,1],[1,0,1,0,0],[1,1,0,1,1],[1,1,1,1,1]]],`2`],[[[[0]]],`0`],[[[[1,1,1,0,1,1],[1,0,0,0,1,0],[1,0,1,1,1,0],[0,1,1,1,1,1]]],`0`],[[[[1,1,0,0,1,0],[1,1,1,1,1,1],[0,1,0,1,0,0],[0,1,1,1,0,1],[1,1,0,1,0,1],[1,0,0,0,1,1]]],`1`],[[[[1,0,1,1,0,1,0],[0,0,1,0,1,0,1],[0,1,0,1,0,1,1]]],`2`],[[[[0,1,0],[1,1,1],[0,1,0],[1,1,0]]],`0`],[[[[0,1,1,1],[0,1,1,0],[1,1,1,1],[0,1,1,1],[1,0,0,0],[1,1,0,1]]],`0`],[[[[0,0,1,1,0,1],[1,1,1,1,1,0],[1,1,1,1,1,0]]],`0`],[[[[1,1,0],[1,1,0],[1,1,0],[1,1,1],[1,1,0]]],`0`],[[[[1,1,1,1,0],[1,1,0,1,1],[1,0,1,0,0],[1,0,1,0,0],[0,1,0,1,1],[1,1,0,0,1],[1,1,1,0,1]]],`2`],[[[[0,1,0],[0,0,0],[1,0,1],[1,0,1]]],`0`]],seed:582,speed:`10992`},answers:{java:`import java.util.*;

class Solution {
    static int countLakes(int[][] map) {
        int rows = map.length, cols = map[0].length, lakes = 0;
        boolean[] seen = new boolean[rows * cols];
        int[] stack = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int start = 0; start < rows * cols; start++) {
            if (seen[start] || map[start / cols][start % cols] == 1) continue;
            boolean lake = true;
            int size = 0;
            stack[size++] = start;
            seen[start] = true;
            while (size > 0) {
                int cell = stack[--size];
                int r = cell / cols, c = cell % cols;
                for (int d = 0; d < 4; d++) {
                    int y = r + dr[d], x = c + dc[d];
                    if (y < 0 || x < 0 || y == rows || x == cols) {
                        lake = false;
                    } else if (!seen[y * cols + x] && map[y][x] == 0) {
                        seen[y * cols + x] = true;
                        stack[size++] = y * cols + x;
                    }
                }
            }
            if (lake) lakes++;
        }
        return lakes;
    }
}
`,pseudo:`function countLakes(map)
    rows = length(map)
    cols = length(map[0])
    lakes = 0
    seen = new array of rows * cols times false
    stack = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    for start from 0 to rows * cols - 1
        if seen[start] or map[floor(start / cols)][start % cols] == 1
            continue
        lake = true
        size = 0
        stack[size] = start
        size = size + 1
        seen[start] = true
        while size > 0
            size = size - 1
            cell = stack[size]
            r = floor(cell / cols)
            c = cell % cols
            for d from 0 to 3
                y = r + dr[d]
                x = c + dc[d]
                if y < 0 or x < 0 or y == rows or x == cols
                    lake = false
                else if not seen[y * cols + x] and map[y][x] == 0
                    seen[y * cols + x] = true
                    stack[size] = y * cols + x
                    size = size + 1
        if lake
            lakes = lakes + 1
    return lakes`,python:`from prelude import *


def count_lakes(map_):
    rows = len(map_)
    cols = len(map_[0])
    lakes = 0
    seen = [False] * (rows * cols)
    stack = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    for start in range(rows * cols):
        if seen[start] or map_[start // cols][start % cols] == 1:
            continue
        lake = True
        size = 0
        stack[size] = start
        size += 1
        seen[start] = True
        while size > 0:
            size -= 1
            cell = stack[size]
            r = cell // cols
            c = cell % cols
            for d in range(4):
                y = r + dr[d]
                x = c + dc[d]
                if y < 0 or x < 0 or y == rows or x == cols:
                    lake = False
                elif not seen[y * cols + x] and map_[y][x] == 0:
                    seen[y * cols + x] = True
                    stack[size] = y * cols + x
                    size += 1
        if lake:
            lakes += 1
    return lakes
`,cpp:`int countLakes(vector<vector<int>>& map) {
    int rows = (int) map.size(), cols = (int) map[0].size(), lakes = 0;
    vector<bool> seen(rows * cols);
    vector<int> stack(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    for (int start = 0; start < rows * cols; start++) {
        if (seen[start] || map[start / cols][start % cols] == 1) continue;
        bool lake = true;
        int size = 0;
        stack[size++] = start;
        seen[start] = true;
        while (size > 0) {
            int cell = stack[--size];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) {
                    lake = false;
                } else if (!seen[y * cols + x] && map[y][x] == 0) {
                    seen[y * cols + x] = true;
                    stack[size++] = y * cols + x;
                }
            }
        }
        if (lake) lakes++;
    }
    return lakes;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CountLakes(int[][] map) {
        int rows = map.Length, cols = map[0].Length, lakes = 0;
        bool[] seen = new bool[rows * cols];
        int[] stack = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int start = 0; start < rows * cols; start++) {
            if (seen[start] || map[start / cols][start % cols] == 1) continue;
            bool lake = true;
            int size = 0;
            stack[size++] = start;
            seen[start] = true;
            while (size > 0) {
                int cell = stack[--size];
                int r = cell / cols, c = cell % cols;
                for (int d = 0; d < 4; d++) {
                    int y = r + dr[d], x = c + dc[d];
                    if (y < 0 || x < 0 || y == rows || x == cols) {
                        lake = false;
                    } else if (!seen[y * cols + x] && map[y][x] == 0) {
                        seen[y * cols + x] = true;
                        stack[size++] = y * cols + x;
                    }
                }
            }
            if (lake) lakes++;
        }
        return lakes;
    }
}
`,c:`int countLakes(int** map, int mapSize, int* mapColSize) {
    int rows = mapSize, cols = mapColSize[0], lakes = 0;
    bool* seen = calloc(rows * cols, sizeof(bool));
    int* stack = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    for (int start = 0; start < rows * cols; start++) {
        if (seen[start] || map[start / cols][start % cols] == 1) continue;
        bool lake = true;
        int size = 0;
        stack[size++] = start;
        seen[start] = true;
        while (size > 0) {
            int cell = stack[--size];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) {
                    lake = false;
                } else if (!seen[y * cols + x] && map[y][x] == 0) {
                    seen[y * cols + x] = true;
                    stack[size++] = y * cols + x;
                }
            }
        }
        if (lake) lakes++;
    }
    return lakes;
}
`}},n1583:JSON.parse('{"question":"In the grid `park`, 0 is water and 1 is grass. Water fields that touch each other up, down, left or right make one pond. The city fills each pond that has fewer than `k` fields with earth and lets grass grow there.\\nReturn the grid after this work, as one list: first row 0 from left to right, then row 1, and so on.","limits":"- 1 to 200 rows and columns, 1 <= k <= 40,000","note":"The pond on the left has 2 fields and the one at the bottom has 1. Both are smaller than 3, so they become grass. The pond on the right has 3 fields and stays.","hints":["When do you know how large a pond is? Only after you have seen all of it.","So you have to remember which fields belong to the pond that you are walking through.","If your list of fields is a queue and you never remove anything from it, the whole pond is in it at the end."],"solution":"You know the size of a pond only at the end of the walk. So you must still know its fields then. Use an array as a queue: new fields are added at the end, and a pointer moves through the array. Nothing is ever removed, so after the walk the array holds exactly the fields of this pond, and its size is known. If there are fewer than k fields, go through the array once more and write a 1 on each of them. If not, leave the pond, but it stays marked, so it is not walked through again. Each field is handled at most twice, so the time is O(rows × cols), and so is the memory.","tests":{"sig":"int[] fillPonds(int[][] park, int k)","tests":[[[[[0,1,0,0],[0,1,1,0],[1,0,1,1]],3],"[1,1,0,0,1,1,1,0,1,1,1,1]"],[[[[0,0]],2],"[0,0]"],[[[[1,0,0,0,0,1],[0,0,0,1,0,0]],3],"[1,0,0,0,0,1,0,0,0,1,0,0]"],[[[[0,0,0,0,0],[1,1,0,0,1]],4],"[0,0,0,0,0,1,1,0,0,1]"],[[[[0,1,1],[1,1,0],[1,1,0],[0,0,1],[0,0,1]],3],"[1,1,1,1,1,1,1,1,1,0,0,1,0,0,1]"],[[[[0,1,1,1],[1,1,0,0]],5],"[1,1,1,1,1,1,1,1]"],[[[[1,1,1,1,0],[0,1,1,1,1],[1,0,1,1,1],[1,0,1,1,0]],4],"[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]"],[[[[0,0,0,0],[1,0,1,0]],3],"[0,0,0,0,1,0,1,0]"],[[[[1,1,0,0,0,0],[1,1,0,0,1,0],[1,1,1,1,1,1],[1,1,0,1,1,1]],4],"[1,1,0,0,0,0,1,1,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1]"],[[[[1,0]],4],"[1,1]"],[[[[0,1],[0,0],[1,0],[0,1],[1,1]],2],"[0,1,0,0,1,0,1,1,1,1]"]],"seed":583,"speed":"#80001:703d4c8d"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] fillPonds(int[][] park, int k) {\\n        int rows = park.length, cols = park[0].length;\\n        int[] result = new int[rows * cols];\\n        for (int i = 0; i < rows * cols; i++) result[i] = park[i / cols][i % cols];\\n        boolean[] seen = new boolean[rows * cols];\\n        int[] pond = new int[rows * cols];\\n        int[] dr = {0, 0, 1, -1};\\n        int[] dc = {1, -1, 0, 0};\\n        for (int start = 0; start < rows * cols; start++) {\\n            if (seen[start] || result[start] == 1) continue;\\n            int size = 0;\\n            pond[size++] = start;\\n            seen[start] = true;\\n            int head = 0;\\n            while (head < size) {\\n                int cell = pond[head++];\\n                int r = cell / cols, c = cell % cols;\\n                for (int d = 0; d < 4; d++) {\\n                    int y = r + dr[d], x = c + dc[d];\\n                    if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n                    if (seen[y * cols + x] || result[y * cols + x] == 1) continue;\\n                    seen[y * cols + x] = true;\\n                    pond[size++] = y * cols + x;\\n                }\\n            }\\n            if (size < k) {\\n                for (int i = 0; i < size; i++) result[pond[i]] = 1;\\n            }\\n        }\\n        return result;\\n    }\\n}\\n","pseudo":"function fillPonds(park, k)\\n    rows = length(park)\\n    cols = length(park[0])\\n    result = new array of rows * cols times 0\\n    for i from 0 to rows * cols - 1\\n        result[i] = park[floor(i / cols)][i % cols]\\n    seen = new array of rows * cols times false\\n    pond = new array of rows * cols times 0\\n    dr = [0, 0, 1, -1]\\n    dc = [1, -1, 0, 0]\\n    for start from 0 to rows * cols - 1\\n        if seen[start] or result[start] == 1\\n            continue\\n        size = 0\\n        pond[size] = start\\n        size = size + 1\\n        seen[start] = true\\n        head = 0\\n        while head < size\\n            cell = pond[head]\\n            head = head + 1\\n            r = floor(cell / cols)\\n            c = cell % cols\\n            for d from 0 to 3\\n                y = r + dr[d]\\n                x = c + dc[d]\\n                if y < 0 or x < 0 or y == rows or x == cols\\n                    continue\\n                if seen[y * cols + x] or result[y * cols + x] == 1\\n                    continue\\n                seen[y * cols + x] = true\\n                pond[size] = y * cols + x\\n                size = size + 1\\n        if size < k\\n            for i from 0 to size - 1\\n                result[pond[i]] = 1\\n    return result","python":"from prelude import *\\n\\n\\ndef fill_ponds(park, k):\\n    rows = len(park)\\n    cols = len(park[0])\\n    result = [0] * (rows * cols)\\n    for i in range(rows * cols):\\n        result[i] = park[i // cols][i % cols]\\n    seen = [False] * (rows * cols)\\n    pond = [0] * (rows * cols)\\n    dr = [0, 0, 1, -1]\\n    dc = [1, -1, 0, 0]\\n    for start in range(rows * cols):\\n        if seen[start] or result[start] == 1:\\n            continue\\n        size = 0\\n        pond[size] = start\\n        size += 1\\n        seen[start] = True\\n        head = 0\\n        while head < size:\\n            cell = pond[head]\\n            head += 1\\n            r = cell // cols\\n            c = cell % cols\\n            for d in range(4):\\n                y = r + dr[d]\\n                x = c + dc[d]\\n                if y < 0 or x < 0 or y == rows or x == cols:\\n                    continue\\n                if seen[y * cols + x] or result[y * cols + x] == 1:\\n                    continue\\n                seen[y * cols + x] = True\\n                pond[size] = y * cols + x\\n                size += 1\\n        if size < k:\\n            for i in range(size):\\n                result[pond[i]] = 1\\n    return result\\n","cpp":"vector<int> fillPonds(vector<vector<int>>& park, int k) {\\n    int rows = (int) park.size(), cols = (int) park[0].size();\\n    vector<int> result(rows * cols);\\n    for (int i = 0; i < rows * cols; i++) result[i] = park[i / cols][i % cols];\\n    vector<bool> seen(rows * cols);\\n    vector<int> pond(rows * cols);\\n    vector<int> dr = {0, 0, 1, -1};\\n    vector<int> dc = {1, -1, 0, 0};\\n    for (int start = 0; start < rows * cols; start++) {\\n        if (seen[start] || result[start] == 1) continue;\\n        int size = 0;\\n        pond[size++] = start;\\n        seen[start] = true;\\n        int head = 0;\\n        while (head < size) {\\n            int cell = pond[head++];\\n            int r = cell / cols, c = cell % cols;\\n            for (int d = 0; d < 4; d++) {\\n                int y = r + dr[d], x = c + dc[d];\\n                if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n                if (seen[y * cols + x] || result[y * cols + x] == 1) continue;\\n                seen[y * cols + x] = true;\\n                pond[size++] = y * cols + x;\\n            }\\n        }\\n        if (size < k) {\\n            for (int i = 0; i < size; i++) result[pond[i]] = 1;\\n        }\\n    }\\n    return result;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] FillPonds(int[][] park, int k) {\\n        int rows = park.Length, cols = park[0].Length;\\n        int[] result = new int[rows * cols];\\n        for (int i = 0; i < rows * cols; i++) result[i] = park[i / cols][i % cols];\\n        bool[] seen = new bool[rows * cols];\\n        int[] pond = new int[rows * cols];\\n        int[] dr = {0, 0, 1, -1};\\n        int[] dc = {1, -1, 0, 0};\\n        for (int start = 0; start < rows * cols; start++) {\\n            if (seen[start] || result[start] == 1) continue;\\n            int size = 0;\\n            pond[size++] = start;\\n            seen[start] = true;\\n            int head = 0;\\n            while (head < size) {\\n                int cell = pond[head++];\\n                int r = cell / cols, c = cell % cols;\\n                for (int d = 0; d < 4; d++) {\\n                    int y = r + dr[d], x = c + dc[d];\\n                    if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n                    if (seen[y * cols + x] || result[y * cols + x] == 1) continue;\\n                    seen[y * cols + x] = true;\\n                    pond[size++] = y * cols + x;\\n                }\\n            }\\n            if (size < k) {\\n                for (int i = 0; i < size; i++) result[pond[i]] = 1;\\n            }\\n        }\\n        return result;\\n    }\\n}\\n","c":"int* fillPonds(int** park, int parkSize, int* parkColSize, int k, int* returnSize) {\\n    int rows = parkSize, cols = parkColSize[0];\\n    int* result = calloc(rows * cols, sizeof(int));\\n    for (int i = 0; i < rows * cols; i++) result[i] = park[i / cols][i % cols];\\n    bool* seen = calloc(rows * cols, sizeof(bool));\\n    int* pond = calloc(rows * cols, sizeof(int));\\n    int dr[] = {0, 0, 1, -1};\\n    int dc[] = {1, -1, 0, 0};\\n    for (int start = 0; start < rows * cols; start++) {\\n        if (seen[start] || result[start] == 1) continue;\\n        int size = 0;\\n        pond[size++] = start;\\n        seen[start] = true;\\n        int head = 0;\\n        while (head < size) {\\n            int cell = pond[head++];\\n            int r = cell / cols, c = cell % cols;\\n            for (int d = 0; d < 4; d++) {\\n                int y = r + dr[d], x = c + dc[d];\\n                if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n                if (seen[y * cols + x] || result[y * cols + x] == 1) continue;\\n                seen[y * cols + x] = true;\\n                pond[size++] = y * cols + x;\\n            }\\n        }\\n        if (size < k) {\\n            for (int i = 0; i < size; i++) result[pond[i]] = 1;\\n        }\\n    }\\n    *returnSize = rows * cols;\\n    return result;\\n}\\n"}}'),n1584:{question:"In the grid `land`, 1 is a field and 0 is something else. Fields that touch each other up, down, left or right belong to one farmer. Each farmer builds a fence around their land: on each side of a field where there is no field of their own next to it. That is also true at the edge of the grid and around holes in the land. Each side has a length of 1.\nReturn the length of the longest fence of one farmer, or 0 if there are no fields.",limits:`- 1 to 300 rows and columns`,note:`The farmer on the left has 3 fields. They have 12 sides, and 4 of them lie between two own fields, so the fence has a length of 8. The farmer on the right also has 3 fields and a fence of 8.`,hints:[`First look at one single field. On which of its four sides does it need a fence?`,`A side needs a fence if the neighbour is outside of the grid or a 0.`,`Walk through the land of one farmer and add up the sides of all fields.`],solution:`Find the land of each farmer with a walk through all connected fields. For each field, look at its four neighbours. If a neighbour is outside of the grid or a 0, this side needs a fence, so add 1. If it is a field, it belongs to the same farmer, so there is no fence, and the field is visited if it was not marked yet. After the walk, compare the sum with the longest fence. Holes in the land need no special care, because their sides are counted in the same way. Time and memory O(rows × cols).`,tests:{sig:`int longestFence(int[][] land)`,tests:[[[[[1,1,0,1],[1,0,0,1],[0,0,0,1]]],`8`],[[[[0,0]]],`0`],[[[[1,0,1,0]]],`4`],[[[[0,1,1,1],[0,1,1,1],[0,1,0,0],[1,1,1,1],[1,0,0,1]]],`24`],[[[[1,0,0,1,0],[1,1,0,1,0],[1,1,1,1,1]]],`20`],[[[[1,0],[1,0],[0,1]]],`6`],[[[[1,0,1,1,1,1],[1,1,1,1,1,0],[1,1,1,1,1,1],[1,1,0,1,0,1],[1,1,0,1,1,1]]],`34`],[[[[0,1,1,1,1,0]]],`10`],[[[[1],[0],[0]]],`4`],[[[[0,1,1],[1,1,1],[1,1,0],[1,1,1]]],`16`],[[[[0,0,1],[1,0,0],[1,0,1],[0,1,1]]],`8`]],seed:584,speed:`584`},answers:{java:`import java.util.*;

class Solution {
    static int longestFence(int[][] land) {
        int rows = land.length, cols = land[0].length, best = 0;
        boolean[] seen = new boolean[rows * cols];
        int[] stack = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int start = 0; start < rows * cols; start++) {
            if (seen[start] || land[start / cols][start % cols] == 0) continue;
            int size = 0, fence = 0;
            stack[size++] = start;
            seen[start] = true;
            while (size > 0) {
                int cell = stack[--size];
                int r = cell / cols, c = cell % cols;
                for (int d = 0; d < 4; d++) {
                    int y = r + dr[d], x = c + dc[d];
                    if (y < 0 || x < 0 || y == rows || x == cols || land[y][x] == 0) {
                        fence++;
                    } else if (!seen[y * cols + x]) {
                        seen[y * cols + x] = true;
                        stack[size++] = y * cols + x;
                    }
                }
            }
            best = Math.max(best, fence);
        }
        return best;
    }
}
`,pseudo:`function longestFence(land)
    rows = length(land)
    cols = length(land[0])
    best = 0
    seen = new array of rows * cols times false
    stack = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    for start from 0 to rows * cols - 1
        if seen[start] or land[floor(start / cols)][start % cols] == 0
            continue
        size = 0
        fence = 0
        stack[size] = start
        size = size + 1
        seen[start] = true
        while size > 0
            size = size - 1
            cell = stack[size]
            r = floor(cell / cols)
            c = cell % cols
            for d from 0 to 3
                y = r + dr[d]
                x = c + dc[d]
                if y < 0 or x < 0 or y == rows or x == cols or land[y][x] == 0
                    fence = fence + 1
                else if not seen[y * cols + x]
                    seen[y * cols + x] = true
                    stack[size] = y * cols + x
                    size = size + 1
        best = max(best, fence)
    return best`,python:`from prelude import *


def longest_fence(land):
    rows = len(land)
    cols = len(land[0])
    best = 0
    seen = [False] * (rows * cols)
    stack = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    for start in range(rows * cols):
        if seen[start] or land[start // cols][start % cols] == 0:
            continue
        size = 0
        fence = 0
        stack[size] = start
        size += 1
        seen[start] = True
        while size > 0:
            size -= 1
            cell = stack[size]
            r = cell // cols
            c = cell % cols
            for d in range(4):
                y = r + dr[d]
                x = c + dc[d]
                if y < 0 or x < 0 or y == rows or x == cols or land[y][x] == 0:
                    fence += 1
                elif not seen[y * cols + x]:
                    seen[y * cols + x] = True
                    stack[size] = y * cols + x
                    size += 1
        best = max(best, fence)
    return best
`,cpp:`int longestFence(vector<vector<int>>& land) {
    int rows = (int) land.size(), cols = (int) land[0].size(), best = 0;
    vector<bool> seen(rows * cols);
    vector<int> stack(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    for (int start = 0; start < rows * cols; start++) {
        if (seen[start] || land[start / cols][start % cols] == 0) continue;
        int size = 0, fence = 0;
        stack[size++] = start;
        seen[start] = true;
        while (size > 0) {
            int cell = stack[--size];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols || land[y][x] == 0) {
                    fence++;
                } else if (!seen[y * cols + x]) {
                    seen[y * cols + x] = true;
                    stack[size++] = y * cols + x;
                }
            }
        }
        best = max(best, fence);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestFence(int[][] land) {
        int rows = land.Length, cols = land[0].Length, best = 0;
        bool[] seen = new bool[rows * cols];
        int[] stack = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int start = 0; start < rows * cols; start++) {
            if (seen[start] || land[start / cols][start % cols] == 0) continue;
            int size = 0, fence = 0;
            stack[size++] = start;
            seen[start] = true;
            while (size > 0) {
                int cell = stack[--size];
                int r = cell / cols, c = cell % cols;
                for (int d = 0; d < 4; d++) {
                    int y = r + dr[d], x = c + dc[d];
                    if (y < 0 || x < 0 || y == rows || x == cols || land[y][x] == 0) {
                        fence++;
                    } else if (!seen[y * cols + x]) {
                        seen[y * cols + x] = true;
                        stack[size++] = y * cols + x;
                    }
                }
            }
            best = Math.Max(best, fence);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestFence(int** land, int landSize, int* landColSize) {
    int rows = landSize, cols = landColSize[0], best = 0;
    bool* seen = calloc(rows * cols, sizeof(bool));
    int* stack = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    for (int start = 0; start < rows * cols; start++) {
        if (seen[start] || land[start / cols][start % cols] == 0) continue;
        int size = 0, fence = 0;
        stack[size++] = start;
        seen[start] = true;
        while (size > 0) {
            int cell = stack[--size];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols || land[y][x] == 0) {
                    fence++;
                } else if (!seen[y * cols + x]) {
                    seen[y * cols + x] = true;
                    stack[size++] = y * cols + x;
                }
            }
        }
        best = max(best, fence);
    }
    return best;
}
`}}};export{e as default};