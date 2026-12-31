var e={n2041:{question:"A shop makes price signs from small plastic digits. `box[d]` tells how many pieces of the digit d are in the box, for d from 0 to 9.\nThe worker makes the signs for `prices` in the given order. As soon as one sign can’t be finished, the work stops. Return the number of finished signs.",limits:`- 1 to 50,000 prices, each between 1 and 1,000,000,000
- 0 <= box[d] <= 100,000`,note:`The signs 77, 19 and 27 use all pieces except the 0. For 20, there is no 2 any more.`,hints:[`What changes in the box when a sign is made?`,`Take the digits of a price one by one. The last digit is the price modulo 10.`,`If a counter falls below 0, this sign is impossible. Return the number of signs before it.`],solution:`Play the work step by step. The box is already a list of counters, one for each digit. For each price, take off the last digit with the remainder after dividing by 10, and make its counter one smaller. If a counter falls below 0, the piece was missing, so return the number of signs that were finished before. We never have to put pieces back, because the work stops there. A price has at most 10 digits. So the time is O(10 × n), which is O(n), and the extra memory is O(1).`,tests:{sig:`int finishedSigns(int[] box, int[] prices)`,tests:[[[[1,1,1,0,0,0,0,3,0,1],[77,19,27,20]],`3`],[[[0,0,0,0,0,0,0,0,0,0],[5]],`0`],[[[1,1,2,1,2,1,1,2,2,2],[383,327]],`0`],[[[1,4,2,3,4,2,1,4,1,1],[326,282,383,102]],`1`],[[[4,6,6,3,6,2,1,2,5,2],[380,400,258,188,217,83]],`6`],[[[1,3,6,2,2,6,1,7,7,2],[266,106,155,209,251,217,83]],`0`],[[[6,2,2,9,3,7,2,7,4,1],[298,95,352,121,339,121,148,197,175]],`1`],[[[5,9,1,6,7,5,6,7,11,9],[74,383,253,216,200,168,144,226,300,329,36]],`3`],[[[9,4,7,7,5,12,9,9,5,6],[172,316,128,202,386,64,92,285,294,348,333,10,300]],`13`],[[[5,3,3,2,15,12,12,8,11,9],[241,281,212,391,126,74,249,250,349,386,110,207,219,237,16]],`2`],[[[14,10,16,7,12,8,7,3,6,15],[388,362,335,320,142,351,258,398,154,289,213,193,160,394,25,73,227]],`10`]],seed:1041,speed:`47170`},answers:{java:`import java.util.*;

class Solution {
    static int finishedSigns(int[] box, int[] prices) {
        int done = 0;
        for (int p : prices) {
            int rest = p;
            while (rest > 0) {
                int digit = rest % 10;
                box[digit]--;
                if (box[digit] < 0) return done;
                rest /= 10;
            }
            done++;
        }
        return done;
    }
}
`,pseudo:`function finishedSigns(box, prices)
    done = 0
    for each p in prices
        rest = p
        while rest > 0
            digit = rest % 10
            box[digit] = box[digit] - 1
            if box[digit] < 0
                return done
            rest = floor(rest / 10)
        done = done + 1
    return done`,python:`from prelude import *


def finished_signs(box, prices):
    done = 0
    for p in prices:
        rest = p
        while rest > 0:
            digit = rest % 10
            box[digit] -= 1
            if box[digit] < 0:
                return done
            rest = rest // 10
        done += 1
    return done
`,cpp:`int finishedSigns(vector<int>& box, vector<int>& prices) {
    int done = 0;
    for (int p : prices) {
        int rest = p;
        while (rest > 0) {
            int digit = rest % 10;
            box[digit]--;
            if (box[digit] < 0) return done;
            rest /= 10;
        }
        done++;
    }
    return done;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FinishedSigns(int[] box, int[] prices) {
        int done = 0;
        foreach (int p in prices) {
            int rest = p;
            while (rest > 0) {
                int digit = rest % 10;
                box[digit]--;
                if (box[digit] < 0) return done;
                rest /= 10;
            }
            done++;
        }
        return done;
    }
}
`,c:`int finishedSigns(int* box, int boxSize, int* prices, int pricesSize) {
    int done = 0;
    for (int i = 0; i < pricesSize; i++) {
        int p = prices[i];
        int rest = p;
        while (rest > 0) {
            int digit = rest % 10;
            box[digit]--;
            if (box[digit] < 0) return done;
            rest /= 10;
        }
        done++;
    }
    return done;
}
`}},n2042:{question:"Rubbish lies along a beach, and `pieces[i]` is the number of pieces at the place i. Anna starts at the left end, and Ben starts at the right end. They walk towards each other.\nIn each step, only one child cleans the next place on their side: the child who has fewer pieces so far. If both have the same number, Anna goes. Return the number of places that Anna cleans before everything is clean.",limits:`- 1 to 100,000 places
- 0 <= pieces[i] <= 10,000`,note:`Anna takes 3 and Ben takes 6. Anna has fewer, so she takes 1 and then 4, which makes 8. Now Ben has fewer, and he takes the 2. Anna cleaned three places.`,hints:[`Which places are still dirty at any moment? Can two numbers describe them?`,`Keep the next place on the left, the next place on the right, and the pieces of each child.`,`Repeat while left <= right: compare the two sums and move one side.`],solution:`The dirty places are always one block in the middle. So two pointers are enough: the next place for Anna on the left, and the next one for Ben on the right. In each step, compare the pieces of the two children. If Anna has at most as many as Ben, she takes the left place, and otherwise Ben takes the right one. Stop when the pointers have passed each other. The left pointer has then moved exactly once for each place of Anna, so it is the answer. Each step cleans one place, so the time is O(n), and the memory is O(1).`,tests:{sig:`int placesOfAnna(int[] pieces)`,tests:[[[[3,1,4,2,6]],`3`],[[[5,5]],`1`],[[[2]],`1`],[[[2,0,1]],`1`],[[[1,0,3,2,4]],`4`],[[[3,5,0,1,2,0]],`2`],[[[5,3,0,5,6,1,5,3]],`4`],[[[8,5,2,1,5,2,2,1,8,5]],`5`],[[[5,0,2,10,1,5,9,9,0,4,6,3]],`6`],[[[11,2,6,4,12,4,5,3,8,3,11,3,2,11]],`7`],[[[1,7,7,8,9,1,7,0,6,13,5,0,15,3,12,1]],`9`]],seed:1042,speed:`49986`},answers:{java:`import java.util.*;

class Solution {
    static int placesOfAnna(int[] pieces) {
        int left = 0, right = pieces.length - 1, anna = 0, ben = 0;
        while (left <= right) {
            if (anna <= ben) {
                anna += pieces[left];
                left++;
            } else {
                ben += pieces[right];
                right--;
            }
        }
        return left;
    }
}
`,pseudo:`function placesOfAnna(pieces)
    left = 0
    right = length(pieces) - 1
    anna = 0
    ben = 0
    while left <= right
        if anna <= ben
            anna = anna + pieces[left]
            left = left + 1
        else
            ben = ben + pieces[right]
            right = right - 1
    return left`,python:`from prelude import *


def places_of_anna(pieces):
    left = 0
    right = len(pieces) - 1
    anna = 0
    ben = 0
    while left <= right:
        if anna <= ben:
            anna += pieces[left]
            left += 1
        else:
            ben += pieces[right]
            right -= 1
    return left
`,cpp:`int placesOfAnna(vector<int>& pieces) {
    int left = 0, right = (int) pieces.size() - 1, anna = 0, ben = 0;
    while (left <= right) {
        if (anna <= ben) {
            anna += pieces[left];
            left++;
        } else {
            ben += pieces[right];
            right--;
        }
    }
    return left;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int PlacesOfAnna(int[] pieces) {
        int left = 0, right = pieces.Length - 1, anna = 0, ben = 0;
        while (left <= right) {
            if (anna <= ben) {
                anna += pieces[left];
                left++;
            } else {
                ben += pieces[right];
                right--;
            }
        }
        return left;
    }
}
`,c:`int placesOfAnna(int* pieces, int piecesSize) {
    int left = 0, right = piecesSize - 1, anna = 0, ben = 0;
    while (left <= right) {
        if (anna <= ben) {
            anna += pieces[left];
            left++;
        } else {
            ben += pieces[right];
            right--;
        }
    }
    return left;
}
`}},n2043:{question:"A runner writes down the kilometres of each day in `km`. The trainer says: a good stretch of days has an average of **exactly** `goal` kilometres per day.\nA stretch is one or more days in a row. Return the number of good stretches.",limits:`- 1 to 100,000 days
- 0 <= km[i], goal <= 10,000`,note:`The good stretches are 5 (two times), 3 7, 5 3 7, 3 7 5 and 5 3 7 5.`,hints:[`An average is hard to handle, because the length changes too. Can you turn it into a sum?`,`Write for each day how far it is above or below the goal. What is the sum of a good stretch now?`,`It is 0. So count stretches with the sum 0: two equal prefix sums always enclose one.`],solution:"The average of a stretch is `goal` exactly if the days above and below the goal cancel out. So take `goal` away from each number. Now we count stretches with the sum 0, and the length doesn’t matter any more. Add up the numbers from the left. A stretch has the sum 0 if the running sum is the same before and after it. So at each day, the number of good stretches that end here is the number of earlier moments with the same running sum. A hash map counts how often each sum has appeared. It begins with the sum 0, seen once, before the first day. The time is O(n), and the memory is O(n). The answer can be larger than an int.",tests:{sig:`long goodStretches(int[] km, int goal)`,tests:[[[[5,3,7,5,4],5],`6`],[[[1,2],0],`0`],[[[1,1],2],`0`],[[[0,0,0,1],1],`1`],[[[0,3,4,0,0,2],2],`2`],[[[1,2,1,4,0,4,2],2],`8`],[[[4,5,0,4,2,3,1,5,5],4],`2`],[[[4,5,4,1,0,3,2,0,0,4,5],4],`3`],[[[2,5,2,3,2,1,3,3,4,1,1,0,2],1],`7`],[[[0,2,1,0,3,1,2,2,1,5,2,0,1,0,0],3],`2`],[[[2,0,0,3,0,3,0,2,3,2,4,3,0,0,0,1,4],1],`10`]],seed:1043,speed:`14607`},answers:{java:`import java.util.*;

class Solution {
    static long goodStretches(int[] km, int goal) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int sum = 0;
        long good = 0;
        for (int k : km) {
            sum += k - goal;
            int before = seen.getOrDefault(sum, 0);
            good += before;
            seen.put(sum, before + 1);
        }
        return good;
    }
}
`,pseudo:`function goodStretches(km, goal)
    seen = new map
    seen[0] = 1
    sum = 0
    good = 0
    for each k in km
        sum = sum + k - goal
        before = seen[sum] or 0
        good = good + before
        seen[sum] = before + 1
    return good`,python:`from prelude import *


def good_stretches(km, goal):
    seen = {}
    seen[0] = 1
    total = 0
    good = 0
    for k in km:
        total += k - goal
        before = seen.get(total, 0)
        good += before
        seen[total] = before + 1
    return good
`,cpp:`long long goodStretches(vector<int>& km, int goal) {
    unordered_map<int, int> seen;
    seen[0] = 1;
    int sum = 0;
    long long good = 0;
    for (int k : km) {
        sum += k - goal;
        int before = seen[sum];
        good += before;
        seen[sum] = before + 1;
    }
    return good;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long GoodStretches(int[] km, int goal) {
        Dictionary<int, int> seen = new Dictionary<int, int>();
        seen[0] = 1;
        int sum = 0;
        long good = 0;
        foreach (int k in km) {
            sum += k - goal;
            int before = Get(seen, sum);
            good += before;
            seen[sum] = before + 1;
        }
        return good;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`// A hash map from whole numbers to whole numbers. C has none of its own.
typedef struct { long long *keys, *values; char* used; int size, room; } Map;

static int map_slot(Map* m, long long key) {                    // where the key is, or where it can go
    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));
    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);
    return i;
}
static void map_put(Map* m, long long key, long long value) {
    if (2 * (m->size + 1) > m->room) {                           // make it twice as large
        Map old = *m;
        m->room = old.room ? 2 * old.room : 16;
        m->keys = malloc(m->room * sizeof(long long));
        m->values = malloc(m->room * sizeof(long long));
        m->used = calloc(m->room, 1);
        for (int i = 0; i < old.room; i++) {
            if (!old.used[i]) continue;
            int j = map_slot(m, old.keys[i]);
            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];
        }
        free(old.keys); free(old.values); free(old.used);
    }
    int i = map_slot(m, key);
    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }
    m->values[i] = value;
}
static long long map_get(Map* m, long long key) {                // 0 if the key is missing
    if (m->size == 0) return 0;
    int i = map_slot(m, key);
    return m->used[i] ? m->values[i] : 0;
}

long long goodStretches(int* km, int kmSize, int goal) {
    Map seen = {0};
    map_put(&seen, 0, 1);
    int sum = 0;
    long long good = 0;
    for (int i = 0; i < kmSize; i++) {
        int k = km[i];
        sum += k - goal;
        int before = map_get(&seen, sum);
        good += before;
        map_put(&seen, sum, before + 1);
    }
    return good;
}
`}},n2044:{question:"A canteen has `m` kinds of meals with the numbers 0 to m - 1. `plan[i]` is the meal of day i. The guests accept the meal j at most `most[j]` times within one holiday.\nA family wants to book some days in a row. Return the length of the longest holiday in which no meal comes too often. If no day is possible, return 0.",limits:`- 1 to 100,000 days, 1 to 1,000 kinds of meals
- 0 <= most[j] <= 100,000`,note:`The meals 1, 0, 2, 0, 1 are fine: the meal 0 comes twice, the meal 1 twice and the meal 2 once.`,hints:[`If a holiday is fine, what about a shorter one inside it?`,`It is fine too. So a sliding window works: make it longer on the right, and shorter on the left when a rule is broken.`,`Only the meal that was just added can break its rule. Move the left end until this meal is fine again.`],solution:`If a stretch of days is fine, every shorter stretch inside it is fine as well. So a sliding window finds the longest one. Add one day on the right, and count its meal. Only this meal can now be over its limit, because all the others didn’t get more. So take days away on the left until this meal is within its limit again. Then the window is the longest fine one that ends here. If a meal is never allowed, the window becomes empty and begins again behind it, and no special case is needed. Both ends move only forward, so the time is O(n + m). The counters need O(m) memory.`,tests:{sig:`int longestHoliday(int[] plan, int[] most)`,tests:[[[[0,1,0,2,0,1,1],[2,2,1]],`5`],[[[1,1],[3,0]],`0`],[[[0,1,0],[3,1]],`3`],[[[2,0,2,0,3],[2,2,3,3]],`5`],[[[0,0,0,0,1,1,0],[0,3,0]],`2`],[[[0,2,3,3,0,0,3,0],[0,1,2,3]],`3`],[[[0,1,0,1,0,1,0,0,1,0],[1,0]],`1`],[[[1,0,0,1,1,1,0,1,1,1,1,0],[2,2]],`4`],[[[0,0,1,0,1,0,1,1,0,1,0,1,1,0],[0,2]],`2`],[[[0,1,1,1,0,0,1,1,0,1,1,1,0,0,1,1],[1,0]],`1`],[[[2,0,1,1,2,0,0,0,3,0,0,1,0,2,3,0,0,1],[2,1,3,3]],`5`]],seed:1044,speed:`15212`},answers:{java:`import java.util.*;

class Solution {
    static int longestHoliday(int[] plan, int[] most) {
        int[] count = new int[most.length];
        int left = 0, best = 0;
        for (int right = 0; right < plan.length; right++) {
            int meal = plan[right];
            count[meal]++;
            while (count[meal] > most[meal]) {
                count[plan[left]]--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,pseudo:`function longestHoliday(plan, most)
    count = new array of length(most) times 0
    left = 0
    best = 0
    for right from 0 to length(plan) - 1
        meal = plan[right]
        count[meal] = count[meal] + 1
        while count[meal] > most[meal]
            count[plan[left]] = count[plan[left]] - 1
            left = left + 1
        best = max(best, right - left + 1)
    return best`,python:`from prelude import *


def longest_holiday(plan, most):
    count = [0] * len(most)
    left = 0
    best = 0
    for right in range(len(plan)):
        meal = plan[right]
        count[meal] += 1
        while count[meal] > most[meal]:
            count[plan[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,cpp:`int longestHoliday(vector<int>& plan, vector<int>& most) {
    vector<int> count((int) most.size());
    int left = 0, best = 0;
    for (int right = 0; right < (int) plan.size(); right++) {
        int meal = plan[right];
        count[meal]++;
        while (count[meal] > most[meal]) {
            count[plan[left]]--;
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestHoliday(int[] plan, int[] most) {
        int[] count = new int[most.Length];
        int left = 0, best = 0;
        for (int right = 0; right < plan.Length; right++) {
            int meal = plan[right];
            count[meal]++;
            while (count[meal] > most[meal]) {
                count[plan[left]]--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestHoliday(int* plan, int planSize, int* most, int mostSize) {
    int* count = calloc(mostSize, sizeof(int));
    int left = 0, best = 0;
    for (int right = 0; right < planSize; right++) {
        int meal = plan[right];
        count[meal]++;
        while (count[meal] > most[meal]) {
            count[plan[left]]--;
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`}},n2045:{question:"Someone writes in a small text program. The string `keys` holds all keys in order:\n- A small letter is written at the end of the text.\n- `<` means undo: the last letter disappears.\n- `>` means redo: the letter that disappeared last comes back.\nIf there is nothing to undo or to redo, the key does nothing. After a new letter is written, the letters that disappeared before can’t come back any more. Return the text at the end.",limits:`- 1 to 100,000 keys`,note:`After abc, two letters disappear. The redo brings back the b. Then d is written, so the c is lost, and the last redo does nothing.`,hints:[`Which letter does undo take? The one that was written last. Which structure does this remind you of?`,`Letters that disappeared wait in a second stack. When must this stack become empty?`,`It also works with one list and two numbers: the length of the text now, and how many letters can still come back behind it.`],solution:"Undo takes the newest letter, and redo brings back the letter that disappeared last. Both are stacks. We can put both into one list of letters. The number `size` says how long the text is now. The number `known` says how far redo can go, and the letters between them wait to come back. Undo makes `size` one smaller, if it is above 0. Redo makes it one larger, if it is below `known`. A new letter is stored at the place `size`, then `size` grows, and `known` becomes equal to `size`. So all the waiting letters are lost in one step, without deleting them one by one. Each key takes O(1) time, so the whole time is O(n), and the memory is O(n).",tests:{sig:`String finalText(String keys)`,tests:[[[`abc<<>d>`],`"abd"`],[[`<x<>>`],`"x"`],[[`c<dd`],`"dd"`],[[`c<ac<b`],`"ab"`],[[`><c>dd<>`],`"cdd"`],[[`d<bc<a><a`],`"ba"`],[[`>bbcd<d<><d`],`"bbcd"`],[[`ab>ada>b<><ba`],`"abadaba"`],[[`>bc<><<b<d>db<<`],`"d"`],[[`d>abaadd>>c<b>bd<`],`"dabaaddbb"`],[[`bc><>d>bcd>aa><c>>>`],`"bcdbcdac"`]],seed:1045,speed:`#31491:8311de7`},answers:{java:`import java.util.*;

class Solution {
    static String finalText(String keys) {
        char[] text = new char[keys.length()];
        int size = 0, known = 0;
        for (int i = 0; i < keys.length(); i++) {
            char c = keys.charAt(i);
            if (c == '<') {
                if (size > 0) size--;
            } else if (c == '>') {
                if (size < known) size++;
            } else {
                text[size] = c;
                size++;
                known = size;
            }
        }
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < size; i++) result.append(text[i]);
        return result.toString();
    }
}
`,pseudo:`function finalText(keys)
    text = new array of length(keys) times 0
    size = 0
    known = 0
    for i from 0 to length(keys) - 1
        c = keys[i]
        if c == '<'
            if size > 0
                size = size - 1
        else if c == '>'
            if size < known
                size = size + 1
        else
            text[size] = c
            size = size + 1
            known = size
    result = ""
    for i from 0 to size - 1
        result = result + text[i]
    return result`,python:`from prelude import *


def final_text(keys):
    text = [0] * len(keys)
    size = 0
    known = 0
    for i in range(len(keys)):
        c = keys[i]
        if c == "<":
            if size > 0:
                size -= 1
        elif c == ">":
            if size < known:
                size += 1
        else:
            text[size] = c
            size += 1
            known = size
    result = ""
    for i in range(size):
        result += text[i]
    return result
`,cpp:`string finalText(string keys) {
    string text = keys;                      // long enough for every letter
    int size = 0, known = 0;
    for (char c : keys) {
        if (c == '<') {
            if (size > 0) size--;
        } else if (c == '>') {
            if (size < known) size++;
        } else {
            text[size] = c;
            size++;
            known = size;                    // nothing can come back any more
        }
    }
    return text.substr(0, size);
}
`,csharp:`using System;

public class Solution {
    public static string FinalText(string keys) {
        var text = new char[keys.Length];
        int size = 0, known = 0;
        foreach (char c in keys) {
            if (c == '<') {
                if (size > 0) size--;
            } else if (c == '>') {
                if (size < known) size++;
            } else {
                text[size] = c;
                size++;
                known = size;                    // nothing can come back any more
            }
        }
        return new string(text, 0, size);
    }
}
`,c:`char* finalText(char* keys) {
    char* text = malloc(strlen(keys) + 1);
    int size = 0, known = 0;
    for (int i = 0; keys[i]; i++) {
        char c = keys[i];
        if (c == '<') {
            if (size > 0) size--;
        } else if (c == '>') {
            if (size < known) size++;
        } else {
            text[size] = c;
            size++;
            known = size;                    // nothing can come back any more
        }
    }
    text[size] = 0;
    return text;
}
`}},n2046:{question:"You want to put one loudspeaker on a street, at a whole metre between 0 and `length`. If its volume is v, a house that is d metres away hears v - d. The house `[place, limit]` complains if it hears **more** than its limit.\nYou may choose the best place for the loudspeaker. Return the largest volume without any complaint.",limits:`- 1 to 20,000 houses
- 1 <= length <= 1,000,000 and 0 <= place <= length
- 0 <= limit <= 1,000,000`,note:`At the place 5, the volume 5 is fine: the first house hears 5 - 3 = 2, and the second one hears 5 - 4 = 1. With the volume 6, one of the two houses always hears too much.`,hints:[`If the volume v is possible, what about a smaller one?`,`Search for the largest v with binary search. For a fixed v, each house forbids some places around it. Which ones?`,`The house forbids all places closer than v - limit. These are intervals. Is there a place that none of them covers? The order by their left ends is the same for each v.`],solution:"If the volume v works at a place, a smaller volume works there too. So we can use binary search on v. For a fixed v, a house with a limit below v forbids all places that are closer than v - limit. This is an interval around the house. The question is now: does a place between 0 and `length` stay free? Go through the intervals from left to right and keep the first place that is not covered yet. If the next interval begins behind it, the place is free. Otherwise, jump behind the end of the interval. A nice detail: an interval begins at place - (v - limit) + 1, so the order depends only on place + limit. We sort only once. The volume can’t be larger than the smallest limit plus the length of the street. The time is O(n log n + n log V), where V is this largest volume.",tests:{sig:`int loudest(int[][] houses, int length)`,tests:[[[[[2,3],[9,1]],10],`5`],[[[[0,5]],4],`9`],[[[[5,0],[1,0],[2,4],[2,5]],5],`2`],[[[[1,4]],4],`7`],[[[[13,0],[0,6],[12,0],[9,0],[3,2]],15],`5`],[[[[4,4],[8,1]],12],`8`],[[[[4,2],[3,1]],8],`6`],[[[[0,6]],24],`30`],[[[[16,0]],20],`16`],[[[[12,3],[26,5]],32],`15`],[[[[7,6],[1,0],[13,0]],20],`7`]],seed:1046,speed:`114687`},answers:{java:`import java.util.*;

class Solution {
    static int loudest(int[][] houses, int length) {
        int n = houses.length;
        int[][] order = new int[n][2];
        for (int i = 0; i < n; i++) {
            order[i][0] = houses[i][0] + houses[i][1];
            order[i][1] = houses[i][1];
        }
        Arrays.sort(order, (a, b) -> Integer.compare(a[0], b[0]));
        int lo = 0, hi = 2000000;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (hasPlace(order, length, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    static boolean hasPlace(int[][] order, int length, int volume) {
        int free = 0;
        for (int[] h : order) {
            int place = h[0] - h[1], reach = volume - h[1] - 1;
            if (reach < 0) continue;
            if (place - reach > free) return true;
            free = Math.max(free, place + reach + 1);
        }
        return free <= length;
    }
}
`,pseudo:`function loudest(houses, length)
    n = length(houses)
    order = new table of n by 2, all 0
    for i from 0 to n - 1
        order[i][0] = houses[i][0] + houses[i][1]
        order[i][1] = houses[i][1]
    sort order by item[0]
    lo = 0
    hi = 2000000
    while lo < hi
        mid = floor((lo + hi + 1) / 2)
        if hasPlace(order, length, mid)
            lo = mid
        else
            hi = mid - 1
    return lo

function hasPlace(order, length, volume)
    free = 0
    for each h in order
        place = h[0] - h[1]
        reach = volume - h[1] - 1
        if reach < 0
            continue
        if place - reach > free
            return true
        free = max(free, place + reach + 1)
    return free <= length`,python:`from prelude import *


def loudest(houses, length):
    n = len(houses)
    order = [[0] * 2 for _ in range(n)]
    for i in range(n):
        order[i][0] = houses[i][0] + houses[i][1]
        order[i][1] = houses[i][1]
    order.sort(key=lambda item: item[0])
    lo = 0
    hi = 2000000
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if has_place(order, length, mid):
            lo = mid
        else:
            hi = mid - 1
    return lo


def has_place(order, length, volume):
    free = 0
    for h in order:
        place = h[0] - h[1]
        reach = volume - h[1] - 1
        if reach < 0:
            continue
        if place - reach > free:
            return True
        free = max(free, place + reach + 1)
    return free <= length
`,cpp:`bool hasPlace(vector<vector<int>>& order, int length, int volume) {
    int free = 0;
    for (auto& h : order) {
        int place = h[0] - h[1], reach = volume - h[1] - 1;
        if (reach < 0) continue;
        if (place - reach > free) return true;
        free = max(free, place + reach + 1);
    }
    return free <= length;
}

int loudest(vector<vector<int>>& houses, int length) {
    int n = (int) houses.size();
    vector<vector<int>> order(n, vector<int>(2));
    for (int i = 0; i < n; i++) {
        order[i][0] = houses[i][0] + houses[i][1];
        order[i][1] = houses[i][1];
    }
    sort(order.begin(), order.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });
    int lo = 0, hi = 2000000;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (hasPlace(order, length, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Loudest(int[][] houses, int length) {
        int n = houses.Length;
        int[][] order = Enumerable.Range(0, n).Select(_ => new int[2]).ToArray();
        for (int i = 0; i < n; i++) {
            order[i][0] = houses[i][0] + houses[i][1];
            order[i][1] = houses[i][1];
        }
        Array.Sort(order, (a, b) => a[0].CompareTo(b[0]));
        int lo = 0, hi = 2000000;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (HasPlace(order, length, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    static bool HasPlace(int[][] order, int length, int volume) {
        int free = 0;
        foreach (int[] h in order) {
            int place = h[0] - h[1], reach = volume - h[1] - 1;
            if (reach < 0) continue;
            if (place - reach > free) return true;
            free = Math.Max(free, place + reach + 1);
        }
        return free <= length;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

static bool hasPlace(int** order, int orderSize, int length, int volume) {
    int free = 0;
    for (int i = 0; i < orderSize; i++) {
        int* h = order[i];
        int place = h[0] - h[1], reach = volume - h[1] - 1;
        if (reach < 0) continue;
        if (place - reach > free) return true;
        free = max(free, place + reach + 1);
    }
    return free <= length;
}

int loudest(int** houses, int housesSize, int* housesColSize, int length) {
    int n = housesSize;
    int** order = grid_int(n, 2);
    for (int i = 0; i < n; i++) {
        order[i][0] = houses[i][0] + houses[i][1];
        order[i][1] = houses[i][1];
    }
    qsort(order, n, sizeof(int*), by_first);
    int lo = 0, hi = 2000000;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (hasPlace(order, n, length, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
`}},n2047:{question:"Each node of the binary tree `root` is a bucket, and its value is the number of litres that fit into it. All buckets are empty. You pour `litres` litres into the bucket at the top.\nA full bucket passes the rest on. With two children, the left child gets half of it, and the right child gets the other half. If the number is odd, the left child gets the extra litre. With one child, this child gets everything. Below a bucket without children, the water falls on the ground.\nReturn how many litres fall on the ground.",limits:`- 1 to 50,000 buckets
- 0 <= value <= 10,000 and 0 <= litres <= 1,000,000,000`,note:`The top keeps 2, and 9 litres run on: 5 to the left and 4 to the right. On the left, 3 stay, 1 stays in the bucket below, and 1 falls down. On the right, 1 stays, and 3 fall down.`,hints:[`What must a bucket know to do its work? Only one number.`,`Write a function that gets a node and the water that arrives there. What does it return?`,`It returns the water on the ground below this node. The rest is max(0, water - value), and it is divided among the children.`],solution:`Each bucket needs only one number: how much water arrives. So write a function with a node and this number, which returns the water that reaches the ground below the node. The bucket keeps its value, and the rest is the water minus the value, but at least 0. If the rest is 0, nothing happens below, so return 0 at once. A leaf returns the rest. With one child, pass everything on. With two children, the left one gets the half that is rounded up, and the right one gets what is left. Add the two results. Each node is visited at most once, so the time is O(n). The memory is O(h) for the open calls, where h is the height of the tree.`,tests:{sig:`int onTheGround(TreeNode root, int litres)`,tests:[[[[`2`,`3`,`1`,`null`,`1`],11],`4`],[[[`5`],5],`0`],[[[`0`],2],`2`],[[[`0`,`1`,`3`],1],`0`],[[[`3`,`0`,`0`,`2`,`1`],16],`10`],[[[`5`,`5`,`3`,`null`,`0`,`1`,`0`],8],`0`],[[[`6`,`null`,`0`,`0`,`5`,`null`,`null`,`3`,`null`,`3`,`null`,`null`,`1`,`null`,`4`],32],`13`],[[[`6`,`null`,`1`,`null`,`2`,`4`,`5`,`1`,`null`,`2`,`3`,`1`,`1`],80],`54`],[[[`8`,`null`,`8`,`null`,`4`,`6`,`null`,`null`,`1`,`null`,`8`,`7`,`7`,`null`,`4`,`null`,`9`,`1`,`1`],109],`45`],[[[`11`,`null`,`7`,`12`,`null`,`1`,`7`,`null`,`3`,`11`,`1`,`4`,`5`,`4`,`6`,`11`,`2`],36],`0`],[[`2.10.7.14.null.15.15.null.null.null.null.9.null.10.11.0.2.null.15.null.null.1.8.null.13.14`.split(`.`),85],`20`]],seed:1047,speed:`941324839`},answers:{java:`import java.util.*;

class Solution {
    static int onTheGround(TreeNode root, int litres) {
        int rest = litres - root.val;
        if (rest <= 0) return 0;
        if (root.left == null && root.right == null) return rest;
        if (root.left == null) return onTheGround(root.right, rest);
        if (root.right == null) return onTheGround(root.left, rest);
        int half = rest / 2;
        return onTheGround(root.left, rest - half) + onTheGround(root.right, half);
    }
}
`,pseudo:`function onTheGround(root, litres)
    rest = litres - root.val
    if rest <= 0
        return 0
    if root.left is none and root.right is none
        return rest
    if root.left is none
        return onTheGround(root.right, rest)
    if root.right is none
        return onTheGround(root.left, rest)
    half = floor(rest / 2)
    return onTheGround(root.left, rest - half) + onTheGround(root.right, half)`,python:`from prelude import *


def on_the_ground(root, litres):
    rest = litres - root.val
    if rest <= 0:
        return 0
    if root.left is None and root.right is None:
        return rest
    if root.left is None:
        return on_the_ground(root.right, rest)
    if root.right is None:
        return on_the_ground(root.left, rest)
    half = rest // 2
    return on_the_ground(root.left, rest - half) + on_the_ground(root.right, half)
`,cpp:`int onTheGround(TreeNode* root, int litres) {
    int rest = litres - root->val;
    if (rest <= 0) return 0;
    if (root->left == nullptr && root->right == nullptr) return rest;
    if (root->left == nullptr) return onTheGround(root->right, rest);
    if (root->right == nullptr) return onTheGround(root->left, rest);
    int half = rest / 2;
    return onTheGround(root->left, rest - half) + onTheGround(root->right, half);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int OnTheGround(TreeNode root, int litres) {
        int rest = litres - root.val;
        if (rest <= 0) return 0;
        if (root.left == null && root.right == null) return rest;
        if (root.left == null) return OnTheGround(root.right, rest);
        if (root.right == null) return OnTheGround(root.left, rest);
        int half = rest / 2;
        return OnTheGround(root.left, rest - half) + OnTheGround(root.right, half);
    }
}
`,c:`int onTheGround(struct TreeNode* root, int litres) {
    int rest = litres - root->val;
    if (rest <= 0) return 0;
    if (root->left == NULL && root->right == NULL) return rest;
    if (root->left == NULL) return onTheGround(root->right, rest);
    if (root->right == NULL) return onTheGround(root->left, rest);
    int half = rest / 2;
    return onTheGround(root->left, rest - half) + onTheGround(root->right, half);
}
`}},n2048:{question:`A child walks home over a map. 0 is a path, 1 is a wall, 2 is mud and 3 is a stream. The child starts at the top left, where there is a path, and wants to go to the bottom right, which is a path too. A step goes up, down, left or right.
On a mud field, the boots become dirty. On a stream field, they become clean again. The child must arrive at home with clean boots. Return the smallest number of steps, or -1 if it is impossible.`,limits:`- 1 to 300 rows and 1 to 300 columns, at least 2 fields`,note:`The way over the mud takes 4 steps, but then the boots are dirty. There is no stream behind the mud, so the answer is -1.`,hints:[`A normal search marks each field as visited. Why can this be wrong here?`,`It makes a difference if you stand on a field with clean or with dirty boots. So these are two different situations.`,`Do a breadth-first search over pairs: the field and the boots. Each field can be visited twice.`],solution:`The shortest way in a grid is found with breadth-first search. But it is not enough to remember only the field. Someone with clean boots may have to visit a field where they have already been with dirty boots. So a situation is the field together with the boots. For each step, look at the new field: mud makes the boots dirty, a stream makes them clean, and a path changes nothing. If this situation is new, put it into the queue. The first time that we reach home with clean boots is the shortest way, because the search goes through the situations in the order of their distance. There are 2 × rows × columns situations with four steps each. So time and memory are O(rows × columns).`,tests:{sig:`int cleanWayHome(int[][] map)`,tests:[[[[[0,2,0],[3,1,0],[1,1,0]]],`-1`],[[[[0,2,0]]],`-1`],[[[[0,3,0],[0,2,0]]],`3`],[[[[0,0,0],[2,1,0],[0,0,2],[1,2,0]]],`-1`],[[[[0,2,0,2,1],[0,2,3,2,0]]],`-1`],[[[[0,0,3,2,1],[0,0,0,0,0],[0,2,2,0,2],[3,2,3,0,0]]],`7`],[[[[0,2],[0,0]]],`2`],[[[[0,0],[0,1],[1,0]]],`-1`],[[[[0,0,0,3],[3,0,0,0],[1,0,0,0]]],`5`],[[[[0,1,1,0,1],[0,0,2,3,0],[2,0,3,0,0],[0,0,0,2,0]]],`7`],[[[[0,1],[0,0]]],`2`]],seed:1048,speed:`598`},answers:{java:`import java.util.*;

class Solution {
    static int cleanWayHome(int[][] map) {
        int rows = map.length, cols = map[0].length, fields = rows * cols;
        int[] dist = new int[2 * fields], queue = new int[2 * fields];
        for (int i = 0; i < 2 * fields; i++) dist[i] = -1;
        dist[0] = 0;
        int head = 0, tail = 1;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        while (head < tail) {
            int now = queue[head];
            head++;
            int field = now % fields, r = field / cols, c = field % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;
                int dirty = now / fields;
                if (map[y][x] == 2) dirty = 1;
                if (map[y][x] == 3) dirty = 0;
                int then = dirty * fields + y * cols + x;
                if (dist[then] >= 0) continue;
                dist[then] = dist[now] + 1;
                queue[tail] = then;
                tail++;
            }
        }
        return dist[fields - 1];
    }
}
`,pseudo:`function cleanWayHome(map)
    rows = length(map)
    cols = length(map[0])
    fields = rows * cols
    dist = new array of 2 * fields times 0
    queue = new array of 2 * fields times 0
    for i from 0 to 2 * fields - 1
        dist[i] = -1
    dist[0] = 0
    head = 0
    tail = 1
    dr = [1, -1, 0, 0]
    dc = [0, 0, 1, -1]
    while head < tail
        now = queue[head]
        head = head + 1
        field = now % fields
        r = floor(field / cols)
        c = field % cols
        for d from 0 to 3
            y = r + dr[d]
            x = c + dc[d]
            if y < 0 or x < 0 or y >= rows or x >= cols or map[y][x] == 1
                continue
            dirty = floor(now / fields)
            if map[y][x] == 2
                dirty = 1
            if map[y][x] == 3
                dirty = 0
            then = dirty * fields + y * cols + x
            if dist[then] >= 0
                continue
            dist[then] = dist[now] + 1
            queue[tail] = then
            tail = tail + 1
    return dist[fields - 1]`,python:`from prelude import *


def clean_way_home(map_):
    rows = len(map_)
    cols = len(map_[0])
    fields = rows * cols
    dist = [0] * (2 * fields)
    queue = [0] * (2 * fields)
    for i in range(2 * fields):
        dist[i] = -1
    dist[0] = 0
    head = 0
    tail = 1
    dr = [1, -1, 0, 0]
    dc = [0, 0, 1, -1]
    while head < tail:
        now = queue[head]
        head += 1
        field = now % fields
        r = field // cols
        c = field % cols
        for d in range(4):
            y = r + dr[d]
            x = c + dc[d]
            if y < 0 or x < 0 or y >= rows or x >= cols or map_[y][x] == 1:
                continue
            dirty = now // fields
            if map_[y][x] == 2:
                dirty = 1
            if map_[y][x] == 3:
                dirty = 0
            then = dirty * fields + y * cols + x
            if dist[then] >= 0:
                continue
            dist[then] = dist[now] + 1
            queue[tail] = then
            tail += 1
    return dist[fields - 1]
`,cpp:`int cleanWayHome(vector<vector<int>>& map) {
    int rows = (int) map.size(), cols = (int) map[0].size(), fields = rows * cols;
    vector<int> dist(2 * fields), queue(2 * fields);
    for (int i = 0; i < 2 * fields; i++) dist[i] = -1;
    dist[0] = 0;
    int head = 0, tail = 1;
    vector<int> dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
    while (head < tail) {
        int now = queue[head];
        head++;
        int field = now % fields, r = field / cols, c = field % cols;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;
            int dirty = now / fields;
            if (map[y][x] == 2) dirty = 1;
            if (map[y][x] == 3) dirty = 0;
            int then = dirty * fields + y * cols + x;
            if (dist[then] >= 0) continue;
            dist[then] = dist[now] + 1;
            queue[tail] = then;
            tail++;
        }
    }
    return dist[fields - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CleanWayHome(int[][] map) {
        int rows = map.Length, cols = map[0].Length, fields = rows * cols;
        int[] dist = new int[2 * fields], queue = new int[2 * fields];
        for (int i = 0; i < 2 * fields; i++) dist[i] = -1;
        dist[0] = 0;
        int head = 0, tail = 1;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        while (head < tail) {
            int now = queue[head];
            head++;
            int field = now % fields, r = field / cols, c = field % cols;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;
                int dirty = now / fields;
                if (map[y][x] == 2) dirty = 1;
                if (map[y][x] == 3) dirty = 0;
                int then = dirty * fields + y * cols + x;
                if (dist[then] >= 0) continue;
                dist[then] = dist[now] + 1;
                queue[tail] = then;
                tail++;
            }
        }
        return dist[fields - 1];
    }
}
`,c:`int cleanWayHome(int** map, int mapSize, int* mapColSize) {
    int rows = mapSize, cols = mapColSize[0], fields = rows * cols;
    int* dist = calloc(2 * fields, sizeof(int));
    int* queue = calloc(2 * fields, sizeof(int));
    for (int i = 0; i < 2 * fields; i++) dist[i] = -1;
    dist[0] = 0;
    int head = 0, tail = 1;
    int dr[] = {1, -1, 0, 0};
    int dc[] = {0, 0, 1, -1};
    while (head < tail) {
        int now = queue[head];
        head++;
        int field = now % fields, r = field / cols, c = field % cols;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y >= rows || x >= cols || map[y][x] == 1) continue;
            int dirty = now / fields;
            if (map[y][x] == 2) dirty = 1;
            if (map[y][x] == 3) dirty = 0;
            int then = dirty * fields + y * cols + x;
            if (dist[then] >= 0) continue;
            dist[then] = dist[now] + 1;
            queue[tail] = then;
            tail++;
        }
    }
    return dist[fields - 1];
}
`}},n2049:{question:"The `n` children of a choir all have different heights. They stand in a row for a photo. The photographer doesn’t like it when three children next to each other become taller and taller from left to right.\nReturn the number of rows without such a group of three, modulo 1,000,000,007.",limits:`- 1 <= n <= 1,500`,note:`Of the six possible rows, only 1 2 3 is not allowed.`,hints:[`Build the row from left to right. What must you know about the children so far?`,`Not their real heights, but only the rank of the last child among those who already stand there, and whether the last step went up.`,`If the new child has the rank j among i children, the child before had a smaller rank for a step up, and a larger or equal one (in the old counting) for a step down. Prefix sums add them up quickly.`],solution:`We can’t remember which children are used. The trick is to look only at ranks. When i children stand in the row, the last one has a rank between 1 and i among them. Let up[j] be the number of rows with i children where the last one has the rank j and the last step went up, and down[j] the same for a step down. Now a new child comes and gets the rank j among i + 1 children. If the child before had an old rank below j, this is a step up, and it is allowed only after a step down. If the old rank was j or higher, this child moves up by one, and it is a step down, which is always allowed. So new up[j] = the sum of down over all ranks below j, and new down[j] = the sum of up and down over all ranks from j. With running sums, each of them takes O(1). A single child counts as a step down, because an up step may follow. There are n rounds with up to n ranks, so the time is O(n²), and the memory is O(n).`,tests:{sig:`int choirRows(int n)`,tests:[[[3],`5`],[[4],`17`],[[2],`2`],[[5],`70`],[[6],`349`],[[1],`1`],[[8],`13358`],[[7],`2017`]],seed:1049,speed:`638049114`},answers:{java:`import java.util.*;

class Solution {
    static int choirRows(int n) {
        int mod = 1000000007;
        int[] up = new int[n + 2], down = new int[n + 2];
        down[1] = 1;
        for (int i = 2; i <= n; i++) {
            int[] nextUp = new int[n + 2], nextDown = new int[n + 2];
            int sum = 0;
            for (int j = 1; j <= i; j++) {
                nextUp[j] = sum;
                sum = (sum + down[j]) % mod;
            }
            sum = 0;
            for (int j = i; j >= 1; j--) {
                sum = (sum + down[j]) % mod;
                sum = (sum + up[j]) % mod;
                nextDown[j] = sum;
            }
            up = nextUp;
            down = nextDown;
        }
        int rows = 0;
        for (int j = 1; j <= n; j++) {
            rows = (rows + up[j]) % mod;
            rows = (rows + down[j]) % mod;
        }
        return rows;
    }
}
`,pseudo:`function choirRows(n)
    mod = 1000000007
    up = new array of n + 2 times 0
    down = new array of n + 2 times 0
    down[1] = 1
    for i from 2 to n
        nextUp = new array of n + 2 times 0
        nextDown = new array of n + 2 times 0
        sum = 0
        for j from 1 to i
            nextUp[j] = sum
            sum = (sum + down[j]) % mod
        sum = 0
        for j from i down to 1
            sum = (sum + down[j]) % mod
            sum = (sum + up[j]) % mod
            nextDown[j] = sum
        up = nextUp
        down = nextDown
    rows = 0
    for j from 1 to n
        rows = (rows + up[j]) % mod
        rows = (rows + down[j]) % mod
    return rows`,python:`from prelude import *


def choir_rows(n):
    mod = 1000000007
    up = [0] * (n + 2)
    down = [0] * (n + 2)
    down[1] = 1
    for i in range(2, n + 1):
        next_up = [0] * (n + 2)
        next_down = [0] * (n + 2)
        total = 0
        for j in range(1, i + 1):
            next_up[j] = total
            total = (total + down[j]) % mod
        total = 0
        for j in range(i, 0, -1):
            total = (total + down[j]) % mod
            total = (total + up[j]) % mod
            next_down[j] = total
        up = next_up
        down = next_down
    rows = 0
    for j in range(1, n + 1):
        rows = (rows + up[j]) % mod
        rows = (rows + down[j]) % mod
    return rows
`,cpp:`int choirRows(int n) {
    int mod = 1000000007;
    vector<int> up(n + 2), down(n + 2);
    down[1] = 1;
    for (int i = 2; i <= n; i++) {
        vector<int> nextUp(n + 2), nextDown(n + 2);
        int sum = 0;
        for (int j = 1; j <= i; j++) {
            nextUp[j] = sum;
            sum = (sum + down[j]) % mod;
        }
        sum = 0;
        for (int j = i; j >= 1; j--) {
            sum = (sum + down[j]) % mod;
            sum = (sum + up[j]) % mod;
            nextDown[j] = sum;
        }
        up = nextUp;
        down = nextDown;
    }
    int rows = 0;
    for (int j = 1; j <= n; j++) {
        rows = (rows + up[j]) % mod;
        rows = (rows + down[j]) % mod;
    }
    return rows;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ChoirRows(int n) {
        int mod = 1000000007;
        int[] up = new int[n + 2], down = new int[n + 2];
        down[1] = 1;
        for (int i = 2; i <= n; i++) {
            int[] nextUp = new int[n + 2], nextDown = new int[n + 2];
            int sum = 0;
            for (int j = 1; j <= i; j++) {
                nextUp[j] = sum;
                sum = (sum + down[j]) % mod;
            }
            sum = 0;
            for (int j = i; j >= 1; j--) {
                sum = (sum + down[j]) % mod;
                sum = (sum + up[j]) % mod;
                nextDown[j] = sum;
            }
            up = nextUp;
            down = nextDown;
        }
        int rows = 0;
        for (int j = 1; j <= n; j++) {
            rows = (rows + up[j]) % mod;
            rows = (rows + down[j]) % mod;
        }
        return rows;
    }
}
`,c:`int choirRows(int n) {
    int mod = 1000000007;
    int* up = calloc(n + 2, sizeof(int));
    int* down = calloc(n + 2, sizeof(int));
    down[1] = 1;
    for (int i = 2; i <= n; i++) {
        int* nextUp = calloc(n + 2, sizeof(int));
        int* nextDown = calloc(n + 2, sizeof(int));
        int sum = 0;
        for (int j = 1; j <= i; j++) {
            nextUp[j] = sum;
            sum = (sum + down[j]) % mod;
        }
        sum = 0;
        for (int j = i; j >= 1; j--) {
            sum = (sum + down[j]) % mod;
            sum = (sum + up[j]) % mod;
            nextDown[j] = sum;
        }
        up = nextUp;
        down = nextDown;
    }
    int rows = 0;
    for (int j = 1; j <= n; j++) {
        rows = (rows + up[j]) % mod;
        rows = (rows + down[j]) % mod;
    }
    return rows;
}
`}},n2050:JSON.parse('{"question":"On day i, a family burns `need[i]` pieces of wood. In the morning of day i, a farmer sells at most `offer[i]` pieces for `price[i]` each. Wood can be used on the same day, or it can be stored for later days. Storing one piece costs `store` for each night.\\nReturn the smallest total cost, or -1 if the wood is not enough on some day.","limits":"- 1 to 50,000 days\\n- 0 <= need[i], offer[i] <= 1,000\\n- 0 <= price[i], store <= 1,000","note":"Buy all 4 pieces on the first day. Two are burnt at once for 10, one on the second day for 6, and one on the third day for 7. The two other pieces are bought on the third day for 14. Together this is 37.","hints":["On a certain day, which wood can you use? What does a piece from an earlier day cost today?","price + store × nights. All old offers become more expensive by the same amount each night. So does their order ever change?","No. Keep all offers in a heap, sorted by price - store × day. On each day, take the cheapest ones, and remember how many pieces of each offer are left."],"solution":"Think backwards in time: we don’t decide in the morning how much to store. Instead, each day we choose from all the offers until today, as if we had bought the wood back then. A piece from day j costs price[j] + store × (today - j). Each night, all offers become more expensive by the same amount, so their order never changes. We can sort them by price[j] - store × j, and a heap gives us the cheapest one. Is it right to take the cheapest wood today? Yes: the later days can use the same offers, and in the end the sum of the taken offers counts, not who burns which piece. So using a cheap piece early never hurts. Each day, take pieces from the top offer, and remove it when it is empty. If the heap is empty and we still need wood, return -1. Each step either finishes a day or empties an offer. So the time is O(n log n), and the memory is O(n).","tests":{"sig":"long woodCost(int[] need, int[] offer, int[] price, int store)","tests":[[[[2,1,3],[4,2,2],[5,9,7],1],"37"],[[[1],[0],[3],2],"-1"],[[[1,1],[2,4],[0,6],3],"3"],[[[2,1,1,2],[4,2,4,4],[8,2,4,4],0],"28"],[[[2,2,0],[1,4,1],[0,4,6],2],"-1"],[[[1,0,1],[3,1,4],[8,6,2],3],"10"],[[[0,2,0],[1,3,2],[8,2,8],0],"4"],[[[1,0,2,1,0],[4,4,3,3,3],[0,1,4,6,0],1],"7"],[[[1,0,2],[3,4,2],[4,9,0],1],"4"],[[[1,1,2,0],[4,4,2,2],[8,6,9,6],3],"32"],[[[0,1,1,0],[4,2,2,1],[7,7,6,6],2],"13"]],"seed":1050,"speed":"2714336808"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static long woodCost(int[] need, int[] offer, int[] price, int store) {\\n        int n = need.length;\\n        long shift = 1000L * n;\\n        PriorityQueue<Long> heap = new PriorityQueue<>();\\n        long total = 0;\\n        for (int day = 0; day < n; day++) {\\n            long key = price[day] - (long) store * day + shift;\\n            heap.offer(key * n + day);\\n            int rest = need[day];\\n            while (rest > 0) {\\n                if (heap.isEmpty()) return -1;\\n                long top = heap.peek();\\n                int from = (int) (top % n);\\n                int take = Math.min(rest, offer[from]);\\n                long each = price[from] + (long) store * (day - from);\\n                total += take * each;\\n                rest -= take;\\n                offer[from] -= take;\\n                if (offer[from] == 0) top = heap.poll();\\n            }\\n        }\\n        return total;\\n    }\\n}\\n","pseudo":"function woodCost(need, offer, price, store)\\n    n = length(need)\\n    shift = 1000 * n\\n    heap = new min-heap\\n    total = 0\\n    for day from 0 to n - 1\\n        key = price[day] - store * day + shift\\n        heap.add(key * n + day)\\n        rest = need[day]\\n        while rest > 0\\n            if heap is empty\\n                return -1\\n            top = heap.top()\\n            from = top % n\\n            take = min(rest, offer[from])\\n            each = price[from] + store * (day - from)\\n            total = total + take * each\\n            rest = rest - take\\n            offer[from] = offer[from] - take\\n            if offer[from] == 0\\n                top = heap.pop()\\n    return total","python":"from prelude import *\\n\\n\\ndef wood_cost(need, offer, price, store):\\n    n = len(need)\\n    shift = 1000 * n\\n    heap = []\\n    total = 0\\n    for day in range(n):\\n        key = price[day] - store * day + shift\\n        heappush(heap, key * n + day)\\n        rest = need[day]\\n        while rest > 0:\\n            if not heap:\\n                return -1\\n            top = heap[0]\\n            from_ = top % n\\n            take = min(rest, offer[from_])\\n            each = price[from_] + store * (day - from_)\\n            total += take * each\\n            rest -= take\\n            offer[from_] -= take\\n            if offer[from_] == 0:\\n                top = heappop(heap)\\n    return total\\n","cpp":"long long woodCost(vector<int>& need, vector<int>& offer, vector<int>& price, int store) {\\n    int n = (int) need.size();\\n    long long shift = 1000LL * n;\\n    priority_queue<long long, vector<long long>, greater<long long>> heap;\\n    long long total = 0;\\n    for (int day = 0; day < n; day++) {\\n        long long key = price[day] - (long long) store * day + shift;\\n        heap.push(key * n + day);\\n        int rest = need[day];\\n        while (rest > 0) {\\n            if (heap.empty()) return -1;\\n            long long top = heap.top();\\n            int from = (int) (top % n);\\n            int take = min(rest, offer[from]);\\n            long long each = price[from] + (long long) store * (day - from);\\n            total += take * each;\\n            rest -= take;\\n            offer[from] -= take;\\n            if (offer[from] == 0) {\\n                top = heap.top();\\n                heap.pop();\\n            }\\n        }\\n    }\\n    return total;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static long WoodCost(int[] need, int[] offer, int[] price, int store) {\\n        int n = need.Length;\\n        long shift = 1000L * n;\\n        Heap heap = new Heap();\\n        long total = 0;\\n        for (int day = 0; day < n; day++) {\\n            long key = price[day] - (long) store * day + shift;\\n            heap.Add(key * n + day);\\n            int rest = need[day];\\n            while (rest > 0) {\\n                if (heap.Count == 0) return -1;\\n                long top = heap.Top()[0];\\n                int from = (int) (top % n);\\n                int take = Math.Min(rest, offer[from]);\\n                long each = price[from] + (long) store * (day - from);\\n                total += take * each;\\n                rest -= take;\\n                offer[from] -= take;\\n                if (offer[from] == 0) top = heap.Pop()[0];\\n            }\\n        }\\n        return total;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nlong long woodCost(int* need, int needSize, int* offer, int offerSize, int* price, int priceSize, int store) {\\n    int n = needSize;\\n    long long shift = 1000LL * n;\\n    Heap heap = {0};\\n    long long total = 0;\\n    for (int day = 0; day < n; day++) {\\n        long long key = price[day] - (long long) store * day + shift;\\n        heap_add(&heap, key * n + day, 0, 0);\\n        int rest = need[day];\\n        while (rest > 0) {\\n            if (heap.size == 0) return -1;\\n            long long top = heap.data[0].key;\\n            int from = (int) (top % n);\\n            int take = min(rest, offer[from]);\\n            long long each = price[from] + (long long) store * (day - from);\\n            total += take * each;\\n            rest -= take;\\n            offer[from] -= take;\\n            if (offer[from] == 0) top = heap_pop(&heap).key;\\n        }\\n    }\\n    return total;\\n}\\n"}}')};export{e as default};