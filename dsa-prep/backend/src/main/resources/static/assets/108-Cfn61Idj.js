var e={n2081:{question:"In a drawer, there are `k` kinds of things, such as spoons, forks and knives, with the numbers 0 to k - 1. `drawer[i]` is the kind of thing i.\nYou want to have the same number of each kind. You don’t throw anything away, so you must buy the missing things. Return how many things you must buy at least.",limits:`- 1 to 100,000 things
- 1 <= k <= 1,000`,note:`There are three things of the kind 0, one of the kind 1 and two of the kind 2. You need two more of the kind 1 and one more of the kind 2.`,hints:[`Which kind decides how many things of each kind you need?`,`The one that you have most often. All other kinds must reach this number.`,`So the final number of things is k × the largest count. How many of them do you have already?`],solution:`You can’t make a kind smaller, so each kind must reach the count of the most common kind. Buying more than that never helps. So count each kind, and find the largest count m. At the end, there are k × m things in the drawer, and n of them are there already. So the answer is k × m - n. You don’t even have to add up the missing things kind by kind. Counting takes O(n) time, and the memory is O(k). The product can be as large as 100 million, which fits into an int.`,tests:{sig:`int thingsToBuy(int[] drawer, int k)`,tests:[[[[0,2,0,1,0,2],3],`3`],[[[1],2],`1`],[[[2],3],`2`],[[[4,0,2],5],`2`],[[[1,0,0,0,1],2],`1`],[[[2,1,1,1,3,1],4],`10`],[[[0,0,0,0,0,0,0,0],1],`0`],[[[0,0,0,0,0,0,0,0,0,0],1],`0`],[[[1,4,3,3,0,3,3,0,3,3,3,2],5],`23`],[[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],1],`0`],[[[2,1,2,0,0,2,0,1,1,0,2,1,2,1,1,0],3],`2`]],seed:1081,speed:`33000`},answers:{java:`import java.util.*;

class Solution {
    static int thingsToBuy(int[] drawer, int k) {
        int[] count = new int[k];
        int most = 0;
        for (int kind : drawer) {
            count[kind]++;
            most = Math.max(most, count[kind]);
        }
        return k * most - drawer.length;
    }
}
`,pseudo:`function thingsToBuy(drawer, k)
    count = new array of k times 0
    most = 0
    for each kind in drawer
        count[kind] = count[kind] + 1
        most = max(most, count[kind])
    return k * most - length(drawer)`,python:`from prelude import *


def things_to_buy(drawer, k):
    count = [0] * k
    most = 0
    for kind in drawer:
        count[kind] += 1
        most = max(most, count[kind])
    return k * most - len(drawer)
`,cpp:`int thingsToBuy(vector<int>& drawer, int k) {
    vector<int> count(k);
    int most = 0;
    for (int kind : drawer) {
        count[kind]++;
        most = max(most, count[kind]);
    }
    return k * most - (int) drawer.size();
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ThingsToBuy(int[] drawer, int k) {
        int[] count = new int[k];
        int most = 0;
        foreach (int kind in drawer) {
            count[kind]++;
            most = Math.Max(most, count[kind]);
        }
        return k * most - drawer.Length;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int thingsToBuy(int* drawer, int drawerSize, int k) {
    int* count = calloc(k, sizeof(int));
    int most = 0;
    for (int i = 0; i < drawerSize; i++) {
        int kind = drawer[i];
        count[kind]++;
        most = max(most, count[kind]);
    }
    return k * most - drawerSize;
}
`}},n2082:{question:"At a special auction, the person with the highest bid gets the picture, but pays only the **second** highest bid. If two people make the same highest bid, the winner pays this bid. If there is only one bid, the winner pays 1 euro.\n`bids[i]` holds all bids for the picture i. Return the sum of money that is paid for all pictures.",limits:`- 1 to 1,000 pictures with 1 to 100 bids each
- 1 <= bid <= 100,000`,note:`The winners pay 50, 1 and 20.`,hints:[`Handle each picture alone. Do you have to sort the bids?`,`No. Go through them once and remember the two largest values.`,`If a new bid is larger than the first one, the old first one becomes the second one. Begin with 1 as the second value.`],solution:`Sorting each list works, but it is not necessary. Go through the bids of a picture and keep two numbers: the highest and the second highest bid so far. If a new bid is higher than or equal to the highest one, the old highest one moves to the second place. Otherwise, if it is higher than the second one, it replaces only this one. If we begin with 0 and 1, the rule for a single bid works by itself: the second value stays 1. Be careful with the first bid: it must not push the 0 to the second place, so take the larger one of the old second value and the old highest one. The time is O(all bids), and the memory is O(1).`,tests:{sig:`int moneyPaid(int[][] bids)`,tests:[[[[[30,80,50],[7],[20,20]]],`71`],[[[[5,9]]],`5`],[[[[2,1,3,1,2],[2,2],[1,3,2,2],[2]]],`7`],[[[[3,2,3,3,2],[3],[1,2]]],`5`],[[[[1],[1,2,3,3,2],[3,3,3,3,1],[2,2]]],`9`],[[[[3,1,2],[4,2,1,4,2]]],`6`],[[[[5],[4,4],[4,6,3,1],[5,4]]],`13`],[[[[2,7,4],[1,4],[5,6,4,6],[8,1,7,6]]],`18`],[[[[9,8,10,6,5],[5],[4,1,4,5,4]]],`14`],[[[[9,12],[11,5,10]]],`19`],[[[[4,1,6,2,10],[2,6,6],[8,2,2,14,1]]],`20`]],seed:1082,speed:`97712440`},answers:{java:`import java.util.*;

class Solution {
    static int moneyPaid(int[][] bids) {
        int sum = 0;
        for (int[] picture : bids) {
            int first = 0, second = 1;
            for (int b : picture) {
                if (b >= first) {
                    second = Math.max(second, first);
                    first = b;
                } else {
                    second = Math.max(second, b);
                }
            }
            sum += second;
        }
        return sum;
    }
}
`,pseudo:`function moneyPaid(bids)
    sum = 0
    for each picture in bids
        first = 0
        second = 1
        for each b in picture
            if b >= first
                second = max(second, first)
                first = b
            else
                second = max(second, b)
        sum = sum + second
    return sum`,python:`from prelude import *


def money_paid(bids):
    total = 0
    for picture in bids:
        first = 0
        second = 1
        for b in picture:
            if b >= first:
                second = max(second, first)
                first = b
            else:
                second = max(second, b)
        total += second
    return total
`,cpp:`int moneyPaid(vector<vector<int>>& bids) {
    int sum = 0;
    for (auto& picture : bids) {
        int first = 0, second = 1;
        for (int b : picture) {
            if (b >= first) {
                second = max(second, first);
                first = b;
            } else {
                second = max(second, b);
            }
        }
        sum += second;
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MoneyPaid(int[][] bids) {
        int sum = 0;
        foreach (int[] picture in bids) {
            int first = 0, second = 1;
            foreach (int b in picture) {
                if (b >= first) {
                    second = Math.Max(second, first);
                    first = b;
                } else {
                    second = Math.Max(second, b);
                }
            }
            sum += second;
        }
        return sum;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int moneyPaid(int** bids, int bidsSize, int* bidsColSize) {
    int sum = 0;
    for (int i = 0; i < bidsSize; i++) {
        int* picture = bids[i];
        int first = 0, second = 1;
        for (int j = 0; j < bidsColSize[i]; j++) {
            int b = picture[j];
            if (b >= first) {
                second = max(second, first);
                first = b;
            } else {
                second = max(second, b);
            }
        }
        sum += second;
    }
    return sum;
}
`}},n2083:{question:"A word is a mirror word if it is the same from left to right and from right to left, such as `level`. Compare the first letter with the last one, the second one with the second last one, and so on. Each pair of different letters is one mistake.\nReturn the length of the longest part of `text` that has at most `k` mistakes. A part is made of letters that stand next to each other.",limits:`- 1 to 2,000 small letters
- 0 <= k <= 1,000`,note:`In abcda, a fits with a, and only b and d are different. In the whole text, x and z would be a second mistake.`,hints:[`Testing each part alone takes O(n³). Which parts have almost the same pairs?`,`Parts with the same middle. If you make a part longer by one letter on both sides, only one new pair comes.`,`Start at each middle, which is a letter or a gap between two letters. Go outwards and count the mistakes until there are too many.`],solution:`Parts with the same middle share their inner pairs. So fix the middle, and grow the part on both sides at the same time. Each step adds just one pair. If its letters differ, there is one more mistake. When there would be more than k mistakes, or when one side leaves the text, stop: growing further never removes a mistake. The middle can be a letter, for odd lengths, or a gap between two letters, for even lengths. So there are 2n - 1 middles, and each one takes at most n / 2 steps. The time is O(n²), which is about 2 million steps, and the memory is O(1). Two pointers that move away from each other do all the work.`,tests:{sig:`int longestMirror(String text, int k)`,tests:[[[`xabcdaz`,1],`5`],[[`ab`,0],`1`],[[`aa`,0],`2`],[[`abba`,1],`4`],[[`bbccbc`,1],`6`],[[`abacacb`,2],`7`],[[`cabcccaca`,2],`8`],[[`abacbabaabc`,2],`11`],[[`bccacbcccbbca`,0],`5`],[[`bbaccbaccbcbbac`,2],`9`],[[`bcbbcaaaaccbaaabb`,0],`6`]],seed:1083,speed:`829`},answers:{java:`import java.util.*;

class Solution {
    static int longestMirror(String text, int k) {
        int n = text.length(), best = 1;
        for (int middle = 0; middle < 2 * n - 1; middle++) {
            int left = middle / 2, right = (middle + 1) / 2, mistakes = 0;
            while (left >= 0 && right < n) {
                if (text.charAt(left) != text.charAt(right)) mistakes++;
                if (mistakes > k) break;
                best = Math.max(best, right - left + 1);
                left--;
                right++;
            }
        }
        return best;
    }
}
`,pseudo:`function longestMirror(text, k)
    n = length(text)
    best = 1
    for middle from 0 to 2 * n - 2
        left = floor(middle / 2)
        right = floor((middle + 1) / 2)
        mistakes = 0
        while left >= 0 and right < n
            if text[left] != text[right]
                mistakes = mistakes + 1
            if mistakes > k
                break
            best = max(best, right - left + 1)
            left = left - 1
            right = right + 1
    return best`,python:`from prelude import *


def longest_mirror(text, k):
    n = len(text)
    best = 1
    for middle in range(2 * n - 1):
        left = middle // 2
        right = (middle + 1) // 2
        mistakes = 0
        while left >= 0 and right < n:
            if text[left] != text[right]:
                mistakes += 1
            if mistakes > k:
                break
            best = max(best, right - left + 1)
            left -= 1
            right += 1
    return best
`,cpp:`int longestMirror(string text, int k) {
    int n = (int) text.size(), best = 1;
    for (int middle = 0; middle < 2 * n - 1; middle++) {
        int left = middle / 2, right = (middle + 1) / 2, mistakes = 0;
        while (left >= 0 && right < n) {
            if (text[left] != text[right]) mistakes++;
            if (mistakes > k) break;
            best = max(best, right - left + 1);
            left--;
            right++;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestMirror(string text, int k) {
        int n = text.Length, best = 1;
        for (int middle = 0; middle < 2 * n - 1; middle++) {
            int left = middle / 2, right = (middle + 1) / 2, mistakes = 0;
            while (left >= 0 && right < n) {
                if (text[left] != text[right]) mistakes++;
                if (mistakes > k) break;
                best = Math.Max(best, right - left + 1);
                left--;
                right++;
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestMirror(char* text, int k) {
    int n = (int) strlen(text), best = 1;
    for (int middle = 0; middle < 2 * n - 1; middle++) {
        int left = middle / 2, right = (middle + 1) / 2, mistakes = 0;
        while (left >= 0 && right < n) {
            if (text[left] != text[right]) mistakes++;
            if (mistakes > k) break;
            best = max(best, right - left + 1);
            left--;
            right++;
        }
    }
    return best;
}
`}},n2084:{question:`Each worker has a door code with exactly 5 digits. A code can begin with 0, so the number 42 stands for the code 00042.
The boss is afraid of mistakes at the door. Two codes are too similar if they differ in **exactly one** of the 5 places. Return the number of pairs of workers with codes that are too similar. Several workers can have the same code.`,limits:`- 1 to 100,000 workers
- 0 <= code <= 99,999`,note:`The first code differs in one place from each of the four other codes. The other codes are the same or differ in two places from each other.`,hints:[`Comparing all pairs is too slow. How many codes are similar to one given code?`,`Only 5 × 9 = 45. For each code, you can write down all of them.`,`Go through the workers and count the codes seen so far. For a new code, add the counts of its 45 similar codes.`],solution:`Turn the question around. Instead of asking for each pair if it is similar, build all codes that are similar to a given one. There are only 5 places with 9 other digits each, so 45 codes. Keep a list with a counter for each possible code. For a new worker, add up the counters of the 45 similar codes, and then count the own code. In this way, each pair is found exactly once, when the second worker comes. To change a digit, take it away and add another one: code - old × place + new × place, where place is 1, 10, 100 and so on. The time is O(45 × n), and the memory is O(100,000), which doesn’t depend on n. The number of pairs needs 64 bits.`,tests:{sig:`long similarCodes(int[] codes)`,tests:[[[[12345,12395,12344,52345,12395]],`4`],[[[7,7,70]],`0`],[[[10010,10002,12]],`0`],[[[20012,10012,20002,2,20001]],`4`],[[[10001,0,20001,10,11,11,20012]],`4`],[[[12,20002,20010,1,1,10,20012,10012]],`7`],[[[10012,10010,10011,12,1e4,20011,1e4,11,1e4,12]],`13`],[[[1e4,20002,10011,2,10012,10012,11,1e4,11,10011,10012,20001]],`12`],[[[10011,1,1e4,10010,2e4,1e4,10002,20012,20001,1e4,12,2e4,1,12]],`19`],[[[20001,10,20010,20010,20002,10012,10010,20001,11,20011,20010,10012,1e4,11,20012,10011]],`34`],[[[11,20010,20011,1,10012,10011,20010,10,10010,20010,10002,20010,12,20010,20012,10012,20010,2]],`48`]],seed:1084,speed:`810148`},answers:{java:`import java.util.*;

class Solution {
    static long similarCodes(int[] codes) {
        int[] seen = new int[100000];
        long pairs = 0;
        for (int code : codes) {
            for (int place = 1; place < 100000; place *= 10) {
                int digit = code / place % 10;
                int rest = code - digit * place;
                for (int d = 0; d <= 9; d++) {
                    if (d != digit) pairs += seen[rest + d * place];
                }
            }
            seen[code]++;
        }
        return pairs;
    }
}
`,pseudo:`function similarCodes(codes)
    seen = new array of 100000 times 0
    pairs = 0
    for each code in codes
        place = 1
        while place < 100000
            digit = floor(code / place) % 10
            rest = code - digit * place
            for d from 0 to 9
                if d != digit
                    pairs = pairs + seen[rest + d * place]
            place = place * 10
        seen[code] = seen[code] + 1
    return pairs`,python:`from prelude import *


def similar_codes(codes):
    seen = [0] * 100000
    pairs = 0
    for code in codes:
        place = 1
        while place < 100000:
            digit = (code // place) % 10
            rest = code - digit * place
            for d in range(10):
                if d != digit:
                    pairs += seen[rest + d * place]
            place *= 10
        seen[code] += 1
    return pairs
`,cpp:`long long similarCodes(vector<int>& codes) {
    vector<int> seen(100000);
    long long pairs = 0;
    for (int code : codes) {
        for (int place = 1; place < 100000; place *= 10) {
            int digit = code / place % 10;
            int rest = code - digit * place;
            for (int d = 0; d <= 9; d++) {
                if (d != digit) pairs += seen[rest + d * place];
            }
        }
        seen[code]++;
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SimilarCodes(int[] codes) {
        int[] seen = new int[100000];
        long pairs = 0;
        foreach (int code in codes) {
            for (int place = 1; place < 100000; place *= 10) {
                int digit = code / place % 10;
                int rest = code - digit * place;
                for (int d = 0; d <= 9; d++) {
                    if (d != digit) pairs += seen[rest + d * place];
                }
            }
            seen[code]++;
        }
        return pairs;
    }
}
`,c:`long long similarCodes(int* codes, int codesSize) {
    int* seen = calloc(100000, sizeof(int));
    long long pairs = 0;
    for (int i = 0; i < codesSize; i++) {
        int code = codes[i];
        for (int place = 1; place < 100000; place *= 10) {
            int digit = code / place % 10;
            int rest = code - digit * place;
            for (int d = 0; d <= 9; d++) {
                if (d != digit) pairs += seen[rest + d * place];
            }
        }
        seen[code]++;
    }
    return pairs;
}
`}},n2085:{question:"A strange calculator does all additions **before** the multiplications. So 2*3+4 is 2 × 7 = 14. What stands in brackets is calculated first, with the same strange rule.\nThe string `task` has only numbers, `+`, `*`, `(` and `)`, and it is a correct task. Return the result modulo 1,000,000,007.",limits:`- 1 to 100,000 characters
- Each number is between 0 and 1,000,000.`,note:`In the brackets, there is 4 × 2 = 8. Then 8 + 5 = 13, and 2 × 13 = 26. The second task is 5 × 6 = 30.`,hints:[`Without brackets, a task is a product of sums. Which two numbers must you remember while you read?`,"The product of the sums that are finished, and the sum that you are building now. What happens at a `*`?",`When a bracket opens, put both numbers on a stack and begin again. When it closes, the result is one number, which is added to the old sum.`],solution:"Because additions come first, each task is a product of sums. So keep two numbers: `done` is the product of all finished sums, and `sum` is the sum that we are building. A number is added to `sum`. At a `*`, the sum is finished: multiply it into `done`, and begin a new sum with 0. The `+` needs no work at all. When a bracket opens, put `done` and `sum` on a stack, and begin a new task with done = 1 and sum = 0. When it closes, the result inside is done × sum. Take the two old numbers from the stack, and add the result to the old sum, like a normal number. The brackets close in the opposite order, so a stack is right. Use the modulo after each step. Each character is read once, so the time is O(n), and the memory is O(n) for the stack.",tests:{sig:`int strangeResult(String task)`,tests:[[[`2*(1+3*2)+5`],`26`],[[`4+1*3+3`],`30`],[[`1+4`],`5`],[[`2+2*2`],`8`],[[`4*4+5+5`],`56`],[[`(2)*6*8`],`96`],[[`9+(2)*8+8`],`176`],[[`9+((4*8*((8*6))))`],`1545`],[[`8+(9)+7*7+(2+4)`],`312`],[[`(3+6+1)+9*(2*6)*6`],`1368`],[[`3+1+5+2+5*2+3+6*9`],`1584`]],seed:1085,speed:`288171980`},answers:{java:`import java.util.*;

class Solution {
    static int strangeResult(String task) {
        int n = task.length(), size = 0;
        long mod = 1000000007;
        long[] oldDone = new long[n], oldSum = new long[n];
        long done = 1, sum = 0, number = 0;
        for (int i = 0; i < n; i++) {
            char c = task.charAt(i);
            if (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
            } else if (c == '(') {
                oldDone[size] = done;
                oldSum[size] = sum;
                size++;
                done = 1;
                sum = 0;
            } else {
                sum = (sum + number) % mod;
                number = 0;
                if (c == '*') {
                    done = done * sum % mod;
                    sum = 0;
                }
                if (c == ')') {
                    size--;
                    sum = (oldSum[size] + done * sum) % mod;
                    done = oldDone[size];
                }
            }
        }
        return (int) (done * ((sum + number) % mod) % mod);
    }
}
`,pseudo:`function strangeResult(task)
    n = length(task)
    size = 0
    mod = 1000000007
    oldDone = new array of n times 0
    oldSum = new array of n times 0
    done = 1
    sum = 0
    number = 0
    for i from 0 to n - 1
        c = task[i]
        if c >= '0' and c <= '9'
            number = number * 10 + c - '0'
        else if c == '('
            oldDone[size] = done
            oldSum[size] = sum
            size = size + 1
            done = 1
            sum = 0
        else
            sum = (sum + number) % mod
            number = 0
            if c == '*'
                done = done * sum % mod
                sum = 0
            if c == ')'
                size = size - 1
                sum = (oldSum[size] + done * sum) % mod
                done = oldDone[size]
    return done * ((sum + number) % mod) % mod`,python:`from prelude import *


def strange_result(task):
    n = len(task)
    size = 0
    mod = 1000000007
    old_done = [0] * n
    old_sum = [0] * n
    done = 1
    total = 0
    number = 0
    for i in range(n):
        c = task[i]
        if c >= "0" and c <= "9":
            number = number * 10 + ord(c) - ord("0")
        elif c == "(":
            old_done[size] = done
            old_sum[size] = total
            size += 1
            done = 1
            total = 0
        else:
            total = (total + number) % mod
            number = 0
            if c == "*":
                done = done * total % mod
                total = 0
            if c == ")":
                size -= 1
                total = (old_sum[size] + done * total) % mod
                done = old_done[size]
    return done * ((total + number) % mod) % mod
`,cpp:`int strangeResult(string task) {
    int n = (int) task.size(), size = 0;
    long long mod = 1000000007;
    vector<long long> oldDone(n), oldSum(n);
    long long done = 1, sum = 0, number = 0;
    for (int i = 0; i < n; i++) {
        char c = task[i];
        if (c >= '0' && c <= '9') {
            number = number * 10 + (c - '0');
        } else if (c == '(') {
            oldDone[size] = done;
            oldSum[size] = sum;
            size++;
            done = 1;
            sum = 0;
        } else {
            sum = (sum + number) % mod;
            number = 0;
            if (c == '*') {
                done = done * sum % mod;
                sum = 0;
            }
            if (c == ')') {
                size--;
                sum = (oldSum[size] + done * sum) % mod;
                done = oldDone[size];
            }
        }
    }
    return (int) (done * ((sum + number) % mod) % mod);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StrangeResult(string task) {
        int n = task.Length, size = 0;
        long mod = 1000000007;
        long[] oldDone = new long[n], oldSum = new long[n];
        long done = 1, sum = 0, number = 0;
        for (int i = 0; i < n; i++) {
            char c = task[i];
            if (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
            } else if (c == '(') {
                oldDone[size] = done;
                oldSum[size] = sum;
                size++;
                done = 1;
                sum = 0;
            } else {
                sum = (sum + number) % mod;
                number = 0;
                if (c == '*') {
                    done = done * sum % mod;
                    sum = 0;
                }
                if (c == ')') {
                    size--;
                    sum = (oldSum[size] + done * sum) % mod;
                    done = oldDone[size];
                }
            }
        }
        return (int) (done * ((sum + number) % mod) % mod);
    }
}
`,c:`int strangeResult(char* task) {
    int n = (int) strlen(task), size = 0;
    long long mod = 1000000007;
    long long* oldDone = calloc(n, sizeof(long long));
    long long* oldSum = calloc(n, sizeof(long long));
    long long done = 1, sum = 0, number = 0;
    for (int i = 0; i < n; i++) {
        char c = task[i];
        if (c >= '0' && c <= '9') {
            number = number * 10 + (c - '0');
        } else if (c == '(') {
            oldDone[size] = done;
            oldSum[size] = sum;
            size++;
            done = 1;
            sum = 0;
        } else {
            sum = (sum + number) % mod;
            number = 0;
            if (c == '*') {
                done = done * sum % mod;
                sum = 0;
            }
            if (c == ')') {
                size--;
                sum = (oldSum[size] + done * sum) % mod;
                done = oldDone[size];
            }
        }
    }
    return (int) (done * ((sum + number) % mod) % mod);
}
`}},n2086:{question:"A trail is `distance` kilometres long, and you want to finish it in at most `days` days. You always walk whole kilometres. You are tired after each day, so each day you walk `less` kilometres less than on the day before. When this number falls below 0, you don’t walk any more.\nReturn the smallest number of kilometres for the first day that is enough.",limits:`- 1 <= distance, days <= 1,000,000,000
- 0 <= less <= 1,000,000,000`,note:`With 9 kilometres on the first day, you walk 9 + 7 + 5 = 21. With 8, you walk only 8 + 6 + 4 = 18.`,hints:[`If you know the first day, can you calculate the whole way? And if you start with more, does it become shorter?`,`More on the first day always gives at least as much in total. So you can use binary search on the first day.`,`For the sum, don’t go through all the days. First find out on how many days you really walk, and then use the formula for a sum with equal steps.`],solution:"If you walk more on the first day, you walk at least as much on every day. So the total grows with the first day, and binary search finds the smallest one that is enough. It lies between 1 and `distance`. For a first day of x kilometres, we need the total. The days have x, x - less, x - 2 × less and so on. If `less` is 0, you walk x on all days. Otherwise, you walk on at most x / less + 1 days, and on at most `days` days. Let w be the smaller number. Then the total is w × x - less × w × (w - 1) / 2. Going through the days one by one would take a billion steps, but the formula takes O(1). So the time is O(log distance), and the memory is O(1). The numbers in the formula can become as large as 10^18, so use 64 bits.",tests:{sig:`int firstDay(int distance, int days, int less)`,tests:[[[20,3,2],`9`],[[5,10,4],`5`],[[11,1,2],`11`],[[10,3,1],`5`],[[20,5,0],`4`],[[25,5,3],`11`],[[84,4,4],`27`],[[93,2,0],`47`],[[112,7,3],`25`],[[149,6,0],`25`],[[43,7,0],`7`]],seed:1086,speed:`79999`},answers:{java:`import java.util.*;

class Solution {
    static int firstDay(int distance, int days, int less) {
        int lo = 1, hi = distance;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (total(mid, days, less) >= distance) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static long total(long first, long days, long less) {
        long walked = days;
        if (less > 0) walked = Math.min(days, first / less + 1);
        return walked * first - less * (walked * (walked - 1) / 2);
    }
}
`,pseudo:`function firstDay(distance, days, less)
    lo = 1
    hi = distance
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if total(mid, days, less) >= distance
            hi = mid
        else
            lo = mid + 1
    return lo

function total(first, days, less)
    walked = days
    if less > 0
        walked = min(days, floor(first / less) + 1)
    return walked * first - less * floor(walked * (walked - 1) / 2)`,python:`from prelude import *


def first_day(distance, days, less):
    lo = 1
    hi = distance
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if total(mid, days, less) >= distance:
            hi = mid
        else:
            lo = mid + 1
    return lo


def total(first, days, less):
    walked = days
    if less > 0:
        walked = min(days, (first // less) + 1)
    return walked * first - less * (walked * (walked - 1) // 2)
`,cpp:`long long total(long long first, long long days, long long less) {
    long long walked = days;
    if (less > 0) walked = min(days, first / less + 1);
    return walked * first - less * (walked * (walked - 1) / 2);
}

int firstDay(int distance, int days, int less) {
    int lo = 1, hi = distance;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (total(mid, days, less) >= distance) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstDay(int distance, int days, int less) {
        int lo = 1, hi = distance;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (Total(mid, days, less) >= distance) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static long Total(long first, long days, long less) {
        long walked = days;
        if (less > 0) walked = Math.Min(days, first / less + 1);
        return walked * first - less * (walked * (walked - 1) / 2);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long total(long long first, long long days, long long less) {
    long long walked = days;
    if (less > 0) walked = min(days, first / less + 1);
    return walked * first - less * (walked * (walked - 1) / 2);
}

int firstDay(int distance, int days, int less) {
    int lo = 1, hi = distance;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (total(mid, days, less) >= distance) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n2087:{question:"In the binary tree `root`, a fire starts at the same moment in all leaves, which are the nodes without children. In each minute, the fire goes from each burning node to its children and to its parent.\nReturn after how many minutes the whole tree is burning.",limits:`- 1 to 50,000 nodes`,note:`The leaves are the nodes 4 and 7. From 4, the fire reaches 2 after 1 minute and the root after 2 minutes. On the other side, it goes from 7 to 6, 5 and 3 in 3 minutes. At this moment, the fire from the root arrives at 3 too.`,hints:[`When does a node begin to burn? Which leaf is important for it?`,`The nearest leaf. It can lie below the node, but it can also lie somewhere else, over the parent.`,`Two walks: first from the bottom to the top, for the nearest leaf below each node. Then from the top to the bottom, where each node also gets the best way over its parent.`],solution:`A node begins to burn after as many minutes as the way to its nearest leaf is long. The answer is the largest of these numbers. The nearest leaf can lie below the node or outside of its part, and then the way goes over the parent. First walk from the bottom to the top. A leaf gets 0, and any other node gets 1 + the smaller number of its children. We store this number in the node itself, because the old values are not needed. Then walk from the top to the bottom. The number of the parent is now already final, so the node takes the smaller one of its own number and 1 + the number of the parent. Could the way over the parent come back into the same part? Then it is longer than the direct way, so it does no harm. Each walk visits each node once, so the time is O(n), and the memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int allBurning(TreeNode root)`,tests:[[[[`1`,`2`,`3`,`4`,`null`,`null`,`5`,`null`,`null`,`6`,`null`,`7`]],`3`],[[[`1`]],`0`],[[[`3`,`2`]],`1`],[[[`2`,`null`,`3`,`2`,`1`,`null`,`3`,`3`]],`3`],[[[`2`,`3`,`2`,`3`,`2`,`null`,`null`,`1`,`2`,`3`,`4`,`4`]],`2`],[[[`1`,`null`,`2`,`null`,`1`,`1`,`2`,`2`,`4`,`2`,`null`,`5`,`2`,`5`,`null`,`5`]],`5`],[[[`2`,`5`,`null`,`5`,`1`,`null`,`4`,`6`,`3`,`4`,`null`,`null`,`6`,`4`,`1`,`4`,`null`,`3`,`3`,`6`,`6`]],`4`],[[`8.null.4.4.4.5.null.null.7.2.4.1.6.5.null.2.null.null.3.7.null.5.6.3.3.3.5`.split(`.`)],`5`],[[`7.null.3.9.3.10.3.9.6.6.4.6.null.5.6.6.7.10.8.4.null.5.4.null.null.null.4.2.3.3`.split(`.`)],`4`],[[`6.null.5.3.12.5.null.6.10.null.null.12.8.8.6.1.null.null.null.null.5.9.null.9.null.null.8.6.null.9.2.null.null.1.null.5.7.9.8.4.4.null.12.12`.split(`.`)],`4`],[[`13.null.10.12.11.9.7.null.1.6.15.15.5.6.3.15.13.13.6.13.8.15.8.2.13.3.null.10.8.7.5.3.null.null.null.null.2.1.4`.split(`.`)],`5`]],seed:1087,speed:`9`},answers:{java:`import java.util.*;

class Solution {
    static int allBurning(TreeNode root) {
        up(root);
        return down(root, 1000000);
    }

    static int up(TreeNode node) {
        if (node == null) return 1000000;
        if (node.left == null && node.right == null) {
            node.val = 0;
            return 0;
        }
        int a = up(node.left), b = up(node.right);
        node.val = Math.min(a, b) + 1;
        return node.val;
    }

    static int down(TreeNode node, int parent) {
        if (node == null) return 0;
        node.val = Math.min(node.val, parent + 1);
        int a = down(node.left, node.val), b = down(node.right, node.val);
        return Math.max(node.val, Math.max(a, b));
    }
}
`,pseudo:`function allBurning(root)
    up(root)
    return down(root, 1000000)

function up(node)
    if node is none
        return 1000000
    if node.left is none and node.right is none
        node.val = 0
        return 0
    a = up(node.left)
    b = up(node.right)
    node.val = min(a, b) + 1
    return node.val

function down(node, parent)
    if node is none
        return 0
    node.val = min(node.val, parent + 1)
    a = down(node.left, node.val)
    b = down(node.right, node.val)
    return max(node.val, max(a, b))`,python:`from prelude import *


def all_burning(root):
    up(root)
    return down(root, 1000000)


def up(node):
    if node is None:
        return 1000000
    if node.left is None and node.right is None:
        node.val = 0
        return 0
    a = up(node.left)
    b = up(node.right)
    node.val = min(a, b) + 1
    return node.val


def down(node, parent):
    if node is None:
        return 0
    node.val = min(node.val, parent + 1)
    a = down(node.left, node.val)
    b = down(node.right, node.val)
    return max(node.val, max(a, b))
`,cpp:`int up(TreeNode* node) {
    if (node == nullptr) return 1000000;
    if (node->left == nullptr && node->right == nullptr) {
        node->val = 0;
        return 0;
    }
    int a = up(node->left), b = up(node->right);
    node->val = min(a, b) + 1;
    return node->val;
}

int down(TreeNode* node, int parent) {
    if (node == nullptr) return 0;
    node->val = min<int>(node->val, parent + 1);
    int a = down(node->left, node->val), b = down(node->right, node->val);
    return max<int>(node->val, max(a, b));
}

int allBurning(TreeNode* root) {
    up(root);
    return down(root, 1000000);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int AllBurning(TreeNode root) {
        Up(root);
        return Down(root, 1000000);
    }

    static int Up(TreeNode node) {
        if (node == null) return 1000000;
        if (node.left == null && node.right == null) {
            node.val = 0;
            return 0;
        }
        int a = Up(node.left), b = Up(node.right);
        node.val = Math.Min(a, b) + 1;
        return node.val;
    }

    static int Down(TreeNode node, int parent) {
        if (node == null) return 0;
        node.val = Math.Min(node.val, parent + 1);
        int a = Down(node.left, node.val), b = Down(node.right, node.val);
        return Math.Max(node.val, Math.Max(a, b));
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

static int up(struct TreeNode* node) {
    if (node == NULL) return 1000000;
    if (node->left == NULL && node->right == NULL) {
        node->val = 0;
        return 0;
    }
    int a = up(node->left), b = up(node->right);
    node->val = min(a, b) + 1;
    return node->val;
}

static int down(struct TreeNode* node, int parent) {
    if (node == NULL) return 0;
    node->val = min(node->val, parent + 1);
    int a = down(node->left, node->val), b = down(node->right, node->val);
    return max(node->val, max(a, b));
}

int allBurning(struct TreeNode* root) {
    up(root);
    return down(root, 1000000);
}
`}},n2088:{question:`In a garden, the wind blows on each field in a fixed direction: 0 is up, 1 is right, 2 is down and 3 is left. A leaf that lies on a field moves one field in this direction, and then on and on. Some leaves are blown out of the garden. Others turn in a circle forever.
Return the number of fields from which a leaf leaves the garden.`,limits:`- 1 to 300 rows and 1 to 300 columns`,note:`The four fields at the top left form a circle, and the field at the top right leads into it. From all other fields, the leaf leaves the garden.`,hints:[`Follow a leaf from one field. When do you know what happens to it?`,`If it leaves the garden, all fields on its way are good. If it comes to a field of the same way again, all of them are bad. How can later leaves use this?`,`Think backwards: begin outside of the garden. Which fields lead out directly? And which fields lead to these?`],solution:`Following each leaf alone can take very long, because the ways are shared. It is easier to think backwards. A field is good if the wind blows out of the garden there, or if it blows to a good field. So begin with all fields where the wind blows directly out, and put them into a queue. Take a field out, look at its four neighbours, and check whether their wind blows to this field. If so, they are good too, and they go into the queue. A field has only one direction, so it is found at most once. Fields in a circle are never found, because nothing leads from them to the outside. The number of fields that went into the queue is the answer. The time is O(rows × columns), and so is the memory.`,tests:{sig:`int leavingFields(int[][] wind)`,tests:[[[[[1,2,3],[0,3,1],[1,1,0]]],`4`],[[[[1,3]]],`0`],[[[[0,3,2],[3,1,2],[2,3,0],[2,0,0]]],`7`],[[[[3,3,1,2,2],[3,0,3,3,3],[1,3,2,1,0],[1,1,2,3,1]]],`18`],[[[[0,3,1,3],[2,0,3,3],[1,2,2,3]]],`10`],[[[[1,2,2,0,3],[1,2,0,1,2],[1,3,3,0,1]]],`6`],[[[[2,3,0,0,3],[0,3,0,3,2],[3,0,0,2,2],[0,2,2,0,0]]],`10`],[[[[3,1,2]]],`3`],[[[[1,3,1,1,0]]],`3`],[[[[3,3,0,3],[2,0,0,3]]],`8`],[[[[2,2,0,1]]],`4`]],seed:1088,speed:`1249`},answers:{java:`import java.util.*;

class Solution {
    static int leavingFields(int[][] wind) {
        int rows = wind.length, cols = wind[0].length, tail = 0;
        int[] queue = new int[rows * cols];
        int[] dr = {-1, 0, 1, 0}, dc = {0, 1, 0, -1};
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int y = r + dr[wind[r][c]], x = c + dc[wind[r][c]];
                if (y < 0 || x < 0 || y >= rows || x >= cols) {
                    queue[tail] = r * cols + c;
                    tail++;
                }
            }
        }
        int head = 0;
        while (head < tail) {
            int r = queue[head] / cols, c = queue[head] % cols;
            head++;
            for (int d = 0; d < 4; d++) {
                int y = r - dr[d], x = c - dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                if (wind[y][x] == d) {
                    queue[tail] = y * cols + x;
                    tail++;
                }
            }
        }
        return tail;
    }
}
`,pseudo:`function leavingFields(wind)
    rows = length(wind)
    cols = length(wind[0])
    tail = 0
    queue = new array of rows * cols times 0
    dr = [-1, 0, 1, 0]
    dc = [0, 1, 0, -1]
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            y = r + dr[wind[r][c]]
            x = c + dc[wind[r][c]]
            if y < 0 or x < 0 or y >= rows or x >= cols
                queue[tail] = r * cols + c
                tail = tail + 1
    head = 0
    while head < tail
        r = floor(queue[head] / cols)
        c = queue[head] % cols
        head = head + 1
        for d from 0 to 3
            y = r - dr[d]
            x = c - dc[d]
            if y < 0 or x < 0 or y >= rows or x >= cols
                continue
            if wind[y][x] == d
                queue[tail] = y * cols + x
                tail = tail + 1
    return tail`,python:`from prelude import *


def leaving_fields(wind):
    rows = len(wind)
    cols = len(wind[0])
    tail = 0
    queue = [0] * (rows * cols)
    dr = [-1, 0, 1, 0]
    dc = [0, 1, 0, -1]
    for r in range(rows):
        for c in range(cols):
            y = r + dr[wind[r][c]]
            x = c + dc[wind[r][c]]
            if y < 0 or x < 0 or y >= rows or x >= cols:
                queue[tail] = r * cols + c
                tail += 1
    head = 0
    while head < tail:
        r = queue[head] // cols
        c = queue[head] % cols
        head += 1
        for d in range(4):
            y = r - dr[d]
            x = c - dc[d]
            if y < 0 or x < 0 or y >= rows or x >= cols:
                continue
            if wind[y][x] == d:
                queue[tail] = y * cols + x
                tail += 1
    return tail
`,cpp:`int leavingFields(vector<vector<int>>& wind) {
    int rows = (int) wind.size(), cols = (int) wind[0].size(), tail = 0;
    vector<int> queue(rows * cols);
    vector<int> dr = {-1, 0, 1, 0}, dc = {0, 1, 0, -1};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int y = r + dr[wind[r][c]], x = c + dc[wind[r][c]];
            if (y < 0 || x < 0 || y >= rows || x >= cols) {
                queue[tail] = r * cols + c;
                tail++;
            }
        }
    }
    int head = 0;
    while (head < tail) {
        int r = queue[head] / cols, c = queue[head] % cols;
        head++;
        for (int d = 0; d < 4; d++) {
            int y = r - dr[d], x = c - dc[d];
            if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
            if (wind[y][x] == d) {
                queue[tail] = y * cols + x;
                tail++;
            }
        }
    }
    return tail;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeavingFields(int[][] wind) {
        int rows = wind.Length, cols = wind[0].Length, tail = 0;
        int[] queue = new int[rows * cols];
        int[] dr = {-1, 0, 1, 0}, dc = {0, 1, 0, -1};
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int y = r + dr[wind[r][c]], x = c + dc[wind[r][c]];
                if (y < 0 || x < 0 || y >= rows || x >= cols) {
                    queue[tail] = r * cols + c;
                    tail++;
                }
            }
        }
        int head = 0;
        while (head < tail) {
            int r = queue[head] / cols, c = queue[head] % cols;
            head++;
            for (int d = 0; d < 4; d++) {
                int y = r - dr[d], x = c - dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                if (wind[y][x] == d) {
                    queue[tail] = y * cols + x;
                    tail++;
                }
            }
        }
        return tail;
    }
}
`,c:`int leavingFields(int** wind, int windSize, int* windColSize) {
    int rows = windSize, cols = windColSize[0], tail = 0;
    int* queue = calloc(rows * cols, sizeof(int));
    int dr[] = {-1, 0, 1, 0};
    int dc[] = {0, 1, 0, -1};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int y = r + dr[wind[r][c]], x = c + dc[wind[r][c]];
            if (y < 0 || x < 0 || y >= rows || x >= cols) {
                queue[tail] = r * cols + c;
                tail++;
            }
        }
    }
    int head = 0;
    while (head < tail) {
        int r = queue[head] / cols, c = queue[head] % cols;
        head++;
        for (int d = 0; d < 4; d++) {
            int y = r - dr[d], x = c - dc[d];
            if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
            if (wind[y][x] == d) {
                queue[tail] = y * cols + x;
                tail++;
            }
        }
    }
    return tail;
}
`}},n2089:{question:`Tom wrote the word \`typed\`, but he wanted to write the word \`wanted\`. One mistake is one of these:
- He left out a letter.
- He wrote a letter too much.
- He wrote a wrong letter instead of the right one.
- He wrote two neighbouring letters in the wrong order. Nothing else happens to these two letters.
Return the smallest number of mistakes that explains what he typed.`,limits:`- 1 to 1,000 small letters in each word`,note:`Only one pair of letters is in the wrong order. For the second word, he wrote br instead of m, which are two mistakes, and he mixed up h and t.`,hints:[`Compare only the beginnings of the two words: the first i letters of one, and the first j letters of the other. Which mistakes can be the last one?`,`Three of them look at the neighbours in the table: up, left and diagonal. The fourth one uses two letters of each word.`,`If the last two letters are the same but in the other order, you can come from the field two rows up and two columns to the left, with one mistake.`],solution:`Let cost[i][j] be the smallest number of mistakes between the first i letters of the typed word and the first j letters of the wanted word. Look at the end of both beginnings. If a letter was written too much, we come from cost[i - 1][j], and if one was left out, from cost[i][j - 1]. If the last letters belong together, we come from cost[i - 1][j - 1], with one mistake if they differ. All three are the normal edit distance. The new case: if the last two typed letters are the last two wanted letters in the other order, we can come from cost[i - 2][j - 2] with one mistake. Take the smallest value. The first row and the first column are simple: against an empty word, each letter is one mistake. For words with n and m letters, the time and the memory are O(n × m). Because we look two rows back, three rows would be enough to save memory.`,tests:{sig:`int mistakes(String typed, String wanted)`,tests:[[[`form`,`from`],`1`],[[`brohter`,`mother`],`3`],[[`abbbccc`,`aab`],`5`],[[`c`,`aca`],`2`],[[`cb`,`acabaab`],`5`],[[`bc`,`bcac`],`2`],[[`b`,`baccb`],`4`],[[`bbcbcb`,`bcbccb`],`2`],[[`bacc`,`aaba`],`3`],[[`bab`,`acbbac`],`4`],[[`acbaccb`,`cba`],`4`]],seed:1089,speed:`507`},answers:{java:`import java.util.*;

class Solution {
    static int mistakes(String typed, String wanted) {
        int n = typed.length(), m = wanted.length();
        int[][] cost = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                if (i == 0 || j == 0) {
                    cost[i][j] = i + j;
                    continue;
                }
                int best = Math.min(cost[i - 1][j], cost[i][j - 1]) + 1;
                int same = cost[i - 1][j - 1];
                if (typed.charAt(i - 1) != wanted.charAt(j - 1)) same++;
                best = Math.min(best, same);
                if (i > 1 && j > 1 && typed.charAt(i - 1) == wanted.charAt(j - 2) && typed.charAt(i - 2) == wanted.charAt(j - 1)) {
                    best = Math.min(best, cost[i - 2][j - 2] + 1);
                }
                cost[i][j] = best;
            }
        }
        return cost[n][m];
    }
}
`,pseudo:`function mistakes(typed, wanted)
    n = length(typed)
    m = length(wanted)
    cost = new table of n + 1 by m + 1, all 0
    for i from 0 to n
        for j from 0 to m
            if i == 0 or j == 0
                cost[i][j] = i + j
                continue
            best = min(cost[i - 1][j], cost[i][j - 1]) + 1
            same = cost[i - 1][j - 1]
            if typed[i - 1] != wanted[j - 1]
                same = same + 1
            best = min(best, same)
            if i > 1 and j > 1 and typed[i - 1] == wanted[j - 2] and typed[i - 2] == wanted[j - 1]
                best = min(best, cost[i - 2][j - 2] + 1)
            cost[i][j] = best
    return cost[n][m]`,python:`from prelude import *


def mistakes(typed, wanted):
    n = len(typed)
    m = len(wanted)
    cost = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        for j in range(m + 1):
            if i == 0 or j == 0:
                cost[i][j] = i + j
                continue
            best = min(cost[i - 1][j], cost[i][j - 1]) + 1
            same = cost[i - 1][j - 1]
            if typed[i - 1] != wanted[j - 1]:
                same += 1
            best = min(best, same)
            if i > 1 and j > 1 and typed[i - 1] == wanted[j - 2] and typed[i - 2] == wanted[j - 1]:
                best = min(best, cost[i - 2][j - 2] + 1)
            cost[i][j] = best
    return cost[n][m]
`,cpp:`int mistakes(string typed, string wanted) {
    int n = (int) typed.size(), m = (int) wanted.size();
    vector<vector<int>> cost(n + 1, vector<int>(m + 1));
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 || j == 0) {
                cost[i][j] = i + j;
                continue;
            }
            int best = min(cost[i - 1][j], cost[i][j - 1]) + 1;
            int same = cost[i - 1][j - 1];
            if (typed[i - 1] != wanted[j - 1]) same++;
            best = min(best, same);
            if (i > 1 && j > 1 && typed[i - 1] == wanted[j - 2] && typed[i - 2] == wanted[j - 1]) {
                best = min(best, cost[i - 2][j - 2] + 1);
            }
            cost[i][j] = best;
        }
    }
    return cost[n][m];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Mistakes(string typed, string wanted) {
        int n = typed.Length, m = wanted.Length;
        int[][] cost = Enumerable.Range(0, n + 1).Select(_ => new int[m + 1]).ToArray();
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                if (i == 0 || j == 0) {
                    cost[i][j] = i + j;
                    continue;
                }
                int best = Math.Min(cost[i - 1][j], cost[i][j - 1]) + 1;
                int same = cost[i - 1][j - 1];
                if (typed[i - 1] != wanted[j - 1]) same++;
                best = Math.Min(best, same);
                if (i > 1 && j > 1 && typed[i - 1] == wanted[j - 2] && typed[i - 2] == wanted[j - 1]) {
                    best = Math.Min(best, cost[i - 2][j - 2] + 1);
                }
                cost[i][j] = best;
            }
        }
        return cost[n][m];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int mistakes(char* typed, char* wanted) {
    int n = (int) strlen(typed), m = (int) strlen(wanted);
    int** cost = grid_int(n + 1, m + 1);
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 || j == 0) {
                cost[i][j] = i + j;
                continue;
            }
            int best = min(cost[i - 1][j], cost[i][j - 1]) + 1;
            int same = cost[i - 1][j - 1];
            if (typed[i - 1] != wanted[j - 1]) same++;
            best = min(best, same);
            if (i > 1 && j > 1 && typed[i - 1] == wanted[j - 2] && typed[i - 2] == wanted[j - 1]) {
                best = min(best, cost[i - 2][j - 2] + 1);
            }
            cost[i][j] = best;
        }
    }
    return cost[n][m];
}
`}},n2090:JSON.parse('{"question":"A street musician writes down the money of each day in `money`. For each stretch of `w` days in a row, the musician wants to know the sum of the `k` best days in it.\\nReturn a list with these sums, for all stretches from left to right.","limits":"- 1 to 50,000 days\\n- 1 <= k <= w <= number of days\\n- 0 <= money[i] <= 10,000","note":"In 5 1 8 3, the best two days are 5 and 8. In 1 8 3 9, they are 8 and 9, and in 8 3 9 2 too.","hints":["When the stretch moves by one day, one day comes in and one goes out. What changes among the k best days?","At most one day changes its group. So divide the days into two groups: the k best ones and the rest. Which day of each group do you need quickly?","The worst day of the best group, and the best day of the rest. Use two heaps, and remove days that are too old only when they come to the top."],"solution":"Keep the days of the stretch in two groups: the k best days, with their sum, and the rest. When a day leaves or comes, only one or two days change their group. We need the worst one of the best days, and the best one of the rest. So use two heaps: one with the smallest value on top, and one with the largest. A day that is too old lies somewhere in the middle of a heap, and we leave it there. A list `group` remembers for each day where it belongs now: 1 for best, 2 for the rest, 0 for gone. If the top of a heap doesn’t belong to this heap any more, throw it away. For each step: the new day goes into the best group, and the old day leaves its group. If the best group is too large, move its worst day to the rest. If it is too small, move the best day of the rest up. To be safe, always move the new day through both groups, so that no day of the rest is better than a best day. Each day causes only a few heap steps, so the time is O(n log n), and the memory is O(n).","tests":{"sig":"int[] bestDays(int[] money, int w, int k)","tests":[[[[5,1,8,3,9,2],4,2],"[13,17,17]"],[[[4,4],1,1],"[4,4]"],[[[2],1,1],"[2]"],[[[1,0,0],1,1],"[1,0,0]"],[[[4,3,0,0,0],3,2],"[7,3,0]"],[[[3,2,0,3,2,1],1,1],"[3,2,0,3,2,1]"],[[[5,5,1,4,6,1,4,4],4,2],"[10,11,10,10,10]"],[[[5,4,8,2,1,7,4,5,2,0],8,8],"[36,33,29]"],[[[6,2,6,10,1,5,5,2,2,4,6,0],11,4],"[28,27]"],[[[7,9,4,2,5,9,9,6,1,11,11,8,8,6],1,1],"[7,9,4,2,5,9,9,6,1,11,11,8,8,6]"],[[[11,11,11,10,0,3,9,10,0,6,2,3,11,8,6,10],12,2],"[22,22,22,21,21]"]],"seed":1090,"speed":"#376009:730ca9d0"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] bestDays(int[] money, int w, int k) {\\n        int n = money.length, sum = 0, size = 0;\\n        int[] group = new int[n], result = new int[n - w + 1];\\n        PriorityQueue<Long> best = new PriorityQueue<>(), rest = new PriorityQueue<>();\\n        for (int i = 0; i < n; i++) {\\n            if (i >= w) {\\n                if (group[i - w] == 1) {\\n                    sum -= money[i - w];\\n                    size--;\\n                }\\n                group[i - w] = 0;\\n            }\\n            long key = (long) money[i] * n + i;\\n            best.offer(key);\\n            group[i] = 1;\\n            sum += money[i];\\n            size++;\\n            clean(best, group, n, 1);\\n            long low = best.poll();\\n            int day = (int) (low % n);\\n            group[day] = 2;\\n            sum -= money[day];\\n            size--;\\n            rest.offer((long) (10000 - money[day]) * n + day);\\n            while (size < k && size <= i) {\\n                clean(rest, group, n, 2);\\n                if (rest.isEmpty()) break;\\n                low = rest.poll();\\n                day = (int) (low % n);\\n                group[day] = 1;\\n                sum += money[day];\\n                size++;\\n                best.offer((long) money[day] * n + day);\\n            }\\n            if (i >= w - 1) result[i - w + 1] = sum;\\n        }\\n        return result;\\n    }\\n\\n    static void clean(PriorityQueue<Long> heap, int[] group, int n, int mine) {\\n        while (!heap.isEmpty() && group[(int) (heap.peek() % n)] != mine) {\\n            long gone = heap.poll();\\n        }\\n    }\\n}\\n","pseudo":"function bestDays(money, w, k)\\n    n = length(money)\\n    sum = 0\\n    size = 0\\n    group = new array of n times 0\\n    result = new array of n - w + 1 times 0\\n    best = new min-heap\\n    rest = new min-heap\\n    for i from 0 to n - 1\\n        if i >= w\\n            if group[i - w] == 1\\n                sum = sum - money[i - w]\\n                size = size - 1\\n            group[i - w] = 0\\n        key = money[i] * n + i\\n        best.add(key)\\n        group[i] = 1\\n        sum = sum + money[i]\\n        size = size + 1\\n        clean(best, group, n, 1)\\n        low = best.pop()\\n        day = low % n\\n        group[day] = 2\\n        sum = sum - money[day]\\n        size = size - 1\\n        rest.add((10000 - money[day]) * n + day)\\n        while size < k and size <= i\\n            clean(rest, group, n, 2)\\n            if rest is empty\\n                break\\n            low = rest.pop()\\n            day = low % n\\n            group[day] = 1\\n            sum = sum + money[day]\\n            size = size + 1\\n            best.add(money[day] * n + day)\\n        if i >= w - 1\\n            result[i - w + 1] = sum\\n    return result\\n\\nfunction clean(heap, group, n, mine)\\n    while heap is not empty and group[heap.top() % n] != mine\\n        gone = heap.pop()","python":"from prelude import *\\n\\n\\ndef best_days(money, w, k):\\n    n = len(money)\\n    total = 0\\n    size = 0\\n    group = [0] * n\\n    result = [0] * (n - w + 1)\\n    best = []\\n    rest = []\\n    for i in range(n):\\n        if i >= w:\\n            if group[i - w] == 1:\\n                total -= money[i - w]\\n                size -= 1\\n            group[i - w] = 0\\n        key = money[i] * n + i\\n        heappush(best, key)\\n        group[i] = 1\\n        total += money[i]\\n        size += 1\\n        clean(best, group, n, 1)\\n        low = heappop(best)\\n        day = low % n\\n        group[day] = 2\\n        total -= money[day]\\n        size -= 1\\n        heappush(rest, (10000 - money[day]) * n + day)\\n        while size < k and size <= i:\\n            clean(rest, group, n, 2)\\n            if not rest:\\n                break\\n            low = heappop(rest)\\n            day = low % n\\n            group[day] = 1\\n            total += money[day]\\n            size += 1\\n            heappush(best, money[day] * n + day)\\n        if i >= w - 1:\\n            result[i - w + 1] = total\\n    return result\\n\\n\\ndef clean(heap, group, n, mine):\\n    while heap and group[heap[0] % n] != mine:\\n        gone = heappop(heap)\\n","cpp":"void clean(priority_queue<long long, vector<long long>, greater<long long>>& heap, vector<int>& group, int n, int mine) {\\n    while (!heap.empty() && group[(int) (heap.top() % n)] != mine) {\\n        long long gone = heap.top();\\n        heap.pop();\\n    }\\n}\\n\\nvector<int> bestDays(vector<int>& money, int w, int k) {\\n    int n = (int) money.size(), sum = 0, size = 0;\\n    vector<int> group(n), result(n - w + 1);\\n    priority_queue<long long, vector<long long>, greater<long long>> best, rest;\\n    for (int i = 0; i < n; i++) {\\n        if (i >= w) {\\n            if (group[i - w] == 1) {\\n                sum -= money[i - w];\\n                size--;\\n            }\\n            group[i - w] = 0;\\n        }\\n        long long key = (long long) money[i] * n + i;\\n        best.push(key);\\n        group[i] = 1;\\n        sum += money[i];\\n        size++;\\n        clean(best, group, n, 1);\\n        long long low = best.top();\\n        best.pop();\\n        int day = (int) (low % n);\\n        group[day] = 2;\\n        sum -= money[day];\\n        size--;\\n        rest.push((long long) (10000 - money[day]) * n + day);\\n        while (size < k && size <= i) {\\n            clean(rest, group, n, 2);\\n            if (rest.empty()) break;\\n            low = rest.top();\\n            rest.pop();\\n            day = (int) (low % n);\\n            group[day] = 1;\\n            sum += money[day];\\n            size++;\\n            best.push((long long) money[day] * n + day);\\n        }\\n        if (i >= w - 1) result[i - w + 1] = sum;\\n    }\\n    return result;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] BestDays(int[] money, int w, int k) {\\n        int n = money.Length, sum = 0, size = 0;\\n        int[] group = new int[n], result = new int[n - w + 1];\\n        Heap best = new Heap(), rest = new Heap();\\n        for (int i = 0; i < n; i++) {\\n            if (i >= w) {\\n                if (group[i - w] == 1) {\\n                    sum -= money[i - w];\\n                    size--;\\n                }\\n                group[i - w] = 0;\\n            }\\n            long key = (long) money[i] * n + i;\\n            best.Add(key);\\n            group[i] = 1;\\n            sum += money[i];\\n            size++;\\n            Clean(best, group, n, 1);\\n            long low = best.Pop()[0];\\n            int day = (int) (low % n);\\n            group[day] = 2;\\n            sum -= money[day];\\n            size--;\\n            rest.Add((long) (10000 - money[day]) * n + day);\\n            while (size < k && size <= i) {\\n                Clean(rest, group, n, 2);\\n                if (rest.Count == 0) break;\\n                low = rest.Pop()[0];\\n                day = (int) (low % n);\\n                group[day] = 1;\\n                sum += money[day];\\n                size++;\\n                best.Add((long) money[day] * n + day);\\n            }\\n            if (i >= w - 1) result[i - w + 1] = sum;\\n        }\\n        return result;\\n    }\\n\\n    static void Clean(Heap heap, int[] group, int n, int mine) {\\n        while (heap.Count > 0 && group[(int) (heap.Top()[0] % n)] != mine) {\\n            long gone = heap.Pop()[0];\\n        }\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nstatic void clean(Heap heap, int* group, int n, int mine) {\\n    while (heap.size > 0 && group[(int) (heap.data[0].key % n)] != mine) {\\n        long long gone = heap_pop(&heap).key;\\n    }\\n}\\n\\nint* bestDays(int* money, int moneySize, int w, int k, int* returnSize) {\\n    int n = moneySize, sum = 0, size = 0;\\n    int* group = calloc(n, sizeof(int));\\n    int* result = calloc(n - w + 1, sizeof(int));\\n    Heap best = {0}, rest = {0};\\n    for (int i = 0; i < n; i++) {\\n        if (i >= w) {\\n            if (group[i - w] == 1) {\\n                sum -= money[i - w];\\n                size--;\\n            }\\n            group[i - w] = 0;\\n        }\\n        long long key = (long long) money[i] * n + i;\\n        heap_add(&best, key, 0, 0);\\n        group[i] = 1;\\n        sum += money[i];\\n        size++;\\n        clean(best, group, n, 1);\\n        long long low = heap_pop(&best).key;\\n        int day = (int) (low % n);\\n        group[day] = 2;\\n        sum -= money[day];\\n        size--;\\n        heap_add(&rest, (long long) (10000 - money[day]) * n + day, 0, 0);\\n        while (size < k && size <= i) {\\n            clean(rest, group, n, 2);\\n            if (rest.size == 0) break;\\n            low = heap_pop(&rest).key;\\n            day = (int) (low % n);\\n            group[day] = 1;\\n            sum += money[day];\\n            size++;\\n            heap_add(&best, (long long) money[day] * n + day, 0, 0);\\n        }\\n        if (i >= w - 1) result[i - w + 1] = sum;\\n    }\\n    *returnSize = n - w + 1;\\n    return result;\\n}\\n"}}')};export{e as default};