var e={n1241:{question:"A chain has coloured lamps. The colours repeat: red, green, blue, red, green, blue and so on. In the text `chain`, they are written as `r`, `g` and `b`, and the first colour of a full chain is always `r`.\nSomebody took **one** lamp out and pushed the rest together. Return the position at which the lamp was missing. If all lamps are in the right order, the missing one was at the end, so return the length of the text. Look at as few lamps as possible.",limits:`- 1 to 100,000 lamps
- at most one lamp is missing before the end`,note:`Up to position 3 everything is right. At position 4 there should be a g, but there is a b. So the lamp was taken out at position 4.`,hints:[`Which colour should be at position i? Think of i mod 3.`,`After the missing lamp, every lamp stands one place too far to the left. Can one of them still have the right colour?`,`No. So the answers to "is this colour wrong?" are no, no, no, yes, yes. Find the first yes.`],solution:`At position i there should be the colour number i mod 3 of "rgb". Before the missing lamp, all colours are right. From there on, each lamp shows the colour of the next place, and that is always a different colour. So the question "is the colour at i wrong?" changes only once, from no to yes. Binary search finds the first yes. If there is none, the search ends at the length. Time O(log n), memory O(1).`,tests:{sig:`int missingLamp(String chain)`,tests:[[[`rgbrbrg`],`4`],[[`rgb`],`3`],[[`r`],`1`],[[`rbr`],`1`],[[`rgbrb`],`4`],[[`rgbrgb`],`6`],[[`gbrgbrgb`],`0`],[[`rgrgbrgbrg`],`2`],[[`rgbrgbrgbrgr`],`11`],[[`gbrgbrgbrgbrgb`],`0`],[[`rgbrgbrgbrgbrgbr`],`16`]],seed:241,speed:`15215`},answers:{java:`import java.util.*;

class Solution {
    static int missingLamp(String chain) {
        String order = "rgb";
        int lo = 0, hi = chain.length();
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (chain.charAt(mid) != order.charAt(mid % 3)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function missingLamp(chain)
    order = "rgb"
    lo = 0
    hi = length(chain)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if chain[mid] != order[mid % 3]
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def missing_lamp(chain):
    order = "rgb"
    lo = 0
    hi = len(chain)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if chain[mid] != order[mid % 3]:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`int missingLamp(string chain) {
    string order = "rgb";
    int lo = 0, hi = (int) chain.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (chain[mid] != order[mid % 3]) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MissingLamp(string chain) {
        string order = "rgb";
        int lo = 0, hi = chain.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (chain[mid] != order[mid % 3]) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`int missingLamp(char* chain) {
    char* order = "rgb";
    int lo = 0, hi = (int) strlen(chain);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (chain[mid] != order[mid % 3]) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n1242:{question:"A pile of cards was sorted from small to large. All numbers are different. Somebody cut it at one place and put the back part in front. So the list `card` now has two rising parts, one after the other. If nobody cut it, there is only one part.\nReturn the number of cards in the **larger** part.",limits:`- 1 to 100,000 cards, numbers from 1 to 1,000,000,000`,note:`The parts are 7 9 12 15 and 2 4. The larger one has 4 cards.`,hints:[`Where does the second part begin? What is special about this card?`,`It is the smallest card. All cards of the first part are larger than the last card of the list.`,`So ask each card: "Are you at most as large as the last card?" The answers are no, no, yes, yes.`],solution:`The second part begins at the smallest card. Compare each card with the last one of the list. Cards in the first part are larger, and cards in the second part are not. So the answers change only once, and binary search finds the position p of the first card of the second part. The first part has p cards, and the second one has n - p. Without a cut, p is 0, and the answer is n. Time O(log n), memory O(1).`,tests:{sig:`int largerPart(int[] card)`,tests:[[[[7,9,12,15,2,4]],`4`],[[[1,5,8]],`3`],[[[9]],`1`],[[[9,13,18]],`3`],[[[31,9,14,21,25]],`4`],[[[17,22,27,5,7,9]],`3`],[[[27,30,39,1,9,18,19,23]],`5`],[[[59,66,6,15,24,30,36,45,48,57]],`8`],[[[47,53,61,9,11,12,20,26,33,37,42,46]],`9`],[[[69,70,4,12,19,23,30,35,40,45,54,61,64,68]],`12`],[[[20,23,25,32,38,42,46,55,56,65,67,74,2,3,10,19]],`12`]],seed:242,speed:`63217`},answers:{java:`import java.util.*;

class Solution {
    static int largerPart(int[] card) {
        int n = card.length;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (card[mid] <= card[n - 1]) hi = mid;
            else lo = mid + 1;
        }
        return Math.max(lo, n - lo);
    }
}
`,pseudo:`function largerPart(card)
    n = length(card)
    lo = 0
    hi = n - 1
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if card[mid] <= card[n - 1]
            hi = mid
        else
            lo = mid + 1
    return max(lo, n - lo)`,python:`from prelude import *


def larger_part(card):
    n = len(card)
    lo = 0
    hi = n - 1
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if card[mid] <= card[n - 1]:
            hi = mid
        else:
            lo = mid + 1
    return max(lo, n - lo)
`,cpp:`int largerPart(vector<int>& card) {
    int n = (int) card.size();
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (card[mid] <= card[n - 1]) hi = mid;
        else lo = mid + 1;
    }
    return max(lo, n - lo);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargerPart(int[] card) {
        int n = card.Length;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (card[mid] <= card[n - 1]) hi = mid;
            else lo = mid + 1;
        }
        return Math.Max(lo, n - lo);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int largerPart(int* card, int cardSize) {
    int n = cardSize;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (card[mid] <= card[n - 1]) hi = mid;
        else lo = mid + 1;
    }
    return max(lo, n - lo);
}
`}},n1243:{question:"A path goes over one mountain. `height[i]` is the height at step i. The numbers first rise and then fall, and two neighbours are never equal. The top can also be the first or the last step.\nThe clouds are at height `c`. Return the number of steps with a height of **at least** `c`. Look at as few steps as possible.",limits:`- 1 to 100,000 steps, heights from 0 to 1,000,000,000`,note:`The steps with the heights 6, 9 and 7 are at least 5. That makes 3.`,hints:[`First find the top. How can you see at one step if the top is further right?`,`Compare the step with the next one. If it goes up, the top is further right.`,`Left of the top, the heights rise, and right of it they fall. Search for the border on each side.`],solution:`Use three binary searches. The first one finds the top: if the next step is higher, the top is on the right. On the rising side, find the first step with a height of at least c. On the falling side, find the first step that is lower than c. The difference of these two positions is the answer. If even the top is lower than c, return 0. Time O(log n), memory O(1).`,tests:{sig:`int stepsAbove(int[] height, int c)`,tests:[[[[1,4,6,9,7,3,2],5],`3`],[[[3,2,1],8],`0`],[[[4],-5],`1`],[[[11,12,15],14],`1`],[[[16,15,12,11,8],17],`0`],[[[21,24,25,27,26,25],27],`1`],[[[27,26,23,21,20,17,14,11],21],`4`],[[[32,35,36,33,30,29,28,27,24,22],35],`2`],[[[37,40,41,39,38,35,32,30,29,28,27,25],35],`6`],[[[43,45,46,47,50,53,55,58,61,63,64,67,69,70],71],`0`],[[[50,53,56,59,60,63,64,65,67,70,71,72,74,77,75,74],69],`7`]],seed:243,speed:`49970`},answers:{java:`import java.util.*;

class Solution {
    static int stepsAbove(int[] height, int c) {
        int n = height.length;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (height[mid] > height[mid + 1]) hi = mid;
            else lo = mid + 1;
        }
        int top = lo;
        if (height[top] < c) return 0;
        lo = 0;
        hi = top;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (height[mid] >= c) hi = mid;
            else lo = mid + 1;
        }
        int first = lo;
        lo = top;
        hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (height[mid] < c) hi = mid;
            else lo = mid + 1;
        }
        return lo - first;
    }
}
`,pseudo:`function stepsAbove(height, c)
    n = length(height)
    lo = 0
    hi = n - 1
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if height[mid] > height[mid + 1]
            hi = mid
        else
            lo = mid + 1
    top = lo
    if height[top] < c
        return 0
    lo = 0
    hi = top
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if height[mid] >= c
            hi = mid
        else
            lo = mid + 1
    first = lo
    lo = top
    hi = n
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if height[mid] < c
            hi = mid
        else
            lo = mid + 1
    return lo - first`,python:`from prelude import *


def steps_above(height, c):
    n = len(height)
    lo = 0
    hi = n - 1
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if height[mid] > height[mid + 1]:
            hi = mid
        else:
            lo = mid + 1
    top = lo
    if height[top] < c:
        return 0
    lo = 0
    hi = top
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if height[mid] >= c:
            hi = mid
        else:
            lo = mid + 1
    first = lo
    lo = top
    hi = n
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if height[mid] < c:
            hi = mid
        else:
            lo = mid + 1
    return lo - first
`,cpp:`int stepsAbove(vector<int>& height, int c) {
    int n = (int) height.size();
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (height[mid] > height[mid + 1]) hi = mid;
        else lo = mid + 1;
    }
    int top = lo;
    if (height[top] < c) return 0;
    lo = 0;
    hi = top;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (height[mid] >= c) hi = mid;
        else lo = mid + 1;
    }
    int first = lo;
    lo = top;
    hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (height[mid] < c) hi = mid;
        else lo = mid + 1;
    }
    return lo - first;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StepsAbove(int[] height, int c) {
        int n = height.Length;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (height[mid] > height[mid + 1]) hi = mid;
            else lo = mid + 1;
        }
        int top = lo;
        if (height[top] < c) return 0;
        lo = 0;
        hi = top;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (height[mid] >= c) hi = mid;
            else lo = mid + 1;
        }
        int first = lo;
        lo = top;
        hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (height[mid] < c) hi = mid;
            else lo = mid + 1;
        }
        return lo - first;
    }
}
`,c:`int stepsAbove(int* height, int heightSize, int c) {
    int n = heightSize;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (height[mid] > height[mid + 1]) hi = mid;
        else lo = mid + 1;
    }
    int top = lo;
    if (height[top] < c) return 0;
    lo = 0;
    hi = top;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (height[mid] >= c) hi = mid;
        else lo = mid + 1;
    }
    int first = lo;
    lo = top;
    hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (height[mid] < c) hi = mid;
        else lo = mid + 1;
    }
    return lo - first;
}
`}},n1244:{question:"A bus drives every day at the same times. The list `time` has these times as minutes of the day. All are different, and they were sorted from early to late. But somebody turned the list: it now begins somewhere in the middle, and after the latest time it goes on with the earliest one.\nYou come to the bus stop at minute `now`. Return the minutes that you **wait** for the next bus. If no bus comes today any more, take the first bus of tomorrow. A day has 1,440 minutes. A bus that leaves at minute `now` still takes you.",limits:`- 1 to 1,440 times, from 0 to 1,439
- now is from 0 to 1,439`,note:`After minute 500, the next bus is at 900. You wait 400 minutes. In the second example, the next bus is at minute 60 of the next day: 1440 - 1300 + 60 = 200.`,hints:[`How would you do it if the list were sorted?`,`Find the earliest time first. It is the place where the list was turned.`,`From this place on, the list is sorted if you count positions in a circle: (start + i) mod n.`],solution:`Find the position of the earliest time with binary search: compare the middle with the last item of the list. Then the i-th earliest bus is at position (start + i) mod n. Now search for the first i whose time is at least now. If there is none, take the earliest bus and add 1,440 minutes. Time O(log n), memory O(1).`,tests:{sig:`int waitForBus(int[] time, int now)`,tests:[[[[900,1200,60,300,480],500],`400`],[[[900,1200,60],1300],`200`],[[[265],1100],`605`],[[[796,151,366],683],`113`],[[[294,307,539,105,236],570],`975`],[[[344,399,620,847,1034,213],1318],`335`],[[[795,873,174,237,256,400,572,747],18],`156`],[[[206,221,349,350,412,457,25,34,127,197],438],`19`],[[[855,945,18,129,148,255,357,453,533,642,668,776],51],`78`],[[[354,405,442,515,584,658,690,50,100,112,157,189,223,301],987],`503`],[[[61,65,91,126,194,221,293,344,353,431,517,585,620,644,17,33],467],`50`]],seed:244,speed:`42`},answers:{java:`import java.util.*;

class Solution {
    static int waitForBus(int[] time, int now) {
        int n = time.length;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (time[mid] <= time[n - 1]) hi = mid;
            else lo = mid + 1;
        }
        int start = lo;
        lo = 0;
        hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (time[(start + mid) % n] >= now) hi = mid;
            else lo = mid + 1;
        }
        if (lo == n) return 1440 - now + time[start];
        return time[(start + lo) % n] - now;
    }
}
`,pseudo:`function waitForBus(time, now)
    n = length(time)
    lo = 0
    hi = n - 1
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if time[mid] <= time[n - 1]
            hi = mid
        else
            lo = mid + 1
    start = lo
    lo = 0
    hi = n
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if time[(start + mid) % n] >= now
            hi = mid
        else
            lo = mid + 1
    if lo == n
        return 1440 - now + time[start]
    return time[(start + lo) % n] - now`,python:`from prelude import *


def wait_for_bus(time, now):
    n = len(time)
    lo = 0
    hi = n - 1
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if time[mid] <= time[n - 1]:
            hi = mid
        else:
            lo = mid + 1
    start = lo
    lo = 0
    hi = n
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if time[(start + mid) % n] >= now:
            hi = mid
        else:
            lo = mid + 1
    if lo == n:
        return 1440 - now + time[start]
    return time[(start + lo) % n] - now
`,cpp:`int waitForBus(vector<int>& time, int now) {
    int n = (int) time.size();
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (time[mid] <= time[n - 1]) hi = mid;
        else lo = mid + 1;
    }
    int start = lo;
    lo = 0;
    hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (time[(start + mid) % n] >= now) hi = mid;
        else lo = mid + 1;
    }
    if (lo == n) return 1440 - now + time[start];
    return time[(start + lo) % n] - now;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaitForBus(int[] time, int now) {
        int n = time.Length;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (time[mid] <= time[n - 1]) hi = mid;
            else lo = mid + 1;
        }
        int start = lo;
        lo = 0;
        hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (time[(start + mid) % n] >= now) hi = mid;
            else lo = mid + 1;
        }
        if (lo == n) return 1440 - now + time[start];
        return time[(start + lo) % n] - now;
    }
}
`,c:`int waitForBus(int* time, int timeSize, int now) {
    int n = timeSize;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (time[mid] <= time[n - 1]) hi = mid;
        else lo = mid + 1;
    }
    int start = lo;
    lo = 0;
    hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (time[(start + mid) % n] >= now) hi = mid;
        else lo = mid + 1;
    }
    if (lo == n) return 1440 - now + time[start];
    return time[(start + lo) % n] - now;
}
`}}};export{e as default};