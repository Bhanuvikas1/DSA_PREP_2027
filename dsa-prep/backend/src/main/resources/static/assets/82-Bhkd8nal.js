var e={n1821:{question:`In a box lie many gloves. Each one has a number. The left glove of a pair has an even number, and the right one has the next number: 0 and 1 are a pair, 2 and 3 are a pair, 4 and 5 are a pair, and so on. All numbers in the box are different. Exactly one glove has no partner.
Return the number of this glove. Use only a few variables, and no list and no set.`,limits:`- 1 to 100,000 gloves (always an odd number of them)
- 0 <= gloves[i] <= 1,000,000`,note:`6 and 7 are a pair, and 2 and 3 too. The 9 has no partner, because the 8 is missing.`,hints:[`What is the difference between the two numbers of a pair, if you write them with bits?`,`Only the last bit. So the XOR of a pair is always 1.`,`XOR all numbers. What is left is the lonely glove, but maybe its last bit is wrong. How many pairs were there?`],solution:`The two numbers of a pair are different only in the last bit. So their XOR is 1. If we XOR all gloves, each pair gives a 1, and the lonely glove gives its own number. Two ones cancel each other. So with an even number of pairs, we get the number itself. With an odd number of pairs, one 1 is left, and its last bit is turned. We know the number of pairs: (n - 1) / 2. If it is odd, XOR with 1 again. Time O(n), memory O(1).`,tests:{sig:`int lonelyGlove(int[] gloves)`,tests:[[[[6,3,9,2,7]],`9`],[[[4]],`4`],[[[7,6,11,21,25,12,10,24,13,20,18]],`18`],[[[9,8,3,19,14,15,18]],`3`],[[[2,3,17,24,11,16,12,22,25,23,10]],`12`],[[[9,24,25]],`9`],[[[0,18,19,5,4,1,21]],`21`],[[[10,1,0,3,2]],`10`],[[[18,24,1,13,25,0,12]],`18`],[[[24,16,13,17,12]],`24`],[[[17,6,16,3,4,2,22,7,23,5,10]],`10`]],seed:821,speed:`388867`},answers:{java:`import java.util.*;

class Solution {
    static int lonelyGlove(int[] gloves) {
        int all = 0;
        for (int glove : gloves) all ^= glove;
        int pairs = (gloves.length - 1) / 2;
        if (pairs % 2 == 1) all ^= 1;
        return all;
    }
}
`,pseudo:`function lonelyGlove(gloves)
    all = 0
    for each glove in gloves
        all = all XOR glove
    pairs = floor((length(gloves) - 1) / 2)
    if pairs % 2 == 1
        all = all XOR 1
    return all`,python:`from prelude import *


def lonely_glove(gloves):
    all_ = 0
    for glove in gloves:
        all_ = all_ ^ glove
    pairs = (len(gloves) - 1) // 2
    if pairs % 2 == 1:
        all_ = all_ ^ 1
    return all_
`,cpp:`int lonelyGlove(vector<int>& gloves) {
    int all = 0;
    for (int glove : gloves) all ^= glove;
    int pairs = ((int) gloves.size() - 1) / 2;
    if (pairs % 2 == 1) all ^= 1;
    return all;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LonelyGlove(int[] gloves) {
        int all = 0;
        foreach (int glove in gloves) all ^= glove;
        int pairs = (gloves.Length - 1) / 2;
        if (pairs % 2 == 1) all ^= 1;
        return all;
    }
}
`,c:`int lonelyGlove(int* gloves, int glovesSize) {
    int all = 0;
    for (int i = 0; i < glovesSize; i++) {
        int glove = gloves[i];
        all ^= glove;
    }
    int pairs = (glovesSize - 1) / 2;
    if (pairs % 2 == 1) all ^= 1;
    return all;
}
`}},n1822:{question:'A machine has 17 switches, and each one is on or off. A setting of all switches is written as one number: bit b is 1 if switch b is on. In the list `settings`, you find the settings of many machines.\nTwo machines are "close" if you can make them equal by using exactly one switch on one of them. Return the number of pairs of machines that are close.',limits:`- 1 to 50,000 machines, 0 <= settings[i] < 131,072`,note:`In bits: 5 is 101, 7 is 111, and 4 is 100. 5 and 4 are close, and 5 is close to each of the two sevens. That makes 3 pairs. Two equal machines are not close.`,hints:[`Comparing all pairs would be more than a billion steps.`,`How many settings are close to one certain setting? Only 17.`,`Go through the list and count how often you have seen each setting. For each new one, turn each bit once and look up the count.`],solution:`For one setting, there are only 17 settings that are close to it: turn one of the bits with XOR. So go through the list, and keep a counter for each possible setting. For each new machine, look at its 17 neighbours and add how often each one was seen before. Then count the machine itself. In this way, each pair is counted once, when its second machine comes. With b switches, the time is O(n × b), and the memory is O(2ᵇ) for the counters.`,tests:{sig:`int closePairs(int[] settings)`,tests:[[[[5,7,4,7]],`3`],[[[3,3]],`0`],[[[1,5,14]],`1`],[[[14]],`0`],[[[13]],`0`],[[[6,13,9,14,3,13]],`3`],[[[4,9,1,7,13]],`2`],[[[4,5,13]],`2`],[[[10]],`0`],[[[1,5]],`1`],[[[9,7,14]],`0`]],seed:822,speed:`162083`},answers:{java:`import java.util.*;

class Solution {
    static int closePairs(int[] settings) {
        int[] seen = new int[131072];
        int pairs = 0;
        for (int s : settings) {
            for (int b = 0; b < 17; b++) {
                int other = s ^ (1 << b);
                pairs += seen[other];
            }
            seen[s]++;
        }
        return pairs;
    }
}
`,pseudo:`function closePairs(settings)
    seen = new array of 131072 times 0
    pairs = 0
    for each s in settings
        for b from 0 to 16
            other = s XOR 2^b
            pairs = pairs + seen[other]
        seen[s] = seen[s] + 1
    return pairs`,python:`from prelude import *


def close_pairs(settings):
    seen = [0] * 131072
    pairs = 0
    for s in settings:
        for b in range(17):
            other = s ^ 2**b
            pairs += seen[other]
        seen[s] += 1
    return pairs
`,cpp:`int closePairs(vector<int>& settings) {
    vector<int> seen(131072);
    int pairs = 0;
    for (int s : settings) {
        for (int b = 0; b < 17; b++) {
            int other = s ^ (1 << b);
            pairs += seen[other];
        }
        seen[s]++;
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ClosePairs(int[] settings) {
        int[] seen = new int[131072];
        int pairs = 0;
        foreach (int s in settings) {
            for (int b = 0; b < 17; b++) {
                int other = s ^ (1 << b);
                pairs += seen[other];
            }
            seen[s]++;
        }
        return pairs;
    }
}
`,c:`int closePairs(int* settings, int settingsSize) {
    int* seen = calloc(131072, sizeof(int));
    int pairs = 0;
    for (int i = 0; i < settingsSize; i++) {
        int s = settings[i];
        for (int b = 0; b < 17; b++) {
            int other = s ^ (1 << b);
            pairs += seen[other];
        }
        seen[s]++;
    }
    return pairs;
}
`}},n1823:{question:"Each player has some badges, and they are written as one number: bit b is 1 if the player has badge b. Badge b is worth 2ᵇ points. You choose a team of exactly `k` players. The team gets the points of a badge only if every player in the team has it.\nReturn the largest number of points that a team can get.",limits:`- 1 to 100,000 players, 0 <= players[i] <= 1,000,000,000
- 1 <= k <= number of players`,note:`In bits: 12 is 1100, 10 is 1010, and 14 is 1110. All three have the badge for 8. The players 14, 7 and 6 have 4 and 2 in common, but that makes only 6. In the second example, the two players have nothing in common.`,hints:[`One badge with a high bit is worth more than all lower badges together. So with which badge do you begin?`,`Try the highest badge first: do at least k players have it? Then the best team has it for sure.`,`Go on with the next badge. Now count only players who have this one and all badges that you have chosen before.`],solution:`Badge b is worth more than all smaller badges together, because 2ᵇ is larger than the sum of all smaller powers. So it is right to be greedy: go from the highest badge to the lowest one. Keep the set of badges that are chosen already. Add the next badge for a test, and count the players who have all of them: player & test == test. If there are at least k, keep the badge. If not, leave it out. With b badges, the time is O(n × b), and the memory is O(1).`,tests:{sig:`int mostPoints(int[] players, int k)`,tests:[[[[12,10,14,7,6],3],`8`],[[[8,4],2],`0`],[[[20,22,30,1,23,9,26,31],6],`16`],[[[29,18,5,20,22],4],`16`],[[[16,28],1],`28`],[[[26,23,1,27,17,18],4],`18`],[[[26,16],2],`16`],[[[26,27,27],2],`27`],[[[7,19,23,5,24,24],5],`0`],[[[5],1],`5`],[[[10,7,26,17,20,1,2,12],1],`26`]],seed:823,speed:`998375424`},answers:{java:`import java.util.*;

class Solution {
    static int mostPoints(int[] players, int k) {
        int chosen = 0;
        for (int b = 29; b >= 0; b--) {
            int test = chosen + (1 << b);
            int count = 0;
            for (int player : players) {
                if ((player & test) == test) count++;
            }
            if (count >= k) chosen = test;
        }
        return chosen;
    }
}
`,pseudo:`function mostPoints(players, k)
    chosen = 0
    for b from 29 down to 0
        test = chosen + 2^b
        count = 0
        for each player in players
            if (player AND test) == test
                count = count + 1
        if count >= k
            chosen = test
    return chosen`,python:`from prelude import *


def most_points(players, k):
    chosen = 0
    for b in range(29, -1, -1):
        test = chosen + 2**b
        count = 0
        for player in players:
            if (player & test) == test:
                count += 1
        if count >= k:
            chosen = test
    return chosen
`,cpp:`int mostPoints(vector<int>& players, int k) {
    int chosen = 0;
    for (int b = 29; b >= 0; b--) {
        int test = chosen + (1 << b);
        int count = 0;
        for (int player : players) {
            if ((player & test) == test) count++;
        }
        if (count >= k) chosen = test;
    }
    return chosen;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostPoints(int[] players, int k) {
        int chosen = 0;
        for (int b = 29; b >= 0; b--) {
            int test = chosen + (1 << b);
            int count = 0;
            foreach (int player in players) {
                if ((player & test) == test) count++;
            }
            if (count >= k) chosen = test;
        }
        return chosen;
    }
}
`,c:`int mostPoints(int* players, int playersSize, int k) {
    int chosen = 0;
    for (int b = 29; b >= 0; b--) {
        int test = chosen + (1 << b);
        int count = 0;
        for (int i = 0; i < playersSize; i++) {
            int player = players[i];
            if ((player & test) == test) count++;
        }
        if (count >= k) chosen = test;
    }
    return chosen;
}
`}},n1824:{question:"In a workshop, workers stand in a row. There are `tools` different machines with the numbers 0, 1, 2 and so on. The number `worker[i]` says which machines worker i can use: bit b is 1 if the worker can use machine b.\nFor a shift, you choose workers who stand side by side. Together they must be able to use all machines. Return the smallest number of workers for a shift, or -1 if it is not possible.",limits:`- 1 to 100,000 workers, 1 <= tools <= 20
- 0 <= worker[i] < 2^tools`,note:`The last two workers can use machine 0, and the machines 1 and 2. In the second example, nobody can use machine 1.`,hints:[`Think of the last worker of the shift. Where must the shift begin at the latest?`,`For each machine, you need the nearest worker on the left who can use it.`,`So remember for each machine the last place where you saw it. The smallest of these places is the beginning.`],solution:`Go through the row, and let worker i be the last one of the shift. For each machine, remember the last place where a worker could use it. The shift must reach back to all of these places, so it begins at the smallest one. If a machine was never seen, no shift can end here yet. The length is i minus the smallest place plus 1. Remember the shortest one. For each worker, look at all machines, so with t machines, the time is O(n × t), and the memory is O(t).`,tests:{sig:`int smallestShift(int[] worker, int tools)`,tests:[[[[1,4,2,1,6],3],`2`],[[[1,1],2],`-1`],[[[0,0,0,0,0,0],1],`-1`],[[[2,0,0,1,1,2,1,0],2],`2`],[[[0,8,0,0,4,0,8,0,14],4],`-1`],[[[0,1,0],1],`1`],[[[0,2],2],`-1`],[[[0,0,0,0,1,1,1],1],`1`],[[[2,2,0,0,0],4],`-1`],[[[0,0,0,0,0,0,1,0],1],`1`],[[[1,2,0,0,0],2],`2`]],seed:824,speed:`18`},answers:{java:`import java.util.*;

class Solution {
    static int smallestShift(int[] worker, int tools) {
        int[] last = new int[tools];
        for (int b = 0; b < tools; b++) last[b] = -1;
        int shortest = worker.length + 1;
        for (int i = 0; i < worker.length; i++) {
            int begin = i, skills = worker[i];
            for (int b = 0; b < tools; b++) {
                if (((skills >> b) & 1) == 1) last[b] = i;
                begin = Math.min(begin, last[b]);
            }
            if (begin >= 0) shortest = Math.min(shortest, i - begin + 1);
        }
        return shortest > worker.length ? -1 : shortest;
    }
}
`,pseudo:`function smallestShift(worker, tools)
    last = new array of tools times 0
    for b from 0 to tools - 1
        last[b] = -1
    shortest = length(worker) + 1
    for i from 0 to length(worker) - 1
        begin = i
        skills = worker[i]
        for b from 0 to tools - 1
            if (bit b of skills) == 1
                last[b] = i
            begin = min(begin, last[b])
        if begin >= 0
            shortest = min(shortest, i - begin + 1)
    return -1 if shortest > length(worker) else shortest`,python:`from prelude import *


def smallest_shift(worker, tools):
    last = [0] * tools
    for b in range(tools):
        last[b] = -1
    shortest = len(worker) + 1
    for i in range(len(worker)):
        begin = i
        skills = worker[i]
        for b in range(tools):
            if ((skills >> b & 1)) == 1:
                last[b] = i
            begin = min(begin, last[b])
        if begin >= 0:
            shortest = min(shortest, i - begin + 1)
    return -1 if shortest > len(worker) else shortest
`,cpp:`int smallestShift(vector<int>& worker, int tools) {
    vector<int> last(tools);
    for (int b = 0; b < tools; b++) last[b] = -1;
    int shortest = (int) worker.size() + 1;
    for (int i = 0; i < (int) worker.size(); i++) {
        int begin = i, skills = worker[i];
        for (int b = 0; b < tools; b++) {
            if (((skills >> b) & 1) == 1) last[b] = i;
            begin = min(begin, last[b]);
        }
        if (begin >= 0) shortest = min(shortest, i - begin + 1);
    }
    return shortest > (int) worker.size() ? -1 : shortest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestShift(int[] worker, int tools) {
        int[] last = new int[tools];
        for (int b = 0; b < tools; b++) last[b] = -1;
        int shortest = worker.Length + 1;
        for (int i = 0; i < worker.Length; i++) {
            int begin = i, skills = worker[i];
            for (int b = 0; b < tools; b++) {
                if (((skills >> b) & 1) == 1) last[b] = i;
                begin = Math.Min(begin, last[b]);
            }
            if (begin >= 0) shortest = Math.Min(shortest, i - begin + 1);
        }
        return shortest > worker.Length ? -1 : shortest;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int smallestShift(int* worker, int workerSize, int tools) {
    int* last = calloc(tools, sizeof(int));
    for (int b = 0; b < tools; b++) last[b] = -1;
    int shortest = workerSize + 1;
    for (int i = 0; i < workerSize; i++) {
        int begin = i, skills = worker[i];
        for (int b = 0; b < tools; b++) {
            if (((skills >> b) & 1) == 1) last[b] = i;
            begin = min(begin, last[b]);
        }
        if (begin >= 0) shortest = min(shortest, i - begin + 1);
    }
    return shortest > workerSize ? -1 : shortest;
}
`}}};export{e as default};