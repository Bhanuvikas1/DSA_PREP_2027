var e={n1601:{question:"`height[r][c]` is the height of a field in the hills. A ball can roll from a field to a neighbour (up, down, left or right) if the neighbour is lower. There is a hole at field [row, col].\nReturn from how many fields a ball can come to the hole, if it always rolls the way that you want. The hole itself counts too.",limits:`- 1 to 300 rows and columns, 0 <= height[r][c] <= 1,000,000`,note:`The hole has the height 2. A ball can come from 3, 4, 5, 6, 7, 8 and 9. The other field with a 2 is not higher, so its ball doesn’t move. With the hole, these are 8 fields.`,hints:[`You could start at each field and let the ball roll. How long does that take?`,`Turn it around: start at the hole. From where can a ball come directly into it?`,`So climb: go to each neighbour that is higher, and mark it.`],solution:`Starting at each field would walk over the same hills again and again. Turn the question around. Start at the hole and climb: go from a field to each neighbour that is higher. If you can climb from the hole to a field, a ball can roll down the same way. Mark each field when you reach it, and count the marked fields. Each field is handled once, so the time is O(rows × cols), and not the square of it. Memory O(rows × cols).`,tests:{sig:`int fieldsAbove(int[][] height, int row, int col)`,tests:[[[[[5,4,3],[6,9,2],[7,8,2]],1,2],`8`],[[[[1,1]],0,0],`1`],[[[[9,7,8,5,3],[2,3,7,0,2],[7,7,7,6,8]],0,1],`3`],[[[[8,5,9,2,2],[4,1,2,7,9],[6,5,6,8,3],[5,5,9,8,6]],0,4],`2`],[[[[7,8,7],[4,5,9],[3,0,6],[1,5,5]],2,2],`2`],[[[[4,2,2,8,6],[6,0,7,5,4],[2,2,0,1,4]],0,1],`3`],[[[[3,0,2,4],[6,1,4,4],[9,1,8,6]],1,1],`5`],[[[[9,4,7,1],[7,6,3,1]],0,2],`1`],[[[[2,1],[5,9]],1,1],`1`],[[[[0,3,9,6,2],[1,8,7,5,6],[2,5,5,2,1],[0,5,4,6,0]],2,2],`4`],[[[[0,7,8,1,9],[8,2,4,0,0],[8,7,1,9,5],[4,0,6,0,4]],1,2],`2`]],seed:601,speed:`86894`},answers:{java:`import java.util.*;

class Solution {
    static int fieldsAbove(int[][] height, int row, int col) {
        int rows = height.length, cols = height[0].length;
        boolean[] seen = new boolean[rows * cols];
        int[] queue = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int size = 0;
        queue[size++] = row * cols + col;
        seen[row * cols + col] = true;
        int head = 0;
        while (head < size) {
            int cell = queue[head++];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (seen[y * cols + x] || height[y][x] <= height[r][c]) continue;
                seen[y * cols + x] = true;
                queue[size++] = y * cols + x;
            }
        }
        return size;
    }
}
`,pseudo:`function fieldsAbove(height, row, col)
    rows = length(height)
    cols = length(height[0])
    seen = new array of rows * cols times false
    queue = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    size = 0
    queue[size] = row * cols + col
    size = size + 1
    seen[row * cols + col] = true
    head = 0
    while head < size
        cell = queue[head]
        head = head + 1
        r = floor(cell / cols)
        c = cell % cols
        for d from 0 to 3
            y = r + dr[d]
            x = c + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols
                continue
            if seen[y * cols + x] or height[y][x] <= height[r][c]
                continue
            seen[y * cols + x] = true
            queue[size] = y * cols + x
            size = size + 1
    return size`,python:`from prelude import *


def fields_above(height, row, col):
    rows = len(height)
    cols = len(height[0])
    seen = [False] * (rows * cols)
    queue = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    size = 0
    queue[size] = row * cols + col
    size += 1
    seen[row * cols + col] = True
    head = 0
    while head < size:
        cell = queue[head]
        head += 1
        r = cell // cols
        c = cell % cols
        for d in range(4):
            y = r + dr[d]
            x = c + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols:
                continue
            if seen[y * cols + x] or height[y][x] <= height[r][c]:
                continue
            seen[y * cols + x] = True
            queue[size] = y * cols + x
            size += 1
    return size
`,cpp:`int fieldsAbove(vector<vector<int>>& height, int row, int col) {
    int rows = (int) height.size(), cols = (int) height[0].size();
    vector<bool> seen(rows * cols);
    vector<int> queue(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    int size = 0;
    queue[size++] = row * cols + col;
    seen[row * cols + col] = true;
    int head = 0;
    while (head < size) {
        int cell = queue[head++];
        int r = cell / cols, c = cell % cols;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (seen[y * cols + x] || height[y][x] <= height[r][c]) continue;
            seen[y * cols + x] = true;
            queue[size++] = y * cols + x;
        }
    }
    return size;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FieldsAbove(int[][] height, int row, int col) {
        int rows = height.Length, cols = height[0].Length;
        bool[] seen = new bool[rows * cols];
        int[] queue = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int size = 0;
        queue[size++] = row * cols + col;
        seen[row * cols + col] = true;
        int head = 0;
        while (head < size) {
            int cell = queue[head++];
            int r = cell / cols, c = cell % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (seen[y * cols + x] || height[y][x] <= height[r][c]) continue;
                seen[y * cols + x] = true;
                queue[size++] = y * cols + x;
            }
        }
        return size;
    }
}
`,c:`int fieldsAbove(int** height, int heightSize, int* heightColSize, int row, int col) {
    int rows = heightSize, cols = heightColSize[0];
    bool* seen = calloc(rows * cols, sizeof(bool));
    int* queue = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    int size = 0;
    queue[size++] = row * cols + col;
    seen[row * cols + col] = true;
    int head = 0;
    while (head < size) {
        int cell = queue[head++];
        int r = cell / cols, c = cell % cols;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (seen[y * cols + x] || height[y][x] <= height[r][c]) continue;
            seen[y * cols + x] = true;
            queue[size++] = y * cols + x;
        }
    }
    return size;
}
`}},n1602:{question:"A town has `n` crossings, numbered from 0, and only one-way streets. `streets[i]` = [a, b] lets you drive from a to b, but not back. The hospital stands at crossing `h`.\nReturn an array: for each crossing, the smallest number of streets that an ambulance must drive to come to the hospital, or -1 if there is no way.",limits:`- 1 <= n <= 50,000, 0 to 100,000 streets`,note:`From 1 it is one street. From 0 and 3 there are two: first to 1, then to 2. The hospital itself has 0. From 4 there is no street at all.`,hints:[`There are many starts, but only one goal. From where should the search begin?`,`Begin at the hospital, and drive each street in the wrong direction.`,`For each crossing, write down from where a street comes to it. Then do a normal search in rounds.`],solution:`All crossings look for the same goal, so search from the goal. If you drive all streets in the wrong direction, the distance from the hospital to a crossing is the same as the real distance from this crossing to the hospital. So for each crossing, make a list of all crossings from which a street comes. Then start at the hospital with 0, and go in rounds: each new crossing gets the number of the one before plus 1. All that are never reached keep the -1. One search is enough for all answers. Time O(n + streets), and the same memory.`,tests:{sig:`int[] waysToHospital(int n, int[][] streets, int h)`,tests:[[[5,[[0,1],[1,2],[3,1],[2,4],[0,3]],2],`[2,1,0,2,-1]`],[[2,[[0,1]],0],`[0,-1]`],[[2,[[0,1],[1,0]],0],`[0,1]`],[[4,[[0,2],[3,1],[2,0],[1,2],[1,3],[1,0]],3],`[-1,1,-1,0]`],[[6,[[2,1],[4,5],[2,5],[3,5],[5,0],[1,3]],1],`[-1,0,1,-1,-1,-1]`],[[7,[[0,2],[2,3],[2,1],[5,4],[5,0],[5,3],[5,6],[1,2],[2,4]],6],`[-1,-1,-1,-1,-1,1,0]`],[[9,[[3,7],[3,0],[7,5],[5,8],[3,4],[4,8],[3,5],[2,6],[0,3],[6,1],[6,3]],8],`[3,-1,4,2,1,1,3,2,0]`],[[11,[[1,10],[2,8],[9,2],[5,1],[7,6],[2,10],[9,3],[1,5],[2,7],[3,0],[2,1],[3,5],[5,0]],8],`[-1,-1,1,-1,-1,-1,-1,-1,0,2,-1]`],[[12,[[11,1],[4,8],[5,0],[10,1],[7,4],[0,4],[9,3],[0,3],[0,6],[1,11],[8,1],[2,7],[11,3]],11],`[4,1,5,-1,3,5,-1,4,2,-1,2,0]`],[[12,[[10,11],[8,7],[8,9],[6,3],[7,5],[7,4],[5,0],[4,6],[11,8],[2,5],[1,9],[10,9],[1,10],[0,5]],0],`[0,6,2,-1,-1,1,-1,2,3,-1,5,4]`],[[12,[[5,7],[8,0],[1,9],[9,6],[7,10],[8,5],[2,4],[3,1],[3,5],[6,3],[11,9],[1,4],[2,11]],8],`[-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1]`]],seed:602,speed:`#148788:5ab578ee`},answers:{java:`import java.util.*;

class Solution {
    static int[] waysToHospital(int n, int[][] streets, int h) {
        List<List<Integer>> from = new ArrayList<>();
        for (int i = 0; i < n; i++) from.add(new ArrayList<>());
        for (int[] s : streets) from.get(s[1]).add(s[0]);
        int[] far = new int[n];
        int[] queue = new int[n];
        for (int i = 0; i < n; i++) far[i] = -1;
        far[h] = 0;
        int size = 0;
        queue[size++] = h;
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            for (int before : from.get(now)) {
                if (far[before] >= 0) continue;
                far[before] = far[now] + 1;
                queue[size++] = before;
            }
        }
        return far;
    }
}
`,pseudo:`function waysToHospital(n, streets, h)
    from = new list
    repeat n times
        from.add(new list)
    for each s in streets
        from[s[1]].add(s[0])
    far = new array of n times 0
    queue = new array of n times 0
    for i from 0 to n - 1
        far[i] = -1
    far[h] = 0
    size = 0
    queue[size] = h
    size = size + 1
    head = 0
    while head < size
        now = queue[head]
        head = head + 1
        for each before in from[now]
            if far[before] >= 0
                continue
            far[before] = far[now] + 1
            queue[size] = before
            size = size + 1
    return far`,python:`from prelude import *


def ways_to_hospital(n, streets, h):
    from_ = [[] for _ in range(n)]
    for s in streets:
        from_[s[1]].append(s[0])
    far = [0] * n
    queue = [0] * n
    for i in range(n):
        far[i] = -1
    far[h] = 0
    size = 0
    queue[size] = h
    size += 1
    head = 0
    while head < size:
        now = queue[head]
        head += 1
        for before in from_[now]:
            if far[before] >= 0:
                continue
            far[before] = far[now] + 1
            queue[size] = before
            size += 1
    return far
`,cpp:`vector<int> waysToHospital(int n, vector<vector<int>>& streets, int h) {
    vector<vector<int>> from;
    for (int i = 0; i < n; i++) from.push_back({});
    for (auto& s : streets) from[s[1]].push_back(s[0]);
    vector<int> far(n);
    vector<int> queue(n);
    for (int i = 0; i < n; i++) far[i] = -1;
    far[h] = 0;
    int size = 0;
    queue[size++] = h;
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int before : from[now]) {
            if (far[before] >= 0) continue;
            far[before] = far[now] + 1;
            queue[size++] = before;
        }
    }
    return far;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] WaysToHospital(int n, int[][] streets, int h) {
        List<List<int>> from = new List<List<int>>();
        for (int i = 0; i < n; i++) from.Add(new List<int>());
        foreach (int[] s in streets) from[s[1]].Add(s[0]);
        int[] far = new int[n];
        int[] queue = new int[n];
        for (int i = 0; i < n; i++) far[i] = -1;
        far[h] = 0;
        int size = 0;
        queue[size++] = h;
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            foreach (int before in from[now]) {
                if (far[before] >= 0) continue;
                far[before] = far[now] + 1;
                queue[size++] = before;
            }
        }
        return far;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int* waysToHospital(int n, int** streets, int streetsSize, int* streetsColSize, int h, int* returnSize) {
    List* from = calloc(n, sizeof(List));
    for (int j = 0; j < streetsSize; j++) {
        int* s = streets[j];
        list_add(&from[s[1]], s[0]);
    }
    int* far = calloc(n, sizeof(int));
    int* queue = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) far[i] = -1;
    far[h] = 0;
    int size = 0;
    queue[size++] = h;
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int j = 0; j < from[now].last; j++) {
            int before = from[now].data[j];
            if (far[before] >= 0) continue;
            far[before] = far[now] + 1;
            queue[size++] = before;
        }
    }
    *returnSize = n;
    return far;
}
`}},n1603:{question:"A town has `n` places, numbered from 0, and only one-way streets. `streets[i]` = [a, b] goes from a to b. You live at place `home`. You would like to visit a friend only if you can drive there and also drive back home.\nReturn the number of places for which both are possible. Your home counts too.",limits:`- 1 <= n <= 50,000, 0 to 100,000 streets`,note:`Places 1 and 2 are on a circle with your home. You can drive to 3, but not back. From 4 you could come home, but you can’t drive there.`,hints:[`One search from home shows all places that you can drive to.`,`And which places can drive to your home? That is the same search with all streets turned around.`,`Count the places that both searches have found.`],solution:`Two searches from home are enough. The first one uses the streets as they are and finds all places that you can drive to. The second one uses all streets in the wrong direction and finds all places from which you can come home. A place counts if both searches have found it. Write the search as one function that gets the lists of neighbours, and call it once with the normal lists and once with the turned ones. Starting a search at each place to see if it comes home would take n times as long. Time O(n + streets), and the same memory.`,tests:{sig:`int thereAndBack(int n, int[][] streets, int home)`,tests:[[[5,[[0,1],[1,2],[2,0],[2,3],[4,0]],0],`3`],[[3,[[0,1],[0,2]],0],`1`],[[2,[[0,1],[1,0]],1],`2`],[[4,[[2,3],[1,3],[1,2],[3,2],[0,3],[3,0]],2],`3`],[[6,[[4,5],[0,2],[3,2],[2,3],[0,3],[0,5],[2,4],[1,3],[5,1]],0],`1`],[[7,[[2,4],[6,2],[4,5],[6,0],[0,5],[6,3],[6,4],[6,5],[2,6],[2,3]],5],`1`],[[9,[[5,1],[1,4],[7,1],[6,5],[7,0],[6,3],[5,3],[5,7],[3,1],[3,4],[6,8],[3,8],[1,2]],8],`1`],[[11,[[10,6],[7,3],[10,7],[4,5],[7,10],[8,0],[1,8],[3,4],[10,4],[0,10],[5,7],[10,1],[6,2],[2,7]],7],`10`],[[12,[[1,4],[2,6],[11,9],[7,4],[4,8],[3,4],[0,10],[0,6],[7,6],[6,7],[1,9],[11,5],[8,10],[11,6],[3,10],[9,11]],9],`2`],[[12,[[10,5],[6,3],[7,1],[2,9],[7,3],[1,7],[9,3],[2,1],[2,5],[4,3],[1,8],[3,11],[0,11],[7,0],[5,7],[7,5]],9],`1`],[[12,[[7,6],[5,8],[10,1],[0,9],[9,5],[6,11],[6,3],[2,0],[0,2],[10,2],[4,11],[7,9],[8,4],[4,9],[2,5]],9],`4`]],seed:603,speed:`29270`},answers:{java:`import java.util.*;

class Solution {
    static int thereAndBack(int n, int[][] streets, int home) {
        List<List<Integer>> to = new ArrayList<>();
        List<List<Integer>> from = new ArrayList<>();
        for (int i = 0; i < n; i++) to.add(new ArrayList<>());
        for (int i = 0; i < n; i++) from.add(new ArrayList<>());
        for (int[] s : streets) {
            to.get(s[0]).add(s[1]);
            from.get(s[1]).add(s[0]);
        }
        boolean[] there = search(to, home, n);
        boolean[] back = search(from, home, n);
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (there[i] && back[i]) count++;
        }
        return count;
    }
    static boolean[] search(List<List<Integer>> next, int start, int n) {
        boolean[] seen = new boolean[n];
        int[] queue = new int[n];
        int size = 0;
        queue[size++] = start;
        seen[start] = true;
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            for (int place : next.get(now)) {
                if (seen[place]) continue;
                seen[place] = true;
                queue[size++] = place;
            }
        }
        return seen;
    }
}
`,pseudo:`function thereAndBack(n, streets, home)
    to = new list
    from = new list
    repeat n times
        to.add(new list)
    repeat n times
        from.add(new list)
    for each s in streets
        to[s[0]].add(s[1])
        from[s[1]].add(s[0])
    there = search(to, home, n)
    back = search(from, home, n)
    count = 0
    for i from 0 to n - 1
        if there[i] and back[i]
            count = count + 1
    return count

function search(next, start, n)
    seen = new array of n times false
    queue = new array of n times 0
    size = 0
    queue[size] = start
    size = size + 1
    seen[start] = true
    head = 0
    while head < size
        now = queue[head]
        head = head + 1
        for each place in next[now]
            if seen[place]
                continue
            seen[place] = true
            queue[size] = place
            size = size + 1
    return seen`,python:`from prelude import *


def there_and_back(n, streets, home):
    to = []
    from_ = []
    for _ in range(n):
        to.append([])
    for _ in range(n):
        from_.append([])
    for s in streets:
        to[s[0]].append(s[1])
        from_[s[1]].append(s[0])
    there = search(to, home, n)
    back = search(from_, home, n)
    count = 0
    for i in range(n):
        if there[i] and back[i]:
            count += 1
    return count


def search(next_, start, n):
    seen = [False] * n
    queue = [0] * n
    size = 0
    queue[size] = start
    size += 1
    seen[start] = True
    head = 0
    while head < size:
        now = queue[head]
        head += 1
        for place in next_[now]:
            if seen[place]:
                continue
            seen[place] = True
            queue[size] = place
            size += 1
    return seen
`,cpp:`vector<bool> search(vector<vector<int>>& next, int start, int n) {
    vector<bool> seen(n);
    vector<int> queue(n);
    int size = 0;
    queue[size++] = start;
    seen[start] = true;
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int place : next[now]) {
            if (seen[place]) continue;
            seen[place] = true;
            queue[size++] = place;
        }
    }
    return seen;
}

int thereAndBack(int n, vector<vector<int>>& streets, int home) {
    vector<vector<int>> to;
    vector<vector<int>> from;
    for (int i = 0; i < n; i++) to.push_back({});
    for (int i = 0; i < n; i++) from.push_back({});
    for (auto& s : streets) {
        to[s[0]].push_back(s[1]);
        from[s[1]].push_back(s[0]);
    }
    vector<bool> there = search(to, home, n);
    vector<bool> back = search(from, home, n);
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (there[i] && back[i]) count++;
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ThereAndBack(int n, int[][] streets, int home) {
        List<List<int>> to = new List<List<int>>();
        List<List<int>> from = new List<List<int>>();
        for (int i = 0; i < n; i++) to.Add(new List<int>());
        for (int i = 0; i < n; i++) from.Add(new List<int>());
        foreach (int[] s in streets) {
            to[s[0]].Add(s[1]);
            from[s[1]].Add(s[0]);
        }
        bool[] there = Search(to, home, n);
        bool[] back = Search(from, home, n);
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (there[i] && back[i]) count++;
        }
        return count;
    }

    static bool[] Search(List<List<int>> next, int start, int n) {
        bool[] seen = new bool[n];
        int[] queue = new int[n];
        int size = 0;
        queue[size++] = start;
        seen[start] = true;
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            foreach (int place in next[now]) {
                if (seen[place]) continue;
                seen[place] = true;
                queue[size++] = place;
            }
        }
        return seen;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static bool* search(List* next, int start, int n) {
    bool* seen = calloc(n, sizeof(bool));
    int* queue = calloc(n, sizeof(int));
    int size = 0;
    queue[size++] = start;
    seen[start] = true;
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int i = 0; i < next[now].last; i++) {
            int place = next[now].data[i];
            if (seen[place]) continue;
            seen[place] = true;
            queue[size++] = place;
        }
    }
    return seen;
}

int thereAndBack(int n, int** streets, int streetsSize, int* streetsColSize, int home) {
    List* to = calloc(n, sizeof(List));
    List* from = calloc(n, sizeof(List));
    for (int j = 0; j < streetsSize; j++) {
        int* s = streets[j];
        list_add(&to[s[0]], s[1]);
        list_add(&from[s[1]], s[0]);
    }
    bool* there = search(to, home, n);
    bool* back = search(from, home, n);
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (there[i] && back[i]) count++;
    }
    return count;
}
`}},n1604:{question:"A railway has `n` stations with old numbers from 0 to n - 1. `tracks[i]` = [a, b] connects two stations in both directions. The stations get new numbers. Station 0 gets the new number 0. Then you take the stations in the order of their **new** numbers. Each of them looks at its tracks, in the order in which they stand in the list. If the station at the other end has no new number yet, it gets the next free one.\nReturn an array: for each old number, the new number, or -1 for stations that get none.",limits:`- 1 <= n <= 50,000, 0 to 100,000 different tracks`,note:`Station 0 looks at its tracks: 2 gets the new number 1, and 1 gets the new number 2. Then station 2 looks: 3 gets the new number 3. Station 4 has no tracks.`,hints:[`Make a list of neighbours for each station, in the order of the tracks.`,`Which station looks next? The one that got its number first. What is this kind of list called?`,`One array with the new numbers also tells you who was visited already.`],solution:`The stations look in the order in which they got their numbers. So whoever comes first is served first: this is a queue. Make a list of neighbours for each station, and add the tracks in the given order. Put station 0 into the queue with the new number 0. Then take the next station, and give each neighbour without a number the next free one. That is the number of stations in the queue. Write the number down **before** you go on. The array from old to new numbers does two jobs: it is the answer, and it stops you from going around a circle for ever. When you copy a graph, you need the same kind of map. Time O(n + tracks), and the same memory.`,tests:{sig:`int[] newNumbers(int n, int[][] tracks)`,tests:[[[5,[[2,0],[0,1],[1,3],[3,2]]],`[0,2,1,3,-1]`],[[3,[[1,2]]],`[0,-1,-1]`],[[2,[[0,1]]],`[0,1]`],[[4,[[1,2],[0,1]]],`[0,1,2,-1]`],[[6,[[1,0],[3,2],[3,5],[4,2],[4,5]]],`[0,1,-1,-1,-1,-1]`],[[7,[[4,1],[5,4],[1,0],[5,1],[4,0],[6,3]]],`[0,1,-1,-1,2,3,-1]`],[[9,[[8,6],[0,1],[4,1],[6,2],[3,7],[6,7],[0,7],[8,2],[6,0]]],`[0,1,7,5,4,-1,3,2,6]`],[[11,[[1,6],[6,3],[1,7],[8,3],[4,3],[0,8],[6,0],[3,5],[2,4],[3,1]]],`[0,4,8,3,5,6,2,7,1,-1,-1]`],[[12,[[0,3],[9,7],[11,10],[11,1],[6,10],[11,4],[11,0],[4,9],[7,10],[8,3]]],`[0,5,-1,1,6,-1,7,8,3,9,4,2]`],[[12,[[4,3],[8,2],[8,1],[1,3],[6,3],[8,3],[9,6],[1,4],[5,11],[6,10],[3,11]]],`[0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]`],[[12,[[6,11],[10,2],[5,11],[9,11],[10,5],[9,1],[4,3],[2,3],[3,6],[7,8]]],`[0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]`]],seed:604,speed:`#284292:600ebeb6`},answers:{java:`import java.util.*;

class Solution {
    static int[] newNumbers(int n, int[][] tracks) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] t : tracks) {
            next.get(t[0]).add(t[1]);
            next.get(t[1]).add(t[0]);
        }
        int[] number = new int[n];
        int[] queue = new int[n];
        for (int i = 0; i < n; i++) number[i] = -1;
        int size = 0;
        number[0] = size;
        queue[size++] = 0;
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            for (int other : next.get(now)) {
                if (number[other] >= 0) continue;
                number[other] = size;
                queue[size++] = other;
            }
        }
        return number;
    }
}
`,pseudo:`function newNumbers(n, tracks)
    next = new list
    repeat n times
        next.add(new list)
    for each t in tracks
        next[t[0]].add(t[1])
        next[t[1]].add(t[0])
    number = new array of n times 0
    queue = new array of n times 0
    for i from 0 to n - 1
        number[i] = -1
    size = 0
    number[0] = size
    queue[size] = 0
    size = size + 1
    head = 0
    while head < size
        now = queue[head]
        head = head + 1
        for each other in next[now]
            if number[other] >= 0
                continue
            number[other] = size
            queue[size] = other
            size = size + 1
    return number`,python:`from prelude import *


def new_numbers(n, tracks):
    next_ = [[] for _ in range(n)]
    for t in tracks:
        next_[t[0]].append(t[1])
        next_[t[1]].append(t[0])
    number = [0] * n
    queue = [0] * n
    for i in range(n):
        number[i] = -1
    size = 0
    number[0] = size
    queue[size] = 0
    size += 1
    head = 0
    while head < size:
        now = queue[head]
        head += 1
        for other in next_[now]:
            if number[other] >= 0:
                continue
            number[other] = size
            queue[size] = other
            size += 1
    return number
`,cpp:`vector<int> newNumbers(int n, vector<vector<int>>& tracks) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& t : tracks) {
        next[t[0]].push_back(t[1]);
        next[t[1]].push_back(t[0]);
    }
    vector<int> number(n);
    vector<int> queue(n);
    for (int i = 0; i < n; i++) number[i] = -1;
    int size = 0;
    number[0] = size;
    queue[size++] = 0;
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int other : next[now]) {
            if (number[other] >= 0) continue;
            number[other] = size;
            queue[size++] = other;
        }
    }
    return number;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] NewNumbers(int n, int[][] tracks) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        foreach (int[] t in tracks) {
            next[t[0]].Add(t[1]);
            next[t[1]].Add(t[0]);
        }
        int[] number = new int[n];
        int[] queue = new int[n];
        for (int i = 0; i < n; i++) number[i] = -1;
        int size = 0;
        number[0] = size;
        queue[size++] = 0;
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            foreach (int other in next[now]) {
                if (number[other] >= 0) continue;
                number[other] = size;
                queue[size++] = other;
            }
        }
        return number;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int* newNumbers(int n, int** tracks, int tracksSize, int* tracksColSize, int* returnSize) {
    List* next = calloc(n, sizeof(List));
    for (int j = 0; j < tracksSize; j++) {
        int* t = tracks[j];
        list_add(&next[t[0]], t[1]);
        list_add(&next[t[1]], t[0]);
    }
    int* number = calloc(n, sizeof(int));
    int* queue = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) number[i] = -1;
    int size = 0;
    number[0] = size;
    queue[size++] = 0;
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int j = 0; j < next[now].last; j++) {
            int other = next[now].data[j];
            if (number[other] >= 0) continue;
            number[other] = size;
            queue[size++] = other;
        }
    }
    *returnSize = n;
    return number;
}
`}}};export{e as default};