var e={n1051:{question:"Next summer has `nights` nights, numbered from 0. `concerts[i] = [first, last, volume]` is a concert that plays on every night from first to last, and both nights count. If several concerts play on one night, their volumes add up.\nA night is too loud if its volume is higher than `limit`. The neighbour calls the police on a night that is too loud, but only if the night before was not too loud.\nReturn the number of calls.",limits:`- 1 to 100,000 nights
- 1 to 100,000 concerts, volume from 1 to 1,000
- limit from 0 to 100,000,000`,note:`The volumes of the nights are 4 4 7 7 3 3 0 6. Nights 2, 3 and 7 are too loud. The neighbour calls on night 2 and on night 7. On night 3 there is no call, because night 2 was too loud already.`,hints:[`Don’t change every night of a concert. Where does the volume change?`,`Write + volume at the first night, and - volume at the night after the last one.`,`Walk through the nights once with a running total. Remember if the last night was too loud.`],solution:`Keep a list of changes. A concert adds its volume at its first night, and takes it away on the night after its last one. The running total of the changes is the volume of each night. Count the nights that are too loud and follow a night that was not. Time O(n + m) for n nights and m concerts, memory O(n).`,tests:{sig:`int calls(int nights, int[][] concerts, int limit)`,tests:[[[8,[[0,3,4],[2,5,3],[7,7,6]],5],`2`],[[3,[[0,2,2]],2],`0`],[[1,[[0,0,2],[0,0,3]],1],`1`],[[3,[[1,2,1],[1,2,2],[0,2,3]],2],`1`],[[5,[[1,3,3],[1,3,1],[0,1,1],[3,4,2]],1],`1`],[[6,[[4,5,5],[2,4,1],[4,5,5],[3,5,4]],3],`1`],[[8,[[3,6,4],[0,1,5],[3,3,4],[3,6,5],[6,7,1]],5],`1`],[[10,[[5,6,2],[1,2,5],[8,9,4],[4,7,3],[8,9,2],[8,9,1]],2],`2`],[[12,[[0,1,8],[9,11,4],[0,0,7],[1,4,5],[2,3,3],[5,5,9],[10,11,4]],7],`3`],[[14,[[12,13,1],[5,7,7],[11,11,3],[6,7,7],[2,3,5],[0,0,3],[5,6,2],[13,13,1]],11],`1`],[[16,[[5,6,9],[0,0,13],[3,5,4],[9,10,13],[11,14,9],[7,7,8],[2,2,12],[11,14,2],[8,11,8]],14],`1`]],seed:51,speed:`1801`},answers:{java:`import java.util.*;

class Solution {
    static int calls(int nights, int[][] concerts, int limit) {
        int[] change = new int[nights + 1];
        for (int[] c : concerts) {
            change[c[0]] += c[2];
            change[c[1] + 1] -= c[2];
        }
        int volume = 0, calls = 0;
        boolean loudBefore = false;
        for (int i = 0; i < nights; i++) {
            volume += change[i];
            boolean loud = volume > limit;
            if (loud && !loudBefore) calls++;
            loudBefore = loud;
        }
        return calls;
    }
}
`,pseudo:`function calls(nights, concerts, limit)
    change = new array of nights + 1 times 0
    for each c in concerts
        change[c[0]] = change[c[0]] + c[2]
        change[c[1] + 1] = change[c[1] + 1] - c[2]
    volume = 0
    calls = 0
    loudBefore = false
    for i from 0 to nights - 1
        volume = volume + change[i]
        loud = volume > limit
        if loud and not loudBefore
            calls = calls + 1
        loudBefore = loud
    return calls`,python:`from prelude import *


def calls(nights, concerts, limit):
    change = [0] * (nights + 1)
    for c in concerts:
        change[c[0]] += c[2]
        change[c[1] + 1] -= c[2]
    volume = 0
    calls = 0
    loud_before = False
    for i in range(nights):
        volume += change[i]
        loud = volume > limit
        if loud and not loud_before:
            calls += 1
        loud_before = loud
    return calls
`,cpp:`int calls(int nights, vector<vector<int>>& concerts, int limit) {
    vector<int> change(nights + 1);
    for (auto& c : concerts) {
        change[c[0]] += c[2];
        change[c[1] + 1] -= c[2];
    }
    int volume = 0, calls = 0;
    bool loudBefore = false;
    for (int i = 0; i < nights; i++) {
        volume += change[i];
        bool loud = volume > limit;
        if (loud && !loudBefore) calls++;
        loudBefore = loud;
    }
    return calls;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Calls(int nights, int[][] concerts, int limit) {
        int[] change = new int[nights + 1];
        foreach (int[] c in concerts) {
            change[c[0]] += c[2];
            change[c[1] + 1] -= c[2];
        }
        int volume = 0, calls = 0;
        bool loudBefore = false;
        for (int i = 0; i < nights; i++) {
            volume += change[i];
            bool loud = volume > limit;
            if (loud && !loudBefore) calls++;
            loudBefore = loud;
        }
        return calls;
    }
}
`,c:`int calls(int nights, int** concerts, int concertsSize, int* concertsColSize, int limit) {
    int* change = calloc(nights + 1, sizeof(int));
    for (int j = 0; j < concertsSize; j++) {
        int* c = concerts[j];
        change[c[0]] += c[2];
        change[c[1] + 1] -= c[2];
    }
    int volume = 0, calls = 0;
    bool loudBefore = false;
    for (int i = 0; i < nights; i++) {
        volume += change[i];
        bool loud = volume > limit;
        if (loud && !loudBefore) calls++;
        loudBefore = loud;
    }
    return calls;
}
`}},n1052:{question:"Animals stand in a long row. `animals` is a text with one letter for each of them: `c` is a cat, `d` is a dog, and `b` is a bird.\nYou take a photo of neighbours in the row. The photo is good if it shows as many cats as dogs, and at least one bird.\nReturn the largest number of animals in a good photo, or 0 if there is no good photo.",limits:`- 1 to 100,000 animals`,note:`The photo "cdbd" is not good, because it has two dogs and one cat. "ccdbd" has two cats, two dogs and one bird, so it is good. "cdbdc" is good too. Both show 5 animals. In "cdcd" there is no bird.`,hints:[`Let a cat be one step up, a dog one step down, and a bird no step.`,`Two places with the same height have as many cats as dogs between them.`,`Take the first place with the same height. Then check if you have seen more birds since then.`],solution:`Walk along the row and keep the height: + 1 for a cat, - 1 for a dog. Also count the birds. For each height, remember the first position and the number of birds at that moment. When you come to the same height again, the part between is balanced. If the number of birds has grown, the photo is good. You only need the first position: it gives the longest photo, and if a shorter photo has a bird, then the longer one has it too. Time O(n), memory O(n).`,tests:{sig:`int largestPhoto(String animals)`,tests:[[[`ccdbdcc`],`5`],[[`cdcd`],`0`],[[`d`],`0`],[[`cdb`],`3`],[[`dddbd`],`1`],[[`cccdcd`],`0`],[[`cdbcccdd`],`7`],[[`cdccccdbdc`],`5`],[[`bbbcdcdddcdd`],`7`],[[`ccbbcdddccdddc`],`14`],[[`ccddccccbcdbdcdb`],`9`]],seed:52,speed:`801`},answers:{java:`import java.util.*;

class Solution {
    static int largestPhoto(String animals) {
        int n = animals.length();
        int[] first = new int[2 * n + 1];
        int[] birdsThen = new int[2 * n + 1];
        Arrays.fill(first, -1);
        first[n] = 0;
        int height = n, birds = 0, best = 0;
        for (int i = 1; i <= n; i++) {
            char c = animals.charAt(i - 1);
            if (c == 'c') height++;
            else if (c == 'd') height--;
            else birds++;
            if (first[height] == -1) {
                first[height] = i;
                birdsThen[height] = birds;
            } else if (birds > birdsThen[height]) {
                best = Math.max(best, i - first[height]);
            }
        }
        return best;
    }
}
`,pseudo:`function largestPhoto(animals)
    n = length(animals)
    first = new array of 2 * n + 1 times 0
    birdsThen = new array of 2 * n + 1 times 0
    set all of first to -1
    first[n] = 0
    height = n
    birds = 0
    best = 0
    for i from 1 to n
        c = animals[i - 1]
        if c == 'c'
            height = height + 1
        else if c == 'd'
            height = height - 1
        else
            birds = birds + 1
        if first[height] == -1
            first[height] = i
            birdsThen[height] = birds
        else if birds > birdsThen[height]
            best = max(best, i - first[height])
    return best`,python:`from prelude import *


def largest_photo(animals):
    n = len(animals)
    first = [0] * (2 * n + 1)
    birds_then = [0] * (2 * n + 1)
    first = [-1] * len(first)
    first[n] = 0
    height = n
    birds = 0
    best = 0
    for i in range(1, n + 1):
        c = animals[i - 1]
        if c == "c":
            height += 1
        elif c == "d":
            height -= 1
        else:
            birds += 1
        if first[height] == -1:
            first[height] = i
            birds_then[height] = birds
        elif birds > birds_then[height]:
            best = max(best, i - first[height])
    return best
`,cpp:`int largestPhoto(string animals) {
    int n = (int) animals.size();
    vector<int> first(2 * n + 1);
    vector<int> birdsThen(2 * n + 1);
    fill(first.begin(), first.end(), -1);
    first[n] = 0;
    int height = n, birds = 0, best = 0;
    for (int i = 1; i <= n; i++) {
        char c = animals[i - 1];
        if (c == 'c') height++;
        else if (c == 'd') height--;
        else birds++;
        if (first[height] == -1) {
            first[height] = i;
            birdsThen[height] = birds;
        } else if (birds > birdsThen[height]) {
            best = max(best, i - first[height]);
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestPhoto(string animals) {
        int n = animals.Length;
        int[] first = new int[2 * n + 1];
        int[] birdsThen = new int[2 * n + 1];
        for (int z = 0; z < first.Length; z++) first[z] = -1;
        first[n] = 0;
        int height = n, birds = 0, best = 0;
        for (int i = 1; i <= n; i++) {
            char c = animals[i - 1];
            if (c == 'c') height++;
            else if (c == 'd') height--;
            else birds++;
            if (first[height] == -1) {
                first[height] = i;
                birdsThen[height] = birds;
            } else if (birds > birdsThen[height]) {
                best = Math.Max(best, i - first[height]);
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int largestPhoto(char* animals) {
    int n = (int) strlen(animals);
    int* first = calloc(2 * n + 1, sizeof(int));
    int* birdsThen = calloc(2 * n + 1, sizeof(int));
    for (int j = 0; j < 2 * n + 1; j++) first[j] = -1;
    first[n] = 0;
    int height = n, birds = 0, best = 0;
    for (int i = 1; i <= n; i++) {
        char c = animals[i - 1];
        if (c == 'c') height++;
        else if (c == 'd') height--;
        else birds++;
        if (first[height] == -1) {
            first[height] = i;
            birdsThen[height] = birds;
        } else if (birds > birdsThen[height]) {
            best = max(best, i - first[height]);
        }
    }
    return best;
}
`}},n1053:{question:"Groups of people stand in a queue for the boats. `groups[i]` is the number of people in group i. Each boat has `k` seats.\nA guide takes some neighbouring groups from the queue, at least one group. The people fill the boats one after another, so only the last boat can have empty seats.\nReturn the number of ways to choose the neighbouring groups so that **exactly one seat** stays empty in the last boat.",limits:`- 1 to 100,000 groups, each with 1 to 1,000,000,000 people
- k from 2 to 100,000`,note:`With 4 seats, the number of people must be 3, 7, 11 and so on. These choices fit: 2 + 1 = 3, 2 + 1 + 4 = 7, 4 + 3 = 7, and 3 alone. That makes 4.`,hints:[`Which remainder must the number of people leave when you divide it by k?`,`The people in a choice are the difference of two running totals. Only their remainders matter.`,`Count how often each remainder came before. Now the total has the remainder r. Which earlier remainder do you need?`],solution:`One seat stays empty when the number of people leaves the remainder k - 1. Keep the remainder of the running total. If it is r now, the total before the choice must have the remainder (r + 1) % k, because then the difference leaves k - 1. So add the counter of that remainder, and then count r itself. Start with the counter of 0 at 1. The answer can be large, so use a 64-bit number. Time O(n), memory O(k).`,tests:{sig:`long waysToChoose(int[] groups, int k)`,tests:[[[[2,1,4,3],4],`4`],[[[1,1,1],2],`4`],[[[3],3],`0`],[[[2,1,2],2],`4`],[[[1,3,2,1,1],3],`4`],[[[4,1,2,5,5,4],2],`12`],[[[2,5,4,3,6,5,1,4],3],`12`],[[[5,3,6,4,1,2,4,1,5,6],2],`30`],[[[4,7,7,9,1,6,2,1,2,6,2,8],2],`42`],[[[10,7,12,12,4,1,4,3,6,7,1,6,1,8],3],`37`],[[[6,2,7,10,2,6,7,9,10,10,8,2,13,15,6,10],2],`60`]],seed:53,speed:`135137749`},answers:{java:`import java.util.*;

class Solution {
    static long waysToChoose(int[] groups, int k) {
        int[] seen = new int[k];
        seen[0] = 1;
        int rest = 0;
        long ways = 0;
        for (int people : groups) {
            rest = (rest + people % k) % k;
            ways += seen[(rest + 1) % k];
            seen[rest]++;
        }
        return ways;
    }
}
`,pseudo:`function waysToChoose(groups, k)
    seen = new array of k times 0
    seen[0] = 1
    rest = 0
    ways = 0
    for each people in groups
        rest = (rest + people % k) % k
        ways = ways + seen[(rest + 1) % k]
        seen[rest] = seen[rest] + 1
    return ways`,python:`from prelude import *


def ways_to_choose(groups, k):
    seen = [0] * k
    seen[0] = 1
    rest = 0
    ways = 0
    for people in groups:
        rest = (rest + people % k) % k
        ways += seen[(rest + 1) % k]
        seen[rest] += 1
    return ways
`,cpp:`long long waysToChoose(vector<int>& groups, int k) {
    vector<int> seen(k);
    seen[0] = 1;
    int rest = 0;
    long long ways = 0;
    for (int people : groups) {
        rest = (rest + people % k) % k;
        ways += seen[(rest + 1) % k];
        seen[rest]++;
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WaysToChoose(int[] groups, int k) {
        int[] seen = new int[k];
        seen[0] = 1;
        int rest = 0;
        long ways = 0;
        foreach (int people in groups) {
            rest = (rest + people % k) % k;
            ways += seen[(rest + 1) % k];
            seen[rest]++;
        }
        return ways;
    }
}
`,c:`long long waysToChoose(int* groups, int groupsSize, int k) {
    int* seen = calloc(k, sizeof(int));
    seen[0] = 1;
    int rest = 0;
    long long ways = 0;
    for (int i = 0; i < groupsSize; i++) {
        int people = groups[i];
        rest = (rest + people % k) % k;
        ways += seen[(rest + 1) % k];
        seen[rest]++;
    }
    return ways;
}
`}},n1054:{question:"A street has `places` places, numbered from 0. `lamps[i] = [first, last]` are the places that lamp i lights, and both places count.\nThe city wants to save money and remove exactly one lamp. Return the number of the lamp to remove, so that as few places as possible lose all their light. If several lamps are equally good, return the smallest number.",limits:`- 1 to 100,000 places
- 1 to 100,000 lamps`,note:`Without lamp 0, places 0 and 1 become dark. Without lamp 2, places 5 and 6 become dark. Lamp 1 lights places 2, 3 and 4, but lamp 0 also lights 2 and 3, and lamp 2 also lights 4. So nothing becomes dark, and lamp 1 can go.`,hints:[`First find out how many lamps light each place. Use changes at the start and after the end.`,`A place becomes dark only if exactly one lamp lights it, and you remove this lamp.`,`For each lamp, you need the number of places in its range with exactly one lamp. That is a range sum.`],solution:`This uses both ideas. Step 1: a list of changes and one running total give the number of lamps for each place. Step 2: build prefix sums that count the places with exactly one lamp. If lamp i is removed, the places in its range with exactly one lamp become dark. This is one subtraction. Take the lamp with the smallest number. Time O(n + m) for n places and m lamps, memory O(n).`,tests:{sig:`int lampToRemove(int places, int[][] lamps)`,tests:[[[7,[[0,3],[2,4],[4,6]]],`1`],[[3,[[0,1],[0,1],[2,2]]],`0`],[[2,[[1,1],[1,1]]],`0`],[[6,[[4,5],[0,4]]],`0`],[[10,[[2,4],[4,8],[6,6]]],`2`],[[12,[[8,11],[10,11],[9,9]]],`1`],[[16,[[5,5],[5,9],[8,8],[14,15]]],`0`],[[20,[[16,19],[14,15],[0,4],[16,19],[11,14]]],`0`],[[24,[[7,8],[14,17],[2,2],[21,23],[1,1],[4,7]]],`0`],[[28,[[16,20],[11,14],[12,12],[1,3],[22,24],[27,27],[7,8]]],`2`],[[32,[[13,17],[0,2],[24,28],[26,29],[9,12],[24,27],[30,31],[10,14]]],`2`]],seed:54,speed:`50000`},answers:{java:`import java.util.*;

class Solution {
    static int lampToRemove(int places, int[][] lamps) {
        int[] change = new int[places + 1];
        for (int[] lamp : lamps) {
            change[lamp[0]]++;
            change[lamp[1] + 1]--;
        }
        int[] single = new int[places + 1];
        int light = 0;
        for (int i = 0; i < places; i++) {
            light += change[i];
            single[i + 1] = single[i] + (light == 1 ? 1 : 0);
        }
        int best = 0, fewest = places + 1;
        for (int i = 0; i < lamps.length; i++) {
            int dark = single[lamps[i][1] + 1] - single[lamps[i][0]];
            if (dark < fewest) {
                fewest = dark;
                best = i;
            }
        }
        return best;
    }
}
`,pseudo:`function lampToRemove(places, lamps)
    change = new array of places + 1 times 0
    for each lamp in lamps
        change[lamp[0]] = change[lamp[0]] + 1
        change[lamp[1] + 1] = change[lamp[1] + 1] - 1
    single = new array of places + 1 times 0
    light = 0
    for i from 0 to places - 1
        light = light + change[i]
        single[i + 1] = single[i] + (1 if light == 1 else 0)
    best = 0
    fewest = places + 1
    for i from 0 to length(lamps) - 1
        dark = single[lamps[i][1] + 1] - single[lamps[i][0]]
        if dark < fewest
            fewest = dark
            best = i
    return best`,python:`from prelude import *


def lamp_to_remove(places, lamps):
    change = [0] * (places + 1)
    for lamp in lamps:
        change[lamp[0]] += 1
        change[lamp[1] + 1] -= 1
    single = [0] * (places + 1)
    light = 0
    for i in range(places):
        light += change[i]
        single[i + 1] = single[i] + (1 if light == 1 else 0)
    best = 0
    fewest = places + 1
    for i in range(len(lamps)):
        dark = single[lamps[i][1] + 1] - single[lamps[i][0]]
        if dark < fewest:
            fewest = dark
            best = i
    return best
`,cpp:`int lampToRemove(int places, vector<vector<int>>& lamps) {
    vector<int> change(places + 1);
    for (auto& lamp : lamps) {
        change[lamp[0]]++;
        change[lamp[1] + 1]--;
    }
    vector<int> single(places + 1);
    int light = 0;
    for (int i = 0; i < places; i++) {
        light += change[i];
        single[i + 1] = single[i] + (light == 1 ? 1 : 0);
    }
    int best = 0, fewest = places + 1;
    for (int i = 0; i < (int) lamps.size(); i++) {
        int dark = single[lamps[i][1] + 1] - single[lamps[i][0]];
        if (dark < fewest) {
            fewest = dark;
            best = i;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LampToRemove(int places, int[][] lamps) {
        int[] change = new int[places + 1];
        foreach (int[] lamp in lamps) {
            change[lamp[0]]++;
            change[lamp[1] + 1]--;
        }
        int[] single = new int[places + 1];
        int light = 0;
        for (int i = 0; i < places; i++) {
            light += change[i];
            single[i + 1] = single[i] + (light == 1 ? 1 : 0);
        }
        int best = 0, fewest = places + 1;
        for (int i = 0; i < lamps.Length; i++) {
            int dark = single[lamps[i][1] + 1] - single[lamps[i][0]];
            if (dark < fewest) {
                fewest = dark;
                best = i;
            }
        }
        return best;
    }
}
`,c:`int lampToRemove(int places, int** lamps, int lampsSize, int* lampsColSize) {
    int* change = calloc(places + 1, sizeof(int));
    for (int j = 0; j < lampsSize; j++) {
        int* lamp = lamps[j];
        change[lamp[0]]++;
        change[lamp[1] + 1]--;
    }
    int* single = calloc(places + 1, sizeof(int));
    int light = 0;
    for (int i = 0; i < places; i++) {
        light += change[i];
        single[i + 1] = single[i] + (light == 1 ? 1 : 0);
    }
    int best = 0, fewest = places + 1;
    for (int i = 0; i < lampsSize; i++) {
        int dark = single[lamps[i][1] + 1] - single[lamps[i][0]];
        if (dark < fewest) {
            fewest = dark;
            best = i;
        }
    }
    return best;
}
`}}};export{e as default};