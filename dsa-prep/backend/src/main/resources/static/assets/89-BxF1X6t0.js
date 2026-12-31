var e={n1891:{question:`A robot keeps boxes in one long row on a shelf. It is lazy, so it never moves more than one box at a time. The places are 0, 1, 2 and so on. You get a list of orders:
- [1, id]: put the box with this number at the end of the row. If it is on the shelf already, nothing happens.
- [2, id]: take this box away. Then the **last** box of the row moves into the gap. If the box is not there, nothing happens.
- [3, id]: ask for the place of this box. If it is not there, the answer is -1.
Return the answers to all questions, in order.`,limits:`- 1 to 100,000 orders, 0 <= id <= 100,000`,note:`The row is 7, 4, 9. If 7 goes away, the last box 9 moves to its place 0. Then 7 is not there any more.`,hints:[`To find the last box quickly, you need a list. To find the place of a box quickly, you need something else too.`,`Keep both: a list of the boxes, and for each box its place.`,`If you move the last box into the gap, two things change: the list and the place of the moved box.`],solution:`Use two structures that help each other. The list knows which box is at a place. The second one knows the place of each box. Here the numbers are small, so it can be a simple array. In general, it is a hash map. To put a box: write it at the end, and remember its place. To take a box away: look up its place, move the last box there, write down the new place of the moved box, and make the list one shorter. To answer a question: just look up the place. Every order takes O(1) time. If the box that goes away is the last one, the same steps still work, if you set its place to -1 at the very end. The memory is O(number of boxes).`,tests:{sig:`int[] placesOnShelf(int[][] orders)`,tests:[[[[[1,7],[1,4],[1,9],[2,7],[3,9],[3,7]]],`[0,-1]`],[[[[3,5],[1,5],[3,5]]],`[-1,0]`],[[[[3,3],[3,3],[1,4],[3,4],[1,1],[3,1]]],`[-1,-1,0,1]`],[[[[3,1],[2,4],[1,4],[1,2],[1,2],[1,1],[2,1],[3,1]]],`[-1,-1]`],[[[[2,3],[2,2],[1,4],[3,1],[1,4],[1,1],[1,3],[1,1],[1,3],[3,1]]],`[-1,1]`],[[[[3,2],[2,4],[1,4],[3,2],[1,4],[2,3],[1,1],[3,4],[1,3],[1,4],[3,1]]],`[-1,-1,0,1]`],[[[[1,1],[1,2],[2,3],[3,4],[1,3],[1,1],[2,4],[1,3],[3,4],[1,1],[2,2],[2,1],[3,1]]],`[-1,-1,-1]`],[[[[3,3],[1,1],[3,4],[1,3],[3,2],[2,1],[1,3],[1,1],[1,3],[1,1],[1,3],[1,3],[2,2],[3,4],[3,1]]],`[-1,-1,-1,-1,1]`],[[[[1,2],[1,1],[3,2],[2,3],[1,1],[2,4],[2,2],[2,4],[1,1],[3,3],[3,2],[1,4],[1,1],[2,1],[2,2],[3,3],[3,1]]],`[0,-1,-1,-1,-1]`],[[[[1,4],[2,1],[1,4],[2,4],[1,3],[3,1],[1,4],[3,3],[2,2],[1,1],[2,1],[1,4],[3,1],[1,4],[1,4],[1,1],[2,4],[3,1],[3,1]]],`[-1,0,-1,1,1]`],[[[[3,2],[3,1],[1,3],[2,2],[1,2],[2,1],[3,4],[1,2],[1,2],[3,4],[3,2],[2,4],[1,2],[3,2],[1,3],[2,4],[1,3],[1,1],[1,3],[1,2],[3,1]]],`[-1,-1,-1,-1,1,1,2]`]],seed:891,speed:`#38177:85fb8651`},answers:{java:`import java.util.*;

class Solution {
    static int[] placesOnShelf(int[][] orders) {
        int[] place = new int[100001];
        for (int id = 0; id <= 100000; id++) place[id] = -1;
        int[] row = new int[orders.length];
        int size = 0, questions = 0;
        for (int[] order : orders) {
            if (order[0] == 3) questions++;
        }
        int[] answer = new int[questions];
        int next = 0;
        for (int[] order : orders) {
            int id = order[1];
            if (order[0] == 1 && place[id] < 0) {
                row[size] = id;
                place[id] = size;
                size++;
            } else if (order[0] == 2 && place[id] >= 0) {
                size--;
                int last = row[size];
                row[place[id]] = last;
                place[last] = place[id];
                place[id] = -1;
            } else if (order[0] == 3) {
                answer[next] = place[id];
                next++;
            }
        }
        return answer;
    }
}
`,pseudo:`function placesOnShelf(orders)
    place = new array of 100001 times 0
    for id from 0 to 100000
        place[id] = -1
    row = new array of length(orders) times 0
    size = 0
    questions = 0
    for each order in orders
        if order[0] == 3
            questions = questions + 1
    answer = new array of questions times 0
    next = 0
    for each order in orders
        id = order[1]
        if order[0] == 1 and place[id] < 0
            row[size] = id
            place[id] = size
            size = size + 1
        else if order[0] == 2 and place[id] >= 0
            size = size - 1
            last = row[size]
            row[place[id]] = last
            place[last] = place[id]
            place[id] = -1
        else if order[0] == 3
            answer[next] = place[id]
            next = next + 1
    return answer`,python:`from prelude import *


def places_on_shelf(orders):
    place = [0] * 100001
    for id_ in range(100001):
        place[id_] = -1
    row = [0] * len(orders)
    size = 0
    questions = 0
    for order in orders:
        if order[0] == 3:
            questions += 1
    answer = [0] * questions
    next_ = 0
    for order in orders:
        id_ = order[1]
        if order[0] == 1 and place[id_] < 0:
            row[size] = id_
            place[id_] = size
            size += 1
        elif order[0] == 2 and place[id_] >= 0:
            size -= 1
            last = row[size]
            row[place[id_]] = last
            place[last] = place[id_]
            place[id_] = -1
        elif order[0] == 3:
            answer[next_] = place[id_]
            next_ += 1
    return answer
`,cpp:`vector<int> placesOnShelf(vector<vector<int>>& orders) {
    vector<int> place(100001);
    for (int id = 0; id <= 100000; id++) place[id] = -1;
    vector<int> row((int) orders.size());
    int size = 0, questions = 0;
    for (auto& order : orders) {
        if (order[0] == 3) questions++;
    }
    vector<int> answer(questions);
    int next = 0;
    for (auto& order : orders) {
        int id = order[1];
        if (order[0] == 1 && place[id] < 0) {
            row[size] = id;
            place[id] = size;
            size++;
        } else if (order[0] == 2 && place[id] >= 0) {
            size--;
            int last = row[size];
            row[place[id]] = last;
            place[last] = place[id];
            place[id] = -1;
        } else if (order[0] == 3) {
            answer[next] = place[id];
            next++;
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] PlacesOnShelf(int[][] orders) {
        int[] place = new int[100001];
        for (int id = 0; id <= 100000; id++) place[id] = -1;
        int[] row = new int[orders.Length];
        int size = 0, questions = 0;
        foreach (int[] order in orders) {
            if (order[0] == 3) questions++;
        }
        int[] answer = new int[questions];
        int next = 0;
        foreach (int[] order in orders) {
            int id = order[1];
            if (order[0] == 1 && place[id] < 0) {
                row[size] = id;
                place[id] = size;
                size++;
            } else if (order[0] == 2 && place[id] >= 0) {
                size--;
                int last = row[size];
                row[place[id]] = last;
                place[last] = place[id];
                place[id] = -1;
            } else if (order[0] == 3) {
                answer[next] = place[id];
                next++;
            }
        }
        return answer;
    }
}
`,c:`int* placesOnShelf(int** orders, int ordersSize, int* ordersColSize, int* returnSize) {
    int* place = calloc(100001, sizeof(int));
    for (int id = 0; id <= 100000; id++) place[id] = -1;
    int* row = calloc(ordersSize, sizeof(int));
    int size = 0, questions = 0;
    for (int i = 0; i < ordersSize; i++) {
        int* order = orders[i];
        if (order[0] == 3) questions++;
    }
    int* answer = calloc(questions, sizeof(int));
    int next = 0;
    for (int i = 0; i < ordersSize; i++) {
        int* order = orders[i];
        int id = order[1];
        if (order[0] == 1 && place[id] < 0) {
            row[size] = id;
            place[id] = size;
            size++;
        } else if (order[0] == 2 && place[id] >= 0) {
            size--;
            int last = row[size];
            row[place[id]] = last;
            place[last] = place[id];
            place[id] = -1;
        } else if (order[0] == 3) {
            answer[next] = place[id];
            next++;
        }
    }
    *returnSize = questions;
    return answer;
}
`}},n1892:{question:`A hall has \`n\` doors with the numbers 0 to n - 1. At the beginning, every door has colour 0. You get a list of orders:
- [1, door, colour]: paint this door.
- [2, colour, 0]: paint **all** doors in this colour.
- [3, door, 0]: ask for the colour of this door.
Return the answers to all questions, in order. Each order must take only a few steps, also the order for all doors.`,limits:`- 1 to 100,000 doors, 1 to 100,000 orders
- 0 <= colour <= 1,000,000`,note:`First, door 0 gets colour 5. Then all doors get colour 7. After that, door 2 gets colour 4. So door 0 has colour 7, and door 2 has colour 4.`,hints:[`Painting all doors one by one is slow. Can you only write down that it happened?`,`When you ask for a door, there are two possible colours: its own last colour, or the colour of the last "all" order.`,`The later one counts. So write down the time of each order.`],solution:`We don’t paint all doors. We only write it down: one variable has the colour of the last "all" order, and another one has its time. For each door, we also keep its last own colour and the time of it. The time is simply the number of the order. For a question, compare the two times. If the door was painted after the last "all" order, its own colour counts. If not, the colour for all counts. So every order takes O(1) time. The memory is O(n). This idea is often useful: don’t do the work now, but note it, and look at it when somebody asks.`,tests:{sig:`int[] doorColours(int n, int[][] orders)`,tests:[[[3,[[1,0,5],[2,7,0],[1,2,4],[3,0,0],[3,2,0]]],`[7,4]`],[[2,[[3,1,0]]],`[0]`],[[2,[[3,0,0],[1,0,8],[3,1,0],[1,1,5],[3,0,0]]],`[0,0,8]`],[[1,[[3,0,0],[3,0,0],[1,0,2],[1,0,9],[1,0,8],[3,0,0],[3,0,0]]],`[0,0,8,8]`],[[3,[[3,2,0],[1,0,3],[1,2,0],[3,1,0],[1,1,6],[3,1,0],[1,0,4],[2,6,0],[3,0,0]]],`[0,0,6,6]`],[[4,[[3,0,0],[1,3,6],[3,3,0],[1,1,7],[3,3,0],[2,6,0],[3,0,0],[3,1,0],[3,0,0],[3,0,0]]],`[0,6,6,6,6,6,6]`],[[4,[[1,0,8],[2,8,0],[1,1,9],[1,3,3],[3,2,0],[1,2,2],[3,2,0],[2,4,0],[1,0,3],[1,3,1],[2,0,0],[3,0,0]]],`[8,2,0]`],[[3,[[1,2,3],[2,3,0],[3,0,0],[3,1,0],[2,4,0],[1,0,0],[3,0,0],[1,2,4],[1,1,5],[1,0,0],[2,1,0],[1,1,5],[3,2,0],[3,0,0]]],`[3,3,0,1,1]`],[[2,[[2,0,0],[1,0,9],[2,9,0],[2,6,0],[3,1,0],[1,1,3],[3,1,0],[3,1,0],[3,0,0],[2,2,0],[1,1,3],[1,0,9],[3,0,0],[3,0,0],[3,1,0],[3,0,0]]],`[6,3,3,6,9,9,3,9]`],[[3,[[2,7,0],[3,0,0],[1,2,3],[2,2,0],[1,2,1],[2,3,0],[1,2,4],[2,0,0],[2,3,0],[1,1,7],[3,0,0],[3,2,0],[1,0,8],[1,2,9],[3,0,0],[3,2,0],[1,0,3],[3,0,0]]],`[7,3,3,8,9,3]`],[[2,[[3,1,0],[3,1,0],[2,5,0],[2,6,0],[3,1,0],[1,1,3],[2,2,0],[1,0,2],[2,0,0],[1,1,9],[1,1,9],[1,0,4],[3,1,0],[3,0,0],[1,1,6],[1,1,7],[2,1,0],[2,4,0],[1,0,9],[3,0,0]]],`[0,0,6,9,4,9]`]],seed:892,speed:`#138876:7d89785a`},answers:{java:`import java.util.*;

class Solution {
    static int[] doorColours(int n, int[][] orders) {
        int[] colour = new int[n];
        int[] time = new int[n];
        int allColour = 0, allTime = 0, questions = 0;
        for (int[] order : orders) {
            if (order[0] == 3) questions++;
        }
        int[] answer = new int[questions];
        int next = 0;
        for (int i = 0; i < orders.length; i++) {
            int kind = orders[i][0], x = orders[i][1];
            if (kind == 1) {
                colour[x] = orders[i][2];
                time[x] = i + 1;
            } else if (kind == 2) {
                allColour = x;
                allTime = i + 1;
            } else {
                answer[next] = time[x] > allTime ? colour[x] : allColour;
                next++;
            }
        }
        return answer;
    }
}
`,pseudo:`function doorColours(n, orders)
    colour = new array of n times 0
    time = new array of n times 0
    allColour = 0
    allTime = 0
    questions = 0
    for each order in orders
        if order[0] == 3
            questions = questions + 1
    answer = new array of questions times 0
    next = 0
    for i from 0 to length(orders) - 1
        kind = orders[i][0]
        x = orders[i][1]
        if kind == 1
            colour[x] = orders[i][2]
            time[x] = i + 1
        else if kind == 2
            allColour = x
            allTime = i + 1
        else
            answer[next] = colour[x] if time[x] > allTime else allColour
            next = next + 1
    return answer`,python:`from prelude import *


def door_colours(n, orders):
    colour = [0] * n
    time = [0] * n
    all_colour = 0
    all_time = 0
    questions = 0
    for order in orders:
        if order[0] == 3:
            questions += 1
    answer = [0] * questions
    next_ = 0
    for i in range(len(orders)):
        kind = orders[i][0]
        x = orders[i][1]
        if kind == 1:
            colour[x] = orders[i][2]
            time[x] = i + 1
        elif kind == 2:
            all_colour = x
            all_time = i + 1
        else:
            answer[next_] = colour[x] if time[x] > all_time else all_colour
            next_ += 1
    return answer
`,cpp:`vector<int> doorColours(int n, vector<vector<int>>& orders) {
    vector<int> colour(n);
    vector<int> time(n);
    int allColour = 0, allTime = 0, questions = 0;
    for (auto& order : orders) {
        if (order[0] == 3) questions++;
    }
    vector<int> answer(questions);
    int next = 0;
    for (int i = 0; i < (int) orders.size(); i++) {
        int kind = orders[i][0], x = orders[i][1];
        if (kind == 1) {
            colour[x] = orders[i][2];
            time[x] = i + 1;
        } else if (kind == 2) {
            allColour = x;
            allTime = i + 1;
        } else {
            answer[next] = time[x] > allTime ? colour[x] : allColour;
            next++;
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] DoorColours(int n, int[][] orders) {
        int[] colour = new int[n];
        int[] time = new int[n];
        int allColour = 0, allTime = 0, questions = 0;
        foreach (int[] order in orders) {
            if (order[0] == 3) questions++;
        }
        int[] answer = new int[questions];
        int next = 0;
        for (int i = 0; i < orders.Length; i++) {
            int kind = orders[i][0], x = orders[i][1];
            if (kind == 1) {
                colour[x] = orders[i][2];
                time[x] = i + 1;
            } else if (kind == 2) {
                allColour = x;
                allTime = i + 1;
            } else {
                answer[next] = time[x] > allTime ? colour[x] : allColour;
                next++;
            }
        }
        return answer;
    }
}
`,c:`int* doorColours(int n, int** orders, int ordersSize, int* ordersColSize, int* returnSize) {
    int* colour = calloc(n, sizeof(int));
    int* time = calloc(n, sizeof(int));
    int allColour = 0, allTime = 0, questions = 0;
    for (int j = 0; j < ordersSize; j++) {
        int* order = orders[j];
        if (order[0] == 3) questions++;
    }
    int* answer = calloc(questions, sizeof(int));
    int next = 0;
    for (int i = 0; i < ordersSize; i++) {
        int kind = orders[i][0], x = orders[i][1];
        if (kind == 1) {
            colour[x] = orders[i][2];
            time[x] = i + 1;
        } else if (kind == 2) {
            allColour = x;
            allTime = i + 1;
        } else {
            answer[next] = time[x] > allTime ? colour[x] : allColour;
            next++;
        }
    }
    *returnSize = questions;
    return answer;
}
`}},n1893:{question:"A prize wheel has fields side by side around its edge. Field i is `width[i]` steps wide. At the beginning, the pointer is at the very first step of field 0. For each player, the wheel turns on by `turns[j]` steps from where it stopped before. After the last field comes field 0 again.\nReturn for each player the number of the field on which the pointer stops.",limits:`- 1 to 100,000 fields, 1 <= width[i] <= 1,000,000
- 1 to 100,000 players, 0 <= turns[j] <= 1,000,000,000`,note:`The wheel has 6 steps: 0, 1 and 2 are field 0, step 3 is field 1, and 4 and 5 are field 2. The pointer stops at step 2, then at step 3, and then at step 7, which is step 1 of the next round.`,hints:[`First find out at which step the pointer is. What happens after a full round?`,`Write down for each field where it ends. These numbers only grow. What can you do with a sorted list?`,`Use binary search for the first field whose end is larger than the position of the pointer.`],solution:`Add the widths from left to right. Then ends[i] is the first step after field i, and the last number is the length of the whole wheel. Keep the position of the pointer. For each player, add the turn, and take the rest after dividing by the length of the wheel. Now we need the first field whose end is larger than the position. The ends are sorted, so we use binary search. The sum of all widths can be 100 billion, so use long numbers. For n fields and q players, the time is O(n + q log n), and the memory is O(n). A random choice with weights works in the same way: only the position comes from a random number.`,tests:{sig:`int[] prizeFields(int[] width, int[] turns)`,tests:[[[[3,1,2],[2,1,4]],`[0,1,0]`],[[[5],[7]],`[0]`],[[[1,2,2,3],[14,0,11,8,7]],`[3,3,1,1,0]`],[[[3,2,2,2],[12,11,4,1,14]],`[1,2,0,0,2]`],[[[4,2,3,4],[10,9,12,3]],`[3,2,1,2]`],[[[4],[12,2]],`[0,0]`],[[[4,2,2,3],[6,0,11,5]],`[2,2,2,0]`],[[[1,1],[1,10,7,3,3]],`[1,1,0,1,0]`],[[[3,3],[11,10,6,10]],`[1,1,1,0]`],[[[2,1,1,2],[4,4,15,6,2,12]],`[3,1,3,3,0,0]`],[[[1,2,3],[11,12,11,11,4,6]],`[2,2,2,2,1,1]`]],seed:893,speed:`#288908:553a6c4c`},answers:{java:`import java.util.*;

class Solution {
    static int[] prizeFields(int[] width, int[] turns) {
        int n = width.length;
        long[] ends = new long[n];
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += width[i];
            ends[i] = sum;
        }
        int[] field = new int[turns.length];
        long pointer = 0;
        for (int j = 0; j < turns.length; j++) {
            pointer = (pointer + turns[j]) % sum;
            int lo = 0, hi = n - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] > pointer) hi = mid;
                else lo = mid + 1;
            }
            field[j] = lo;
        }
        return field;
    }
}
`,pseudo:`function prizeFields(width, turns)
    n = length(width)
    ends = new array of n times 0
    sum = 0
    for i from 0 to n - 1
        sum = sum + width[i]
        ends[i] = sum
    field = new array of length(turns) times 0
    pointer = 0
    for j from 0 to length(turns) - 1
        pointer = (pointer + turns[j]) % sum
        lo = 0
        hi = n - 1
        while lo < hi
            mid = floor((lo + hi) / 2)
            if ends[mid] > pointer
                hi = mid
            else
                lo = mid + 1
        field[j] = lo
    return field`,python:`from prelude import *


def prize_fields(width, turns):
    n = len(width)
    ends = [0] * n
    total = 0
    for i in range(n):
        total += width[i]
        ends[i] = total
    field = [0] * len(turns)
    pointer = 0
    for j in range(len(turns)):
        pointer = (pointer + turns[j]) % total
        lo = 0
        hi = n - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if ends[mid] > pointer:
                hi = mid
            else:
                lo = mid + 1
        field[j] = lo
    return field
`,cpp:`vector<int> prizeFields(vector<int>& width, vector<int>& turns) {
    int n = (int) width.size();
    vector<long long> ends(n);
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += width[i];
        ends[i] = sum;
    }
    vector<int> field((int) turns.size());
    long long pointer = 0;
    for (int j = 0; j < (int) turns.size(); j++) {
        pointer = (pointer + turns[j]) % sum;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ends[mid] > pointer) hi = mid;
            else lo = mid + 1;
        }
        field[j] = lo;
    }
    return field;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] PrizeFields(int[] width, int[] turns) {
        int n = width.Length;
        long[] ends = new long[n];
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += width[i];
            ends[i] = sum;
        }
        int[] field = new int[turns.Length];
        long pointer = 0;
        for (int j = 0; j < turns.Length; j++) {
            pointer = (pointer + turns[j]) % sum;
            int lo = 0, hi = n - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] > pointer) hi = mid;
                else lo = mid + 1;
            }
            field[j] = lo;
        }
        return field;
    }
}
`,c:`int* prizeFields(int* width, int widthSize, int* turns, int turnsSize, int* returnSize) {
    int n = widthSize;
    long long* ends = calloc(n, sizeof(long long));
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += width[i];
        ends[i] = sum;
    }
    int* field = calloc(turnsSize, sizeof(int));
    long long pointer = 0;
    for (int j = 0; j < turnsSize; j++) {
        pointer = (pointer + turns[j]) % sum;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ends[mid] > pointer) hi = mid;
            else lo = mid + 1;
        }
        field[j] = lo;
    }
    *returnSize = turnsSize;
    return field;
}
`}},n1894:{question:`In an app, people give hearts to songs. You get a list of events. A positive number s means: song s gets one heart. A negative number -s means: somebody takes back one heart from song s. If the song has no heart, nothing happens.
After each event, tell how many hearts the most popular song has at this moment. Return all these numbers in a list. Each event must take only a few steps.`,limits:`- 1 to 100,000 events
- The song numbers are from 1 to 100,000`,note:`After two events, song 3 has 2 hearts. After "-3" it has one, and so has song 5. Later, only song 5 has a heart, and at the end no song has one.`,hints:[`If hearts were never taken back, one variable for the best would be enough. What is the problem with taking back?`,`If the best song loses a heart, is there another song with the same number of hearts? This is all that you must know.`,`Keep a second list: how many songs have exactly h hearts? If nobody is left at the top, how far can the best number fall?`],solution:`Keep the number of hearts for each song. Also keep a second list: songsWith[h] says how many songs have exactly h hearts. If a song gets a heart, it moves from group h to group h + 1, and the best number can only grow to h + 1. If a song loses a heart, it moves from group h to group h - 1. If h was the best number and its group is empty now, the new best is h - 1, because the song itself is there. So the best number falls by at most one, and we never have to search. Each event takes O(1) time. The memory is O(songs + events).`,tests:{sig:`int[] mostHearts(int[] events)`,tests:[[[[3,3,5,-3,-3,-5]],`[1,2,2,1,1,0]`],[[[-1,2]],`[0,1]`],[[[1,-2,-2]],`[1,1,1]`],[[[1,-3,3,2,-1]],`[1,1,1,1,1]`],[[[2,2,2,-2,1,1,-1]],`[1,2,3,2,2,2,2]`],[[[-2,1,3,-1,-1,-3,3,-1]],`[0,1,1,1,1,0,1,1]`],[[[-3,2,3,2,3,-3,1,-1,-1,1]],`[0,1,1,2,2,2,2,2,2,2]`],[[[1,3,3,3,3,-3,1,3,-2,-1,-3,1]],`[1,1,2,3,4,3,3,4,4,4,3,3]`],[[[2,2,-2,3,2,2,3,-1,-3,2,1,1,2,-1]],`[1,2,1,1,2,3,3,3,3,4,4,4,5,5]`],[[[2,-3,-1,-2,-2,-2,3,2,1,3,-3,3,3,1,3,2]],`[1,1,1,0,0,0,1,1,1,2,1,2,3,3,4,4]`],[[[-3,3,1,1,-1,3,3,1,-1,3,2,-2,2,1,1,1,-2,3]],`[0,1,1,2,1,2,3,3,3,4,4,4,4,4,4,4,4,5]`]],seed:894,speed:`#148173:91ec0b5f`},answers:{java:`import java.util.*;

class Solution {
    static int[] mostHearts(int[] events) {
        int n = events.length;
        int[] hearts = new int[100001];
        int[] songsWith = new int[n + 2];
        int[] answer = new int[n];
        int best = 0;
        for (int i = 0; i < n; i++) {
            int song = Math.abs(events[i]);
            int h = hearts[song];
            if (events[i] > 0) {
                songsWith[h]--;
                songsWith[h + 1]++;
                hearts[song] = h + 1;
                best = Math.max(best, h + 1);
            } else if (h > 0) {
                songsWith[h]--;
                songsWith[h - 1]++;
                hearts[song] = h - 1;
                if (h == best && songsWith[h] == 0) best = h - 1;
            }
            answer[i] = best;
        }
        return answer;
    }
}
`,pseudo:`function mostHearts(events)
    n = length(events)
    hearts = new array of 100001 times 0
    songsWith = new array of n + 2 times 0
    answer = new array of n times 0
    best = 0
    for i from 0 to n - 1
        song = abs(events[i])
        h = hearts[song]
        if events[i] > 0
            songsWith[h] = songsWith[h] - 1
            songsWith[h + 1] = songsWith[h + 1] + 1
            hearts[song] = h + 1
            best = max(best, h + 1)
        else if h > 0
            songsWith[h] = songsWith[h] - 1
            songsWith[h - 1] = songsWith[h - 1] + 1
            hearts[song] = h - 1
            if h == best and songsWith[h] == 0
                best = h - 1
        answer[i] = best
    return answer`,python:`from prelude import *


def most_hearts(events):
    n = len(events)
    hearts = [0] * 100001
    songs_with = [0] * (n + 2)
    answer = [0] * n
    best = 0
    for i in range(n):
        song = abs(events[i])
        h = hearts[song]
        if events[i] > 0:
            songs_with[h] -= 1
            songs_with[h + 1] += 1
            hearts[song] = h + 1
            best = max(best, h + 1)
        elif h > 0:
            songs_with[h] -= 1
            songs_with[h - 1] += 1
            hearts[song] = h - 1
            if h == best and songs_with[h] == 0:
                best = h - 1
        answer[i] = best
    return answer
`,cpp:`vector<int> mostHearts(vector<int>& events) {
    int n = (int) events.size();
    vector<int> hearts(100001);
    vector<int> songsWith(n + 2);
    vector<int> answer(n);
    int best = 0;
    for (int i = 0; i < n; i++) {
        int song = abs(events[i]);
        int h = hearts[song];
        if (events[i] > 0) {
            songsWith[h]--;
            songsWith[h + 1]++;
            hearts[song] = h + 1;
            best = max(best, h + 1);
        } else if (h > 0) {
            songsWith[h]--;
            songsWith[h - 1]++;
            hearts[song] = h - 1;
            if (h == best && songsWith[h] == 0) best = h - 1;
        }
        answer[i] = best;
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] MostHearts(int[] events) {
        int n = events.Length;
        int[] hearts = new int[100001];
        int[] songsWith = new int[n + 2];
        int[] answer = new int[n];
        int best = 0;
        for (int i = 0; i < n; i++) {
            int song = Math.Abs(events[i]);
            int h = hearts[song];
            if (events[i] > 0) {
                songsWith[h]--;
                songsWith[h + 1]++;
                hearts[song] = h + 1;
                best = Math.Max(best, h + 1);
            } else if (h > 0) {
                songsWith[h]--;
                songsWith[h - 1]++;
                hearts[song] = h - 1;
                if (h == best && songsWith[h] == 0) best = h - 1;
            }
            answer[i] = best;
        }
        return answer;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int* mostHearts(int* events, int eventsSize, int* returnSize) {
    int n = eventsSize;
    int* hearts = calloc(100001, sizeof(int));
    int* songsWith = calloc(n + 2, sizeof(int));
    int* answer = calloc(n, sizeof(int));
    int best = 0;
    for (int i = 0; i < n; i++) {
        int song = abs(events[i]);
        int h = hearts[song];
        if (events[i] > 0) {
            songsWith[h]--;
            songsWith[h + 1]++;
            hearts[song] = h + 1;
            best = max(best, h + 1);
        } else if (h > 0) {
            songsWith[h]--;
            songsWith[h - 1]++;
            hearts[song] = h - 1;
            if (h == best && songsWith[h] == 0) best = h - 1;
        }
        answer[i] = best;
    }
    *returnSize = n;
    return answer;
}
`}}};export{e as default};