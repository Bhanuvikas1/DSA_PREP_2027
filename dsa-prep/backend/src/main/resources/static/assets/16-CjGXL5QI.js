var e={n1161:{question:"A bus line has stops in a row. `price[i]` is the price for the part between stop i and stop i + 1. A ride goes from one stop to a later one, and it costs the sum of the prices in between.\nReturn the number of different rides that cost **at most** `money`.",limits:`- 1 to 100,000 parts, prices from 1 to 1,000
- money from 0 to 100,000,000`,note:`Each single part costs at most 4. That makes 4 rides. Two parts: 2 + 1 = 3 and 1 + 3 = 4 are cheap enough, but 3 + 2 = 5 is not. Together 6 rides.`,hints:[`Fix the last part of the ride. Which first parts are cheap enough?`,`If a ride is cheap enough, each shorter ride with the same end is cheap enough too.`,`So for each end, add the number of parts in the largest cheap window.`],solution:`Let the right side be the last part of the ride. Shrink the window on the left until it costs at most money. Now each start inside the window gives a cheap ride with this end. That is right - left + 1 rides, so add this number. The number of rides can be about 5 billion, so use a 64-bit number. Time O(n), memory O(1).`,tests:{sig:`long cheapRides(int[] price, int money)`,tests:[[[[2,1,3,2],4],`6`],[[[5],4],`0`],[[[1],4],`1`],[[[2,1,1],7],`6`],[[[4,1,4,2,3],1],`1`],[[[1,1,1,5,5,4],5],`9`],[[[4,1,1,6,1,6,3,4],3],`5`],[[[4,2,5,3,2,8,5,7,4,7],7],`12`],[[[1,6,1,3,9,10,8,4,1,4,2,9],18],`33`],[[[3,12,9,7,9,5,5,9,11,10,12,1,8,3],14],`21`],[[[2,7,4,7,7,1,7,13,10,7,12,4,4,10,14,14],1],`1`]],seed:161,speed:`4190699028`},answers:{java:`import java.util.*;

class Solution {
    static long cheapRides(int[] price, int money) {
        int left = 0, sum = 0;
        long rides = 0;
        for (int right = 0; right < price.length; right++) {
            sum += price[right];
            while (sum > money) {
                sum -= price[left];
                left++;
            }
            rides += right - left + 1;
        }
        return rides;
    }
}
`,pseudo:`function cheapRides(price, money)
    left = 0
    sum = 0
    rides = 0
    for right from 0 to length(price) - 1
        sum = sum + price[right]
        while sum > money
            sum = sum - price[left]
            left = left + 1
        rides = rides + right - left + 1
    return rides`,python:`from prelude import *


def cheap_rides(price, money):
    left = 0
    total = 0
    rides = 0
    for right in range(len(price)):
        total += price[right]
        while total > money:
            total -= price[left]
            left += 1
        rides += right - left + 1
    return rides
`,cpp:`long long cheapRides(vector<int>& price, int money) {
    int left = 0, sum = 0;
    long long rides = 0;
    for (int right = 0; right < (int) price.size(); right++) {
        sum += price[right];
        while (sum > money) {
            sum -= price[left];
            left++;
        }
        rides += right - left + 1;
    }
    return rides;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CheapRides(int[] price, int money) {
        int left = 0, sum = 0;
        long rides = 0;
        for (int right = 0; right < price.Length; right++) {
            sum += price[right];
            while (sum > money) {
                sum -= price[left];
                left++;
            }
            rides += right - left + 1;
        }
        return rides;
    }
}
`,c:`long long cheapRides(int* price, int priceSize, int money) {
    int left = 0, sum = 0;
    long long rides = 0;
    for (int right = 0; right < priceSize; right++) {
        sum += price[right];
        while (sum > money) {
            sum -= price[left];
            left++;
        }
        rides += right - left + 1;
    }
    return rides;
}
`}},n1162:{question:"Cars stand in a row. `colour` is a text with one letter for each car, and `r` is red. A photo shows some neighbouring cars, at least one.\nA photo is good if it shows exactly `k` red cars, and if its **first** car is not red.\nReturn the number of good photos.",limits:`- 1 to 100,000 cars, letters from a to z
- k from 0 to 100,000`,note:`Photos that start at the first b: "br" and "brg". Photos that start at the g: "gr" and "grb". That makes 4. The last b alone has no red car.`,hints:[`Exactly k is hard to count directly. What can you count easily?`,`Count the photos with at most k red cars, and take away the photos with at most k - 1.`,`For each end, count only the starts in the window that are not red. The window has all its red cars inside. So how many cars are not red?`],solution:`Write a helper that counts the photos with at most k red cars and a first car that is not red. For each last car, shrink the window until it has at most k red cars. Every car in the window is a possible start, but only the cars that are not red count. That is the length of the window minus its red cars. The answer is atMost(k) - atMost(k - 1), and atMost(-1) is 0. The answer can be large, so use a 64-bit number. Time O(n), memory O(1).`,tests:{sig:`long goodPhotos(String colour, int k)`,tests:[[[`brgrb`,1],`4`],[[`rr`,1],`0`],[[`gr`,2],`0`],[[`rrgr`,2],`0`],[[`rgrrrg`,2],`1`],[[`gggrgbg`,1],`12`],[[`rgbgrrrgb`,0],`9`],[[`rrrgbrbggrr`,3],`2`],[[`bbgrrggrgrgrg`,3],`10`],[[`brrrgrrrbrrrbbr`,3],`7`],[[`rrbrggggrbrbrbrrr`,2],`14`]],seed:162,speed:`175654031`},answers:{java:`import java.util.*;

class Solution {
    static long goodPhotos(String colour, int k) {
        return atMost(colour, k) - atMost(colour, k - 1);
    }

    static long atMost(String colour, int k) {
        if (k < 0) return 0;
        int left = 0, red = 0;
        long photos = 0;
        for (int right = 0; right < colour.length(); right++) {
            if (colour.charAt(right) == 'r') red++;
            while (red > k) {
                if (colour.charAt(left) == 'r') red--;
                left++;
            }
            photos += right - left + 1 - red;
        }
        return photos;
    }
}
`,pseudo:`function goodPhotos(colour, k)
    return atMost(colour, k) - atMost(colour, k - 1)

function atMost(colour, k)
    if k < 0
        return 0
    left = 0
    red = 0
    photos = 0
    for right from 0 to length(colour) - 1
        if colour[right] == 'r'
            red = red + 1
        while red > k
            if colour[left] == 'r'
                red = red - 1
            left = left + 1
        photos = photos + right - left + 1 - red
    return photos`,python:`from prelude import *


def good_photos(colour, k):
    return at_most(colour, k) - at_most(colour, k - 1)


def at_most(colour, k):
    if k < 0:
        return 0
    left = 0
    red = 0
    photos = 0
    for right in range(len(colour)):
        if colour[right] == "r":
            red += 1
        while red > k:
            if colour[left] == "r":
                red -= 1
            left += 1
        photos += right - left + 1 - red
    return photos
`,cpp:`long long atMost(const string& colour, int k) {
    if (k < 0) return 0;
    int left = 0, red = 0;
    long long photos = 0;
    for (int right = 0; right < (int) colour.size(); right++) {
        if (colour[right] == 'r') red++;
        while (red > k) {
            if (colour[left] == 'r') red--;
            left++;
        }
        photos += right - left + 1 - red;
    }
    return photos;
}

long long goodPhotos(string colour, int k) {
    return atMost(colour, k) - atMost(colour, k - 1);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long GoodPhotos(string colour, int k) {
        return AtMost(colour, k) - AtMost(colour, k - 1);
    }

    static long AtMost(string colour, int k) {
        if (k < 0) return 0;
        int left = 0, red = 0;
        long photos = 0;
        for (int right = 0; right < colour.Length; right++) {
            if (colour[right] == 'r') red++;
            while (red > k) {
                if (colour[left] == 'r') red--;
                left++;
            }
            photos += right - left + 1 - red;
        }
        return photos;
    }
}
`,c:`static long long atMost(char* colour, int k) {
    if (k < 0) return 0;
    int left = 0, red = 0;
    long long photos = 0;
    for (int right = 0; right < (int) strlen(colour); right++) {
        if (colour[right] == 'r') red++;
        while (red > k) {
            if (colour[left] == 'r') red--;
            left++;
        }
        photos += right - left + 1 - red;
    }
    return photos;
}

long long goodPhotos(char* colour, int k) {
    return atMost(colour, k) - atMost(colour, k - 1);
}
`}},n1163:{question:"`volume[i]` is how loud second i of a recording is. A stretch is one or more neighbouring seconds.\nA stretch is interesting if its **loudest** second has a volume from `low` to `high`, and both limits count.\nReturn the number of interesting stretches.",limits:`- 1 to 100,000 seconds, volume from 0 to 1,000,000,000
- low is not larger than high`,note:`Interesting are: 2 7, then 2 7 3, then 7, then 7 3, then 3, and 5. That makes 6. A stretch with the 9 is too loud, and the 2 alone is too quiet.`,hints:[`"From low to high" is also two easy questions. Which ones?`,`Count the stretches with a loudest second of at most high. Then take away those that are quieter than low.`,`If one second is too loud, no stretch may contain it. So the window starts again after it.`],solution:`The loudest second is from low to high when it is at most high, but not at most low - 1. So write a helper that counts the stretches in which every second is at most some limit. For this, keep the number of allowed seconds in a row that end here. If the second is too loud, set it back to 0. If not, add 1. Each time, add this number to the result. The answer is atMost(high) - atMost(low - 1). Use a 64-bit number. Time O(n), memory O(1).`,tests:{sig:`long interesting(int[] volume, int low, int high)`,tests:[[[[2,7,3,9,5],3,7],`6`],[[[1,1],2,3],`0`],[[[0],3,5],`0`],[[[1,3,5],2,7],`5`],[[[6,7,2,0,3],2,8],`14`],[[[4,6,9,1,3,3],4,6],`3`],[[[1,3,2,4,9,4,5,7],4,5],`7`],[[[1,0,0,2,2,5,8,4,1,3],2,5],`20`],[[[1,7,2,7,1,2,3,4,3,3,7,7],2,7],`76`],[[[6,3,1,1,2,8,5,7,7,7,9,0,8,2],2,8],`57`],[[[5,7,5,0,9,2,4,5,0,9,7,5,9,1,5,7],4,8],`25`]],seed:163,speed:`1106415695`},answers:{java:`import java.util.*;

class Solution {
    static long interesting(int[] volume, int low, int high) {
        return atMost(volume, high) - atMost(volume, low - 1);
    }

    static long atMost(int[] volume, int limit) {
        int length = 0;
        long stretches = 0;
        for (int v : volume) {
            if (v <= limit) length++;
            else length = 0;
            stretches += length;
        }
        return stretches;
    }
}
`,pseudo:`function interesting(volume, low, high)
    return atMost(volume, high) - atMost(volume, low - 1)

function atMost(volume, limit)
    length = 0
    stretches = 0
    for each v in volume
        if v <= limit
            length = length + 1
        else
            length = 0
        stretches = stretches + length
    return stretches`,python:`from prelude import *


def interesting(volume, low, high):
    return at_most(volume, high) - at_most(volume, low - 1)


def at_most(volume, limit):
    length = 0
    stretches = 0
    for v in volume:
        if v <= limit:
            length += 1
        else:
            length = 0
        stretches += length
    return stretches
`,cpp:`long long atMost(vector<int>& volume, int limit) {
    int length = 0;
    long long stretches = 0;
    for (int v : volume) {
        if (v <= limit) length++;
        else length = 0;
        stretches += length;
    }
    return stretches;
}

long long interesting(vector<int>& volume, int low, int high) {
    return atMost(volume, high) - atMost(volume, low - 1);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Interesting(int[] volume, int low, int high) {
        return AtMost(volume, high) - AtMost(volume, low - 1);
    }

    static long AtMost(int[] volume, int limit) {
        int length = 0;
        long stretches = 0;
        foreach (int v in volume) {
            if (v <= limit) length++;
            else length = 0;
            stretches += length;
        }
        return stretches;
    }
}
`,c:`static long long at_most(const int* volume, int volumeSize, int limit) {
    int length = 0;
    long long stretches = 0;
    for (int i = 0; i < volumeSize; i++) {
        if (volume[i] <= limit) length++;
        else length = 0;
        stretches += length;
    }
    return stretches;
}

long long interesting(int* volume, int volumeSize, int low, int high) {
    return at_most(volume, volumeSize, high) - at_most(volume, volumeSize, low - 1);
}
`}},n1164:{question:"A baker puts rolls on a long tray. `kind[i]` is the kind of roll i. A customer takes some neighbouring rolls.\nThe customer wants **exactly two** different kinds, and at least `m` rolls in total.\nReturn the number of ways to take the rolls.",limits:`- 1 to 100,000 rolls, kinds from 1 to 100,000
- m from 2 to 100,000`,note:`These ways fit: 1 2 1, then 1 2 1 1, then 2 1 1, and 1 1 3. That makes 4. "1 2" has two kinds, but only 2 rolls.`,hints:[`First forget m. How do you count the parts with exactly two kinds?`,`At most 2 kinds minus at most 1 kind. For each end, the starts from left to right are allowed.`,`With m, the start must also be far enough to the left. How many starts are left then?`],solution:`Exactly two kinds = at most two kinds minus at most one kind. The helper slides a window with at most k kinds, and counts the starts for each end. Without m, that is the length of the window. With m, the start must be at least m - 1 places before the end. So only length - m + 1 starts are left, if this is more than 0. A counter for each kind tells you when a kind is gone from the window. Use a 64-bit number. Time O(n), memory O(c) for c kinds.`,tests:{sig:`long waysToTake(int[] kind, int m)`,tests:[[[[1,2,1,1,3],3],`4`],[[[4,4,4],2],`0`],[[[2],4],`0`],[[[3,2,1],4],`0`],[[[3,1,3,2,3],4],`0`],[[[2,2,2,3,1,3],3],`3`],[[[3,3,2,1,1,3,3,3],4],`3`],[[[2,3,1,1,3,1,2,1,3,1],4],`3`],[[[1,3,1,3,2,1,1,3,3,1,2,1],3],`11`],[[[1,3,3,3,3,1,2,1,2,3,2,1,2,1],2],`24`],[[[2,1,1,2,2,2,1,2,1,1,1,3,3,1,1,2],3],`58`]],seed:164,speed:`950946780`},answers:{java:`import java.util.*;

class Solution {
    static long waysToTake(int[] kind, int m) {
        return atMost(kind, 2, m) - atMost(kind, 1, m);
    }

    static long atMost(int[] kind, int k, int m) {
        int[] count = new int[100001];
        int left = 0, kinds = 0;
        long ways = 0;
        for (int right = 0; right < kind.length; right++) {
            if (count[kind[right]] == 0) kinds++;
            count[kind[right]]++;
            while (kinds > k) {
                count[kind[left]]--;
                if (count[kind[left]] == 0) kinds--;
                left++;
            }
            ways += Math.max(0, right - left + 1 - m + 1);
        }
        return ways;
    }
}
`,pseudo:`function waysToTake(kind, m)
    return atMost(kind, 2, m) - atMost(kind, 1, m)

function atMost(kind, k, m)
    count = new array of 100001 times 0
    left = 0
    kinds = 0
    ways = 0
    for right from 0 to length(kind) - 1
        if count[kind[right]] == 0
            kinds = kinds + 1
        count[kind[right]] = count[kind[right]] + 1
        while kinds > k
            count[kind[left]] = count[kind[left]] - 1
            if count[kind[left]] == 0
                kinds = kinds - 1
            left = left + 1
        ways = ways + max(0, right - left + 1 - m + 1)
    return ways`,python:`from prelude import *


def ways_to_take(kind, m):
    return at_most(kind, 2, m) - at_most(kind, 1, m)


def at_most(kind, k, m):
    count = [0] * 100001
    left = 0
    kinds = 0
    ways = 0
    for right in range(len(kind)):
        if count[kind[right]] == 0:
            kinds += 1
        count[kind[right]] += 1
        while kinds > k:
            count[kind[left]] -= 1
            if count[kind[left]] == 0:
                kinds -= 1
            left += 1
        ways += max(0, right - left + 1 - m + 1)
    return ways
`,cpp:`long long atMost(vector<int>& kind, int k, int m) {
    vector<int> count(100001);
    int left = 0, kinds = 0;
    long long ways = 0;
    for (int right = 0; right < (int) kind.size(); right++) {
        if (count[kind[right]] == 0) kinds++;
        count[kind[right]]++;
        while (kinds > k) {
            count[kind[left]]--;
            if (count[kind[left]] == 0) kinds--;
            left++;
        }
        ways += max(0, right - left + 1 - m + 1);
    }
    return ways;
}

long long waysToTake(vector<int>& kind, int m) {
    return atMost(kind, 2, m) - atMost(kind, 1, m);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WaysToTake(int[] kind, int m) {
        return AtMost(kind, 2, m) - AtMost(kind, 1, m);
    }

    static long AtMost(int[] kind, int k, int m) {
        int[] count = new int[100001];
        int left = 0, kinds = 0;
        long ways = 0;
        for (int right = 0; right < kind.Length; right++) {
            if (count[kind[right]] == 0) kinds++;
            count[kind[right]]++;
            while (kinds > k) {
                count[kind[left]]--;
                if (count[kind[left]] == 0) kinds--;
                left++;
            }
            ways += Math.Max(0, right - left + 1 - m + 1);
        }
        return ways;
    }
}
`,c:`static long long at_most(const int* kind, int kindSize, int k, int m) {
    int* count = calloc(100001, sizeof(int));
    int left = 0, kinds = 0;
    long long ways = 0;
    for (int right = 0; right < kindSize; right++) {
        if (count[kind[right]] == 0) kinds++;
        count[kind[right]]++;
        while (kinds > k) {
            count[kind[left]]--;
            if (count[kind[left]] == 0) kinds--;
            left++;
        }
        int starts = right - left + 1 - m + 1;                  // m rolls or more
        if (starts > 0) ways += starts;
    }
    free(count);
    return ways;
}

long long waysToTake(int* kind, int kindSize, int m) {
    return at_most(kind, kindSize, 2, m) - at_most(kind, kindSize, 1, m);
}
`}}};export{e as default};