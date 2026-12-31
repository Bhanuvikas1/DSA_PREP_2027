var e={n1591:{question:"In the grid `town`, 0 is a house, 1 is a bakery and 2 is a wall. People walk up, down, left or right, one field per minute. They can walk past houses and bakeries, but not through walls. Everybody goes to the bakery that is nearest to them.\nReturn how many minutes the house with the longest way needs. If there is a house from which nobody can reach a bakery, return -1. If there are no houses, return 0.",limits:`- 1 to 300 rows and columns`,note:`There is one bakery in the corner. The way goes to the right, down and back to the left. The house in the lower left corner needs 6 minutes.`,hints:[`Starting one search at each house takes too long. Can you turn it around?`,`Start at all bakeries at the same time. Put them all into the queue with the distance 0.`,`The last house that is reached has the longest way. Then check if some house was never reached.`],solution:`Don’t start at the houses. Start at all bakeries together: put them all into the queue with the distance 0. The search spreads minute by minute, and the first time it comes to a house, it comes from the nearest bakery. So each house gets its distance in one single search. Write down the distance of each new field, and remember the largest one. Also count the houses, and count down for each one that is reached. If some are left at the end, return -1. Time and memory O(rows × cols), no matter how many bakeries there are.`,tests:{sig:`int longestWay(int[][] town)`,tests:[[[[[1,0,0],[2,2,0],[0,0,0]]],`6`],[[[[0,2,1]]],`-1`],[[[[1,0,2,1],[1,0,0,0],[0,0,0,1],[0,0,2,1]]],`3`],[[[[1,0],[0,0],[0,0],[2,2],[0,0]]],`-1`],[[[[1,0,0,0,0],[0,2,0,0,2],[2,2,0,1,0]]],`3`],[[[[1,0,2,0]]],`-1`],[[[[1,0,0],[0,0,0],[0,0,0]]],`4`],[[[[1,2,0,0]]],`-1`],[[[[1,0,2,0,0],[0,0,0,0,2],[0,1,0,0,0],[0,0,1,0,0]]],`5`],[[[[1,0,0],[0,0,0],[2,1,0],[0,0,0],[0,0,0]]],`3`],[[[[1,0,0,0],[0,0,1,0]]],`2`]],seed:591,speed:`88`},answers:{java:`import java.util.*;

class Solution {
    static int longestWay(int[][] town) {
        int rows = town.length, cols = town[0].length;
        int[] queue = new int[rows * cols];
        int[] minutes = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int size = 0, houses = 0, longest = 0;
        for (int i = 0; i < rows * cols; i++) {
            minutes[i] = -1;
            if (town[i / cols][i % cols] == 0) houses++;
            if (town[i / cols][i % cols] == 1) {
                minutes[i] = 0;
                queue[size++] = i;
            }
        }
        int head = 0;
        while (head < size) {
            int cell = queue[head++];
            for (int d = 0; d < 4; d++) {
                int y = cell / cols + dr[d], x = cell % cols + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (town[y][x] == 2 || minutes[y * cols + x] >= 0) continue;
                minutes[y * cols + x] = minutes[cell] + 1;
                longest = minutes[cell] + 1;
                houses--;
                queue[size++] = y * cols + x;
            }
        }
        return houses > 0 ? -1 : longest;
    }
}
`,pseudo:`function longestWay(town)
    rows = length(town)
    cols = length(town[0])
    queue = new array of rows * cols times 0
    minutes = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    size = 0
    houses = 0
    longest = 0
    for i from 0 to rows * cols - 1
        minutes[i] = -1
        if town[floor(i / cols)][i % cols] == 0
            houses = houses + 1
        if town[floor(i / cols)][i % cols] == 1
            minutes[i] = 0
            queue[size] = i
            size = size + 1
    head = 0
    while head < size
        cell = queue[head]
        head = head + 1
        for d from 0 to 3
            y = floor(cell / cols) + dr[d]
            x = cell % cols + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols
                continue
            if town[y][x] == 2 or minutes[y * cols + x] >= 0
                continue
            minutes[y * cols + x] = minutes[cell] + 1
            longest = minutes[cell] + 1
            houses = houses - 1
            queue[size] = y * cols + x
            size = size + 1
    return -1 if houses > 0 else longest`,python:`from prelude import *


def longest_way(town):
    rows = len(town)
    cols = len(town[0])
    queue = [0] * (rows * cols)
    minutes = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    size = 0
    houses = 0
    longest = 0
    for i in range(rows * cols):
        minutes[i] = -1
        if town[i // cols][i % cols] == 0:
            houses += 1
        if town[i // cols][i % cols] == 1:
            minutes[i] = 0
            queue[size] = i
            size += 1
    head = 0
    while head < size:
        cell = queue[head]
        head += 1
        for d in range(4):
            y = (cell // cols) + dr[d]
            x = cell % cols + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols:
                continue
            if town[y][x] == 2 or minutes[y * cols + x] >= 0:
                continue
            minutes[y * cols + x] = minutes[cell] + 1
            longest = minutes[cell] + 1
            houses -= 1
            queue[size] = y * cols + x
            size += 1
    return -1 if houses > 0 else longest
`,cpp:`int longestWay(vector<vector<int>>& town) {
    int rows = (int) town.size(), cols = (int) town[0].size();
    vector<int> queue(rows * cols);
    vector<int> minutes(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    int size = 0, houses = 0, longest = 0;
    for (int i = 0; i < rows * cols; i++) {
        minutes[i] = -1;
        if (town[i / cols][i % cols] == 0) houses++;
        if (town[i / cols][i % cols] == 1) {
            minutes[i] = 0;
            queue[size++] = i;
        }
    }
    int head = 0;
    while (head < size) {
        int cell = queue[head++];
        for (int d = 0; d < 4; d++) {
            int y = cell / cols + dr[d], x = cell % cols + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (town[y][x] == 2 || minutes[y * cols + x] >= 0) continue;
            minutes[y * cols + x] = minutes[cell] + 1;
            longest = minutes[cell] + 1;
            houses--;
            queue[size++] = y * cols + x;
        }
    }
    return houses > 0 ? -1 : longest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestWay(int[][] town) {
        int rows = town.Length, cols = town[0].Length;
        int[] queue = new int[rows * cols];
        int[] minutes = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int size = 0, houses = 0, longest = 0;
        for (int i = 0; i < rows * cols; i++) {
            minutes[i] = -1;
            if (town[i / cols][i % cols] == 0) houses++;
            if (town[i / cols][i % cols] == 1) {
                minutes[i] = 0;
                queue[size++] = i;
            }
        }
        int head = 0;
        while (head < size) {
            int cell = queue[head++];
            for (int d = 0; d < 4; d++) {
                int y = cell / cols + dr[d], x = cell % cols + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (town[y][x] == 2 || minutes[y * cols + x] >= 0) continue;
                minutes[y * cols + x] = minutes[cell] + 1;
                longest = minutes[cell] + 1;
                houses--;
                queue[size++] = y * cols + x;
            }
        }
        return houses > 0 ? -1 : longest;
    }
}
`,c:`int longestWay(int** town, int townSize, int* townColSize) {
    int rows = townSize, cols = townColSize[0];
    int* queue = calloc(rows * cols, sizeof(int));
    int* minutes = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    int size = 0, houses = 0, longest = 0;
    for (int i = 0; i < rows * cols; i++) {
        minutes[i] = -1;
        if (town[i / cols][i % cols] == 0) houses++;
        if (town[i / cols][i % cols] == 1) {
            minutes[i] = 0;
            queue[size++] = i;
        }
    }
    int head = 0;
    while (head < size) {
        int cell = queue[head++];
        for (int d = 0; d < 4; d++) {
            int y = cell / cols + dr[d], x = cell % cols + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (town[y][x] == 2 || minutes[y * cols + x] >= 0) continue;
            minutes[y * cols + x] = minutes[cell] + 1;
            longest = minutes[cell] + 1;
            houses--;
            queue[size++] = y * cols + x;
        }
    }
    return houses > 0 ? -1 : longest;
}
`}},n1592:{question:"In the grid `town`, 0 is a street and 1 is a wall. `offices[i]` = [row, col] is the place of post office i, always on a street. People walk up, down, left or right on the streets. Each street field belongs to the post office with the shortest way. If two are equally near, it belongs to the one with the smaller number.\nReturn an array: for each post office, how many fields belong to it, together with its own field. Fields that reach no post office don’t count.",limits:`- 1 to 300 rows and columns
- 1 to 1,000 post offices, all on different fields`,note:`Office 0 has the fields in column 3 and the field next to it in the first row. Office 1 has column 0 and the field [0, 1]. So each has 3 fields.`,hints:[`Let all post offices spread at the same time, one step per round.`,`Each new field gets the same owner as the field from which it was reached.`,`What about equal distances? Put the offices into the queue in the order of their numbers, and look at what happens.`],solution:`Put all post offices into the queue, in the order of their numbers. Each field remembers its owner, and a new field takes the owner of the field from which it was reached. Because the search goes in rounds, the first one that comes to a field has the shortest way. And equal distances solve themselves: in each round, the fields of smaller numbers stand further to the front of the queue. That is true at the start, and each round keeps it. So the smaller number always comes first. Count the fields for each owner. Time and memory O(rows × cols).`,tests:{sig:`int[] fieldsPerOffice(int[][] town, int[][] offices)`,tests:[[[[[0,0,0,0],[0,1,1,0]],[[0,3],[0,0]]],`[3,3]`],[[[[0,1,0]],[[0,0]]],`[1]`],[[[[0,1,0],[0,0,0],[0,0,0],[0,0,1],[1,0,0]],[[2,1]]],`[12]`],[[[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],[[3,2],[1,1],[0,3]]],`[6,7,3]`],[[[[0,0],[0,0],[0,0],[0,0]],[[0,1],[3,0],[2,0]]],`[3,2,3]`],[[[[0,1],[0,0],[0,0],[0,0]],[[1,0],[2,0]]],`[3,4]`],[[[[0,0,0,1],[0,1,0,1],[1,1,0,0],[0,0,0,1],[0,0,0,1]],[[4,1],[3,0]]],`[12,1]`],[[[[0,0,0,0,0],[0,0,1,1,0]],[[1,4],[1,0]]],`[4,4]`],[[[[0,1,0,0],[0,0,1,0]],[[1,1],[1,3],[0,3]]],`[3,1,2]`],[[[[0,0,1],[0,0,0],[0,0,0]],[[1,1],[2,0],[1,2]]],`[5,1,2]`],[[[[0,0,0],[0,1,0],[0,0,0],[0,0,0]],[[3,0]]],`[11]`]],seed:592,speed:`#147:42e1ca0a`},answers:{java:`import java.util.*;

class Solution {
    static int[] fieldsPerOffice(int[][] town, int[][] offices) {
        int rows = town.length, cols = town[0].length;
        int[] count = new int[offices.length];
        int[] owner = new int[rows * cols];
        int[] queue = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int size = 0;
        for (int i = 0; i < rows * cols; i++) owner[i] = -1;
        for (int i = 0; i < offices.length; i++) {
            int cell = offices[i][0] * cols + offices[i][1];
            owner[cell] = i;
            queue[size++] = cell;
        }
        int head = 0;
        while (head < size) {
            int cell = queue[head++];
            count[owner[cell]]++;
            for (int d = 0; d < 4; d++) {
                int y = cell / cols + dr[d], x = cell % cols + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (town[y][x] == 1 || owner[y * cols + x] >= 0) continue;
                owner[y * cols + x] = owner[cell];
                queue[size++] = y * cols + x;
            }
        }
        return count;
    }
}
`,pseudo:`function fieldsPerOffice(town, offices)
    rows = length(town)
    cols = length(town[0])
    count = new array of length(offices) times 0
    owner = new array of rows * cols times 0
    queue = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    size = 0
    for i from 0 to rows * cols - 1
        owner[i] = -1
    for i from 0 to length(offices) - 1
        cell = offices[i][0] * cols + offices[i][1]
        owner[cell] = i
        queue[size] = cell
        size = size + 1
    head = 0
    while head < size
        cell = queue[head]
        head = head + 1
        count[owner[cell]] = count[owner[cell]] + 1
        for d from 0 to 3
            y = floor(cell / cols) + dr[d]
            x = cell % cols + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols
                continue
            if town[y][x] == 1 or owner[y * cols + x] >= 0
                continue
            owner[y * cols + x] = owner[cell]
            queue[size] = y * cols + x
            size = size + 1
    return count`,python:`from prelude import *


def fields_per_office(town, offices):
    rows = len(town)
    cols = len(town[0])
    count = [0] * len(offices)
    owner = [0] * (rows * cols)
    queue = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    size = 0
    for i in range(rows * cols):
        owner[i] = -1
    for i in range(len(offices)):
        cell = offices[i][0] * cols + offices[i][1]
        owner[cell] = i
        queue[size] = cell
        size += 1
    head = 0
    while head < size:
        cell = queue[head]
        head += 1
        count[owner[cell]] += 1
        for d in range(4):
            y = (cell // cols) + dr[d]
            x = cell % cols + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols:
                continue
            if town[y][x] == 1 or owner[y * cols + x] >= 0:
                continue
            owner[y * cols + x] = owner[cell]
            queue[size] = y * cols + x
            size += 1
    return count
`,cpp:`vector<int> fieldsPerOffice(vector<vector<int>>& town, vector<vector<int>>& offices) {
    int rows = (int) town.size(), cols = (int) town[0].size();
    vector<int> count((int) offices.size());
    vector<int> owner(rows * cols);
    vector<int> queue(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    int size = 0;
    for (int i = 0; i < rows * cols; i++) owner[i] = -1;
    for (int i = 0; i < (int) offices.size(); i++) {
        int cell = offices[i][0] * cols + offices[i][1];
        owner[cell] = i;
        queue[size++] = cell;
    }
    int head = 0;
    while (head < size) {
        int cell = queue[head++];
        count[owner[cell]]++;
        for (int d = 0; d < 4; d++) {
            int y = cell / cols + dr[d], x = cell % cols + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (town[y][x] == 1 || owner[y * cols + x] >= 0) continue;
            owner[y * cols + x] = owner[cell];
            queue[size++] = y * cols + x;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] FieldsPerOffice(int[][] town, int[][] offices) {
        int rows = town.Length, cols = town[0].Length;
        int[] count = new int[offices.Length];
        int[] owner = new int[rows * cols];
        int[] queue = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int size = 0;
        for (int i = 0; i < rows * cols; i++) owner[i] = -1;
        for (int i = 0; i < offices.Length; i++) {
            int cell = offices[i][0] * cols + offices[i][1];
            owner[cell] = i;
            queue[size++] = cell;
        }
        int head = 0;
        while (head < size) {
            int cell = queue[head++];
            count[owner[cell]]++;
            for (int d = 0; d < 4; d++) {
                int y = cell / cols + dr[d], x = cell % cols + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (town[y][x] == 1 || owner[y * cols + x] >= 0) continue;
                owner[y * cols + x] = owner[cell];
                queue[size++] = y * cols + x;
            }
        }
        return count;
    }
}
`,c:`int* fieldsPerOffice(int** town, int townSize, int* townColSize, int** offices, int officesSize, int* officesColSize, int* returnSize) {
    int rows = townSize, cols = townColSize[0];
    int* count = calloc(officesSize, sizeof(int));
    int* owner = calloc(rows * cols, sizeof(int));
    int* queue = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    int size = 0;
    for (int i = 0; i < rows * cols; i++) owner[i] = -1;
    for (int i = 0; i < officesSize; i++) {
        int cell = offices[i][0] * cols + offices[i][1];
        owner[cell] = i;
        queue[size++] = cell;
    }
    int head = 0;
    while (head < size) {
        int cell = queue[head++];
        count[owner[cell]]++;
        for (int d = 0; d < 4; d++) {
            int y = cell / cols + dr[d], x = cell % cols + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (town[y][x] == 1 || owner[y * cols + x] >= 0) continue;
            owner[y * cols + x] = owner[cell];
            queue[size++] = y * cols + x;
        }
    }
    *returnSize = officesSize;
    return count;
}
`}},n1593:{question:"A school has `n` students, numbered from 0. `friends[i]` = [a, b] says that a and b are friends. On day 0, all students in the list `first` know a secret. Every day, each student who knew it on the day before tells it to all of their friends.\nReturn how many students know the secret at the end of day `days`.",limits:`- 1 <= n <= 50,000, 0 to 100,000 friendships
- 1 to n different students in first, 0 <= days <= 50,000`,note:`Day 0: students 0 and 4 know it. Day 1: student 0 tells 1, and student 4 tells 5. Now four students know it.`,hints:[`For each student, write down a list of friends first.`,`All students in the list start together. Who hears it on day 1? Who hears it on day 2?`,`Remember for each student on which day they hear it. If this is the last day, they don’t tell it any more.`],solution:`First make a list of friends for each student, and write each friendship into both lists. Then start a search in rounds with all first students together: they are all in the queue with day 0. Take the next student from the queue. If their day is already the last day, they don’t tell anybody. If not, each friend who doesn’t know the secret yet hears it one day later and goes into the queue. In the end, everybody who ever was in the queue knows the secret, so the size of the queue is the answer. Time O(n + friendships), and the same memory.`,tests:{sig:`int whoKnowsIt(int n, int[][] friends, int[] first, int days)`,tests:[[[7,[[0,1],[1,2],[2,3],[4,5],[5,3]],[0,4],1],`4`],[[3,[],[2],9],`1`],[[3,[[0,2],[0,1]],[1,0],1],`3`],[[5,[[1,4],[0,1],[1,2],[2,4]],[2,3],3],`5`],[[7,[[0,3],[5,2],[5,3],[4,2]],[0,4],2],`5`],[[8,[[3,4],[3,7],[0,3],[2,4],[5,3],[0,5]],[6,0],2],`6`],[[10,[[2,5],[9,0],[3,6],[9,1],[4,2],[5,9],[8,6],[7,9]],[3,2],2],`7`],[[12,[[11,7],[0,3],[0,1],[9,11],[6,1],[11,6],[1,5],[4,9],[2,9],[10,0],[5,11]],[5],3],`11`],[[14,[[6,3],[2,11],[7,5],[12,2],[12,0],[8,2],[2,3],[3,7],[7,4],[6,12],[6,11],[0,3]],[11,2],0],`2`],[[16,[[8,15],[14,13],[11,7],[1,2],[10,4],[5,2],[13,7],[12,4],[3,13],[7,3],[0,10],[5,15],[7,14],[10,15]],[12],1],`2`],[[18,[[1,12],[2,7],[8,13],[14,12],[7,1],[4,3],[13,3],[15,11],[10,6],[9,8],[0,14],[5,10],[14,7],[0,10],[4,9],[5,12]],[3],2],`5`]],seed:593,speed:`5500`},answers:{java:`import java.util.*;

class Solution {
    static int whoKnowsIt(int n, int[][] friends, int[] first, int days) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] f : friends) {
            next.get(f[0]).add(f[1]);
            next.get(f[1]).add(f[0]);
        }
        int[] day = new int[n];
        int[] queue = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) day[i] = -1;
        for (int s : first) {
            day[s] = 0;
            queue[size++] = s;
        }
        int head = 0;
        while (head < size) {
            int student = queue[head++];
            if (day[student] == days) break;
            for (int other : next.get(student)) {
                if (day[other] >= 0) continue;
                day[other] = day[student] + 1;
                queue[size++] = other;
            }
        }
        return size;
    }
}
`,pseudo:`function whoKnowsIt(n, friends, first, days)
    next = new list
    repeat n times
        next.add(new list)
    for each f in friends
        next[f[0]].add(f[1])
        next[f[1]].add(f[0])
    day = new array of n times 0
    queue = new array of n times 0
    size = 0
    for i from 0 to n - 1
        day[i] = -1
    for each s in first
        day[s] = 0
        queue[size] = s
        size = size + 1
    head = 0
    while head < size
        student = queue[head]
        head = head + 1
        if day[student] == days
            break
        for each other in next[student]
            if day[other] >= 0
                continue
            day[other] = day[student] + 1
            queue[size] = other
            size = size + 1
    return size`,python:`from prelude import *


def who_knows_it(n, friends, first, days):
    next_ = [[] for _ in range(n)]
    for f in friends:
        next_[f[0]].append(f[1])
        next_[f[1]].append(f[0])
    day = [0] * n
    queue = [0] * n
    size = 0
    for i in range(n):
        day[i] = -1
    for s in first:
        day[s] = 0
        queue[size] = s
        size += 1
    head = 0
    while head < size:
        student = queue[head]
        head += 1
        if day[student] == days:
            break
        for other in next_[student]:
            if day[other] >= 0:
                continue
            day[other] = day[student] + 1
            queue[size] = other
            size += 1
    return size
`,cpp:`int whoKnowsIt(int n, vector<vector<int>>& friends, vector<int>& first, int days) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& f : friends) {
        next[f[0]].push_back(f[1]);
        next[f[1]].push_back(f[0]);
    }
    vector<int> day(n);
    vector<int> queue(n);
    int size = 0;
    for (int i = 0; i < n; i++) day[i] = -1;
    for (int s : first) {
        day[s] = 0;
        queue[size++] = s;
    }
    int head = 0;
    while (head < size) {
        int student = queue[head++];
        if (day[student] == days) break;
        for (int other : next[student]) {
            if (day[other] >= 0) continue;
            day[other] = day[student] + 1;
            queue[size++] = other;
        }
    }
    return size;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WhoKnowsIt(int n, int[][] friends, int[] first, int days) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        foreach (int[] f in friends) {
            next[f[0]].Add(f[1]);
            next[f[1]].Add(f[0]);
        }
        int[] day = new int[n];
        int[] queue = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) day[i] = -1;
        foreach (int s in first) {
            day[s] = 0;
            queue[size++] = s;
        }
        int head = 0;
        while (head < size) {
            int student = queue[head++];
            if (day[student] == days) break;
            foreach (int other in next[student]) {
                if (day[other] >= 0) continue;
                day[other] = day[student] + 1;
                queue[size++] = other;
            }
        }
        return size;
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

int whoKnowsIt(int n, int** friends, int friendsSize, int* friendsColSize, int* first, int firstSize, int days) {
    List* next = calloc(n, sizeof(List));
    for (int j = 0; j < friendsSize; j++) {
        int* f = friends[j];
        list_add(&next[f[0]], f[1]);
        list_add(&next[f[1]], f[0]);
    }
    int* day = calloc(n, sizeof(int));
    int* queue = calloc(n, sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) day[i] = -1;
    for (int j = 0; j < firstSize; j++) {
        int s = first[j];
        day[s] = 0;
        queue[size++] = s;
    }
    int head = 0;
    while (head < size) {
        int student = queue[head++];
        if (day[student] == days) break;
        for (int j = 0; j < next[student].last; j++) {
            int other = next[student].data[j];
            if (day[other] >= 0) continue;
            day[other] = day[student] + 1;
            queue[size++] = other;
        }
    }
    return size;
}
`}},n1594:JSON.parse('{"question":"In the grid `park`, 1 is a sleeping dog and 0 is free. You want to walk from the upper left corner to the lower right corner, one field up, down, left or right per step. On your whole way, also at the start and at the end, you must be at least `space` steps away from each dog. The distance to a dog is counted in steps up, down, left or right.\\nReturn the smallest number of steps, or -1 if there is no such way.","limits":"- 1 to 300 rows and columns, there is at least one dog\\n- 1 <= space <= 600","note":"The dog lies in the lower left corner. The fields next to it are only one step away, so you must not enter them. The way along the top and then down has 5 steps.","hints":["There are two questions here. The first one: how far is each field from the nearest dog?","For this, start one search at all dogs together.","Then start a second search at the upper left corner. It may only use fields that are far enough away."],"solution":"Solve two questions, one after the other. First: how far is each field from the nearest dog? Put all dogs into a queue with the distance 0, and let them spread together. Each field gets its distance in one search. Second: what is the shortest way, if only fields with a distance of at least space are allowed? This is a normal search in rounds from the corner. If the start itself is too near to a dog, or the end is never reached, return -1. Two searches, one after the other, are still O(rows × cols), and so is the memory.","tests":{"sig":"int quietWay(int[][] park, int space)","tests":[[[[[0,0,0,0],[0,0,0,0],[1,0,0,0]],2],"5"],[[[[0,1,0]],1],"-1"],[[[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[1,0,0,0,0,0,0]],1],"11"],[[[[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,1],[1,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],2],"9"],[[[[0,0,0,0,0,0],[0,1,0,0,0,0],[0,0,0,0,0,0]],1],"7"],[[[[0,0,0,0,0,0,1],[0,0,0,0,1,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],1],"10"],[[[[0,0,0,0,0],[0,0,0,1,0],[1,0,0,0,0]],1],"6"],[[[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,1],[0,0,0],[0,0,0]],1],"8"],[[[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,0,0,0,0]],2],"8"],[[[[1,0,0,0,0,0],[0,1,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]],1],"-1"],[[[[0,1,1,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,1,0,0]],1],"7"]],"seed":594,"speed":"598"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int quietWay(int[][] park, int space) {\\n        int rows = park.length, cols = park[0].length;\\n        int[] far = new int[rows * cols];\\n        int[] steps = new int[rows * cols];\\n        int[] queue = new int[rows * cols];\\n        int[] dr = {0, 0, 1, -1};\\n        int[] dc = {1, -1, 0, 0};\\n        int size = 0;\\n        for (int i = 0; i < rows * cols; i++) {\\n            far[i] = -1;\\n            steps[i] = -1;\\n            if (park[i / cols][i % cols] == 1) {\\n                far[i] = 0;\\n                queue[size++] = i;\\n            }\\n        }\\n        int head = 0;\\n        while (head < size) {\\n            int cell = queue[head++];\\n            for (int d = 0; d < 4; d++) {\\n                int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                if (y < 0 || x < 0 || y == rows || x == cols || far[y * cols + x] >= 0) continue;\\n                far[y * cols + x] = far[cell] + 1;\\n                queue[size++] = y * cols + x;\\n            }\\n        }\\n        if (far[0] < space) return -1;\\n        steps[0] = 0;\\n        queue[0] = 0;\\n        size = 1;\\n        head = 0;\\n        while (head < size) {\\n            int cell = queue[head++];\\n            for (int d = 0; d < 4; d++) {\\n                int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n                if (steps[y * cols + x] >= 0 || far[y * cols + x] < space) continue;\\n                steps[y * cols + x] = steps[cell] + 1;\\n                queue[size++] = y * cols + x;\\n            }\\n        }\\n        return steps[rows * cols - 1];\\n    }\\n}\\n","pseudo":"function quietWay(park, space)\\n    rows = length(park)\\n    cols = length(park[0])\\n    far = new array of rows * cols times 0\\n    steps = new array of rows * cols times 0\\n    queue = new array of rows * cols times 0\\n    dr = [0, 0, 1, -1]\\n    dc = [1, -1, 0, 0]\\n    size = 0\\n    for i from 0 to rows * cols - 1\\n        far[i] = -1\\n        steps[i] = -1\\n        if park[floor(i / cols)][i % cols] == 1\\n            far[i] = 0\\n            queue[size] = i\\n            size = size + 1\\n    head = 0\\n    while head < size\\n        cell = queue[head]\\n        head = head + 1\\n        for d from 0 to 3\\n            y = floor(cell / cols) + dr[d]\\n            x = cell % cols + dc[d]\\n            if y < 0 or x < 0 or y == rows or x == cols or far[y * cols + x] >= 0\\n                continue\\n            far[y * cols + x] = far[cell] + 1\\n            queue[size] = y * cols + x\\n            size = size + 1\\n    if far[0] < space\\n        return -1\\n    steps[0] = 0\\n    queue[0] = 0\\n    size = 1\\n    head = 0\\n    while head < size\\n        cell = queue[head]\\n        head = head + 1\\n        for d from 0 to 3\\n            y = floor(cell / cols) + dr[d]\\n            x = cell % cols + dc[d]\\n            if y < 0 or x < 0 or y == rows or x == cols\\n                continue\\n            if steps[y * cols + x] >= 0 or far[y * cols + x] < space\\n                continue\\n            steps[y * cols + x] = steps[cell] + 1\\n            queue[size] = y * cols + x\\n            size = size + 1\\n    return steps[rows * cols - 1]","python":"from prelude import *\\n\\n\\ndef quiet_way(park, space):\\n    rows = len(park)\\n    cols = len(park[0])\\n    far = [0] * (rows * cols)\\n    steps = [0] * (rows * cols)\\n    queue = [0] * (rows * cols)\\n    dr = [0, 0, 1, -1]\\n    dc = [1, -1, 0, 0]\\n    size = 0\\n    for i in range(rows * cols):\\n        far[i] = -1\\n        steps[i] = -1\\n        if park[i // cols][i % cols] == 1:\\n            far[i] = 0\\n            queue[size] = i\\n            size += 1\\n    head = 0\\n    while head < size:\\n        cell = queue[head]\\n        head += 1\\n        for d in range(4):\\n            y = (cell // cols) + dr[d]\\n            x = cell % cols + dc[d]\\n            if y < 0 or x < 0 or y == rows or x == cols or far[y * cols + x] >= 0:\\n                continue\\n            far[y * cols + x] = far[cell] + 1\\n            queue[size] = y * cols + x\\n            size += 1\\n    if far[0] < space:\\n        return -1\\n    steps[0] = 0\\n    queue[0] = 0\\n    size = 1\\n    head = 0\\n    while head < size:\\n        cell = queue[head]\\n        head += 1\\n        for d in range(4):\\n            y = (cell // cols) + dr[d]\\n            x = cell % cols + dc[d]\\n            if y < 0 or x < 0 or y == rows or x == cols:\\n                continue\\n            if steps[y * cols + x] >= 0 or far[y * cols + x] < space:\\n                continue\\n            steps[y * cols + x] = steps[cell] + 1\\n            queue[size] = y * cols + x\\n            size += 1\\n    return steps[rows * cols - 1]\\n","cpp":"int quietWay(vector<vector<int>>& park, int space) {\\n    int rows = (int) park.size(), cols = (int) park[0].size();\\n    vector<int> far(rows * cols);\\n    vector<int> steps(rows * cols);\\n    vector<int> queue(rows * cols);\\n    vector<int> dr = {0, 0, 1, -1};\\n    vector<int> dc = {1, -1, 0, 0};\\n    int size = 0;\\n    for (int i = 0; i < rows * cols; i++) {\\n        far[i] = -1;\\n        steps[i] = -1;\\n        if (park[i / cols][i % cols] == 1) {\\n            far[i] = 0;\\n            queue[size++] = i;\\n        }\\n    }\\n    int head = 0;\\n    while (head < size) {\\n        int cell = queue[head++];\\n        for (int d = 0; d < 4; d++) {\\n            int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n            if (y < 0 || x < 0 || y == rows || x == cols || far[y * cols + x] >= 0) continue;\\n            far[y * cols + x] = far[cell] + 1;\\n            queue[size++] = y * cols + x;\\n        }\\n    }\\n    if (far[0] < space) return -1;\\n    steps[0] = 0;\\n    queue[0] = 0;\\n    size = 1;\\n    head = 0;\\n    while (head < size) {\\n        int cell = queue[head++];\\n        for (int d = 0; d < 4; d++) {\\n            int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n            if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n            if (steps[y * cols + x] >= 0 || far[y * cols + x] < space) continue;\\n            steps[y * cols + x] = steps[cell] + 1;\\n            queue[size++] = y * cols + x;\\n        }\\n    }\\n    return steps[rows * cols - 1];\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int QuietWay(int[][] park, int space) {\\n        int rows = park.Length, cols = park[0].Length;\\n        int[] far = new int[rows * cols];\\n        int[] steps = new int[rows * cols];\\n        int[] queue = new int[rows * cols];\\n        int[] dr = {0, 0, 1, -1};\\n        int[] dc = {1, -1, 0, 0};\\n        int size = 0;\\n        for (int i = 0; i < rows * cols; i++) {\\n            far[i] = -1;\\n            steps[i] = -1;\\n            if (park[i / cols][i % cols] == 1) {\\n                far[i] = 0;\\n                queue[size++] = i;\\n            }\\n        }\\n        int head = 0;\\n        while (head < size) {\\n            int cell = queue[head++];\\n            for (int d = 0; d < 4; d++) {\\n                int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                if (y < 0 || x < 0 || y == rows || x == cols || far[y * cols + x] >= 0) continue;\\n                far[y * cols + x] = far[cell] + 1;\\n                queue[size++] = y * cols + x;\\n            }\\n        }\\n        if (far[0] < space) return -1;\\n        steps[0] = 0;\\n        queue[0] = 0;\\n        size = 1;\\n        head = 0;\\n        while (head < size) {\\n            int cell = queue[head++];\\n            for (int d = 0; d < 4; d++) {\\n                int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n                if (steps[y * cols + x] >= 0 || far[y * cols + x] < space) continue;\\n                steps[y * cols + x] = steps[cell] + 1;\\n                queue[size++] = y * cols + x;\\n            }\\n        }\\n        return steps[rows * cols - 1];\\n    }\\n}\\n","c":"int quietWay(int** park, int parkSize, int* parkColSize, int space) {\\n    int rows = parkSize, cols = parkColSize[0];\\n    int* far = calloc(rows * cols, sizeof(int));\\n    int* steps = calloc(rows * cols, sizeof(int));\\n    int* queue = calloc(rows * cols, sizeof(int));\\n    int dr[] = {0, 0, 1, -1};\\n    int dc[] = {1, -1, 0, 0};\\n    int size = 0;\\n    for (int i = 0; i < rows * cols; i++) {\\n        far[i] = -1;\\n        steps[i] = -1;\\n        if (park[i / cols][i % cols] == 1) {\\n            far[i] = 0;\\n            queue[size++] = i;\\n        }\\n    }\\n    int head = 0;\\n    while (head < size) {\\n        int cell = queue[head++];\\n        for (int d = 0; d < 4; d++) {\\n            int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n            if (y < 0 || x < 0 || y == rows || x == cols || far[y * cols + x] >= 0) continue;\\n            far[y * cols + x] = far[cell] + 1;\\n            queue[size++] = y * cols + x;\\n        }\\n    }\\n    if (far[0] < space) return -1;\\n    steps[0] = 0;\\n    queue[0] = 0;\\n    size = 1;\\n    head = 0;\\n    while (head < size) {\\n        int cell = queue[head++];\\n        for (int d = 0; d < 4; d++) {\\n            int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n            if (y < 0 || x < 0 || y == rows || x == cols) continue;\\n            if (steps[y * cols + x] >= 0 || far[y * cols + x] < space) continue;\\n            steps[y * cols + x] = steps[cell] + 1;\\n            queue[size++] = y * cols + x;\\n        }\\n    }\\n    return steps[rows * cols - 1];\\n}\\n"}}')};export{e as default};