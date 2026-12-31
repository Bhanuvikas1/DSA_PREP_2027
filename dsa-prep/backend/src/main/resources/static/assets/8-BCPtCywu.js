var e={n1081:{question:`A long strip of paper has a number on each square. You fold it exactly in the middle, so that the first square lies on the last one, the second square on the second last one, and so on. If the number of squares is odd, the middle square lies on nothing.
Add up the numbers that lie on each other. A middle square counts alone.
Return the largest of these sums.`,limits:`- 1 to 100,000 squares
- numbers from -1,000,000 to 1,000,000`,note:`3 lies on 2, which makes 5. 8 lies on 4, which makes 12. The 1 in the middle is alone. The largest sum is 12.`,hints:[`Which two squares lie on each other? Look at both ends.`,`Put one finger on the first square and one on the last, and move both.`,`All sums can be negative. So don’t start with 0 as the largest sum.`],solution:`Put one finger on each end. Add the two numbers, compare with the best sum, and move both fingers inwards. If the fingers meet, the middle square counts alone. Start with a very small number as the best sum, because all sums can be negative. Time O(n), memory O(1).`,tests:{sig:`int largestSum(int[] strip)`,tests:[[[[3,8,1,4,2]],`12`],[[[-5,-1,-2,-3]],`-3`],[[[0]],`0`],[[[2,3,1]],`3`],[[[1,-2,-3,2,-4]],`0`],[[[-4,2,3,2,2,5]],`5`],[[[2,-2,-2,0,4,-2,-4,3]],`5`],[[[3,-2,7,1,5,3,3,2,-2,-8]],`9`],[[[-5,-10,6,-2,-2,-4,6,8,-2,-1,0,7]],`6`],[[[12,-9,-4,-10,3,-12,-1,-12,-12,10,-5,-11,-1,10]],`22`],[[[1,10,-12,15,-9,9,-15,-11,15,-9,7,-6,15,-9,-7,-1]],`30`]],seed:81,speed:`1991906`},answers:{java:`import java.util.*;

class Solution {
    static int largestSum(int[] strip) {
        int l = 0, r = strip.length - 1;
        int best = Integer.MIN_VALUE;
        while (l <= r) {
            int sum = l == r ? strip[l] : strip[l] + strip[r];
            best = Math.max(best, sum);
            l++;
            r--;
        }
        return best;
    }
}
`,pseudo:`function largestSum(strip)
    l = 0
    r = length(strip) - 1
    best = -infinity
    while l <= r
        sum = strip[l] if l == r else strip[l] + strip[r]
        best = max(best, sum)
        l = l + 1
        r = r - 1
    return best`,python:`from prelude import *


def largest_sum(strip):
    l = 0
    r = len(strip) - 1
    best = -float("inf")
    while l <= r:
        total = strip[l] if l == r else strip[l] + strip[r]
        best = max(best, total)
        l += 1
        r -= 1
    return best
`,cpp:`int largestSum(vector<int>& strip) {
    int l = 0, r = (int) strip.size() - 1;
    int best = INT_MIN;
    while (l <= r) {
        int sum = l == r ? strip[l] : strip[l] + strip[r];
        best = max(best, sum);
        l++;
        r--;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestSum(int[] strip) {
        int l = 0, r = strip.Length - 1;
        int best = int.MinValue;
        while (l <= r) {
            int sum = l == r ? strip[l] : strip[l] + strip[r];
            best = Math.Max(best, sum);
            l++;
            r--;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int largestSum(int* strip, int stripSize) {
    int l = 0, r = stripSize - 1;
    int best = INT_MIN;
    while (l <= r) {
        int sum = l == r ? strip[l] : strip[l] + strip[r];
        best = max(best, sum);
        l++;
        r--;
    }
    return best;
}
`}},n1082:{question:`A necklace lies open on the table. \`beads[i]\` is the size of bead i. You take beads away, and only from the two ends:
- If both ends have beads of the same size, take both of them. This gives you one pair.
- If not, take only the smaller one of the two, and throw it away.
- If only one bead is left, throw it away. Then you are done.
Return the number of pairs that you get.`,limits:`- 1 to 100,000 beads, sizes from 1 to 1,000,000,000`,note:`Both ends have size 4, so this is a pair. Now the ends are 2 and 3. Throw away the 2. The ends are 7 and 3. Throw away the 3. Now the two 7 are a pair. That makes 2.`,hints:[`Don’t really remove beads from the list. That is slow.`,`Two positions are enough: the first and the last bead that are still there.`,`In each step, move one position or both. Stop when there are no two beads left.`],solution:`Keep the positions of the first and the last bead. If their sizes are equal, count a pair and move both positions inwards. If not, move only the position of the smaller bead. Stop when the two positions meet. Each step takes at least one bead away, so the time is O(n). The memory is O(1).`,tests:{sig:`int pairs(int[] beads)`,tests:[[[[4,2,7,7,3,4]],`2`],[[[5]],`0`],[[[2]],`0`],[[[2,3,3]],`1`],[[[1,3,1,1,2]],`0`],[[[1,1,1,2,2,3]],`0`],[[[1,3,3,1,3,2,2,2]],`1`],[[[1,2,1,1,3,2,2,2,1,3]],`2`],[[[1,1,1,3,3,3,3,2,2,3,3,2]],`3`],[[[3,1,2,1,3,3,3,3,1,3,1,1,3,2]],`4`],[[[1,3,1,1,1,3,1,2,1,3,3,2,2,2,1,2]],`3`]],seed:82,speed:`25066`},answers:{java:`import java.util.*;

class Solution {
    static int pairs(int[] beads) {
        int l = 0, r = beads.length - 1, pairs = 0;
        while (l < r) {
            if (beads[l] == beads[r]) {
                pairs++;
                l++;
                r--;
            } else if (beads[l] < beads[r]) {
                l++;
            } else {
                r--;
            }
        }
        return pairs;
    }
}
`,pseudo:`function pairs(beads)
    l = 0
    r = length(beads) - 1
    pairs = 0
    while l < r
        if beads[l] == beads[r]
            pairs = pairs + 1
            l = l + 1
            r = r - 1
        else if beads[l] < beads[r]
            l = l + 1
        else
            r = r - 1
    return pairs`,python:`from prelude import *


def pairs(beads):
    l = 0
    r = len(beads) - 1
    pairs = 0
    while l < r:
        if beads[l] == beads[r]:
            pairs += 1
            l += 1
            r -= 1
        elif beads[l] < beads[r]:
            l += 1
        else:
            r -= 1
    return pairs
`,cpp:`int pairs(vector<int>& beads) {
    int l = 0, r = (int) beads.size() - 1, pairs = 0;
    while (l < r) {
        if (beads[l] == beads[r]) {
            pairs++;
            l++;
            r--;
        } else if (beads[l] < beads[r]) {
            l++;
        } else {
            r--;
        }
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Pairs(int[] beads) {
        int l = 0, r = beads.Length - 1, pairs = 0;
        while (l < r) {
            if (beads[l] == beads[r]) {
                pairs++;
                l++;
                r--;
            } else if (beads[l] < beads[r]) {
                l++;
            } else {
                r--;
            }
        }
        return pairs;
    }
}
`,c:`int pairs(int* beads, int beadsSize) {
    int l = 0, r = beadsSize - 1, pairs = 0;
    while (l < r) {
        if (beads[l] == beads[r]) {
            pairs++;
            l++;
            r--;
        } else if (beads[l] < beads[r]) {
            l++;
        } else {
            r--;
        }
    }
    return pairs;
}
`}},n1083:{question:"`minutes` is a sorted list. It tells how long each of your candles burns, from the shortest to the longest.\nThe night has `night` minutes. You choose two different candles and light the second one when the first one goes out. Together they must burn for the whole night.\nYou want to waste as little as possible. Return the smallest number of minutes that the candles burn after the night is over. If no two candles are enough, return -1.",limits:`- 2 to 100,000 candles, sorted, from 1 to 1,000,000,000 minutes
- night from 1 to 2,000,000,000`,note:`50 + 90 = 140 minutes is enough, and 10 minutes are wasted. 20 + 120 = 140 is just as good. 35 + 90 = 125 is too short.`,hints:[`The list is sorted. Start with the shortest and the longest candle.`,`If two candles are not enough, which one can never help?`,`If they are enough, write down the waste. Then try a shorter candle on the right.`],solution:`Put one finger on the shortest candle and one on the longest. If both together are too short, the shortest candle can’t help, because it already has the longest partner. Move the left finger. If they are long enough, write down the waste. Every other partner for the right candle would waste more, so move the right finger. The sum of two candles can be 2,000,000,000, so be careful with small number types. Time O(n), memory O(1).`,tests:{sig:`int leastWaste(int[] minutes, int night)`,tests:[[[[20,35,50,90,120],130],`10`],[[[10,20],40],`-1`],[[[4,18],37],`-1`],[[[15,17,23,27],43],`1`],[[[19,20,21,23,23,34],12],`27`],[[[2,5,6,7,11,17,34],55],`-1`],[[[14,18,26,32,35,35,41,45,49],17],`15`],[[[18,18,24,35,43,43,46,50,55,66,68],94],`2`],[[[16,27,29,33,35,42,50,53,62,62,65,68,69],64],`0`],[[[17,20,22,28,31,52,54,55,56,71,76,79,82,87,102],185],`4`],[[[8,9,16,17,46,54,77,85,99,99,105,108,112,120,120,122,133],153],`0`]],seed:83,speed:`2701`},answers:{java:`import java.util.*;

class Solution {
    static int leastWaste(int[] minutes, int night) {
        int l = 0, r = minutes.length - 1;
        int best = -1;
        while (l < r) {
            int waste = minutes[l] + minutes[r] - night;
            if (waste < 0) {
                l++;
            } else {
                if (best == -1 || waste < best) best = waste;
                r--;
            }
        }
        return best;
    }
}
`,pseudo:`function leastWaste(minutes, night)
    l = 0
    r = length(minutes) - 1
    best = -1
    while l < r
        waste = minutes[l] + minutes[r] - night
        if waste < 0
            l = l + 1
        else
            if best == -1 or waste < best
                best = waste
            r = r - 1
    return best`,python:`from prelude import *


def least_waste(minutes, night):
    l = 0
    r = len(minutes) - 1
    best = -1
    while l < r:
        waste = minutes[l] + minutes[r] - night
        if waste < 0:
            l += 1
        else:
            if best == -1 or waste < best:
                best = waste
            r -= 1
    return best
`,cpp:`int leastWaste(vector<int>& minutes, int night) {
    int l = 0, r = (int) minutes.size() - 1;
    int best = -1;
    while (l < r) {
        int waste = minutes[l] + minutes[r] - night;
        if (waste < 0) {
            l++;
        } else {
            if (best == -1 || waste < best) best = waste;
            r--;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeastWaste(int[] minutes, int night) {
        int l = 0, r = minutes.Length - 1;
        int best = -1;
        while (l < r) {
            int waste = minutes[l] + minutes[r] - night;
            if (waste < 0) {
                l++;
            } else {
                if (best == -1 || waste < best) best = waste;
                r--;
            }
        }
        return best;
    }
}
`,c:`int leastWaste(int* minutes, int minutesSize, int night) {
    int l = 0, r = minutesSize - 1;
    int best = -1;
    while (l < r) {
        int waste = minutes[l] + minutes[r] - night;
        if (waste < 0) {
            l++;
        } else {
            if (best == -1 || waste < best) best = waste;
            r--;
        }
    }
    return best;
}
`}},n1084:{question:`Posts stand in a line, one metre apart. \`height[i]\` is the height of post i in metres.
You hang a hammock between two posts. Both ends must be at the same height. If the posts are d metres apart, the hammock can hang at most d metres high, because the ropes are too short for more. And it can’t hang higher than the lower one of the two posts.
Return the largest height for the hammock.`,limits:`- 2 to 100,000 posts, heights from 0 to 1,000,000,000`,note:`Posts 1 and 4 are 3 metres apart, and the lower one has 4 metres. So the hammock can hang at 3 metres. No other pair is better. In the second example the posts are only 1 metre apart.`,hints:[`For two posts, the height is the smallest of three numbers. Which ones?`,`Start with the first and the last post. If you move inwards, the distance gets smaller.`,`The lower post can’t do better with any other partner that is left. Why?`],solution:`For two posts, the best height is the smallest of three numbers: the distance and both heights. Start with the widest pair. The lower post limits this pair. Every other partner that is left stands closer to it, and the lower post is still part of the pair. So it can’t get better, and you can drop the lower post. Move this finger inwards, and keep the best height. Time O(n), memory O(1).`,tests:{sig:`int highest(int[] height)`,tests:[[[[2,5,1,3,4,1]],`3`],[[[9,9]],`1`],[[[3,0]],`0`],[[[1,0,1,2]],`1`],[[[4,1,0,1,0,3]],`3`],[[[3,5,0,3,5,4,2]],`4`],[[[4,5,1,4,2,4,6,3,3]],`5`],[[[2,5,4,8,7,3,8,0,2,0,5]],`5`],[[[7,0,5,0,2,1,8,10,10,3,5,0,4]],`7`],[[[3,8,4,3,0,3,6,2,12,2,12,11,10,5,10]],`8`],[[[13,4,5,11,9,7,7,4,5,5,15,7,0,3,8,5,4]],`10`]],seed:84,speed:`49913`},answers:{java:`import java.util.*;

class Solution {
    static int highest(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            int lower = Math.min(height[l], height[r]);
            best = Math.max(best, Math.min(lower, r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
}
`,pseudo:`function highest(height)
    l = 0
    r = length(height) - 1
    best = 0
    while l < r
        lower = min(height[l], height[r])
        best = max(best, min(lower, r - l))
        if height[l] < height[r]
            l = l + 1
        else
            r = r - 1
    return best`,python:`from prelude import *


def highest(height):
    l = 0
    r = len(height) - 1
    best = 0
    while l < r:
        lower = min(height[l], height[r])
        best = max(best, min(lower, r - l))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best
`,cpp:`int highest(vector<int>& height) {
    int l = 0, r = (int) height.size() - 1, best = 0;
    while (l < r) {
        int lower = min(height[l], height[r]);
        best = max(best, min(lower, r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Highest(int[] height) {
        int l = 0, r = height.Length - 1, best = 0;
        while (l < r) {
            int lower = Math.Min(height[l], height[r]);
            best = Math.Max(best, Math.Min(lower, r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int highest(int* height, int heightSize) {
    int l = 0, r = heightSize - 1, best = 0;
    while (l < r) {
        int lower = min(height[l], height[r]);
        best = max(best, min(lower, r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}
`}}};export{e as default};