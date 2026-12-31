var e={n1191:{question:"Buildings stand next to each other. Each one is 1 metre wide, and `height[i]` is its height. You hang **one** rectangular poster in front of them. It stands on the ground, and no part of it may be higher than a building behind it.\nAround the poster you put a ribbon. Return the length of the longest possible ribbon, so the largest value of 2 × (width + height).",limits:`- 1 to 100,000 buildings, heights from 1 to 1,000,000,000`,note:`A poster over all six buildings is 1 high: 2 × (6 + 1) = 14. A poster over the 6 and the 5: 2 × (2 + 5) = 14. The 6 alone: 2 × (1 + 6) = 14. A poster over 2, 6 and 5: 2 × (3 + 2) = 10. The best is 14.`,hints:[`The height of the best poster is the height of one of the buildings. Why?`,`For each building as the lowest one: how far left and right can the poster go?`,`A stack of rising heights gives you both borders when a building is taken off.`],solution:`The best poster touches the roof of its lowest building. So for each building, find the widest poster with exactly this height. It goes to the nearest lower building on both sides. Keep a stack of buildings with rising heights. When a lower building comes, take the higher ones off. Their right border is the new building, and their left border is the new top. The formula for the ribbon is the only difference to the largest area. Use a 64-bit number. Time O(n), memory O(n).`,tests:{sig:`long longestRibbon(int[] height)`,tests:[[[[2,6,5,1,1,1]],`14`],[[[4]],`10`],[[[2]],`6`],[[[2,1,1]],`8`],[[[1,2,4,2,1]],`12`],[[[3,1,5,2,5,5]],`14`],[[[2,1,4,2,2,4,4,1]],`18`],[[[6,4,4,7,5,2,1,6,5,2]],`22`],[[[2,5,9,7,7,5,8,1,1,9,4,4]],`26`],[[[3,1,5,7,11,8,12,3,2,3,12,4,5,8]],`30`],[[[10,8,13,14,6,6,11,12,12,3,10,5,5,6,2,14]],`36`]],seed:191,speed:`200006`},answers:{java:`import java.util.*;

class Solution {
    static long longestRibbon(int[] height) {
        int n = height.length;
        int[] stack = new int[n + 1];
        int count = 0;
        long best = 0;
        for (int i = 0; i <= n; i++) {
            int now = 0;
            if (i < n) now = height[i];
            while (count > 0 && height[stack[count - 1]] >= now) {
                long h = height[stack[count - 1]];
                count--;
                int left = -1;
                if (count > 0) left = stack[count - 1];
                best = Math.max(best, 2 * (h + i - left - 1));
            }
            stack[count] = i;
            count++;
        }
        return best;
    }
}
`,pseudo:`function longestRibbon(height)
    n = length(height)
    stack = new array of n + 1 times 0
    count = 0
    best = 0
    for i from 0 to n
        now = 0
        if i < n
            now = height[i]
        while count > 0 and height[stack[count - 1]] >= now
            h = height[stack[count - 1]]
            count = count - 1
            left = -1
            if count > 0
                left = stack[count - 1]
            best = max(best, 2 * (h + i - left - 1))
        stack[count] = i
        count = count + 1
    return best`,python:`from prelude import *


def longest_ribbon(height):
    n = len(height)
    stack = [0] * (n + 1)
    count = 0
    best = 0
    for i in range(n + 1):
        now = 0
        if i < n:
            now = height[i]
        while count > 0 and height[stack[count - 1]] >= now:
            h = height[stack[count - 1]]
            count -= 1
            left = -1
            if count > 0:
                left = stack[count - 1]
            best = max(best, 2 * (h + i - left - 1))
        stack[count] = i
        count += 1
    return best
`,cpp:`long long longestRibbon(vector<int>& height) {
    int n = (int) height.size();
    vector<int> stack(n + 1);
    int count = 0;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        int now = 0;
        if (i < n) now = height[i];
        while (count > 0 && height[stack[count - 1]] >= now) {
            long long h = height[stack[count - 1]];
            count--;
            int left = -1;
            if (count > 0) left = stack[count - 1];
            best = max(best, 2 * (h + i - left - 1));
        }
        stack[count] = i;
        count++;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LongestRibbon(int[] height) {
        int n = height.Length;
        int[] stack = new int[n + 1];
        int count = 0;
        long best = 0;
        for (int i = 0; i <= n; i++) {
            int now = 0;
            if (i < n) now = height[i];
            while (count > 0 && height[stack[count - 1]] >= now) {
                long h = height[stack[count - 1]];
                count--;
                int left = -1;
                if (count > 0) left = stack[count - 1];
                best = Math.Max(best, 2 * (h + i - left - 1));
            }
            stack[count] = i;
            count++;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

long long longestRibbon(int* height, int heightSize) {
    int n = heightSize;
    int* stack = calloc(n + 1, sizeof(int));
    int count = 0;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        int now = 0;
        if (i < n) now = height[i];
        while (count > 0 && height[stack[count - 1]] >= now) {
            long long h = height[stack[count - 1]];
            count--;
            int left = -1;
            if (count > 0) left = stack[count - 1];
            best = max(best, 2 * (h + i - left - 1));
        }
        stack[count] = i;
        count++;
    }
    return best;
}
`}},n1192:{question:"People stand in a row, and `height[i]` is the height of person i. Each person looks to the left and to the right. They see everybody up to the first person who is **taller** than they are. They don’t see this taller person, and nobody behind them. A person of the same height does not stop the view.\nReturn the position of the person who sees the most people in total. If there are several, return the smallest position.",limits:`- 1 to 100,000 people, heights from 1 to 1,000,000,000`,note:`The person with 9 sees all 5 others. The person with 8 sees 3, 5, 5 and 2, and that is 4. So the answer is position 5.`,hints:[`For each person, find the first taller one on the left and on the right.`,`You know a stack that finds the next larger number. Which people wait in it?`,`With both borders, the number of people in between is right - left - 2.`],solution:`For each person, find the nearest taller person on both sides. Walk from left to right with a stack of falling heights. Remove everybody who is not taller than the new person. What is on top now is the border on the left. Do the same from right to left for the other border. Without a taller person, the border is -1 or n. The person sees right - left - 2 others. Take the first position with the largest number. Time O(n), memory O(n).`,tests:{sig:`int widestView(int[] height)`,tests:[[[[3,8,5,5,2,9]],`5`],[[[1,1]],`0`],[[[1]],`0`],[[[3,2,2]],`0`],[[[3,1,4,2,2]],`2`],[[[2,3,2,1,5,5]],`4`],[[[3,6,2,2,6,3,3,6]],`1`],[[[5,2,8,7,6,1,5,4,2,4]],`2`],[[[10,7,10,3,1,9,6,9,8,2,1,9]],`0`],[[[10,10,12,2,7,6,10,8,9,3,1,9,3,12]],`2`],[[[12,2,6,13,1,1,3,14,2,14,13,14,15,6,5,11]],`12`]],seed:192,speed:`63518`},answers:{java:`import java.util.*;

class Solution {
    static int widestView(int[] height) {
        int n = height.length;
        int[] left = new int[n];
        int[] stack = new int[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
            left[i] = -1;
            if (count > 0) left[i] = stack[count - 1];
            stack[count] = i;
            count++;
        }
        count = 0;
        int best = 0, bestSeen = -1;
        for (int i = n - 1; i >= 0; i--) {
            while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
            int right = n;
            if (count > 0) right = stack[count - 1];
            stack[count] = i;
            count++;
            int seen = right - left[i] - 2;
            if (seen >= bestSeen) {
                bestSeen = seen;
                best = i;
            }
        }
        return best;
    }
}
`,pseudo:`function widestView(height)
    n = length(height)
    left = new array of n times 0
    stack = new array of n times 0
    count = 0
    for i from 0 to n - 1
        while count > 0 and height[stack[count - 1]] <= height[i]
            count = count - 1
        left[i] = -1
        if count > 0
            left[i] = stack[count - 1]
        stack[count] = i
        count = count + 1
    count = 0
    best = 0
    bestSeen = -1
    for i from n - 1 down to 0
        while count > 0 and height[stack[count - 1]] <= height[i]
            count = count - 1
        right = n
        if count > 0
            right = stack[count - 1]
        stack[count] = i
        count = count + 1
        seen = right - left[i] - 2
        if seen >= bestSeen
            bestSeen = seen
            best = i
    return best`,python:`from prelude import *


def widest_view(height):
    n = len(height)
    left = [0] * n
    stack = [0] * n
    count = 0
    for i in range(n):
        while count > 0 and height[stack[count - 1]] <= height[i]:
            count -= 1
        left[i] = -1
        if count > 0:
            left[i] = stack[count - 1]
        stack[count] = i
        count += 1
    count = 0
    best = 0
    best_seen = -1
    for i in range(n - 1, -1, -1):
        while count > 0 and height[stack[count - 1]] <= height[i]:
            count -= 1
        right = n
        if count > 0:
            right = stack[count - 1]
        stack[count] = i
        count += 1
        seen = right - left[i] - 2
        if seen >= best_seen:
            best_seen = seen
            best = i
    return best
`,cpp:`int widestView(vector<int>& height) {
    int n = (int) height.size();
    vector<int> left(n);
    vector<int> stack(n);
    int count = 0;
    for (int i = 0; i < n; i++) {
        while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
        left[i] = -1;
        if (count > 0) left[i] = stack[count - 1];
        stack[count] = i;
        count++;
    }
    count = 0;
    int best = 0, bestSeen = -1;
    for (int i = n - 1; i >= 0; i--) {
        while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
        int right = n;
        if (count > 0) right = stack[count - 1];
        stack[count] = i;
        count++;
        int seen = right - left[i] - 2;
        if (seen >= bestSeen) {
            bestSeen = seen;
            best = i;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WidestView(int[] height) {
        int n = height.Length;
        int[] left = new int[n];
        int[] stack = new int[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
            left[i] = -1;
            if (count > 0) left[i] = stack[count - 1];
            stack[count] = i;
            count++;
        }
        count = 0;
        int best = 0, bestSeen = -1;
        for (int i = n - 1; i >= 0; i--) {
            while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
            int right = n;
            if (count > 0) right = stack[count - 1];
            stack[count] = i;
            count++;
            int seen = right - left[i] - 2;
            if (seen >= bestSeen) {
                bestSeen = seen;
                best = i;
            }
        }
        return best;
    }
}
`,c:`int widestView(int* height, int heightSize) {
    int n = heightSize;
    int* left = calloc(n, sizeof(int));
    int* stack = calloc(n, sizeof(int));
    int count = 0;
    for (int i = 0; i < n; i++) {
        while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
        left[i] = -1;
        if (count > 0) left[i] = stack[count - 1];
        stack[count] = i;
        count++;
    }
    count = 0;
    int best = 0, bestSeen = -1;
    for (int i = n - 1; i >= 0; i--) {
        while (count > 0 && height[stack[count - 1]] <= height[i]) count--;
        int right = n;
        if (count > 0) right = stack[count - 1];
        stack[count] = i;
        count++;
        int seen = right - left[i] - 2;
        if (seen >= bestSeen) {
            bestSeen = seen;
            best = i;
        }
    }
    return best;
}
`}},n1193:{question:`Players stand in a row, and \`size[i]\` is the size of player i. A photo shows **two or more** neighbouring players.
The photo is good if one player is larger than all the others in it, and this player stands at the left or at the right edge of the photo.
Return the number of good photos.`,limits:`- 1 to 100,000 players, sizes from 1 to 1,000,000,000`,note:`The 4 is at the left edge of "4 2" and "4 2 3". The 3 is at the right edge of "2 3". The 6 is at the right edge of "3 6", "2 3 6" and "4 2 3 6". That makes 6.`,hints:[`Don’t think about photos. Think about one player: in how many good photos are they the captain?`,`With the captain at the left edge, the photo can go on to the right until somebody comes who is at least as large.`,`So you need two borders for each player. No photo is counted twice, because it has only one captain.`],solution:`Count for each player the photos in which they are the captain. At the left edge, the photo can end at any place before the next player who is at least as large. That is right - i - 1 photos. At the right edge, it is i - left - 1 photos. Together that is right - left - 2. A stack finds both borders in one walk: a new player removes all smaller ones, and is their right border. An equal player is also a border, so remove them too. But for the new player, an equal player is the border on the left. Use a 64-bit number. Time O(n), memory O(n).`,tests:{sig:`long goodPhotos(int[] size)`,tests:[[[[4,2,3,6]],`6`],[[[5,5]],`0`],[[[3]],`0`],[[[3,1,3]],`2`],[[[4,3,2,3,2]],`7`],[[[3,2,3,1,1,4]],`9`],[[[3,2,5,4,6,5,6,1]],`11`],[[[8,7,3,3,2,2,8,6,3,6]],`21`],[[[2,8,6,4,5,1,1,9,4,10,4,7]],`33`],[[[5,3,5,5,5,2,8,5,7,8,3,12,12,11]],`27`],[[[6,4,7,12,10,8,13,5,3,5,12,3,5,11,4,1]],`40`]],seed:193,speed:`3438861128`},answers:{java:`import java.util.*;

class Solution {
    static long goodPhotos(int[] size) {
        int n = size.length;
        int[] stack = new int[n];
        int count = 0;
        long photos = 0;
        for (int i = 0; i < n; i++) {
            while (count > 0 && size[stack[count - 1]] < size[i]) {
                photos += i - stack[count - 1] - 1;
                count--;
            }
            int left = -1;
            if (count > 0) left = stack[count - 1];
            photos += i - left - 1;
            if (count > 0 && size[left] == size[i]) {
                photos += i - left - 1;
                count--;
            }
            stack[count] = i;
            count++;
        }
        while (count > 0) {
            photos += n - stack[count - 1] - 1;
            count--;
        }
        return photos;
    }
}
`,pseudo:`function goodPhotos(size)
    n = length(size)
    stack = new array of n times 0
    count = 0
    photos = 0
    for i from 0 to n - 1
        while count > 0 and size[stack[count - 1]] < size[i]
            photos = photos + i - stack[count - 1] - 1
            count = count - 1
        left = -1
        if count > 0
            left = stack[count - 1]
        photos = photos + i - left - 1
        if count > 0 and size[left] == size[i]
            photos = photos + i - left - 1
            count = count - 1
        stack[count] = i
        count = count + 1
    while count > 0
        photos = photos + n - stack[count - 1] - 1
        count = count - 1
    return photos`,python:`from prelude import *


def good_photos(size):
    n = len(size)
    stack = [0] * n
    count = 0
    photos = 0
    for i in range(n):
        while count > 0 and size[stack[count - 1]] < size[i]:
            photos += i - stack[count - 1] - 1
            count -= 1
        left = -1
        if count > 0:
            left = stack[count - 1]
        photos += i - left - 1
        if count > 0 and size[left] == size[i]:
            photos += i - left - 1
            count -= 1
        stack[count] = i
        count += 1
    while count > 0:
        photos += n - stack[count - 1] - 1
        count -= 1
    return photos
`,cpp:`long long goodPhotos(vector<int>& size) {
    int n = (int) size.size();
    vector<int> stack(n);
    int count = 0;
    long long photos = 0;
    for (int i = 0; i < n; i++) {
        while (count > 0 && size[stack[count - 1]] < size[i]) {
            photos += i - stack[count - 1] - 1;
            count--;
        }
        int left = -1;
        if (count > 0) left = stack[count - 1];
        photos += i - left - 1;
        if (count > 0 && size[left] == size[i]) {
            photos += i - left - 1;
            count--;
        }
        stack[count] = i;
        count++;
    }
    while (count > 0) {
        photos += n - stack[count - 1] - 1;
        count--;
    }
    return photos;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long GoodPhotos(int[] size) {
        int n = size.Length;
        int[] stack = new int[n];
        int count = 0;
        long photos = 0;
        for (int i = 0; i < n; i++) {
            while (count > 0 && size[stack[count - 1]] < size[i]) {
                photos += i - stack[count - 1] - 1;
                count--;
            }
            int left = -1;
            if (count > 0) left = stack[count - 1];
            photos += i - left - 1;
            if (count > 0 && size[left] == size[i]) {
                photos += i - left - 1;
                count--;
            }
            stack[count] = i;
            count++;
        }
        while (count > 0) {
            photos += n - stack[count - 1] - 1;
            count--;
        }
        return photos;
    }
}
`,c:`long long goodPhotos(int* size, int sizeSize) {
    int n = sizeSize;
    int* stack = calloc(n, sizeof(int));
    int count = 0;
    long long photos = 0;
    for (int i = 0; i < n; i++) {
        while (count > 0 && size[stack[count - 1]] < size[i]) {
            photos += i - stack[count - 1] - 1;
            count--;
        }
        int left = -1;
        if (count > 0) left = stack[count - 1];
        photos += i - left - 1;
        if (count > 0 && size[left] == size[i]) {
            photos += i - left - 1;
            count--;
        }
        stack[count] = i;
        count++;
    }
    while (count > 0) {
        photos += n - stack[count - 1] - 1;
        count--;
    }
    return photos;
}
`}},n1194:{question:`Houses stand in a **circle** around a square. After the last house comes the first one again. Each house is 1 metre wide, and \`height[i]\` is its height.
You hang one poster in front of neighbouring houses. It stands on the ground, and it may not be higher than any house behind it. It can go over the place where the last house meets the first one, but it can’t cover a house twice.
Return the largest possible area.`,limits:`- 1 to 100,000 houses, heights from 1 to 1,000,000,000`,note:`The houses with 4, 6 and 5 are neighbours in the circle. A poster over them is 3 wide and 4 high: 12.`,hints:[`How would you solve it if the houses stood in a straight row?`,`Write the row down twice, one after the other. Then each part of the circle is also a part of this long row.`,`In the long row, a poster can be wider than the circle. What do you do then?`],solution:`Write the list twice, so that each part of the circle is a normal part of the long list. Then use the stack for the largest rectangle. When a house is taken off, its borders are the new house and the new top. The width is at most n, because no house may be covered twice. If it is larger, use n. The height is still allowed then, because all houses in between are high enough. Use a 64-bit number. Time O(n), memory O(n).`,tests:{sig:`long largestPoster(int[] height)`,tests:[[[[5,1,2,4,6]],`12`],[[[3,3]],`6`],[[[3]],`3`],[[[1,1,2]],`3`],[[[1,3,2,4,4]],`8`],[[[4,4,4,3,5,3]],`18`],[[[2,3,1,3,6,4,2,5]],`14`],[[[2,4,2,2,1,4,8,7,1,4]],`14`],[[[9,5,1,10,7,2,10,3,7,2,2,6]],`22`],[[[4,12,8,8,8,11,4,12,12,11,4,7,6,11]],`56`],[[[8,4,15,5,12,7,14,10,14,4,10,11,11,5,8,7]],`64`]],seed:194,speed:`1250066332050`},answers:{java:`import java.util.*;

class Solution {
    static long largestPoster(int[] height) {
        int n = height.length;
        int[] stack = new int[2 * n + 1];
        int count = 0;
        long best = 0;
        for (int i = 0; i <= 2 * n; i++) {
            int now = 0;
            if (i < 2 * n) now = height[i % n];
            while (count > 0 && height[stack[count - 1] % n] >= now) {
                long h = height[stack[count - 1] % n];
                count--;
                int left = -1;
                if (count > 0) left = stack[count - 1];
                best = Math.max(best, h * Math.min(n, i - left - 1));
            }
            stack[count] = i;
            count++;
        }
        return best;
    }
}
`,pseudo:`function largestPoster(height)
    n = length(height)
    stack = new array of 2 * n + 1 times 0
    count = 0
    best = 0
    for i from 0 to 2 * n
        now = 0
        if i < 2 * n
            now = height[i % n]
        while count > 0 and height[stack[count - 1] % n] >= now
            h = height[stack[count - 1] % n]
            count = count - 1
            left = -1
            if count > 0
                left = stack[count - 1]
            best = max(best, h * min(n, i - left - 1))
        stack[count] = i
        count = count + 1
    return best`,python:`from prelude import *


def largest_poster(height):
    n = len(height)
    stack = [0] * (2 * n + 1)
    count = 0
    best = 0
    for i in range(2 * n + 1):
        now = 0
        if i < 2 * n:
            now = height[i % n]
        while count > 0 and height[stack[count - 1] % n] >= now:
            h = height[stack[count - 1] % n]
            count -= 1
            left = -1
            if count > 0:
                left = stack[count - 1]
            best = max(best, h * min(n, i - left - 1))
        stack[count] = i
        count += 1
    return best
`,cpp:`long long largestPoster(vector<int>& height) {
    int n = (int) height.size();
    vector<int> stack(2 * n + 1);
    int count = 0;
    long long best = 0;
    for (int i = 0; i <= 2 * n; i++) {
        int now = 0;
        if (i < 2 * n) now = height[i % n];
        while (count > 0 && height[stack[count - 1] % n] >= now) {
            long long h = height[stack[count - 1] % n];
            count--;
            int left = -1;
            if (count > 0) left = stack[count - 1];
            best = max(best, h * min(n, i - left - 1));
        }
        stack[count] = i;
        count++;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LargestPoster(int[] height) {
        int n = height.Length;
        int[] stack = new int[2 * n + 1];
        int count = 0;
        long best = 0;
        for (int i = 0; i <= 2 * n; i++) {
            int now = 0;
            if (i < 2 * n) now = height[i % n];
            while (count > 0 && height[stack[count - 1] % n] >= now) {
                long h = height[stack[count - 1] % n];
                count--;
                int left = -1;
                if (count > 0) left = stack[count - 1];
                best = Math.Max(best, h * Math.Min(n, i - left - 1));
            }
            stack[count] = i;
            count++;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

long long largestPoster(int* height, int heightSize) {
    int n = heightSize;
    int* stack = calloc(2 * n + 1, sizeof(int));
    int count = 0;
    long long best = 0;
    for (int i = 0; i <= 2 * n; i++) {
        int now = 0;
        if (i < 2 * n) now = height[i % n];
        while (count > 0 && height[stack[count - 1] % n] >= now) {
            long long h = height[stack[count - 1] % n];
            count--;
            int left = -1;
            if (count > 0) left = stack[count - 1];
            best = max(best, h * min(n, i - left - 1));
        }
        stack[count] = i;
        count++;
    }
    return best;
}
`}}};export{e as default};