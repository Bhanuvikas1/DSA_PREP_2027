var e={n2001:{question:"A café has a loyalty card: every `k`-th coffee of the same customer is free. `customer[i]` is the number of the customer who bought coffee i, and `price[i]` is its price. The coffees are in the order of the day.\nReturn how much money the café gets in total.",limits:`- 1 to 100,000 coffees
- 1 <= customer[i] <= 1,000,000,000
- 1 <= price[i] <= 1,000
- 1 <= k <= 100`,note:`The third coffee of customer 7 is free. The café gets 4 + 5 + 2 = 11.`,hints:[`What do you need to know about a customer when the next coffee is sold?`,`Only how many coffees this customer had so far. Which structure gives you a number for a name?`,`Use a hash map from the customer to the count. If the count is divisible by k, the coffee is free.`],solution:`Go through the coffees in order. For each customer, a hash map holds the number of coffees so far. Add 1, and look at the new number. If it is divisible by k, this coffee is free, and we add nothing. Otherwise we add the price. Each coffee needs one look into the map, so the time is O(n). The map holds each customer once, so the memory is O(n).`,tests:{sig:`int moneyOfTheDay(int[] customer, int[] price, int k)`,tests:[[[[7,7,3,7],[4,5,2,9],3],`11`],[[[1,2,1,2],[3,3,3,3],1],`0`],[[[2],[2],3],`2`],[[[1,1,2],[3,1,3],1],`0`],[[[3,3,1,2,2],[4,2,4,2,4],3],`16`],[[[1,3,2,1,1,3],[1,1,4,5,5,2],3],`13`],[[[1,1,3,1,2,3,2,1],[5,3,6,2,6,1,2,3],1],`0`],[[[3,1,3,1,2,2,1,2,1,1],[7,1,4,4,5,4,4,2,2,4],1],`0`],[[[2,2,3,3,3,1,3,1,3,2,1,1],[7,7,1,5,1,3,4,4,2,1,7,2],4],`38`],[[[2,2,1,2,1,3,3,3,2,3,2,2,1,2],[10,6,2,12,8,11,10,12,9,10,12,9,12,3],1],`0`],[[[1,1,2,3,2,3,1,3,1,3,1,1,3,3,3,3],[3,15,11,14,4,14,8,9,8,7,13,5,14,2,2,3],4],`114`]],seed:1001,speed:`27614686`},answers:{java:`import java.util.*;

class Solution {
    static int moneyOfTheDay(int[] customer, int[] price, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        int money = 0;
        for (int i = 0; i < customer.length; i++) {
            int cups = count.getOrDefault(customer[i], 0) + 1;
            count.put(customer[i], cups);
            if (cups % k != 0) money += price[i];
        }
        return money;
    }
}
`,pseudo:`function moneyOfTheDay(customer, price, k)
    count = new map
    money = 0
    for i from 0 to length(customer) - 1
        cups = (count[customer[i]] or 0) + 1
        count[customer[i]] = cups
        if cups % k != 0
            money = money + price[i]
    return money`,python:`from prelude import *


def money_of_the_day(customer, price, k):
    count = {}
    money = 0
    for i in range(len(customer)):
        cups = count.get(customer[i], 0) + 1
        count[customer[i]] = cups
        if cups % k != 0:
            money += price[i]
    return money
`,cpp:`int moneyOfTheDay(vector<int>& customer, vector<int>& price, int k) {
    unordered_map<int, int> count;
    int money = 0;
    for (int i = 0; i < (int) customer.size(); i++) {
        int cups = count[customer[i]] + 1;
        count[customer[i]] = cups;
        if (cups % k != 0) money += price[i];
    }
    return money;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MoneyOfTheDay(int[] customer, int[] price, int k) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        int money = 0;
        for (int i = 0; i < customer.Length; i++) {
            int cups = Get(count, customer[i]) + 1;
            count[customer[i]] = cups;
            if (cups % k != 0) money += price[i];
        }
        return money;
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

int moneyOfTheDay(int* customer, int customerSize, int* price, int priceSize, int k) {
    Map count = {0};
    int money = 0;
    for (int i = 0; i < customerSize; i++) {
        int cups = map_get(&count, customer[i]) + 1;
        map_put(&count, customer[i], cups);
        if (cups % k != 0) money += price[i];
    }
    return money;
}
`}},n2002:{question:"A diary has one letter for each day: `h` for a happy day, `s` for a sad day and `n` for a normal day.\nReturn the length of the longest stretch of days in a row that has exactly `k` more happy days than sad days. If there is no such stretch, return 0.",limits:`- 1 to 100,000 days
- 0 <= k <= 100,000`,note:"The last five days `hhnsh` have three happy days and one sad day. The whole diary has only one more happy day than sad days.",hints:[`Turn the letters into numbers, so that the question is about a sum.`,`With h = 1, s = -1 and n = 0, you look for the longest stretch with the sum k. Can a running total help?`,`If the total is t now and it was t - k at an earlier place, the stretch between them has the sum k. Remember the first place of each total.`],solution:`Write 1 for a happy day, -1 for a sad day and 0 for a normal day. Now we need the longest stretch with the sum k. Keep a running total. A stretch has the sum k if the total at its end is exactly k larger than the total before its start. So at each day, ask a hash map: when did the total t - k appear for the first time? The first time is the best one, because it gives the longest stretch. Don’t forget the total 0 before the first day. A sliding window does not work here, because a sad day makes the sum smaller. Time O(n), memory O(n).`,tests:{sig:`int longestStretch(String diary, int k)`,tests:[[[`shhnsh`,2],`5`],[[`ssn`,1],`0`],[[`nhh`,2],`3`],[[`hssnh`,3],`0`],[[`shnhsns`,1],`5`],[[`hsnhsssn`,3],`0`],[[`nhnnsnnshs`,0],`9`],[[`ssssshsnssss`,0],`3`],[[`hshsssshhhhsnh`,3],`8`],[[`shsnshhsshsnshnh`,3],`0`],[[`hhhhsnssshhnsnsnhs`,3],`6`]],seed:1002,speed:`54767`},answers:{java:`import java.util.*;

class Solution {
    static int longestStretch(String diary, int k) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, 0);
        int total = 0, best = 0;
        for (int i = 0; i < diary.length(); i++) {
            char day = diary.charAt(i);
            if (day == 'h') total++;
            if (day == 's') total--;
            if (first.containsKey(total - k)) best = Math.max(best, i + 1 - first.get(total - k));
            if (!first.containsKey(total)) first.put(total, i + 1);
        }
        return best;
    }
}
`,pseudo:`function longestStretch(diary, k)
    first = new map
    first[0] = 0
    total = 0
    best = 0
    for i from 0 to length(diary) - 1
        day = diary[i]
        if day == 'h'
            total = total + 1
        if day == 's'
            total = total - 1
        if total - k is in first
            best = max(best, i + 1 - first[total - k])
        if total is not in first
            first[total] = i + 1
    return best`,python:`from prelude import *


def longest_stretch(diary, k):
    first = {}
    first[0] = 0
    total = 0
    best = 0
    for i in range(len(diary)):
        day = diary[i]
        if day == "h":
            total += 1
        if day == "s":
            total -= 1
        if total - k in first:
            best = max(best, i + 1 - first[total - k])
        if total not in first:
            first[total] = i + 1
    return best
`,cpp:`int longestStretch(string diary, int k) {
    unordered_map<int, int> first;
    first[0] = 0;
    int total = 0, best = 0;
    for (int i = 0; i < (int) diary.size(); i++) {
        char day = diary[i];
        if (day == 'h') total++;
        if (day == 's') total--;
        if (first.count(total - k)) best = max(best, i + 1 - first[total - k]);
        if (!first.count(total)) first[total] = i + 1;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestStretch(string diary, int k) {
        Dictionary<int, int> first = new Dictionary<int, int>();
        first[0] = 0;
        int total = 0, best = 0;
        for (int i = 0; i < diary.Length; i++) {
            char day = diary[i];
            if (day == 'h') total++;
            if (day == 's') total--;
            if (first.ContainsKey(total - k)) best = Math.Max(best, i + 1 - first[total - k]);
            if (!first.ContainsKey(total)) first[total] = i + 1;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// A hash map from whole numbers to whole numbers. C has none of its own.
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int longestStretch(char* diary, int k) {
    Map first = {0};
    map_put(&first, 0, 0);
    int total = 0, best = 0;
    for (int i = 0; i < (int) strlen(diary); i++) {
        char day = diary[i];
        if (day == 'h') total++;
        if (day == 's') total--;
        if (map_has(&first, total - k)) best = max(best, i + 1 - map_get(&first, total - k));
        if (!map_has(&first, total)) map_put(&first, total, i + 1);
    }
    return best;
}
`}},n2003:{question:"Fans stand in a long row. `team[i]` is the team of fan i. A photographer wants a photo of fans who stand next to each other, with at least `k` different teams on it.\nReturn the smallest number of fans on such a photo, or -1 if it is impossible.",limits:`- 1 to 100,000 fans
- 1 <= team[i] <= 1,000,000,000
- 1 <= k <= 100,000`,note:`The photo of the last three fans shows the teams 4, 2 and 9.`,hints:[`If a photo has enough teams, a wider photo has enough too. What does that tell you?`,`Move the right end of a window. When the window has k teams, try to make it shorter from the left.`,`A hash map counts the fans of each team in the window. When a count falls to 0, the window loses a team.`],solution:`Use a window with two ends. The right end takes one fan after another. A map counts the fans of each team in the window, and a number holds how many different teams there are. As long as the window has k teams, note its size, and then take away the fan at the left end. If the count of this team falls to 0, there is one team less. Both ends only move to the right, so together they make at most 2n steps. The time is O(n), and the map needs O(n) memory.`,tests:{sig:`int smallestPhoto(int[] team, int k)`,tests:[[[[4,4,9,4,2,9],3],`3`],[[[5,5,5],2],`-1`],[[[1,3,2],4],`-1`],[[[3,2,2,1,3],1],`1`],[[[1,2,2,2,3,3,1],4],`-1`],[[[3,5,4,1,4,5,5,3],4],`4`],[[[6,3,5,4,6,4,3,3,4,5],4],`4`],[[[6,4,3,2,8,4,4,1,3,2,8,2],3],`3`],[[[3,8,9,6,2,6,1,2,10,10,7,9,7,3],4],`4`],[[[9,9,3,2,9,8,8,12,7,7,6,5,12,7,12,11],4],`4`],[[[11,15,5,11,11,13,5,3,4,6,13,5,5,7,6,2,5,14],3],`3`]],seed:1003,speed:`1088`},answers:{java:`import java.util.*;

class Solution {
    static int smallestPhoto(int[] team, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        int best = team.length + 1, left = 0, teams = 0;
        for (int right = 0; right < team.length; right++) {
            int fans = count.getOrDefault(team[right], 0);
            if (fans == 0) teams++;
            count.put(team[right], fans + 1);
            while (teams >= k) {
                best = Math.min(best, right - left + 1);
                int rest = count.get(team[left]) - 1;
                count.put(team[left], rest);
                if (rest == 0) teams--;
                left++;
            }
        }
        if (best > team.length) return -1;
        return best;
    }
}
`,pseudo:`function smallestPhoto(team, k)
    count = new map
    best = length(team) + 1
    left = 0
    teams = 0
    for right from 0 to length(team) - 1
        fans = count[team[right]] or 0
        if fans == 0
            teams = teams + 1
        count[team[right]] = fans + 1
        while teams >= k
            best = min(best, right - left + 1)
            rest = count[team[left]] - 1
            count[team[left]] = rest
            if rest == 0
                teams = teams - 1
            left = left + 1
    if best > length(team)
        return -1
    return best`,python:`from prelude import *


def smallest_photo(team, k):
    count = {}
    best = len(team) + 1
    left = 0
    teams = 0
    for right in range(len(team)):
        fans = count.get(team[right], 0)
        if fans == 0:
            teams += 1
        count[team[right]] = fans + 1
        while teams >= k:
            best = min(best, right - left + 1)
            rest = count[team[left]] - 1
            count[team[left]] = rest
            if rest == 0:
                teams -= 1
            left += 1
    if best > len(team):
        return -1
    return best
`,cpp:`int smallestPhoto(vector<int>& team, int k) {
    unordered_map<int, int> count;
    int best = (int) team.size() + 1, left = 0, teams = 0;
    for (int right = 0; right < (int) team.size(); right++) {
        int fans = count[team[right]];
        if (fans == 0) teams++;
        count[team[right]] = fans + 1;
        while (teams >= k) {
            best = min(best, right - left + 1);
            int rest = count[team[left]] - 1;
            count[team[left]] = rest;
            if (rest == 0) teams--;
            left++;
        }
    }
    if (best > (int) team.size()) return -1;
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestPhoto(int[] team, int k) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        int best = team.Length + 1, left = 0, teams = 0;
        for (int right = 0; right < team.Length; right++) {
            int fans = Get(count, team[right]);
            if (fans == 0) teams++;
            count[team[right]] = fans + 1;
            while (teams >= k) {
                best = Math.Min(best, right - left + 1);
                int rest = count[team[left]] - 1;
                count[team[left]] = rest;
                if (rest == 0) teams--;
                left++;
            }
        }
        if (best > team.Length) return -1;
        return best;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

// A hash map from whole numbers to whole numbers. C has none of its own.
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

int smallestPhoto(int* team, int teamSize, int k) {
    Map count = {0};
    int best = teamSize + 1, left = 0, teams = 0;
    for (int right = 0; right < teamSize; right++) {
        int fans = map_get(&count, team[right]);
        if (fans == 0) teams++;
        map_put(&count, team[right], fans + 1);
        while (teams >= k) {
            best = min(best, right - left + 1);
            int rest = map_get(&count, team[left]) - 1;
            map_put(&count, team[left], rest);
            if (rest == 0) teams--;
            left++;
        }
    }
    if (best > teamSize) return -1;
    return best;
}
`}},n2004:{question:"Houses stand in a row. `height[i]` is the height of house i. In the evening, the sun shines from the left. The shadow of a house gets 1 lower with every house to the right: the house i throws a shadow of the height `height[i] - (j - i)` on a house j behind it.\nA house is dark if the shadow of some house on its left is at least as high as the house itself. Return the number of dark houses.",limits:`- 1 to 100,000 houses
- 1 <= height[i] <= 1,000,000,000`,note:`The shadow of the first house has the heights 4, 3, 2 and 1 behind it. So the houses with the heights 3, 2 and 1 are dark. The house with the height 4 is higher than the shadow.`,hints:[`Do you have to compare a house with every house on its left?`,`Only the highest shadow is important. How does it change from one house to the next?`,`Keep one number: the height of the highest shadow. At each step it gets 1 lower. A house that is higher takes over.`],solution:`Many shadows can fall on a house, but only the highest one decides. And all shadows get lower in the same way, so the highest shadow stays the highest one. Go from left to right with one number, the height of the highest shadow. At each new house, first make it 1 lower. If it is at least as high as the house, the house is dark. If the house is higher, its own height is the new highest shadow. One pass gives O(n) time, and we need only O(1) memory. Comparing all pairs would take O(n²).`,tests:{sig:`int darkHouses(int[] height)`,tests:[[[[5,3,4,2,1]],`3`],[[[2,2,3]],`0`],[[[2]],`0`],[[[6,2,3]],`2`],[[[1,8,6,1,7]],`2`],[[[2,6,6,1,9,3]],`2`],[[[11,4,11,2,9,6,2,1]],`6`],[[[4,9,10,4,8,12,10,2,6,1]],`6`],[[[6,3,15,2,9,13,9,6,1,12,11,8]],`8`],[[[9,4,17,9,11,16,13,2,14,4,14,14,5,7]],`8`],[[[11,14,12,6,5,5,8,17,6,16,10,6,1,3,7,13]],`11`]],seed:1004,speed:`99711`},answers:{java:`import java.util.*;

class Solution {
    static int darkHouses(int[] height) {
        int shadow = 0, dark = 0;
        for (int h : height) {
            shadow--;
            if (shadow >= h) dark++;
            else shadow = h;
        }
        return dark;
    }
}
`,pseudo:`function darkHouses(height)
    shadow = 0
    dark = 0
    for each h in height
        shadow = shadow - 1
        if shadow >= h
            dark = dark + 1
        else
            shadow = h
    return dark`,python:`from prelude import *


def dark_houses(height):
    shadow = 0
    dark = 0
    for h in height:
        shadow -= 1
        if shadow >= h:
            dark += 1
        else:
            shadow = h
    return dark
`,cpp:`int darkHouses(vector<int>& height) {
    int shadow = 0, dark = 0;
    for (int h : height) {
        shadow--;
        if (shadow >= h) dark++;
        else shadow = h;
    }
    return dark;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DarkHouses(int[] height) {
        int shadow = 0, dark = 0;
        foreach (int h in height) {
            shadow--;
            if (shadow >= h) dark++;
            else shadow = h;
        }
        return dark;
    }
}
`,c:`int darkHouses(int* height, int heightSize) {
    int shadow = 0, dark = 0;
    for (int i = 0; i < heightSize; i++) {
        int h = height[i];
        shadow--;
        if (shadow >= h) dark++;
        else shadow = h;
    }
    return dark;
}
`}},n2005:{question:"Several painters must paint `fences` fences before a festival, and all of them work at the same time. Painter i needs `minutes[i]` minutes for one fence. After each fence, a painter needs a break of `rest` minutes before the next one. Each fence is painted by one painter.\nReturn the smallest number of minutes until all fences are painted.",limits:`- 1 to 10,000 painters
- 1 <= minutes[i] <= 10,000 and 0 <= rest <= 10,000
- 1 <= fences <= 50,000`,note:`After 12 minutes, each painter has finished two fences: the first one at 3 and at 8, the second one at 5 and at 12.`,hints:[`It is hard to calculate the time directly. Is it easier to check if a given time is enough?`,`If T minutes are enough, more minutes are enough too. So you can halve the range.`,`How many fences does a painter finish in T minutes? The last fence needs no break after it, so it is (T + rest) / (minutes + rest), rounded down.`],solution:`Turn the question around: can they finish within T minutes? A painter with m minutes needs m + rest for each fence, but the last break doesn’t count. So in T minutes they finish (T + rest) / (m + rest) fences, rounded down. Add this up for all painters, and compare it with the number of fences. If T is enough, every larger T is enough too. This order allows binary search. The answer is at most the time of one painter who does everything alone. Each check costs O(p) for p painters, and we need about 30 checks. So the time is O(p log A), where A is the largest possible answer. The memory is O(1).`,tests:{sig:`int fastestFinish(int[] minutes, int rest, int fences)`,tests:[[[[3,5],2,4],`12`],[[[4],1,1],`4`],[[[2],3,6],`27`],[[[2],0,6],`12`],[[[4,4],4,8],`28`],[[[3,1,5],0,2],`2`],[[[4],2,8],`46`],[[[1,6,8],3,5],`9`],[[[8,5,5,4],4,5],`12`],[[[3],3,3],`15`],[[[10,8,12,3],4,4],`10`]],seed:1005,speed:`41371`},answers:{java:`import java.util.*;

class Solution {
    static int fastestFinish(int[] minutes, int rest, int fences) {
        int lo = 1, hi = (minutes[0] + rest) * fences;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long done = 0;
            for (int m : minutes) done += (mid + rest) / (m + rest);
            if (done >= fences) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function fastestFinish(minutes, rest, fences)
    lo = 1
    hi = (minutes[0] + rest) * fences
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        done = 0
        for each m in minutes
            done = done + floor((mid + rest) / (m + rest))
        if done >= fences
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def fastest_finish(minutes, rest, fences):
    lo = 1
    hi = (minutes[0] + rest) * fences
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        done = 0
        for m in minutes:
            done += (mid + rest) // (m + rest)
        if done >= fences:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`int fastestFinish(vector<int>& minutes, int rest, int fences) {
    int lo = 1, hi = (minutes[0] + rest) * fences;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long done = 0;
        for (int m : minutes) done += (mid + rest) / (m + rest);
        if (done >= fences) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FastestFinish(int[] minutes, int rest, int fences) {
        int lo = 1, hi = (minutes[0] + rest) * fences;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long done = 0;
            foreach (int m in minutes) done += (mid + rest) / (m + rest);
            if (done >= fences) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`int fastestFinish(int* minutes, int minutesSize, int rest, int fences) {
    int lo = 1, hi = (minutes[0] + rest) * fences;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long done = 0;
        for (int i = 0; i < minutesSize; i++) {
            int m = minutes[i];
            done += (mid + rest) / (m + rest);
        }
        if (done >= fences) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n2006:JSON.parse('{"question":"A taxi driver gets orders. An order is `[time, minutes, tip]`: at `time` the guest starts to wait, the drive takes `minutes`, and the guest pays `tip`. All times are different.\\nWhen the taxi is free, the driver takes the waiting guest with the largest tip. If two tips are equal, the guest who came earlier goes first. A guest who has waited longer than `patience` minutes when the taxi is free has gone. If nobody waits, the driver waits for the next guest.\\nReturn the sum of all tips that the driver gets.","limits":"- 1 to 50,000 orders\\n- 0 <= time <= 1,000,000,000\\n- 1 <= minutes, tip <= 1,000\\n- 0 <= patience <= 1,000,000","note":"The driver takes the first guest and is free at 10. Now two guests wait. The driver takes the one with the tip 8 and is free at 15. The other guest has waited for 13 minutes, so this guest has gone. The tips are 1 + 8 = 9.","hints":["Play the day step by step. In which order do you need the orders at first?","Sort by time. When the taxi is free, all guests who came until now are candidates. Which structure gives you the largest tip quickly?","A heap with the largest tip on top. You don’t have to search for the guests who have gone: check the patience only when a guest comes to the top."],"solution":"Sort the orders by time. Keep the time \\"now\\" at which the taxi is free, and a heap with the waiting guests, the largest tip on top. In each round, first put all guests who came until now into the heap. If the heap is empty, jump to the time of the next guest. Otherwise take the top. If this guest has waited longer than the patience, throw the order away. If not, add the tip and move \\"now\\" forward by the minutes of the drive. One small trick: the heap holds one number for each guest, tip × n + (n - 1 - place). A larger tip always gives a larger number, and for equal tips the earlier guest wins. The place can be read from the remainder. It is fine that some guests in the heap have already gone: we notice it when they reach the top. Each order goes into the heap once and comes out once. So the time is O(n log n), and the memory is O(n).","tests":{"sig":"int allTips(int[][] orders, int patience)","tests":[[[[[0,10,1],[2,5,3],[4,5,8]],9],"9"],[[[[5,1,2],[0,5,4]],0],"6"],[[[[2,6,2]],1],"2"],[[[[9,3,2],[2,3,3],[7,3,2]],8],"7"],[[[[1,3,4],[11,3,4],[2,1,2],[15,4,1],[4,2,2]],3],"13"],[[[[7,2,1],[13,4,2],[6,6,5],[16,1,5],[2,6,3],[11,6,5]],0],"8"],[[[[14,1,4],[13,3,3],[0,1,3],[16,5,5],[20,3,1],[6,5,5],[12,3,3],[24,2,6]],6],"27"],[[[[11,1,6],[2,5,8],[3,5,3],[25,1,6],[19,5,1],[18,2,3],[14,2,1],[26,5,7],[5,2,4],[13,5,8]],2],"43"],[[[[12,2,8],[15,1,7],[28,2,7],[3,5,8],[32,6,4],[2,1,2],[4,4,4],[29,1,9],[31,4,7],[16,6,3],[30,5,3],[9,5,10]],4],"61"],[[[[9,4,12],[3,2,1],[4,3,12],[8,3,2],[1,5,1],[25,5,3],[0,3,2],[35,5,8],[22,4,4],[39,6,7],[29,3,8],[26,2,10],[14,3,9],[31,6,7]],3],"57"],[[[[44,2,3],[8,3,9],[36,1,8],[20,6,15],[33,2,15],[1,2,8],[28,5,14],[31,6,9],[10,3,9],[24,5,9],[14,2,8],[29,3,4],[21,3,10],[9,5,14],[34,1,15],[30,1,8]],3],"103"]],"seed":1006,"speed":"23486807"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int allTips(int[][] orders, int patience) {\\n        Arrays.sort(orders, (a, b) -> Integer.compare(a[0], b[0]));\\n        PriorityQueue<Integer> waiting = new PriorityQueue<>(Comparator.reverseOrder());\\n        int n = orders.length, next = 0, now = 0, tips = 0;\\n        while (next < n || !waiting.isEmpty()) {\\n            while (next < n && orders[next][0] <= now) {\\n                waiting.offer(orders[next][2] * n + n - 1 - next);\\n                next++;\\n            }\\n            if (waiting.isEmpty()) {\\n                now = orders[next][0];\\n                continue;\\n            }\\n            int guest = n - 1 - waiting.poll() % n;\\n            if (now - orders[guest][0] <= patience) {\\n                tips += orders[guest][2];\\n                now += orders[guest][1];\\n            }\\n        }\\n        return tips;\\n    }\\n}\\n","pseudo":"function allTips(orders, patience)\\n    sort orders by item[0]\\n    waiting = new max-heap\\n    n = length(orders)\\n    next = 0\\n    now = 0\\n    tips = 0\\n    while next < n or waiting is not empty\\n        while next < n and orders[next][0] <= now\\n            waiting.add(orders[next][2] * n + n - 1 - next)\\n            next = next + 1\\n        if waiting is empty\\n            now = orders[next][0]\\n            continue\\n        guest = n - 1 - waiting.pop() % n\\n        if now - orders[guest][0] <= patience\\n            tips = tips + orders[guest][2]\\n            now = now + orders[guest][1]\\n    return tips","python":"from prelude import *\\n\\n\\ndef all_tips(orders, patience):\\n    orders.sort(key=lambda item: item[0])\\n    waiting = []\\n    n = len(orders)\\n    next_ = 0\\n    now = 0\\n    tips = 0\\n    while next_ < n or waiting:\\n        while next_ < n and orders[next_][0] <= now:\\n            heappush(waiting, -(orders[next_][2] * n + n - 1 - next_))\\n            next_ += 1\\n        if not waiting:\\n            now = orders[next_][0]\\n            continue\\n        guest = n - 1 - -heappop(waiting) % n\\n        if now - orders[guest][0] <= patience:\\n            tips += orders[guest][2]\\n            now += orders[guest][1]\\n    return tips\\n","cpp":"int allTips(vector<vector<int>>& orders, int patience) {\\n    sort(orders.begin(), orders.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });\\n    priority_queue<int> waiting;\\n    int n = (int) orders.size(), next = 0, now = 0, tips = 0;\\n    while (next < n || !waiting.empty()) {\\n        while (next < n && orders[next][0] <= now) {\\n            waiting.push(orders[next][2] * n + n - 1 - next);\\n            next++;\\n        }\\n        if (waiting.empty()) {\\n            now = orders[next][0];\\n            continue;\\n        }\\n        int guest = n - 1 - waiting.top() % n;\\n        waiting.pop();\\n        if (now - orders[guest][0] <= patience) {\\n            tips += orders[guest][2];\\n            now += orders[guest][1];\\n        }\\n    }\\n    return tips;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int AllTips(int[][] orders, int patience) {\\n        Array.Sort(orders, (a, b) => a[0].CompareTo(b[0]));\\n        Heap waiting = new Heap();\\n        int n = orders.Length, next = 0, now = 0, tips = 0;\\n        while (next < n || waiting.Count > 0) {\\n            while (next < n && orders[next][0] <= now) {\\n                waiting.Add(-(orders[next][2] * n + n - 1 - next));\\n                next++;\\n            }\\n            if (waiting.Count == 0) {\\n                now = orders[next][0];\\n                continue;\\n            }\\n            int guest = (int) (n - 1 - -waiting.Pop()[0] % n);\\n            if (now - orders[guest][0] <= patience) {\\n                tips += orders[guest][2];\\n                now += orders[guest][1];\\n            }\\n        }\\n        return tips;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nstatic int by_first(const void* a, const void* b) {\\n    int* x = *(int* const*) a;\\n    int* y = *(int* const*) b;\\n    return (x[0] > y[0]) - (x[0] < y[0]);\\n}\\n\\nint allTips(int** orders, int ordersSize, int* ordersColSize, int patience) {\\n    qsort(orders, ordersSize, sizeof(int*), by_first);\\n    Heap waiting = {0};\\n    int n = ordersSize, next = 0, now = 0, tips = 0;\\n    while (next < n || waiting.size > 0) {\\n        while (next < n && orders[next][0] <= now) {\\n            heap_add(&waiting, -(orders[next][2] * n + n - 1 - next), 0, 0);\\n            next++;\\n        }\\n        if (waiting.size == 0) {\\n            now = orders[next][0];\\n            continue;\\n        }\\n        int guest = n - 1 - -heap_pop(&waiting).key % n;\\n        if (now - orders[guest][0] <= patience) {\\n            tips += orders[guest][2];\\n            now += orders[guest][1];\\n        }\\n    }\\n    return tips;\\n}\\n"}}'),n2007:{question:"A musician can choose from many concerts. A concert is `[start, end, money, kind]`, where the kind is 0 for quiet music and 1 for loud music. The musician can play only one concert at a time. The next concert may start at the moment when the last one ends.\nTo stay interesting, the musician never plays two concerts of the same kind one after the other. Return the largest sum of money.",limits:`- 1 to 50,000 concerts
- 0 <= start < end <= 1,000,000,000
- 1 <= money <= 10,000`,note:`Quiet from 0 to 3, loud from 4 to 8 and quiet from 8 to 9 gives 5 + 6 + 2 = 13. The two quiet concerts at the beginning can’t follow each other.`,hints:[`First forget the kinds. How would you choose the concerts for the most money?`,`Sort by the end. For each concert: the money of this one, plus the best result of all concerts that end before it starts. How do the kinds change this?`,`Keep two rows of best results: one where the last concert was quiet, one where it was loud. A loud concert looks into the quiet row.`],solution:`Sort the concerts by their end. Let quiet[i] be the best sum with the first i concerts if the last one played was quiet, and loud[i] the same for loud. Both are 0 if nothing is played. For the next concert, find with binary search how many concerts end at its start or earlier. Call this number p. If the concert is loud, the concert before it must be quiet, so playing it gives money + quiet[p]. The new loud result is the larger one of this and the old loud result. The quiet result stays the same. For a quiet concert it is the other way round. The answer is the larger one of the two last results. Sorting and n binary searches take O(n log n), and the memory is O(n).`,tests:{sig:`int mostMoney(int[][] concerts)`,tests:[[[[[0,3,5,0],[3,6,9,0],[4,8,6,1],[8,9,2,0]]],`13`],[[[[0,2,4,1],[2,4,4,1]]],`4`],[[[[4,6,3,0],[1,5,2,0]]],`3`],[[[[5,6,2,1],[4,7,3,0],[2,7,2,1],[1,2,2,1]]],`5`],[[[[10,12,2,0],[3,6,1,0],[3,8,4,0],[2,6,2,0],[0,5,1,1],[7,11,2,0]]],`4`],[[[[11,13,5,0],[7,8,3,1],[9,10,1,0],[9,14,3,0],[14,16,4,1],[6,9,2,1],[6,10,2,1]]],`12`],[[[[9,14,2,0],[4,9,2,0],[8,11,6,0],[2,5,5,1],[4,8,5,0],[15,16,6,1],[18,22,4,0],[5,6,5,0],[10,14,1,1]]],`21`],[[[[7,11,5,0],[12,16,3,1],[9,13,1,1],[0,1,8,1],[10,12,6,1],[11,15,3,0],[5,10,8,1],[10,12,8,1],[17,18,2,1],[12,14,1,0],[4,7,1,0]]],`20`],[[[[5,9,4,1],[15,19,7,1],[4,7,3,1],[20,23,7,0],[1,3,1,0],[21,23,2,1],[17,21,4,0],[6,11,6,1],[22,25,7,0],[22,24,9,0],[1,6,3,0]]],`19`],[[[[20,24,6,0],[13,15,8,0],[17,18,2,0],[19,22,1,1],[15,20,4,0],[15,17,11,1],[1,5,10,1],[20,23,7,1],[5,6,3,0],[16,19,4,0],[8,12,3,0]]],`38`],[[[[5,8,1,1],[11,14,9,1],[2,7,15,1],[6,11,15,0],[12,14,12,1],[20,22,5,0],[0,3,3,0],[7,9,4,0],[14,16,7,1],[15,18,3,0],[18,20,6,1]]],`45`]],seed:1007,speed:`27059204`},answers:{java:`import java.util.*;

class Solution {
    static int mostMoney(int[][] concerts) {
        Arrays.sort(concerts, (a, b) -> Integer.compare(a[1], b[1]));
        int n = concerts.length;
        int[][] best = new int[2][n + 1];
        for (int i = 0; i < n; i++) {
            int start = concerts[i][0], money = concerts[i][2], kind = concerts[i][3];
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (concerts[mid][1] <= start) lo = mid + 1;
                else hi = mid;
            }
            best[1 - kind][i + 1] = best[1 - kind][i];
            best[kind][i + 1] = Math.max(best[kind][i], money + best[1 - kind][lo]);
        }
        return Math.max(best[0][n], best[1][n]);
    }
}
`,pseudo:`function mostMoney(concerts)
    sort concerts by item[1]
    n = length(concerts)
    best = new table of 2 by n + 1, all 0
    for i from 0 to n - 1
        start = concerts[i][0]
        money = concerts[i][2]
        kind = concerts[i][3]
        lo = 0
        hi = i
        while lo < hi
            mid = floor((lo + hi) / 2)
            if concerts[mid][1] <= start
                lo = mid + 1
            else
                hi = mid
        best[1 - kind][i + 1] = best[1 - kind][i]
        best[kind][i + 1] = max(best[kind][i], money + best[1 - kind][lo])
    return max(best[0][n], best[1][n])`,python:`from prelude import *


def most_money(concerts):
    concerts.sort(key=lambda item: item[1])
    n = len(concerts)
    best = [[0] * (n + 1) for _ in range(2)]
    for i in range(n):
        start = concerts[i][0]
        money = concerts[i][2]
        kind = concerts[i][3]
        lo = 0
        hi = i
        while lo < hi:
            mid = (lo + hi) // 2
            if concerts[mid][1] <= start:
                lo = mid + 1
            else:
                hi = mid
        best[1 - kind][i + 1] = best[1 - kind][i]
        best[kind][i + 1] = max(best[kind][i], money + best[1 - kind][lo])
    return max(best[0][n], best[1][n])
`,cpp:`int mostMoney(vector<vector<int>>& concerts) {
    sort(concerts.begin(), concerts.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
    int n = (int) concerts.size();
    vector<vector<int>> best(2, vector<int>(n + 1));
    for (int i = 0; i < n; i++) {
        int start = concerts[i][0], money = concerts[i][2], kind = concerts[i][3];
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (concerts[mid][1] <= start) lo = mid + 1;
            else hi = mid;
        }
        best[1 - kind][i + 1] = best[1 - kind][i];
        best[kind][i + 1] = max(best[kind][i], money + best[1 - kind][lo]);
    }
    return max(best[0][n], best[1][n]);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostMoney(int[][] concerts) {
        Array.Sort(concerts, (a, b) => a[1].CompareTo(b[1]));
        int n = concerts.Length;
        int[][] best = Enumerable.Range(0, 2).Select(_ => new int[n + 1]).ToArray();
        for (int i = 0; i < n; i++) {
            int start = concerts[i][0], money = concerts[i][2], kind = concerts[i][3];
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (concerts[mid][1] <= start) lo = mid + 1;
                else hi = mid;
            }
            best[1 - kind][i + 1] = best[1 - kind][i];
            best[kind][i + 1] = Math.Max(best[kind][i], money + best[1 - kind][lo]);
        }
        return Math.Max(best[0][n], best[1][n]);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

int mostMoney(int** concerts, int concertsSize, int* concertsColSize) {
    qsort(concerts, concertsSize, sizeof(int*), by_second);
    int n = concertsSize;
    int** best = grid_int(2, n + 1);
    for (int i = 0; i < n; i++) {
        int start = concerts[i][0], money = concerts[i][2], kind = concerts[i][3];
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (concerts[mid][1] <= start) lo = mid + 1;
            else hi = mid;
        }
        best[1 - kind][i + 1] = best[1 - kind][i];
        best[kind][i + 1] = max(best[kind][i], money + best[1 - kind][lo]);
    }
    return max(best[0][n], best[1][n]);
}
`}},n2008:{question:`A garden is a grid: 0 is grass and 1 is a hedge. A frog sits on the grass in the top left corner and wants to reach the grass in the bottom right corner.
In one move, the frog goes one field up, down, left or right, if there is grass. It can also jump over exactly one hedge in one of these directions, if there is grass directly behind the hedge. Such a jump is one move too. Return the smallest number of moves, or -1 if the frog can’t get there.`,limits:`- The garden has 1 to 300 rows and 1 to 300 columns.
- The first and the last field are grass.`,note:`The frog jumps over the hedge to the right, and then over the hedge below. That is two moves. Walking around needs four moves. In the second garden, there are two hedges in a row.`,hints:[`Every move costs the same. Which search finds the smallest number of moves?`,`A breadth-first search. The map is a graph: what are the neighbours of a field?`,`In each direction there is at most one neighbour: the next field if it is grass, or the one after it if the next field is a hedge.`],solution:`Think of the garden as a graph. Each grass field is a point, and each possible move is a link. All moves cost 1, so breadth-first search finds the shortest way. For each field, look in the four directions. If the next field is grass, it is a neighbour. If it is a hedge, look one field further: if this is grass, it is a neighbour too. A field gets its distance when it is found for the first time, and it is never visited again. Each field is handled once with four directions, so time and memory are O(rows × columns).`,tests:{sig:`int frogMoves(int[][] garden)`,tests:[[[[[0,1,0],[0,1,1],[0,0,0]]],`2`],[[[[0,1,1,0]]],`-1`],[[[[0,0,1,1,0]]],`-1`],[[[[0,1,1],[0,0,1],[0,1,0],[1,1,0],[1,1,0]]],`5`],[[[[0,0]]],`1`],[[[[0,1,0,0],[0,0,0,1],[0,1,1,0]]],`3`],[[[[0,1,0,0],[1,0,0,1],[1,1,0,0]]],`3`],[[[[0,0,1,1,0,1],[0,1,1,1,0,0],[1,0,0,0,1,0],[1,1,1,1,1,0]]],`6`],[[[[0,1,0,1,1,0],[1,1,1,1,1,1],[0,0,0,1,1,0],[0,1,0,1,0,0],[1,1,1,1,1,0]]],`6`],[[[[0,0,0],[0,1,0]]],`2`],[[[[0,1,1,0],[1,0,0,0],[1,1,0,1],[0,0,0,0],[1,0,1,0]]],`-1`]],seed:1008,speed:`362`},answers:{java:`import java.util.*;

class Solution {
    static int frogMoves(int[][] garden) {
        int rows = garden.length, cols = garden[0].length;
        int[] steps = new int[rows * cols], queue = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int head = 0, tail = 1;
        steps[0] = 1;
        while (head < tail) {
            int cell = queue[head];
            head++;
            for (int d = 0; d < 4; d++) {
                int y = cell / cols + dr[d], x = cell % cols + dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                if (garden[y][x] == 1) {
                    y += dr[d];
                    x += dc[d];
                    if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                    if (garden[y][x] == 1) continue;
                }
                if (steps[y * cols + x] > 0) continue;
                steps[y * cols + x] = steps[cell] + 1;
                queue[tail] = y * cols + x;
                tail++;
            }
        }
        return steps[rows * cols - 1] - 1;
    }
}
`,pseudo:`function frogMoves(garden)
    rows = length(garden)
    cols = length(garden[0])
    steps = new array of rows * cols times 0
    queue = new array of rows * cols times 0
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    head = 0
    tail = 1
    steps[0] = 1
    while head < tail
        cell = queue[head]
        head = head + 1
        for d from 0 to 3
            y = floor(cell / cols) + dr[d]
            x = cell % cols + dc[d]
            if y < 0 or x < 0 or y >= rows or x >= cols
                continue
            if garden[y][x] == 1
                y = y + dr[d]
                x = x + dc[d]
                if y < 0 or x < 0 or y >= rows or x >= cols
                    continue
                if garden[y][x] == 1
                    continue
            if steps[y * cols + x] > 0
                continue
            steps[y * cols + x] = steps[cell] + 1
            queue[tail] = y * cols + x
            tail = tail + 1
    return steps[rows * cols - 1] - 1`,python:`from prelude import *


def frog_moves(garden):
    rows = len(garden)
    cols = len(garden[0])
    steps = [0] * (rows * cols)
    queue = [0] * (rows * cols)
    dr = [0, 0, 1, -1]
    dc = [1, -1, 0, 0]
    head = 0
    tail = 1
    steps[0] = 1
    while head < tail:
        cell = queue[head]
        head += 1
        for d in range(4):
            y = (cell // cols) + dr[d]
            x = cell % cols + dc[d]
            if y < 0 or x < 0 or y >= rows or x >= cols:
                continue
            if garden[y][x] == 1:
                y += dr[d]
                x += dc[d]
                if y < 0 or x < 0 or y >= rows or x >= cols:
                    continue
                if garden[y][x] == 1:
                    continue
            if steps[y * cols + x] > 0:
                continue
            steps[y * cols + x] = steps[cell] + 1
            queue[tail] = y * cols + x
            tail += 1
    return steps[rows * cols - 1] - 1
`,cpp:`int frogMoves(vector<vector<int>>& garden) {
    int rows = (int) garden.size(), cols = (int) garden[0].size();
    vector<int> steps(rows * cols), queue(rows * cols);
    vector<int> dr = {0, 0, 1, -1};
    vector<int> dc = {1, -1, 0, 0};
    int head = 0, tail = 1;
    steps[0] = 1;
    while (head < tail) {
        int cell = queue[head];
        head++;
        for (int d = 0; d < 4; d++) {
            int y = cell / cols + dr[d], x = cell % cols + dc[d];
            if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
            if (garden[y][x] == 1) {
                y += dr[d];
                x += dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                if (garden[y][x] == 1) continue;
            }
            if (steps[y * cols + x] > 0) continue;
            steps[y * cols + x] = steps[cell] + 1;
            queue[tail] = y * cols + x;
            tail++;
        }
    }
    return steps[rows * cols - 1] - 1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FrogMoves(int[][] garden) {
        int rows = garden.Length, cols = garden[0].Length;
        int[] steps = new int[rows * cols], queue = new int[rows * cols];
        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        int head = 0, tail = 1;
        steps[0] = 1;
        while (head < tail) {
            int cell = queue[head];
            head++;
            for (int d = 0; d < 4; d++) {
                int y = cell / cols + dr[d], x = cell % cols + dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                if (garden[y][x] == 1) {
                    y += dr[d];
                    x += dc[d];
                    if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                    if (garden[y][x] == 1) continue;
                }
                if (steps[y * cols + x] > 0) continue;
                steps[y * cols + x] = steps[cell] + 1;
                queue[tail] = y * cols + x;
                tail++;
            }
        }
        return steps[rows * cols - 1] - 1;
    }
}
`,c:`int frogMoves(int** garden, int gardenSize, int* gardenColSize) {
    int rows = gardenSize, cols = gardenColSize[0];
    int* steps = calloc(rows * cols, sizeof(int));
    int* queue = calloc(rows * cols, sizeof(int));
    int dr[] = {0, 0, 1, -1};
    int dc[] = {1, -1, 0, 0};
    int head = 0, tail = 1;
    steps[0] = 1;
    while (head < tail) {
        int cell = queue[head];
        head++;
        for (int d = 0; d < 4; d++) {
            int y = cell / cols + dr[d], x = cell % cols + dc[d];
            if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
            if (garden[y][x] == 1) {
                y += dr[d];
                x += dc[d];
                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                if (garden[y][x] == 1) continue;
            }
            if (steps[y * cols + x] > 0) continue;
            steps[y * cols + x] = steps[cell] + 1;
            queue[tail] = y * cols + x;
            tail++;
        }
    }
    return steps[rows * cols - 1] - 1;
}
`}},n2009:{question:"In a family tree, the number in each node is the age at which this person won a prize. A person is a king if the number is larger than the numbers of all ancestors above **and** larger than the numbers of all people below.\nReturn the number of kings in the binary tree `root`.",limits:`- 0 to 50,000 nodes
- 1 <= value <= 1,000,000,000`,note:`Only 8 is a king: it is larger than 5 above it and larger than 4 below it. 5 is not a king, because 8 stands below it.`,hints:[`For each node you need two facts: one about the nodes above, one about the nodes below.`,`The largest number above can travel down with the function call. How does the largest number below come back?`,`The function gets the largest number above, and it returns the largest number of its whole part of the tree.`],solution:`One walk through the tree is enough if information flows in both directions. On the way down, each call gets the largest number above the node. On the way back, each call returns the largest number in its part of the tree. In between, a node knows everything: it is a king if its number is larger than the number from above and larger than both numbers from below. An empty place returns 0, because all numbers are at least 1. We visit each node once, so the time is O(n). The memory is O(h), the height of the tree, for the open calls.`,tests:{sig:`int countKings(TreeNode root)`,tests:[[[[`5`,`3`,`8`,`1`,`2`,`4`,`null`]],`1`],[[[`2`,`2`,`2`]],`0`],[[[`2`,`1`]],`1`],[[[`2`,`null`,`1`,`7`,`3`]],`2`],[[[`8`,`null`,`5`,`8`,`2`,`2`,`7`]],`0`],[[[`4`,`null`,`6`,`8`,`null`,`null`,`8`,`10`,`6`,`null`,`5`]],`1`],[[[`6`,`12`,`null`,`null`,`9`,`9`,`2`,`7`,`5`,`2`,`null`,`12`]],`0`],[[[`13`,`null`,`4`,`7`,`7`,`13`,`5`,`9`,`3`,`null`,`9`,`10`,`13`]],`0`],[[[`1`,`14`,`11`,`1`,`15`,`null`,`5`,`2`,`5`,`15`,`12`,`2`,`null`,`1`,`null`,`13`]],`1`],[[[`13`,`null`,`11`,`4`,`null`,`null`,`7`,`11`,`18`,`null`,`null`,`7`,`7`,`12`,`17`,`5`,`null`,`13`,`11`,`12`,`17`]],`1`],[[[`13`,`9`,`2`,`2`,`null`,`3`,`null`,`null`,`null`,`18`,`14`,`6`,`2`,`null`,`5`,`17`,`20`,`null`,`13`,`18`,`6`,`5`,`null`,`10`]],`2`]],seed:1009,speed:`1774`},answers:{java:`import java.util.*;

class Solution {
    static int countKings(TreeNode root) {
        int[] kings = {0};
        largest(root, 0, kings);
        return kings[0];
    }

    static int largest(TreeNode node, int above, int[] kings) {
        if (node == null) return 0;
        int next = Math.max(above, node.val);
        int below = Math.max(largest(node.left, next, kings), largest(node.right, next, kings));
        if (node.val > above && node.val > below) kings[0]++;
        return Math.max(below, node.val);
    }
}
`,pseudo:`function countKings(root)
    kings = [0]
    largest(root, 0, kings)
    return kings[0]

function largest(node, above, kings)
    if node is none
        return 0
    next = max(above, node.val)
    below = max(largest(node.left, next, kings), largest(node.right, next, kings))
    if node.val > above and node.val > below
        kings[0] = kings[0] + 1
    return max(below, node.val)`,python:`from prelude import *


def count_kings(root):
    kings = [0]
    largest(root, 0, kings)
    return kings[0]


def largest(node, above, kings):
    if node is None:
        return 0
    next_ = max(above, node.val)
    below = max(largest(node.left, next_, kings), largest(node.right, next_, kings))
    if node.val > above and node.val > below:
        kings[0] += 1
    return max(below, node.val)
`,cpp:`int largest(TreeNode* node, int above, int& kings) {
    if (node == nullptr) return 0;
    int next = max<int>(above, node->val);
    int below = max(largest(node->left, next, kings), largest(node->right, next, kings));
    if (node->val > above && node->val > below) kings++;
    return max<int>(below, node->val);
}

int countKings(TreeNode* root) {
    int kings = 0;
    largest(root, 0, kings);
    return kings;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CountKings(TreeNode root) {
        int kings = 0;
        Largest(root, 0, ref kings);
        return kings;
    }

    static int Largest(TreeNode node, int above, ref int kings) {
        if (node == null) return 0;
        int next = Math.Max(above, node.val);
        int below = Math.Max(Largest(node.left, next, ref kings), Largest(node.right, next, ref kings));
        if (node.val > above && node.val > below) kings++;
        return Math.Max(below, node.val);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int largest(struct TreeNode* node, int above, int* kings) {
    if (node == NULL) return 0;
    int next = max(above, node->val);
    int below = max(largest(node->left, next, kings), largest(node->right, next, kings));
    if (node->val > above && node->val > below) (*kings)++;
    return max(below, node->val);
}

int countKings(struct TreeNode* root) {
    int kings = 0;
    largest(root, 0, &kings);
    return kings;
}
`}},n2010:JSON.parse('{"question":"A map is a grid with the height of each field. If the water stands at the level `w`, all fields with a height of at most `w` are under water. The other fields are land. Land fields that touch at a side belong to the same island.\\n`levels` holds several water levels. For each of them, return the number of islands.","limits":"- 1 to 200 rows and 1 to 200 columns\\n- 1 to 10,000 levels\\n- 0 <= height, level <= 1,000,000","note":"At level 1, the fields with the height 1 are under water. The 4 and the 2 are one island, and the others are the second one. At level 3, only the 4 and the two 5s are left, so there are two islands.","hints":["One flood fill for each level is too slow. What happens to the islands if the water falls instead of rising?","If the water falls, new land appears. It can only make new islands or connect old ones. Which structure can connect groups quickly?","Sort the levels and the fields from high to low. Each new field is one more island. Each connection to a neighbour that is already land makes one island less."],"solution":"When water rises, islands break into parts, and this is hard to follow. So go backwards: let the water fall. Sort the levels and the fields from high to low. (The code writes the heights with a minus, so that a normal sort does this.) For each level, add all fields that are higher than it. A new field starts as its own island, so the count grows by 1. Then look at its four neighbours. If a neighbour is already land and belongs to another group, connect the two groups in a union-find structure, and the count falls by 1. After that, the count is the answer for this level. Put it at the original place of the level. For c fields and q levels, sorting takes O(c log c + q log q), and the connections take almost O(c). The memory is O(c + q).","tests":{"sig":"int[] islands(int[][] height, int[] levels)","tests":[[[[[3,1,4],[3,1,2],[5,5,1]],[0,1,3]],"[1,2,2]"],[[[[1,2,1]],[2,0]],"[0,1]"],[[[[4,4,6,0,4],[2,1,4,5,2]],[3,3,6,5]],"[2,2,0,1]"],[[[[0,2],[1,4]],[5,6,0,5]],"[0,0,1,0]"],[[[[3,2],[0,1],[0,2],[6,0]],[3,1,4,2]],"[1,3,1,2]"],[[[[0,3,5,6,5]],[0]],"[1]"],[[[[4,6,1],[2,3,3]],[6,6,3]],"[0,0,1]"],[[[[4,5,2,5,0]],[5,4,3,0]],"[0,2,2,1]"],[[[[1,2,0],[4,2,2],[2,2,2]],[3,2,5,3]],"[1,1,0,1]"],[[[[1,3,3],[1,2,5]],[2,5,0,3]],"[1,0,1,1]"],[[[[1,2],[6,3]],[0,1,1]],"[1,1,1]"]],"seed":1010,"speed":"#42518:8f2a05f7"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int[] islands(int[][] height, int[] levels) {\\n        int rows = height.length, cols = height[0].length, q = levels.length;\\n        int[][] fields = new int[rows * cols][2], asked = new int[q][2];\\n        int[] boss = new int[rows * cols];\\n        for (int i = 0; i < rows * cols; i++) {\\n            fields[i][0] = -height[i / cols][i % cols];\\n            fields[i][1] = i;\\n            boss[i] = -1;\\n        }\\n        for (int i = 0; i < q; i++) {\\n            asked[i][0] = -levels[i];\\n            asked[i][1] = i;\\n        }\\n        Arrays.sort(fields, (a, b) -> Integer.compare(a[0], b[0]));\\n        Arrays.sort(asked, (a, b) -> Integer.compare(a[0], b[0]));\\n        int[] dr = {0, 0, 1, -1};\\n        int[] dc = {1, -1, 0, 0};\\n        int[] answer = new int[q];\\n        int used = 0, count = 0;\\n        for (int[] level : asked) {\\n            while (used < rows * cols && fields[used][0] < level[0]) {\\n                int cell = fields[used][1];\\n                used++;\\n                boss[cell] = cell;\\n                count++;\\n                for (int d = 0; d < 4; d++) {\\n                    int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                    if (y < 0 || x < 0 || y >= rows || x >= cols) continue;\\n                    if (boss[y * cols + x] < 0) continue;\\n                    int a = find(boss, cell), b = find(boss, y * cols + x);\\n                    if (a != b) {\\n                        boss[a] = b;\\n                        count--;\\n                    }\\n                }\\n            }\\n            answer[level[1]] = count;\\n        }\\n        return answer;\\n    }\\n\\n    static int find(int[] boss, int x) {\\n        while (boss[x] != x) {\\n            boss[x] = boss[boss[x]];\\n            x = boss[x];\\n        }\\n        return x;\\n    }\\n}\\n","pseudo":"function islands(height, levels)\\n    rows = length(height)\\n    cols = length(height[0])\\n    q = length(levels)\\n    fields = new table of rows * cols by 2, all 0\\n    asked = new table of q by 2, all 0\\n    boss = new array of rows * cols times 0\\n    for i from 0 to rows * cols - 1\\n        fields[i][0] = -height[floor(i / cols)][i % cols]\\n        fields[i][1] = i\\n        boss[i] = -1\\n    for i from 0 to q - 1\\n        asked[i][0] = -levels[i]\\n        asked[i][1] = i\\n    sort fields by item[0]\\n    sort asked by item[0]\\n    dr = [0, 0, 1, -1]\\n    dc = [1, -1, 0, 0]\\n    answer = new array of q times 0\\n    used = 0\\n    count = 0\\n    for each level in asked\\n        while used < rows * cols and fields[used][0] < level[0]\\n            cell = fields[used][1]\\n            used = used + 1\\n            boss[cell] = cell\\n            count = count + 1\\n            for d from 0 to 3\\n                y = floor(cell / cols) + dr[d]\\n                x = cell % cols + dc[d]\\n                if y < 0 or x < 0 or y >= rows or x >= cols\\n                    continue\\n                if boss[y * cols + x] < 0\\n                    continue\\n                a = find(boss, cell)\\n                b = find(boss, y * cols + x)\\n                if a != b\\n                    boss[a] = b\\n                    count = count - 1\\n        answer[level[1]] = count\\n    return answer\\n\\nfunction find(boss, x)\\n    while boss[x] != x\\n        boss[x] = boss[boss[x]]\\n        x = boss[x]\\n    return x","python":"from prelude import *\\n\\n\\ndef islands(height, levels):\\n    rows = len(height)\\n    cols = len(height[0])\\n    q = len(levels)\\n    fields = [[0] * 2 for _ in range(rows * cols)]\\n    asked = [[0] * 2 for _ in range(q)]\\n    boss = [0] * (rows * cols)\\n    for i in range(rows * cols):\\n        fields[i][0] = -height[i // cols][i % cols]\\n        fields[i][1] = i\\n        boss[i] = -1\\n    for i in range(q):\\n        asked[i][0] = -levels[i]\\n        asked[i][1] = i\\n    fields.sort(key=lambda item: item[0])\\n    asked.sort(key=lambda item: item[0])\\n    dr = [0, 0, 1, -1]\\n    dc = [1, -1, 0, 0]\\n    answer = [0] * q\\n    used = 0\\n    count = 0\\n    for level in asked:\\n        while used < rows * cols and fields[used][0] < level[0]:\\n            cell = fields[used][1]\\n            used += 1\\n            boss[cell] = cell\\n            count += 1\\n            for d in range(4):\\n                y = (cell // cols) + dr[d]\\n                x = cell % cols + dc[d]\\n                if y < 0 or x < 0 or y >= rows or x >= cols:\\n                    continue\\n                if boss[y * cols + x] < 0:\\n                    continue\\n                a = find(boss, cell)\\n                b = find(boss, y * cols + x)\\n                if a != b:\\n                    boss[a] = b\\n                    count -= 1\\n        answer[level[1]] = count\\n    return answer\\n\\n\\ndef find(boss, x):\\n    while boss[x] != x:\\n        boss[x] = boss[boss[x]]\\n        x = boss[x]\\n    return x\\n","cpp":"int find(vector<int>& boss, int x) {\\n    while (boss[x] != x) {\\n        boss[x] = boss[boss[x]];\\n        x = boss[x];\\n    }\\n    return x;\\n}\\n\\nvector<int> islands(vector<vector<int>>& height, vector<int>& levels) {\\n    int rows = (int) height.size(), cols = (int) height[0].size(), q = (int) levels.size();\\n    vector<vector<int>> fields(rows * cols, vector<int>(2)), asked(q, vector<int>(2));\\n    vector<int> boss(rows * cols);\\n    for (int i = 0; i < rows * cols; i++) {\\n        fields[i][0] = -height[i / cols][i % cols];\\n        fields[i][1] = i;\\n        boss[i] = -1;\\n    }\\n    for (int i = 0; i < q; i++) {\\n        asked[i][0] = -levels[i];\\n        asked[i][1] = i;\\n    }\\n    sort(fields.begin(), fields.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });\\n    sort(asked.begin(), asked.end(), [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });\\n    vector<int> dr = {0, 0, 1, -1};\\n    vector<int> dc = {1, -1, 0, 0};\\n    vector<int> answer(q);\\n    int used = 0, count = 0;\\n    for (auto& level : asked) {\\n        while (used < rows * cols && fields[used][0] < level[0]) {\\n            int cell = fields[used][1];\\n            used++;\\n            boss[cell] = cell;\\n            count++;\\n            for (int d = 0; d < 4; d++) {\\n                int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;\\n                if (boss[y * cols + x] < 0) continue;\\n                int a = find(boss, cell), b = find(boss, y * cols + x);\\n                if (a != b) {\\n                    boss[a] = b;\\n                    count--;\\n                }\\n            }\\n        }\\n        answer[level[1]] = count;\\n    }\\n    return answer;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int[] Islands(int[][] height, int[] levels) {\\n        int rows = height.Length, cols = height[0].Length, q = levels.Length;\\n        int[][] fields = Enumerable.Range(0, rows * cols).Select(_ => new int[2]).ToArray(), asked = Enumerable.Range(0, q).Select(_ => new int[2]).ToArray();\\n        int[] boss = new int[rows * cols];\\n        for (int i = 0; i < rows * cols; i++) {\\n            fields[i][0] = -height[i / cols][i % cols];\\n            fields[i][1] = i;\\n            boss[i] = -1;\\n        }\\n        for (int i = 0; i < q; i++) {\\n            asked[i][0] = -levels[i];\\n            asked[i][1] = i;\\n        }\\n        Array.Sort(fields, (a, b) => a[0].CompareTo(b[0]));\\n        Array.Sort(asked, (a, b) => a[0].CompareTo(b[0]));\\n        int[] dr = {0, 0, 1, -1};\\n        int[] dc = {1, -1, 0, 0};\\n        int[] answer = new int[q];\\n        int used = 0, count = 0;\\n        foreach (int[] level in asked) {\\n            while (used < rows * cols && fields[used][0] < level[0]) {\\n                int cell = fields[used][1];\\n                used++;\\n                boss[cell] = cell;\\n                count++;\\n                for (int d = 0; d < 4; d++) {\\n                    int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                    if (y < 0 || x < 0 || y >= rows || x >= cols) continue;\\n                    if (boss[y * cols + x] < 0) continue;\\n                    int a = Find(boss, cell), b = Find(boss, y * cols + x);\\n                    if (a != b) {\\n                        boss[a] = b;\\n                        count--;\\n                    }\\n                }\\n            }\\n            answer[level[1]] = count;\\n        }\\n        return answer;\\n    }\\n\\n    static int Find(int[] boss, int x) {\\n        while (boss[x] != x) {\\n            boss[x] = boss[boss[x]];\\n            x = boss[x];\\n        }\\n        return x;\\n    }\\n}\\n","c":"static int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\nstatic int by_first(const void* a, const void* b) {\\n    int* x = *(int* const*) a;\\n    int* y = *(int* const*) b;\\n    return (x[0] > y[0]) - (x[0] < y[0]);\\n}\\n\\nstatic int find(int* boss, int x) {\\n    while (boss[x] != x) {\\n        boss[x] = boss[boss[x]];\\n        x = boss[x];\\n    }\\n    return x;\\n}\\n\\nint* islands(int** height, int heightSize, int* heightColSize, int* levels, int levelsSize, int* returnSize) {\\n    int rows = heightSize, cols = heightColSize[0], q = levelsSize;\\n    int** fields = grid_int(rows * cols, 2);\\n    int** asked = grid_int(q, 2);\\n    int* boss = calloc(rows * cols, sizeof(int));\\n    for (int i = 0; i < rows * cols; i++) {\\n        fields[i][0] = -height[i / cols][i % cols];\\n        fields[i][1] = i;\\n        boss[i] = -1;\\n    }\\n    for (int i = 0; i < q; i++) {\\n        asked[i][0] = -levels[i];\\n        asked[i][1] = i;\\n    }\\n    qsort(fields, rows * cols, sizeof(int*), by_first);\\n    qsort(asked, q, sizeof(int*), by_first);\\n    int dr[] = {0, 0, 1, -1};\\n    int dc[] = {1, -1, 0, 0};\\n    int* answer = calloc(q, sizeof(int));\\n    int used = 0, count = 0;\\n    for (int j = 0; j < q; j++) {\\n        int* level = asked[j];\\n        while (used < rows * cols && fields[used][0] < level[0]) {\\n            int cell = fields[used][1];\\n            used++;\\n            boss[cell] = cell;\\n            count++;\\n            for (int d = 0; d < 4; d++) {\\n                int y = cell / cols + dr[d], x = cell % cols + dc[d];\\n                if (y < 0 || x < 0 || y >= rows || x >= cols) continue;\\n                if (boss[y * cols + x] < 0) continue;\\n                int a = find(boss, cell), b = find(boss, y * cols + x);\\n                if (a != b) {\\n                    boss[a] = b;\\n                    count--;\\n                }\\n            }\\n        }\\n        answer[level[1]] = count;\\n    }\\n    *returnSize = q;\\n    return answer;\\n}\\n"}}')};export{e as default};