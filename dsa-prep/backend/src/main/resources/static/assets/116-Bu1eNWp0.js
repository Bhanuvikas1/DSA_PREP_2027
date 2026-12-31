var e={n2161:{question:"Chocolates lie in a row, and `gram[i]` is the weight of chocolate i. Lena wants to eat `k` of them, but slowly. So each time, she looks at the first and at the last chocolate that are left, and eats the **lighter** one. If both are equally heavy, she eats the first one.\nReturn how many grams she eats in total.",limits:`- 1 to 100,000 chocolates
- 1 <= gram[i] <= 1,000, 0 <= k <= number of chocolates`,note:`She compares 7 and 5 and eats the 5. Then 7 and 4, and she eats the 4. Then 7 and 9, and she eats the 7.`,hints:[`Do you really have to remove chocolates from the list?`,`No. Two pointers are enough: one for the first and one for the last chocolate that is left.`,`After each chocolate, exactly one pointer moves.`],solution:`Removing the first element of an array moves all others, which would take O(n) each time. Instead, keep two pointers: left shows the first chocolate that is still there, and right shows the last one. Compare the two, add the smaller one, and move this pointer one step inwards. When only one chocolate is left, both pointers show the same one, and this works without a special case. Lena’s plan does not always give the smallest possible sum, but the question asks only to follow her rule. The time is O(k), and the memory is O(1).`,tests:{sig:`int gramsEaten(int[] gram, int k)`,tests:[[[[7,2,9,4,5],3],`16`],[[[6],1],`6`],[[[7],1],`7`],[[[3,1,5],2],`4`],[[[5,3,8,2,10],4],`18`],[[[9,10,10,9,9,6],0],`0`],[[[5,3,12,6,12,11,4,9],4],`21`],[[[5,3,4,9,7,1,11,9,8,2],5],`22`],[[[4,3,12,3,4,5,6,12,1,9,8,7],9],`51`],[[[4,7,1,1,1,5,1,4,10,5,7,8,3,8],14],`65`],[[[11,1,8,12,4,4,3,12,2,11,9,12,9,1,12,7],5],`39`]],seed:1161,speed:`34896546`},answers:{java:`import java.util.*;

class Solution {
    static int gramsEaten(int[] gram, int k) {
        int left = 0, right = gram.length - 1, sum = 0;
        for (int i = 0; i < k; i++) {
            if (gram[left] <= gram[right]) {
                sum += gram[left];
                left++;
            } else {
                sum += gram[right];
                right--;
            }
        }
        return sum;
    }
}
`,pseudo:`function gramsEaten(gram, k)
    left = 0
    right = length(gram) - 1
    sum = 0
    repeat k times
        if gram[left] <= gram[right]
            sum = sum + gram[left]
            left = left + 1
        else
            sum = sum + gram[right]
            right = right - 1
    return sum`,python:`from prelude import *


def grams_eaten(gram, k):
    left = 0
    right = len(gram) - 1
    total = 0
    for _ in range(k):
        if gram[left] <= gram[right]:
            total += gram[left]
            left += 1
        else:
            total += gram[right]
            right -= 1
    return total
`,cpp:`int gramsEaten(vector<int>& gram, int k) {
    int left = 0, right = (int) gram.size() - 1, sum = 0;
    for (int i = 0; i < k; i++) {
        if (gram[left] <= gram[right]) {
            sum += gram[left];
            left++;
        } else {
            sum += gram[right];
            right--;
        }
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int GramsEaten(int[] gram, int k) {
        int left = 0, right = gram.Length - 1, sum = 0;
        for (int i = 0; i < k; i++) {
            if (gram[left] <= gram[right]) {
                sum += gram[left];
                left++;
            } else {
                sum += gram[right];
                right--;
            }
        }
        return sum;
    }
}
`,c:`int gramsEaten(int* gram, int gramSize, int k) {
    int left = 0, right = gramSize - 1, sum = 0;
    for (int i = 0; i < k; i++) {
        if (gram[left] <= gram[right]) {
            sum += gram[left];
            left++;
        } else {
            sum += gram[right];
            right--;
        }
    }
    return sum;
}
`}},n2162:{question:`Two friends save their holiday month in one number each. If you write the number with ones and zeros, the bit i is 1 if this friend is at the lake on day i.
Return the largest number of days **in a row** on which both are at the lake.`,limits:`- 0 <= a, b < 2^30`,note:`118 is 1110110 and 62 is 0111110. Both are there on the days 1, 2, 4 and 5, so on two days in a row.`,hints:[`First find the days on which both are there. Which operation does this in one step?`,`a AND b has a 1 exactly where both have a 1.`,`Now go through the bits and count how many ones follow each other. When a 0 comes, begin again.`],solution:`The operation AND puts a 1 exactly at the places where both numbers have a 1. So a & b is the list of all days on which both are there. Then the question is only: what is the longest row of ones? Look at the last bit with & 1. If it is 1, the current row gets longer, and otherwise it goes back to 0. Then move all bits one place to the right. There are at most 30 bits, so the time is O(30), and the memory is O(1). There is also a nice trick: x & (x << 1) makes each row of ones shorter by one. Count how often you can do this until nothing is left.`,tests:{sig:`int daysTogether(int a, int b)`,tests:[[[118,62],`2`],[[4,3],`0`],[[1663,4081],`3`],[[3931,2019],`3`],[[3580,3027],`3`],[[3565,4095],`4`],[[2939,3583],`4`],[[2108,3455],`4`],[[2042,485],`4`],[[2295,2929],`3`],[[4087,2550],`5`]],seed:1162,speed:`10`},answers:{java:`import java.util.*;

class Solution {
    static int daysTogether(int a, int b) {
        int both = a & b, row = 0, best = 0;
        while (both > 0) {
            if ((both & 1) == 1) row++;
            else row = 0;
            best = Math.max(best, row);
            both >>= 1;
        }
        return best;
    }
}
`,pseudo:`function daysTogether(a, b)
    both = a AND b
    row = 0
    best = 0
    while both > 0
        if (both AND 1) == 1
            row = row + 1
        else
            row = 0
        best = max(best, row)
        both = floor(both / 2)
    return best`,python:`from prelude import *


def days_together(a, b):
    both = a & b
    row = 0
    best = 0
    while both > 0:
        if (both & 1) == 1:
            row += 1
        else:
            row = 0
        best = max(best, row)
        both = both // 2
    return best
`,cpp:`int daysTogether(int a, int b) {
    int both = a & b, row = 0, best = 0;
    while (both > 0) {
        if ((both & 1) == 1) row++;
        else row = 0;
        best = max(best, row);
        both >>= 1;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DaysTogether(int a, int b) {
        int both = a & b, row = 0, best = 0;
        while (both > 0) {
            if ((both & 1) == 1) row++;
            else row = 0;
            best = Math.Max(best, row);
            both >>= 1;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int daysTogether(int a, int b) {
    int both = a & b, row = 0, best = 0;
    while (both > 0) {
        if ((both & 1) == 1) row++;
        else row = 0;
        best = max(best, row);
        both >>= 1;
    }
    return best;
}
`}},n2163:{question:"A small watch shows only the first `k` letters of a name. If a name is shorter, the whole name is shown. All names in the list are different.\nReturn the smallest k of at least 1 for which all names on the display look different.",limits:`- 1 to 5,000 different names with 1 to 10 small letters`,note:`With 3 letters, marta and marco both look like mar. With 4 letters, they are mart and marc.`,hints:[`When do two names look the same with k letters?`,`If their first k letters are the same. So you need the longest beginning that two different names have in common.`,`Put all names into a trie. Each node counts how many names go through it. Which is the deepest node with at least two names?`],solution:`Two names look the same if they share their first k letters. So look for the longest beginning that at least two names share. If it has the length l, then l letters are not enough, but l + 1 letters are. With a trie, this is easy: names with the same beginning walk through the same nodes. Each node counts the names that pass it. When a node gets its second name, two names share this beginning, and its depth is a candidate. What about names like jo and jona? They share jo, so l = 2, and with 3 letters, the display shows jo and jon, which are different. Comparing all pairs would take 12 million comparisons. The trie takes only O(all letters) steps. The memory is O(26 × nodes). Sorting the names and comparing neighbours works too, because the most similar names stand next to each other.`,tests:{sig:`int lettersNeeded(String[] names)`,tests:[[[[`marta`,`marco`,`max`,`tim`]],`4`],[[[`jo`,`jona`,`jonas`]],`5`],[[[`baab`]],`1`],[[[`aaba`,`abba`,`aaa`,`baabaab`,`aa`,`abbaaba`]],`5`],[[[`bbb`]],`1`],[[[`bb`,`aaaabab`,`bba`,`baabbaa`,`abbaab`]],`3`],[[[`babb`,`abaaaa`,`b`]],`2`],[[[`abbaaaa`,`aab`,`abbaa`,`abbaba`,`abaab`]],`6`],[[[`abbaaaa`,`bbabbaa`,`bababb`,`bbbaa`]],`3`],[[[`ba`,`bbbaba`,`bb`]],`3`],[[[`aaaaa`]],`1`]],seed:1163,speed:`9`},answers:{java:`import java.util.*;

class Solution {
    static int lettersNeeded(String[] names) {
        int all = 1, nodes = 1, shared = 0;
        for (String name : names) all += name.length();
        int[][] next = new int[all][26];
        int[] through = new int[all];
        for (String name : names) {
            int node = 0;
            for (int i = 0; i < name.length(); i++) {
                int c = name.charAt(i) - 'a';
                if (next[node][c] == 0) {
                    next[node][c] = nodes;
                    nodes++;
                }
                node = next[node][c];
                through[node]++;
                if (through[node] > 1) shared = Math.max(shared, i + 1);
            }
        }
        return shared + 1;
    }
}
`,pseudo:`function lettersNeeded(names)
    all = 1
    nodes = 1
    shared = 0
    for each name in names
        all = all + length(name)
    next = new table of all by 26, all 0
    through = new array of all times 0
    for each name in names
        node = 0
        for i from 0 to length(name) - 1
            c = name[i] - 'a'
            if next[node][c] == 0
                next[node][c] = nodes
                nodes = nodes + 1
            node = next[node][c]
            through[node] = through[node] + 1
            if through[node] > 1
                shared = max(shared, i + 1)
    return shared + 1`,python:`from prelude import *


def letters_needed(names):
    all_ = 1
    nodes = 1
    shared = 0
    for name in names:
        all_ += len(name)
    next_ = [[0] * 26 for _ in range(all_)]
    through = [0] * all_
    for name in names:
        node = 0
        for i in range(len(name)):
            c = ord(name[i]) - ord("a")
            if next_[node][c] == 0:
                next_[node][c] = nodes
                nodes += 1
            node = next_[node][c]
            through[node] += 1
            if through[node] > 1:
                shared = max(shared, i + 1)
    return shared + 1
`,cpp:`int lettersNeeded(vector<string>& names) {
    int all = 1, nodes = 1, shared = 0;
    for (const string& name : names) all += (int) name.size();
    vector<vector<int>> next(all, vector<int>(26));
    vector<int> through(all);
    for (const string& name : names) {
        int node = 0;
        for (int i = 0; i < (int) name.size(); i++) {
            int c = name[i] - 'a';
            if (next[node][c] == 0) {
                next[node][c] = nodes;
                nodes++;
            }
            node = next[node][c];
            through[node]++;
            if (through[node] > 1) shared = max(shared, i + 1);
        }
    }
    return shared + 1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LettersNeeded(string[] names) {
        int all = 1, nodes = 1, shared = 0;
        foreach (string name in names) all += name.Length;
        int[][] next = Enumerable.Range(0, all).Select(_ => new int[26]).ToArray();
        int[] through = new int[all];
        foreach (string name in names) {
            int node = 0;
            for (int i = 0; i < name.Length; i++) {
                int c = name[i] - 'a';
                if (next[node][c] == 0) {
                    next[node][c] = nodes;
                    nodes++;
                }
                node = next[node][c];
                through[node]++;
                if (through[node] > 1) shared = Math.Max(shared, i + 1);
            }
        }
        return shared + 1;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int lettersNeeded(char** names, int namesSize) {
    int all = 1, nodes = 1, shared = 0;
    for (int j = 0; j < namesSize; j++) {
        char* name = names[j];
        all += (int) strlen(name);
    }
    int** next = grid_int(all, 26);
    int* through = calloc(all, sizeof(int));
    for (int j = 0; j < namesSize; j++) {
        char* name = names[j];
        int node = 0;
        for (int i = 0; i < (int) strlen(name); i++) {
            int c = name[i] - 'a';
            if (next[node][c] == 0) {
                next[node][c] = nodes;
                nodes++;
            }
            node = next[node][c];
            through[node]++;
            if (through[node] > 1) shared = max(shared, i + 1);
        }
    }
    return shared + 1;
}
`}},n2164:{question:"The string `digits` has only digits from 1 to 9. You may write plus signs between the digits, as many as you like, or none at all. Then you calculate the sum.\nNo number in the sum may have more than `most` digits. Return in how many ways the sum is exactly `goal`.",limits:`- 1 to 15 digits
- 1 <= most <= 6, 1 <= goal <= 10,000,000`,note:`Possible are 12 + 3 + 21 and also 1 + 2 + 32 + 1. In the second example, 99 would have two digits.`,hints:[`Between each two digits, there is a plus sign or not. How many ways are there for 15 digits?`,`2^14, which is only 16,384. So try all ways: choose the first number, and solve the rest with a smaller goal.`,`You can stop when the first number is already larger than the goal, because longer numbers are even larger.`],solution:"At each of the 14 gaps, there is a plus sign or not. This gives at most 16,384 ways, so we can try them all. A recursive function begins at a place in the string and chooses how long the next number is: 1 digit, 2 digits and so on, up to `most`. It adds up the digits while it gets longer: number × 10 + digit. Then the rest of the string must make the rest of the goal. When the string is finished, the way counts if the goal is exactly 0. All numbers are positive, so if a number is larger than what is left, we can stop, because a longer number is even larger. This is called pruning, and it saves many useless steps. The time is at most O(2^n), and the memory is O(n) for the open calls. With a small goal, a table for (place, rest) would avoid doing the same work twice.",tests:{sig:`int plusWays(String digits, int most, int goal)`,tests:[[[`12321`,2,36],`2`],[[`99`,1,99],`0`],[[`11`,2,11],`1`],[[`233124`,1,15],`1`],[[`213421321`,1,19],`1`],[[`21241332`,1,18],`1`],[[`3412224`,1,19],`0`],[[`133`,1,7],`1`],[[`3342431`,2,83],`4`],[[`11224`,1,10],`1`],[[`112112211121121`,2,83],`156`]],seed:1164,speed:`156`},answers:{java:`import java.util.*;

class Solution {
    static int plusWays(String digits, int most, int goal) {
        return cut(digits, 0, most, goal);
    }

    static int cut(String digits, int place, int most, int rest) {
        if (place == digits.length()) {
            if (rest == 0) return 1;
            return 0;
        }
        int number = 0, ways = 0;
        for (int i = place; i < digits.length() && i < place + most; i++) {
            number = number * 10 + (digits.charAt(i) - '0');
            if (number > rest) break;
            ways += cut(digits, i + 1, most, rest - number);
        }
        return ways;
    }
}
`,pseudo:`function plusWays(digits, most, goal)
    return cut(digits, 0, most, goal)

function cut(digits, place, most, rest)
    if place == length(digits)
        if rest == 0
            return 1
        return 0
    number = 0
    ways = 0
    for i from place to length(digits) - 1
        if i >= place + most
            break
        number = number * 10 + digits[i] - '0'
        if number > rest
            break
        ways = ways + cut(digits, i + 1, most, rest - number)
    return ways`,python:`from prelude import *


def plus_ways(digits, most, goal):
    return cut(digits, 0, most, goal)


def cut(digits, place, most, rest):
    if place == len(digits):
        if rest == 0:
            return 1
        return 0
    number = 0
    ways = 0
    for i in range(place, len(digits)):
        if i >= place + most:
            break
        number = number * 10 + ord(digits[i]) - ord("0")
        if number > rest:
            break
        ways += cut(digits, i + 1, most, rest - number)
    return ways
`,cpp:`int cut(const string& digits, int place, int most, int rest) {
    if (place == (int) digits.size()) {
        if (rest == 0) return 1;
        return 0;
    }
    int number = 0, ways = 0;
    for (int i = place; i < (int) digits.size() && i < place + most; i++) {
        number = number * 10 + (digits[i] - '0');
        if (number > rest) break;
        ways += cut(digits, i + 1, most, rest - number);
    }
    return ways;
}

int plusWays(string digits, int most, int goal) {
    return cut(digits, 0, most, goal);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PlusWays(string digits, int most, int goal) {
        return Cut(digits, 0, most, goal);
    }

    static int Cut(string digits, int place, int most, int rest) {
        if (place == digits.Length) {
            if (rest == 0) return 1;
            return 0;
        }
        int number = 0, ways = 0;
        for (int i = place; i < digits.Length && i < place + most; i++) {
            number = number * 10 + (digits[i] - '0');
            if (number > rest) break;
            ways += Cut(digits, i + 1, most, rest - number);
        }
        return ways;
    }
}
`,c:`static int cut(char* digits, int place, int most, int rest) {
    if (place == (int) strlen(digits)) {
        if (rest == 0) return 1;
        return 0;
    }
    int number = 0, ways = 0;
    for (int i = place; i < (int) strlen(digits) && i < place + most; i++) {
        number = number * 10 + (digits[i] - '0');
        if (number > rest) break;
        ways += cut(digits, i + 1, most, rest - number);
    }
    return ways;
}

int plusWays(char* digits, int most, int goal) {
    return cut(digits, 0, most, goal);
}
`}},n2165:{question:"`n` players with the numbers 0 to n - 1 begin with 0 points. The board shows the leader, and at the start this is the player 0. Another player becomes the leader only with **more** points than the current leader.\nEach entry of `log` is `[player, points]` and gives this player some points. The entry `[-1, 0]` is the undo button: it takes back the last entry that has not been taken back yet, and the board looks exactly as before. If there is nothing to take back, nothing happens. Return the leader after each entry.",limits:`- 1 to 50,000 players, 1 to 50,000 entries
- 1 <= points <= 1,000`,note:`The player 2 leads with 6 points, but after the undo, 2 has only 5, and the player 1 leads again. Then 0 leads with 9 points until the next undo.`,hints:[`Without the undo button, it is easy: only the player who just got points can become the leader. What does the undo need?`,`It must take back the points. And who was the leader before? You could search for the largest number, but this takes O(n).`,`Save the old leader together with the entry on a stack. Then the undo takes O(1).`],solution:`When a player gets points, only two players matter: this player and the current leader. If the player now has more points, the leader changes. The difficult part is the undo button. Taking back the points is easy. But who was the leader before? Searching through all players takes O(n), and with equal points, we would not even know who was first. The solution is to save it: for each entry, put the player, the points and the leader **before** this entry on a stack. The undo takes the last entry from the stack, subtracts the points and brings back the old leader. This works because undo always takes back the newest entry first, and so everything is exactly as before. Each entry takes O(1), so the time is O(q) for q entries, and the memory is O(n + q). Many programs have an undo button that works like this.`,tests:{sig:`int[] leaders(int n, int[][] log)`,tests:[[[3,[[1,5],[2,5],[2,1],[-1,0],[0,9],[-1,0],[-1,0]]],`[1,1,2,1,0,1,1]`],[[2,[[-1,0],[1,1]]],`[0,1]`],[[4,[[-1,0],[0,2],[-1,0]]],`[0,0,0]`],[[3,[[2,2],[1,4],[-1,0],[-1,0],[1,1]]],`[2,1,2,0,1]`],[[3,[[1,5],[2,2],[-1,0],[0,2],[2,3],[-1,0],[-1,0]]],`[1,1,1,1,1,1,1]`],[[4,[[3,3],[3,5],[2,4],[3,1],[1,5],[-1,0],[0,1],[1,4]]],`[3,3,3,3,3,3,3,3]`],[[2,[[1,4],[-1,0],[0,5],[-1,0],[-1,0],[0,4],[0,1],[-1,0],[1,1],[-1,0]]],`[1,0,0,0,0,0,0,0,0,0]`],[[1,[[0,3],[-1,0],[0,3],[0,3],[0,1],[0,2],[0,1],[0,5],[0,5],[0,3],[0,2],[0,4]]],`[0,0,0,0,0,0,0,0,0,0,0,0]`],[[2,[[0,4],[0,4],[-1,0],[0,4],[-1,0],[1,5],[0,1],[0,3],[-1,0],[1,2],[-1,0],[-1,0],[1,4],[1,4]]],`[0,0,0,0,0,1,1,0,1,1,1,1,1,1]`],[[4,[[3,1],[1,4],[2,5],[2,3],[3,5],[1,2],[3,5],[-1,0],[1,2],[-1,0],[1,4],[-1,0],[3,5],[-1,0],[0,4],[-1,0]]],`[3,1,2,2,2,2,3,2,2,2,1,2,3,2,2,2]`],[[3,[[2,2],[1,4],[-1,0],[2,3],[2,5],[-1,0],[1,4],[1,5],[1,3],[2,3],[-1,0],[2,4],[1,3],[-1,0],[2,5],[1,1],[1,5],[2,4]]],`[2,1,2,2,2,2,2,1,1,1,1,1,1,1,2,2,1,1]`]],seed:1165,speed:`#192589:a94a6650`},answers:{java:`import java.util.*;

class Solution {
    static int[] leaders(int n, int[][] log) {
        int q = log.length, size = 0, leader = 0;
        int[] points = new int[n], entry = new int[q], before = new int[q], result = new int[q];
        for (int i = 0; i < q; i++) {
            int player = log[i][0];
            if (player >= 0) {
                entry[size] = i;
                before[size] = leader;
                size++;
                points[player] += log[i][1];
                if (points[player] > points[leader]) leader = player;
            } else if (size > 0) {
                size--;
                int old = entry[size];
                points[log[old][0]] -= log[old][1];
                leader = before[size];
            }
            result[i] = leader;
        }
        return result;
    }
}
`,pseudo:`function leaders(n, log)
    q = length(log)
    size = 0
    leader = 0
    points = new array of n times 0
    entry = new array of q times 0
    before = new array of q times 0
    result = new array of q times 0
    for i from 0 to q - 1
        player = log[i][0]
        if player >= 0
            entry[size] = i
            before[size] = leader
            size = size + 1
            points[player] = points[player] + log[i][1]
            if points[player] > points[leader]
                leader = player
        else if size > 0
            size = size - 1
            old = entry[size]
            points[log[old][0]] = points[log[old][0]] - log[old][1]
            leader = before[size]
        result[i] = leader
    return result`,python:`from prelude import *


def leaders(n, log):
    q = len(log)
    size = 0
    leader = 0
    points = [0] * n
    entry = [0] * q
    before = [0] * q
    result = [0] * q
    for i in range(q):
        player = log[i][0]
        if player >= 0:
            entry[size] = i
            before[size] = leader
            size += 1
            points[player] += log[i][1]
            if points[player] > points[leader]:
                leader = player
        elif size > 0:
            size -= 1
            old = entry[size]
            points[log[old][0]] -= log[old][1]
            leader = before[size]
        result[i] = leader
    return result
`,cpp:`vector<int> leaders(int n, vector<vector<int>>& log) {
    int q = (int) log.size(), size = 0, leader = 0;
    vector<int> points(n), entry(q), before(q), result(q);
    for (int i = 0; i < q; i++) {
        int player = log[i][0];
        if (player >= 0) {
            entry[size] = i;
            before[size] = leader;
            size++;
            points[player] += log[i][1];
            if (points[player] > points[leader]) leader = player;
        } else if (size > 0) {
            size--;
            int old = entry[size];
            points[log[old][0]] -= log[old][1];
            leader = before[size];
        }
        result[i] = leader;
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Leaders(int n, int[][] log) {
        int q = log.Length, size = 0, leader = 0;
        int[] points = new int[n], entry = new int[q], before = new int[q], result = new int[q];
        for (int i = 0; i < q; i++) {
            int player = log[i][0];
            if (player >= 0) {
                entry[size] = i;
                before[size] = leader;
                size++;
                points[player] += log[i][1];
                if (points[player] > points[leader]) leader = player;
            } else if (size > 0) {
                size--;
                int old = entry[size];
                points[log[old][0]] -= log[old][1];
                leader = before[size];
            }
            result[i] = leader;
        }
        return result;
    }
}
`,c:`int* leaders(int n, int** log, int logSize, int* logColSize, int* returnSize) {
    int q = logSize, size = 0, leader = 0;
    int* points = calloc(n, sizeof(int));
    int* entry = calloc(q, sizeof(int));
    int* before = calloc(q, sizeof(int));
    int* result = calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        int player = log[i][0];
        if (player >= 0) {
            entry[size] = i;
            before[size] = leader;
            size++;
            points[player] += log[i][1];
            if (points[player] > points[leader]) leader = player;
        } else if (size > 0) {
            size--;
            int old = entry[size];
            points[log[old][0]] -= log[old][1];
            leader = before[size];
        }
        result[i] = leader;
    }
    *returnSize = q;
    return result;
}
`}},n2166:JSON.parse('{"question":"You want to go from the town 0 to the town n - 1, and you start with a bicycle. The path `[a, b, walk, ride]` connects a and b in both directions. Walking takes `walk` minutes, and riding takes `ride` minutes. If `ride` is 0, the path is too steep for a bicycle.\\nIn any town, you may leave the bicycle behind and walk from there on. You don’t come back for it, and you can’t push it along a steep path. Return the shortest time, or -1 if you can’t get there.","limits":"- 2 to 10,000 towns, 0 to 30,000 paths\\n- 1 <= walk <= 10,000, 0 <= ride <= 10,000","note":"Ride to the town 1 in 3 minutes, and walk the steep path in 4 minutes. Riding over the town 2 takes 8.","hints":["Is it enough to know the town in which you are? What else changes the possibilities from here?","Whether you still have the bicycle. So there are two states for each town.","Use Dijkstra over 2 × n states. In a town with the bicycle, you can also change to the state without it, which costs nothing."],"solution":"In a town, the possibilities depend on one more thing: do you still have the bicycle? So we make two copies of the map. In the first one, you ride, and in the second one, you walk. In each town, there is a connection from the first copy to the second one with a cost of 0: you leave the bicycle there. There is no connection back. Now it is a normal shortest way problem on 2 × n places, and Dijkstra solves it. The goal is reached in either copy. In the code, we don’t build the copies. The state is one number: town × 2, plus 1 if you walk. From a riding state, there are the paths with ride > 0 and also the change to walking. From a walking state, there are all paths with their walking time. Can riding take longer than walking? Yes, for example on sand, and the solution handles this by itself. For m paths, the time is O(m log m), and the memory is O(n + m). Adding states like this is a powerful idea whenever a tool or a ticket can be used up.","tests":{"sig":"int shortestTrip(int n, int[][] paths)","tests":[[[4,[[0,1,9,3],[1,3,4,0],[0,2,8,2],[2,3,10,6]]],"7"],[[2,[]],"-1"],[[3,[[2,0,12,2],[0,1,5,2],[1,0,2,0],[1,2,4,0],[2,0,2,3]]],"2"],[[4,[[2,0,10,5],[3,1,5,5],[3,2,7,0],[2,0,12,4]]],"11"],[[2,[[0,1,1,0],[1,0,10,0],[1,0,1,0],[1,0,4,2]]],"1"],[[6,[[3,4,2,5],[4,1,1,0],[0,2,8,5],[0,4,5,0]]],"-1"],[[3,[[1,0,1,2],[1,2,7,4],[2,1,12,2],[1,2,6,2]]],"4"],[[2,[[1,0,12,2],[1,0,6,0],[0,1,10,3]]],"2"],[[2,[[0,1,9,0],[0,1,1,3],[0,1,9,3],[0,1,8,0],[0,1,6,0],[0,1,4,4],[1,0,4,0],[1,0,8,2]]],"1"],[[4,[[1,2,7,0],[2,0,3,0],[2,0,9,6],[1,0,9,2],[0,1,4,2],[1,3,12,3]]],"5"],[[5,[[4,1,3,1]]],"-1"]],"seed":1166,"speed":"881795"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int shortestTrip(int n, int[][] paths) {\\n        int m = paths.length;\\n        int[] first = new int[n], other = new int[2 * m], best = new int[2 * n];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int i = 0; i < 2 * n; i++) best[i] = Integer.MAX_VALUE;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = paths[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        heap.offer((long) 0);\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int state = (int) (top % (2 * n)), now = (int) (top / (2 * n));\\n            int town = state / 2, walks = state % 2;\\n            if (town == n - 1) return now;\\n            if (now > best[state]) continue;\\n            if (walks == 0 && now < best[state + 1]) {\\n                best[state + 1] = now;\\n                heap.offer((long) now * 2 * n + state + 1);\\n            }\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int[] p = paths[e / 2];\\n                int cost = p[3];\\n                if (walks == 1) cost = p[2];\\n                if (cost == 0) continue;\\n                int to = p[1 - e % 2] * 2 + walks;\\n                if (now + cost >= best[to]) continue;\\n                best[to] = now + cost;\\n                heap.offer((long) (now + cost) * 2 * n + to);\\n            }\\n        }\\n        return -1;\\n    }\\n}\\n","pseudo":"function shortestTrip(n, paths)\\n    m = length(paths)\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    best = new array of 2 * n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n    for i from 0 to 2 * n - 1\\n        best[i] = infinity\\n    for e from 0 to 2 * m - 1\\n        from = paths[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    best[0] = 0\\n    heap = new min-heap\\n    heap.add(0)\\n    while heap is not empty\\n        top = heap.pop()\\n        state = top % (2 * n)\\n        now = floor(top / (2 * n))\\n        town = floor(state / 2)\\n        walks = state % 2\\n        if town == n - 1\\n            return now\\n        if now > best[state]\\n            continue\\n        if walks == 0 and now < best[state + 1]\\n            best[state + 1] = now\\n            heap.add(now * 2 * n + state + 1)\\n        e = first[town]\\n        while e >= 0\\n            p = paths[floor(e / 2)]\\n            cost = p[3]\\n            if walks == 1\\n                cost = p[2]\\n            if cost == 0\\n                e = other[e]\\n                continue\\n            to = p[1 - e % 2] * 2 + walks\\n            if now + cost >= best[to]\\n                e = other[e]\\n                continue\\n            best[to] = now + cost\\n            heap.add((now + cost) * 2 * n + to)\\n            e = other[e]\\n    return -1","python":"from prelude import *\\n\\n\\ndef shortest_trip(n, paths):\\n    m = len(paths)\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    best = [0] * (2 * n)\\n    for i in range(n):\\n        first[i] = -1\\n    for i in range(2 * n):\\n        best[i] = float(\\"inf\\")\\n    for e in range(2 * m):\\n        from_ = paths[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    best[0] = 0\\n    heap = []\\n    heappush(heap, 0)\\n    while heap:\\n        top = heappop(heap)\\n        state = top % (2 * n)\\n        now = top // (2 * n)\\n        town = state // 2\\n        walks = state % 2\\n        if town == n - 1:\\n            return now\\n        if now > best[state]:\\n            continue\\n        if walks == 0 and now < best[state + 1]:\\n            best[state + 1] = now\\n            heappush(heap, now * 2 * n + state + 1)\\n        e = first[town]\\n        while e >= 0:\\n            p = paths[e // 2]\\n            cost = p[3]\\n            if walks == 1:\\n                cost = p[2]\\n            if cost == 0:\\n                e = other[e]\\n                continue\\n            to = p[1 - e % 2] * 2 + walks\\n            if now + cost >= best[to]:\\n                e = other[e]\\n                continue\\n            best[to] = now + cost\\n            heappush(heap, (now + cost) * 2 * n + to)\\n            e = other[e]\\n    return -1\\n","cpp":"int shortestTrip(int n, vector<vector<int>>& paths) {\\n    int m = (int) paths.size();\\n    vector<int> first(n), other(2 * m), best(2 * n);\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int i = 0; i < 2 * n; i++) best[i] = INT_MAX;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = paths[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    heap.push((long long) 0);\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int state = (int) (top % (2 * n)), now = (int) (top / (2 * n));\\n        int town = state / 2, walks = state % 2;\\n        if (town == n - 1) return now;\\n        if (now > best[state]) continue;\\n        if (walks == 0 && now < best[state + 1]) {\\n            best[state + 1] = now;\\n            heap.push((long long) now * 2 * n + state + 1);\\n        }\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            vector<int> &p = paths[e / 2];\\n            int cost = p[3];\\n            if (walks == 1) cost = p[2];\\n            if (cost == 0) continue;\\n            int to = p[1 - e % 2] * 2 + walks;\\n            if (now + cost >= best[to]) continue;\\n            best[to] = now + cost;\\n            heap.push((long long) (now + cost) * 2 * n + to);\\n        }\\n    }\\n    return -1;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int ShortestTrip(int n, int[][] paths) {\\n        int m = paths.Length;\\n        int[] first = new int[n], other = new int[2 * m], best = new int[2 * n];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int i = 0; i < 2 * n; i++) best[i] = int.MaxValue;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = paths[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        Heap heap = new Heap();\\n        heap.Add((long) 0);\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int state = (int) (top % (2 * n)), now = (int) (top / (2 * n));\\n            int town = state / 2, walks = state % 2;\\n            if (town == n - 1) return now;\\n            if (now > best[state]) continue;\\n            if (walks == 0 && now < best[state + 1]) {\\n                best[state + 1] = now;\\n                heap.Add((long) now * 2 * n + state + 1);\\n            }\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int[] p = paths[e / 2];\\n                int cost = p[3];\\n                if (walks == 1) cost = p[2];\\n                if (cost == 0) continue;\\n                int to = p[1 - e % 2] * 2 + walks;\\n                if (now + cost >= best[to]) continue;\\n                best[to] = now + cost;\\n                heap.Add((long) (now + cost) * 2 * n + to);\\n            }\\n        }\\n        return -1;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint shortestTrip(int n, int** paths, int pathsSize, int* pathsColSize) {\\n    int m = pathsSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* best = calloc(2 * n, sizeof(int));\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int i = 0; i < 2 * n; i++) best[i] = INT_MAX;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = paths[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    Heap heap = {0};\\n    heap_add(&heap, (long long) 0, 0, 0);\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int state = (int) (top % (2 * n)), now = (int) (top / (2 * n));\\n        int town = state / 2, walks = state % 2;\\n        if (town == n - 1) return now;\\n        if (now > best[state]) continue;\\n        if (walks == 0 && now < best[state + 1]) {\\n            best[state + 1] = now;\\n            heap_add(&heap, (long long) now * 2 * n + state + 1, 0, 0);\\n        }\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int* p = paths[e / 2];\\n            int cost = p[3];\\n            if (walks == 1) cost = p[2];\\n            if (cost == 0) continue;\\n            int to = p[1 - e % 2] * 2 + walks;\\n            if (now + cost >= best[to]) continue;\\n            best[to] = now + cost;\\n            heap_add(&heap, (long long) (now + cost) * 2 * n + to, 0, 0);\\n        }\\n    }\\n    return -1;\\n}\\n"}}'),n2167:{question:"Houses stand along a road that goes up a hill, and `house[i]` is the height of house i in metres. One friend lives in each house, and all want to meet at one place.\nWalking up costs `up` drops of sweat for each metre of height, and walking down costs `down` drops. For each height in `places`, return how many drops all friends lose together on the way there.",limits:`- 1 to 50,000 houses, 1 to 50,000 places
- 0 <= height <= 1,000,000 and 0 <= up, down <= 100`,note:`For the height 30, the friends from 10 and 20 climb 20 + 10 = 30 metres, which costs 90 drops. The other two go down 10 + 60 = 70 metres. Together this is 160.`,hints:[`For one place, which friends go up, and which go down?`,`Everybody who lives lower goes up. Sort the houses, and then these are the first ones in the list.`,`If c houses are lower and their heights have the sum s, they climb c × place - s metres in total. Prefix sums and binary search give both numbers.`],solution:`If we walk through all houses for each place, this takes 2.5 billion steps. Sort the houses by their height. Then for each place, all lower houses stand at the beginning of the list, and all higher ones at the end. Binary search finds the border c. How many metres do the first c friends climb together? Each one climbs place - height, so in total c × place - (the sum of their heights). In the same way, the others go down (the sum of their heights) - (n - c) × place. The sums come from prefix sums: pre[c] is the sum of the first c heights, and pre[n] - pre[c] is the sum of the others. A house at exactly the same height adds 0 on both sides, so it doesn’t matter where the border puts it. For q places, the time is O((n + q) log n), and the memory is O(n). The results need 64 bits.`,tests:{sig:`long[] sweat(int[] house, int up, int down, int[] places)`,tests:[[[[10,40,20,90],3,1,[30,0]],`[160,160]`],[[[7],5,5,[7]],`[0]`],[[[3],2,1,[4,27]],`[2,48]`],[[[15,14,21],0,0,[6,5]],`[0,0]`],[[[2,2,13,11,19],2,4,[7,6,34]],`[108,116,246]`],[[[30,28,12,5,4,7],0,1,[16,14]],`[26,30]`],[[[8,15,27,27,26,7,4,13],0,3,[19,16,7,24]],`[69,96,222,24]`],[[[23,30,25,24,15,14,18,17,3,17],2,3,[21,34,32,26]],`[138,308,268,168]`],[[[10,18,11,13,26,13,3,27,5,5,25,1],3,5,[5]],`[533]`],[[[21,10,4,25,13,2,24,10,14,25,0,26,7,26],1,3,[14,27]],`[241,171]`],[[[1,9,17,28,0,27,12,12,20,28,25,4,11,17,9,13],4,0,[4,6,27,27]],`[28,52,804,804]`]],seed:1167,speed:`#651153:6717a104`},answers:{java:`import java.util.*;

class Solution {
    static long[] sweat(int[] house, int up, int down, int[] places) {
        int n = house.length;
        Arrays.sort(house);
        long[] pre = new long[n + 1], result = new long[places.length];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + house[i];
        for (int i = 0; i < places.length; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (house[mid] < places[i]) lo = mid + 1;
                else hi = mid;
            }
            long climb = (long) lo * places[i] - pre[lo];
            long descend = pre[n] - pre[lo] - (long) (n - lo) * places[i];
            result[i] = climb * up + descend * down;
        }
        return result;
    }
}
`,pseudo:`function sweat(house, up, down, places)
    n = length(house)
    sort house
    pre = new array of n + 1 times 0
    result = new array of length(places) times 0
    for i from 0 to n - 1
        pre[i + 1] = pre[i] + house[i]
    for i from 0 to length(places) - 1
        lo = 0
        hi = n
        while lo < hi
            mid = floor((lo + hi) / 2)
            if house[mid] < places[i]
                lo = mid + 1
            else
                hi = mid
        climb = lo * places[i] - pre[lo]
        descend = pre[n] - pre[lo] - (n - lo) * places[i]
        result[i] = climb * up + descend * down
    return result`,python:`from prelude import *


def sweat(house, up, down, places):
    n = len(house)
    house.sort()
    pre = [0] * (n + 1)
    result = [0] * len(places)
    for i in range(n):
        pre[i + 1] = pre[i] + house[i]
    for i in range(len(places)):
        lo = 0
        hi = n
        while lo < hi:
            mid = (lo + hi) // 2
            if house[mid] < places[i]:
                lo = mid + 1
            else:
                hi = mid
        climb = lo * places[i] - pre[lo]
        descend = pre[n] - pre[lo] - (n - lo) * places[i]
        result[i] = climb * up + descend * down
    return result
`,cpp:`vector<long long> sweat(vector<int>& house, int up, int down, vector<int>& places) {
    int n = (int) house.size();
    sort(house.begin(), house.end());
    vector<long long> pre(n + 1), result((int) places.size());
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + house[i];
    for (int i = 0; i < (int) places.size(); i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (house[mid] < places[i]) lo = mid + 1;
            else hi = mid;
        }
        long long climb = (long long) lo * places[i] - pre[lo];
        long long descend = pre[n] - pre[lo] - (long long) (n - lo) * places[i];
        result[i] = climb * up + descend * down;
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long[] Sweat(int[] house, int up, int down, int[] places) {
        int n = house.Length;
        Array.Sort(house);
        long[] pre = new long[n + 1], result = new long[places.Length];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + house[i];
        for (int i = 0; i < places.Length; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (house[mid] < places[i]) lo = mid + 1;
                else hi = mid;
            }
            long climb = (long) lo * places[i] - pre[lo];
            long descend = pre[n] - pre[lo] - (long) (n - lo) * places[i];
            result[i] = climb * up + descend * down;
        }
        return result;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

long long* sweat(int* house, int houseSize, int up, int down, int* places, int placesSize, int* returnSize) {
    int n = houseSize;
    qsort(house, houseSize, sizeof(int), by_value);
    long long* pre = calloc(n + 1, sizeof(long long));
    long long* result = calloc(placesSize, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + house[i];
    for (int i = 0; i < placesSize; i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (house[mid] < places[i]) lo = mid + 1;
            else hi = mid;
        }
        long long climb = (long long) lo * places[i] - pre[lo];
        long long descend = pre[n] - pre[lo] - (long long) (n - lo) * places[i];
        result[i] = climb * up + descend * down;
    }
    *returnSize = placesSize;
    return result;
}
`}},n2168:{question:"Birds sit on a long wire, and `kind[i]` is the kind of bird i. A photographer needs a photo of birds that sit next to each other, and at least `k` birds on it must be of the same kind.\nReturn the smallest number of birds on such a photo, or -1 if it is impossible.",limits:`- 1 to 100,000 birds
- 1 <= kind[i] <= 100,000, 1 <= k <= number of birds`,note:`The last four birds are 4, 4, 2, 4, with three birds of the kind 4. The kind 2 needs six birds.`,hints:[`What stands at the two ends of the best photo?`,`Two birds of the kind that we want. Otherwise, we could cut off an end.`,`So for each kind, look at the places where it appears. The photo goes from one place to the place that comes k - 1 appearances later. You can also use a sliding window with counts.`],solution:`Use a sliding window. The right end takes one bird after another and counts its kind. Only the kind that just came can reach the number k now. When it does, the window is good. Then make it smaller from the left: remember the length, take the first bird out, and go on until the count of this kind falls below k. Why does this find the best photo? For each right end, we find the shortest good window that ends there, or a shorter one was already found before. Each bird comes in once and goes out at most once, so the time is O(n), and the memory is O(kinds). Another way is to keep the places of each kind in a list. Then the photo from the place number j to the place number j + k - 1 of the same kind is a candidate. Both ways take O(n).`,tests:{sig:`int smallestPhoto(int[] kind, int k)`,tests:[[[[4,2,7,2,4,4,2,4],3],`4`],[[[1,2,1],3],`-1`],[[[1],1],`1`],[[[1,1,2],2],`2`],[[[1,1,1,1,1],1],`1`],[[[2,1,1,1,2,1],4],`5`],[[[1,1,1,1,1,1,1,1],4],`4`],[[[1,1,1,1,1,1,1,1,1,1],4],`4`],[[[1,3,3,1,4,3,1,1,4,1,4,4],3],`4`],[[[1,1,1,1,1,1,2,1,1,2,2,1,1,2],4],`4`],[[[2,1,2,2,1,2,1,2,1,2,1,2,2,1,1,1],1],`1`]],seed:1168,speed:`7940`},answers:{java:`import java.util.*;

class Solution {
    static int smallestPhoto(int[] kind, int k) {
        int[] count = new int[100001];
        int left = 0, best = kind.length + 1;
        for (int right = 0; right < kind.length; right++) {
            count[kind[right]]++;
            while (count[kind[right]] >= k) {
                best = Math.min(best, right - left + 1);
                count[kind[left]]--;
                left++;
            }
        }
        if (best > kind.length) return -1;
        return best;
    }
}
`,pseudo:`function smallestPhoto(kind, k)
    count = new array of 100001 times 0
    left = 0
    best = length(kind) + 1
    for right from 0 to length(kind) - 1
        count[kind[right]] = count[kind[right]] + 1
        while count[kind[right]] >= k
            best = min(best, right - left + 1)
            count[kind[left]] = count[kind[left]] - 1
            left = left + 1
    if best > length(kind)
        return -1
    return best`,python:`from prelude import *


def smallest_photo(kind, k):
    count = [0] * 100001
    left = 0
    best = len(kind) + 1
    for right in range(len(kind)):
        count[kind[right]] += 1
        while count[kind[right]] >= k:
            best = min(best, right - left + 1)
            count[kind[left]] -= 1
            left += 1
    if best > len(kind):
        return -1
    return best
`,cpp:`int smallestPhoto(vector<int>& kind, int k) {
    vector<int> count(100001);
    int left = 0, best = (int) kind.size() + 1;
    for (int right = 0; right < (int) kind.size(); right++) {
        count[kind[right]]++;
        while (count[kind[right]] >= k) {
            best = min(best, right - left + 1);
            count[kind[left]]--;
            left++;
        }
    }
    if (best > (int) kind.size()) return -1;
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestPhoto(int[] kind, int k) {
        int[] count = new int[100001];
        int left = 0, best = kind.Length + 1;
        for (int right = 0; right < kind.Length; right++) {
            count[kind[right]]++;
            while (count[kind[right]] >= k) {
                best = Math.Min(best, right - left + 1);
                count[kind[left]]--;
                left++;
            }
        }
        if (best > kind.Length) return -1;
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int smallestPhoto(int* kind, int kindSize, int k) {
    int* count = calloc(100001, sizeof(int));
    int left = 0, best = kindSize + 1;
    for (int right = 0; right < kindSize; right++) {
        count[kind[right]]++;
        while (count[kind[right]] >= k) {
            best = min(best, right - left + 1);
            count[kind[left]]--;
            left++;
        }
    }
    if (best > kindSize) return -1;
    return best;
}
`}},n2169:{question:"A castle has `k` halls for weddings. The wedding i wants a hall from the hour `list[i][0]` to the hour `list[i][1]`. In one hall, a new wedding can begin in the same hour in which the last one ends, but two weddings can’t overlap.\nThe castle can say no to weddings. Return the largest number of weddings that are possible.",limits:`- 1 to 20,000 weddings, 1 <= k <= 50
- 0 <= from < to <= 1,000,000,000`,note:`Hall A takes 1 to 3 and 3 to 8. Hall B takes 2 to 5 and 5 to 7. A fifth wedding doesn’t fit.`,hints:[`With one hall, which wedding do you take first?`,`The one that ends first, because then the hall is free as early as possible. So sort by the end.`,`With several halls, a wedding may fit into more than one of them. Take the hall that became free **last**, and keep the others for weddings that begin earlier.`],solution:`With a single hall, the well known rule is to sort by the end and to take each wedding that fits. With k halls, we keep this order. For each wedding, look at the halls that are free when it begins. If there is none, say no: all weddings taken so far end earlier, so exchanging one of them for this one would never help. If there are several, which one should we choose? Take the hall that became free last. Why? Imagine that one hall is free from 3 on and another one from 5 on, and the wedding begins at 6. If we use the hall from 5 on, the other hall can still take a later wedding in our order that begins at 4. If we do it the other way round, this wedding might not fit. So we always waste as little free time as possible. We look through all k halls for each wedding, so the time is O(n log n + n × k), which is about a million steps, and the memory is O(k). With a sorted set of the free times, it would be O(n log k).`,tests:{sig:`int weddings(int[][] list, int k)`,tests:[[[[[0,6],[1,3],[2,5],[3,8],[5,7],[4,9]],2],`4`],[[[[1,2]],5],`1`],[[[[12,17],[4,6],[8,13]],3],`3`],[[[[12,17],[6,8]],1],`2`],[[[[0,4],[9,12],[10,16],[5,8],[4,7]],2],`5`],[[[[5,11],[5,10],[9,11],[3,7],[6,10],[10,13]],1],`2`],[[[[8,14],[0,2],[1,3],[7,12],[3,6],[2,6]],1],`3`],[[[[10,16]],3],`1`],[[[[3,5]],3],`1`],[[[[10,14],[1,3],[3,5]],3],`3`],[[[[4,5],[6,12],[6,8]],2],`3`]],seed:1169,speed:`13886`},answers:{java:`import java.util.*;

class Solution {
    static int weddings(int[][] list, int k) {
        Arrays.sort(list, (a, b) -> Integer.compare(a[1], b[1]));
        int[] open = new int[k];
        int taken = 0;
        for (int[] w : list) {
            int hall = -1;
            for (int h = 0; h < k; h++) {
                if (open[h] <= w[0] && (hall < 0 || open[h] > open[hall])) hall = h;
            }
            if (hall < 0) continue;
            open[hall] = w[1];
            taken++;
        }
        return taken;
    }
}
`,pseudo:`function weddings(list, k)
    sort list by item[1]
    open = new array of k times 0
    taken = 0
    for each w in list
        hall = -1
        for h from 0 to k - 1
            if open[h] <= w[0] and (hall < 0 or open[h] > open[hall])
                hall = h
        if hall < 0
            continue
        open[hall] = w[1]
        taken = taken + 1
    return taken`,python:`from prelude import *


def weddings(list_, k):
    list_.sort(key=lambda item: item[1])
    open_ = [0] * k
    taken = 0
    for w in list_:
        hall = -1
        for h in range(k):
            if open_[h] <= w[0] and (hall < 0 or open_[h] > open_[hall]):
                hall = h
        if hall < 0:
            continue
        open_[hall] = w[1]
        taken += 1
    return taken
`,cpp:`int weddings(vector<vector<int>>& list, int k) {
    sort(list.begin(), list.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    vector<int> open(k);
    int taken = 0;
    for (auto& w : list) {
        int hall = -1;
        for (int h = 0; h < k; h++) {
            if (open[h] <= w[0] && (hall < 0 || open[h] > open[hall])) hall = h;
        }
        if (hall < 0) continue;
        open[hall] = w[1];
        taken++;
    }
    return taken;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Weddings(int[][] list, int k) {
        Array.Sort(list, (a, b) => a[1].CompareTo(b[1]));
        int[] open = new int[k];
        int taken = 0;
        foreach (int[] w in list) {
            int hall = -1;
            for (int h = 0; h < k; h++) {
                if (open[h] <= w[0] && (hall < 0 || open[h] > open[hall])) hall = h;
            }
            if (hall < 0) continue;
            open[hall] = w[1];
            taken++;
        }
        return taken;
    }
}
`,c:`static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int weddings(int** list, int listSize, int* listColSize, int k) {
    qsort(list, listSize, sizeof(int*), by_second);
    int* open = calloc(k, sizeof(int));
    int taken = 0;
    for (int i = 0; i < listSize; i++) {
        int* w = list[i];
        int hall = -1;
        for (int h = 0; h < k; h++) {
            if (open[h] <= w[0] && (hall < 0 || open[h] > open[hall])) hall = h;
        }
        if (hall < 0) continue;
        open[hall] = w[1];
        taken++;
    }
    return taken;
}
`}},n2170:{question:`The floor of a bathroom is a grid. 0 is an empty field, and 1 is a field with a pipe, which stays free. You have tiles that cover exactly two fields next to each other, and you can lay them in both directions.
Return in how many ways you can cover **all** empty fields without cutting or overlapping tiles, modulo 1,000,000,007.`,limits:`- 1 to 100 rows and 1 to 10 columns`,note:`The eight fields form a ring around the pipe. In a ring, there are exactly two ways.`,hints:[`Go through the fields from left to right and from top to bottom. When you come to a field, what must you know about the fields around it?`,"Only which of the next fields are already covered by a tile. These are the next `columns` fields, so one bit for each column is enough.",`For each field: if it is covered or a pipe, go on. If it is empty, lay a tile to the right or a tile down.`],solution:`We go through the fields in reading order and always cover the first field that is still empty. A tile that is laid there goes to the right or down. So from the past, only one thing is important: which of the next fields are already covered. A tile reaches at most one row down. So for each column, one bit is enough, and it says if the next field to visit in this column is already covered. There are at most 2^10 = 1,024 such patterns, and for each pattern, we count the ways. Now look at a field in the column c. If its bit is 1, it is covered already. Then clear the bit, because the next field in this column, in the row below, is still free. If the field has a pipe, its bit must be 0, and nothing happens. If it is empty and not covered, there are two choices. A tile down: set the bit of c, for the row below. This is allowed only if there is a row below and no pipe there. A tile to the right: set the bit of c + 1. This is allowed only if the column c + 1 exists, has no pipe and is not covered. At the end, only the pattern with all bits 0 counts. The time is O(rows × columns × 2^columns), about a million steps, and the memory is O(2^columns). This way of thinking is called dynamic programming over a broken profile.`,tests:{sig:`int tileWays(int[][] floor)`,tests:[[[[[0,0,0],[0,1,0],[0,0,0]]],`2`],[[[[0,0],[0,1]]],`0`],[[[[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]],`0`],[[[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]],`36`],[[[[1,0],[0,0],[0,0],[0,0]]],`0`],[[[[0,0,0,0],[0,0,0,1],[0,0,0,0],[0,0,0,0]]],`0`],[[[[1],[0]]],`0`],[[[[0,1],[0,0],[0,0],[1,0]]],`0`],[[[[0,1,0]]],`0`],[[[[0,0,0,0],[0,1,0,0]]],`0`],[[[[1,1]]],`1`]],seed:1170,speed:`786154289`},answers:{java:`import java.util.*;

class Solution {
    static int tileWays(int[][] floor) {
        int rows = floor.length, cols = floor[0].length, all = 1 << cols, mod = 1000000007;
        int[] ways = new int[all];
        ways[0] = 1;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int[] now = new int[all];
                boolean down = r + 1 < rows && floor[r + 1][c] == 0;
                boolean right = c + 1 < cols && floor[r][c + 1] == 0;
                for (int s = 0; s < all; s++) {
                    if (ways[s] == 0) continue;
                    int bit = 1 << c;
                    if ((s & bit) != 0) {
                        now[s ^ bit] = (now[s ^ bit] + ways[s]) % mod;
                    } else if (floor[r][c] == 1) {
                        now[s] = (now[s] + ways[s]) % mod;
                    } else {
                        if (down) now[s | bit] = (now[s | bit] + ways[s]) % mod;
                        if (right && (s & (bit << 1)) == 0) {
                            now[s | (bit << 1)] = (now[s | (bit << 1)] + ways[s]) % mod;
                        }
                    }
                }
                ways = now;
            }
        }
        return ways[0];
    }
}
`,pseudo:`function tileWays(floor)
    rows = length(floor)
    cols = length(floor[0])
    all = 2^cols
    mod = 1000000007
    ways = new array of all times 0
    ways[0] = 1
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            now = new array of all times 0
            down = r + 1 < rows and floor[r + 1][c] == 0
            right = c + 1 < cols and floor[r][c + 1] == 0
            for s from 0 to all - 1
                if ways[s] == 0
                    continue
                bit = 2^c
                if (s AND bit) != 0
                    now[s XOR bit] = (now[s XOR bit] + ways[s]) % mod
                else if floor[r][c] == 1
                    now[s] = (now[s] + ways[s]) % mod
                else
                    if down
                        now[s OR bit] = (now[s OR bit] + ways[s]) % mod
                    if right and (s AND (bit * 2^1)) == 0
                        now[s OR (bit * 2^1)] = (now[s OR (bit * 2^1)] + ways[s]) % mod
            ways = now
    return ways[0]`,python:`from prelude import *


def tile_ways(floor):
    rows = len(floor)
    cols = len(floor[0])
    all_ = 2**cols
    mod = 1000000007
    ways = [0] * all_
    ways[0] = 1
    for r in range(rows):
        for c in range(cols):
            now = [0] * all_
            down = r + 1 < rows and floor[r + 1][c] == 0
            right = c + 1 < cols and floor[r][c + 1] == 0
            for s in range(all_):
                if ways[s] == 0:
                    continue
                bit = 2**c
                if (s & bit) != 0:
                    now[s ^ bit] = (now[s ^ bit] + ways[s]) % mod
                elif floor[r][c] == 1:
                    now[s] = (now[s] + ways[s]) % mod
                else:
                    if down:
                        now[s | bit] = (now[s | bit] + ways[s]) % mod
                    if right and (s & (bit * 2**1)) == 0:
                        now[s | (bit * 2**1)] = (now[s | (bit * 2**1)] + ways[s]) % mod
            ways = now
    return ways[0]
`,cpp:`int tileWays(vector<vector<int>>& floor) {
    int rows = (int) floor.size(), cols = (int) floor[0].size(), all = 1 << cols, mod = 1000000007;
    vector<int> ways(all);
    ways[0] = 1;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            vector<int> now(all);
            bool down = r + 1 < rows && floor[r + 1][c] == 0;
            bool right = c + 1 < cols && floor[r][c + 1] == 0;
            for (int s = 0; s < all; s++) {
                if (ways[s] == 0) continue;
                int bit = 1 << c;
                if ((s & bit) != 0) {
                    now[s ^ bit] = (now[s ^ bit] + ways[s]) % mod;
                } else if (floor[r][c] == 1) {
                    now[s] = (now[s] + ways[s]) % mod;
                } else {
                    if (down) now[s | bit] = (now[s | bit] + ways[s]) % mod;
                    if (right && (s & (bit << 1)) == 0) {
                        now[s | (bit << 1)] = (now[s | (bit << 1)] + ways[s]) % mod;
                    }
                }
            }
            ways = now;
        }
    }
    return ways[0];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TileWays(int[][] floor) {
        int rows = floor.Length, cols = floor[0].Length, all = 1 << cols, mod = 1000000007;
        int[] ways = new int[all];
        ways[0] = 1;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int[] now = new int[all];
                bool down = r + 1 < rows && floor[r + 1][c] == 0;
                bool right = c + 1 < cols && floor[r][c + 1] == 0;
                for (int s = 0; s < all; s++) {
                    if (ways[s] == 0) continue;
                    int bit = 1 << c;
                    if ((s & bit) != 0) {
                        now[s ^ bit] = (now[s ^ bit] + ways[s]) % mod;
                    } else if (floor[r][c] == 1) {
                        now[s] = (now[s] + ways[s]) % mod;
                    } else {
                        if (down) now[s | bit] = (now[s | bit] + ways[s]) % mod;
                        if (right && (s & (bit << 1)) == 0) {
                            now[s | (bit << 1)] = (now[s | (bit << 1)] + ways[s]) % mod;
                        }
                    }
                }
                ways = now;
            }
        }
        return ways[0];
    }
}
`,c:`int tileWays(int** floor, int floorSize, int* floorColSize) {
    int rows = floorSize, cols = floorColSize[0], all = 1 << cols, mod = 1000000007;
    int* ways = calloc(all, sizeof(int));
    ways[0] = 1;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int* now = calloc(all, sizeof(int));
            bool down = r + 1 < rows && floor[r + 1][c] == 0;
            bool right = c + 1 < cols && floor[r][c + 1] == 0;
            for (int s = 0; s < all; s++) {
                if (ways[s] == 0) continue;
                int bit = 1 << c;
                if ((s & bit) != 0) {
                    now[s ^ bit] = (now[s ^ bit] + ways[s]) % mod;
                } else if (floor[r][c] == 1) {
                    now[s] = (now[s] + ways[s]) % mod;
                } else {
                    if (down) now[s | bit] = (now[s | bit] + ways[s]) % mod;
                    if (right && (s & (bit << 1)) == 0) {
                        now[s | (bit << 1)] = (now[s | (bit << 1)] + ways[s]) % mod;
                    }
                }
            }
            ways = now;
        }
    }
    return ways[0];
}
`}}};export{e as default};