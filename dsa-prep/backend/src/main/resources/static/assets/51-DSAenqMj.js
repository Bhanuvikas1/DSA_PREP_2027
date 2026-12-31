var e={n1511:{question:"The houses of a street stand in one line. The person in the first house, house 0, hears some news. Each person who knows the news tells it to the next `tells[i]` houses on the right. A person with 0 tells nobody.\nReturn how many people know the news at the end.",limits:`- 1 to 100,000 houses
- 0 <= tells[i] <= 100,000`,note:`House 0 tells houses 1 and 2. House 2 tells house 3, and house 3 tells house 4. House 4 tells nobody, so house 5 never hears the news. Five people know it.`,hints:[`The houses that know the news are always one block from the left. Why?`,`So one number is enough: the last house that knows the news.`,`Walk from left to right, but only up to this house. Each house can move the number farther.`],solution:`Everybody tells the houses directly next to them, so there is never a hole: the houses that know the news are one block that begins at house 0. Remember only the last house of this block, called reach. Walk from house 0 to the right as long as the house is not behind reach. House i can move reach to i + tells[i]. At the end, the answer is reach + 1, but not more than the number of houses. Time O(n), memory O(1).`,tests:{sig:`int whoKnows(int[] tells)`,tests:[[[[2,0,1,1,0,3,1]],`5`],[[[0,5,5]],`1`],[[[1]],`1`],[[[1,2,1]],`3`],[[[3,0,3,3,2]],`5`],[[[0,3,1,1,0,0]],`1`],[[[3,1,3,2,0,0,2,1]],`6`],[[[2,1,2,2,2,1,0,1,1,3]],`7`],[[[0,0,2,0,1,2,1,0,2,3,1,3]],`1`],[[[0,3,2,2,3,0,2,0,3,3,1,2,1,0]],`1`],[[[0,3,2,2,0,2,3,0,1,3,3,1,1,2,2,3]],`1`]],seed:511,speed:`100000`},answers:{java:`import java.util.*;

class Solution {
    static int whoKnows(int[] tells) {
        int reach = 0;
        for (int i = 0; i < tells.length && i <= reach; i++) {
            reach = Math.max(reach, i + tells[i]);
        }
        return Math.min(reach + 1, tells.length);
    }
}
`,pseudo:`function whoKnows(tells)
    reach = 0
    for i from 0 to length(tells) - 1
        if i > reach
            break
        reach = max(reach, i + tells[i])
    return min(reach + 1, length(tells))`,python:`from prelude import *


def who_knows(tells):
    reach = 0
    for i in range(len(tells)):
        if i > reach:
            break
        reach = max(reach, i + tells[i])
    return min(reach + 1, len(tells))
`,cpp:`int whoKnows(vector<int>& tells) {
    int reach = 0;
    for (int i = 0; i < (int) tells.size() && i <= reach; i++) {
        reach = max(reach, i + tells[i]);
    }
    return min(reach + 1, (int) tells.size());
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WhoKnows(int[] tells) {
        int reach = 0;
        for (int i = 0; i < tells.Length && i <= reach; i++) {
            reach = Math.Max(reach, i + tells[i]);
        }
        return Math.Min(reach + 1, tells.Length);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int whoKnows(int* tells, int tellsSize) {
    int reach = 0;
    for (int i = 0; i < tellsSize && i <= reach; i++) {
        reach = max(reach, i + tells[i]);
    }
    return min(reach + 1, tellsSize);
}
`}},n1512:{question:"Dominoes stand in one line. Domino i stands at `place[i]` centimetres and is `height[i]` centimetres high. The places go up. If a domino falls to the right, it also pushes over each domino that stands at most its own height away from it. These fall to the right too, and so on.\nReturn the smallest number of dominoes that you must push with your finger, so that all of them fall. You always push to the right.",limits:`- 1 to 100,000 dominoes
- 0 <= place[i] <= 1,000,000, all different and sorted
- 1 <= height[i] <= 1,000`,note:`The first domino is 6 high, so it hits the ones at 3 and 5. The one at 12 is too far away, so you push it. It is only 1 high and does not hit the one at 14. So you push three times.`,hints:[`Nothing can push over the first domino, so you must push it. How far does this go?`,`Remember the farthest place that any fallen domino can hit.`,`If the next domino stands behind this place, you need one more push.`],solution:`Walk from left to right and remember how far the fallen dominoes reach. If the next domino stands behind this place, nobody hits it, so you must push it yourself. If not, it falls without your help. In both cases it falls now, so the reach can move to its place plus its height. A small domino in between does not matter, because we keep the largest reach of all. Each push is really needed, so the number is the smallest one. Time O(n), memory O(1).`,tests:{sig:`int fewestPushes(int[] place, int[] height)`,tests:[[[[0,3,5,12,14],[6,1,1,1,4]],`3`],[[[2,4],[2,1]],`1`],[[[0],[4]],`1`],[[[7,9,11],[6,7,4]],`1`],[[[4,5,12,15,17],[5,1,9,3,3]],`2`],[[[2,3,5,6,20,27],[8,2,8,8,8,7]],`2`],[[[0,2,14,15,26,29,33,40],[6,3,6,7,9,9,3,7]],`4`],[[[5,8,10,15,18,19,26,37,39,44],[8,8,6,6,5,3,6,3,8,3]],`3`],[[[0,1,2,24,27,28,34,41,42,43,46,51],[6,2,2,2,7,5,5,9,4,3,2,4]],`5`],[[[1,3,5,13,15,18,19,28,37,39,44,48,50,66],[3,9,9,3,7,6,4,9,7,3,5,8,5,5]],`3`],[[[9,21,27,29,33,34,40,43,49,50,54,57,59,71,74,75],[3,1,1,2,9,5,6,1,3,5,4,4,9,5,4,8]],`7`]],seed:512,speed:`20150`},answers:{java:`import java.util.*;

class Solution {
    static int fewestPushes(int[] place, int[] height) {
        int reach = -1, pushes = 0;
        for (int i = 0; i < place.length; i++) {
            if (place[i] > reach) pushes++;
            reach = Math.max(reach, place[i] + height[i]);
        }
        return pushes;
    }
}
`,pseudo:`function fewestPushes(place, height)
    reach = -1
    pushes = 0
    for i from 0 to length(place) - 1
        if place[i] > reach
            pushes = pushes + 1
        reach = max(reach, place[i] + height[i])
    return pushes`,python:`from prelude import *


def fewest_pushes(place, height):
    reach = -1
    pushes = 0
    for i in range(len(place)):
        if place[i] > reach:
            pushes += 1
        reach = max(reach, place[i] + height[i])
    return pushes
`,cpp:`int fewestPushes(vector<int>& place, vector<int>& height) {
    int reach = -1, pushes = 0;
    for (int i = 0; i < (int) place.size(); i++) {
        if (place[i] > reach) pushes++;
        reach = max(reach, place[i] + height[i]);
    }
    return pushes;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestPushes(int[] place, int[] height) {
        int reach = -1, pushes = 0;
        for (int i = 0; i < place.Length; i++) {
            if (place[i] > reach) pushes++;
            reach = Math.Max(reach, place[i] + height[i]);
        }
        return pushes;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int fewestPushes(int* place, int placeSize, int* height, int heightSize) {
    int reach = -1, pushes = 0;
    for (int i = 0; i < placeSize; i++) {
        if (place[i] > reach) pushes++;
        reach = max(reach, place[i] + height[i]);
    }
    return pushes;
}
`}},n1513:{question:"After the rain, a path is full of puddles. In the text `path`, `.` is a dry place and `o` is a puddle. You stand on the first place and want to reach the last one. Both are dry. With one jump you move 1 to `k` places forward, and you may only land on a dry place.\nReturn the smallest number of jumps, or -1 if it is not possible.",limits:`- 1 to 100,000 places, 1 <= k <= 100,000`,note:`Jump from place 0 to 3, then to 6, then to 8.`,hints:[`From where you stand, which landing places are possible? Which of them is the best one?`,`The farthest dry place is never worse than a nearer one. From there, you can reach all that you reach from the nearer one, and more.`,`Look at the place k steps ahead. While it is a puddle, go one step back.`],solution:`From each place, jump to the farthest dry place that you can reach. This is never a mistake: each place that you can reach from a nearer landing place can also be reached from the farther one, if it is still ahead. To find the landing place, look k places ahead, and go back while there is a puddle. If you come back to your own place, there is no way, and the answer is -1. Two jumps always move you farther than k places, so all this looking back costs at most about 2n steps. Time O(n), memory O(1).`,tests:{sig:`int fewestJumps(String path, int k)`,tests:[[[`..o.oo.o.`,3],`3`],[[`.ooo.`,3],`-1`],[[`.o.`,6],`1`],[[`..o..`,5],`1`],[[`.o..oo.`,5],`2`],[[`.oo..o..`,3],`3`],[[`...oo..o..`,2],`-1`],[[`..ooooooo...`,5],`-1`],[[`.ooo..o.ooooo.`,5],`-1`],[[`.ooooo..oo.o.oo.`,2],`-1`],[[`....ooo.o.ooo.oo..`,3],`-1`]],seed:513,speed:`2630`},answers:{java:`import java.util.*;

class Solution {
    static int fewestJumps(String path, int k) {
        int n = path.length(), place = 0, jumps = 0;
        while (place < n - 1) {
            int next = Math.min(place + k, n - 1);
            while (path.charAt(next) == 'o') next--;
            if (next == place) return -1;
            place = next;
            jumps++;
        }
        return jumps;
    }
}
`,pseudo:`function fewestJumps(path, k)
    n = length(path)
    place = 0
    jumps = 0
    while place < n - 1
        next = min(place + k, n - 1)
        while path[next] == 'o'
            next = next - 1
        if next == place
            return -1
        place = next
        jumps = jumps + 1
    return jumps`,python:`from prelude import *


def fewest_jumps(path, k):
    n = len(path)
    place = 0
    jumps = 0
    while place < n - 1:
        next_ = min(place + k, n - 1)
        while path[next_] == "o":
            next_ -= 1
        if next_ == place:
            return -1
        place = next_
        jumps += 1
    return jumps
`,cpp:`int fewestJumps(string path, int k) {
    int n = (int) path.size(), place = 0, jumps = 0;
    while (place < n - 1) {
        int next = min(place + k, n - 1);
        while (path[next] == 'o') next--;
        if (next == place) return -1;
        place = next;
        jumps++;
    }
    return jumps;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestJumps(string path, int k) {
        int n = path.Length, place = 0, jumps = 0;
        while (place < n - 1) {
            int next = Math.Min(place + k, n - 1);
            while (path[next] == 'o') next--;
            if (next == place) return -1;
            place = next;
            jumps++;
        }
        return jumps;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fewestJumps(char* path, int k) {
    int n = (int) strlen(path), place = 0, jumps = 0;
    while (place < n - 1) {
        int next = min(place + k, n - 1);
        while (path[next] == 'o') next--;
        if (next == place) return -1;
        place = next;
        jumps++;
    }
    return jumps;
}
`}},n1514:{question:"Villages stand along one road, numbered from 0. On day 0, village 0 has an important letter. Each village that has the letter sends copies on the next day to all of the next `far[i]` villages on the road. They arrive on the same day.\nReturn an array: for each village, the day on which it gets the letter for the first time, or -1 if it never gets it.",limits:`- 1 to 100,000 villages
- 0 <= far[i] <= 100,000`,note:`On day 1, villages 1 and 2 get the letter. On day 2, village 1 sends it to villages 2, 3 and 4. Village 4 sends nothing, so village 5 never gets it.`,hints:[`Which villages have the letter after day 1? After day 2? They are always one block from the left.`,`All villages that are new on one day send together. How far does the best one of them send?`,`Remember two numbers: the last village of today, and the farthest village that anybody can reach tomorrow.`],solution:`The villages with the letter are always one block from the left, and each day the block grows. Remember "end", the last village of the current day, and "reach", the farthest village that all villages so far can send to. Walk from left to right. If a village is behind reach, neither it nor any later one ever gets the letter. If it is behind end, a new day begins, and this day ends at reach. Then write down the day, and let the village move reach. Time O(n), and only the answer needs memory.`,tests:{sig:`int[] letterDays(int[] far)`,tests:[[[[2,3,1,0,0,1]],`[0,1,1,2,2,-1]`],[[[0,1]],`[0,-1]`],[[[2]],`[0]`],[[[1,4,1]],`[0,1,2]`],[[[3,0,0,1,4]],`[0,1,1,1,2]`],[[[4,3,4,0,0,4]],`[0,1,1,1,1,2]`],[[[0,2,0,2,1,0,4,2]],`[0,-1,-1,-1,-1,-1,-1,-1]`],[[[2,4,3,1,0,2,3,1,2,2]],`[0,1,1,2,2,2,3,3,4,4]`],[[[1,2,2,0,4,1,4,3,3,0,0,3]],`[0,1,2,2,3,4,4,4,4,5,5,5]`],[[[1,3,1,2,3,0,3,0,3,1,0,4,2,2]],`[0,1,2,2,2,3,3,3,4,4,5,5,6,6]`],[[[1,2,4,2,1,4,0,4,2,0,0,3,0,3,2,1]],`[0,1,2,2,3,3,3,4,4,4,5,5,6,6,6,7]`]],seed:514,speed:`#527448:c2510f16`},answers:{java:`import java.util.*;

class Solution {
    static int[] letterDays(int[] far) {
        int n = far.length;
        int[] days = new int[n];
        int reach = 0, end = 0, day = 0;
        for (int i = 0; i < n; i++) {
            if (i > reach) {
                days[i] = -1;
            } else {
                if (i > end) {
                    day++;
                    end = reach;
                }
                days[i] = day;
                reach = Math.max(reach, i + far[i]);
            }
        }
        return days;
    }
}
`,pseudo:`function letterDays(far)
    n = length(far)
    days = new array of n times 0
    reach = 0
    end = 0
    day = 0
    for i from 0 to n - 1
        if i > reach
            days[i] = -1
        else
            if i > end
                day = day + 1
                end = reach
            days[i] = day
            reach = max(reach, i + far[i])
    return days`,python:`from prelude import *


def letter_days(far):
    n = len(far)
    days = [0] * n
    reach = 0
    end = 0
    day = 0
    for i in range(n):
        if i > reach:
            days[i] = -1
        else:
            if i > end:
                day += 1
                end = reach
            days[i] = day
            reach = max(reach, i + far[i])
    return days
`,cpp:`vector<int> letterDays(vector<int>& far) {
    int n = (int) far.size();
    vector<int> days(n);
    int reach = 0, end = 0, day = 0;
    for (int i = 0; i < n; i++) {
        if (i > reach) {
            days[i] = -1;
        } else {
            if (i > end) {
                day++;
                end = reach;
            }
            days[i] = day;
            reach = max(reach, i + far[i]);
        }
    }
    return days;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] LetterDays(int[] far) {
        int n = far.Length;
        int[] days = new int[n];
        int reach = 0, end = 0, day = 0;
        for (int i = 0; i < n; i++) {
            if (i > reach) {
                days[i] = -1;
            } else {
                if (i > end) {
                    day++;
                    end = reach;
                }
                days[i] = day;
                reach = Math.Max(reach, i + far[i]);
            }
        }
        return days;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int* letterDays(int* far, int farSize, int* returnSize) {
    int n = farSize;
    int* days = calloc(n, sizeof(int));
    int reach = 0, end = 0, day = 0;
    for (int i = 0; i < n; i++) {
        if (i > reach) {
            days[i] = -1;
        } else {
            if (i > end) {
                day++;
                end = reach;
            }
            days[i] = day;
            reach = max(reach, i + far[i]);
        }
    }
    *returnSize = n;
    return days;
}
`}}};export{e as default};