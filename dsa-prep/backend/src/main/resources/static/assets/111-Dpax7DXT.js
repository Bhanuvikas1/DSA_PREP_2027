var e={n2111:{question:"A shop sells carpets. `carpets[i]` is a carpet, and each number in it is a colour, from left to right. Different carpets can have different lengths.\nA carpet is a mirror carpet if its colours are the same from left to right and from right to left. Return the number of mirror carpets.",limits:`- 1 to 1,000 carpets with 1 to 100 colours each`,note:`The first, the third and the fourth carpet are mirror carpets.`,hints:[`Which colours must be the same?`,`The first and the last one, the second and the second last one, and so on.`,`Use one pointer on each side. Move them towards each other until they meet, or until two colours are different.`],solution:`For each carpet, use two pointers: one at the left end and one at the right end. The two colours must be the same. If they are, move both pointers one step inwards. If they are different, this carpet is no mirror carpet, and we can stop at once. If the pointers meet, all pairs were fine. With an odd number of colours, the one in the middle has no partner, and this is fine too. Building the carpet backwards and comparing works as well, but it needs extra memory. The time is O(all colours), and the memory is O(1).`,tests:{sig:`int mirrorCarpets(int[][] carpets)`,tests:[[[[[1,2,1],[4,4,5],[7],[3,9,9,3]]],`3`],[[[[1,2]]],`0`],[[[[2,1],[2,2,1,1,2,2],[1,2,1,2],[2,2,2,2],[2,1],[2,1,1,2],[2,2]]],`4`],[[[[1,1],[2,2],[2,2],[1,1,2,2,1,1],[2,2,2,1]]],`4`],[[[[1,2,1,1,2,1],[2,2,1,1,2,2],[2,2],[2,2]]],`4`],[[[[1,2,2],[2,2,2,2,2,2]]],`1`],[[[[2,2],[2,1,1,1],[1,1],[2,1,2,2,1,2],[1,2,1,1,2,1],[1,2,1],[1,2,1]]],`6`],[[[[2,1,1,1,1,2],[1,2,2,1],[1,2]]],`2`],[[[[2,1,2,1],[1,2,2,1],[1,1]]],`2`],[[[[2,2],[2,1,1,2],[2,2,2,2]]],`3`],[[[[1,1],[1,1,1,1],[2,2,1,1,2,2],[2,2,1],[1,2,1,1,2,1],[1,2,2,2,2,1],[1,1]]],`6`]],seed:1111,speed:`676`},answers:{java:`import java.util.*;

class Solution {
    static int mirrorCarpets(int[][] carpets) {
        int found = 0;
        for (int[] c : carpets) {
            int left = 0, right = c.length - 1;
            while (left < right && c[left] == c[right]) {
                left++;
                right--;
            }
            if (left >= right) found++;
        }
        return found;
    }
}
`,pseudo:`function mirrorCarpets(carpets)
    found = 0
    for each c in carpets
        left = 0
        right = length(c) - 1
        while left < right and c[left] == c[right]
            left = left + 1
            right = right - 1
        if left >= right
            found = found + 1
    return found`,python:`from prelude import *


def mirror_carpets(carpets):
    found = 0
    for c in carpets:
        left = 0
        right = len(c) - 1
        while left < right and c[left] == c[right]:
            left += 1
            right -= 1
        if left >= right:
            found += 1
    return found
`,cpp:`int mirrorCarpets(vector<vector<int>>& carpets) {
    int found = 0;
    for (auto& c : carpets) {
        int left = 0, right = (int) c.size() - 1;
        while (left < right && c[left] == c[right]) {
            left++;
            right--;
        }
        if (left >= right) found++;
    }
    return found;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MirrorCarpets(int[][] carpets) {
        int found = 0;
        foreach (int[] c in carpets) {
            int left = 0, right = c.Length - 1;
            while (left < right && c[left] == c[right]) {
                left++;
                right--;
            }
            if (left >= right) found++;
        }
        return found;
    }
}
`,c:`int mirrorCarpets(int** carpets, int carpetsSize, int* carpetsColSize) {
    int found = 0;
    for (int i = 0; i < carpetsSize; i++) {
        int* c = carpets[i];
        int left = 0, right = carpetsColSize[i] - 1;
        while (left < right && c[left] == c[right]) {
            left++;
            right--;
        }
        if (left >= right) found++;
    }
    return found;
}
`}},n2112:{question:"A text has only brackets of the kinds `()`, `[]` and `{}`. The writer always knew **where** to open and where to close a bracket, but sometimes took the wrong kind for the closing one.\nReturn how many closing brackets must be replaced by another kind of closing bracket so that all brackets fit together. If this can’t work, because there are too many or too few closing brackets at some place, return -1.",limits:`- 1 to 100,000 characters`,note:"The round brackets fit. Then `}` must become `]`, and the last `]` must become `}`.",hints:[`Which opening bracket belongs to a closing one?`,`The last one that is still open. So keep the open brackets on a stack.`,`Compare the kinds and count the differences. When does the text have a problem that you can’t repair?`],solution:`A closing bracket always belongs to the opening bracket that was opened last and is still open. So put each opening bracket on a stack. When a closing bracket comes, take the top bracket away and compare the kinds. If they are different, this closing bracket must be replaced, so count it. The pairs are fixed by the positions alone. So nothing can be saved by a clever choice, and the count is already the smallest one. There are two problems that we can’t repair: a closing bracket comes while the stack is empty, or some brackets are still open at the end. In both cases, return -1. Each character is pushed and popped at most once, so the time is O(n), and the memory is O(n).`,tests:{sig:`int wrongBrackets(String text)`,tests:[[[`{[()}]`],`2`],[[`())`],`-1`],[[`([)}`],`2`],[[`{}[{`],`-1`],[[`[}(}()`],`2`],[[`[[)]{{]}`],`2`],[[`(}[][()[[])}`],`3`],[[`([(){[]{))[)]}`],`4`],[[`{)(){}(){]{[())}`],`3`],[[`[[(}{[([)}()]](]}]`],`6`],[[`([({(([[]{{)[[])}`],`-1`]],seed:1112,speed:`33267`},answers:{java:`import java.util.*;

class Solution {
    static int wrongBrackets(String text) {
        int size = 0, wrong = 0;
        char[] open = new char[text.length()];
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                open[size] = c;
                size++;
                continue;
            }
            if (size == 0) return -1;
            size--;
            if (c == ')' && open[size] != '(') wrong++;
            if (c == ']' && open[size] != '[') wrong++;
            if (c == '}' && open[size] != '{') wrong++;
        }
        if (size > 0) return -1;
        return wrong;
    }
}
`,pseudo:`function wrongBrackets(text)
    size = 0
    wrong = 0
    open = new array of length(text) times 0
    for i from 0 to length(text) - 1
        c = text[i]
        if c == '(' or c == '[' or c == '{'
            open[size] = c
            size = size + 1
            continue
        if size == 0
            return -1
        size = size - 1
        if c == ')' and open[size] != '('
            wrong = wrong + 1
        if c == ']' and open[size] != '['
            wrong = wrong + 1
        if c == '}' and open[size] != '{'
            wrong = wrong + 1
    if size > 0
        return -1
    return wrong`,python:`from prelude import *


def wrong_brackets(text):
    size = 0
    wrong = 0
    open_ = [0] * len(text)
    for i in range(len(text)):
        c = text[i]
        if c == "(" or c == "[" or c == "{":
            open_[size] = c
            size += 1
            continue
        if size == 0:
            return -1
        size -= 1
        if c == ")" and open_[size] != "(":
            wrong += 1
        if c == "]" and open_[size] != "[":
            wrong += 1
        if c == "}" and open_[size] != "{":
            wrong += 1
    if size > 0:
        return -1
    return wrong
`,cpp:`int wrongBrackets(string text) {
    int size = 0, wrong = 0;
    vector<char> open((int) text.size());
    for (int i = 0; i < (int) text.size(); i++) {
        char c = text[i];
        if (c == '(' || c == '[' || c == '{') {
            open[size] = c;
            size++;
            continue;
        }
        if (size == 0) return -1;
        size--;
        if (c == ')' && open[size] != '(') wrong++;
        if (c == ']' && open[size] != '[') wrong++;
        if (c == '}' && open[size] != '{') wrong++;
    }
    if (size > 0) return -1;
    return wrong;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WrongBrackets(string text) {
        int size = 0, wrong = 0;
        char[] open = new char[text.Length];
        for (int i = 0; i < text.Length; i++) {
            char c = text[i];
            if (c == '(' || c == '[' || c == '{') {
                open[size] = c;
                size++;
                continue;
            }
            if (size == 0) return -1;
            size--;
            if (c == ')' && open[size] != '(') wrong++;
            if (c == ']' && open[size] != '[') wrong++;
            if (c == '}' && open[size] != '{') wrong++;
        }
        if (size > 0) return -1;
        return wrong;
    }
}
`,c:`int wrongBrackets(char* text) {
    int size = 0, wrong = 0;
    char* open = calloc((int) strlen(text), sizeof(char));
    for (int i = 0; i < (int) strlen(text); i++) {
        char c = text[i];
        if (c == '(' || c == '[' || c == '{') {
            open[size] = c;
            size++;
            continue;
        }
        if (size == 0) return -1;
        size--;
        if (c == ')' && open[size] != '(') wrong++;
        if (c == ']' && open[size] != '[') wrong++;
        if (c == '}' && open[size] != '{') wrong++;
    }
    if (size > 0) return -1;
    return wrong;
}
`}},n2113:{question:"Bushes stand in a row. The bush i is `height[i]` centimetres high today and grows `grow[i]` centimetres each day.\nBehind the hedge, you want to hide a car. For this, you need `k` bushes next to each other that are all at least `need` centimetres high. Return after how many days this is the case for the first time, or -1 if it never happens.",limits:`- 1 to 100,000 bushes, 1 <= k <= number of bushes
- 0 <= height[i], grow[i] <= 1,000,000
- 1 <= need <= 1,000,000,000`,note:`The first two bushes reach 10 after 5 and 2 days. The last two reach it after 3 days and 1 day. So after 3 days, the last two are high enough.`,hints:[`If the hedge is thick enough on one day, what about the next day?`,`The bushes never shrink. So search for the first good day with binary search.`,`To test one day, walk along the row and count how many bushes in a row are high enough. When a bush is too low, the count begins again.`],solution:'The bushes never get smaller. So if the hedge is good on one day, it is good on all later days. That is what binary search needs: a point where "no" becomes "yes". To test one day, walk along the row once. A bush has the height height[i] + day × grow[i]. If this is enough, the count of good bushes in a row grows by one, and otherwise it goes back to 0. If the count reaches k, the day is good. How large can the answer be? A bush that grows at least 1 centimetre a day is high enough after `need` days. So if the day `need` is still not good, it will never be good, and the answer is -1. The product can be as large as 10^15, so use 64 bits. The time is O(n × log need), and the memory is O(1). You could also calculate the day for each bush and use a sliding window, which takes O(n).',tests:{sig:`int thickAfter(int[] height, int[] grow, int k, int need)`,tests:[[[[5,2,7,1,9],[1,4,0,3,2],2,10],`3`],[[[3],[0],1,4],`-1`],[[[9],[1],1,34],`25`],[[[2,10,0],[1,1,6],3,30],`28`],[[[12,0,2,3,0],[3,5,3,4,1],3,35],`11`],[[[1,3,4,2,6,11],[5,4,1,4,5,6],1,34],`4`],[[[2,4,5,3,5,12,7,10],[0,3,1,2,4,0,5,4],2,38],`7`],[[[9,4,10,0,11,7,6,9,0,12],[0,1,6,3,0,1,5,2,0,4],1,16],`1`],[[[2,0,2,10,2,12,4,8,9,5,5,8],[0,1,3,4,1,0,5,1,4,5,6,3],3,39],`8`],[[[3,10,10,2,3,9,0,3,11,7,11,12,11,5],[0,2,3,4,5,6,2,3,3,6,2,1,4,1],2,33],`6`],[[[7,1,1,0,10,11,4,4,4,7,4,0,3,5,8,5],[4,5,0,3,0,2,2,6,3,2,0,3,3,4,2,5],3,36],`12`]],seed:1113,speed:`2795`},answers:{java:`import java.util.*;

class Solution {
    static int thickAfter(int[] height, int[] grow, int k, int need) {
        if (!isThick(height, grow, k, need, need)) return -1;
        int lo = 0, hi = need;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (isThick(height, grow, k, need, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static boolean isThick(int[] height, int[] grow, int k, int need, long day) {
        int row = 0;
        for (int i = 0; i < height.length; i++) {
            if (height[i] + day * grow[i] >= need) row++;
            else row = 0;
            if (row == k) return true;
        }
        return false;
    }
}
`,pseudo:`function thickAfter(height, grow, k, need)
    if not isThick(height, grow, k, need, need)
        return -1
    lo = 0
    hi = need
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if isThick(height, grow, k, need, mid)
            hi = mid
        else
            lo = mid + 1
    return lo

function isThick(height, grow, k, need, day)
    row = 0
    for i from 0 to length(height) - 1
        if height[i] + day * grow[i] >= need
            row = row + 1
        else
            row = 0
        if row == k
            return true
    return false`,python:`from prelude import *


def thick_after(height, grow, k, need):
    if not is_thick(height, grow, k, need, need):
        return -1
    lo = 0
    hi = need
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if is_thick(height, grow, k, need, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def is_thick(height, grow, k, need, day):
    row = 0
    for i in range(len(height)):
        if height[i] + day * grow[i] >= need:
            row += 1
        else:
            row = 0
        if row == k:
            return True
    return False
`,cpp:`bool isThick(vector<int>& height, vector<int>& grow, int k, int need, long long day) {
    int row = 0;
    for (int i = 0; i < (int) height.size(); i++) {
        if (height[i] + day * grow[i] >= need) row++;
        else row = 0;
        if (row == k) return true;
    }
    return false;
}

int thickAfter(vector<int>& height, vector<int>& grow, int k, int need) {
    if (!isThick(height, grow, k, need, need)) return -1;
    int lo = 0, hi = need;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (isThick(height, grow, k, need, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ThickAfter(int[] height, int[] grow, int k, int need) {
        if (!IsThick(height, grow, k, need, need)) return -1;
        int lo = 0, hi = need;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (IsThick(height, grow, k, need, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static bool IsThick(int[] height, int[] grow, int k, int need, long day) {
        int row = 0;
        for (int i = 0; i < height.Length; i++) {
            if (height[i] + day * grow[i] >= need) row++;
            else row = 0;
            if (row == k) return true;
        }
        return false;
    }
}
`,c:`static bool isThick(int* height, int heightSize, int* grow, int k, int need, long long day) {
    int row = 0;
    for (int i = 0; i < heightSize; i++) {
        if (height[i] + day * grow[i] >= need) row++;
        else row = 0;
        if (row == k) return true;
    }
    return false;
}

int thickAfter(int* height, int heightSize, int* grow, int growSize, int k, int need) {
    if (!isThick(height, heightSize, grow, k, need, need)) return -1;
    int lo = 0, hi = need;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (isThick(height, heightSize, grow, k, need, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n2114:{question:"A meadow has `rows` × `cols` fields. Each blanket `[r1, c1, r2, c2]` covers all fields from the top left field (r1, c1) to the bottom right field (r2, c2), both included. Blankets can lie on top of each other.\nReturn `[most, fields]`: the largest number of blankets that lie on one field, and how many fields have this number.",limits:`- 1 to 500 rows and 1 to 500 columns
- 1 to 50,000 blankets, all inside the meadow, counted from 0`,note:`Three blankets lie only on the field (1, 2).`,hints:[`Marking each field of each blanket can take 50,000 × 250,000 steps. How do you do it in one dimension?`,`In a row, write +1 at the beginning and -1 behind the end. The running sum then gives the number for each place.`,`In a grid, a blanket needs four marks: + at the top left, - right of it, - below it, and + diagonally behind it. Then build the sums in both directions.`],solution:`In one dimension, there is a nice trick: write +1 at the beginning of a stretch and -1 directly behind its end. The running sum then gives how many stretches cover each place. In a grid, the same idea works with four marks. The +1 at the top left corner counts for all fields to the right and below. So take 1 away to the right of the blanket and below it. The part diagonally behind the blanket was now taken away twice, so add 1 there. When all blankets are marked, one walk through the grid is enough: each field is its own mark, plus the field above, plus the field on the left, minus the field diagonally before. A border of extra fields saves special cases. During the walk, remember the largest number and how often it appears. For b blankets, the time is O(b + rows × cols), and the memory is O(rows × cols).`,tests:{sig:`int[] blankets(int rows, int cols, int[][] list)`,tests:[[[3,4,[[0,0,1,2],[1,1,2,3],[0,2,1,2]]],`[3,1]`],[[1,2,[[0,0,0,1]]],`[1,2]`],[[4,5,[[1,1,2,1],[0,0,3,3],[1,1,2,4],[0,0,0,4],[1,0,2,2]]],`[4,2]`],[[3,4,[[0,1,1,3]]],`[1,6]`],[[3,1,[[1,0,2,0],[1,0,1,0],[1,0,2,0],[0,0,0,0],[0,0,1,0]]],`[4,1]`],[[2,4,[[0,0,1,1],[0,0,1,3],[0,1,1,3],[0,1,1,3],[0,0,0,3]]],`[5,1]`],[[4,5,[[0,1,3,4],[0,4,3,4]]],`[2,4]`],[[5,2,[[0,0,4,1],[1,0,4,1],[2,0,3,1]]],`[3,4]`],[[1,2,[[0,0,0,1],[0,1,0,1],[0,0,0,0],[0,0,0,0],[0,1,0,1]]],`[3,2]`],[[1,1,[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]],`[6,1]`],[[1,3,[[0,0,0,0],[0,2,0,2],[0,2,0,2]]],`[2,1]`]],seed:1114,speed:`[12555,1]`},answers:{java:`import java.util.*;

class Solution {
    static int[] blankets(int rows, int cols, int[][] list) {
        int[][] sum = new int[rows + 2][cols + 2];
        for (int[] b : list) {
            sum[b[0] + 1][b[1] + 1]++;
            sum[b[0] + 1][b[3] + 2]--;
            sum[b[2] + 2][b[1] + 1]--;
            sum[b[2] + 2][b[3] + 2]++;
        }
        int most = 0, fields = 0;
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                sum[r][c] += sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
                if (sum[r][c] > most) {
                    most = sum[r][c];
                    fields = 0;
                }
                if (sum[r][c] == most) fields++;
            }
        }
        return new int[]{most, fields};
    }
}
`,pseudo:`function blankets(rows, cols, list)
    sum = new table of rows + 2 by cols + 2, all 0
    for each b in list
        sum[b[0] + 1][b[1] + 1] = sum[b[0] + 1][b[1] + 1] + 1
        sum[b[0] + 1][b[3] + 2] = sum[b[0] + 1][b[3] + 2] - 1
        sum[b[2] + 2][b[1] + 1] = sum[b[2] + 2][b[1] + 1] - 1
        sum[b[2] + 2][b[3] + 2] = sum[b[2] + 2][b[3] + 2] + 1
    most = 0
    fields = 0
    for r from 1 to rows
        for c from 1 to cols
            sum[r][c] = sum[r][c] + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1]
            if sum[r][c] > most
                most = sum[r][c]
                fields = 0
            if sum[r][c] == most
                fields = fields + 1
    return [most, fields]`,python:`from prelude import *


def blankets(rows, cols, list_):
    total = [[0] * (cols + 2) for _ in range(rows + 2)]
    for b in list_:
        total[b[0] + 1][b[1] + 1] += 1
        total[b[0] + 1][b[3] + 2] -= 1
        total[b[2] + 2][b[1] + 1] -= 1
        total[b[2] + 2][b[3] + 2] += 1
    most = 0
    fields = 0
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            total[r][c] += total[r - 1][c] + total[r][c - 1] - total[r - 1][c - 1]
            if total[r][c] > most:
                most = total[r][c]
                fields = 0
            if total[r][c] == most:
                fields += 1
    return [most, fields]
`,cpp:`vector<int> blankets(int rows, int cols, vector<vector<int>>& list) {
    vector<vector<int>> sum(rows + 2, vector<int>(cols + 2));
    for (auto& b : list) {
        sum[b[0] + 1][b[1] + 1]++;
        sum[b[0] + 1][b[3] + 2]--;
        sum[b[2] + 2][b[1] + 1]--;
        sum[b[2] + 2][b[3] + 2]++;
    }
    int most = 0, fields = 0;
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            sum[r][c] += sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
            if (sum[r][c] > most) {
                most = sum[r][c];
                fields = 0;
            }
            if (sum[r][c] == most) fields++;
        }
    }
    return {most, fields};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Blankets(int rows, int cols, int[][] list) {
        int[][] sum = Enumerable.Range(0, rows + 2).Select(_ => new int[cols + 2]).ToArray();
        foreach (int[] b in list) {
            sum[b[0] + 1][b[1] + 1]++;
            sum[b[0] + 1][b[3] + 2]--;
            sum[b[2] + 2][b[1] + 1]--;
            sum[b[2] + 2][b[3] + 2]++;
        }
        int most = 0, fields = 0;
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                sum[r][c] += sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
                if (sum[r][c] > most) {
                    most = sum[r][c];
                    fields = 0;
                }
                if (sum[r][c] == most) fields++;
            }
        }
        return new int[] {most, fields};
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int* blankets(int rows, int cols, int** list, int listSize, int* listColSize, int* returnSize) {
    int** sum = grid_int(rows + 2, cols + 2);
    for (int i = 0; i < listSize; i++) {
        int* b = list[i];
        sum[b[0] + 1][b[1] + 1]++;
        sum[b[0] + 1][b[3] + 2]--;
        sum[b[2] + 2][b[1] + 1]--;
        sum[b[2] + 2][b[3] + 2]++;
    }
    int most = 0, fields = 0;
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            sum[r][c] += sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
            if (sum[r][c] > most) {
                most = sum[r][c];
                fields = 0;
            }
            if (sum[r][c] == most) fields++;
        }
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = most;
    pair[1] = fields;
    *returnSize = 2;
    return pair;
}
`}},n2115:{question:"At a wedding, there are two big tables, table A and table B. The pair `[a, b]` in `quarrels` means that the guests a and b must not sit at the same table. The guests have the numbers 0 to n - 1.\nReturn in how many ways the guests can be divided between the two tables, modulo 1,000,000,007. The tables are different, and one of them may stay empty.",limits:`- 1 to 50,000 guests, 0 to 100,000 pairs`,note:`If 0 sits at A, then 1 sits at B and 2 at A. Or it is the other way round. The guests 3 and 4 also have two possibilities. So there are 2 × 2 = 4 ways.`,hints:[`Put one guest at the table A. What does this decide?`,`All guests who are connected with this guest by quarrels now have a fixed table. If two of them get in trouble, there is no way at all.`,`Each connected group has exactly two possibilities, and the groups are independent.`],solution:`If one guest gets a table, all people they quarrel with must sit at the other one, then the people these quarrel with, and so on. So one choice decides the whole connected group. Walk through each group with a queue, and give the other table to each neighbour. If a neighbour already sits at the same table, it is impossible, and the answer is 0. Otherwise, the group has exactly two possibilities: this plan, and the plan with the tables exchanged. A guest without quarrels is a group too, with two possibilities. The groups don’t influence each other, so multiply: with g groups, there are 2^g ways. Double the result for each new group, and use the modulo. Each guest and each pair is looked at only a few times, so the time is O(n + m) for m pairs, and so is the memory.`,tests:{sig:`int tableWays(int n, int[][] quarrels)`,tests:[[[5,[[0,1],[1,2],[3,4]]],`4`],[[3,[[0,1],[1,2],[2,0]]],`0`],[[4,[[3,0],[0,1],[0,3]]],`4`],[[2,[[0,1],[0,1]]],`2`],[[5,[[0,3]]],`16`],[[2,[]],`4`],[[4,[]],`16`],[[4,[[2,1],[2,3],[0,3]]],`2`],[[7,[[2,5]]],`64`],[[6,[[3,4],[0,3],[0,5],[4,5],[3,4],[4,1]]],`4`],[[7,[[5,6],[0,1],[2,3],[2,6],[6,5],[0,1],[0,6]]],`4`]],seed:1115,speed:`32711463`},answers:{java:`import java.util.*;

class Solution {
    static int tableWays(int n, int[][] quarrels) {
        int m = quarrels.length, ways = 1;
        int[] first = new int[n], other = new int[2 * m], table = new int[n], queue = new int[n];
        for (int i = 0; i < n; i++) first[i] = -1;
        for (int e = 0; e < 2 * m; e++) {
            int from = quarrels[e / 2][e % 2];
            other[e] = first[from];
            first[from] = e;
        }
        for (int i = 0; i < n; i++) {
            if (table[i] != 0) continue;
            ways = ways * 2 % 1000000007;
            table[i] = 1;
            queue[0] = i;
            int head = 0, tail = 1;
            while (head < tail) {
                int now = queue[head];
                head++;
                for (int e = first[now]; e >= 0; e = other[e]) {
                    int to = quarrels[e / 2][1 - e % 2];
                    if (table[to] == table[now]) return 0;
                    if (table[to] != 0) continue;
                    table[to] = -table[now];
                    queue[tail] = to;
                    tail++;
                }
            }
        }
        return ways;
    }
}
`,pseudo:`function tableWays(n, quarrels)
    m = length(quarrels)
    ways = 1
    first = new array of n times 0
    other = new array of 2 * m times 0
    table = new array of n times 0
    queue = new array of n times 0
    for i from 0 to n - 1
        first[i] = -1
    for e from 0 to 2 * m - 1
        from = quarrels[floor(e / 2)][e % 2]
        other[e] = first[from]
        first[from] = e
    for i from 0 to n - 1
        if table[i] != 0
            continue
        ways = ways * 2 % 1000000007
        table[i] = 1
        queue[0] = i
        head = 0
        tail = 1
        while head < tail
            now = queue[head]
            head = head + 1
            e = first[now]
            while e >= 0
                to = quarrels[floor(e / 2)][1 - e % 2]
                if table[to] == table[now]
                    return 0
                if table[to] != 0
                    e = other[e]
                    continue
                table[to] = -table[now]
                queue[tail] = to
                tail = tail + 1
                e = other[e]
    return ways`,python:`from prelude import *


def table_ways(n, quarrels):
    m = len(quarrels)
    ways = 1
    first = [0] * n
    other = [0] * (2 * m)
    table = [0] * n
    queue = [0] * n
    for i in range(n):
        first[i] = -1
    for e in range(2 * m):
        from_ = quarrels[e // 2][e % 2]
        other[e] = first[from_]
        first[from_] = e
    for i in range(n):
        if table[i] != 0:
            continue
        ways = ways * 2 % 1000000007
        table[i] = 1
        queue[0] = i
        head = 0
        tail = 1
        while head < tail:
            now = queue[head]
            head += 1
            e = first[now]
            while e >= 0:
                to = quarrels[e // 2][1 - e % 2]
                if table[to] == table[now]:
                    return 0
                if table[to] != 0:
                    e = other[e]
                    continue
                table[to] = -table[now]
                queue[tail] = to
                tail += 1
                e = other[e]
    return ways
`,cpp:`int tableWays(int n, vector<vector<int>>& quarrels) {
    int m = (int) quarrels.size(), ways = 1;
    vector<int> first(n), other(2 * m), table(n), queue(n);
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = quarrels[e / 2][e % 2];
        other[e] = first[from];
        first[from] = e;
    }
    for (int i = 0; i < n; i++) {
        if (table[i] != 0) continue;
        ways = ways * 2 % 1000000007;
        table[i] = 1;
        queue[0] = i;
        int head = 0, tail = 1;
        while (head < tail) {
            int now = queue[head];
            head++;
            for (int e = first[now]; e >= 0; e = other[e]) {
                int to = quarrels[e / 2][1 - e % 2];
                if (table[to] == table[now]) return 0;
                if (table[to] != 0) continue;
                table[to] = -table[now];
                queue[tail] = to;
                tail++;
            }
        }
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TableWays(int n, int[][] quarrels) {
        int m = quarrels.Length, ways = 1;
        int[] first = new int[n], other = new int[2 * m], table = new int[n], queue = new int[n];
        for (int i = 0; i < n; i++) first[i] = -1;
        for (int e = 0; e < 2 * m; e++) {
            int from = quarrels[e / 2][e % 2];
            other[e] = first[from];
            first[from] = e;
        }
        for (int i = 0; i < n; i++) {
            if (table[i] != 0) continue;
            ways = ways * 2 % 1000000007;
            table[i] = 1;
            queue[0] = i;
            int head = 0, tail = 1;
            while (head < tail) {
                int now = queue[head];
                head++;
                for (int e = first[now]; e >= 0; e = other[e]) {
                    int to = quarrels[e / 2][1 - e % 2];
                    if (table[to] == table[now]) return 0;
                    if (table[to] != 0) continue;
                    table[to] = -table[now];
                    queue[tail] = to;
                    tail++;
                }
            }
        }
        return ways;
    }
}
`,c:`int tableWays(int n, int** quarrels, int quarrelsSize, int* quarrelsColSize) {
    int m = quarrelsSize, ways = 1;
    int* first = calloc(n, sizeof(int));
    int* other = calloc(2 * m, sizeof(int));
    int* table = calloc(n, sizeof(int));
    int* queue = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = quarrels[e / 2][e % 2];
        other[e] = first[from];
        first[from] = e;
    }
    for (int i = 0; i < n; i++) {
        if (table[i] != 0) continue;
        ways = ways * 2 % 1000000007;
        table[i] = 1;
        queue[0] = i;
        int head = 0, tail = 1;
        while (head < tail) {
            int now = queue[head];
            head++;
            for (int e = first[now]; e >= 0; e = other[e]) {
                int to = quarrels[e / 2][1 - e % 2];
                if (table[to] == table[now]) return 0;
                if (table[to] != 0) continue;
                table[to] = -table[now];
                queue[tail] = to;
                tail++;
            }
        }
    }
    return ways;
}
`}},n2116:{question:"You burn songs on CDs. Each CD has place for `space` minutes, and the songs must stay in the given order. `song[i]` is the length of song i.\nEmpty place at the end of a CD is ugly: if x minutes stay empty, this CD gets x × x bad points. The last CD gets no bad points, because nobody expects it to be full. Return the smallest possible sum of bad points.",limits:`- 1 to 5,000 songs
- 1 <= song[i] <= space <= 100`,note:`If each CD is filled as much as possible, the CDs are 3 2, then 2, then 5. This gives 1 + 16 = 17 points. It is better to use 3, then 2 2, then 5, with 9 + 4 = 13 points.`,hints:[`Filling each CD as full as possible sounds good. Is it always right? Look at the example.`,`Let best[i] be the smallest sum of bad points for the first i songs on full CDs. Which songs can be on the last of these CDs?`,`Try all possible groups at the end, as long as they fit. The last CD of all is special: it costs nothing.`],solution:`Filling each CD as much as possible can leave a very empty one later, and the squares punish this. So we must compare all possibilities. Let best[i] be the smallest sum of points if the first i songs lie on complete CDs. The last of these CDs holds some songs up to song i. Go backwards from song i, and add up the lengths as long as they fit. For each beginning j, the cost is best[j] plus the square of the empty place. The last CD of all is different, because it costs nothing. So at the end, look at all groups of last songs that fit on one CD, and take the smallest best[j]. Each song has at least 1 minute, so at most 100 songs fit on a CD. So the time is O(n × space), and the memory is O(n). The largest sum is about 5,000 × 99², which fits into an int.`,tests:{sig:`int badPoints(int[] song, int space)`,tests:[[[[3,2,2,5],6],`13`],[[[4,4],9],`0`],[[[3],10],`0`],[[[2,6,4],11],`9`],[[[3,3,4,2,3],5],`9`],[[[3,1,4,6,1,3],12],`16`],[[[5,6,1,3,7,7,6,3],8],`35`],[[[6,5,2,5,1,5,2,6,2,4],9],`27`],[[[6,1,6,2,1,4,1,3,5,1,7,3],10],`30`],[[[3,1,1,5,3,5,4,4,7,4,1,3,1,3],12],`5`],[[[4,1,2,1,4,7,6,7,1,5,7,2,4,7,3,3],9],`63`]],seed:1116,speed:`284908`},answers:{java:`import java.util.*;

class Solution {
    static int badPoints(int[] song, int space) {
        int n = song.length;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = Integer.MAX_VALUE;
            int empty = space;
            for (int j = i - 1; j >= 0 && song[j] <= empty; j--) {
                empty -= song[j];
                int points = empty * empty;
                if (i == n) points = 0;
                best[i] = Math.min(best[i], best[j] + points);
            }
        }
        return best[n];
    }
}
`,pseudo:`function badPoints(song, space)
    n = length(song)
    best = new array of n + 1 times 0
    for i from 1 to n
        best[i] = infinity
        empty = space
        for j from i - 1 down to 0
            if song[j] > empty
                break
            empty = empty - song[j]
            points = empty * empty
            if i == n
                points = 0
            best[i] = min(best[i], best[j] + points)
    return best[n]`,python:`from prelude import *


def bad_points(song, space):
    n = len(song)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        best[i] = float("inf")
        empty = space
        for j in range(i - 1, -1, -1):
            if song[j] > empty:
                break
            empty -= song[j]
            points = empty * empty
            if i == n:
                points = 0
            best[i] = min(best[i], best[j] + points)
    return best[n]
`,cpp:`int badPoints(vector<int>& song, int space) {
    int n = (int) song.size();
    vector<int> best(n + 1);
    for (int i = 1; i <= n; i++) {
        best[i] = INT_MAX;
        int empty = space;
        for (int j = i - 1; j >= 0 && song[j] <= empty; j--) {
            empty -= song[j];
            int points = empty * empty;
            if (i == n) points = 0;
            best[i] = min(best[i], best[j] + points);
        }
    }
    return best[n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BadPoints(int[] song, int space) {
        int n = song.Length;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = int.MaxValue;
            int empty = space;
            for (int j = i - 1; j >= 0 && song[j] <= empty; j--) {
                empty -= song[j];
                int points = empty * empty;
                if (i == n) points = 0;
                best[i] = Math.Min(best[i], best[j] + points);
            }
        }
        return best[n];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int badPoints(int* song, int songSize, int space) {
    int n = songSize;
    int* best = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        best[i] = INT_MAX;
        int empty = space;
        for (int j = i - 1; j >= 0 && song[j] <= empty; j--) {
            empty -= song[j];
            int points = empty * empty;
            if (i == n) points = 0;
            best[i] = min(best[i], best[j] + points);
        }
    }
    return best[n];
}
`}},n2117:{question:"Numbers stand in a row. You choose some that stand next to each other and multiply them. The result should have at least `z` zeros at its end. For example, 4 × 25 × 30 = 3000 has three zeros.\nReturn how many numbers you need at least, or -1 if it is impossible.",limits:`- 1 to 100,000 numbers between 1 and 1,000,000,000
- 1 <= z <= 100,000`,note:`The product 25 × 3 × 50 = 3750 has only one zero, but 25 × 3 × 50 × 8 = 30000 has four. No three neighbours are enough.`,hints:[`The product is far too large to calculate. Where do zeros at the end come from?`,`Each zero is a factor 10, which is a 2 and a 5. So count how often 2 and 5 are in each number.`,`You need a shortest stretch with at least z twos and at least z fives. Both counts only grow when the stretch gets longer, so a sliding window works.`],solution:`The product can have a million digits, so we must not calculate it. A zero at the end means that 10 is a factor, and 10 = 2 × 5. So the number of zeros is the smaller one of two counts: how often the factor 2 appears, and how often the factor 5 appears. For a product, these counts are just the sums over all its numbers. Now the question is: which is the shortest stretch with at least z twos and at least z fives? If a stretch is good, a longer one around it is good too. So use a sliding window: add a number on the right, and as long as the window is good, remember its length and take a number away on the left. Finding the twos and fives of a number takes at most 30 divisions. So the time is O(30 × n), which is O(n). We store the counts of each number, so the memory is O(n).`,tests:{sig:`int fewestNumbers(int[] row, int z)`,tests:[[[[7,4,15,25,3,50,8],3],`4`],[[[5,5,5],1],`-1`],[[[10,15],4],`-1`],[[[5,3,50,10],3],`-1`],[[[15,25,4,8,10,25],4],`5`],[[[2,3,10,15,10,50,15],4],`6`],[[[25,7,2,2,2,25,15,3,10],2],`3`],[[[10,8,4,8,8,3,3,15,4,7,3],1],`1`],[[[10,5,25,25,8,25,3,3,8,25,4,7,3],2],`2`],[[[25,50,25,10,25,10,3,5,7,7,4,8,5,2,25],1],`1`],[[[5,10,15,2,50,3,4,3,3,10,10,5,50,50,4,25,3],4],`3`]],seed:1117,speed:`19055`},answers:{java:`import java.util.*;

class Solution {
    static int fewestNumbers(int[] row, int z) {
        int n = row.length, left = 0, twos = 0, fives = 0, best = n + 1;
        int[] two = new int[n], five = new int[n];
        for (int right = 0; right < n; right++) {
            two[right] = factors(row[right], 2);
            five[right] = factors(row[right], 5);
            twos += two[right];
            fives += five[right];
            while (twos >= z && fives >= z) {
                best = Math.min(best, right - left + 1);
                twos -= two[left];
                fives -= five[left];
                left++;
            }
        }
        if (best > n) return -1;
        return best;
    }

    static int factors(int number, int f) {
        int count = 0, rest = number;
        while (rest % f == 0) {
            rest /= f;
            count++;
        }
        return count;
    }
}
`,pseudo:`function fewestNumbers(row, z)
    n = length(row)
    left = 0
    twos = 0
    fives = 0
    best = n + 1
    two = new array of n times 0
    five = new array of n times 0
    for right from 0 to n - 1
        two[right] = factors(row[right], 2)
        five[right] = factors(row[right], 5)
        twos = twos + two[right]
        fives = fives + five[right]
        while twos >= z and fives >= z
            best = min(best, right - left + 1)
            twos = twos - two[left]
            fives = fives - five[left]
            left = left + 1
    if best > n
        return -1
    return best

function factors(number, f)
    count = 0
    rest = number
    while rest % f == 0
        rest = floor(rest / f)
        count = count + 1
    return count`,python:`from prelude import *


def fewest_numbers(row, z):
    n = len(row)
    left = 0
    twos = 0
    fives = 0
    best = n + 1
    two = [0] * n
    five = [0] * n
    for right in range(n):
        two[right] = factors(row[right], 2)
        five[right] = factors(row[right], 5)
        twos += two[right]
        fives += five[right]
        while twos >= z and fives >= z:
            best = min(best, right - left + 1)
            twos -= two[left]
            fives -= five[left]
            left += 1
    if best > n:
        return -1
    return best


def factors(number, f):
    count = 0
    rest = number
    while rest % f == 0:
        rest = rest // f
        count += 1
    return count
`,cpp:`int factors(int number, int f) {
    int count = 0, rest = number;
    while (rest % f == 0) {
        rest /= f;
        count++;
    }
    return count;
}

int fewestNumbers(vector<int>& row, int z) {
    int n = (int) row.size(), left = 0, twos = 0, fives = 0, best = n + 1;
    vector<int> two(n), five(n);
    for (int right = 0; right < n; right++) {
        two[right] = factors(row[right], 2);
        five[right] = factors(row[right], 5);
        twos += two[right];
        fives += five[right];
        while (twos >= z && fives >= z) {
            best = min(best, right - left + 1);
            twos -= two[left];
            fives -= five[left];
            left++;
        }
    }
    if (best > n) return -1;
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestNumbers(int[] row, int z) {
        int n = row.Length, left = 0, twos = 0, fives = 0, best = n + 1;
        int[] two = new int[n], five = new int[n];
        for (int right = 0; right < n; right++) {
            two[right] = Factors(row[right], 2);
            five[right] = Factors(row[right], 5);
            twos += two[right];
            fives += five[right];
            while (twos >= z && fives >= z) {
                best = Math.Min(best, right - left + 1);
                twos -= two[left];
                fives -= five[left];
                left++;
            }
        }
        if (best > n) return -1;
        return best;
    }

    static int Factors(int number, int f) {
        int count = 0, rest = number;
        while (rest % f == 0) {
            rest /= f;
            count++;
        }
        return count;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int factors(int number, int f) {
    int count = 0, rest = number;
    while (rest % f == 0) {
        rest /= f;
        count++;
    }
    return count;
}

int fewestNumbers(int* row, int rowSize, int z) {
    int n = rowSize, left = 0, twos = 0, fives = 0, best = n + 1;
    int* two = calloc(n, sizeof(int));
    int* five = calloc(n, sizeof(int));
    for (int right = 0; right < n; right++) {
        two[right] = factors(row[right], 2);
        five[right] = factors(row[right], 5);
        twos += two[right];
        fives += five[right];
        while (twos >= z && fives >= z) {
            best = min(best, right - left + 1);
            twos -= two[left];
            fives -= five[left];
            left++;
        }
    }
    if (best > n) return -1;
    return best;
}
`}},n2118:JSON.parse('{"question":"A thief drives from the town 0 to the town n - 1. The police wait on the fastest way. So the thief takes a way that needs **more** time than the fastest one, but as little as possible.\\nThe road `[a, b, m]` connects the towns a and b in both directions and takes m minutes. The thief can use roads and towns several times, and can also drive through the last town. Return the length of this second fastest time, or -1 if there is no way at all from 0 to n - 1.","limits":"- 2 to 10,000 towns, 0 to 30,000 roads\\n- 1 <= m <= 10,000","note":"There are two ways with 8 minutes. The next possible time is 9 minutes, over 0, 1, 2 and 3. In the second example, the thief drives there, back and there again.","hints":["Dijkstra keeps the best time for each town. What should it keep here?","The two best **different** times for each town. The second best way to the end uses only such times in the towns before.","When a new time comes: if it is better than the best one, the old best one becomes the second. If it lies between the two, it replaces the second. Continue the search from both."],"solution":"Normal Dijkstra keeps one time for each town. For the second fastest time, keep two: the best one and the second best one, and they must be different. Is this enough? Look at the second fastest way, and at any town on it. If its beginning up to this town were only the third best, we could replace it by the best or the second best, and the whole way would become shorter in two different steps. So one of them would still be slower than the fastest way, and better than our way. This can’t be. When a new time arrives at a town, there are three cases. It is better than the best: the old best one moves to the second place. It lies strictly between them: it becomes the second. Otherwise, forget it. In the first two cases, put it into the heap, because the search must go on from it. If there is any way at all, the thief can always drive the last road back and forth, so a second time always exists. Each town is left at most twice, so for m roads, the time is O(m log m), and the memory is O(n + m).","tests":{"sig":"int secondTime(int n, int[][] roads)","tests":[[[4,[[0,1,4],[1,3,4],[0,2,5],[2,3,3],[1,2,2]]],"9"],[[2,[[0,1,5]]],"15"],[[3,[]],"-1"],[[3,[[2,1,4],[0,1,3],[1,0,4]]],"8"],[[2,[[0,1,6],[1,0,6],[1,0,1]]],"3"],[[4,[[0,1,1],[1,2,1],[2,3,4],[2,3,5],[3,2,2]]],"6"],[[5,[[0,1,4],[1,2,3],[2,3,5],[3,4,2],[4,2,5],[3,0,4],[2,3,3],[1,3,5]]],"10"],[[5,[[2,3,5],[3,4,1],[4,1,3]]],"-1"],[[5,[[2,3,6],[3,4,4],[4,1,3],[0,1,2]]],"9"],[[4,[[0,1,5],[1,2,4],[2,3,4],[0,3,5],[1,0,5],[3,0,2],[3,0,3]]],"3"],[[2,[[0,1,4],[1,0,5]]],"5"]],"seed":1118,"speed":"6212"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int secondTime(int n, int[][] roads) {\\n        int m = roads.length;\\n        int[] first = new int[n], other = new int[2 * m], best = new int[n], second = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            best[i] = Integer.MAX_VALUE;\\n            second[i] = Integer.MAX_VALUE;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        heap.offer((long) 0);\\n        while (!heap.isEmpty()) {\\n            long top = heap.poll();\\n            int town = (int) (top % n), now = (int) (top / n);\\n            if (now > second[town]) continue;\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n                if (then < best[to]) {\\n                    second[to] = best[to];\\n                    best[to] = then;\\n                } else if (then > best[to] && then < second[to]) {\\n                    second[to] = then;\\n                } else {\\n                    continue;\\n                }\\n                heap.offer((long) then * n + to);\\n            }\\n        }\\n        if (second[n - 1] == Integer.MAX_VALUE) return -1;\\n        return second[n - 1];\\n    }\\n}\\n","pseudo":"function secondTime(n, roads)\\n    m = length(roads)\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    best = new array of n times 0\\n    second = new array of n times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        best[i] = infinity\\n        second[i] = infinity\\n    for e from 0 to 2 * m - 1\\n        from = roads[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    best[0] = 0\\n    heap = new min-heap\\n    heap.add(0)\\n    while heap is not empty\\n        top = heap.pop()\\n        town = top % n\\n        now = floor(top / n)\\n        if now > second[town]\\n            continue\\n        e = first[town]\\n        while e >= 0\\n            to = roads[floor(e / 2)][1 - e % 2]\\n            then = now + roads[floor(e / 2)][2]\\n            if then < best[to]\\n                second[to] = best[to]\\n                best[to] = then\\n            else if then > best[to] and then < second[to]\\n                second[to] = then\\n            else\\n                e = other[e]\\n                continue\\n            heap.add(then * n + to)\\n            e = other[e]\\n    if second[n - 1] == infinity\\n        return -1\\n    return second[n - 1]","python":"from prelude import *\\n\\n\\ndef second_time(n, roads):\\n    m = len(roads)\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    best = [0] * n\\n    second = [0] * n\\n    for i in range(n):\\n        first[i] = -1\\n        best[i] = float(\\"inf\\")\\n        second[i] = float(\\"inf\\")\\n    for e in range(2 * m):\\n        from_ = roads[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    best[0] = 0\\n    heap = []\\n    heappush(heap, 0)\\n    while heap:\\n        top = heappop(heap)\\n        town = top % n\\n        now = top // n\\n        if now > second[town]:\\n            continue\\n        e = first[town]\\n        while e >= 0:\\n            to = roads[e // 2][1 - e % 2]\\n            then = now + roads[e // 2][2]\\n            if then < best[to]:\\n                second[to] = best[to]\\n                best[to] = then\\n            elif then > best[to] and then < second[to]:\\n                second[to] = then\\n            else:\\n                e = other[e]\\n                continue\\n            heappush(heap, then * n + to)\\n            e = other[e]\\n    if second[n - 1] == float(\\"inf\\"):\\n        return -1\\n    return second[n - 1]\\n","cpp":"int secondTime(int n, vector<vector<int>>& roads) {\\n    int m = (int) roads.size();\\n    vector<int> first(n), other(2 * m), best(n), second(n);\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        best[i] = INT_MAX;\\n        second[i] = INT_MAX;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    heap.push((long long) 0);\\n    while (!heap.empty()) {\\n        long long top = heap.top();\\n        heap.pop();\\n        int town = (int) (top % n), now = (int) (top / n);\\n        if (now > second[town]) continue;\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n            if (then < best[to]) {\\n                second[to] = best[to];\\n                best[to] = then;\\n            } else if (then > best[to] && then < second[to]) {\\n                second[to] = then;\\n            } else {\\n                continue;\\n            }\\n            heap.push((long long) then * n + to);\\n        }\\n    }\\n    if (second[n - 1] == INT_MAX) return -1;\\n    return second[n - 1];\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int SecondTime(int n, int[][] roads) {\\n        int m = roads.Length;\\n        int[] first = new int[n], other = new int[2 * m], best = new int[n], second = new int[n];\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            best[i] = int.MaxValue;\\n            second[i] = int.MaxValue;\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        best[0] = 0;\\n        Heap heap = new Heap();\\n        heap.Add((long) 0);\\n        while (heap.Count > 0) {\\n            long top = heap.Pop()[0];\\n            int town = (int) (top % n), now = (int) (top / n);\\n            if (now > second[town]) continue;\\n            for (int e = first[town]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n                if (then < best[to]) {\\n                    second[to] = best[to];\\n                    best[to] = then;\\n                } else if (then > best[to] && then < second[to]) {\\n                    second[to] = then;\\n                } else {\\n                    continue;\\n                }\\n                heap.Add((long) then * n + to);\\n            }\\n        }\\n        if (second[n - 1] == int.MaxValue) return -1;\\n        return second[n - 1];\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint secondTime(int n, int** roads, int roadsSize, int* roadsColSize) {\\n    int m = roadsSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* best = calloc(n, sizeof(int));\\n    int* second = calloc(n, sizeof(int));\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        best[i] = INT_MAX;\\n        second[i] = INT_MAX;\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    best[0] = 0;\\n    Heap heap = {0};\\n    heap_add(&heap, (long long) 0, 0, 0);\\n    while (heap.size > 0) {\\n        long long top = heap_pop(&heap).key;\\n        int town = (int) (top % n), now = (int) (top / n);\\n        if (now > second[town]) continue;\\n        for (int e = first[town]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2], then = now + roads[e / 2][2];\\n            if (then < best[to]) {\\n                second[to] = best[to];\\n                best[to] = then;\\n            } else if (then > best[to] && then < second[to]) {\\n                second[to] = then;\\n            } else {\\n                continue;\\n            }\\n            heap_add(&heap, (long long) then * n + to, 0, 0);\\n        }\\n    }\\n    if (second[n - 1] == INT_MAX) return -1;\\n    return second[n - 1];\\n}\\n"}}'),n2119:JSON.parse('{"question":"`n` villages are connected by n - 1 roads, so there is exactly one way between each two villages. The road `[a, b, km]` goes in both directions. In the village i live `people[i]` people.\\nA bakery will open in one village, and every day, each person goes there once. Return the smallest possible sum of kilometres that all people go to the bakery together.","limits":"- 1 to 50,000 villages\\n- 0 <= people[i] <= 1,000 and 1 <= km <= 1,000","note":"In the village 2, the people of 0 go 3 × 9 = 27 kilometres, those of 1 go 5, and those of 3 go 2 × 7 = 14. Together this is 46.","hints":["For one village, a single search gives the sum. For all villages, this would take O(n²). What changes if the bakery moves to a neighbour village?","The people behind the road get closer by its length, and all the others get further away by the same length.","So you need the number of people on each side of each road. Choose any village as the top, and count the people below each village."],"solution":"For one place, we can calculate the sum with one walk through all villages. Doing this for each village takes O(n²). The trick is to move the bakery over just one road, from a to its neighbour b. All people on the side of b now go `km` less, and all others go `km` more. So the new sum = old sum + km × (all people - 2 × people on the side of b). To know the people on each side, choose the village 0 as the top. Walk through the villages with a queue, which gives an order from the top to the bottom. Backwards in this order, each village adds its people to the village above, so we know how many live below each one. In the same walk, calculate the sum for the village 0: each road is used by everybody who lives below it. Then go forwards, and calculate the sum of each village from the one above it. The queue also avoids a deep recursion. The time and the memory are O(n). The sum can be large, so use 64 bits.","tests":{"sig":"long bakery(int[] people, int[][] roads)","tests":[[[[3,1,10,2],[[0,1,4],[1,2,5],[1,3,2]]],"46"],[[[7],[]],"0"],[[[5],[]],"0"],[[[5,2,2,5],[[0,1,5],[1,2,4],[1,3,5]]],"58"],[[[0,1,5],[[0,1,6],[0,2,6]]],"12"],[[[1],[]],"0"],[[[4,4,4,2,5,1,6,6],[[0,1,5],[1,2,6],[1,3,1],[0,4,6],[0,5,1],[4,6,2],[1,7,4]]],"209"],[[[3,1,3,0,3,0],[[0,1,5],[0,2,4],[1,3,2],[3,4,1],[0,5,4]]],"41"],[[[5,4],[[0,1,5]]],"20"],[[[0],[]],"0"],[[[4,6,6,6,2,0,6,6,2],[[0,1,5],[1,2,5],[0,3,5],[2,4,3],[2,5,2],[0,6,6],[0,7,4],[1,8,4]]],"224"]],"seed":1119,"speed":"14057795215547"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static long bakery(int[] people, int[][] roads) {\\n        int n = people.length, m = roads.length;\\n        int[] first = new int[n], other = new int[2 * m], order = new int[n], above = new int[n], road = new int[n];\\n        long[] below = new long[n], sum = new long[n];\\n        long all = 0;\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            below[i] = people[i];\\n            all += people[i];\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        above[0] = -1;\\n        int tail = 1;\\n        int head = 0;\\n        while (head < tail) {\\n            int now = order[head];\\n            head++;\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2];\\n                if (to == above[now]) continue;\\n                above[to] = now;\\n                road[to] = roads[e / 2][2];\\n                order[tail] = to;\\n                tail++;\\n            }\\n        }\\n        for (int i = n - 1; i > 0; i--) {\\n            int v = order[i];\\n            below[above[v]] += below[v];\\n            sum[0] += below[v] * road[v];\\n        }\\n        long best = sum[0];\\n        for (int i = 1; i < n; i++) {\\n            int v = order[i];\\n            sum[v] = sum[above[v]] + road[v] * (all - 2 * below[v]);\\n            best = Math.min(best, sum[v]);\\n        }\\n        return best;\\n    }\\n}\\n","pseudo":"function bakery(people, roads)\\n    n = length(people)\\n    m = length(roads)\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    order = new array of n times 0\\n    above = new array of n times 0\\n    road = new array of n times 0\\n    below = new array of n times 0\\n    sum = new array of n times 0\\n    all = 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n        below[i] = people[i]\\n        all = all + people[i]\\n    for e from 0 to 2 * m - 1\\n        from = roads[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    above[0] = -1\\n    tail = 1\\n    head = 0\\n    while head < tail\\n        now = order[head]\\n        head = head + 1\\n        e = first[now]\\n        while e >= 0\\n            to = roads[floor(e / 2)][1 - e % 2]\\n            if to == above[now]\\n                e = other[e]\\n                continue\\n            above[to] = now\\n            road[to] = roads[floor(e / 2)][2]\\n            order[tail] = to\\n            tail = tail + 1\\n            e = other[e]\\n    for i from n - 1 down to 1\\n        v = order[i]\\n        below[above[v]] = below[above[v]] + below[v]\\n        sum[0] = sum[0] + below[v] * road[v]\\n    best = sum[0]\\n    for i from 1 to n - 1\\n        v = order[i]\\n        sum[v] = sum[above[v]] + road[v] * (all - 2 * below[v])\\n        best = min(best, sum[v])\\n    return best","python":"from prelude import *\\n\\n\\ndef bakery(people, roads):\\n    n = len(people)\\n    m = len(roads)\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    order = [0] * n\\n    above = [0] * n\\n    road = [0] * n\\n    below = [0] * n\\n    total = [0] * n\\n    all_ = 0\\n    for i in range(n):\\n        first[i] = -1\\n        below[i] = people[i]\\n        all_ += people[i]\\n    for e in range(2 * m):\\n        from_ = roads[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    above[0] = -1\\n    tail = 1\\n    head = 0\\n    while head < tail:\\n        now = order[head]\\n        head += 1\\n        e = first[now]\\n        while e >= 0:\\n            to = roads[e // 2][1 - e % 2]\\n            if to == above[now]:\\n                e = other[e]\\n                continue\\n            above[to] = now\\n            road[to] = roads[e // 2][2]\\n            order[tail] = to\\n            tail += 1\\n            e = other[e]\\n    for i in range(n - 1, 0, -1):\\n        v = order[i]\\n        below[above[v]] += below[v]\\n        total[0] += below[v] * road[v]\\n    best = total[0]\\n    for i in range(1, n):\\n        v = order[i]\\n        total[v] = total[above[v]] + road[v] * (all_ - 2 * below[v])\\n        best = min(best, total[v])\\n    return best\\n","cpp":"long long bakery(vector<int>& people, vector<vector<int>>& roads) {\\n    int n = (int) people.size(), m = (int) roads.size();\\n    vector<int> first(n), other(2 * m), order(n), above(n), road(n);\\n    vector<long long> below(n), sum(n);\\n    long long all = 0;\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        below[i] = people[i];\\n        all += people[i];\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    above[0] = -1;\\n    int tail = 1;\\n    int head = 0;\\n    while (head < tail) {\\n        int now = order[head];\\n        head++;\\n        for (int e = first[now]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2];\\n            if (to == above[now]) continue;\\n            above[to] = now;\\n            road[to] = roads[e / 2][2];\\n            order[tail] = to;\\n            tail++;\\n        }\\n    }\\n    for (int i = n - 1; i > 0; i--) {\\n        int v = order[i];\\n        below[above[v]] += below[v];\\n        sum[0] += below[v] * road[v];\\n    }\\n    long long best = sum[0];\\n    for (int i = 1; i < n; i++) {\\n        int v = order[i];\\n        sum[v] = sum[above[v]] + road[v] * (all - 2 * below[v]);\\n        best = min(best, sum[v]);\\n    }\\n    return best;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static long Bakery(int[] people, int[][] roads) {\\n        int n = people.Length, m = roads.Length;\\n        int[] first = new int[n], other = new int[2 * m], order = new int[n], above = new int[n], road = new int[n];\\n        long[] below = new long[n], sum = new long[n];\\n        long all = 0;\\n        for (int i = 0; i < n; i++) {\\n            first[i] = -1;\\n            below[i] = people[i];\\n            all += people[i];\\n        }\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = roads[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        above[0] = -1;\\n        int tail = 1;\\n        int head = 0;\\n        while (head < tail) {\\n            int now = order[head];\\n            head++;\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = roads[e / 2][1 - e % 2];\\n                if (to == above[now]) continue;\\n                above[to] = now;\\n                road[to] = roads[e / 2][2];\\n                order[tail] = to;\\n                tail++;\\n            }\\n        }\\n        for (int i = n - 1; i > 0; i--) {\\n            int v = order[i];\\n            below[above[v]] += below[v];\\n            sum[0] += below[v] * road[v];\\n        }\\n        long best = sum[0];\\n        for (int i = 1; i < n; i++) {\\n            int v = order[i];\\n            sum[v] = sum[above[v]] + road[v] * (all - 2 * below[v]);\\n            best = Math.Min(best, sum[v]);\\n        }\\n        return best;\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\nlong long bakery(int* people, int peopleSize, int** roads, int roadsSize, int* roadsColSize) {\\n    int n = peopleSize, m = roadsSize;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    int* order = calloc(n, sizeof(int));\\n    int* above = calloc(n, sizeof(int));\\n    int* road = calloc(n, sizeof(int));\\n    long long* below = calloc(n, sizeof(long long));\\n    long long* sum = calloc(n, sizeof(long long));\\n    long long all = 0;\\n    for (int i = 0; i < n; i++) {\\n        first[i] = -1;\\n        below[i] = people[i];\\n        all += people[i];\\n    }\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = roads[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    above[0] = -1;\\n    int tail = 1;\\n    int head = 0;\\n    while (head < tail) {\\n        int now = order[head];\\n        head++;\\n        for (int e = first[now]; e >= 0; e = other[e]) {\\n            int to = roads[e / 2][1 - e % 2];\\n            if (to == above[now]) continue;\\n            above[to] = now;\\n            road[to] = roads[e / 2][2];\\n            order[tail] = to;\\n            tail++;\\n        }\\n    }\\n    for (int i = n - 1; i > 0; i--) {\\n        int v = order[i];\\n        below[above[v]] += below[v];\\n        sum[0] += below[v] * road[v];\\n    }\\n    long long best = sum[0];\\n    for (int i = 1; i < n; i++) {\\n        int v = order[i];\\n        sum[v] = sum[above[v]] + road[v] * (all - 2 * below[v]);\\n        best = min(best, sum[v]);\\n    }\\n    return best;\\n}\\n"}}'),n2120:{question:"Runners start one after another, and `speed[i]` is the speed of runner i. Later, a faster runner overtakes a slower one who started before. But this is only interesting if the two started close together: at most `k` places apart.\nReturn the number of interesting pairs i < j, with j - i <= k and speed[j] > speed[i].",limits:`- 1 to 50,000 runners
- 1 <= k <= number of runners
- 1 <= speed[i] <= 1,000,000,000`,note:`The pairs are 3 with 5, 3 with 4, 5 with 6 and 4 with 6. The pair 3 with 6 is too far apart.`,hints:[`For the runner j, look at the last k runners. How many of them are slower? Comparing with each one takes O(n × k).`,`You need a structure to which you can add a speed, from which you can remove one, and which counts all smaller ones. The real speeds are not important, only their order.`,`Give each speed its rank after sorting. Then use a Fenwick tree over the ranks: add 1 when a runner comes into the window, and take it away when the runner leaves.`],solution:`For each runner j, we count how many of the last k runners are slower. The last k runners are a sliding window: one comes in, and one goes out. So we need three things: add a speed, remove a speed, and count all smaller ones. The speeds go up to a billion, but only their order matters. So sort them, and give each speed its rank from 1 to n, where equal speeds get the same rank. We find the rank with binary search. Now a Fenwick tree over the ranks does all three things in O(log n): it is a list in which each place holds the sum of a small block, so a sum from 1 to any rank needs only a few places. For each runner: remove the runner who is now too far away, ask for the number of ranks below the own rank, and add the own rank. The strict "below" makes sure that equal speeds don’t count. The time is O(n log n), and the memory is O(n). The number of pairs can be larger than an int.`,tests:{sig:`long overtaking(int[] speed, int k)`,tests:[[[[3,5,4,6,1],2],`4`],[[[2,2,2],3],`0`],[[[3],1],`0`],[[[1,2,2],3],`2`],[[[4,2,2,2,3],5],`3`],[[[4,1,1,3,4,5],3],`8`],[[[1,1,6,6,3,5,5,5],7],`15`],[[[2,3,3,7,6,1,8,7,2,5],2],`9`],[[[7,10,1,2,7,6,5,8,8,7,9,3],1],`5`],[[[7,5,10,5,12,7,6,12,8,3,1,1,10,1],11],`29`],[[[14,12,3,4,14,12,14,2,2,13,13,15,8,1,14,3],10],`46`]],seed:1120,speed:`399644995`},answers:{java:`import java.util.*;

class Solution {
    static long overtaking(int[] speed, int k) {
        int n = speed.length;
        int[] sorted = new int[n], rank = new int[n], tree = new int[n + 1];
        for (int i = 0; i < n; i++) sorted[i] = speed[i];
        Arrays.sort(sorted);
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (sorted[mid] < speed[j]) lo = mid + 1;
                else hi = mid;
            }
            rank[j] = lo + 1;
            if (j > k) add(tree, rank[j - k - 1], -1);
            for (int i = lo; i > 0; i -= i & -i) pairs += tree[i];
            add(tree, rank[j], 1);
        }
        return pairs;
    }

    static void add(int[] tree, int place, int change) {
        for (int i = place; i < tree.length; i += i & -i) tree[i] += change;
    }
}
`,pseudo:`function overtaking(speed, k)
    n = length(speed)
    sorted = new array of n times 0
    rank = new array of n times 0
    tree = new array of n + 1 times 0
    for i from 0 to n - 1
        sorted[i] = speed[i]
    sort sorted
    pairs = 0
    for j from 0 to n - 1
        lo = 0
        hi = n
        while lo < hi
            mid = floor((lo + hi) / 2)
            if sorted[mid] < speed[j]
                lo = mid + 1
            else
                hi = mid
        rank[j] = lo + 1
        if j > k
            add(tree, rank[j - k - 1], -1)
        i = lo
        while i > 0
            pairs = pairs + tree[i]
            i = i - (i AND -i)
        add(tree, rank[j], 1)
    return pairs

function add(tree, place, change)
    i = place
    while i < length(tree)
        tree[i] = tree[i] + change
        i = i + (i AND -i)`,python:`from prelude import *


def overtaking(speed, k):
    n = len(speed)
    sorted_ = [0] * n
    rank = [0] * n
    tree = [0] * (n + 1)
    for i in range(n):
        sorted_[i] = speed[i]
    sorted_.sort()
    pairs = 0
    for j in range(n):
        lo = 0
        hi = n
        while lo < hi:
            mid = (lo + hi) // 2
            if sorted_[mid] < speed[j]:
                lo = mid + 1
            else:
                hi = mid
        rank[j] = lo + 1
        if j > k:
            add(tree, rank[j - k - 1], -1)
        i = lo
        while i > 0:
            pairs += tree[i]
            i -= (i & -i)
        add(tree, rank[j], 1)
    return pairs


def add(tree, place, change):
    i = place
    while i < len(tree):
        tree[i] += change
        i += (i & -i)
`,cpp:`void add(vector<int>& tree, int place, int change) {
    for (int i = place; i < (int) tree.size(); i += i & -i) tree[i] += change;
}

long long overtaking(vector<int>& speed, int k) {
    int n = (int) speed.size();
    vector<int> sorted(n), rank(n), tree(n + 1);
    for (int i = 0; i < n; i++) sorted[i] = speed[i];
    sort(sorted.begin(), sorted.end());
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < speed[j]) lo = mid + 1;
            else hi = mid;
        }
        rank[j] = lo + 1;
        if (j > k) add(tree, rank[j - k - 1], -1);
        for (int i = lo; i > 0; i -= i & -i) pairs += tree[i];
        add(tree, rank[j], 1);
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Overtaking(int[] speed, int k) {
        int n = speed.Length;
        int[] sorted = new int[n], rank = new int[n], tree = new int[n + 1];
        for (int i = 0; i < n; i++) sorted[i] = speed[i];
        Array.Sort(sorted);
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (sorted[mid] < speed[j]) lo = mid + 1;
                else hi = mid;
            }
            rank[j] = lo + 1;
            if (j > k) Add(tree, rank[j - k - 1], -1);
            for (int i = lo; i > 0; i -= i & -i) pairs += tree[i];
            Add(tree, rank[j], 1);
        }
        return pairs;
    }

    static void Add(int[] tree, int place, int change) {
        for (int i = place; i < tree.Length; i += i & -i) tree[i] += change;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

static void add(int* tree, int treeSize, int place, int change) {
    for (int i = place; i < treeSize; i += i & -i) tree[i] += change;
}

long long overtaking(int* speed, int speedSize, int k) {
    int n = speedSize;
    int* sorted = calloc(n, sizeof(int));
    int* rank = calloc(n, sizeof(int));
    int* tree = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) sorted[i] = speed[i];
    qsort(sorted, n, sizeof(int), by_value);
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < speed[j]) lo = mid + 1;
            else hi = mid;
        }
        rank[j] = lo + 1;
        if (j > k) add(tree, n + 1, rank[j - k - 1], -1);
        for (int i = lo; i > 0; i -= i & -i) pairs += tree[i];
        add(tree, n + 1, rank[j], 1);
    }
    return pairs;
}
`}}};export{e as default};