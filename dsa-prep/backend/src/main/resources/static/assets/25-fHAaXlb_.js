var e={n1251:{question:"A pool has several pipes. Pipe i opens at minute `start[i]`, and from then on it brings `litres[i]` litres in each minute.\nThe pool needs `volume` litres. Return the first minute T at which there are at least `volume` litres in the pool. Pipe i has then worked for T - start[i] minutes, if this is more than 0.",limits:`- 1 to 10,000 pipes, start from 0 to 1,000,000, litres from 1 to 1,000
- volume from 1 to 1,000,000,000`,note:`After 6 minutes: 6 × 2 + 3 × 4 + 1 × 10 = 34 litres. After 5 minutes it is only 10 + 8 = 18. So the answer is 6.`,hints:[`Is it easy to say how much water there is after T minutes?`,`If T minutes are enough, more minutes are enough too. So you can search for T.`,`What is the largest T that can be needed? Think of one slow pipe that opens late.`],solution:`For a guess T, add up litres × (T - start) for each pipe that is open already. More time never means less water, so the answers are no, no, yes, yes. Search for the first yes. The smallest guess is 1. The largest one is the latest start plus the volume, because one pipe with 1 litre per minute is then done. Use a 64-bit number for the sum. Time O(n × log(volume)), memory O(1).`,tests:{sig:`int fullAfter(int[] start, int[] litres, int volume)`,tests:[[[[0,3,5],[2,4,10],30],`6`],[[[7],[3],1],`8`],[[[2],[2],50],`27`],[[[2,2,1],[4,3,3],32],`5`],[[[0,1,4,0,4],[5,2,2,4,5],55],`5`],[[[5,0,4,5,0,3],[5,1,4,2,1,5],32],`6`],[[[5,1,0,1,3,6,1,2],[5,3,3,4,5,3,4,4],39],`4`],[[[2,0,2,0,6,2,2,3,5,6],[1,4,1,4,1,4,1,5,3,3],59],`5`],[[[0,4,2,8,9,7,5,1,4,7,8,7],[2,5,5,4,2,4,4,5,5,5,4,4],23],`4`],[[[0,6,12,3,1,3,4,6,6,1,0,6,6,4],[2,2,5,3,3,5,1,4,4,2,2,2,1,2],42],`5`],[[[6,7,1,7,11,13,4,0,0,8,11,6,13,0,10,2],[2,4,4,5,4,3,3,2,2,1,1,5,4,3,2,2],21],`3`]],seed:251,speed:`196821`},answers:{java:`import java.util.*;

class Solution {
    static int fullAfter(int[] start, int[] litres, int volume) {
        int lo = 1, hi = 1000000 + volume;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long water = 0;
            for (int i = 0; i < start.length; i++) {
                if (mid > start[i]) water += (long) litres[i] * (mid - start[i]);
            }
            if (water >= volume) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function fullAfter(start, litres, volume)
    lo = 1
    hi = 1000000 + volume
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        water = 0
        for i from 0 to length(start) - 1
            if mid > start[i]
                water = water + litres[i] * (mid - start[i])
        if water >= volume
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def full_after(start, litres, volume):
    lo = 1
    hi = 1000000 + volume
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        water = 0
        for i in range(len(start)):
            if mid > start[i]:
                water += litres[i] * (mid - start[i])
        if water >= volume:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`int fullAfter(vector<int>& start, vector<int>& litres, int volume) {
    int lo = 1, hi = 1000000 + volume;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long water = 0;
        for (int i = 0; i < (int) start.size(); i++) {
            if (mid > start[i]) water += (long long) litres[i] * (mid - start[i]);
        }
        if (water >= volume) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FullAfter(int[] start, int[] litres, int volume) {
        int lo = 1, hi = 1000000 + volume;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long water = 0;
            for (int i = 0; i < start.Length; i++) {
                if (mid > start[i]) water += (long) litres[i] * (mid - start[i]);
            }
            if (water >= volume) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`int fullAfter(int* start, int startSize, int* litres, int litresSize, int volume) {
    int lo = 1, hi = 1000000 + volume;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long water = 0;
        for (int i = 0; i < startSize; i++) {
            if (mid > start[i]) water += (long long) litres[i] * (mid - start[i]);
        }
        if (water >= volume) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n1252:{question:"You print a text on a poster that is `w` cm wide and `h` cm high. With letter size f, each letter is f cm wide and f cm high. Between two words in the same line there is a gap of f cm. The words keep their order, and a word can’t be split. The lines stand directly below each other.\n`word[i]` is the number of letters of word i. Return the largest whole number f for which the text fits. If it never fits, return 0.",limits:`- 1 to 10,000 words with 1 to 100 letters
- w and h from 1 to 1,000,000,000`,note:`With size 2, a line has room for 6 letters, and there are 2 lines. "3 letters, gap, 2 letters" fills the first line, and the word with 4 letters fits into the second one. With size 3 there is only room for 4 letters and 1 line.`,hints:[`How many letters fit into one line for a size f? How many lines are there?`,`If the text fits with size f, it fits with each smaller size too.`,`You look for the last yes. How do you test one size? Put each word into the line as long as it fits.`],solution:`For a size f, a line has w / f places, and there are h / f lines, both rounded down. Walk over the words and put each one into the current line if it fits together with the gap. If not, begin a new line. If a word is longer than a line, the size is too large. Smaller letters always fit if larger ones do, so search for the largest size that works. Because you look for the last yes, round the middle up. Time O(n × log(h)), memory O(1).`,tests:{sig:`int largestSize(int[] word, int w, int h)`,tests:[[[[3,2,4],12,4],`2`],[[[5],4,9],`0`],[[[4],48,13],`12`],[[[1,5,2],50,14],`7`],[[[1,1,1,2,3],40,26],`8`],[[[4,5,4,5,1,3],22,60],`4`],[[[1,5,5,4,2,4,1,1],24,51],`4`],[[[4,4,3,3,2,5,5,2,3,2],12,48],`2`],[[[5,4,2,1,1,5,1,5,4,3,3,1],26,8],`2`],[[[3,5,1,1,5,3,2,4,1,1,3,2,5,2],54,13],`3`],[[[2,4,4,4,5,2,5,5,2,4,3,4,1,4,2,1],37,3],`1`]],seed:252,speed:`1085645`},answers:{java:`import java.util.*;

class Solution {
    static int largestSize(int[] word, int w, int h) {
        int lo = 0, hi = Math.min(w, h);
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;
            if (fits(word, w / mid, h / mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    static boolean fits(int[] word, int places, int lines) {
        int used = 1;
        int filled = 0;
        for (int length : word) {
            if (length > places) return false;
            int need = length;
            if (filled > 0) need++;
            if (filled + need > places) {
                used++;
                filled = length;
            } else {
                filled += need;
            }
            if (used > lines) return false;
        }
        return true;
    }
}
`,pseudo:`function largestSize(word, w, h)
    lo = 0
    hi = min(w, h)
    while lo < hi
        mid = lo + floor((hi - lo + 1) / 2)
        if fits(word, floor(w / mid), floor(h / mid))
            lo = mid
        else
            hi = mid - 1
    return lo

function fits(word, places, lines)
    used = 1
    filled = 0
    for each length in word
        if length > places
            return false
        need = length
        if filled > 0
            need = need + 1
        if filled + need > places
            used = used + 1
            filled = length
        else
            filled = filled + need
        if used > lines
            return false
    return true`,python:`from prelude import *


def largest_size(word, w, h):
    lo = 0
    hi = min(w, h)
    while lo < hi:
        mid = lo + ((hi - lo + 1) // 2)
        if fits(word, (w // mid), (h // mid)):
            lo = mid
        else:
            hi = mid - 1
    return lo


def fits(word, places, lines):
    used = 1
    filled = 0
    for length in word:
        if length > places:
            return False
        need = length
        if filled > 0:
            need += 1
        if filled + need > places:
            used += 1
            filled = length
        else:
            filled += need
        if used > lines:
            return False
    return True
`,cpp:`bool fits(vector<int>& word, int places, int lines) {
    int used = 1;
    int filled = 0;
    for (int length : word) {
        if (length > places) return false;
        int need = length;
        if (filled > 0) need++;
        if (filled + need > places) {
            used++;
            filled = length;
        } else {
            filled += need;
        }
        if (used > lines) return false;
    }
    return true;
}

int largestSize(vector<int>& word, int w, int h) {
    int lo = 0, hi = min(w, h);
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (fits(word, w / mid, h / mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestSize(int[] word, int w, int h) {
        int lo = 0, hi = Math.Min(w, h);
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;
            if (Fits(word, w / mid, h / mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    static bool Fits(int[] word, int places, int lines) {
        int used = 1;
        int filled = 0;
        foreach (int length in word) {
            if (length > places) return false;
            int need = length;
            if (filled > 0) need++;
            if (filled + need > places) {
                used++;
                filled = length;
            } else {
                filled += need;
            }
            if (used > lines) return false;
        }
        return true;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static bool fits(int* word, int wordSize, int places, int lines) {
    int used = 1;
    int filled = 0;
    for (int i = 0; i < wordSize; i++) {
        int length = word[i];
        if (length > places) return false;
        int need = length;
        if (filled > 0) need++;
        if (filled + need > places) {
            used++;
            filled = length;
        } else {
            filled += need;
        }
        if (used > lines) return false;
    }
    return true;
}

int largestSize(int* word, int wordSize, int w, int h) {
    int lo = 0, hi = min(w, h);
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (fits(word, wordSize, w / mid, h / mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
`}},n1253:{question:`A robot drives a fixed route. \`change[i]\` tells what happens on part i. A number below 0 means that the robot uses so much energy. A number above 0 means that it can charge so much. But the battery can never hold more than its size: what is too much is lost.
The robot starts with a **full** battery. The energy may reach 0, but it may never go below 0.
Return the smallest battery size with which the robot can finish the route.`,limits:`- 1 to 100,000 parts, changes from -10,000 to 10,000`,note:`With size 6: 6, then 2, then 5, then 0, then 6 (3 are lost), then 4. With size 5: 1, then 4, and then the robot needs 5. So the answer is 6.`,hints:[`For one battery size, can you simply drive the route and check it?`,`If a size is enough, is a larger size enough too?`,`What is the largest size that can be needed? Add up all energy that is used.`],solution:`For a guess, drive the route: start full, add each change, cut off what is more than the size, and stop if the energy goes below 0. A larger battery always has at least as much energy at each moment. So the answers are no, no, yes, yes, and binary search finds the first yes. The smallest guess is 0, and the largest one is the sum of all energy that is used. Time O(n × log(sum)), memory O(1).`,tests:{sig:`int smallestBattery(int[] change)`,tests:[[[[-4,3,-5,9,-2]],`6`],[[[5,1]],`0`],[[[0]],`0`],[[[-2,0,-3]],`5`],[[[-4,-4,1,-1,-2]],`10`],[[[3,-4,-5,5,3,-1]],`9`],[[[-1,6,0,-6,3,-3,1,-5]],`10`],[[[-2,-7,-8,5,-1,-1,1,4,-4,6]],`17`],[[[0,8,-3,-6,8,-4,-2,1,9,6,-10,0]],`10`],[[[8,1,-2,12,10,9,-10,-8,8,10,5,-3,2,-5]],`18`],[[[-7,-3,-10,5,0,2,-9,-13,13,9,-8,-8,3,-2,6,1]],`35`]],seed:253,speed:`1133933`},answers:{java:`import java.util.*;

class Solution {
    static int smallestBattery(int[] change) {
        int lo = 0, hi = 0;
        for (int c : change) {
            if (c < 0) hi -= c;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (enough(change, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static boolean enough(int[] change, int size) {
        int energy = size;
        for (int c : change) {
            energy = Math.min(size, energy + c);
            if (energy < 0) return false;
        }
        return true;
    }
}
`,pseudo:`function smallestBattery(change)
    lo = 0
    hi = 0
    for each c in change
        if c < 0
            hi = hi - c
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if enough(change, mid)
            hi = mid
        else
            lo = mid + 1
    return lo

function enough(change, size)
    energy = size
    for each c in change
        energy = min(size, energy + c)
        if energy < 0
            return false
    return true`,python:`from prelude import *


def smallest_battery(change):
    lo = 0
    hi = 0
    for c in change:
        if c < 0:
            hi -= c
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if enough(change, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def enough(change, size):
    energy = size
    for c in change:
        energy = min(size, energy + c)
        if energy < 0:
            return False
    return True
`,cpp:`bool enough(vector<int>& change, int size) {
    int energy = size;
    for (int c : change) {
        energy = min(size, energy + c);
        if (energy < 0) return false;
    }
    return true;
}

int smallestBattery(vector<int>& change) {
    int lo = 0, hi = 0;
    for (int c : change) {
        if (c < 0) hi -= c;
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (enough(change, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestBattery(int[] change) {
        int lo = 0, hi = 0;
        foreach (int c in change) {
            if (c < 0) hi -= c;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (Enough(change, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static bool Enough(int[] change, int size) {
        int energy = size;
        foreach (int c in change) {
            energy = Math.Min(size, energy + c);
            if (energy < 0) return false;
        }
        return true;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static bool enough(int* change, int changeSize, int size) {
    int energy = size;
    for (int i = 0; i < changeSize; i++) {
        int c = change[i];
        energy = min(size, energy + c);
        if (energy < 0) return false;
    }
    return true;
}

int smallestBattery(int* change, int changeSize) {
    int lo = 0, hi = 0;
    for (int i = 0; i < changeSize; i++) {
        int c = change[i];
        if (c < 0) hi -= c;
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (enough(change, changeSize, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n1254:{question:"A factory needs `items` items. All machines start together. Machine i needs `minutes[i]` minutes for one item. After every `b` items, a machine must rest for `r` minutes before it can go on.\nReturn the smallest number of minutes after which all machines together have finished at least `items` items. Only finished items count.",limits:`- 1 to 10,000 machines, minutes from 1 to 1,000
- items from 1 to 1,000,000,000, b from 1 to 1,000, r from 0 to 1,000`,note:`The first machine finishes items after 2, 4, 10 and 12 minutes: it rests from minute 4 to minute 8. The second one finishes after 3, 6 and 13 minutes. After 12 minutes, that is 4 + 2 = 6 items.`,hints:[`How many items does one machine finish in T minutes? First think without breaks.`,`With breaks, the work repeats: b items and one rest. How long is one such round?`,`Count the full rounds, and then the items in the time that is left. This part can’t have more than b items.`],solution:`Search for the smallest time T. For one machine, a round has b items and a rest, so it takes b × minutes + r. In T minutes there are T / round full rounds with b items each. In the rest of the time, the machine finishes rest / minutes items, but at most b. Add up all machines and compare with items. More time never gives fewer items. The largest T that can be needed is items × (1,000 + 1,000). Use 64-bit numbers. Time O(n × log(T)), memory O(1).`,tests:{sig:`long readyAfter(int[] minutes, int items, int b, int r)`,tests:[[[[2,3],6,2,4],`12`],[[[5],3,1,1],`17`],[[[5],6,1,2],`40`],[[[5,2,1],11,3,0],`7`],[[[4,5,6,1,4],3,2,0],`3`],[[[7,1,7,2,7,5],10,2,3],`7`],[[[5,3,5,5,5,4,2,1],2,1,4],`2`],[[[10,5,10,2,7,8,5,2,8,10],11,2,5],`10`],[[[11,3,7,2,3,12,3,2,6,11,4,8],1,1,0],`2`],[[[5,5,9,9,3,9,14,13,4,1,4,9,1,14],10,3,3],`5`],[[[11,8,11,8,16,10,15,17,4,15,16,2,9,11,9,12],12,2,0],`10`]],seed:254,speed:`23410770`},answers:{java:`import java.util.*;

class Solution {
    static long readyAfter(int[] minutes, int items, int b, int r) {
        long lo = 1, hi = 2000L * items;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long done = 0;
            for (int m : minutes) {
                long round = (long) b * m + r;
                long rest = mid % round;
                done += mid / round * b + Math.min(b, rest / m);
            }
            if (done >= items) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function readyAfter(minutes, items, b, r)
    lo = 1
    hi = 2000 * items
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        done = 0
        for each m in minutes
            round = b * m + r
            rest = mid % round
            done = done + floor(mid / round) * b + min(b, floor(rest / m))
        if done >= items
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def ready_after(minutes, items, b, r):
    lo = 1
    hi = 2000 * items
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        done = 0
        for m in minutes:
            round_ = b * m + r
            rest = mid % round_
            done += (mid // round_) * b + min(b, (rest // m))
        if done >= items:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`long long readyAfter(vector<int>& minutes, int items, int b, int r) {
    long long lo = 1, hi = 2000LL * items;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long done = 0;
        for (int m : minutes) {
            long long round = (long long) b * m + r;
            long long rest = mid % round;
            done += mid / round * b + min<long long>(b, rest / m);
        }
        if (done >= items) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long ReadyAfter(int[] minutes, int items, int b, int r) {
        long lo = 1, hi = 2000L * items;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long done = 0;
            foreach (int m in minutes) {
                long round = (long) b * m + r;
                long rest = mid % round;
                done += mid / round * b + Math.Min(b, rest / m);
            }
            if (done >= items) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long readyAfter(int* minutes, int minutesSize, int items, int b, int r) {
    long long lo = 1, hi = 2000LL * items;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long done = 0;
        for (int i = 0; i < minutesSize; i++) {
            int m = minutes[i];
            long long round = (long long) b * m + r;
            long long rest = mid % round;
            done += mid / round * b + min(b, rest / m);
        }
        if (done >= items) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}}};export{e as default};