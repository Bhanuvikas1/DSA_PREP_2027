var e={n1151:{question:"You walk along a row of apple trees. `apples[i]` is the number of ripe apples on tree i. You start at any tree, and you pick all apples of each tree that you pass, without leaving out a tree.\nYou need at least `need` apples. You want to walk as little as possible.\nReturn the number of the **first tree** of the shortest walk. If several walks are equally short, return the smallest number. If there are not enough apples, return -1.",limits:`- 1 to 100,000 trees, apples from 0 to 10,000
- need from 1 to 1,000,000,000`,note:`The trees 4 and 5 have 6 + 2 = 8 apples. No walk with one tree is enough. So the answer is tree 4.`,hints:[`Go to the right until you have enough apples. Which trees at the start don’t you need?`,`While there are still enough apples, write down this walk, and leave out the first tree.`,`Change the answer only if the new walk is really shorter.`],solution:`Add trees on the right until there are enough apples. Then the window is good, so write it down if it is shorter than the best one, and take away the tree on the left. Repeat this while there are still enough apples. The numbers are never negative, so a smaller window can’t have more apples, and the left side never goes back. Time O(n), memory O(1).`,tests:{sig:`int firstTree(int[] apples, int need)`,tests:[[[[3,1,4,0,6,2,5],8],`4`],[[[1,1],5],`-1`],[[[3],5],`-1`],[[[1,1,0],3],`-1`],[[[3,1,2,1,0],1],`0`],[[[3,1,3,0,4,5],12],`2`],[[[2,0,2,4,4,4,0,4],17],`2`],[[[1,3,3,5,2,0,7,6,6,2],18],`6`],[[[4,6,3,5,6,1,9,1,2,9,9,8],12],`9`],[[[6,1,1,6,3,1,9,5,2,10,5,11,2,12],22],`9`],[[[9,11,6,13,15,5,7,14,11,4,1,13,12,5,15,12],4],`0`]],seed:151,speed:`69031`},answers:{java:`import java.util.*;

class Solution {
    static int firstTree(int[] apples, int need) {
        int left = 0, sum = 0, start = -1, best = apples.length + 1;
        for (int right = 0; right < apples.length; right++) {
            sum += apples[right];
            while (sum >= need) {
                if (right - left + 1 < best) {
                    best = right - left + 1;
                    start = left;
                }
                sum -= apples[left];
                left++;
            }
        }
        return start;
    }
}
`,pseudo:`function firstTree(apples, need)
    left = 0
    sum = 0
    start = -1
    best = length(apples) + 1
    for right from 0 to length(apples) - 1
        sum = sum + apples[right]
        while sum >= need
            if right - left + 1 < best
                best = right - left + 1
                start = left
            sum = sum - apples[left]
            left = left + 1
    return start`,python:`from prelude import *


def first_tree(apples, need):
    left = 0
    total = 0
    start = -1
    best = len(apples) + 1
    for right in range(len(apples)):
        total += apples[right]
        while total >= need:
            if right - left + 1 < best:
                best = right - left + 1
                start = left
            total -= apples[left]
            left += 1
    return start
`,cpp:`int firstTree(vector<int>& apples, int need) {
    int left = 0, sum = 0, start = -1, best = (int) apples.size() + 1;
    for (int right = 0; right < (int) apples.size(); right++) {
        sum += apples[right];
        while (sum >= need) {
            if (right - left + 1 < best) {
                best = right - left + 1;
                start = left;
            }
            sum -= apples[left];
            left++;
        }
    }
    return start;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstTree(int[] apples, int need) {
        int left = 0, sum = 0, start = -1, best = apples.Length + 1;
        for (int right = 0; right < apples.Length; right++) {
            sum += apples[right];
            while (sum >= need) {
                if (right - left + 1 < best) {
                    best = right - left + 1;
                    start = left;
                }
                sum -= apples[left];
                left++;
            }
        }
        return start;
    }
}
`,c:`int firstTree(int* apples, int applesSize, int need) {
    int left = 0, sum = 0, start = -1, best = applesSize + 1;
    for (int right = 0; right < applesSize; right++) {
        sum += apples[right];
        while (sum >= need) {
            if (right - left + 1 < best) {
                best = right - left + 1;
                start = left;
            }
            sum -= apples[left];
            left++;
        }
    }
    return start;
}
`}},n1152:{question:"A photo album has photos in a row. `season` is a text with one letter for each photo: `w` for winter, `s` for spring, `u` for summer, and `a` for autumn.\nYou tear out some neighbouring photos for a friend. They must show **all four seasons**, and each season at least `t` times.\nReturn the smallest number of photos that you must tear out, or 0 if it is impossible.",limits:`- 1 to 100,000 photos
- t from 1 to 25,000`,note:`The photos "wsau" show all four seasons. That is 4 photos, and it can’t be less.`,hints:[`Count each season in the window. How do you see quickly that all four are there often enough?`,`Keep one more number: how many seasons are there at least t times?`,`When this number is 4, the window is good. Make it shorter from the left while it stays good.`],solution:`Count each season in the window, and keep the number of seasons that appear at least t times. This number goes up when a counter reaches t, and it goes down when a counter falls from t to t - 1. While all four seasons are ready, compare the length with the best, and take a photo away on the left. Time O(n), memory O(1).`,tests:{sig:`int fewestPhotos(String season, int t)`,tests:[[[`wwsaus`,1],`4`],[[`wsua`,2],`0`],[[`saaw`,1],`0`],[[`uwswwwus`,1],`0`],[[`uuawsaauawsa`,1],`4`],[[`wssuuaaasasuau`,1],`6`],[[`suswwwswwsuuuwsawa`,1],`4`],[[`uaussssauwsauwaswauauu`,3],`13`],[[`usuwssuuwuwsuswswwsawsuauw`,3],`0`],[[`uuwwususuauusuawswswwwwuwaaaww`,3],`16`],[[`wwuuusuausuwsuwwwaaaaaauwasuaawawa`,2],`10`]],seed:152,speed:`34543`},answers:{java:`import java.util.*;

class Solution {
    static int fewestPhotos(String season, int t) {
        int[] count = new int[26];
        int left = 0, ready = 0, best = 0;
        for (int right = 0; right < season.length(); right++) {
            int added = season.charAt(right) - 'a';
            count[added]++;
            if (count[added] == t) ready++;
            while (ready == 4) {
                int length = right - left + 1;
                if (best == 0 || length < best) best = length;
                int gone = season.charAt(left) - 'a';
                if (count[gone] == t) ready--;
                count[gone]--;
                left++;
            }
        }
        return best;
    }
}
`,pseudo:`function fewestPhotos(season, t)
    count = new array of 26 times 0
    left = 0
    ready = 0
    best = 0
    for right from 0 to length(season) - 1
        added = season[right] - 'a'
        count[added] = count[added] + 1
        if count[added] == t
            ready = ready + 1
        while ready == 4
            length = right - left + 1
            if best == 0 or length < best
                best = length
            gone = season[left] - 'a'
            if count[gone] == t
                ready = ready - 1
            count[gone] = count[gone] - 1
            left = left + 1
    return best`,python:`from prelude import *


def fewest_photos(season, t):
    count = [0] * 26
    left = 0
    ready = 0
    best = 0
    for right in range(len(season)):
        added = ord(season[right]) - ord("a")
        count[added] += 1
        if count[added] == t:
            ready += 1
        while ready == 4:
            length = right - left + 1
            if best == 0 or length < best:
                best = length
            gone = ord(season[left]) - ord("a")
            if count[gone] == t:
                ready -= 1
            count[gone] -= 1
            left += 1
    return best
`,cpp:`int fewestPhotos(string season, int t) {
    vector<int> count(26);
    int left = 0, ready = 0, best = 0;
    for (int right = 0; right < (int) season.size(); right++) {
        int added = season[right] - 'a';
        count[added]++;
        if (count[added] == t) ready++;
        while (ready == 4) {
            int length = right - left + 1;
            if (best == 0 || length < best) best = length;
            int gone = season[left] - 'a';
            if (count[gone] == t) ready--;
            count[gone]--;
            left++;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestPhotos(string season, int t) {
        int[] count = new int[26];
        int left = 0, ready = 0, best = 0;
        for (int right = 0; right < season.Length; right++) {
            int added = season[right] - 'a';
            count[added]++;
            if (count[added] == t) ready++;
            while (ready == 4) {
                int length = right - left + 1;
                if (best == 0 || length < best) best = length;
                int gone = season[left] - 'a';
                if (count[gone] == t) ready--;
                count[gone]--;
                left++;
            }
        }
        return best;
    }
}
`,c:`int fewestPhotos(char* season, int t) {
    int* count = calloc(26, sizeof(int));
    int left = 0, ready = 0, best = 0;
    for (int right = 0; right < (int) strlen(season); right++) {
        int added = season[right] - 'a';
        count[added]++;
        if (count[added] == t) ready++;
        while (ready == 4) {
            int length = right - left + 1;
            if (best == 0 || length < best) best = length;
            int gone = season[left] - 'a';
            if (count[gone] == t) ready--;
            count[gone]--;
            left++;
        }
    }
    return best;
}
`}},n1153:{question:"Songs play one after another. `minutes[i]` is the length of song i, and `slow[i]` is 1 if it is a slow song, and 0 if not.\nYou need music for a dinner. You choose neighbouring songs with a total length of at least `dinner` minutes, and at least one of them must be slow.\nReturn the smallest number of songs, or -1 if it is impossible.",limits:`- 1 to 100,000 songs, from 1 to 1,000 minutes
- dinner from 1 to 100,000,000`,note:`The songs with 9 and 3 minutes are long enough, but none of them is slow. The songs 4 and 9 make 13 minutes, and the first one is slow. So 2 songs are enough.`,hints:[`A window is good if two things are true. What do you count for each?`,`If a window is good, a larger window around it is good too. So this pattern fits.`,`While both things are true, write down the length, and take a song away on the left.`],solution:`Keep the total minutes and the number of slow songs in the window. Add songs on the right. While the window is long enough and has at least one slow song, compare its size with the best, and take away the song on the left. Both conditions can only get worse when the window shrinks, so nothing is missed. Time O(n), memory O(1).`,tests:{sig:`int fewestSongs(int[] minutes, int[] slow, int dinner)`,tests:[[[[4,9,3,5,6,2],[1,0,0,0,0,1],12],`2`],[[[5,5],[0,0],5],`-1`],[[[6],[0],18],`-1`],[[[4,2,3],[1,0,1],12],`-1`],[[[6,6,1,5,8],[1,0,0,0,0],17],`4`],[[[1,8,5,8,4,7],[1,0,1,0,0,0],7],`2`],[[[2,3,9,8,2,6,5,6],[0,0,1,0,0,0,0,1],4],`1`],[[[5,9,9,7,2,5,7,3,1,5],[0,1,0,1,0,1,0,0,1,1],3],`1`],[[[6,7,4,6,2,8,3,2,7,5,5,5],[1,0,0,0,0,0,0,0,0,0,1,0],16],`3`],[[[1,7,2,1,9,7,8,8,8,2,7,3,9,9],[0,1,0,0,0,0,0,0,1,0,0,0,0,0],11],`2`],[[[8,7,3,7,1,8,1,9,2,2,7,5,9,8,8,2],[0,1,0,0,1,1,0,0,1,0,0,0,0,0,0,0],11],`2`]],seed:153,speed:`17893`},answers:{java:`import java.util.*;

class Solution {
    static int fewestSongs(int[] minutes, int[] slow, int dinner) {
        int left = 0, total = 0, slowSongs = 0, best = -1;
        for (int right = 0; right < minutes.length; right++) {
            total += minutes[right];
            slowSongs += slow[right];
            while (total >= dinner && slowSongs > 0) {
                int songs = right - left + 1;
                if (best == -1 || songs < best) best = songs;
                total -= minutes[left];
                slowSongs -= slow[left];
                left++;
            }
        }
        return best;
    }
}
`,pseudo:`function fewestSongs(minutes, slow, dinner)
    left = 0
    total = 0
    slowSongs = 0
    best = -1
    for right from 0 to length(minutes) - 1
        total = total + minutes[right]
        slowSongs = slowSongs + slow[right]
        while total >= dinner and slowSongs > 0
            songs = right - left + 1
            if best == -1 or songs < best
                best = songs
            total = total - minutes[left]
            slowSongs = slowSongs - slow[left]
            left = left + 1
    return best`,python:`from prelude import *


def fewest_songs(minutes, slow, dinner):
    left = 0
    total = 0
    slow_songs = 0
    best = -1
    for right in range(len(minutes)):
        total += minutes[right]
        slow_songs += slow[right]
        while total >= dinner and slow_songs > 0:
            songs = right - left + 1
            if best == -1 or songs < best:
                best = songs
            total -= minutes[left]
            slow_songs -= slow[left]
            left += 1
    return best
`,cpp:`int fewestSongs(vector<int>& minutes, vector<int>& slow, int dinner) {
    int left = 0, total = 0, slowSongs = 0, best = -1;
    for (int right = 0; right < (int) minutes.size(); right++) {
        total += minutes[right];
        slowSongs += slow[right];
        while (total >= dinner && slowSongs > 0) {
            int songs = right - left + 1;
            if (best == -1 || songs < best) best = songs;
            total -= minutes[left];
            slowSongs -= slow[left];
            left++;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestSongs(int[] minutes, int[] slow, int dinner) {
        int left = 0, total = 0, slowSongs = 0, best = -1;
        for (int right = 0; right < minutes.Length; right++) {
            total += minutes[right];
            slowSongs += slow[right];
            while (total >= dinner && slowSongs > 0) {
                int songs = right - left + 1;
                if (best == -1 || songs < best) best = songs;
                total -= minutes[left];
                slowSongs -= slow[left];
                left++;
            }
        }
        return best;
    }
}
`,c:`int fewestSongs(int* minutes, int minutesSize, int* slow, int slowSize, int dinner) {
    int left = 0, total = 0, slowSongs = 0, best = -1;
    for (int right = 0; right < minutesSize; right++) {
        total += minutes[right];
        slowSongs += slow[right];
        while (total >= dinner && slowSongs > 0) {
            int songs = right - left + 1;
            if (best == -1 || songs < best) best = songs;
            total -= minutes[left];
            slowSongs -= slow[left];
            left++;
        }
    }
    return best;
}
`}},n1154:{question:"A long street has shops. `gold[i]` is the gold in shop i. The police know that a thief robbed some **neighbouring** shops, and that the gold from these shops was at least `loot`.\nThe police want to put cameras at **all other** shops to protect them. To plan for the worst case, they need to know the largest number of shops that can be outside the robbed part.\nBut the street is a **circle**: after the last shop comes the first one again.\nReturn the largest number of shops outside the robbed part, or -1 if all shops together have less than `loot`.",limits:`- 1 to 100,000 shops, gold from 0 to 10,000
- loot from 1 to 1,000,000,000`,note:`The last shop and the first shop are neighbours. Together they have 6 + 7 = 13. So the thief robbed only 2 shops, and 3 shops are outside.`,hints:[`Many shops outside means: few shops inside. So what do you look for?`,`How do you walk over the end of a circle? You can walk through the list twice.`,`The robbed part can’t have more than n shops. If all shops together are enough, the shortest part is never longer than that.`],solution:`The most shops are outside when the robbed part is as short as possible. So look for the shortest window with a sum of at least loot. Because the street is a circle, let the right side walk through the list twice, with the position i % n. First check that all shops together are enough. Then the shortest window has at most n shops, so no shop is counted twice in it. The answer is n minus its length. Time O(n), memory O(1).`,tests:{sig:`int mostOutside(int[] gold, int loot)`,tests:[[[[7,1,2,1,6],12],`3`],[[[1,2],4],`-1`],[[[3],3],`0`],[[[0,3,2],2],`2`],[[[1,4,3,3,4],1],`4`],[[[2,4,4,5,2,1],9],`4`],[[[0,4,0,5,4,0,4,5],15],`3`],[[[0,6,2,3,1,1,7,7,7,4],11],`8`],[[[6,8,0,6,10,4,2,4,9,3,10,0],40],`5`],[[[0,1,9,6,12,3,3,0,11,5,7,6,2,9],1],`13`],[[[8,13,7,3,4,9,7,8,8,14,3,1,4,13,14,14],60],`11`]],seed:154,speed:`75439`},answers:{java:`import java.util.*;

class Solution {
    static int mostOutside(int[] gold, int loot) {
        int n = gold.length;
        long all = 0;
        for (int g : gold) {
            all += g;
        }
        if (all < loot) return -1;
        int left = 0, shortest = n;
        long sum = 0;
        for (int right = 0; right < 2 * n; right++) {
            sum += gold[right % n];
            while (sum >= loot) {
                shortest = Math.min(shortest, right - left + 1);
                sum -= gold[left % n];
                left++;
            }
        }
        return n - shortest;
    }
}
`,pseudo:`function mostOutside(gold, loot)
    n = length(gold)
    all = 0
    for each g in gold
        all = all + g
    if all < loot
        return -1
    left = 0
    shortest = n
    sum = 0
    for right from 0 to 2 * n - 1
        sum = sum + gold[right % n]
        while sum >= loot
            shortest = min(shortest, right - left + 1)
            sum = sum - gold[left % n]
            left = left + 1
    return n - shortest`,python:`from prelude import *


def most_outside(gold, loot):
    n = len(gold)
    all_ = 0
    for g in gold:
        all_ += g
    if all_ < loot:
        return -1
    left = 0
    shortest = n
    total = 0
    for right in range(2 * n):
        total += gold[right % n]
        while total >= loot:
            shortest = min(shortest, right - left + 1)
            total -= gold[left % n]
            left += 1
    return n - shortest
`,cpp:`int mostOutside(vector<int>& gold, int loot) {
    int n = (int) gold.size();
    long long all = 0;
    for (int g : gold) {
        all += g;
    }
    if (all < loot) return -1;
    int left = 0, shortest = n;
    long long sum = 0;
    for (int right = 0; right < 2 * n; right++) {
        sum += gold[right % n];
        while (sum >= loot) {
            shortest = min(shortest, right - left + 1);
            sum -= gold[left % n];
            left++;
        }
    }
    return n - shortest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostOutside(int[] gold, int loot) {
        int n = gold.Length;
        long all = 0;
        foreach (int g in gold) {
            all += g;
        }
        if (all < loot) return -1;
        int left = 0, shortest = n;
        long sum = 0;
        for (int right = 0; right < 2 * n; right++) {
            sum += gold[right % n];
            while (sum >= loot) {
                shortest = Math.Min(shortest, right - left + 1);
                sum -= gold[left % n];
                left++;
            }
        }
        return n - shortest;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int mostOutside(int* gold, int goldSize, int loot) {
    int n = goldSize;
    long long all = 0;
    for (int i = 0; i < goldSize; i++) {
        int g = gold[i];
        all += g;
    }
    if (all < loot) return -1;
    int left = 0, shortest = n;
    long long sum = 0;
    for (int right = 0; right < 2 * n; right++) {
        sum += gold[right % n];
        while (sum >= loot) {
            shortest = min(shortest, right - left + 1);
            sum -= gold[left % n];
            left++;
        }
    }
    return n - shortest;
}
`}}};export{e as default};