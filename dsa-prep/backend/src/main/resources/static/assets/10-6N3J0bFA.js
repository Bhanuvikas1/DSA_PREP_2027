var e={n1101:{question:`A shelf holds thin books and thick books. \`shelf[i]\` is 0 for a thin book and 1 for a thick one.
The shelf is tidy if all thin books stand together on one side, and all thick books on the other side. It doesn’t matter which side is which.
In one move, you take any two books and let them change places. Return the smallest number of moves.`,limits:`- 1 to 100,000 books`,note:`With the thick books on the left, only the book at position 1 is wrong there, and the one at position 3 is wrong on the right. One move is enough. With the thin books on the left, you need two moves.`,hints:[`First decide: thin books on the left. Which books stand on the wrong side?`,`Each move can repair two wrong books, one from each side. So count the wrong ones on only one side.`,`Do the same for the other order, and take the smaller number.`],solution:`Count the thin books, say z. If they go to the left, the first z places are for them. Each thick book in these places is wrong, and one move swaps it with a thin book from the other side. So the number of moves is the number of thick books in the first z places. For the other order, there are n - z places for thick books on the left, and you count the thin books there. Take the smaller number. Time O(n), memory O(1).`,tests:{sig:`int fewestMoves(int[] shelf)`,tests:[[[[1,0,1,1,0,0]],`1`],[[[1,1,0]],`0`],[[[1,0]],`0`],[[[0,1,0,0,1,1]],`1`],[[[1,1,1,0,1,1,1,0,1,1]],`2`],[[[1,1,0,0,1,1,1,0,1,0,1,1]],`2`],[[[0,0,1,0,0,1,0,1,0,1,0,1,0,1,0,0]],`4`],[[[1,0,0,0,0,1,0,1,1,0,1,0,1,1,0,0,0,1,0,0]],`5`],[[[1,0,1,1,1,0,1,0,0,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1]],`5`],[[[0,0,1,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,1,0,0,1,0,1,0,1,0,0]],`5`],[[[0,0,1,0,0,0,1,0,0,0,1,1,0,0,0,1,0,1,0,1,0,0,1,1,1,0,1,1,0,0,1,0]],`6`]],seed:101,speed:`24974`},answers:{java:`import java.util.*;

class Solution {
    static int fewestMoves(int[] shelf) {
        int n = shelf.length, thin = 0;
        for (int book : shelf) {
            if (book == 0) thin++;
        }
        int thinLeft = 0, thickLeft = 0;
        for (int i = 0; i < n; i++) {
            if (i < thin && shelf[i] == 1) thinLeft++;
            if (i < n - thin && shelf[i] == 0) thickLeft++;
        }
        return Math.min(thinLeft, thickLeft);
    }
}
`,pseudo:`function fewestMoves(shelf)
    n = length(shelf)
    thin = 0
    for each book in shelf
        if book == 0
            thin = thin + 1
    thinLeft = 0
    thickLeft = 0
    for i from 0 to n - 1
        if i < thin and shelf[i] == 1
            thinLeft = thinLeft + 1
        if i < n - thin and shelf[i] == 0
            thickLeft = thickLeft + 1
    return min(thinLeft, thickLeft)`,python:`from prelude import *


def fewest_moves(shelf):
    n = len(shelf)
    thin = 0
    for book in shelf:
        if book == 0:
            thin += 1
    thin_left = 0
    thick_left = 0
    for i in range(n):
        if i < thin and shelf[i] == 1:
            thin_left += 1
        if i < n - thin and shelf[i] == 0:
            thick_left += 1
    return min(thin_left, thick_left)
`,cpp:`int fewestMoves(vector<int>& shelf) {
    int n = (int) shelf.size(), thin = 0;
    for (int book : shelf) {
        if (book == 0) thin++;
    }
    int thinLeft = 0, thickLeft = 0;
    for (int i = 0; i < n; i++) {
        if (i < thin && shelf[i] == 1) thinLeft++;
        if (i < n - thin && shelf[i] == 0) thickLeft++;
    }
    return min(thinLeft, thickLeft);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestMoves(int[] shelf) {
        int n = shelf.Length, thin = 0;
        foreach (int book in shelf) {
            if (book == 0) thin++;
        }
        int thinLeft = 0, thickLeft = 0;
        for (int i = 0; i < n; i++) {
            if (i < thin && shelf[i] == 1) thinLeft++;
            if (i < n - thin && shelf[i] == 0) thickLeft++;
        }
        return Math.Min(thinLeft, thickLeft);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fewestMoves(int* shelf, int shelfSize) {
    int n = shelfSize, thin = 0;
    for (int j = 0; j < shelfSize; j++) {
        int book = shelf[j];
        if (book == 0) thin++;
    }
    int thinLeft = 0, thickLeft = 0;
    for (int i = 0; i < n; i++) {
        if (i < thin && shelf[i] == 1) thinLeft++;
        if (i < n - thin && shelf[i] == 0) thickLeft++;
    }
    return min(thinLeft, thickLeft);
}
`}},n1102:{question:"A robot takes parcels from a belt, one after another. `weight[i]` is the weight of parcel i. It puts them on a long shelf with exactly one place for each parcel:\n- A parcel lighter than `low` goes to the first free place from the left.\n- A parcel heavier than `high` goes to the first free place from the right.\n- All other parcels wait. At the end, the robot puts them into the free places in the middle, from left to right, in the order in which they came.\nReturn the weights on the shelf from left to right.",limits:`- 1 to 100,000 parcels, weights from 1 to 1,000,000,000
- low is not larger than high`,note:`2 and 1 are lighter than 4, so they go to the left. 9 goes to the last place, and then 8 to the place before it. 5, 7 and 4 waited, and they fill the middle.`,hints:[`Remember two positions: the next free place on the left, and the next free place on the right.`,`The heavy parcels stand in the opposite order. The first one is at the very end.`,`After the first walk, the free places are exactly between your two positions. Walk once more for the middle parcels.`],solution:`Keep two positions: the next free place from the left and the next one from the right. In the first walk, put each light parcel on the left place and each heavy parcel on the right place, and move that position. After this, exactly the places for the middle parcels are free. In the second walk, put the middle parcels there, from left to right. Time O(n). The shelf itself needs O(n) memory, and apart from it, you only need two positions.`,tests:{sig:`int[] shelf(int[] weight, int low, int high)`,tests:[[[[5,9,2,7,8,1,4],4,7],`[2,1,5,7,4,8,9]`],[[[3],1,5],`[3]`],[[[8],2,6],`[8]`],[[[5,6,3],2,8],`[5,6,3]`],[[[4,9,9,8,8],3,5],`[4,8,8,9,9]`],[[[5,9,6,7,1,4],3,8],`[1,5,6,7,4,9]`],[[[6,9,5,9,9,2,5,9],4,7],`[2,6,5,5,9,9,9,9]`],[[[9,4,8,3,5,4,7,6,1,6],2,8],`[1,4,8,3,5,4,7,6,6,9]`],[[[8,3,8,1,3,4,3,2,7,7,5,6],4,6],`[3,1,3,3,2,4,5,6,7,7,8,8]`],[[[1,3,9,8,9,6,3,6,9,6,4,7,8,3],3,7],`[1,3,6,3,6,6,4,7,3,8,9,9,8,9]`],[[[3,7,4,7,5,3,8,4,9,8,9,1,1,9,2,6],3,6],`[1,1,2,3,4,5,3,4,6,9,9,8,9,8,7,7]`]],seed:102,speed:`#988933:be3abf4f`},answers:{java:`import java.util.*;

class Solution {
    static int[] shelf(int[] weight, int low, int high) {
        int[] shelf = new int[weight.length];
        int left = 0, right = weight.length - 1;
        for (int w : weight) {
            if (w < low) {
                shelf[left] = w;
                left++;
            } else if (w > high) {
                shelf[right] = w;
                right--;
            }
        }
        for (int w : weight) {
            if (w >= low && w <= high) {
                shelf[left] = w;
                left++;
            }
        }
        return shelf;
    }
}
`,pseudo:`function shelf(weight, low, high)
    shelf = new array of length(weight) times 0
    left = 0
    right = length(weight) - 1
    for each w in weight
        if w < low
            shelf[left] = w
            left = left + 1
        else if w > high
            shelf[right] = w
            right = right - 1
    for each w in weight
        if w >= low and w <= high
            shelf[left] = w
            left = left + 1
    return shelf`,python:`from prelude import *


def shelf(weight, low, high):
    shelf = [0] * len(weight)
    left = 0
    right = len(weight) - 1
    for w in weight:
        if w < low:
            shelf[left] = w
            left += 1
        elif w > high:
            shelf[right] = w
            right -= 1
    for w in weight:
        if w >= low and w <= high:
            shelf[left] = w
            left += 1
    return shelf
`,cpp:`vector<int> shelf(vector<int>& weight, int low, int high) {
    vector<int> shelf((int) weight.size());
    int left = 0, right = (int) weight.size() - 1;
    for (int w : weight) {
        if (w < low) {
            shelf[left] = w;
            left++;
        } else if (w > high) {
            shelf[right] = w;
            right--;
        }
    }
    for (int w : weight) {
        if (w >= low && w <= high) {
            shelf[left] = w;
            left++;
        }
    }
    return shelf;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Shelf(int[] weight, int low, int high) {
        int[] shelf = new int[weight.Length];
        int left = 0, right = weight.Length - 1;
        foreach (int w in weight) {
            if (w < low) {
                shelf[left] = w;
                left++;
            } else if (w > high) {
                shelf[right] = w;
                right--;
            }
        }
        foreach (int w in weight) {
            if (w >= low && w <= high) {
                shelf[left] = w;
                left++;
            }
        }
        return shelf;
    }
}
`,c:`int* shelf(int* weight, int weightSize, int low, int high, int* returnSize) {
    int* shelf = calloc(weightSize, sizeof(int));
    int left = 0, right = weightSize - 1;
    for (int i = 0; i < weightSize; i++) {
        int w = weight[i];
        if (w < low) {
            shelf[left] = w;
            left++;
        } else if (w > high) {
            shelf[right] = w;
            right--;
        }
    }
    for (int i = 0; i < weightSize; i++) {
        int w = weight[i];
        if (w >= low && w <= high) {
            shelf[left] = w;
            left++;
        }
    }
    *returnSize = weightSize;
    return shelf;
}
`}},n1103:{question:"`wall[i]` is the height of wall i. All walls stand next to each other, and each one is one metre wide. After heavy rain, water stays between higher walls. At both ends of the row, water runs away.\nA fish needs deep water. Return the depth of the water at the deepest place, or 0 if no water stays.",limits:`- 1 to 100,000 walls, heights from 0 to 1,000,000,000`,note:`Over the wall of height 1, the water rises to 3, so it is 2 deep. Over the wall of height 0, it rises only to 2, because it runs away on the right. It is 2 deep there too. The answer is 2.`,hints:[`How high can the water rise over one place? Look at the highest wall on each side.`,`The lower one of these two walls decides. The depth is this height minus the wall itself.`,`With one finger on each end, you always know enough about the lower side.`],solution:`Over each wall, the water rises to the lower one of the two highest walls to its left and to its right. Put a finger on each end, and remember the highest wall seen from each side. The side with the lower maximum is certain, so work out its depth, compare it with the best, and move that finger. Time O(n), memory O(1).`,tests:{sig:`int deepest(int[] wall)`,tests:[[[[3,1,2,5,0,2]],`2`],[[[1,2,3]],`0`],[[[0,2]],`0`],[[[1,0,0,3]],`1`],[[[2,1,6,2,6,4]],`4`],[[[3,7,2,0,5,2,2]],`5`],[[[8,3,7,5,1,7,8,7,2]],`7`],[[[4,3,0,1,3,1,3,1,7,7,3]],`4`],[[[6,9,3,12,8,1,10,9,7,12,5,12,8]],`11`],[[[7,5,4,8,10,6,3,11,6,7,10,12,3,5,1]],`7`],[[[10,17,3,16,13,9,13,2,4,11,8,6,11,2,5,17,14]],`15`]],seed:103,speed:`443836355`},answers:{java:`import java.util.*;

class Solution {
    static int deepest(int[] wall) {
        int l = 0, r = wall.length - 1;
        int leftMax = 0, rightMax = 0, best = 0;
        while (l <= r) {
            leftMax = Math.max(leftMax, wall[l]);
            rightMax = Math.max(rightMax, wall[r]);
            if (leftMax <= rightMax) {
                best = Math.max(best, leftMax - wall[l]);
                l++;
            } else {
                best = Math.max(best, rightMax - wall[r]);
                r--;
            }
        }
        return best;
    }
}
`,pseudo:`function deepest(wall)
    l = 0
    r = length(wall) - 1
    leftMax = 0
    rightMax = 0
    best = 0
    while l <= r
        leftMax = max(leftMax, wall[l])
        rightMax = max(rightMax, wall[r])
        if leftMax <= rightMax
            best = max(best, leftMax - wall[l])
            l = l + 1
        else
            best = max(best, rightMax - wall[r])
            r = r - 1
    return best`,python:`from prelude import *


def deepest(wall):
    l = 0
    r = len(wall) - 1
    left_max = 0
    right_max = 0
    best = 0
    while l <= r:
        left_max = max(left_max, wall[l])
        right_max = max(right_max, wall[r])
        if left_max <= right_max:
            best = max(best, left_max - wall[l])
            l += 1
        else:
            best = max(best, right_max - wall[r])
            r -= 1
    return best
`,cpp:`int deepest(vector<int>& wall) {
    int l = 0, r = (int) wall.size() - 1;
    int leftMax = 0, rightMax = 0, best = 0;
    while (l <= r) {
        leftMax = max(leftMax, wall[l]);
        rightMax = max(rightMax, wall[r]);
        if (leftMax <= rightMax) {
            best = max(best, leftMax - wall[l]);
            l++;
        } else {
            best = max(best, rightMax - wall[r]);
            r--;
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Deepest(int[] wall) {
        int l = 0, r = wall.Length - 1;
        int leftMax = 0, rightMax = 0, best = 0;
        while (l <= r) {
            leftMax = Math.Max(leftMax, wall[l]);
            rightMax = Math.Max(rightMax, wall[r]);
            if (leftMax <= rightMax) {
                best = Math.Max(best, leftMax - wall[l]);
                l++;
            } else {
                best = Math.Max(best, rightMax - wall[r]);
                r--;
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int deepest(int* wall, int wallSize) {
    int l = 0, r = wallSize - 1;
    int leftMax = 0, rightMax = 0, best = 0;
    while (l <= r) {
        leftMax = max(leftMax, wall[l]);
        rightMax = max(rightMax, wall[r]);
        if (leftMax <= rightMax) {
            best = max(best, leftMax - wall[l]);
            l++;
        } else {
            best = max(best, rightMax - wall[r]);
            r--;
        }
    }
    return best;
}
`}},n1104:{question:`You walk along a path, and \`height[i]\` is the height of place i. For a painting, you look for three places in this order: first a hill, later a lake, and later another hill. The places don’t have to be neighbours.
The painting is worth the height of the first hill, minus the height of the lake, plus the height of the second hill.
Return the largest value that you can get.`,limits:`- 3 to 100,000 places
- heights from -100,000,000 to 100,000,000. Places below the sea have a negative height.`,note:`7 - 1 + 6 = 12. The first hill is at position 1, the lake at position 4, and the second hill at position 5. With the lake at position 2, you get only 7 - 2 + 6 = 11.`,hints:[`Fix the lake. Which hill on its left and which hill on its right do you want?`,`The highest one on each side. Can you prepare these heights before?`,`Prepare the highest place on the right of each position. Keep the highest one on the left while you walk.`],solution:`Fix the lake. Then you want the highest place before it and the highest place after it. First walk from the right and store for each position the highest place after it. Then walk from the left, keep the highest place so far, and try each position as the lake. All values can be negative, so don’t start with 0 as the best one. Time O(n), memory O(n).`,tests:{sig:`int bestPainting(int[] height)`,tests:[[[[4,7,2,5,1,6]],`12`],[[[-1,-2,-3]],`-2`],[[[1,0,0]],`1`],[[[0,4,1,-3,1]],`8`],[[[6,7,-1,8,4,-3,-1]],`16`],[[[-4,2,1,-5,3,10,8,-1]],`17`],[[[5,10,2,2,-4,9,0,7,12,2]],`26`],[[[-3,14,12,-4,16,-7,-8,10,0,1,0,14]],`38`],[[[20,-5,-9,16,10,-7,2,-7,0,3,-6,-6,13,-4]],`45`],[[[24,1,14,13,7,18,20,-1,16,-6,-11,12,9,23,18,0]],`58`],[[[18,-6,18,28,8,2,-5,16,19,20,29,-14,-9,6,5,2,-11,17]],`62`]],seed:104,speed:`299989639`},answers:{java:`import java.util.*;

class Solution {
    static int bestPainting(int[] height) {
        int n = height.length;
        int[] after = new int[n];
        after[n - 2] = height[n - 1];
        for (int i = n - 3; i >= 0; i--) {
            after[i] = Math.max(after[i + 1], height[i + 1]);
        }
        int before = height[0], best = Integer.MIN_VALUE;
        for (int i = 1; i < n - 1; i++) {
            best = Math.max(best, before - height[i] + after[i]);
            before = Math.max(before, height[i]);
        }
        return best;
    }
}
`,pseudo:`function bestPainting(height)
    n = length(height)
    after = new array of n times 0
    after[n - 2] = height[n - 1]
    for i from n - 3 down to 0
        after[i] = max(after[i + 1], height[i + 1])
    before = height[0]
    best = -infinity
    for i from 1 to n - 2
        best = max(best, before - height[i] + after[i])
        before = max(before, height[i])
    return best`,python:`from prelude import *


def best_painting(height):
    n = len(height)
    after = [0] * n
    after[n - 2] = height[n - 1]
    for i in range(n - 3, -1, -1):
        after[i] = max(after[i + 1], height[i + 1])
    before = height[0]
    best = -float("inf")
    for i in range(1, n - 1):
        best = max(best, before - height[i] + after[i])
        before = max(before, height[i])
    return best
`,cpp:`int bestPainting(vector<int>& height) {
    int n = (int) height.size();
    vector<int> after(n);
    after[n - 2] = height[n - 1];
    for (int i = n - 3; i >= 0; i--) {
        after[i] = max(after[i + 1], height[i + 1]);
    }
    int before = height[0], best = INT_MIN;
    for (int i = 1; i < n - 1; i++) {
        best = max(best, before - height[i] + after[i]);
        before = max(before, height[i]);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestPainting(int[] height) {
        int n = height.Length;
        int[] after = new int[n];
        after[n - 2] = height[n - 1];
        for (int i = n - 3; i >= 0; i--) {
            after[i] = Math.Max(after[i + 1], height[i + 1]);
        }
        int before = height[0], best = int.MinValue;
        for (int i = 1; i < n - 1; i++) {
            best = Math.Max(best, before - height[i] + after[i]);
            before = Math.Max(before, height[i]);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int bestPainting(int* height, int heightSize) {
    int n = heightSize;
    int* after = calloc(n, sizeof(int));
    after[n - 2] = height[n - 1];
    for (int i = n - 3; i >= 0; i--) {
        after[i] = max(after[i + 1], height[i + 1]);
    }
    int before = height[0], best = INT_MIN;
    for (int i = 1; i < n - 1; i++) {
        best = max(best, before - height[i] + after[i]);
        before = max(before, height[i]);
    }
    return best;
}
`}}};export{e as default};