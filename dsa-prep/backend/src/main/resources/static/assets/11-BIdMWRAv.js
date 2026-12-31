var e={n1111:{question:"A baby sleeps for exactly `k` hours in a row. `noise[i]` is the noise in the street in hour i.\nReturn the **first hour** of the nap for which the noise of all its hours together is as small as possible. If several naps are equally quiet, return the earliest one.",limits:`- 1 to 100,000 hours, noise from 0 to 10,000
- k from 1 to the number of hours`,note:`The naps have the noise 5 + 2 + 4 = 11, 2 + 4 + 1 = 7, 4 + 1 + 3 = 8 and 1 + 3 + 6 = 10. The quietest one starts at hour 1.`,hints:[`How many hours of the nap change when it starts one hour later?`,`Add up the first k hours. Then add the new hour and take away the old one.`,`Remember the start of the best nap, and change it only if the new sum is really smaller.`],solution:`Add up the first k hours. Then move the window one hour at a time: add the hour that comes in, and take away the hour that goes out. If the new sum is smaller than the best one, remember where the window starts. Because equal sums don’t change the answer, the earliest nap wins. Time O(n), memory O(1).`,tests:{sig:`int startOfNap(int[] noise, int k)`,tests:[[[[5,2,4,1,3,6],3],`1`],[[[2,2,2],2],`0`],[[[2],1],`0`],[[[2,3,1],2],`1`],[[[0,2,0,2,2],1],`0`],[[[1,4,1,0,0,5],2],`3`],[[[1,0,2,4,5,1,5,6],1],`1`],[[[3,1,0,4,2,7,3,6,0,7],1],`2`],[[[10,0,1,3,0,0,0,3,0,10,5,8],1],`1`],[[[6,7,9,4,11,9,4,4,11,5,11,7,0,1],7],`7`],[[[15,12,3,2,5,7,0,11,1,9,0,1,3,15,5,5],2],`10`]],seed:111,speed:`6142`},answers:{java:`import java.util.*;

class Solution {
    static int startOfNap(int[] noise, int k) {
        int sum = 0;
        for (int i = 0; i < k; i++) {
            sum += noise[i];
        }
        int best = sum, start = 0;
        for (int i = k; i < noise.length; i++) {
            sum += noise[i] - noise[i - k];
            if (sum < best) {
                best = sum;
                start = i - k + 1;
            }
        }
        return start;
    }
}
`,pseudo:`function startOfNap(noise, k)
    sum = 0
    for i from 0 to k - 1
        sum = sum + noise[i]
    best = sum
    start = 0
    for i from k to length(noise) - 1
        sum = sum + noise[i] - noise[i - k]
        if sum < best
            best = sum
            start = i - k + 1
    return start`,python:`from prelude import *


def start_of_nap(noise, k):
    total = 0
    for i in range(k):
        total += noise[i]
    best = total
    start = 0
    for i in range(k, len(noise)):
        total += noise[i] - noise[i - k]
        if total < best:
            best = total
            start = i - k + 1
    return start
`,cpp:`int startOfNap(vector<int>& noise, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) {
        sum += noise[i];
    }
    int best = sum, start = 0;
    for (int i = k; i < (int) noise.size(); i++) {
        sum += noise[i] - noise[i - k];
        if (sum < best) {
            best = sum;
            start = i - k + 1;
        }
    }
    return start;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StartOfNap(int[] noise, int k) {
        int sum = 0;
        for (int i = 0; i < k; i++) {
            sum += noise[i];
        }
        int best = sum, start = 0;
        for (int i = k; i < noise.Length; i++) {
            sum += noise[i] - noise[i - k];
            if (sum < best) {
                best = sum;
                start = i - k + 1;
            }
        }
        return start;
    }
}
`,c:`int startOfNap(int* noise, int noiseSize, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) {
        sum += noise[i];
    }
    int best = sum, start = 0;
    for (int i = k; i < noiseSize; i++) {
        sum += noise[i] - noise[i - k];
        if (sum < best) {
            best = sum;
            start = i - k + 1;
        }
    }
    return start;
}
`}},n1112:{question:"Cheese stands are arranged in a **circle**. `taste[i]` tells how good the cheese at stand i is, and it can be negative. After the last stand comes the first one again.\nYou have `k` tickets. You start at any stand and visit exactly k stands one after another around the circle.\nReturn the largest total taste.",limits:`- 1 to 100,000 stands, taste from -10,000 to 10,000
- k from 1 to the number of stands`,note:`Start at the stand with 3: 3 + 5 + 6 = 14. After the 5, the circle goes on with the 6. No other tour is better.`,hints:[`How would you solve it if the stands stood in a line?`,`In a circle there are n possible starts, not n - k + 1.`,`The stand after the last one is stand 0. Position i in the second round is i % n.`],solution:`Add up the first k stands. Then move the window n - 1 times, so that each stand is the start once. The stand that comes in has the number i % n, because the count goes on after the last stand. All values can be negative, so start with the first sum as the best one. Time O(n), memory O(1).`,tests:{sig:`int bestTour(int[] taste, int k)`,tests:[[[[6,-2,1,3,5],3],`14`],[[[-4,-1],1],`-1`],[[[1],1],`1`],[[[-2,-3,-1],2],`-3`],[[[3,-4,3,0,-2],1],`3`],[[[0,4,4,4,3,5],6],`20`],[[[-2,-1,-3,4,-2,-5,1,0],3],`0`],[[[4,-3,5,3,3,4,-3,-7,-3,-7],1],`5`],[[[-1,-3,-10,9,0,9,-1,10,-4,-5,0,6],10],`23`],[[[-3,9,-8,6,-12,-9,7,-1,7,11,2,-1,-2,6],14],`12`],[[[-9,9,12,15,-12,11,-10,9,-4,15,-3,-13,12,-9,-4,-4],11],`33`]],seed:112,speed:`1319709`},answers:{java:`import java.util.*;

class Solution {
    static int bestTour(int[] taste, int k) {
        int n = taste.length, sum = 0;
        for (int i = 0; i < k; i++) {
            sum += taste[i];
        }
        int best = sum;
        for (int i = k; i < n + k - 1; i++) {
            sum += taste[i % n] - taste[i - k];
            best = Math.max(best, sum);
        }
        return best;
    }
}
`,pseudo:`function bestTour(taste, k)
    n = length(taste)
    sum = 0
    for i from 0 to k - 1
        sum = sum + taste[i]
    best = sum
    for i from k to n + k - 2
        sum = sum + taste[i % n] - taste[i - k]
        best = max(best, sum)
    return best`,python:`from prelude import *


def best_tour(taste, k):
    n = len(taste)
    total = 0
    for i in range(k):
        total += taste[i]
    best = total
    for i in range(k, n + k - 1):
        total += taste[i % n] - taste[i - k]
        best = max(best, total)
    return best
`,cpp:`int bestTour(vector<int>& taste, int k) {
    int n = (int) taste.size(), sum = 0;
    for (int i = 0; i < k; i++) {
        sum += taste[i];
    }
    int best = sum;
    for (int i = k; i < n + k - 1; i++) {
        sum += taste[i % n] - taste[i - k];
        best = max(best, sum);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestTour(int[] taste, int k) {
        int n = taste.Length, sum = 0;
        for (int i = 0; i < k; i++) {
            sum += taste[i];
        }
        int best = sum;
        for (int i = k; i < n + k - 1; i++) {
            sum += taste[i % n] - taste[i - k];
            best = Math.Max(best, sum);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int bestTour(int* taste, int tasteSize, int k) {
    int n = tasteSize, sum = 0;
    for (int i = 0; i < k; i++) {
        sum += taste[i];
    }
    int best = sum;
    for (int i = k; i < n + k - 1; i++) {
        sum += taste[i % n] - taste[i - k];
        best = max(best, sum);
    }
    return best;
}
`}},n1113:{question:"A shop has a long shelf with shirts. `colour[i]` is the colour of shirt i. The shop window shows exactly `k` neighbouring shirts.\nA colour is **special** in the window if exactly one shirt in the window has it.\nReturn the largest number of special colours that a window can have.",limits:`- 1 to 100,000 shirts, colours from 1 to 100,000
- k from 1 to the number of shirts`,note:`The window 1 2 1 3 has the special colours 2 and 3. The window 2 1 3 3 has 2 and 1. The window 1 3 3 4 has 1 and 4. So the answer is 2.`,hints:[`Count how often each colour is in the window.`,`When a shirt comes in, its counter goes up. When does the number of special colours change?`,`A counter that becomes 1 adds a special colour. A counter that leaves 1 takes one away. This happens on both sides.`],solution:`Keep a counter for each colour, and one number for the special colours. When a shirt comes in and its counter becomes 1, there is one more special colour. If the counter becomes 2, there is one less. When a shirt goes out, it works the other way round: a counter that becomes 1 is one more, and a counter that becomes 0 is one less. Each move costs a fixed number of steps, so the time is O(n). The memory is O(c) for c colours.`,tests:{sig:`int mostSpecial(int[] colour, int k)`,tests:[[[[1,2,1,3,3,4],4],`2`],[[[7,7,7],2],`0`],[[[1],1],`1`],[[[1,2,1],1],`1`],[[[1,2,1,1,2],1],`1`],[[[3,1,2,1,1,1],4],`2`],[[[2,3,1,2,2,3,1,2],6],`1`],[[[1,3,2,3,3,1,1,2,2,2],7],`1`],[[[3,3,3,3,1,1,5,5,2,4,4,5],12],`1`],[[[1,4,3,3,4,5,6,2,2,6,3,1,6,2],11],`3`],[[[8,7,5,4,2,7,6,4,6,2,5,7,3,1,8,4],4],`4`]],seed:113,speed:`11005`},answers:{java:`import java.util.*;

class Solution {
    static int mostSpecial(int[] colour, int k) {
        int[] count = new int[100001];
        int special = 0, best = 0;
        for (int i = 0; i < colour.length; i++) {
            int added = colour[i];
            count[added]++;
            if (count[added] == 1) special++;
            else if (count[added] == 2) special--;
            if (i >= k) {
                int gone = colour[i - k];
                count[gone]--;
                if (count[gone] == 1) special++;
                else if (count[gone] == 0) special--;
            }
            if (i >= k - 1) best = Math.max(best, special);
        }
        return best;
    }
}
`,pseudo:`function mostSpecial(colour, k)
    count = new array of 100001 times 0
    special = 0
    best = 0
    for i from 0 to length(colour) - 1
        added = colour[i]
        count[added] = count[added] + 1
        if count[added] == 1
            special = special + 1
        else if count[added] == 2
            special = special - 1
        if i >= k
            gone = colour[i - k]
            count[gone] = count[gone] - 1
            if count[gone] == 1
                special = special + 1
            else if count[gone] == 0
                special = special - 1
        if i >= k - 1
            best = max(best, special)
    return best`,python:`from prelude import *


def most_special(colour, k):
    count = [0] * 100001
    special = 0
    best = 0
    for i in range(len(colour)):
        added = colour[i]
        count[added] += 1
        if count[added] == 1:
            special += 1
        elif count[added] == 2:
            special -= 1
        if i >= k:
            gone = colour[i - k]
            count[gone] -= 1
            if count[gone] == 1:
                special += 1
            elif count[gone] == 0:
                special -= 1
        if i >= k - 1:
            best = max(best, special)
    return best
`,cpp:`int mostSpecial(vector<int>& colour, int k) {
    vector<int> count(100001);
    int special = 0, best = 0;
    for (int i = 0; i < (int) colour.size(); i++) {
        int added = colour[i];
        count[added]++;
        if (count[added] == 1) special++;
        else if (count[added] == 2) special--;
        if (i >= k) {
            int gone = colour[i - k];
            count[gone]--;
            if (count[gone] == 1) special++;
            else if (count[gone] == 0) special--;
        }
        if (i >= k - 1) best = max(best, special);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostSpecial(int[] colour, int k) {
        int[] count = new int[100001];
        int special = 0, best = 0;
        for (int i = 0; i < colour.Length; i++) {
            int added = colour[i];
            count[added]++;
            if (count[added] == 1) special++;
            else if (count[added] == 2) special--;
            if (i >= k) {
                int gone = colour[i - k];
                count[gone]--;
                if (count[gone] == 1) special++;
                else if (count[gone] == 0) special--;
            }
            if (i >= k - 1) best = Math.Max(best, special);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostSpecial(int* colour, int colourSize, int k) {
    int* count = calloc(100001, sizeof(int));
    int special = 0, best = 0;
    for (int i = 0; i < colourSize; i++) {
        int added = colour[i];
        count[added]++;
        if (count[added] == 1) special++;
        else if (count[added] == 2) special--;
        if (i >= k) {
            int gone = colour[i - k];
            count[gone]--;
            if (count[gone] == 1) special++;
            else if (count[gone] == 0) special--;
        }
        if (i >= k - 1) best = max(best, special);
    }
    return best;
}
`}},n1114:{question:"People wait in a row. `age[i]` is the age of person i. A photographer wants a photo of `k` neighbours, and all of them must be **at least** `youngest` years old.\nPeople can change places: in one swap, any two people in the row change places.\nReturn the smallest number of swaps for such a photo, or -1 if it is impossible.",limits:`- 1 to 100,000 people, ages from 0 to 100
- k from 1 to the number of people`,note:`The people at positions 2 to 4 are 45, 12 and 50. Only the 12 is too young. One swap with the 30 is enough. In the second example, there is only one adult.`,hints:[`Is it possible at all? What do you have to count?`,`Fix one place for the photo. How many swaps does it need?`,`Each person in the photo who is too young needs one swap with an adult outside. So look for the window with the fewest young people.`],solution:`First count the people who are old enough. If there are fewer than k, return -1. For one place of the photo, each person who is too young must leave, and one swap brings in an adult from outside. There are always enough adults outside, because there are at least k in total. So the answer is the smallest number of too young people in a window of k. Slide the window, and count the ones who come in and go out. Time O(n), memory O(1).`,tests:{sig:`int fewestSwaps(int[] age, int k, int youngest)`,tests:[[[[30,8,45,12,50,19,6],3,18],`1`],[[[5,40,7],2,18],`-1`],[[[27,16],1,18],`0`],[[[23,16,12,29],3,18],`-1`],[[[21,21,13,25,27,17],2,18],`0`],[[[28,30,21,13,25,21,14],3,18],`0`],[[[12,23,28,10,16,27,27,25,29],4,18],`0`],[[[17,22,19,26,20,17,15,20,23,10,29],3,18],`0`],[[[29,23,28,30,10,10,28,24,30,26,18,23,17],6,18],`0`],[[[14,28,16,18,30,16,21,17,28,30,16,18,27,27,19],8,18],`2`],[[[30,18,28,10,24,30,15,10,23,13,27,11,16,30,17,17,18],5,18],`1`]],seed:114,speed:`19603`},answers:{java:`import java.util.*;

class Solution {
    static int fewestSwaps(int[] age, int k, int youngest) {
        int adults = 0;
        for (int a : age) {
            if (a >= youngest) adults++;
        }
        if (adults < k) return -1;
        int young = 0, best = k;
        for (int i = 0; i < age.length; i++) {
            if (age[i] < youngest) young++;
            if (i >= k && age[i - k] < youngest) young--;
            if (i >= k - 1) best = Math.min(best, young);
        }
        return best;
    }
}
`,pseudo:`function fewestSwaps(age, k, youngest)
    adults = 0
    for each a in age
        if a >= youngest
            adults = adults + 1
    if adults < k
        return -1
    young = 0
    best = k
    for i from 0 to length(age) - 1
        if age[i] < youngest
            young = young + 1
        if i >= k and age[i - k] < youngest
            young = young - 1
        if i >= k - 1
            best = min(best, young)
    return best`,python:`from prelude import *


def fewest_swaps(age, k, youngest):
    adults = 0
    for a in age:
        if a >= youngest:
            adults += 1
    if adults < k:
        return -1
    young = 0
    best = k
    for i in range(len(age)):
        if age[i] < youngest:
            young += 1
        if i >= k and age[i - k] < youngest:
            young -= 1
        if i >= k - 1:
            best = min(best, young)
    return best
`,cpp:`int fewestSwaps(vector<int>& age, int k, int youngest) {
    int adults = 0;
    for (int a : age) {
        if (a >= youngest) adults++;
    }
    if (adults < k) return -1;
    int young = 0, best = k;
    for (int i = 0; i < (int) age.size(); i++) {
        if (age[i] < youngest) young++;
        if (i >= k && age[i - k] < youngest) young--;
        if (i >= k - 1) best = min(best, young);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestSwaps(int[] age, int k, int youngest) {
        int adults = 0;
        foreach (int a in age) {
            if (a >= youngest) adults++;
        }
        if (adults < k) return -1;
        int young = 0, best = k;
        for (int i = 0; i < age.Length; i++) {
            if (age[i] < youngest) young++;
            if (i >= k && age[i - k] < youngest) young--;
            if (i >= k - 1) best = Math.Min(best, young);
        }
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fewestSwaps(int* age, int ageSize, int k, int youngest) {
    int adults = 0;
    for (int j = 0; j < ageSize; j++) {
        int a = age[j];
        if (a >= youngest) adults++;
    }
    if (adults < k) return -1;
    int young = 0, best = k;
    for (int i = 0; i < ageSize; i++) {
        if (age[i] < youngest) young++;
        if (i >= k && age[i - k] < youngest) young--;
        if (i >= k - 1) best = min(best, young);
    }
    return best;
}
`}}};export{e as default};