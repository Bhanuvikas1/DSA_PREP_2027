var e={n2051:{question:"A key is a number. If you write it with ones and zeros, each one is a notch. A lock is a number too. The key opens a lock if it has a notch **at least** at each place where the lock has a one.\nFor example, the key 13 is 1101. It opens the lock 5, which is 0101, but not the lock 2, which is 0010. Return how many of the `locks` the key opens.",limits:`- 1 to 100,000 locks
- 0 <= key, locks[i] <= 1,000,000,000`,note:`The key opens 5, 13, 0 and 9.`,hints:[`Compare the two numbers place by place. When is a place a problem?`,`When the lock has a one and the key has a zero. Which operation keeps only the common ones?`,`It is "and": lock & key. If this is still the whole lock, no one is missing.`],solution:'The operation "and" keeps only the ones that both numbers have. If the key has a notch at each place that the lock needs, then nothing of the lock gets lost, and `lock & key` is the lock itself. If a notch is missing, this one disappears, and the result is smaller. So count the locks with `(lock & key) == lock`. The computer compares all places at once, so each lock takes O(1). The time is O(n), and the memory is O(1). Don’t forget the brackets, because in many languages `==` comes before `&`.',tests:{sig:`int openLocks(int key, int[] locks)`,tests:[[[13,[5,2,13,0,9]],`4`],[[0,[1,2]],`0`],[[9,[14,5,5]],`0`],[[3,[11,13,0,11,9]],`1`],[[15,[7,0,12,11,13,14,5]],`7`],[[7,[6,5,8,13,10,7,1,3]],`5`],[[9,[11,9,4,6,0,10,0,11,4,0]],`4`],[[10,[7,7,14,13,11,15,11,9,0,10,8,11]],`3`],[[11,[10,3,4,3,7,6,3,14,5,8,12,11,8,15]],`7`],[[4,[2,11,10,14,5,4,0,15,15,5,12,4,3,13,15,14]],`3`],[[5,[10,10,11,2,12,4,13,10,6,3,12,1,7,6,8,10,12,0]],`3`]],seed:1051,speed:`52956`},answers:{java:`import java.util.*;

class Solution {
    static int openLocks(int key, int[] locks) {
        int open = 0;
        for (int one : locks) {
            if ((one & key) == one) open++;
        }
        return open;
    }
}
`,pseudo:`function openLocks(key, locks)
    open = 0
    for each one in locks
        if (one AND key) == one
            open = open + 1
    return open`,python:`from prelude import *


def open_locks(key, locks):
    open_ = 0
    for one in locks:
        if (one & key) == one:
            open_ += 1
    return open_
`,cpp:`int openLocks(int key, vector<int>& locks) {
    int open = 0;
    for (int one : locks) {
        if ((one & key) == one) open++;
    }
    return open;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int OpenLocks(int key, int[] locks) {
        int open = 0;
        foreach (int one in locks) {
            if ((one & key) == one) open++;
        }
        return open;
    }
}
`,c:`int openLocks(int key, int* locks, int locksSize) {
    int open = 0;
    for (int i = 0; i < locksSize; i++) {
        int one = locks[i];
        if ((one & key) == one) open++;
    }
    return open;
}
`}},n2052:{question:"A safe has a code with `n` digits from 0 to 9. The owner remembers three things:\n- No digit appears twice.\n- Two digits next to each other always differ by at least `jump`.\n- All digits together have the sum `sum`.\nReturn the number of codes that are possible. A code can begin with 0.",limits:`- 1 <= n <= 7
- 1 <= jump <= 9
- 0 <= sum <= 60`,note:`The codes are 09, 90, 18 and 81. The codes 27 and 72 have the right sum too, but 2 and 7 differ only by 5.`,hints:[`Build the code digit by digit. What do you need to know before you choose the next digit?`,`The last digit, the used digits, and the sum that is still missing.`,`Try each allowed digit, call the function for the next place, and then free the digit again. Stop early if a digit is larger than the missing sum.`],solution:`Trying all 10 million codes with 7 digits is possible, but wasteful. Backtracking builds the code place by place and never goes on with a wrong beginning. Before each choice, check the three rules: the digit is not used, it is far enough from the last one, and it isn’t larger than the missing sum. Then mark it as used, solve the rest, and free it again, so that the next try begins clean. When all places are filled, the code counts if the missing sum is 0. Without the rules about the jump and the sum, there would be at most 10 × 9 × 8 × 7 × 6 × 5 × 4 = 604,800 codes, so the search is fast. The memory is O(n) for the open calls.`,tests:{sig:`int possibleCodes(int n, int jump, int sum)`,tests:[[[2,7,9],`4`],[[3,9,9],`0`],[[4,4,12],`12`],[[2,3,8],`6`],[[2,4,11],`4`],[[1,2,7],`1`],[[1,3,3],`1`],[[1,5,5],`1`],[[3,2,15],`42`],[[3,5,17],`6`],[[1,5,4],`1`]],seed:1052,speed:`13904`},answers:{java:`import java.util.*;

class Solution {
    static int possibleCodes(int n, int jump, int sum) {
        boolean[] used = new boolean[10];
        return build(n, jump, sum, -10, used);
    }

    static int build(int places, int jump, int missing, int last, boolean[] used) {
        if (places == 0) {
            if (missing == 0) return 1;
            return 0;
        }
        int codes = 0;
        for (int d = 0; d <= 9 && d <= missing; d++) {
            if (used[d] || Math.abs(d - last) < jump) continue;
            used[d] = true;
            codes += build(places - 1, jump, missing - d, d, used);
            used[d] = false;
        }
        return codes;
    }
}
`,pseudo:`function possibleCodes(n, jump, sum)
    used = new array of 10 times false
    return build(n, jump, sum, -10, used)

function build(places, jump, missing, last, used)
    if places == 0
        if missing == 0
            return 1
        return 0
    codes = 0
    for d from 0 to 9
        if d > missing
            break
        if used[d] or abs(d - last) < jump
            continue
        used[d] = true
        codes = codes + build(places - 1, jump, missing - d, d, used)
        used[d] = false
    return codes`,python:`from prelude import *


def possible_codes(n, jump, total):
    used = [False] * 10
    return build(n, jump, total, -10, used)


def build(places, jump, missing, last, used):
    if places == 0:
        if missing == 0:
            return 1
        return 0
    codes = 0
    for d in range(10):
        if d > missing:
            break
        if used[d] or abs(d - last) < jump:
            continue
        used[d] = True
        codes += build(places - 1, jump, missing - d, d, used)
        used[d] = False
    return codes
`,cpp:`int build(int places, int jump, int missing, int last, vector<bool>& used) {
    if (places == 0) {
        if (missing == 0) return 1;
        return 0;
    }
    int codes = 0;
    for (int d = 0; d <= 9 && d <= missing; d++) {
        if (used[d] || abs(d - last) < jump) continue;
        used[d] = true;
        codes += build(places - 1, jump, missing - d, d, used);
        used[d] = false;
    }
    return codes;
}

int possibleCodes(int n, int jump, int sum) {
    vector<bool> used(10);
    return build(n, jump, sum, -10, used);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PossibleCodes(int n, int jump, int sum) {
        bool[] used = new bool[10];
        return Build(n, jump, sum, -10, used);
    }

    static int Build(int places, int jump, int missing, int last, bool[] used) {
        if (places == 0) {
            if (missing == 0) return 1;
            return 0;
        }
        int codes = 0;
        for (int d = 0; d <= 9 && d <= missing; d++) {
            if (used[d] || Math.Abs(d - last) < jump) continue;
            used[d] = true;
            codes += Build(places - 1, jump, missing - d, d, used);
            used[d] = false;
        }
        return codes;
    }
}
`,c:`static int build(int places, int jump, int missing, int last, bool* used) {
    if (places == 0) {
        if (missing == 0) return 1;
        return 0;
    }
    int codes = 0;
    for (int d = 0; d <= 9 && d <= missing; d++) {
        if (used[d] || abs(d - last) < jump) continue;
        used[d] = true;
        codes += build(places - 1, jump, missing - d, d, used);
        used[d] = false;
    }
    return codes;
}

int possibleCodes(int n, int jump, int sum) {
    bool* used = calloc(10, sizeof(bool));
    return build(n, jump, sum, -10, used);
}
`}},n2053:JSON.parse('{"question":"Guests forget umbrellas at a café. Each entry of `log` is `[action, x]`, and the entry i happens on day i:\\n- `[1, c]`: an umbrella of the colour c is found and put into the box.\\n- `[2, c]`: a guest asks for an umbrella of the colour c and gets the one that has been in the box longest. The answer is the number of days it was there, or -1 if there is none.\\n- `[3, d]`: the owner gives away all umbrellas that have been in the box for `d` days or more. The answer is their number.\\nReturn the answers of all entries with the actions 2 and 3, in order.","limits":"- 1 to 100,000 entries\\n- The colours are between 0 and 999, and 0 <= d <= 100,000.","note":"On day 3, a guest gets the first umbrella of the colour 4 after 3 days. On day 4, the umbrella from day 1 has been there for 3 days, so it is given away. So the guest on day 5 gets nothing. On day 6, the umbrella from day 2 has been there for 4 days.","hints":["For the action 2, which umbrella of a colour goes first? What does this say about the structure?","One queue for each colour, and one queue for all umbrellas together. An umbrella then stands in two queues.","Mark an umbrella as gone. When it is at the front of the other queue, just skip it."],"solution":"For one colour, the umbrella that came first leaves first, so each colour needs a queue. For the action 3, the oldest umbrellas of all colours go first, so we need one more queue with everything. Because the umbrellas arrive day by day, this big queue is just the days in order, with a pointer to the oldest one. The problem: an umbrella that leaves one queue still stands in the other one. We don’t search for it there. We only mark it as gone, and skip it when it comes to the front. The colour queues are linked lists in arrays: `first[c]`, `last[c]` and `next[day]`. Each umbrella enters each queue once and leaves it once. So all actions together take O(n) time, and the memory is O(n) plus the colours.","tests":{"sig":"int[] cafe(int[][] log)","tests":[[[[[1,4],[1,7],[1,4],[2,4],[3,3],[2,7],[2,4]]],"[3,1,-1,4]"],[[[[2,0]]],"[-1]"],[[[[3,6],[2,1],[1,1],[2,1],[2,0]]],"[0,-1,1,-1]"],[[[[2,1],[2,1],[3,5],[2,2],[1,1],[1,0],[2,0]]],"[-1,-1,0,-1,1]"],[[[[1,1],[2,1],[1,0],[2,2],[1,1],[2,2],[1,2],[2,2],[2,0]]],"[1,-1,-1,1,6]"],[[[[1,0],[2,1],[2,1],[1,1],[2,1],[3,6],[3,6],[2,1],[1,2],[2,0]]],"[-1,-1,1,0,1,-1,-1]"],[[[[1,1],[1,0],[1,2],[1,0],[1,2],[1,0],[3,7],[1,1],[2,0],[1,2],[1,0],[2,0]]],"[0,7,8]"],[[[[2,0],[3,5],[1,0],[1,1],[1,0],[2,2],[1,0],[2,2],[1,1],[1,0],[1,2],[1,0],[1,1],[2,0]]],"[-1,0,-1,-1,11]"],[[[[2,1],[1,2],[3,5],[1,0],[2,2],[1,2],[1,0],[2,2],[2,2],[2,2],[1,0],[2,2],[1,2],[1,1],[1,1],[2,0]]],"[-1,0,3,2,-1,-1,-1,12]"],[[[[1,1],[1,1],[1,0],[1,2],[2,0],[2,2],[1,1],[2,2],[2,2],[1,1],[2,0],[1,2],[1,1],[1,2],[2,1],[1,1],[1,0],[2,0]]],"[2,2,-1,-1,-1,14,1]"],[[[[2,0],[1,0],[2,1],[1,1],[3,7],[1,0],[3,2],[2,2],[1,0],[2,1],[2,2],[2,1],[1,2],[1,0],[3,4],[1,1],[1,1],[2,2],[2,2],[2,0]]],"[-1,-1,0,2,-1,-1,-1,-1,2,5,-1,6]"]],"seed":1053,"speed":"#141634:93f26ed4"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] cafe(int[][] log) {\\n        int n = log.length, answers = 0, oldest = 0;\\n        int[] first = new int[1000], last = new int[1000], next = new int[n];\\n        for (int c = 0; c < 1000; c++) {\\n            first[c] = -1;\\n            last[c] = -1;\\n        }\\n        boolean[] here = new boolean[n];\\n        int[] result = new int[n];\\n        for (int day = 0; day < n; day++) {\\n            int x = log[day][1];\\n            if (log[day][0] == 1) {\\n                here[day] = true;\\n                next[day] = -1;\\n                if (first[x] < 0) first[x] = day;\\n                else next[last[x]] = day;\\n                last[x] = day;\\n            } else if (log[day][0] == 2) {\\n                while (first[x] >= 0 && !here[first[x]]) first[x] = next[first[x]];\\n                result[answers] = -1;\\n                if (first[x] >= 0) {\\n                    result[answers] = day - first[x];\\n                    here[first[x]] = false;\\n                    first[x] = next[first[x]];\\n                }\\n                answers++;\\n            } else {\\n                int given = 0;\\n                while (oldest < day && day - oldest >= x) {\\n                    if (here[oldest]) given++;\\n                    here[oldest] = false;\\n                    oldest++;\\n                }\\n                result[answers] = given;\\n                answers++;\\n            }\\n        }\\n        return Arrays.copyOf(result, answers);\\n    }\\n}\\n","pseudo":"function cafe(log)\\n    n = length(log)\\n    answers = 0\\n    oldest = 0\\n    first = new array of 1000 times 0\\n    last = new array of 1000 times 0\\n    next = new array of n times 0\\n    for c from 0 to 999\\n        first[c] = -1\\n        last[c] = -1\\n    here = new array of n times false\\n    result = new array of n times 0\\n    for day from 0 to n - 1\\n        x = log[day][1]\\n        if log[day][0] == 1\\n            here[day] = true\\n            next[day] = -1\\n            if first[x] < 0\\n                first[x] = day\\n            else\\n                next[last[x]] = day\\n            last[x] = day\\n        else if log[day][0] == 2\\n            while first[x] >= 0 and not here[first[x]]\\n                first[x] = next[first[x]]\\n            result[answers] = -1\\n            if first[x] >= 0\\n                result[answers] = day - first[x]\\n                here[first[x]] = false\\n                first[x] = next[first[x]]\\n            answers = answers + 1\\n        else\\n            given = 0\\n            while oldest < day and day - oldest >= x\\n                if here[oldest]\\n                    given = given + 1\\n                here[oldest] = false\\n                oldest = oldest + 1\\n            result[answers] = given\\n            answers = answers + 1\\n    return the first answers of result","python":"from prelude import *\\n\\n\\ndef cafe(log):\\n    n = len(log)\\n    answers = 0\\n    oldest = 0\\n    first = [0] * 1000\\n    last = [0] * 1000\\n    next_ = [0] * n\\n    for c in range(1000):\\n        first[c] = -1\\n        last[c] = -1\\n    here = [False] * n\\n    result = [0] * n\\n    for day in range(n):\\n        x = log[day][1]\\n        if log[day][0] == 1:\\n            here[day] = True\\n            next_[day] = -1\\n            if first[x] < 0:\\n                first[x] = day\\n            else:\\n                next_[last[x]] = day\\n            last[x] = day\\n        elif log[day][0] == 2:\\n            while first[x] >= 0 and not here[first[x]]:\\n                first[x] = next_[first[x]]\\n            result[answers] = -1\\n            if first[x] >= 0:\\n                result[answers] = day - first[x]\\n                here[first[x]] = False\\n                first[x] = next_[first[x]]\\n            answers += 1\\n        else:\\n            given = 0\\n            while oldest < day and day - oldest >= x:\\n                if here[oldest]:\\n                    given += 1\\n                here[oldest] = False\\n                oldest += 1\\n            result[answers] = given\\n            answers += 1\\n    return result[:answers]\\n","cpp":"vector<int> cafe(vector<vector<int>>& log) {\\n    int n = (int) log.size(), answers = 0, oldest = 0;\\n    vector<int> first(1000), last(1000), next(n);\\n    for (int c = 0; c < 1000; c++) {\\n        first[c] = -1;\\n        last[c] = -1;\\n    }\\n    vector<bool> here(n);\\n    vector<int> result(n);\\n    for (int day = 0; day < n; day++) {\\n        int x = log[day][1];\\n        if (log[day][0] == 1) {\\n            here[day] = true;\\n            next[day] = -1;\\n            if (first[x] < 0) first[x] = day;\\n            else next[last[x]] = day;\\n            last[x] = day;\\n        } else if (log[day][0] == 2) {\\n            while (first[x] >= 0 && !here[first[x]]) first[x] = next[first[x]];\\n            result[answers] = -1;\\n            if (first[x] >= 0) {\\n                result[answers] = day - first[x];\\n                here[first[x]] = false;\\n                first[x] = next[first[x]];\\n            }\\n            answers++;\\n        } else {\\n            int given = 0;\\n            while (oldest < day && day - oldest >= x) {\\n                if (here[oldest]) given++;\\n                here[oldest] = false;\\n                oldest++;\\n            }\\n            result[answers] = given;\\n            answers++;\\n        }\\n    }\\n    return vector<int>(result.begin(), result.begin() + answers);\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] Cafe(int[][] log) {\\n        int n = log.Length, answers = 0, oldest = 0;\\n        int[] first = new int[1000], last = new int[1000], next = new int[n];\\n        for (int c = 0; c < 1000; c++) {\\n            first[c] = -1;\\n            last[c] = -1;\\n        }\\n        bool[] here = new bool[n];\\n        int[] result = new int[n];\\n        for (int day = 0; day < n; day++) {\\n            int x = log[day][1];\\n            if (log[day][0] == 1) {\\n                here[day] = true;\\n                next[day] = -1;\\n                if (first[x] < 0) first[x] = day;\\n                else next[last[x]] = day;\\n                last[x] = day;\\n            } else if (log[day][0] == 2) {\\n                while (first[x] >= 0 && !here[first[x]]) first[x] = next[first[x]];\\n                result[answers] = -1;\\n                if (first[x] >= 0) {\\n                    result[answers] = day - first[x];\\n                    here[first[x]] = false;\\n                    first[x] = next[first[x]];\\n                }\\n                answers++;\\n            } else {\\n                int given = 0;\\n                while (oldest < day && day - oldest >= x) {\\n                    if (here[oldest]) given++;\\n                    here[oldest] = false;\\n                    oldest++;\\n                }\\n                result[answers] = given;\\n                answers++;\\n            }\\n        }\\n        return result.Take(answers).ToArray();\\n    }\\n}\\n","c":"int* cafe(int** log, int logSize, int* logColSize, int* returnSize) {\\n    int n = logSize, answers = 0, oldest = 0;\\n    int* first = calloc(1000, sizeof(int));\\n    int* last = calloc(1000, sizeof(int));\\n    int* next = calloc(n, sizeof(int));\\n    for (int c = 0; c < 1000; c++) {\\n        first[c] = -1;\\n        last[c] = -1;\\n    }\\n    bool* here = calloc(n, sizeof(bool));\\n    int* result = calloc(n, sizeof(int));\\n    for (int day = 0; day < n; day++) {\\n        int x = log[day][1];\\n        if (log[day][0] == 1) {\\n            here[day] = true;\\n            next[day] = -1;\\n            if (first[x] < 0) first[x] = day;\\n            else next[last[x]] = day;\\n            last[x] = day;\\n        } else if (log[day][0] == 2) {\\n            while (first[x] >= 0 && !here[first[x]]) first[x] = next[first[x]];\\n            result[answers] = -1;\\n            if (first[x] >= 0) {\\n                result[answers] = day - first[x];\\n                here[first[x]] = false;\\n                first[x] = next[first[x]];\\n            }\\n            answers++;\\n        } else {\\n            int given = 0;\\n            while (oldest < day && day - oldest >= x) {\\n                if (here[oldest]) given++;\\n                here[oldest] = false;\\n                oldest++;\\n            }\\n            result[answers] = given;\\n            answers++;\\n        }\\n    }\\n    *returnSize = answers;\\n    return result;\\n}\\n"}}'),n2054:{question:"The pages of a book are numbered 1, 2, 3 and so on, up to an even number n. One sheet has two pages: the first sheet has the pages 1 and 2, the second one 3 and 4, and so on.\nSomebody tore out exactly one sheet. The numbers of all pages that are left have the sum `sum`. Return `[n, sheet]`: the number of pages the book had, and the number of the missing sheet. If several books fit, choose the smallest n. If no book fits, return an empty list.",limits:`- 0 <= sum <= 2,000,000,000`,note:`A book with 6 pages has the sum 21. The pages 3 and 4 are missing, and together they make 7.`,hints:[`What is the sum of all pages from 1 to n? There is a short formula.`,`The sum of the missing sheet number k is (2k - 1) + 2k = 4k - 1. How large can it be at most?`,"At most 2n - 1. So n can’t be much too large. Begin with the first even n whose full sum is above `sum`, and try only a few."],solution:"A full book has the sum n × (n + 1) / 2. The sheet k has the pages 2k - 1 and 2k, together 4k - 1. So we need an even n where full - sum = 4k - 1 for a k between 1 and n / 2. Try the even numbers n from small to large. While the full sum is not above `sum`, nothing can be missing. After that, the missing part grows by 2n + 3 with each new sheet, but one sheet has at most 2n - 1. So very soon the missing part is too large for one sheet, and it only gets larger. Then no book fits. The first n that matters is about the square root of 2 × sum, which is about 63,000 at most. Just counting up to it is fast enough: O(√sum) time and O(1) memory. Use 64-bit numbers for the full sum.",tests:{sig:`int[] tornBook(int sum)`,tests:[[[14],`[6,2]`],[[5],`[]`],[[52],`[10,1]`],[[7],`[4,1]`],[[1],`[]`],[[121],`[16,4]`],[[102],`[14,1]`],[[45],`[]`],[[75],`[12,1]`],[[71],`[12,2]`],[[129],`[16,2]`]],seed:1054,speed:`[63000,25535]`},answers:{java:`import java.util.*;

class Solution {
    static int[] tornBook(int sum) {
        for (int n = 2; true; n += 2) {
            long missing = (long) n * (n + 1) / 2 - sum;
            if (missing <= 0) continue;
            if (missing > 2 * n - 1) return new int[0];
            if (missing % 4 == 3) return new int[]{n, (int) ((missing + 1) / 4)};
        }
    }
}
`,pseudo:`function tornBook(sum)
    n = 2
    while true
        missing = floor(n * (n + 1) / 2) - sum
        if missing <= 0
            n = n + 2
            continue
        if missing > 2 * n - 1
            return []
        if missing % 4 == 3
            return [n, floor((missing + 1) / 4)]
        n = n + 2`,python:`from prelude import *


def torn_book(total):
    n = 2
    while True:
        missing = (n * (n + 1) // 2) - total
        if missing <= 0:
            n += 2
            continue
        if missing > 2 * n - 1:
            return []
        if missing % 4 == 3:
            return [n, ((missing + 1) // 4)]
        n += 2
`,cpp:`vector<int> tornBook(int sum) {
    for (int n = 2; true; n += 2) {
        long long missing = (long long) n * (n + 1) / 2 - sum;
        if (missing <= 0) continue;
        if (missing > 2 * n - 1) return vector<int>(0);
        if (missing % 4 == 3) return {n, (int) ((missing + 1) / 4)};
    }
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] TornBook(int sum) {
        for (int n = 2; true; n += 2) {
            long missing = (long) n * (n + 1) / 2 - sum;
            if (missing <= 0) continue;
            if (missing > 2 * n - 1) return new int[0];
            if (missing % 4 == 3) return new int[] {n, (int) ((missing + 1) / 4)};
        }
    }
}
`,c:`int* tornBook(int sum, int* returnSize) {
    for (int n = 2; true; n += 2) {
        long long missing = (long long) n * (n + 1) / 2 - sum;
        if (missing <= 0) continue;
        if (missing > 2 * n - 1) return calloc(0, sizeof(int));
        if (missing % 4 == 3) {
            int* pair = malloc(2 * sizeof(int));
            pair[0] = n;
            pair[1] = (int) ((missing + 1) / 4);
            *returnSize = 2;
            return pair;
        }
    }
}
`}},n2055:{question:"A robot vacuum cleaner writes down each room that it visits as one small letter. The letter `k` is the kitchen.\nThe owner looks at stretches of this string `log`. A stretch is interesting if it begins and ends in the same room, but this room is not the kitchen, and the robot was in the kitchen at least once in between. Return the number of interesting stretches.",limits:`- 1 to 100,000 letters`,note:`The three stretches are akba, aka and the whole string akbaka. Each of them begins and ends with a, and there is a k in between.`,hints:[`Go from left to right, and think of the current letter as the end of a stretch. Which beginnings fit?`,`The same letter, but before the last kitchen visit. Can you keep counters for this?`,`Keep two lists of counters: letters before the last k, and letters since then. When a k comes, move the second list into the first one.`],solution:"Fix the end of a stretch. Its beginning must be the same letter, and there must be a k in between. So the beginning must stand before the last k. Keep two counters for each letter: `ready` counts those before the last kitchen visit, and `fresh` counts those after it. When a normal letter comes, add its `ready` counter to the answer, and then count the letter as fresh. When a k comes, all fresh letters become ready: add them over, and set the fresh counters to 0. There are only 26 letters, so this takes at most 26 steps for each k. The time is O(26 × n), which is O(n), and the memory is O(1). The answer can be larger than an int.",tests:{sig:`long interesting(String log)`,tests:[[[`akbaka`],`3`],[[`kak`],`0`],[[`bkkb`],`1`],[[`baabak`],`0`],[[`kbkkkaab`],`1`],[[`abkkkkbka`],`2`],[[`kakkkbkkabb`],`3`],[[`kbaakakkkkkkk`],`2`],[[`bbkaaabkkkkkkka`],`5`],[[`kakbkkbkkkkkkkaka`],`4`],[[`kkbabkaakkbbbkkkabk`],`16`]],seed:1055,speed:`299690816`},answers:{java:`import java.util.*;

class Solution {
    static long interesting(String log) {
        int[] ready = new int[26], fresh = new int[26];
        long found = 0;
        for (int i = 0; i < log.length(); i++) {
            int room = log.charAt(i) - 'a';
            if (room == 10) {
                for (int j = 0; j < 26; j++) {
                    ready[j] += fresh[j];
                    fresh[j] = 0;
                }
            } else {
                found += ready[room];
                fresh[room]++;
            }
        }
        return found;
    }
}
`,pseudo:`function interesting(log)
    ready = new array of 26 times 0
    fresh = new array of 26 times 0
    found = 0
    for i from 0 to length(log) - 1
        room = log[i] - 'a'
        if room == 10
            for j from 0 to 25
                ready[j] = ready[j] + fresh[j]
                fresh[j] = 0
        else
            found = found + ready[room]
            fresh[room] = fresh[room] + 1
    return found`,python:`from prelude import *


def interesting(log):
    ready = [0] * 26
    fresh = [0] * 26
    found = 0
    for i in range(len(log)):
        room = ord(log[i]) - ord("a")
        if room == 10:
            for j in range(26):
                ready[j] += fresh[j]
                fresh[j] = 0
        else:
            found += ready[room]
            fresh[room] += 1
    return found
`,cpp:`long long interesting(string log) {
    vector<int> ready(26), fresh(26);
    long long found = 0;
    for (int i = 0; i < (int) log.size(); i++) {
        int room = log[i] - 'a';
        if (room == 10) {
            for (int j = 0; j < 26; j++) {
                ready[j] += fresh[j];
                fresh[j] = 0;
            }
        } else {
            found += ready[room];
            fresh[room]++;
        }
    }
    return found;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Interesting(string log) {
        int[] ready = new int[26], fresh = new int[26];
        long found = 0;
        for (int i = 0; i < log.Length; i++) {
            int room = log[i] - 'a';
            if (room == 10) {
                for (int j = 0; j < 26; j++) {
                    ready[j] += fresh[j];
                    fresh[j] = 0;
                }
            } else {
                found += ready[room];
                fresh[room]++;
            }
        }
        return found;
    }
}
`,c:`long long interesting(char* log) {
    int* ready = calloc(26, sizeof(int));
    int* fresh = calloc(26, sizeof(int));
    long long found = 0;
    for (int i = 0; i < (int) strlen(log); i++) {
        int room = log[i] - 'a';
        if (room == 10) {
            for (int j = 0; j < 26; j++) {
                ready[j] += fresh[j];
                fresh[j] = 0;
            }
        } else {
            found += ready[room];
            fresh[room]++;
        }
    }
    return found;
}
`}},n2056:{question:"A fence has `n` boards with the numbers 0 to n - 1. Painters come one after another, and the painter i paints all boards from `jobs[i][0]` to `jobs[i][1]`, both included. New paint covers the old paint.\nReturn a list that tells for each painter how many boards show their paint at the end.",limits:`- 1 to 100,000 boards, 1 to 100,000 painters`,note:`At the end, the boards look like this: 0 0 1 2 2 2 2 and one board without paint.`,hints:[`Painting each job board by board can take 10 billion steps. Which painter decides the colour of a board?`,`The last one. So go through the painters from the last to the first. A board that has its colour never changes again.`,`You must jump over finished boards quickly. Let each finished board point to the next board, and follow the pointers with union-find.`],solution:`Go backwards in time. The last painter keeps all their boards. The painter before keeps only the boards that are still free, and so on. Each board gets its colour once, so there are only n paint steps. The problem is to find the next free board quickly. Give each board a pointer to the next free board, which is the board itself at first. When a board gets its colour, its pointer goes to the board after it. To find the next free board, follow the pointers, and make them shorter on the way. This is union-find on a line. An extra board n at the end is always free, so the search stops there. The time is almost O(n + p) for p painters, and the memory is O(n).`,tests:{sig:`int[] visible(int n, int[][] jobs)`,tests:[[[8,[[0,5],[2,3],[3,6]]],`[2,1,4]`],[[3,[[1,1],[0,2]]],`[0,3]`],[[4,[[3,3],[1,2]]],`[1,2]`],[[6,[[1,2],[3,5],[3,5],[2,3]]],`[1,0,2,2]`],[[8,[[5,7],[7,7]]],`[2,1]`],[[9,[[7,8],[8,8],[0,0]]],`[1,1,1]`],[[11,[[1,4],[2,5],[1,1],[6,10],[9,10]]],`[0,4,1,3,2]`],[[13,[[12,12],[10,12]]],`[0,3]`],[[15,[[5,5],[7,10],[8,8]]],`[1,3,1]`],[[17,[[7,8],[2,4],[0,0],[11,11],[9,11]]],`[2,3,1,0,3]`],[[19,[[9,10],[5,7]]],`[2,3]`]],seed:1056,speed:`#60262:1765a94d`},answers:{java:`import java.util.*;

class Solution {
    static int[] visible(int n, int[][] jobs) {
        int[] next = new int[n + 1], shown = new int[jobs.length];
        for (int i = 0; i <= n; i++) next[i] = i;
        for (int p = jobs.length - 1; p >= 0; p--) {
            int board = find(next, jobs[p][0]);
            while (board <= jobs[p][1]) {
                shown[p]++;
                next[board] = board + 1;
                board = find(next, board);
            }
        }
        return shown;
    }

    static int find(int[] next, int x) {
        while (next[x] != x) {
            next[x] = next[next[x]];
            x = next[x];
        }
        return x;
    }
}
`,pseudo:`function visible(n, jobs)
    next = new array of n + 1 times 0
    shown = new array of length(jobs) times 0
    for i from 0 to n
        next[i] = i
    for p from length(jobs) - 1 down to 0
        board = find(next, jobs[p][0])
        while board <= jobs[p][1]
            shown[p] = shown[p] + 1
            next[board] = board + 1
            board = find(next, board)
    return shown

function find(next, x)
    while next[x] != x
        next[x] = next[next[x]]
        x = next[x]
    return x`,python:`from prelude import *


def visible(n, jobs):
    next_ = [0] * (n + 1)
    shown = [0] * len(jobs)
    for i in range(n + 1):
        next_[i] = i
    for p in range(len(jobs) - 1, -1, -1):
        board = find(next_, jobs[p][0])
        while board <= jobs[p][1]:
            shown[p] += 1
            next_[board] = board + 1
            board = find(next_, board)
    return shown


def find(next_, x):
    while next_[x] != x:
        next_[x] = next_[next_[x]]
        x = next_[x]
    return x
`,cpp:`int find(vector<int>& next, int x) {
    while (next[x] != x) {
        next[x] = next[next[x]];
        x = next[x];
    }
    return x;
}

vector<int> visible(int n, vector<vector<int>>& jobs) {
    vector<int> next(n + 1), shown((int) jobs.size());
    for (int i = 0; i <= n; i++) next[i] = i;
    for (int p = (int) jobs.size() - 1; p >= 0; p--) {
        int board = find(next, jobs[p][0]);
        while (board <= jobs[p][1]) {
            shown[p]++;
            next[board] = board + 1;
            board = find(next, board);
        }
    }
    return shown;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Visible(int n, int[][] jobs) {
        int[] next = new int[n + 1], shown = new int[jobs.Length];
        for (int i = 0; i <= n; i++) next[i] = i;
        for (int p = jobs.Length - 1; p >= 0; p--) {
            int board = Find(next, jobs[p][0]);
            while (board <= jobs[p][1]) {
                shown[p]++;
                next[board] = board + 1;
                board = Find(next, board);
            }
        }
        return shown;
    }

    static int Find(int[] next, int x) {
        while (next[x] != x) {
            next[x] = next[next[x]];
            x = next[x];
        }
        return x;
    }
}
`,c:`static int find(int* next, int x) {
    while (next[x] != x) {
        next[x] = next[next[x]];
        x = next[x];
    }
    return x;
}

int* visible(int n, int** jobs, int jobsSize, int* jobsColSize, int* returnSize) {
    int* next = calloc(n + 1, sizeof(int));
    int* shown = calloc(jobsSize, sizeof(int));
    for (int i = 0; i <= n; i++) next[i] = i;
    for (int p = jobsSize - 1; p >= 0; p--) {
        int board = find(next, jobs[p][0]);
        while (board <= jobs[p][1]) {
            shown[p]++;
            next[board] = board + 1;
            board = find(next, board);
        }
    }
    *returnSize = jobsSize;
    return shown;
}
`}},n2057:{question:"At a party, songs are played in a fixed order, and dancing to the song i gives you `fun[i]` points. For each song, you either dance or rest. You can dance to at most `k` songs in a row, and then you must rest for at least one song.\nIf you rested during the song directly before, your legs are fresh, and the points of this song count **double**. At the first song, your legs are not fresh. Return the largest number of points.",limits:`- 1 to 10,000 songs
- 1 <= k <= 10
- 0 <= fun[i] <= 1,000`,note:`Dance to 4, rest at 1, dance to 7 (double) and 6, rest at 2, and dance to 9 (double). This gives 4 + 14 + 6 + 18 = 42.`,hints:[`What must you know about the past to decide about the next song?`,`Only how many songs you have danced in a row, from 0 to k. Keep the best points for each of these numbers.`,`To rest, you can come from any state. The state 1 comes from a rest and counts double. The state j comes from the state j - 1.`],solution:`The only thing that matters from the past is how many songs we have just danced in a row. So keep best[j] for j from 0 to k: the most points if we have now danced j songs in a row. For a new song, there are three cases. Resting leads to the state 0, from the best of all old states. Dancing after a rest leads to the state 1, and the points count double. Dancing again leads from j - 1 to j with the normal points, for j from 2 to k. The beginning is special, because the legs are not fresh. We handle the first song alone: state 0 has 0 points, and state 1 has fun[0]. States that aren’t possible yet get a very small number. Each song needs O(k) steps, so the time is O(n × k), and the memory is O(k).`,tests:{sig:`int mostFun(int[] fun, int k)`,tests:[[[[4,1,7,6,2,9],2],`42`],[[[5],1],`5`],[[[2],2],`2`],[[[1,2,1],1],`4`],[[[4,2,1,2,4],1],`14`],[[[5,1,0,0,1,0],1],`7`],[[[1,6,5,2,5,6,1,5],3],`43`],[[[2,1,3,6,3,4,8,6,6,6],2],`52`],[[[6,6,5,3,6,7,1,2,9,9,0,1],4],`66`],[[[6,10,9,5,7,8,4,11,11,0,5,10],1],`88`],[[[7,11,11,7,5,6,0,15,4,6,9,9],4],`113`]],seed:1057,speed:`6511903`},answers:{java:`import java.util.*;

class Solution {
    static int mostFun(int[] fun, int k) {
        int[] best = new int[k + 1];
        for (int j = 0; j <= k; j++) best[j] = -1000000000;
        best[0] = 0;
        best[1] = fun[0];
        for (int i = 1; i < fun.length; i++) {
            int[] now = new int[k + 1];
            now[0] = best[0];
            for (int j = 1; j <= k; j++) {
                now[0] = Math.max(now[0], best[j]);
                now[j] = best[j - 1] + fun[i];
            }
            now[1] = best[0] + 2 * fun[i];
            best = now;
        }
        int most = 0;
        for (int b : best) most = Math.max(most, b);
        return most;
    }
}
`,pseudo:`function mostFun(fun, k)
    best = new array of k + 1 times 0
    for j from 0 to k
        best[j] = -1000000000
    best[0] = 0
    best[1] = fun[0]
    for i from 1 to length(fun) - 1
        now = new array of k + 1 times 0
        now[0] = best[0]
        for j from 1 to k
            now[0] = max(now[0], best[j])
            now[j] = best[j - 1] + fun[i]
        now[1] = best[0] + 2 * fun[i]
        best = now
    most = 0
    for each b in best
        most = max(most, b)
    return most`,python:`from prelude import *


def most_fun(fun, k):
    best = [0] * (k + 1)
    for j in range(k + 1):
        best[j] = -1000000000
    best[0] = 0
    best[1] = fun[0]
    for i in range(1, len(fun)):
        now = [0] * (k + 1)
        now[0] = best[0]
        for j in range(1, k + 1):
            now[0] = max(now[0], best[j])
            now[j] = best[j - 1] + fun[i]
        now[1] = best[0] + 2 * fun[i]
        best = now
    most = 0
    for b in best:
        most = max(most, b)
    return most
`,cpp:`int mostFun(vector<int>& fun, int k) {
    vector<int> best(k + 1);
    for (int j = 0; j <= k; j++) best[j] = -1000000000;
    best[0] = 0;
    best[1] = fun[0];
    for (int i = 1; i < (int) fun.size(); i++) {
        vector<int> now(k + 1);
        now[0] = best[0];
        for (int j = 1; j <= k; j++) {
            now[0] = max(now[0], best[j]);
            now[j] = best[j - 1] + fun[i];
        }
        now[1] = best[0] + 2 * fun[i];
        best = now;
    }
    int most = 0;
    for (int b : best) most = max(most, b);
    return most;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostFun(int[] fun, int k) {
        int[] best = new int[k + 1];
        for (int j = 0; j <= k; j++) best[j] = -1000000000;
        best[0] = 0;
        best[1] = fun[0];
        for (int i = 1; i < fun.Length; i++) {
            int[] now = new int[k + 1];
            now[0] = best[0];
            for (int j = 1; j <= k; j++) {
                now[0] = Math.Max(now[0], best[j]);
                now[j] = best[j - 1] + fun[i];
            }
            now[1] = best[0] + 2 * fun[i];
            best = now;
        }
        int most = 0;
        foreach (int b in best) most = Math.Max(most, b);
        return most;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostFun(int* fun, int funSize, int k) {
    int* best = calloc(k + 1, sizeof(int));
    for (int j = 0; j <= k; j++) best[j] = -1000000000;
    best[0] = 0;
    best[1] = fun[0];
    for (int i = 1; i < funSize; i++) {
        int* now = calloc(k + 1, sizeof(int));
        now[0] = best[0];
        for (int j = 1; j <= k; j++) {
            now[0] = max(now[0], best[j]);
            now[j] = best[j - 1] + fun[i];
        }
        now[1] = best[0] + 2 * fun[i];
        best = now;
    }
    int most = 0;
    for (int q = 0; q < k + 1; q++) {
        int b = best[q];
        most = max(most, b);
    }
    return most;
}
`}},n2058:JSON.parse(`{"question":"Cats are lost in the city. On the map, 0 is a street, 1 is a wall, 2 is a cat, and 3 is your home. A step goes up, down, left or right, and you can walk over fields with cats.\\nYou start at home and can carry at most **two** cats at a time. Return the smallest number of steps to bring all cats home, or -1 if you can’t reach all of them.","limits":"- 1 to 40 rows and 1 to 40 columns\\n- exactly one home and 0 to 12 cats","note":"Take both cats on the left in one round: 2 steps to the first one, 2 steps down, and 4 steps home. The cat on the right needs 2 steps there and 2 steps back. Together there are 12 steps.","hints":["Each round trip brings one or two cats. What does a round trip cost, if you know all distances?","First find the distance between each two important places with breadth-first search, one search from each cat.","Now choose pairs. There are only 2^12 groups of cats, so keep the best cost for each group. The first missing cat must be brought at some time: alone or with one other cat."],"solution":"The problem has two parts. First the distances: start a breadth-first search at each cat. It gives the distance to the home and to all other cats. Then the plan: one round brings one cat i, for 2 × home(i) steps, or two cats i and j, for home(i) + dist(i, j) + home(j) steps. We must divide the cats into rounds with the smallest sum. Always taking the closest pair first can be wrong. But there are at most 12 cats, so only 4,096 groups. Let best[group] be the smallest cost to bring exactly this group home. From a group, take the first cat that is still missing, because the order of the rounds doesn’t matter. Bring it alone, or with any other missing cat. With c cats and F fields, the time is O(c × F + 2^c × c), and the memory is O(F + 2^c).","tests":{"sig":"int stepsForCats(int[][] map)","tests":[[[[[2,0,3,0,2],[0,1,0,1,0],[2,0,0,0,0]]],"12"],[[[[3,1,2]]],"-1"],[[[[0,1,2],[0,0,0],[0,2,0],[0,3,0]]],"8"],[[[[1,0,1,1,1],[1,0,3,0,0],[2,0,1,0,2]]],"12"],[[[[1,1,2,3],[0,2,2,2]]],"10"],[[[[2,1,0,0],[2,3,0,0],[0,0,2,0],[0,0,2,0]]],"10"],[[[[2,1,0],[2,3,0],[0,0,0]]],"4"],[[[[0,1,1,2],[0,1,0,2],[3,0,0,0],[2,0,0,0]]],"12"],[[[[0,3,0,2],[1,0,0,0],[1,0,0,1],[0,2,1,0]]],"10"],[[[[2,3,0,2,2],[0,2,0,0,0]]],"10"],[[[[2,1,0,0],[2,2,2,3]]],"12"]],"seed":1058,"speed":"282"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int stepsForCats(int[][] map) {\\n        int rows = map.length, cols = map[0].length, cats = 0, home = 0;\\n        int[] place = new int[12];\\n        for (int i = 0; i < rows * cols; i++) {\\n            if (map[i / cols][i % cols] == 3) home = i;\\n            if (map[i / cols][i % cols] == 2) {\\n                place[cats] = i;\\n                cats++;\\n            }\\n        }\\n        int[] toHome = new int[12];\\n        int[][] between = new int[12][12];\\n        for (int i = 0; i < cats; i++) {\\n            int[] dist = search(map, place[i]);\\n            if (dist[home] < 0) return -1;\\n            toHome[i] = dist[home];\\n            for (int j = 0; j < cats; j++) between[i][j] = dist[place[j]];\\n        }\\n        int groups = 1 << cats;\\n        int[] best = new int[groups];\\n        for (int g = 1; g < groups; g++) best[g] = Integer.MAX_VALUE;\\n        for (int g = 0; g < groups - 1; g++) {\\n            if (best[g] == Integer.MAX_VALUE) continue;\\n            int i = 0;\\n            while ((g & (1 << i)) > 0) i++;\\n            int alone = g + (1 << i);\\n            best[alone] = Math.min(best[alone], best[g] + 2 * toHome[i]);\\n            for (int j = i + 1; j < cats; j++) {\\n                if ((g & (1 << j)) > 0) continue;\\n                int both = alone + (1 << j);\\n                best[both] = Math.min(best[both], best[g] + toHome[i] + between[i][j] + toHome[j]);\\n            }\\n        }\\n        return best[groups - 1];\\n    }\\n\\n    static int[] search(int[][] map, int start) {\\n        int rows = map.length, cols = map[0].length;\\n        int[] dist = new int[rows * cols], queue = new int[rows * cols];\\n        for (int i = 0; i < rows * cols; i++) dist[i] = -1;\\n        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\\n        dist[start] = 0;\\n        queue[0] = start;\\n        int head = 0, tail = 1;\\n        while (head < tail) {\\n            int now = queue[head];\\n            head++;\\n            for (int d = 0; d < 4; d++) {\\n                int y = now / cols + dr[d], x = now % cols + dc[d];\\n                if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;\\n                if (dist[y * cols + x] >= 0) continue;\\n                dist[y * cols + x] = dist[now] + 1;\\n                queue[tail] = y * cols + x;\\n                tail++;\\n            }\\n        }\\n        return dist;\\n    }\\n}\\n","pseudo":"function stepsForCats(map)\\n    rows = length(map)\\n    cols = length(map[0])\\n    cats = 0\\n    home = 0\\n    place = new array of 12 times 0\\n    for i from 0 to rows * cols - 1\\n        if map[floor(i / cols)][i % cols] == 3\\n            home = i\\n        if map[floor(i / cols)][i % cols] == 2\\n            place[cats] = i\\n            cats = cats + 1\\n    toHome = new array of 12 times 0\\n    between = new table of 12 by 12, all 0\\n    for i from 0 to cats - 1\\n        dist = search(map, place[i])\\n        if dist[home] < 0\\n            return -1\\n        toHome[i] = dist[home]\\n        for j from 0 to cats - 1\\n            between[i][j] = dist[place[j]]\\n    groups = 2^cats\\n    best = new array of groups times 0\\n    for g from 1 to groups - 1\\n        best[g] = infinity\\n    for g from 0 to groups - 2\\n        if best[g] == infinity\\n            continue\\n        i = 0\\n        while (g AND 2^i) > 0\\n            i = i + 1\\n        alone = g + 2^i\\n        best[alone] = min(best[alone], best[g] + 2 * toHome[i])\\n        for j from i + 1 to cats - 1\\n            if (g AND 2^j) > 0\\n                continue\\n            both = alone + 2^j\\n            best[both] = min(best[both], best[g] + toHome[i] + between[i][j] + toHome[j])\\n    return best[groups - 1]\\n\\nfunction search(map, start)\\n    rows = length(map)\\n    cols = length(map[0])\\n    dist = new array of rows * cols times 0\\n    queue = new array of rows * cols times 0\\n    for i from 0 to rows * cols - 1\\n        dist[i] = -1\\n    dr = [1, -1, 0, 0]\\n    dc = [0, 0, 1, -1]\\n    dist[start] = 0\\n    queue[0] = start\\n    head = 0\\n    tail = 1\\n    while head < tail\\n        now = queue[head]\\n        head = head + 1\\n        for d from 0 to 3\\n            y = floor(now / cols) + dr[d]\\n            x = now % cols + dc[d]\\n            if y < 0 or x < 0 or y >= rows or x >= cols or map[y][x] == 1\\n                continue\\n            if dist[y * cols + x] >= 0\\n                continue\\n            dist[y * cols + x] = dist[now] + 1\\n            queue[tail] = y * cols + x\\n            tail = tail + 1\\n    return dist","python":"from prelude import *\\n\\n\\ndef steps_for_cats(map_):\\n    rows = len(map_)\\n    cols = len(map_[0])\\n    cats = 0\\n    home = 0\\n    place = [0] * 12\\n    for i in range(rows * cols):\\n        if map_[i // cols][i % cols] == 3:\\n            home = i\\n        if map_[i // cols][i % cols] == 2:\\n            place[cats] = i\\n            cats += 1\\n    to_home = [0] * 12\\n    between = [[0] * 12 for _ in range(12)]\\n    for i in range(cats):\\n        dist = search(map_, place[i])\\n        if dist[home] < 0:\\n            return -1\\n        to_home[i] = dist[home]\\n        for j in range(cats):\\n            between[i][j] = dist[place[j]]\\n    groups = 2**cats\\n    best = [0] * groups\\n    for g in range(1, groups):\\n        best[g] = float(\\"inf\\")\\n    for g in range(groups - 1):\\n        if best[g] == float(\\"inf\\"):\\n            continue\\n        i = 0\\n        while (g & 2**i) > 0:\\n            i += 1\\n        alone = g + 2**i\\n        best[alone] = min(best[alone], best[g] + 2 * to_home[i])\\n        for j in range(i + 1, cats):\\n            if (g & 2**j) > 0:\\n                continue\\n            both = alone + 2**j\\n            best[both] = min(best[both], best[g] + to_home[i] + between[i][j] + to_home[j])\\n    return best[groups - 1]\\n\\n\\ndef search(map_, start):\\n    rows = len(map_)\\n    cols = len(map_[0])\\n    dist = [0] * (rows * cols)\\n    queue = [0] * (rows * cols)\\n    for i in range(rows * cols):\\n        dist[i] = -1\\n    dr = [1, -1, 0, 0]\\n    dc = [0, 0, 1, -1]\\n    dist[start] = 0\\n    queue[0] = start\\n    head = 0\\n    tail = 1\\n    while head < tail:\\n        now = queue[head]\\n        head += 1\\n        for d in range(4):\\n            y = (now // cols) + dr[d]\\n            x = now % cols + dc[d]\\n            if y < 0 or x < 0 or y >= rows or x >= cols or map_[y][x] == 1:\\n                continue\\n            if dist[y * cols + x] >= 0:\\n                continue\\n            dist[y * cols + x] = dist[now] + 1\\n            queue[tail] = y * cols + x\\n            tail += 1\\n    return dist\\n","cpp":"vector<int> search(vector<vector<int>>& map, int start) {\\n    int rows = (int) map.size(), cols = (int) map[0].size();\\n    vector<int> dist(rows * cols), queue(rows * cols);\\n    for (int i = 0; i < rows * cols; i++) dist[i] = -1;\\n    vector<int> dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\\n    dist[start] = 0;\\n    queue[0] = start;\\n    int head = 0, tail = 1;\\n    while (head < tail) {\\n        int now = queue[head];\\n        head++;\\n        for (int d = 0; d < 4; d++) {\\n            int y = now / cols + dr[d], x = now % cols + dc[d];\\n            if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;\\n            if (dist[y * cols + x] >= 0) continue;\\n            dist[y * cols + x] = dist[now] + 1;\\n            queue[tail] = y * cols + x;\\n            tail++;\\n        }\\n    }\\n    return dist;\\n}\\n\\nint stepsForCats(vector<vector<int>>& map) {\\n    int rows = (int) map.size(), cols = (int) map[0].size(), cats = 0, home = 0;\\n    vector<int> place(12);\\n    for (int i = 0; i < rows * cols; i++) {\\n        if (map[i / cols][i % cols] == 3) home = i;\\n        if (map[i / cols][i % cols] == 2) {\\n            place[cats] = i;\\n            cats++;\\n        }\\n    }\\n    vector<int> toHome(12);\\n    vector<vector<int>> between(12, vector<int>(12));\\n    for (int i = 0; i < cats; i++) {\\n        vector<int> dist = search(map, place[i]);\\n        if (dist[home] < 0) return -1;\\n        toHome[i] = dist[home];\\n        for (int j = 0; j < cats; j++) between[i][j] = dist[place[j]];\\n    }\\n    int groups = 1 << cats;\\n    vector<int> best(groups);\\n    for (int g = 1; g < groups; g++) best[g] = INT_MAX;\\n    for (int g = 0; g < groups - 1; g++) {\\n        if (best[g] == INT_MAX) continue;\\n        int i = 0;\\n        while ((g & (1 << i)) > 0) i++;\\n        int alone = g + (1 << i);\\n        best[alone] = min(best[alone], best[g] + 2 * toHome[i]);\\n        for (int j = i + 1; j < cats; j++) {\\n            if ((g & (1 << j)) > 0) continue;\\n            int both = alone + (1 << j);\\n            best[both] = min(best[both], best[g] + toHome[i] + between[i][j] + toHome[j]);\\n        }\\n    }\\n    return best[groups - 1];\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int StepsForCats(int[][] map) {\\n        int rows = map.Length, cols = map[0].Length, cats = 0, home = 0;\\n        int[] place = new int[12];\\n        for (int i = 0; i < rows * cols; i++) {\\n            if (map[i / cols][i % cols] == 3) home = i;\\n            if (map[i / cols][i % cols] == 2) {\\n                place[cats] = i;\\n                cats++;\\n            }\\n        }\\n        int[] toHome = new int[12];\\n        int[][] between = Enumerable.Range(0, 12).Select(_ => new int[12]).ToArray();\\n        for (int i = 0; i < cats; i++) {\\n            int[] dist = Search(map, place[i]);\\n            if (dist[home] < 0) return -1;\\n            toHome[i] = dist[home];\\n            for (int j = 0; j < cats; j++) between[i][j] = dist[place[j]];\\n        }\\n        int groups = 1 << cats;\\n        int[] best = new int[groups];\\n        for (int g = 1; g < groups; g++) best[g] = int.MaxValue;\\n        for (int g = 0; g < groups - 1; g++) {\\n            if (best[g] == int.MaxValue) continue;\\n            int i = 0;\\n            while ((g & (1 << i)) > 0) i++;\\n            int alone = g + (1 << i);\\n            best[alone] = Math.Min(best[alone], best[g] + 2 * toHome[i]);\\n            for (int j = i + 1; j < cats; j++) {\\n                if ((g & (1 << j)) > 0) continue;\\n                int both = alone + (1 << j);\\n                best[both] = Math.Min(best[both], best[g] + toHome[i] + between[i][j] + toHome[j]);\\n            }\\n        }\\n        return best[groups - 1];\\n    }\\n\\n    static int[] Search(int[][] map, int start) {\\n        int rows = map.Length, cols = map[0].Length;\\n        int[] dist = new int[rows * cols], queue = new int[rows * cols];\\n        for (int i = 0; i < rows * cols; i++) dist[i] = -1;\\n        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\\n        dist[start] = 0;\\n        queue[0] = start;\\n        int head = 0, tail = 1;\\n        while (head < tail) {\\n            int now = queue[head];\\n            head++;\\n            for (int d = 0; d < 4; d++) {\\n                int y = now / cols + dr[d], x = now % cols + dc[d];\\n                if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;\\n                if (dist[y * cols + x] >= 0) continue;\\n                dist[y * cols + x] = dist[now] + 1;\\n                queue[tail] = y * cols + x;\\n                tail++;\\n            }\\n        }\\n        return dist;\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\nstatic int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\nstatic int* search(int** map, int mapSize, int mapCols, int start) {\\n    int rows = mapSize, cols = mapCols;\\n    int* dist = calloc(rows * cols, sizeof(int));\\n    int* queue = calloc(rows * cols, sizeof(int));\\n    for (int i = 0; i < rows * cols; i++) dist[i] = -1;\\n    int dr[] = {1, -1, 0, 0};\\n    int dc[] = {0, 0, 1, -1};\\n    dist[start] = 0;\\n    queue[0] = start;\\n    int head = 0, tail = 1;\\n    while (head < tail) {\\n        int now = queue[head];\\n        head++;\\n        for (int d = 0; d < 4; d++) {\\n            int y = now / cols + dr[d], x = now % cols + dc[d];\\n            if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;\\n            if (dist[y * cols + x] >= 0) continue;\\n            dist[y * cols + x] = dist[now] + 1;\\n            queue[tail] = y * cols + x;\\n            tail++;\\n        }\\n    }\\n    return dist;\\n}\\n\\nint stepsForCats(int** map, int mapSize, int* mapColSize) {\\n    int rows = mapSize, cols = mapColSize[0], cats = 0, home = 0;\\n    int* place = calloc(12, sizeof(int));\\n    for (int i = 0; i < rows * cols; i++) {\\n        if (map[i / cols][i % cols] == 3) home = i;\\n        if (map[i / cols][i % cols] == 2) {\\n            place[cats] = i;\\n            cats++;\\n        }\\n    }\\n    int* toHome = calloc(12, sizeof(int));\\n    int** between = grid_int(12, 12);\\n    for (int i = 0; i < cats; i++) {\\n        int* dist = search(map, mapSize, mapColSize[0], place[i]);\\n        if (dist[home] < 0) return -1;\\n        toHome[i] = dist[home];\\n        for (int j = 0; j < cats; j++) between[i][j] = dist[place[j]];\\n    }\\n    int groups = 1 << cats;\\n    int* best = calloc(groups, sizeof(int));\\n    for (int g = 1; g < groups; g++) best[g] = INT_MAX;\\n    for (int g = 0; g < groups - 1; g++) {\\n        if (best[g] == INT_MAX) continue;\\n        int i = 0;\\n        while ((g & (1 << i)) > 0) i++;\\n        int alone = g + (1 << i);\\n        best[alone] = min(best[alone], best[g] + 2 * toHome[i]);\\n        for (int j = i + 1; j < cats; j++) {\\n            if ((g & (1 << j)) > 0) continue;\\n            int both = alone + (1 << j);\\n            best[both] = min(best[both], best[g] + toHome[i] + between[i][j] + toHome[j]);\\n        }\\n    }\\n    return best[groups - 1];\\n}\\n"}}`),n2059:JSON.parse('{"question":"Scouts stand in a line, and `height[i]` is the height of scout i. They sleep in tents. Each tent takes a group of at most `k` scouts who stand next to each other.\\nA tent costs `base` euros, plus one euro for each centimetre of the tallest scout in it. Return the smallest cost for all scouts.","limits":"- 1 to 100,000 scouts\\n- 1 <= k <= number of scouts\\n- 0 <= base <= 1,000 and 1 <= height[i] <= 1,000","note":"The groups 3 2, then 9 8 and then 1 2 cost 5 + 11 + 4 = 20. The groups 3 2 9 and 8 1 2 need only two tents, but they cost 11 + 10 = 21.","hints":["Let cost[i] be the smallest cost for the first i scouts. The last tent begins behind some place j. What does it cost?","cost[j] + base + the tallest scout after j. Many places j have the same tallest scout, so they form a block. And cost never falls, so which j is the best one in a block?","The first one. Keep the blocks in a queue with falling heights, and a heap with the value of each block. Remove dead blocks from the heap only when they come to the top."],"solution":"Let cost[i] be the smallest cost for the first i scouts. The last tent takes the scouts after some place j, with j at least i - k. It costs cost[j] + base + the tallest scout after j. Trying all j takes O(n × k), which can be 10 billion steps. Two observations help. First, the places j with the same tallest scout form a block. A new scout joins all blocks at the end with smaller scouts into one, so the heights fall from block to block, as in a monotonic stack. Second, cost never falls when more scouts come, so in each block, the first place is the best one. So each block has one value: cost[first place] + its height. We need the smallest value of all blocks. The oldest block is special, because its first places drop out when the group gets too long, so we calculate its value directly. All other blocks are in a heap. A block that was joined or became the oldest one is dead for the heap, and we throw it away when it comes to the top. Each scout makes one block, so the time is O(n log n), and the memory is O(n).","tests":{"sig":"int cheapestTents(int[] height, int base, int k)","tests":[[[[3,2,9,8,1,2],2,3],"20"],[[[7,7,7],0,1],"21"],[[[3],0,1],"3"],[[[3,3,1],4,3],"7"],[[[3,1,4,1,4],0,2],"11"],[[[4,5,4,5,4,2],1,4],"11"],[[[5,6,1,4,6,3,6,2],0,8],"6"],[[[7,4,7,7,3,1,6,3,8,6],3,2],"46"],[[[1,10,2,8,6,3,9,10,5,3,6,9],3,6],"26"],[[[11,11,8,2,3,8,10,2,6,7,6,10,9,6],2,7],"25"],[[[5,1,6,13,8,2,15,7,6,15,11,1,9,5,14,7],0,8],"30"]],"seed":1059,"speed":"51998"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int cheapestTents(int[] height, int base, int k) {\\n        int n = height.length, head = 0, tail = 0;\\n        int[] cost = new int[n + 1], block = new int[n], start = new int[n];\\n        boolean[] alive = new boolean[n];\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        for (int i = 0; i < n; i++) {\\n            start[i] = i;\\n            while (tail > head && height[block[tail - 1]] <= height[i]) {\\n                tail--;\\n                start[i] = start[block[tail]];\\n                alive[block[tail]] = false;\\n            }\\n            block[tail] = i;\\n            tail++;\\n            alive[i] = true;\\n            long value = cost[start[i]] + height[i];\\n            heap.offer(value * n + i);\\n            int from = Math.max(0, i + 1 - k);\\n            while (block[head] < from) {\\n                alive[block[head]] = false;\\n                head++;\\n            }\\n            int oldest = block[head];\\n            alive[oldest] = false;\\n            int best = cost[Math.max(from, start[oldest])] + height[oldest];\\n            while (!heap.isEmpty() && !alive[(int) (heap.peek() % n)]) value = heap.poll();\\n            if (!heap.isEmpty()) best = Math.min(best, (int) (heap.peek() / n));\\n            cost[i + 1] = best + base;\\n        }\\n        return cost[n];\\n    }\\n}\\n","pseudo":"function cheapestTents(height, base, k)\\n    n = length(height)\\n    head = 0\\n    tail = 0\\n    cost = new array of n + 1 times 0\\n    block = new array of n times 0\\n    start = new array of n times 0\\n    alive = new array of n times false\\n    heap = new min-heap\\n    for i from 0 to n - 1\\n        start[i] = i\\n        while tail > head and height[block[tail - 1]] <= height[i]\\n            tail = tail - 1\\n            start[i] = start[block[tail]]\\n            alive[block[tail]] = false\\n        block[tail] = i\\n        tail = tail + 1\\n        alive[i] = true\\n        value = cost[start[i]] + height[i]\\n        heap.add(value * n + i)\\n        from = max(0, i + 1 - k)\\n        while block[head] < from\\n            alive[block[head]] = false\\n            head = head + 1\\n        oldest = block[head]\\n        alive[oldest] = false\\n        best = cost[max(from, start[oldest])] + height[oldest]\\n        while heap is not empty and not alive[heap.top() % n]\\n            value = heap.pop()\\n        if heap is not empty\\n            best = min(best, floor(heap.top() / n))\\n        cost[i + 1] = best + base\\n    return cost[n]","python":"from prelude import *\\n\\n\\ndef cheapest_tents(height, base, k):\\n    n = len(height)\\n    head = 0\\n    tail = 0\\n    cost = [0] * (n + 1)\\n    block = [0] * n\\n    start = [0] * n\\n    alive = [False] * n\\n    heap = []\\n    for i in range(n):\\n        start[i] = i\\n        while tail > head and height[block[tail - 1]] <= height[i]:\\n            tail -= 1\\n            start[i] = start[block[tail]]\\n            alive[block[tail]] = False\\n        block[tail] = i\\n        tail += 1\\n        alive[i] = True\\n        value = cost[start[i]] + height[i]\\n        heappush(heap, value * n + i)\\n        from_ = max(0, i + 1 - k)\\n        while block[head] < from_:\\n            alive[block[head]] = False\\n            head += 1\\n        oldest = block[head]\\n        alive[oldest] = False\\n        best = cost[max(from_, start[oldest])] + height[oldest]\\n        while heap and not alive[heap[0] % n]:\\n            value = heappop(heap)\\n        if heap:\\n            best = min(best, (heap[0] // n))\\n        cost[i + 1] = best + base\\n    return cost[n]\\n","cpp":"int cheapestTents(vector<int>& height, int base, int k) {\\n    int n = (int) height.size(), head = 0, tail = 0;\\n    vector<int> cost(n + 1), block(n), start(n);\\n    vector<bool> alive(n);\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    for (int i = 0; i < n; i++) {\\n        start[i] = i;\\n        while (tail > head && height[block[tail - 1]] <= height[i]) {\\n            tail--;\\n            start[i] = start[block[tail]];\\n            alive[block[tail]] = false;\\n        }\\n        block[tail] = i;\\n        tail++;\\n        alive[i] = true;\\n        long long value = cost[start[i]] + height[i];\\n        heap.push(value * n + i);\\n        int from = max(0, i + 1 - k);\\n        while (block[head] < from) {\\n            alive[block[head]] = false;\\n            head++;\\n        }\\n        int oldest = block[head];\\n        alive[oldest] = false;\\n        int best = cost[max(from, start[oldest])] + height[oldest];\\n        while (!heap.empty() && !alive[(int) (heap.top() % n)]) {\\n            value = heap.top();\\n            heap.pop();\\n        }\\n        if (!heap.empty()) best = min(best, (int) (heap.top() / n));\\n        cost[i + 1] = best + base;\\n    }\\n    return cost[n];\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int CheapestTents(int[] height, int base_, int k) {\\n        int n = height.Length, head = 0, tail = 0;\\n        int[] cost = new int[n + 1], block = new int[n], start = new int[n];\\n        bool[] alive = new bool[n];\\n        Heap heap = new Heap();\\n        for (int i = 0; i < n; i++) {\\n            start[i] = i;\\n            while (tail > head && height[block[tail - 1]] <= height[i]) {\\n                tail--;\\n                start[i] = start[block[tail]];\\n                alive[block[tail]] = false;\\n            }\\n            block[tail] = i;\\n            tail++;\\n            alive[i] = true;\\n            long value = cost[start[i]] + height[i];\\n            heap.Add(value * n + i);\\n            int from = Math.Max(0, i + 1 - k);\\n            while (block[head] < from) {\\n                alive[block[head]] = false;\\n                head++;\\n            }\\n            int oldest = block[head];\\n            alive[oldest] = false;\\n            int best = cost[Math.Max(from, start[oldest])] + height[oldest];\\n            while (heap.Count > 0 && !alive[(int) (heap.Top()[0] % n)]) value = heap.Pop()[0];\\n            if (heap.Count > 0) best = Math.Min(best, (int) (heap.Top()[0] / n));\\n            cost[i + 1] = best + base_;\\n        }\\n        return cost[n];\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static long long max(long long a, long long b) { return a > b ? a : b; }\\n\\nstatic long long min(long long a, long long b) { return a < b ? a : b; }\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint cheapestTents(int* height, int heightSize, int base, int k) {\\n    int n = heightSize, head = 0, tail = 0;\\n    int* cost = calloc(n + 1, sizeof(int));\\n    int* block = calloc(n, sizeof(int));\\n    int* start = calloc(n, sizeof(int));\\n    bool* alive = calloc(n, sizeof(bool));\\n    Heap heap = {0};\\n    for (int i = 0; i < n; i++) {\\n        start[i] = i;\\n        while (tail > head && height[block[tail - 1]] <= height[i]) {\\n            tail--;\\n            start[i] = start[block[tail]];\\n            alive[block[tail]] = false;\\n        }\\n        block[tail] = i;\\n        tail++;\\n        alive[i] = true;\\n        long long value = cost[start[i]] + height[i];\\n        heap_add(&heap, value * n + i, 0, 0);\\n        int from = max(0, i + 1 - k);\\n        while (block[head] < from) {\\n            alive[block[head]] = false;\\n            head++;\\n        }\\n        int oldest = block[head];\\n        alive[oldest] = false;\\n        int best = cost[max(from, start[oldest])] + height[oldest];\\n        while (heap.size > 0 && !alive[(int) (heap.data[0].key % n)]) value = heap_pop(&heap).key;\\n        if (heap.size > 0) best = min(best, (int) (heap.data[0].key / n));\\n        cost[i + 1] = best + base;\\n    }\\n    return cost[n];\\n}\\n"}}'),n2060:JSON.parse('{"question":"A map is a grid with the height of each field. A square part of the map is good for a playground if its highest and its lowest field differ by at most `d`.\\nReturn the side length of the largest good square.","limits":"- 1 to 300 rows and 1 to 300 columns\\n- 0 <= height, d <= 1,000,000","note":"The square 1 2, 2 3 at the top left has heights from 1 to 3. In each square with the side 3, the difference is larger.","hints":["If a square with the side 5 is good, is there also a good one with the side 4?","Yes, inside it. So use binary search on the side. For a fixed side s, you need the highest and lowest field of each square.","Do it in two steps: first the highest of each s fields in a row, then the highest of each s of these results in a column. A sliding window with a queue does each step in linear time."],"solution":"A smaller square inside a good square is good too. So binary search finds the largest side. For a fixed side s, we need the maximum and the minimum of every s × s square. Looking at all fields of each square is too slow. Do it in two steps. First, for each row, find the maximum of each s neighbours. Then take these results column by column, and again find the maximum of each s neighbours. This is the maximum of the whole square. For s neighbours in a line, use a queue with falling values: throw away old places at the front, and smaller values at the back. The front is always the maximum. For the minimum, change the sign of all numbers and use the same function. One check takes O(rows × columns), and there are O(log side) checks. The memory is O(rows × columns).","tests":{"sig":"int calmSquare(int[][] height, int d)","tests":[[[[[1,2,8,9],[2,3,3,9],[4,3,2,3]],2],"2"],[[[[5,1]],0],"1"],[[[[2,4],[4,2],[4,1],[2,4]],1],"1"],[[[[2,2,3],[0,0,4],[3,3,2]],2],"2"],[[[[2,0,4,0,1,3],[1,2,2,2,1,4],[0,4,4,1,0,3],[3,1,0,3,1,0]],1],"1"],[[[[3,4],[1,1]],3],"2"],[[[[2,3,0],[3,1,1],[2,2,4],[2,1,1],[0,1,4]],1],"2"],[[[[4,2,0,4,0],[4,4,4,4,4],[3,2,3,2,0]],3],"2"],[[[[3,4],[3,0],[1,2],[1,1]],2],"2"],[[[[2,2,4,0,0,0],[0,4,3,3,2,1],[3,3,1,4,4,4],[1,0,3,2,1,2]],0],"1"],[[[[2,0,4],[1,0,3],[2,1,4],[3,1,2]],0],"1"]],"seed":1060,"speed":"34"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int calmSquare(int[][] height, int d) {\\n        int rows = height.length, cols = height[0].length;\\n        int[][] minus = new int[rows][cols];\\n        for (int r = 0; r < rows; r++) {\\n            for (int c = 0; c < cols; c++) minus[r][c] = -height[r][c];\\n        }\\n        int lo = 1, hi = Math.min(rows, cols);\\n        while (lo < hi) {\\n            int side = (lo + hi + 1) / 2;\\n            int[][] high = squares(height, side), low = squares(minus, side);\\n            boolean found = false;\\n            for (int r = side - 1; r < rows; r++) {\\n                for (int c = side - 1; c < cols; c++) {\\n                    if (high[r][c] + low[r][c] <= d) found = true;\\n                }\\n            }\\n            if (found) lo = side;\\n            else hi = side - 1;\\n        }\\n        return lo;\\n    }\\n\\n    static int[][] squares(int[][] grid, int side) {\\n        int rows = grid.length, cols = grid[0].length;\\n        int[][] wide = new int[rows][cols], full = new int[rows][cols];\\n        int[] queue = new int[rows + cols];\\n        for (int r = 0; r < rows; r++) {\\n            int head = 0, tail = 0;\\n            for (int c = 0; c < cols; c++) {\\n                if (tail > head && queue[head] <= c - side) head++;\\n                while (tail > head && grid[r][queue[tail - 1]] <= grid[r][c]) tail--;\\n                queue[tail] = c;\\n                tail++;\\n                wide[r][c] = grid[r][queue[head]];\\n            }\\n        }\\n        for (int c = 0; c < cols; c++) {\\n            int head = 0, tail = 0;\\n            for (int r = 0; r < rows; r++) {\\n                if (tail > head && queue[head] <= r - side) head++;\\n                while (tail > head && wide[queue[tail - 1]][c] <= wide[r][c]) tail--;\\n                queue[tail] = r;\\n                tail++;\\n                full[r][c] = wide[queue[head]][c];\\n            }\\n        }\\n        return full;\\n    }\\n}\\n","pseudo":"function calmSquare(height, d)\\n    rows = length(height)\\n    cols = length(height[0])\\n    minus = new table of rows by cols, all 0\\n    for r from 0 to rows - 1\\n        for c from 0 to cols - 1\\n            minus[r][c] = -height[r][c]\\n    lo = 1\\n    hi = min(rows, cols)\\n    while lo < hi\\n        side = floor((lo + hi + 1) / 2)\\n        high = squares(height, side)\\n        low = squares(minus, side)\\n        found = false\\n        for r from side - 1 to rows - 1\\n            for c from side - 1 to cols - 1\\n                if high[r][c] + low[r][c] <= d\\n                    found = true\\n        if found\\n            lo = side\\n        else\\n            hi = side - 1\\n    return lo\\n\\nfunction squares(grid, side)\\n    rows = length(grid)\\n    cols = length(grid[0])\\n    wide = new table of rows by cols, all 0\\n    full = new table of rows by cols, all 0\\n    queue = new array of rows + cols times 0\\n    for r from 0 to rows - 1\\n        head = 0\\n        tail = 0\\n        for c from 0 to cols - 1\\n            if tail > head and queue[head] <= c - side\\n                head = head + 1\\n            while tail > head and grid[r][queue[tail - 1]] <= grid[r][c]\\n                tail = tail - 1\\n            queue[tail] = c\\n            tail = tail + 1\\n            wide[r][c] = grid[r][queue[head]]\\n    for c from 0 to cols - 1\\n        head = 0\\n        tail = 0\\n        for r from 0 to rows - 1\\n            if tail > head and queue[head] <= r - side\\n                head = head + 1\\n            while tail > head and wide[queue[tail - 1]][c] <= wide[r][c]\\n                tail = tail - 1\\n            queue[tail] = r\\n            tail = tail + 1\\n            full[r][c] = wide[queue[head]][c]\\n    return full","python":"from prelude import *\\n\\n\\ndef calm_square(height, d):\\n    rows = len(height)\\n    cols = len(height[0])\\n    minus = [[0] * cols for _ in range(rows)]\\n    for r in range(rows):\\n        for c in range(cols):\\n            minus[r][c] = -height[r][c]\\n    lo = 1\\n    hi = min(rows, cols)\\n    while lo < hi:\\n        side = (lo + hi + 1) // 2\\n        high = squares(height, side)\\n        low = squares(minus, side)\\n        found = False\\n        for r in range(side - 1, rows):\\n            for c in range(side - 1, cols):\\n                if high[r][c] + low[r][c] <= d:\\n                    found = True\\n        if found:\\n            lo = side\\n        else:\\n            hi = side - 1\\n    return lo\\n\\n\\ndef squares(grid, side):\\n    rows = len(grid)\\n    cols = len(grid[0])\\n    wide = [[0] * cols for _ in range(rows)]\\n    full = [[0] * cols for _ in range(rows)]\\n    queue = [0] * (rows + cols)\\n    for r in range(rows):\\n        head = 0\\n        tail = 0\\n        for c in range(cols):\\n            if tail > head and queue[head] <= c - side:\\n                head += 1\\n            while tail > head and grid[r][queue[tail - 1]] <= grid[r][c]:\\n                tail -= 1\\n            queue[tail] = c\\n            tail += 1\\n            wide[r][c] = grid[r][queue[head]]\\n    for c in range(cols):\\n        head = 0\\n        tail = 0\\n        for r in range(rows):\\n            if tail > head and queue[head] <= r - side:\\n                head += 1\\n            while tail > head and wide[queue[tail - 1]][c] <= wide[r][c]:\\n                tail -= 1\\n            queue[tail] = r\\n            tail += 1\\n            full[r][c] = wide[queue[head]][c]\\n    return full\\n","cpp":"vector<vector<int>> squares(vector<vector<int>>& grid, int side) {\\n    int rows = (int) grid.size(), cols = (int) grid[0].size();\\n    vector<vector<int>> wide(rows, vector<int>(cols)), full(rows, vector<int>(cols));\\n    vector<int> queue(rows + cols);\\n    for (int r = 0; r < rows; r++) {\\n        int head = 0, tail = 0;\\n        for (int c = 0; c < cols; c++) {\\n            if (tail > head && queue[head] <= c - side) head++;\\n            while (tail > head && grid[r][queue[tail - 1]] <= grid[r][c]) tail--;\\n            queue[tail] = c;\\n            tail++;\\n            wide[r][c] = grid[r][queue[head]];\\n        }\\n    }\\n    for (int c = 0; c < cols; c++) {\\n        int head = 0, tail = 0;\\n        for (int r = 0; r < rows; r++) {\\n            if (tail > head && queue[head] <= r - side) head++;\\n            while (tail > head && wide[queue[tail - 1]][c] <= wide[r][c]) tail--;\\n            queue[tail] = r;\\n            tail++;\\n            full[r][c] = wide[queue[head]][c];\\n        }\\n    }\\n    return full;\\n}\\n\\nint calmSquare(vector<vector<int>>& height, int d) {\\n    int rows = (int) height.size(), cols = (int) height[0].size();\\n    vector<vector<int>> minus(rows, vector<int>(cols));\\n    for (int r = 0; r < rows; r++) {\\n        for (int c = 0; c < cols; c++) minus[r][c] = -height[r][c];\\n    }\\n    int lo = 1, hi = min(rows, cols);\\n    while (lo < hi) {\\n        int side = (lo + hi + 1) / 2;\\n        vector<vector<int>> high = squares(height, side), low = squares(minus, side);\\n        bool found = false;\\n        for (int r = side - 1; r < rows; r++) {\\n            for (int c = side - 1; c < cols; c++) {\\n                if (high[r][c] + low[r][c] <= d) found = true;\\n            }\\n        }\\n        if (found) lo = side;\\n        else hi = side - 1;\\n    }\\n    return lo;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int CalmSquare(int[][] height, int d) {\\n        int rows = height.Length, cols = height[0].Length;\\n        int[][] minus = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();\\n        for (int r = 0; r < rows; r++) {\\n            for (int c = 0; c < cols; c++) minus[r][c] = -height[r][c];\\n        }\\n        int lo = 1, hi = Math.Min(rows, cols);\\n        while (lo < hi) {\\n            int side = (lo + hi + 1) / 2;\\n            int[][] high = Squares(height, side), low = Squares(minus, side);\\n            bool found = false;\\n            for (int r = side - 1; r < rows; r++) {\\n                for (int c = side - 1; c < cols; c++) {\\n                    if (high[r][c] + low[r][c] <= d) found = true;\\n                }\\n            }\\n            if (found) lo = side;\\n            else hi = side - 1;\\n        }\\n        return lo;\\n    }\\n\\n    static int[][] Squares(int[][] grid, int side) {\\n        int rows = grid.Length, cols = grid[0].Length;\\n        int[][] wide = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray(), full = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();\\n        int[] queue = new int[rows + cols];\\n        for (int r = 0; r < rows; r++) {\\n            int head = 0, tail = 0;\\n            for (int c = 0; c < cols; c++) {\\n                if (tail > head && queue[head] <= c - side) head++;\\n                while (tail > head && grid[r][queue[tail - 1]] <= grid[r][c]) tail--;\\n                queue[tail] = c;\\n                tail++;\\n                wide[r][c] = grid[r][queue[head]];\\n            }\\n        }\\n        for (int c = 0; c < cols; c++) {\\n            int head = 0, tail = 0;\\n            for (int r = 0; r < rows; r++) {\\n                if (tail > head && queue[head] <= r - side) head++;\\n                while (tail > head && wide[queue[tail - 1]][c] <= wide[r][c]) tail--;\\n                queue[tail] = r;\\n                tail++;\\n                full[r][c] = wide[queue[head]][c];\\n            }\\n        }\\n        return full;\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\nstatic int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\nstatic int** squares(int** grid, int gridSize, int gridCols, int side) {\\n    int rows = gridSize, cols = gridCols;\\n    int** wide = grid_int(rows, cols);\\n    int** full = grid_int(rows, cols);\\n    int* queue = calloc(rows + cols, sizeof(int));\\n    for (int r = 0; r < rows; r++) {\\n        int head = 0, tail = 0;\\n        for (int c = 0; c < cols; c++) {\\n            if (tail > head && queue[head] <= c - side) head++;\\n            while (tail > head && grid[r][queue[tail - 1]] <= grid[r][c]) tail--;\\n            queue[tail] = c;\\n            tail++;\\n            wide[r][c] = grid[r][queue[head]];\\n        }\\n    }\\n    for (int c = 0; c < cols; c++) {\\n        int head = 0, tail = 0;\\n        for (int r = 0; r < rows; r++) {\\n            if (tail > head && queue[head] <= r - side) head++;\\n            while (tail > head && wide[queue[tail - 1]][c] <= wide[r][c]) tail--;\\n            queue[tail] = r;\\n            tail++;\\n            full[r][c] = wide[queue[head]][c];\\n        }\\n    }\\n    return full;\\n}\\n\\nint calmSquare(int** height, int heightSize, int* heightColSize, int d) {\\n    int rows = heightSize, cols = heightColSize[0];\\n    int** minus = grid_int(rows, cols);\\n    for (int r = 0; r < rows; r++) {\\n        for (int c = 0; c < cols; c++) minus[r][c] = -height[r][c];\\n    }\\n    int lo = 1, hi = min(rows, cols);\\n    while (lo < hi) {\\n        int side = (lo + hi + 1) / 2;\\n        int** high = squares(height, heightSize, heightColSize[0], side);\\n        int** low = squares(minus, rows, cols, side);\\n        bool found = false;\\n        for (int r = side - 1; r < rows; r++) {\\n            for (int c = side - 1; c < cols; c++) {\\n                if (high[r][c] + low[r][c] <= d) found = true;\\n            }\\n        }\\n        if (found) lo = side;\\n        else hi = side - 1;\\n    }\\n    return lo;\\n}\\n"}}')};export{e as default};