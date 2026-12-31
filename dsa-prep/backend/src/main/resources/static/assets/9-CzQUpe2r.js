var e={n1091:{question:`\`heights\` are the heights of the children in a class, in no special order. All heights are different.
Three children can stand on the small stage if one of them is **exactly in the middle**: the tallest is as much taller than the middle one as the middle one is taller than the smallest.
Return the number of groups of three that can stand on the stage.`,limits:`- 3 to 1,500 children
- different heights from 1 to 1,000,000`,note:`Sorted: 120, 126, 131, 132, 137. The group 120, 126, 132 fits, because both steps are 6. For 126 and 137, a child with 131.5 would have to stand in the middle, and there is none. No other group fits, so the answer is 1.`,hints:[`Sort the heights. Then fix one child. Which one makes the rest easy?`,`Fix the child in the middle. Put one finger on its left neighbour and one on its right neighbour.`,`Compare the two distances. Move the finger with the smaller distance further away.`],solution:`Sort the heights. Take each child once as the one in the middle. Put one finger on the neighbour to the left and one on the neighbour to the right. If both distances are equal, count one group and move both fingers outwards. If one distance is smaller, move that finger further out. For each middle child, this is one walk, so the time is O(n²). Apart from sorting, the memory is O(1).`,tests:{sig:`int groups(int[] heights)`,tests:[[[[120,131,126,137,132]],`1`],[[[1,2,4]],`0`],[[[7,8,3]],`0`],[[[2,12,3,9,5]],`0`],[[[9,11,8,3,12,10,13]],`7`],[[[14,16,11,13,6,5,18,1]],`3`],[[[18,9,10,14,5,16,8,6,7,20]],`11`],[[[1,16,6,21,13,9,12,10,11,15,20,14]],`22`],[[[15,24,18,19,5,14,3,11,28,25,17,30,13,10]],`20`],[[[21,12,24,15,31,13,32,2,14,18,27,26,34,19,23,28]],`31`],[[[18,31,33,11,25,14,26,34,35,19,38,29,10,22,30,1,15,9]],`33`]],seed:91,speed:`42360`},answers:{java:`import java.util.*;

class Solution {
    static int groups(int[] heights) {
        int[] h = heights.clone();
        Arrays.sort(h);
        int groups = 0;
        for (int m = 1; m < h.length - 1; m++) {
            int l = m - 1, r = m + 1;
            while (l >= 0 && r < h.length) {
                int below = h[m] - h[l], above = h[r] - h[m];
                if (below == above) {
                    groups++;
                    l--;
                    r++;
                } else if (below < above) {
                    l--;
                } else {
                    r++;
                }
            }
        }
        return groups;
    }
}
`,pseudo:`function groups(heights)
    h = copy of heights
    sort h
    groups = 0
    for m from 1 to length(h) - 2
        l = m - 1
        r = m + 1
        while l >= 0 and r < length(h)
            below = h[m] - h[l]
            above = h[r] - h[m]
            if below == above
                groups = groups + 1
                l = l - 1
                r = r + 1
            else if below < above
                l = l - 1
            else
                r = r + 1
    return groups`,python:`from prelude import *


def groups(heights):
    h = heights[:]
    h.sort()
    groups = 0
    for m in range(1, len(h) - 1):
        l = m - 1
        r = m + 1
        while l >= 0 and r < len(h):
            below = h[m] - h[l]
            above = h[r] - h[m]
            if below == above:
                groups += 1
                l -= 1
                r += 1
            elif below < above:
                l -= 1
            else:
                r += 1
    return groups
`,cpp:`int groups(vector<int>& heights) {
    vector<int> h = heights;
    sort(h.begin(), h.end());
    int groups = 0;
    for (int m = 1; m < (int) h.size() - 1; m++) {
        int l = m - 1, r = m + 1;
        while (l >= 0 && r < (int) h.size()) {
            int below = h[m] - h[l], above = h[r] - h[m];
            if (below == above) {
                groups++;
                l--;
                r++;
            } else if (below < above) {
                l--;
            } else {
                r++;
            }
        }
    }
    return groups;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Groups(int[] heights) {
        int[] h = (int[]) heights.Clone();
        Array.Sort(h);
        int groups = 0;
        for (int m = 1; m < h.Length - 1; m++) {
            int l = m - 1, r = m + 1;
            while (l >= 0 && r < h.Length) {
                int below = h[m] - h[l], above = h[r] - h[m];
                if (below == above) {
                    groups++;
                    l--;
                    r++;
                } else if (below < above) {
                    l--;
                } else {
                    r++;
                }
            }
        }
        return groups;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int groups(int* heights, int heightsSize) {
    int* h = malloc(heightsSize * sizeof(int));
    memcpy(h, heights, heightsSize * sizeof(int));
    qsort(h, heightsSize, sizeof(int), by_value);
    int groups = 0;
    for (int m = 1; m < heightsSize - 1; m++) {
        int l = m - 1, r = m + 1;
        while (l >= 0 && r < heightsSize) {
            int below = h[m] - h[l], above = h[r] - h[m];
            if (below == above) {
                groups++;
                l--;
                r++;
            } else if (below < above) {
                l--;
            } else {
                r++;
            }
        }
    }
    return groups;
}
`}},n1092:{question:"You have a voucher for `voucher` euros. `price[i]` is the price of gift i, and each gift is there only once.\nYou must buy **exactly three** gifts, and they can’t cost more than the voucher. The rest of the voucher is lost.\nReturn the largest amount that you can use, or -1 if no three gifts fit.",limits:`- 3 to 1,500 gifts, prices from 1 to 100,000,000
- voucher from 1 to 300,000,000`,note:`14 + 5 + 21 = 40 fits. 14 + 21 + 8 = 43 is better. 5 + 8 + 30 = 43 is just as good. No three gifts cost 44 or 45.`,hints:[`Sort the prices and fix one gift. What is left is a question about two gifts.`,`Too expensive? Then take a cheaper gift on the right.`,`If the three gifts fit, write down their sum. Then try to use more: move the left finger.`],solution:`Sort the prices. Fix the first gift, and search the other two with a finger on each side of the rest. If the three gifts are too expensive, move the right finger to a cheaper one. If they fit, compare the sum with the best one, and move the left finger to use more. Time O(n²), because there is one walk for each fixed gift. Apart from sorting, the memory is O(1).`,tests:{sig:`int mostUsed(int[] price, int voucher)`,tests:[[[[14,5,21,8,30],45],`43`],[[[10,10,10],29],`-1`],[[[15,6,9],39],`30`],[[[12,5,9,8,16],28],`26`],[[[15,26,10,23,28,28,19],31],`-1`],[[[25,18,35,24,4,2,5,30],58],`58`],[[[9,12,40,8,4,24,11,20,40,32],73],`73`],[[[11,45,11,23,56,41,31,10,18,46,27,27],18],`-1`],[[[29,9,63,56,5,5,11,40,20,41,41,50,12,53],36],`36`],[[[84,7,38,62,44,9,6,82,37,64,68,41,83,5,2,27],51],`51`],[[[30,57,72,40,49,73,96,15,91,14,87,72,31,90,11,44,70,98],90],`90`]],seed:92,speed:`151234567`},answers:{java:`import java.util.*;

class Solution {
    static int mostUsed(int[] price, int voucher) {
        int[] p = price.clone();
        Arrays.sort(p);
        int best = -1;
        for (int i = 0; i < p.length - 2; i++) {
            int l = i + 1, r = p.length - 1;
            while (l < r) {
                int sum = p[i] + p[l] + p[r];
                if (sum > voucher) {
                    r--;
                } else {
                    best = Math.max(best, sum);
                    l++;
                }
            }
        }
        return best;
    }
}
`,pseudo:`function mostUsed(price, voucher)
    p = copy of price
    sort p
    best = -1
    for i from 0 to length(p) - 3
        l = i + 1
        r = length(p) - 1
        while l < r
            sum = p[i] + p[l] + p[r]
            if sum > voucher
                r = r - 1
            else
                best = max(best, sum)
                l = l + 1
    return best`,python:`from prelude import *


def most_used(price, voucher):
    p = price[:]
    p.sort()
    best = -1
    for i in range(len(p) - 2):
        l = i + 1
        r = len(p) - 1
        while l < r:
            total = p[i] + p[l] + p[r]
            if total > voucher:
                r -= 1
            else:
                best = max(best, total)
                l += 1
    return best
`,cpp:`int mostUsed(vector<int>& price, int voucher) {
    vector<int> p = price;
    sort(p.begin(), p.end());
    int best = -1;
    for (int i = 0; i < (int) p.size() - 2; i++) {
        int l = i + 1, r = (int) p.size() - 1;
        while (l < r) {
            int sum = p[i] + p[l] + p[r];
            if (sum > voucher) {
                r--;
            } else {
                best = max(best, sum);
                l++;
            }
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostUsed(int[] price, int voucher) {
        int[] p = (int[]) price.Clone();
        Array.Sort(p);
        int best = -1;
        for (int i = 0; i < p.Length - 2; i++) {
            int l = i + 1, r = p.Length - 1;
            while (l < r) {
                int sum = p[i] + p[l] + p[r];
                if (sum > voucher) {
                    r--;
                } else {
                    best = Math.Max(best, sum);
                    l++;
                }
            }
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int mostUsed(int* price, int priceSize, int voucher) {
    int* p = malloc(priceSize * sizeof(int));
    memcpy(p, price, priceSize * sizeof(int));
    qsort(p, priceSize, sizeof(int), by_value);
    int best = -1;
    for (int i = 0; i < priceSize - 2; i++) {
        int l = i + 1, r = priceSize - 1;
        while (l < r) {
            int sum = p[i] + p[l] + p[r];
            if (sum > voucher) {
                r--;
            } else {
                best = max(best, sum);
                l++;
            }
        }
    }
    return best;
}
`}},n1093:{question:"Children play on a seesaw. `weight[i]` is the weight of child i. One child sits alone on one side, and **two** other children sit on the other side. The seesaw is in balance if both sides have the same weight.\nReturn the largest weight of a child who can sit alone in balance. If there is no such child, return -1.",limits:`- 3 to 1,500 children, weights from 1 to 100,000,000`,note:`40 = 25 + 15 and also 40 = 31 + 9. No child is heavier, so the answer is 40.`,hints:[`The child who sits alone is heavier than each of the other two. So sort the weights.`,`Fix the child who sits alone. Where in the sorted list can the other two be?`,`Start with the heaviest child. Then the first match is already the answer.`],solution:`Sort the weights. Fix the child who sits alone, and begin with the heaviest one. Both others are lighter, so they stand on the left of this child in the sorted list. Search there for two weights with exactly this sum, with a finger on each end. The first match is the answer, because all children after it are not heavier. Time O(n²), and apart from sorting, the memory is O(1).`,tests:{sig:`int heaviestAlone(int[] weight)`,tests:[[[[25,40,15,31,9,24]],`40`],[[[10,10,10]],`-1`],[[[9,6,7]],`-1`],[[[14,3,9,16,4]],`-1`],[[[15,20,8,2,18,17,10]],`20`],[[[10,18,22,20,2,5,29,15]],`22`],[[[18,31,19,34,35,32,9,7,2,28]],`35`],[[[10,12,8,10,45,26,2,3,35,40,8,15]],`45`],[[[25,55,28,7,12,51,37,54,18,32,49,26,55,15]],`55`],[[[25,62,64,5,71,7,14,42,26,46,34,22,37,14,34,13]],`71`],[[[3,10,56,11,46,71,3,33,40,89,17,21,82,17,5,42,28,69]],`89`]],seed:93,speed:`-1`},answers:{java:`import java.util.*;

class Solution {
    static int heaviestAlone(int[] weight) {
        int[] w = weight.clone();
        Arrays.sort(w);
        for (int k = w.length - 1; k >= 2; k--) {
            int l = 0, r = k - 1;
            while (l < r) {
                int sum = w[l] + w[r];
                if (sum == w[k]) return w[k];
                if (sum < w[k]) l++;
                else r--;
            }
        }
        return -1;
    }
}
`,pseudo:`function heaviestAlone(weight)
    w = copy of weight
    sort w
    for k from length(w) - 1 down to 2
        l = 0
        r = k - 1
        while l < r
            sum = w[l] + w[r]
            if sum == w[k]
                return w[k]
            if sum < w[k]
                l = l + 1
            else
                r = r - 1
    return -1`,python:`from prelude import *


def heaviest_alone(weight):
    w = weight[:]
    w.sort()
    for k in range(len(w) - 1, 1, -1):
        l = 0
        r = k - 1
        while l < r:
            total = w[l] + w[r]
            if total == w[k]:
                return w[k]
            if total < w[k]:
                l += 1
            else:
                r -= 1
    return -1
`,cpp:`int heaviestAlone(vector<int>& weight) {
    vector<int> w = weight;
    sort(w.begin(), w.end());
    for (int k = (int) w.size() - 1; k >= 2; k--) {
        int l = 0, r = k - 1;
        while (l < r) {
            int sum = w[l] + w[r];
            if (sum == w[k]) return w[k];
            if (sum < w[k]) l++;
            else r--;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int HeaviestAlone(int[] weight) {
        int[] w = (int[]) weight.Clone();
        Array.Sort(w);
        for (int k = w.Length - 1; k >= 2; k--) {
            int l = 0, r = k - 1;
            while (l < r) {
                int sum = w[l] + w[r];
                if (sum == w[k]) return w[k];
                if (sum < w[k]) l++;
                else r--;
            }
        }
        return -1;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int heaviestAlone(int* weight, int weightSize) {
    int* w = malloc(weightSize * sizeof(int));
    memcpy(w, weight, weightSize * sizeof(int));
    qsort(w, weightSize, sizeof(int), by_value);
    for (int k = weightSize - 1; k >= 2; k--) {
        int l = 0, r = k - 1;
        while (l < r) {
            int sum = w[l] + w[r];
            if (sum == w[k]) return w[k];
            if (sum < w[k]) l++;
            else r--;
        }
    }
    return -1;
}
`}},n1094:{question:"Three shops sell pens, books and bags. `pens`, `books` and `bags` are the prices in each shop. Inside one shop, all prices are different, but they are in no special order.\nYou buy one pen, one book and one bag, and you want to pay **exactly** `money` euros.\nReturn the number of ways to do this.",limits:`- 1 to 1,500 prices in each shop, from 1 to 1,000,000
- money from 3 to 3,000,000`,note:`These ways cost 25: 3 + 7 + 15, 1 + 4 + 20, 1 + 9 + 15, 6 + 7 + 12, and 6 + 4 + 15. That makes 5.`,hints:[`Fix the pen. How much money is left for the book and the bag?`,`Sort the books and the bags. Start with the cheapest book and the most expensive bag.`,`Too expensive? Take a cheaper bag. Too cheap? Take a more expensive book.`],solution:`Sort the prices of the books and the bags. For each pen, you need a book and a bag that cost money - pen together. Put one finger on the cheapest book and one on the most expensive bag. If the sum is too small, this book can’t work with any bag that is left, so take the next book. If it is too large, take the next cheaper bag. If it fits, count it and move both, because all prices in one shop are different. The time is O(p × (b + g)) for p pens, b books and g bags. The sorted copies need O(b + g) memory.`,tests:{sig:`int ways(int[] pens, int[] books, int[] bags, int money)`,tests:[[[[3,1,6],[9,4,7],[20,12,15],25],`5`],[[[1],[1],[1],4],`0`],[[[2,4],[2,1],[4],4],`0`],[[[3,5,2],[6,5,2],[6,2],12],`1`],[[[7,5,6,2],[3,4,6,8],[8,5,2],14],`4`],[[[5,6,8,2],[8,3,2,1],[7,2,9],14],`3`],[[[11,10,5,1,2],[5,2,11,3,8],[4,9,6,3],16],`10`],[[[7,4,3,5,9,12],[3,8,5,4,12,9],[10,8,13,7,12],23],`13`],[[[3,4,6,1,5,11,15],[3,6,7,1,14,5,2],[12,5,1,10,4,6],19],`14`],[[[1,11,12,5,10,2,15,6],[8,14,11,4,10,1,5,3],[7,16,5,8,17,14,1],33],`15`],[[[10,12,15,19,5,18,17,3,11],[15,14,9,7,2,19,13,3,18],[11,1,19,9,5,13,4,17],22],`14`]],seed:94,speed:`124202`},answers:{java:`import java.util.*;

class Solution {
    static int ways(int[] pens, int[] books, int[] bags, int money) {
        int[] b = books.clone();
        int[] g = bags.clone();
        Arrays.sort(b);
        Arrays.sort(g);
        int ways = 0;
        for (int pen : pens) {
            int l = 0, r = g.length - 1;
            while (l < b.length && r >= 0) {
                int sum = pen + b[l] + g[r];
                if (sum == money) {
                    ways++;
                    l++;
                    r--;
                } else if (sum < money) {
                    l++;
                } else {
                    r--;
                }
            }
        }
        return ways;
    }
}
`,pseudo:`function ways(pens, books, bags, money)
    b = copy of books
    g = copy of bags
    sort b
    sort g
    ways = 0
    for each pen in pens
        l = 0
        r = length(g) - 1
        while l < length(b) and r >= 0
            sum = pen + b[l] + g[r]
            if sum == money
                ways = ways + 1
                l = l + 1
                r = r - 1
            else if sum < money
                l = l + 1
            else
                r = r - 1
    return ways`,python:`from prelude import *


def ways(pens, books, bags, money):
    b = books[:]
    g = bags[:]
    b.sort()
    g.sort()
    ways = 0
    for pen in pens:
        l = 0
        r = len(g) - 1
        while l < len(b) and r >= 0:
            total = pen + b[l] + g[r]
            if total == money:
                ways += 1
                l += 1
                r -= 1
            elif total < money:
                l += 1
            else:
                r -= 1
    return ways
`,cpp:`int ways(vector<int>& pens, vector<int>& books, vector<int>& bags, int money) {
    vector<int> b = books;
    vector<int> g = bags;
    sort(b.begin(), b.end());
    sort(g.begin(), g.end());
    int ways = 0;
    for (int pen : pens) {
        int l = 0, r = (int) g.size() - 1;
        while (l < (int) b.size() && r >= 0) {
            int sum = pen + b[l] + g[r];
            if (sum == money) {
                ways++;
                l++;
                r--;
            } else if (sum < money) {
                l++;
            } else {
                r--;
            }
        }
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Ways(int[] pens, int[] books, int[] bags, int money) {
        int[] b = (int[]) books.Clone();
        int[] g = (int[]) bags.Clone();
        Array.Sort(b);
        Array.Sort(g);
        int ways = 0;
        foreach (int pen in pens) {
            int l = 0, r = g.Length - 1;
            while (l < b.Length && r >= 0) {
                int sum = pen + b[l] + g[r];
                if (sum == money) {
                    ways++;
                    l++;
                    r--;
                } else if (sum < money) {
                    l++;
                } else {
                    r--;
                }
            }
        }
        return ways;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int ways(int* pens, int pensSize, int* books, int booksSize, int* bags, int bagsSize, int money) {
    int* b = malloc(booksSize * sizeof(int));
    memcpy(b, books, booksSize * sizeof(int));
    int* g = malloc(bagsSize * sizeof(int));
    memcpy(g, bags, bagsSize * sizeof(int));
    qsort(b, booksSize, sizeof(int), by_value);
    qsort(g, bagsSize, sizeof(int), by_value);
    int ways = 0;
    for (int i = 0; i < pensSize; i++) {
        int pen = pens[i];
        int l = 0, r = bagsSize - 1;
        while (l < booksSize && r >= 0) {
            int sum = pen + b[l] + g[r];
            if (sum == money) {
                ways++;
                l++;
                r--;
            } else if (sum < money) {
                l++;
            } else {
                r--;
            }
        }
    }
    return ways;
}
`}}};export{e as default};