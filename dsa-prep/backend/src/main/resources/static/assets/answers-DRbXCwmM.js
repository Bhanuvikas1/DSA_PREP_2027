var e={n1:{pseudo:`function firstFull(items, need)
    want = new set
    box = new set
    for each x in need
        want.add(x)
    for i from 0 to length(items) - 1
        if items[i] == 0
            box = new set
        else if items[i] is in want
            box.add(items[i])
        if size(box) == size(want)
            return i
    return -1`,java:`import java.util.*;

class Solution {
    static int firstFull(int[] items, int[] need) {
        Set<Integer> want = new HashSet<>(), box = new HashSet<>();
        for (int x : need) want.add(x);
        for (int i = 0; i < items.length; i++) {
            if (items[i] == 0) box = new HashSet<>();
            else if (want.contains(items[i])) box.add(items[i]);
            if (box.size() == want.size()) return i;
        }
        return -1;
    }
}
`,python:`from prelude import *


def first_full(items, need):
    want = set()
    box = set()
    for x in need:
        want.add(x)
    for i in range(len(items)):
        if items[i] == 0:
            box = set()
        elif items[i] in want:
            box.add(items[i])
        if len(box) == len(want):
            return i
    return -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstFull(int[] items, int[] need) {
        HashSet<int> want = new HashSet<int>(), box = new HashSet<int>();
        foreach (int x in need) want.Add(x);
        for (int i = 0; i < items.Length; i++) {
            if (items[i] == 0) box = new HashSet<int>();
            else if (want.Contains(items[i])) box.Add(items[i]);
            if (box.Count == want.Count) return i;
        }
        return -1;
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int firstFull(int* items, int itemsSize, int* need, int needSize) {
    Map want = {0}, box = {0};
    for (int j = 0; j < needSize; j++) {
        int x = need[j];
        map_put(&want, x, 1);
    }
    for (int i = 0; i < itemsSize; i++) {
        if (items[i] == 0) box = (Map) {0};
        else if (map_has(&want, items[i])) map_put(&box, items[i], 1);
        if (box.size == want.size) return i;
    }
    return -1;
}
`,cpp:`int firstFull(vector<int>& items, vector<int>& need) {
    unordered_set<int> want, box;
    for (int x : need) want.insert(x);
    for (int i = 0; i < (int) items.size(); i++) {
        if (items[i] == 0) box = unordered_set<int>();
        else if (want.count(items[i])) box.insert(items[i]);
        if ((int) box.size() == (int) want.size()) return i;
    }
    return -1;
}
`},n2:{pseudo:`function mixedPairs(w, c, target)
    byWeight = new map
    byBoth = new map   // keys are [weight, colour]
    pairs = 0
    for i from 0 to length(w) - 1
        need = target - w[i]
        pairs = pairs + (byWeight[need] or 0)
        pairs = pairs - (byBoth[[need, c[i]]] or 0)
        byWeight[w[i]] = (byWeight[w[i]] or 0) + 1
        pair = [w[i], c[i]]
        byBoth[pair] = (byBoth[pair] or 0) + 1
    return pairs`,java:`import java.util.*;

class Solution {
    record Key(int weight, int colour) {}
    static long mixedPairs(int[] w, int[] c, int target) {
        Map<Integer, Integer> byWeight = new HashMap<>();
        Map<Key, Integer> byBoth = new HashMap<>();
        long pairs = 0;
        for (int i = 0; i < w.length; i++) {
            long need = (long) target - w[i];
            if (need == (int) need) {
                pairs += byWeight.getOrDefault((int) need, 0);
                pairs -= byBoth.getOrDefault(new Key((int) need, c[i]), 0);
            }
            byWeight.merge(w[i], 1, Integer::sum);
            byBoth.merge(new Key(w[i], c[i]), 1, Integer::sum);
        }
        return pairs;
    }
}
`,python:`from prelude import *


def mixed_pairs(w, c, target):
    by_weight = {}
    by_both = {}  # keys are (weight, colour)
    pairs = 0
    for i in range(len(w)):
        need = target - w[i]
        pairs += by_weight.get(need, 0)
        pairs -= by_both.get((need, c[i]), 0)
        by_weight[w[i]] = by_weight.get(w[i], 0) + 1
        pair = (w[i], c[i])
        by_both[pair] = by_both.get(pair, 0) + 1
    return pairs
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long MixedPairs(int[] w, int[] c, int target) {
        Dictionary<long, int> byWeight = new Dictionary<long, int>();
        Dictionary<long, int> byBoth = new Dictionary<long, int>();              // the key holds weight and colour
        long pairs = 0;
        for (int i = 0; i < w.Length; i++) {
            long need = (long) target - w[i];
            pairs += Get(byWeight, need);
            pairs -= Get(byBoth, need * 4294967296L + c[i]);
            byWeight[(long) w[i]] = Get(byWeight, (long) w[i]) + 1;
            byBoth[w[i] * 4294967296L + c[i]] = Get(byBoth, w[i] * 4294967296L + c[i]) + 1;
        }
        return pairs;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

long long mixedPairs(int* w, int wSize, int* c, int cSize, int target) {
    Map byWeight = {0};
    Map byBoth = {0};              // the key holds weight and colour
    long long pairs = 0;
    for (int i = 0; i < wSize; i++) {
        long long need = (long long) target - w[i];
        pairs += map_get(&byWeight, need);
        pairs -= map_get(&byBoth, need * 4294967296LL + c[i]);
        map_add(&byWeight, (long long) w[i], 1);
        map_add(&byBoth, w[i] * 4294967296LL + c[i], 1);
    }
    return pairs;
}
`,cpp:`long long mixedPairs(vector<int>& w, vector<int>& c, int target) {
    unordered_map<long long, int> byWeight;
    unordered_map<long long, int> byBoth;              // the key holds weight and colour
    long long pairs = 0;
    for (int i = 0; i < (int) w.size(); i++) {
        long long need = (long long) target - w[i];
        pairs += byWeight[need];
        pairs -= byBoth[need * 4294967296LL + c[i]];
        ++byWeight[(long long) w[i]];
        ++byBoth[w[i] * 4294967296LL + c[i]];
    }
    return pairs;
}
`},n3:{pseudo:`function strongStreak(days, m)
    visits = new map
    for each d in days
        visits[d] = (visits[d] or 0) + 1
    best = 0
    for each key d in visits
        if visits[d] < m or (visits[d - 1] or 0) >= m
            continue
        end = d
        while (visits[end + 1] or 0) >= m
            end = end + 1
        best = max(best, end - d + 1)
    return best`,java:`import java.util.*;

class Solution {
    static int strongStreak(int[] days, int m) {
        Map<Integer, Integer> visits = new HashMap<>();
        for (int d : days) visits.merge(d, 1, Integer::sum);
        int best = 0;
        for (int d : visits.keySet()) {
            if (visits.get(d) < m || visits.getOrDefault(d - 1, 0) >= m) continue;
            int end = d;
            while (visits.getOrDefault(end + 1, 0) >= m) end++;
            best = Math.max(best, end - d + 1);
        }
        return best;
    }
}
`,python:`from prelude import *


def strong_streak(days, m):
    visits = {}
    for d in days:
        visits[d] = visits.get(d, 0) + 1
    best = 0
    for d in visits:
        if visits[d] < m or visits.get(d - 1, 0) >= m:
            continue
        end = d
        while visits.get(end + 1, 0) >= m:
            end += 1
        best = max(best, end - d + 1)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int StrongStreak(int[] days, int m) {
        Dictionary<int, int> visits = new Dictionary<int, int>();
        foreach (int d in days) visits[d] = Get(visits, d) + 1;
        int best = 0;
        foreach (int d in visits.Keys) {
            if (visits[d] < m || Get(visits, d - 1) >= m) continue;
            int end = d;
            while (Get(visits, end + 1) >= m) end++;
            best = Math.Max(best, end - d + 1);
        }
        return best;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int strongStreak(int* days, int daysSize, int m) {
    Map visits = {0};
    for (int i = 0; i < daysSize; i++) {
        int d = days[i];
        map_add(&visits, d, 1);
    }
    int best = 0;
    for (int i = 0; i < visits.room; i++) {
        if (!visits.used[i]) continue;
        int d = visits.keys[i];
        if (map_get(&visits, d) < m || map_get(&visits, d - 1) >= m) continue;
        int end = d;
        while (map_get(&visits, end + 1) >= m) end++;
        best = max(best, end - d + 1);
    }
    return best;
}
`,cpp:`int strongStreak(vector<int>& days, int m) {
    unordered_map<int, int> visits;
    for (int d : days) ++visits[d];
    int best = 0;
    for (auto& [d, value] : visits) {
        if (visits[d] < m || (visits.count(d - 1) ? visits[d - 1] : 0) >= m) continue;
        int end = d;
        while ((visits.count(end + 1) ? visits[end + 1] : 0) >= m) end++;
        best = max(best, end - d + 1);
    }
    return best;
}
`},n4:{pseudo:`function fairStretches(profit)
    seen = new map
    seen[0] = 1
    total = 0
    fair = 0
    for each p in profit
        total = total + (p - 1 if p > 0 else p)
        before = seen[total] or 0
        fair = fair + before
        seen[total] = before + 1
    return fair`,java:`import java.util.*;

class Solution {
    static long fairStretches(int[] profit) {
        Map<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);
        long total = 0, fair = 0;
        for (int p : profit) {
            total += p > 0 ? p - 1 : p;
            int before = seen.getOrDefault(total, 0);
            fair += before;
            seen.put(total, before + 1);
        }
        return fair;
    }
}
`,python:`from prelude import *


def fair_stretches(profit):
    seen = {}
    seen[0] = 1
    total = 0
    fair = 0
    for p in profit:
        total = total + (p - 1 if p > 0 else p)
        before = seen.get(total, 0)
        fair += before
        seen[total] = before + 1
    return fair
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long FairStretches(int[] profit) {
        Dictionary<long, int> seen = new Dictionary<long, int>();
        seen[0L] = 1;
        long total = 0, fair = 0;
        foreach (int p in profit) {
            total += p > 0 ? p - 1 : p;
            int before = Get(seen, total);
            fair += before;
            seen[total] = before + 1;
        }
        return fair;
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

long long fairStretches(int* profit, int profitSize) {
    Map seen = {0};
    map_put(&seen, 0LL, 1);
    long long total = 0, fair = 0;
    for (int i = 0; i < profitSize; i++) {
        int p = profit[i];
        total += p > 0 ? p - 1 : p;
        int before = map_get(&seen, total);
        fair += before;
        map_put(&seen, total, before + 1);
    }
    return fair;
}
`,cpp:`long long fairStretches(vector<int>& profit) {
    unordered_map<long long, int> seen;
    seen[0LL] = 1;
    long long total = 0, fair = 0;
    for (int p : profit) {
        total += p > 0 ? p - 1 : p;
        int before = seen[total];
        fair += before;
        seen[total] = before + 1;
    }
    return fair;
}
`},n5:{pseudo:`function longestPhoto(n, coats, k)
    diff = new array of n + 1 times 0
    for each c in coats
        diff[c[0]] = diff[c[0]] + 1
        diff[c[1] + 1] = diff[c[1] + 1] - 1
    first = new map   // remainder -> first position
    first[0] = -1
    total = 0
    onBoard = 0
    best = 0
    for i from 0 to n - 1
        onBoard = onBoard + diff[i]
        total = total + onBoard
        if total % k is in first
            best = max(best, i - first[total % k])
        else
            first[total % k] = i
    return best`,java:`import java.util.*;

class Solution {
    static int longestPhoto(int n, int[][] coats, int k) {
        int[] diff = new int[n + 1];
        for (int[] c : coats) { diff[c[0]]++; diff[c[1] + 1]--; }
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        long total = 0;
        int onBoard = 0, best = 0;
        for (int i = 0; i < n; i++) {
            onBoard += diff[i];
            total += onBoard;
            Integer j = first.putIfAbsent((int) (total % k), i);
            if (j != null) best = Math.max(best, i - j);
        }
        return best;
    }
}
`,python:`from prelude import *


def longest_photo(n, coats, k):
    diff = [0] * (n + 1)
    for c in coats:
        diff[c[0]] += 1
        diff[c[1] + 1] -= 1
    first = {}  # remainder -> first position
    first[0] = -1
    total = 0
    on_board = 0
    best = 0
    for i in range(n):
        on_board += diff[i]
        total += on_board
        if total % k in first:
            best = max(best, i - first[total % k])
        else:
            first[total % k] = i
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestPhoto(int n, int[][] coats, int k) {
        int[] diff = new int[n + 1];
        foreach (int[] c in coats) { diff[c[0]]++; diff[c[1] + 1]--; }
        Dictionary<int, int> first = new Dictionary<int, int>();
        first[0] = -1;
        long total = 0;
        int onBoard = 0, best = 0;
        for (int i = 0; i < n; i++) {
            onBoard += diff[i];
            total += onBoard;
            int rest = (int) (total % k);
            if (first.ContainsKey(rest)) best = Math.Max(best, i - first[rest]);
            else first[rest] = i;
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

int longestPhoto(int n, int** coats, int coatsSize, int* coatsColSize, int k) {
    int* diff = calloc(n + 1, sizeof(int));
    for (int j = 0; j < coatsSize; j++) {
        int* c = coats[j];
        diff[c[0]]++; diff[c[1] + 1]--;
    }
    Map first = {0};
    map_put(&first, 0, -1);
    long long total = 0;
    int onBoard = 0, best = 0;
    for (int i = 0; i < n; i++) {
        onBoard += diff[i];
        total += onBoard;
        int rest = (int) (total % k);
        if (map_has(&first, rest)) best = max(best, i - map_get(&first, rest));
        else map_put(&first, rest, i);
    }
    return best;
}
`,cpp:`int longestPhoto(int n, vector<vector<int>>& coats, int k) {
    vector<int> diff(n + 1);
    for (auto& c : coats) { diff[c[0]]++; diff[c[1] + 1]--; }
    unordered_map<int, int> first;
    first[0] = -1;
    long long total = 0;
    int onBoard = 0, best = 0;
    for (int i = 0; i < n; i++) {
        onBoard += diff[i];
        total += onBoard;
        int rest = (int) (total % k);
        if (first.count(rest)) best = max(best, i - first[rest]);
        else first[rest] = i;
    }
    return best;
}
`},n8:{pseudo:`function tables(spend, goal)
    a = copy of spend
    sort a
    l = 0
    r = length(a) - 1
    open = 0
    while r >= 0 and a[r] >= goal   // these guests sit alone
        open = open + 1
        r = r - 1
    while l < r
        if a[l] + a[r] >= goal
            open = open + 1
            l = l + 1
            r = r - 1
        else
            l = l + 1
    return open`,java:`import java.util.*;

class Solution {
    static int tables(int[] spend, long goal) {
        int[] a = spend.clone();
        Arrays.sort(a);
        int l = 0, r = a.length - 1, open = 0;
        while (r >= 0 && a[r] >= goal) { open++; r--; }        // these guests sit alone
        while (l < r) {
            if ((long) a[l] + a[r] >= goal) { open++; l++; r--; }
            else l++;
        }
        return open;
    }
}
`,python:`from prelude import *


def tables(spend, goal):
    a = spend[:]
    a.sort()
    l = 0
    r = len(a) - 1
    open_ = 0
    while r >= 0 and a[r] >= goal:  # these guests sit alone
        open_ += 1
        r -= 1
    while l < r:
        if a[l] + a[r] >= goal:
            open_ += 1
            l += 1
            r -= 1
        else:
            l += 1
    return open_
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Tables(int[] spend, long goal) {
        int[] a = (int[]) spend.Clone();
        Array.Sort(a);
        int l = 0, r = a.Length - 1, open = 0;
        while (r >= 0 && a[r] >= goal) { open++; r--; }        // these guests sit alone
        while (l < r) {
            if ((long) a[l] + a[r] >= goal) { open++; l++; r--; }
            else l++;
        }
        return open;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int tables(int* spend, int spendSize, long long goal) {
    int* a = malloc(spendSize * sizeof(int));
    memcpy(a, spend, spendSize * sizeof(int));
    qsort(a, spendSize, sizeof(int), by_value);
    int l = 0, r = spendSize - 1, open = 0;
    while (r >= 0 && a[r] >= goal) { open++; r--; }        // these guests sit alone
    while (l < r) {
        if ((long long) a[l] + a[r] >= goal) { open++; l++; r--; }
        else l++;
    }
    return open;
}
`,cpp:`int tables(vector<int>& spend, long long goal) {
    vector<int> a = spend;
    sort(a.begin(), a.end());
    int l = 0, r = (int) a.size() - 1, open = 0;
    while (r >= 0 && a[r] >= goal) { open++; r--; }        // these guests sit alone
    while (l < r) {
        if ((long long) a[l] + a[r] >= goal) { open++; l++; r--; }
        else l++;
    }
    return open;
}
`},n9:{pseudo:`function combos(rods, j)
    a = copy of rods
    sort a
    found = 0
    for k from 2 to length(a) - 1
        if k + 1 < length(a) and a[k] == a[k + 1]   // use the last copy of z
            continue
        l = 0
        r = k - 1
        while l < r
            sum = a[l] + a[r] + j
            if sum < a[k]
                l = l + 1
            else if sum > a[k]
                r = r - 1
            else
                found = found + 1
                l = l + 1
                r = r - 1
                while l < r and a[l] == a[l - 1]
                    l = l + 1
    return found`,java:`import java.util.*;

class Solution {
    static int combos(int[] rods, int j) {
        int[] a = rods.clone();
        Arrays.sort(a);
        int found = 0;
        for (int k = 2; k < a.length; k++) {
            if (k + 1 < a.length && a[k] == a[k + 1]) continue;   // use the last copy of z
            int l = 0, r = k - 1;
            while (l < r) {
                long sum = (long) a[l] + a[r] + j;
                if (sum < a[k]) l++;
                else if (sum > a[k]) r--;
                else {
                    found++;
                    l++; r--;
                    while (l < r && a[l] == a[l - 1]) l++;
                }
            }
        }
        return found;
    }
}
`,python:`from prelude import *


def combos(rods, j):
    a = rods[:]
    a.sort()
    found = 0
    for k in range(2, len(a)):
        if k + 1 < len(a) and a[k] == a[k + 1]:  # use the last copy of z
            continue
        l = 0
        r = k - 1
        while l < r:
            total = a[l] + a[r] + j
            if total < a[k]:
                l += 1
            elif total > a[k]:
                r -= 1
            else:
                found += 1
                l += 1
                r -= 1
                while l < r and a[l] == a[l - 1]:
                    l += 1
    return found
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Combos(int[] rods, int j) {
        int[] a = (int[]) rods.Clone();
        Array.Sort(a);
        int found = 0;
        for (int k = 2; k < a.Length; k++) {
            if (k + 1 < a.Length && a[k] == a[k + 1]) continue;   // use the last copy of z
            int l = 0, r = k - 1;
            while (l < r) {
                long sum = (long) a[l] + a[r] + j;
                if (sum < a[k]) l++;
                else if (sum > a[k]) r--;
                else {
                    found++;
                    l++; r--;
                    while (l < r && a[l] == a[l - 1]) l++;
                }
            }
        }
        return found;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int combos(int* rods, int rodsSize, int j) {
    int* a = malloc(rodsSize * sizeof(int));
    memcpy(a, rods, rodsSize * sizeof(int));
    qsort(a, rodsSize, sizeof(int), by_value);
    int found = 0;
    for (int k = 2; k < rodsSize; k++) {
        if (k + 1 < rodsSize && a[k] == a[k + 1]) continue;   // use the last copy of z
        int l = 0, r = k - 1;
        while (l < r) {
            long long sum = (long long) a[l] + a[r] + j;
            if (sum < a[k]) l++;
            else if (sum > a[k]) r--;
            else {
                found++;
                l++; r--;
                while (l < r && a[l] == a[l - 1]) l++;
            }
        }
    }
    return found;
}
`,cpp:`int combos(vector<int>& rods, int j) {
    vector<int> a = rods;
    sort(a.begin(), a.end());
    int found = 0;
    for (int k = 2; k < (int) a.size(); k++) {
        if (k + 1 < (int) a.size() && a[k] == a[k + 1]) continue;   // use the last copy of z
        int l = 0, r = k - 1;
        while (l < r) {
            long long sum = (long long) a[l] + a[r] + j;
            if (sum < a[k]) l++;
            else if (sum > a[k]) r--;
            else {
                found++;
                l++; r--;
                while (l < r && a[l] == a[l - 1]) l++;
            }
        }
    }
    return found;
}
`},n10:{pseudo:`function withDrain(h, d)
    return trap(h, 0, d) + trap(h, d, length(h) - 1)

function trap(h, l, r)
    leftMax = 0
    rightMax = 0
    water = 0
    while l < r
        leftMax = max(leftMax, h[l])
        rightMax = max(rightMax, h[r])
        if leftMax <= rightMax
            water = water + leftMax - h[l]
            l = l + 1
        else
            water = water + rightMax - h[r]
            r = r - 1
    return water`,java:`import java.util.*;

class Solution {
    static long withDrain(int[] h, int d) {
        return trap(h, 0, d) + trap(h, d, h.length - 1);
    }
    static long trap(int[] h, int l, int r) {
        int leftMax = 0, rightMax = 0;
        long water = 0;
        while (l < r) {
            leftMax = Math.max(leftMax, h[l]);
            rightMax = Math.max(rightMax, h[r]);
            if (leftMax <= rightMax) water += leftMax - h[l++];
            else water += rightMax - h[r--];
        }
        return water;
    }
}
`,python:`from prelude import *


def with_drain(h, d):
    return trap(h, 0, d) + trap(h, d, len(h) - 1)


def trap(h, l, r):
    left_max = 0
    right_max = 0
    water = 0
    while l < r:
        left_max = max(left_max, h[l])
        right_max = max(right_max, h[r])
        if left_max <= right_max:
            water += left_max - h[l]
            l += 1
        else:
            water += right_max - h[r]
            r -= 1
    return water
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WithDrain(int[] h, int d) {
        return Trap(h, 0, d) + Trap(h, d, h.Length - 1);
    }

    static long Trap(int[] h, int l, int r) {
        int leftMax = 0, rightMax = 0;
        long water = 0;
        while (l < r) {
            leftMax = Math.Max(leftMax, h[l]);
            rightMax = Math.Max(rightMax, h[r]);
            if (leftMax <= rightMax) water += leftMax - h[l++];
            else water += rightMax - h[r--];
        }
        return water;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long trap(int* h, int l, int r) {
    int leftMax = 0, rightMax = 0;
    long long water = 0;
    while (l < r) {
        leftMax = max(leftMax, h[l]);
        rightMax = max(rightMax, h[r]);
        if (leftMax <= rightMax) water += leftMax - h[l++];
        else water += rightMax - h[r--];
    }
    return water;
}

long long withDrain(int* h, int hSize, int d) {
    return trap(h, 0, d) + trap(h, d, hSize - 1);
}
`,cpp:`long long trap(vector<int>& h, int l, int r) {
    int leftMax = 0, rightMax = 0;
    long long water = 0;
    while (l < r) {
        leftMax = max(leftMax, h[l]);
        rightMax = max(rightMax, h[r]);
        if (leftMax <= rightMax) water += leftMax - h[l++];
        else water += rightMax - h[r--];
    }
    return water;
}

long long withDrain(vector<int>& h, int d) {
    return trap(h, 0, d) + trap(h, d, (int) h.size() - 1);
}
`},n11:{pseudo:`function cheapestStay(price, k)
    sum = new array of 2 times 0
    best = infinity
    for i from 0 to length(price) - 1
        sum[i % 2] = sum[i % 2] + price[i]
        if i >= k
            sum[(i - k) % 2] = sum[(i - k) % 2] - price[i - k]
        start = i - k + 1
        if start >= 0
            best = min(best, sum[start % 2] + floor(sum[1 - start % 2] / 2))
    return best`,java:`import java.util.*;

class Solution {
    static long cheapestStay(int[] price, int k) {
        long[] sum = new long[2];
        long best = Long.MAX_VALUE;
        for (int i = 0; i < price.length; i++) {
            sum[i % 2] += price[i];
            if (i >= k) sum[(i - k) % 2] -= price[i - k];
            int start = i - k + 1;
            if (start >= 0)
                best = Math.min(best, sum[start % 2] + sum[1 - start % 2] / 2);
        }
        return best;
    }
}
`,python:`from prelude import *


def cheapest_stay(price, k):
    total = [0] * 2
    best = float("inf")
    for i in range(len(price)):
        total[i % 2] += price[i]
        if i >= k:
            total[(i - k) % 2] -= price[i - k]
        start = i - k + 1
        if start >= 0:
            best = min(best, total[start % 2] + (total[1 - start % 2] // 2))
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CheapestStay(int[] price, int k) {
        long[] sum = new long[2];
        long best = long.MaxValue;
        for (int i = 0; i < price.Length; i++) {
            sum[i % 2] += price[i];
            if (i >= k) sum[(i - k) % 2] -= price[i - k];
            int start = i - k + 1;
            if (start >= 0)
                best = Math.Min(best, sum[start % 2] + sum[1 - start % 2] / 2);
        }
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long cheapestStay(int* price, int priceSize, int k) {
    long long* sum = calloc(2, sizeof(long long));
    long long best = LLONG_MAX;
    for (int i = 0; i < priceSize; i++) {
        sum[i % 2] += price[i];
        if (i >= k) sum[(i - k) % 2] -= price[i - k];
        int start = i - k + 1;
        if (start >= 0)
            best = min(best, sum[start % 2] + sum[1 - start % 2] / 2);
    }
    return best;
}
`,cpp:`long long cheapestStay(vector<int>& price, int k) {
    vector<long long> sum(2);
    long long best = LLONG_MAX;
    for (int i = 0; i < (int) price.size(); i++) {
        sum[i % 2] += price[i];
        if (i >= k) sum[(i - k) % 2] -= price[i - k];
        int start = i - k + 1;
        if (start >= 0)
            best = min(best, sum[start % 2] + sum[1 - start % 2] / 2);
    }
    return best;
}
`},n12:{pseudo:`function longestSection(artist)
    count = new map
    repeated = 0   // artists that appear twice or more
    best = 0
    l = 0
    for r from 0 to length(artist) - 1
        count[artist[r]] = (count[artist[r]] or 0) + 1
        if count[artist[r]] == 2
            repeated = repeated + 1
        while repeated > 1
            count[artist[l]] = count[artist[l]] - 1
            if count[artist[l]] == 1
                repeated = repeated - 1
            l = l + 1
        best = max(best, r - l + 1)
    return best`,java:`import java.util.*;

class Solution {
    static int longestSection(int[] artist) {
        Map<Integer, Integer> count = new HashMap<>();
        int repeated = 0, best = 0;
        for (int l = 0, r = 0; r < artist.length; r++) {
            if (count.merge(artist[r], 1, Integer::sum) == 2) repeated++;
            while (repeated > 1)
                if (count.merge(artist[l++], -1, Integer::sum) == 1) repeated--;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}
`,python:`from prelude import *


def longest_section(artist):
    count = {}
    repeated = 0  # artists that appear twice or more
    best = 0
    l = 0
    for r in range(len(artist)):
        count[artist[r]] = count.get(artist[r], 0) + 1
        if count[artist[r]] == 2:
            repeated += 1
        while repeated > 1:
            count[artist[l]] -= 1
            if count[artist[l]] == 1:
                repeated -= 1
            l += 1
        best = max(best, r - l + 1)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestSection(int[] artist) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        int repeated = 0, best = 0;
        for (int l = 0, r = 0; r < artist.Length; r++) {
            if ((count[artist[r]] = Get(count, artist[r]) + 1) == 2) repeated++;
            while (repeated > 1) {
                if ((count[artist[l]] = Get(count, artist[l]) - 1) == 1) repeated--;
                l++;
            }
            best = Math.Max(best, r - l + 1);
        }
        return best;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int longestSection(int* artist, int artistSize) {
    Map count = {0};
    int repeated = 0, best = 0;
    for (int l = 0, r = 0; r < artistSize; r++) {
        if (map_add(&count, artist[r], 1) == 2) repeated++;
        while (repeated > 1) {
            if (map_add(&count, artist[l], -1) == 1) repeated--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}
`,cpp:`int longestSection(vector<int>& artist) {
    unordered_map<int, int> count;
    int repeated = 0, best = 0;
    for (int l = 0, r = 0; r < (int) artist.size(); r++) {
        if (++count[artist[r]] == 2) repeated++;
        while (repeated > 1) {
            if (--count[artist[l]] == 1) repeated--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}
`},n15:{pseudo:`function shortestStretch(colour, k)
    count = new map
    pairs = 0
    best = infinity
    l = 0
    for r from 0 to length(colour) - 1
        count[colour[r]] = (count[colour[r]] or 0) + 1
        pairs = pairs + count[colour[r]] - 1
        while pairs >= k
            best = min(best, r - l + 1)
            count[colour[l]] = count[colour[l]] - 1
            pairs = pairs - count[colour[l]]
            l = l + 1
    return -1 if best == infinity else best`,java:`import java.util.*;

class Solution {
    static int shortestStretch(int[] colour, long k) {
        Map<Integer, Integer> count = new HashMap<>();
        long pairs = 0;
        int best = Integer.MAX_VALUE;
        for (int l = 0, r = 0; r < colour.length; r++) {
            pairs += count.merge(colour[r], 1, Integer::sum) - 1;
            while (pairs >= k) {
                best = Math.min(best, r - l + 1);
                pairs -= count.merge(colour[l++], -1, Integer::sum);
            }
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}
`,python:`from prelude import *


def shortest_stretch(colour, k):
    count = {}
    pairs = 0
    best = float("inf")
    l = 0
    for r in range(len(colour)):
        count[colour[r]] = count.get(colour[r], 0) + 1
        pairs += count[colour[r]] - 1
        while pairs >= k:
            best = min(best, r - l + 1)
            count[colour[l]] -= 1
            pairs -= count[colour[l]]
            l += 1
    return -1 if best == float("inf") else best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ShortestStretch(int[] colour, long k) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        long pairs = 0;
        int best = int.MaxValue;
        for (int l = 0, r = 0; r < colour.Length; r++) {
            pairs += (count[colour[r]] = Get(count, colour[r]) + 1) - 1;
            while (pairs >= k) {
                best = Math.Min(best, r - l + 1);
                pairs -= (count[colour[l]] = Get(count, colour[l]) - 1);
                l++;
            }
        }
        return best == int.MaxValue ? -1 : best;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int shortestStretch(int* colour, int colourSize, long long k) {
    Map count = {0};
    long long pairs = 0;
    int best = INT_MAX;
    for (int l = 0, r = 0; r < colourSize; r++) {
        pairs += map_add(&count, colour[r], 1) - 1;
        while (pairs >= k) {
            best = min(best, r - l + 1);
            pairs -= map_add(&count, colour[l], -1);
            l++;
        }
    }
    return best == INT_MAX ? -1 : best;
}
`,cpp:`int shortestStretch(vector<int>& colour, long long k) {
    unordered_map<int, int> count;
    long long pairs = 0;
    int best = INT_MAX;
    for (int l = 0, r = 0; r < (int) colour.size(); r++) {
        pairs += ++count[colour[r]] - 1;
        while (pairs >= k) {
            best = min(best, r - l + 1);
            pairs -= --count[colour[l]];
            l++;
        }
    }
    return best == INT_MAX ? -1 : best;
}
`},n16:{pseudo:`function exactDips(alt, k)
    return atMost(alt, k) - atMost(alt, k - 1)

function atMost(alt, k)
    if k < 0
        return 0
    total = 0
    dips = 0
    l = 0
    for r from 0 to length(alt) - 1
        if r > l and alt[r] < alt[r - 1]
            dips = dips + 1
        while dips > k
            if alt[l + 1] < alt[l]
                dips = dips - 1
            l = l + 1
        total = total + r - l + 1
    return total`,java:`import java.util.*;

class Solution {
    static long exactDips(int[] alt, int k) {
        return atMost(alt, k) - atMost(alt, k - 1);
    }
    static long atMost(int[] alt, int k) {
        if (k < 0) return 0;
        long total = 0;
        int dips = 0;
        for (int l = 0, r = 0; r < alt.length; r++) {
            if (r > l && alt[r] < alt[r - 1]) dips++;
            while (dips > k) {
                if (alt[l + 1] < alt[l]) dips--;
                l++;
            }
            total += r - l + 1;
        }
        return total;
    }
}
`,python:`from prelude import *


def exact_dips(alt, k):
    return at_most(alt, k) - at_most(alt, k - 1)


def at_most(alt, k):
    if k < 0:
        return 0
    total = 0
    dips = 0
    l = 0
    for r in range(len(alt)):
        if r > l and alt[r] < alt[r - 1]:
            dips += 1
        while dips > k:
            if alt[l + 1] < alt[l]:
                dips -= 1
            l += 1
        total += r - l + 1
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long ExactDips(int[] alt, int k) {
        return AtMost(alt, k) - AtMost(alt, k - 1);
    }

    static long AtMost(int[] alt, int k) {
        if (k < 0) return 0;
        long total = 0;
        int dips = 0;
        for (int l = 0, r = 0; r < alt.Length; r++) {
            if (r > l && alt[r] < alt[r - 1]) dips++;
            while (dips > k) {
                if (alt[l + 1] < alt[l]) dips--;
                l++;
            }
            total += r - l + 1;
        }
        return total;
    }
}
`,c:`static long long atMost(int* alt, int altSize, int k) {
    if (k < 0) return 0;
    long long total = 0;
    int dips = 0;
    for (int l = 0, r = 0; r < altSize; r++) {
        if (r > l && alt[r] < alt[r - 1]) dips++;
        while (dips > k) {
            if (alt[l + 1] < alt[l]) dips--;
            l++;
        }
        total += r - l + 1;
    }
    return total;
}

long long exactDips(int* alt, int altSize, int k) {
    return atMost(alt, altSize, k) - atMost(alt, altSize, k - 1);
}
`,cpp:`long long atMost(vector<int>& alt, int k) {
    if (k < 0) return 0;
    long long total = 0;
    int dips = 0;
    for (int l = 0, r = 0; r < (int) alt.size(); r++) {
        if (r > l && alt[r] < alt[r - 1]) dips++;
        while (dips > k) {
            if (alt[l + 1] < alt[l]) dips--;
            l++;
        }
        total += r - l + 1;
    }
    return total;
}

long long exactDips(vector<int>& alt, int k) {
    return atMost(alt, k) - atMost(alt, k - 1);
}
`},n17:{pseudo:`function finalTotal(cmds)
    saved = new list   // used as a stack
    total = 0
    for each c in cmds
        if c == "open"
            saved.add(total)
        else if c == "keep"
            saved.removeLast()
        else if c == "drop"
            total = saved.removeLast()
        else
            total = total + number(c)
    return total if saved is empty else saved[0]`,java:`import java.util.*;

class Solution {
    static long finalTotal(String[] cmds) {
        Deque<Long> saved = new ArrayDeque<>();
        long total = 0;
        for (String c : cmds) {
            switch (c) {
                case "open" -> saved.push(total);
                case "keep" -> saved.pop();
                case "drop" -> total = saved.pop();
                default -> total += Long.parseLong(c);
            }
        }
        return saved.isEmpty() ? total : saved.peekLast();
    }
}
`,python:`from prelude import *


def final_total(cmds):
    saved = []  # used as a stack
    total = 0
    for c in cmds:
        if c == "open":
            saved.append(total)
        elif c == "keep":
            saved.pop()
        elif c == "drop":
            total = saved.pop()
        else:
            total += int(c)
    return total if not saved else saved[0]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long FinalTotal(string[] cmds) {
        List<long> saved = new List<long>();
        long total = 0;
        foreach (string c in cmds) {
            if (c == "open") saved.Add(total);
            else if (c == "keep") saved.RemoveAt(saved.Count - 1);
            else if (c == "drop") {
                total = saved[saved.Count - 1];
                saved.RemoveAt(saved.Count - 1);
            } else total += long.Parse(c);
        }
        return saved.Count == 0 ? total : saved[0];
    }
}
`,c:`typedef struct { long long* data; int first, last, room; } LongList;     // a list that grows

static void long_add(LongList* list, long long x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(long long));
    }
    list->data[list->last++] = x;
}

long long finalTotal(char** cmds, int cmdsSize) {
    LongList saved = {0};
    long long total = 0;
    for (int i = 0; i < cmdsSize; i++) {
        char* c = cmds[i];
        if (strcmp(c, "open") == 0) long_add(&saved, total);
        else if (strcmp(c, "keep") == 0) saved.last--;
        else if (strcmp(c, "drop") == 0) {
            total = saved.data[saved.last - 1];
            saved.last--;
        } else total += atoll(c);
    }
    return saved.last == 0 ? total : saved.data[0];
}
`,cpp:`long long finalTotal(vector<string>& cmds) {
    vector<long long> saved;
    long long total = 0;
    for (const string& c : cmds) {
        if (c == "open") saved.push_back(total);
        else if (c == "keep") saved.pop_back();
        else if (c == "drop") {
            total = saved[(int) saved.size() - 1];
            saved.pop_back();
        } else total += stoll(c);
    }
    return saved.empty() ? total : saved[0];
}
`},n18:{pseudo:`function longestRelay(height)
    n = length(height)
    best = 0
    passes = new array of n times 0
    st = new stack
    for i from n - 1 down to 0
        while st is not empty and height[st.top()] <= height[i]
            st.pop()
        if st is not empty
            passes[i] = passes[st.top()] + 1
        best = max(best, passes[i])
        st.push(i)
    return best`,java:`import java.util.*;

class Solution {
    static int longestRelay(int[] height) {
        int n = height.length, best = 0;
        int[] passes = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && height[st.peek()] <= height[i]) st.pop();
            if (!st.isEmpty()) passes[i] = passes[st.peek()] + 1;
            best = Math.max(best, passes[i]);
            st.push(i);
        }
        return best;
    }
}
`,python:`from prelude import *


def longest_relay(height):
    n = len(height)
    best = 0
    passes = [0] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and height[st[-1]] <= height[i]:
            st.pop()
        if st:
            passes[i] = passes[st[-1]] + 1
        best = max(best, passes[i])
        st.append(i)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestRelay(int[] height) {
        int n = height.Length, best = 0;
        int[] passes = new int[n];
        Stack<int> st = new Stack<int>();
        for (int i = n - 1; i >= 0; i--) {
            while (st.Count > 0 && height[st.Peek()] <= height[i]) st.Pop();
            if (st.Count > 0) passes[i] = passes[st.Peek()] + 1;
            best = Math.Max(best, passes[i]);
            st.Push(i);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int longestRelay(int* height, int heightSize) {
    int n = heightSize, best = 0;
    int* passes = calloc(n, sizeof(int));
    List st = {0};
    for (int i = n - 1; i >= 0; i--) {
        while (st.last > 0 && height[st.data[st.last - 1]] <= height[i]) st.last--;
        if (st.last > 0) passes[i] = passes[st.data[st.last - 1]] + 1;
        best = max(best, passes[i]);
        list_add(&st, i);
    }
    return best;
}
`,cpp:`int longestRelay(vector<int>& height) {
    int n = (int) height.size(), best = 0;
    vector<int> passes(n);
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && height[st.top()] <= height[i]) st.pop();
        if (!st.empty()) passes[i] = passes[st.top()] + 1;
        best = max(best, passes[i]);
        st.push(i);
    }
    return best;
}
`},n19:{pseudo:`function bannerArea(h, w)
    st = new stack
    best = 0
    for i from 0 to length(h)
        cur = -1 if i == length(h) else h[i]
        while st is not empty and h[st.top()] >= cur
            height = h[st.pop()]
            width = i if st is empty else i - st.top() - 1
            if width >= w
                best = max(best, height * width)
        st.push(i)
    return best`,java:`import java.util.*;

class Solution {
    static int bannerArea(int[] h, int w) {
        Deque<Integer> st = new ArrayDeque<>();
        int best = 0;
        for (int i = 0; i <= h.length; i++) {
            int cur = i == h.length ? -1 : h[i];
            while (!st.isEmpty() && h[st.peek()] >= cur) {
                int height = h[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                if (width >= w) best = Math.max(best, height * width);
            }
            st.push(i);
        }
        return best;
    }
}
`,python:`from prelude import *


def banner_area(h, w):
    st = []
    best = 0
    for i in range(len(h) + 1):
        cur = -1 if i == len(h) else h[i]
        while st and h[st[-1]] >= cur:
            height = h[st.pop()]
            width = i if not st else i - st[-1] - 1
            if width >= w:
                best = max(best, height * width)
        st.append(i)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BannerArea(int[] h, int w) {
        Stack<int> st = new Stack<int>();
        int best = 0;
        for (int i = 0; i <= h.Length; i++) {
            int cur = i == h.Length ? -1 : h[i];
            while (st.Count > 0 && h[st.Peek()] >= cur) {
                int height = h[st.Pop()];
                int width = st.Count == 0 ? i : i - st.Peek() - 1;
                if (width >= w) best = Math.Max(best, height * width);
            }
            st.Push(i);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int bannerArea(int* h, int hSize, int w) {
    List st = {0};
    int best = 0;
    for (int i = 0; i <= hSize; i++) {
        int cur = i == hSize ? -1 : h[i];
        while (st.last > 0 && h[st.data[st.last - 1]] >= cur) {
            int height = h[st.data[--st.last]];
            int width = st.last == 0 ? i : i - st.data[st.last - 1] - 1;
            if (width >= w) best = max(best, height * width);
        }
        list_add(&st, i);
    }
    return best;
}
`,cpp:`int bannerArea(vector<int>& h, int w) {
    stack<int> st;
    int best = 0;
    for (int i = 0; i <= (int) h.size(); i++) {
        int cur = i == (int) h.size() ? -1 : h[i];
        while (!st.empty() && h[st.top()] >= cur) {
            int height = h[st.top()];
            st.pop();
            int width = st.empty() ? i : i - st.top() - 1;
            if (width >= w) best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}
`},n22:{pseudo:`function bestTrade(price, g, k)
    dq = new queue   // days, prices increasing
    best = 0
    for j from g to length(price) - 1
        ripe = j - g   // this day may now be used
        while dq is not empty and price[dq.last()] >= price[ripe]
            dq.removeLast()
        dq.add(ripe)
        if dq.first() < j - k
            dq.removeFirst()
        best = max(best, price[j] - price[dq.first()])
    return best`,java:`import java.util.*;

class Solution {
    static int bestTrade(int[] price, int g, int k) {
        Deque<Integer> dq = new ArrayDeque<>();                 // days, prices increasing
        int best = 0;
        for (int j = g; j < price.length; j++) {
            int ripe = j - g;                                   // this day may now be used
            while (!dq.isEmpty() && price[dq.peekLast()] >= price[ripe]) dq.pollLast();
            dq.offerLast(ripe);
            if (dq.peekFirst() < j - k) dq.pollFirst();
            best = Math.max(best, price[j] - price[dq.peekFirst()]);
        }
        return best;
    }
}
`,python:`from prelude import *


def best_trade(price, g, k):
    dq = deque()  # days, prices increasing
    best = 0
    for j in range(g, len(price)):
        ripe = j - g  # this day may now be used
        while dq and price[dq[-1]] >= price[ripe]:
            dq.pop()
        dq.append(ripe)
        if dq[0] < j - k:
            dq.popleft()
        best = max(best, price[j] - price[dq[0]])
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestTrade(int[] price, int g, int k) {
        LinkedList<int> dq = new LinkedList<int>();                 // days, prices increasing
        int best = 0;
        for (int j = g; j < price.Length; j++) {
            int ripe = j - g;                                   // this day may now be used
            while (dq.Count > 0 && price[dq.Last.Value] >= price[ripe]) dq.RemoveLast();
            dq.AddLast(ripe);
            if (dq.First.Value < j - k) dq.RemoveFirst();
            best = Math.Max(best, price[j] - price[dq.First.Value]);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int bestTrade(int* price, int priceSize, int g, int k) {
    List dq = {0};                 // days, prices increasing
    int best = 0;
    for (int j = g; j < priceSize; j++) {
        int ripe = j - g;                                   // this day may now be used
        while (dq.first != dq.last && price[dq.data[dq.last - 1]] >= price[ripe]) dq.last--;
        list_add(&dq, ripe);
        if (dq.data[dq.first] < j - k) dq.first++;
        best = max(best, price[j] - price[dq.data[dq.first]]);
    }
    return best;
}
`,cpp:`int bestTrade(vector<int>& price, int g, int k) {
    deque<int> dq;                 // days, prices increasing
    int best = 0;
    for (int j = g; j < (int) price.size(); j++) {
        int ripe = j - g;                                   // this day may now be used
        while (!dq.empty() && price[dq.back()] >= price[ripe]) dq.pop_back();
        dq.push_back(ripe);
        if (dq.front() < j - k) dq.pop_front();
        best = max(best, price[j] - price[dq.front()]);
    }
    return best;
}
`},n23:{pseudo:`function bigBatches(stamp, m)
    count = 0
    i = 0
    while i < length(stamp)
        lo = i + 1
        hi = length(stamp)
        while lo < hi
            mid = lo + floor((hi - lo) / 2)
            if stamp[mid] > stamp[i]
                hi = mid
            else
                lo = mid + 1
        if lo - i >= m
            count = count + 1
        i = lo
    return count`,java:`import java.util.*;

class Solution {
    static int bigBatches(int[] stamp, int m) {
        int count = 0, i = 0;
        while (i < stamp.length) {
            int lo = i + 1, hi = stamp.length;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (stamp[mid] > stamp[i]) hi = mid;
                else lo = mid + 1;
            }
            if (lo - i >= m) count++;
            i = lo;
        }
        return count;
    }
}
`,python:`from prelude import *


def big_batches(stamp, m):
    count = 0
    i = 0
    while i < len(stamp):
        lo = i + 1
        hi = len(stamp)
        while lo < hi:
            mid = lo + ((hi - lo) // 2)
            if stamp[mid] > stamp[i]:
                hi = mid
            else:
                lo = mid + 1
        if lo - i >= m:
            count += 1
        i = lo
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BigBatches(int[] stamp, int m) {
        int count = 0, i = 0;
        while (i < stamp.Length) {
            int lo = i + 1, hi = stamp.Length;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (stamp[mid] > stamp[i]) hi = mid;
                else lo = mid + 1;
            }
            if (lo - i >= m) count++;
            i = lo;
        }
        return count;
    }
}
`,c:`int bigBatches(int* stamp, int stampSize, int m) {
    int count = 0, i = 0;
    while (i < stampSize) {
        int lo = i + 1, hi = stampSize;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (stamp[mid] > stamp[i]) hi = mid;
            else lo = mid + 1;
        }
        if (lo - i >= m) count++;
        i = lo;
    }
    return count;
}
`,cpp:`int bigBatches(vector<int>& stamp, int m) {
    int count = 0, i = 0;
    while (i < (int) stamp.size()) {
        int lo = i + 1, hi = (int) stamp.size();
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (stamp[mid] > stamp[i]) hi = mid;
            else lo = mid + 1;
        }
        if (lo - i >= m) count++;
        i = lo;
    }
    return count;
}
`},n24:{pseudo:`function closeTo(t, x, w)
    lo = 0
    hi = length(t) - 1
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if t[mid] <= t[hi]
            hi = mid
        else
            lo = mid + 1
    return below(t, lo, x + w + 1) - below(t, lo, x - w)

function below(t, start, limit)
    // how many readings are < limit
    lo = 0
    hi = length(t)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if t[(start + mid) % length(t)] >= limit
            hi = mid
        else
            lo = mid + 1
    return lo`,java:`import java.util.*;

class Solution {
    static int closeTo(int[] t, int x, int w) {
        int lo = 0, hi = t.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (t[mid] <= t[hi]) hi = mid;
            else lo = mid + 1;
        }
        return below(t, lo, (long) x + w + 1) - below(t, lo, (long) x - w);
    }
    static int below(int[] t, int start, long limit) {       // how many readings are < limit
        int lo = 0, hi = t.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (t[(start + mid) % t.length] >= limit) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,python:`from prelude import *


def close_to(t, x, w):
    lo = 0
    hi = len(t) - 1
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if t[mid] <= t[hi]:
            hi = mid
        else:
            lo = mid + 1
    return below(t, lo, x + w + 1) - below(t, lo, x - w)


def below(t, start, limit):
# how many readings are < limit
    lo = 0
    hi = len(t)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if t[(start + mid) % len(t)] >= limit:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CloseTo(int[] t, int x, int w) {
        int lo = 0, hi = t.Length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (t[mid] <= t[hi]) hi = mid;
            else lo = mid + 1;
        }
        return Below(t, lo, (long) x + w + 1) - Below(t, lo, (long) x - w);
    }

    static int Below(int[] t, int start, long limit) {       // how many readings are < limit
        int lo = 0, hi = t.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (t[(start + mid) % t.Length] >= limit) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static int below(int* t, int tSize, int start, long long limit) {       // how many readings are < limit
    int lo = 0, hi = tSize;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (t[(start + mid) % tSize] >= limit) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int closeTo(int* t, int tSize, int x, int w) {
    int lo = 0, hi = tSize - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (t[mid] <= t[hi]) hi = mid;
        else lo = mid + 1;
    }
    return below(t, tSize, lo, (long long) x + w + 1) - below(t, tSize, lo, (long long) x - w);
}
`,cpp:`int below(vector<int>& t, int start, long long limit) {       // how many readings are < limit
    int lo = 0, hi = (int) t.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (t[(start + mid) % (int) t.size()] >= limit) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int closeTo(vector<int>& t, int x, int w) {
    int lo = 0, hi = (int) t.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (t[mid] <= t[hi]) hi = mid;
        else lo = mid + 1;
    }
    return below(t, lo, (long long) x + w + 1) - below(t, lo, (long long) x - w);
}
`},n25:{pseudo:`function smallestRate(len, c, D)
    lo = 1
    hi = max(len)
    if not fits(len, c, D, hi)
        return -1
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if fits(len, c, D, mid)
            hi = mid
        else
            lo = mid + 1
    return lo

function fits(len, c, D, r)
    work = 0
    for each x in len
        work = work + floor((x + r - 1) / r)
    return work + floor((work - 1) / c) <= D`,java:`import java.util.*;

class Solution {
    static int smallestRate(int[] len, int c, int D) {
        int lo = 1, hi = Arrays.stream(len).max().getAsInt();
        if (!fits(len, c, D, hi)) return -1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (fits(len, c, D, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    static boolean fits(int[] len, int c, int D, int r) {
        long work = 0;
        for (int x : len) work += (x + r - 1L) / r;
        return work + (work - 1) / c <= D;
    }
}
`,python:`from prelude import *


def smallest_rate(length, c, D):
    lo = 1
    hi = max(length)
    if not fits(length, c, D, hi):
        return -1
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if fits(length, c, D, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def fits(length, c, D, r):
    work = 0
    for x in length:
        work += (x + r - 1) // r
    return work + ((work - 1) // c) <= D
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestRate(int[] len, int c, int D) {
        int lo = 1, hi = len.Max();
        if (!Fits(len, c, D, hi)) return -1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (Fits(len, c, D, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static bool Fits(int[] len, int c, int D, int r) {
        long work = 0;
        foreach (int x in len) work += (x + r - 1L) / r;
        return work + (work - 1) / c <= D;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static bool fits(int* len, int lenSize, int c, int D, int r) {
    long long work = 0;
    for (int i = 0; i < lenSize; i++) {
        int x = len[i];
        work += (x + r - 1LL) / r;
    }
    return work + (work - 1) / c <= D;
}

int smallestRate(int* len, int lenSize, int c, int D) {
    int lo = 1, hi = 1;
    for (int i = 0; i < lenSize; i++) {
        int x = len[i];
        hi = max(hi, x);
    }
    if (!fits(len, lenSize, c, D, hi)) return -1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (fits(len, lenSize, c, D, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,cpp:`bool fits(vector<int>& len, int c, int D, int r) {
    long long work = 0;
    for (int x : len) work += (x + r - 1LL) / r;
    return work + (work - 1) / c <= D;
}

int smallestRate(vector<int>& len, int c, int D) {
    int lo = 1, hi = *max_element(len.begin(), len.end());
    if (!fits(len, c, D, hi)) return -1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (fits(len, c, D, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`},n26:{pseudo:`function smallestEffort(w, k)
    heaviest = 0
    total = 0
    for each x in w
        heaviest = max(heaviest, x)
        total = total + x
    lo = 2 * heaviest
    hi = total + heaviest
    while lo < hi
        mid = floor((lo + hi) / 2)
        if trucks(w, mid) <= k
            hi = mid
        else
            lo = mid + 1
    return lo

function trucks(w, limit)
    used = 1
    sum = 0
    heavy = 0
    for each x in w
        if sum + x + max(heavy, x) > limit
            used = used + 1
            sum = 0
            heavy = 0
        sum = sum + x
        heavy = max(heavy, x)
    return used`,java:`import java.util.*;

class Solution {
    static long smallestEffort(int[] w, int k) {
        long max = 0, total = 0;
        for (int x : w) { max = Math.max(max, x); total += x; }
        long lo = 2 * max, hi = total + max;
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (trucks(w, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    static int trucks(int[] w, long limit) {
        int used = 1;
        long sum = 0, heavy = 0;
        for (int x : w) {
            if (sum + x + Math.max(heavy, x) > limit) { used++; sum = 0; heavy = 0; }
            sum += x;
            heavy = Math.max(heavy, x);
        }
        return used;
    }
}
`,python:`from prelude import *


def smallest_effort(w, k):
    heaviest = 0
    total = 0
    for x in w:
        heaviest = max(heaviest, x)
        total += x
    lo = 2 * heaviest
    hi = total + heaviest
    while lo < hi:
        mid = (lo + hi) // 2
        if trucks(w, mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


def trucks(w, limit):
    used = 1
    sum_ = 0
    heavy = 0
    for x in w:
        if sum_ + x + max(heavy, x) > limit:
            used += 1
            sum_ = 0
            heavy = 0
        sum_ += x
        heavy = max(heavy, x)
    return used
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SmallestEffort(int[] w, int k) {
        long heaviest = 0, total = 0;
        foreach (int x in w) { heaviest = Math.Max(heaviest, x); total += x; }
        long lo = 2 * heaviest, hi = total + heaviest;
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (Trucks(w, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static int Trucks(int[] w, long limit) {
        int used = 1;
        long sum = 0, heavy = 0;
        foreach (int x in w) {
            if (sum + x + Math.Max(heavy, x) > limit) { used++; sum = 0; heavy = 0; }
            sum += x;
            heavy = Math.Max(heavy, x);
        }
        return used;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int trucks(int* w, int wSize, long long limit) {
    int used = 1;
    long long sum = 0, heavy = 0;
    for (int i = 0; i < wSize; i++) {
        int x = w[i];
        if (sum + x + max(heavy, x) > limit) { used++; sum = 0; heavy = 0; }
        sum += x;
        heavy = max(heavy, x);
    }
    return used;
}

long long smallestEffort(int* w, int wSize, int k) {
    long long heaviest = 0, total = 0;
    for (int i = 0; i < wSize; i++) {
        int x = w[i];
        heaviest = max(heaviest, x); total += x;
    }
    long long lo = 2 * heaviest, hi = total + heaviest;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (trucks(w, wSize, mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,cpp:`int trucks(vector<int>& w, long long limit) {
    int used = 1;
    long long sum = 0, heavy = 0;
    for (int x : w) {
        if (sum + x + max<long long>(heavy, x) > limit) { used++; sum = 0; heavy = 0; }
        sum += x;
        heavy = max<long long>(heavy, x);
    }
    return used;
}

long long smallestEffort(vector<int>& w, int k) {
    long long heaviest = 0, total = 0;
    for (int x : w) { heaviest = max<long long>(heaviest, x); total += x; }
    long long lo = 2 * heaviest, hi = total + heaviest;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (trucks(w, mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`},n29:{pseudo:`function thereAndBack(head)
    dummy = new ListNode(0)
    tail = dummy
    back = none
    cur = head
    odd = true
    while cur is not none
        next = cur.next
        if odd
            tail.next = cur
            tail = cur
        else
            cur.next = back
            back = cur
        odd = not odd
        cur = next
    tail.next = back
    return dummy.next`,java:`import java.util.*;

class Solution {
    static ListNode thereAndBack(ListNode head) {
        ListNode dummy = new ListNode(0), tail = dummy, back = null, cur = head;
        boolean odd = true;
        while (cur != null) {
            ListNode next = cur.next;
            if (odd) { tail.next = cur; tail = cur; }
            else { cur.next = back; back = cur; }
            odd = !odd;
            cur = next;
        }
        tail.next = back;
        return dummy.next;
    }
}
`,python:`from prelude import *


def there_and_back(head):
    dummy = ListNode(0)
    tail = dummy
    back = None
    cur = head
    odd = True
    while cur is not None:
        next_ = cur.next
        if odd:
            tail.next = cur
            tail = cur
        else:
            cur.next = back
            back = cur
        odd = not odd
        cur = next_
    tail.next = back
    return dummy.next
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode ThereAndBack(ListNode head) {
        ListNode dummy = new ListNode(0), tail = dummy, back = null, cur = head;
        bool odd = true;
        while (cur != null) {
            ListNode next = cur.next;
            if (odd) { tail.next = cur; tail = cur; }
            else { cur.next = back; back = cur; }
            odd = !odd;
            cur = next;
        }
        tail.next = back;
        return dummy.next;
    }
}
`,c:`struct ListNode* thereAndBack(struct ListNode* head) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    struct ListNode* tail = dummy;
    struct ListNode* back = NULL;
    struct ListNode* cur = head;
    bool odd = true;
    while (cur != NULL) {
        struct ListNode* next = cur->next;
        if (odd) { tail->next = cur; tail = cur; }
        else { cur->next = back; back = cur; }
        odd = !odd;
        cur = next;
    }
    tail->next = back;
    return dummy->next;
}
`,cpp:`ListNode* thereAndBack(ListNode* head) {
    ListNode* dummy = new ListNode(0), *tail = dummy, *back = nullptr, *cur = head;
    bool odd = true;
    while (cur != nullptr) {
        ListNode* next = cur->next;
        if (odd) { tail->next = cur; tail = cur; }
        else { cur->next = back; back = cur; }
        odd = !odd;
        cur = next;
    }
    tail->next = back;
    return dummy->next;
}
`},n30:{pseudo:`function encore(head, l, r)
    if l == 1
        return head
    before = head
    repeat l - 2 times
        before = before.next
    first = before.next
    last = first
    for i from l to r - 1
        last = last.next
    before.next = last.next   // close the gap
    last.next = head   // block goes in front
    return first`,java:`import java.util.*;

class Solution {
    static ListNode encore(ListNode head, int l, int r) {
        if (l == 1) return head;
        ListNode before = head;
        for (int i = 1; i < l - 1; i++) before = before.next;
        ListNode first = before.next, last = first;
        for (int i = l; i < r; i++) last = last.next;
        before.next = last.next;      // close the gap
        last.next = head;             // block goes in front
        return first;
    }
}
`,python:`from prelude import *


def encore(head, l, r):
    if l == 1:
        return head
    before = head
    for _ in range(l - 2):
        before = before.next
    first = before.next
    last = first
    for i in range(l, r):
        last = last.next
    before.next = last.next  # close the gap
    last.next = head  # block goes in front
    return first
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode Encore(ListNode head, int l, int r) {
        if (l == 1) return head;
        ListNode before = head;
        for (int i = 1; i < l - 1; i++) before = before.next;
        ListNode first = before.next, last = first;
        for (int i = l; i < r; i++) last = last.next;
        before.next = last.next;      // close the gap
        last.next = head;             // block goes in front
        return first;
    }
}
`,c:`struct ListNode* encore(struct ListNode* head, int l, int r) {
    if (l == 1) return head;
    struct ListNode* before = head;
    for (int i = 1; i < l - 1; i++) before = before->next;
    struct ListNode* first = before->next;
    struct ListNode* last = first;
    for (int i = l; i < r; i++) last = last->next;
    before->next = last->next;      // close the gap
    last->next = head;             // block goes in front
    return first;
}
`,cpp:`ListNode* encore(ListNode* head, int l, int r) {
    if (l == 1) return head;
    ListNode* before = head;
    for (int i = 1; i < l - 1; i++) before = before->next;
    ListNode* first = before->next, *last = first;
    for (int i = l; i < r; i++) last = last->next;
    before->next = last->next;      // close the gap
    last->next = head;             // block goes in front
    return first;
}
`},n31:{pseudo:`class PinnedTabs
    has capacity
    recent = new set   // keeps the order, oldest first
    pinned = new set

    when created with (capacity)
        this.capacity = capacity

    function open(id)
        if id is in pinned
            return
        if id is in recent
            remove id from recent   // it goes to the end again
        else if size(recent) + size(pinned) == capacity
            if recent is empty   // everything is pinned
                return
            recent.removeFirst()
        recent.add(id)

    function pin(id)
        if id is in recent
            remove id from recent
            pinned.add(id)

    function unpin(id)
        if id is in pinned
            remove id from pinned
            recent.add(id)

    function loaded(id)
        return id is in recent or id is in pinned`,java:`import java.util.*;

class PinnedTabs {
    private final LinkedHashSet<Integer> recent = new LinkedHashSet<>();   // oldest first
    private final Set<Integer> pinned = new HashSet<>();
    private final int capacity;
    PinnedTabs(int capacity) { this.capacity = capacity; }

    void open(int id) {
        if (pinned.contains(id)) return;
        if (!recent.remove(id) && recent.size() + pinned.size() == capacity) {
            if (recent.isEmpty()) return;                // everything is pinned
            recent.remove(recent.iterator().next());
        }
        recent.add(id);
    }
    void pin(int id) { if (recent.remove(id)) pinned.add(id); }
    void unpin(int id) { if (pinned.remove(id)) recent.add(id); }
    boolean loaded(int id) { return recent.contains(id) || pinned.contains(id); }
}
`,python:`from prelude import *


class PinnedTabs:
    def __init__(self, capacity):
        self.capacity = capacity
        self.recent = OrderedDict()                 # keeps the order, oldest first
        self.pinned = set()

    def open(self, tab):
        if tab in self.pinned:
            return
        if tab in self.recent:
            del self.recent[tab]                    # it goes to the end again
        elif len(self.recent) + len(self.pinned) == self.capacity:
            if not self.recent:                     # everything is pinned
                return
            self.recent.popitem(last=False)
        self.recent[tab] = True

    def pin(self, tab):
        if tab in self.recent:
            del self.recent[tab]
            self.pinned.add(tab)

    def unpin(self, tab):
        if tab in self.pinned:
            self.pinned.remove(tab)
            self.recent[tab] = True

    def loaded(self, tab):
        return tab in self.recent or tab in self.pinned
`,csharp:`using System.Collections.Generic;

class PinnedTabs {
    readonly int capacity;
    readonly LinkedList<int> recent = new LinkedList<int>();         // oldest first
    readonly Dictionary<int, LinkedListNode<int>> place = new Dictionary<int, LinkedListNode<int>>();
    readonly HashSet<int> pinned = new HashSet<int>();

    public PinnedTabs(int capacity) { this.capacity = capacity; }

    // Takes a tab out of recent.
    bool Take(int id) {
        if (!place.ContainsKey(id)) return false;
        recent.Remove(place[id]);
        place.Remove(id);
        return true;
    }

    public void Open(int id) {
        if (pinned.Contains(id)) return;
        if (!Take(id) && recent.Count + pinned.Count == capacity) {
            if (recent.Count == 0) return;                           // everything is pinned
            Take(recent.First.Value);
        }
        place[id] = recent.AddLast(id);
    }
    public void Pin(int id) { if (Take(id)) pinned.Add(id); }
    public void Unpin(int id) { if (pinned.Remove(id)) place[id] = recent.AddLast(id); }
    public bool Loaded(int id) { return place.ContainsKey(id) || pinned.Contains(id); }
}
`,c:`// Tabs in recent form a chain, oldest first. Tabs with the same hash slot form a second chain.
#define SLOTS 65536

typedef struct Tab {
    int id;
    bool recent, pinned;
    struct Tab *before, *after, *slotNext;
} Tab;

typedef struct {
    int capacity, recentCount, pinnedCount;
    Tab ends;                                             // the chain starts and ends here
    Tab* slots[SLOTS];
} PinnedTabs;

PinnedTabs* tabs_new(int capacity) {
    PinnedTabs* t = calloc(1, sizeof(PinnedTabs));
    t->capacity = capacity;
    t->ends.before = t->ends.after = &t->ends;
    return t;
}

static Tab* tab(PinnedTabs* t, int id) {                  // finds or creates a tab
    Tab** slot = &t->slots[(unsigned) id % SLOTS];
    for (Tab* x = *slot; x; x = x->slotNext) if (x->id == id) return x;
    Tab* x = calloc(1, sizeof(Tab));
    x->id = id;
    x->slotNext = *slot;
    return *slot = x;
}

static bool take(PinnedTabs* t, Tab* x) {                 // takes a tab out of recent
    if (!x->recent) return false;
    x->before->after = x->after;
    x->after->before = x->before;
    x->recent = false;
    t->recentCount--;
    return true;
}

static void put_last(PinnedTabs* t, Tab* x) {
    x->before = t->ends.before;
    x->after = &t->ends;
    x->before->after = x;
    x->after->before = x;
    x->recent = true;
    t->recentCount++;
}

void tabs_open(PinnedTabs* t, int id) {
    Tab* x = tab(t, id);
    if (x->pinned) return;
    if (!take(t, x) && t->recentCount + t->pinnedCount == t->capacity) {
        if (t->recentCount == 0) return;                  // everything is pinned
        take(t, t->ends.after);
    }
    put_last(t, x);
}

void tabs_pin(PinnedTabs* t, int id) {
    Tab* x = tab(t, id);
    if (take(t, x)) { x->pinned = true; t->pinnedCount++; }
}

void tabs_unpin(PinnedTabs* t, int id) {
    Tab* x = tab(t, id);
    if (!x->pinned) return;
    x->pinned = false;
    t->pinnedCount--;
    put_last(t, x);
}

bool tabs_loaded(PinnedTabs* t, int id) {
    Tab* x = tab(t, id);
    return x->recent || x->pinned;
}
`,cpp:`class PinnedTabs {
    int capacity;
    list<int> recent;                                     // oldest first
    unordered_map<int, list<int>::iterator> place;        // where a tab is in recent
    unordered_set<int> pinned;

    bool take(int id) {                                   // takes a tab out of recent
        if (!place.count(id)) return false;
        recent.erase(place[id]);
        place.erase(id);
        return true;
    }
    void add(int id) { place[id] = recent.insert(recent.end(), id); }

public:
    PinnedTabs(int capacity) : capacity(capacity) {}

    void open(int id) {
        if (pinned.count(id)) return;
        if (!take(id) && (int) (recent.size() + pinned.size()) == capacity) {
            if (recent.empty()) return;                   // everything is pinned
            take(recent.front());
        }
        add(id);
    }
    void pin(int id) { if (take(id)) pinned.insert(id); }
    void unpin(int id) { if (pinned.erase(id)) add(id); }
    bool loaded(int id) { return place.count(id) || pinned.count(id); }
};
`},n32:{pseudo:`function regret(price, t)
    return sort(copy of price, new array of length(price) times 0, 0, length(price), t)

function sort(a, tmp, lo, hi, t)
    if hi - lo < 2
        return 0
    mid = floor((lo + hi) / 2)
    total = sort(a, tmp, lo, mid, t) + sort(a, tmp, mid, hi, t)
    sum = 0   // left items from i to mid - 1
    for i from lo to mid - 1
        sum = sum + a[i]
    i = lo
    for j from mid to hi - 1
        while i < mid and a[i] <= a[j] + t
            sum = sum - a[i]
            i = i + 1
        total = total + sum - (mid - i) * (a[j] + t)
    i = lo   // now merge the two halves
    j = mid
    for k from lo to hi - 1
        if j == hi or (i < mid and a[i] <= a[j])
            tmp[k] = a[i]
            i = i + 1
        else
            tmp[k] = a[j]
            j = j + 1
    copy tmp[lo to hi - 1] into a, starting at lo
    return total`,java:`import java.util.*;

class Solution {
    static long regret(int[] price, int t) {
        return sort(price.clone(), new int[price.length], 0, price.length, t);
    }
    static long sort(int[] a, int[] tmp, int lo, int hi, int t) {
        if (hi - lo < 2) return 0;
        int mid = (lo + hi) >>> 1;
        long total = sort(a, tmp, lo, mid, t) + sort(a, tmp, mid, hi, t);
        long sum = 0;                                    // left items from i to mid - 1
        for (int i = lo; i < mid; i++) sum += a[i];
        for (int i = lo, j = mid; j < hi; j++) {
            while (i < mid && a[i] <= a[j] + t) sum -= a[i++];
            total += sum - (long) (mid - i) * (a[j] + t);
        }
        for (int i = lo, j = mid, k = lo; k < hi; k++)
            tmp[k] = j == hi || i < mid && a[i] <= a[j] ? a[i++] : a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo);
        return total;
    }
}
`,python:`from prelude import *


def regret(price, t):
    return sort(price[:], [0] * len(price), 0, len(price), t)


def sort(a, tmp, lo, hi, t):
    if hi - lo < 2:
        return 0
    mid = (lo + hi) // 2
    total = sort(a, tmp, lo, mid, t) + sort(a, tmp, mid, hi, t)
    sum_ = 0  # left items from i to mid - 1
    for i in range(lo, mid):
        sum_ += a[i]
    i = lo
    for j in range(mid, hi):
        while i < mid and a[i] <= a[j] + t:
            sum_ -= a[i]
            i += 1
        total += sum_ - (mid - i) * (a[j] + t)
    i = lo  # now merge the two halves
    j = mid
    for k in range(lo, hi):
        if j == hi or (i < mid and a[i] <= a[j]):
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            j += 1
    a[lo:hi] = tmp[lo:hi]
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Regret(int[] price, int t) {
        int n = price.Length;
        int[] a = (int[]) price.Clone(), tmp = new int[n];
        return Sort(a, tmp, 0, n, t);
    }

    static long Sort(int[] a, int[] tmp, int lo, int hi, int t) {
        if (hi - lo < 2) return 0;
        int mid = (lo + hi) >> 1;
        long total = Sort(a, tmp, lo, mid, t) + Sort(a, tmp, mid, hi, t);
        long sum = 0;                                    // left items from i to mid - 1
        for (int i = lo; i < mid; i++) sum += a[i];
        for (int i = lo, j = mid; j < hi; j++) {
            while (i < mid && a[i] <= a[j] + t) sum -= a[i++];
            total += sum - (long) (mid - i) * (a[j] + t);
        }
        for (int i = lo, j = mid, k = lo; k < hi; k++)
            tmp[k] = j == hi || i < mid && a[i] <= a[j] ? a[i++] : a[j++];
        Array.Copy(tmp, lo, a, lo, hi - lo);
        return total;
    }
}
`,c:`static long long sort(int* a, int aSize, int* tmp, int lo, int hi, int t) {
    if (hi - lo < 2) return 0;
    int mid = (lo + hi) >> 1;
    long long total = sort(a, aSize, tmp, lo, mid, t) + sort(a, aSize, tmp, mid, hi, t);
    long long sum = 0;                                    // left items from i to mid - 1
    for (int i = lo; i < mid; i++) sum += a[i];
    for (int i = lo, j = mid; j < hi; j++) {
        while (i < mid && a[i] <= a[j] + t) sum -= a[i++];
        total += sum - (long long) (mid - i) * (a[j] + t);
    }
    for (int i = lo, j = mid, k = lo; k < hi; k++)
        tmp[k] = j == hi || i < mid && a[i] <= a[j] ? a[i++] : a[j++];
    memcpy(a + lo, tmp + lo, (hi - lo) * sizeof(int));
    return total;
}

long long regret(int* price, int priceSize, int t) {
    int n = priceSize;
    int* a = malloc(priceSize * sizeof(int));
    memcpy(a, price, priceSize * sizeof(int));
    int* tmp = calloc(n, sizeof(int));
    return sort(a, priceSize, tmp, 0, n, t);
}
`,cpp:`long long sort(vector<int>& a, vector<int>& tmp, int lo, int hi, int t) {
    if (hi - lo < 2) return 0;
    int mid = (lo + hi) >> 1;
    long long total = sort(a, tmp, lo, mid, t) + sort(a, tmp, mid, hi, t);
    long long sum = 0;                                    // left items from i to mid - 1
    for (int i = lo; i < mid; i++) sum += a[i];
    for (int i = lo, j = mid; j < hi; j++) {
        while (i < mid && a[i] <= a[j] + t) sum -= a[i++];
        total += sum - (long long) (mid - i) * (a[j] + t);
    }
    for (int i = lo, j = mid, k = lo; k < hi; k++)
        tmp[k] = j == hi || i < mid && a[i] <= a[j] ? a[i++] : a[j++];
    copy(tmp.begin() + lo, tmp.begin() + lo + (hi - lo), a.begin() + lo);
    return total;
}

long long regret(vector<int>& price, int t) {
    int n = (int) price.size();
    vector<int> a = price, tmp(n);
    return sort(a, tmp, 0, n, t);
}
`},n33:{pseudo:`function levelling(salary, p, q)
    a = copy of salary
    low = select(a, 0, p - 1)
    high = select(a, p - 1, q - 1)
    change = 0
    for each x in a
        change = change + max(0, low - x) + max(0, x - high)
    return change

function select(a, lo, target)
    hi = length(a) - 1
    while lo < hi
        pivot = a[random(lo, hi)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt
            if a[i] < pivot
                swap a[lt] and a[i]
                lt = lt + 1
                i = i + 1
            else if a[i] > pivot
                swap a[i] and a[gt]
                gt = gt - 1
            else
                i = i + 1
        if target < lt
            hi = lt - 1
        else if target > gt
            lo = gt + 1
        else
            return pivot
    return a[lo]`,java:`import java.util.*;

class Solution {
    static long levelling(int[] salary, int p, int q) {
        int[] a = salary.clone();
        int low = select(a, 0, p - 1), high = select(a, p - 1, q - 1);
        long change = 0;
        for (int x : a) change += Math.max(0, low - x) + Math.max(0, x - high);
        return change;
    }
    static int select(int[] a, int lo, int target) {
        Random rnd = new Random();
        int hi = a.length - 1;
        while (lo < hi) {
            int pivot = a[lo + rnd.nextInt(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (a[i] < pivot) swap(a, lt++, i++);
                else if (a[i] > pivot) swap(a, i, gt--);
                else i++;
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
}
`,python:`import random
from prelude import *


def levelling(salary, p, q):
    a = salary[:]
    low = select(a, 0, p - 1)
    high = select(a, p - 1, q - 1)
    change = 0
    for x in a:
        change += max(0, low - x) + max(0, x - high)
    return change


def select(a, lo, target):
    hi = len(a) - 1
    while lo < hi:
        pivot = a[random.randint(lo, hi)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt:
            if a[i] < pivot:
                a[lt], a[i] = a[i], a[lt]
                lt += 1
                i += 1
            elif a[i] > pivot:
                a[i], a[gt] = a[gt], a[i]
                gt -= 1
            else:
                i += 1
        if target < lt:
            hi = lt - 1
        elif target > gt:
            lo = gt + 1
        else:
            return pivot
    return a[lo]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Levelling(int[] salary, int p, int q) {
        int[] a = (int[]) salary.Clone();
        int low = Kth(a, 0, p - 1), high = Kth(a, p - 1, q - 1);
        long change = 0;
        foreach (int x in a) change += Math.Max(0, low - x) + Math.Max(0, x - high);
        return change;
    }

    static int Kth(int[] a, int lo, int target) {
        Random rnd = new Random();
        int hi = a.Length - 1;
        while (lo < hi) {
            int pivot = a[lo + rnd.Next(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (a[i] < pivot) Swap(a, lt++, i++);
                else if (a[i] > pivot) Swap(a, i, gt--);
                else i++;
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }

    static void Swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static void swap(int* a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

static int kth(int* a, int aSize, int lo, int target) {
    
    int hi = aSize - 1;
    while (lo < hi) {
        int pivot = a[lo + rand() % (hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (a[i] < pivot) swap(a, lt++, i++);
            else if (a[i] > pivot) swap(a, i, gt--);
            else i++;
        }
        if (target < lt) hi = lt - 1;
        else if (target > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

long long levelling(int* salary, int salarySize, int p, int q) {
    int* a = malloc(salarySize * sizeof(int));
    memcpy(a, salary, salarySize * sizeof(int));
    int low = kth(a, salarySize, 0, p - 1), high = kth(a, salarySize, p - 1, q - 1);
    long long change = 0;
    for (int i = 0; i < salarySize; i++) {
        int x = a[i];
        change += max(0, low - x) + max(0, x - high);
    }
    return change;
}
`,cpp:`void swap(vector<int>& a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

int kth(vector<int>& a, int lo, int target) {
    
    int hi = (int) a.size() - 1;
    while (lo < hi) {
        int pivot = a[lo + rand() % (hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (a[i] < pivot) swap(a[lt++], a[i++]);
            else if (a[i] > pivot) swap(a[i], a[gt--]);
            else i++;
        }
        if (target < lt) hi = lt - 1;
        else if (target > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

long long levelling(vector<int>& salary, int p, int q) {
    vector<int> a = salary;
    int low = kth(a, 0, p - 1), high = kth(a, p - 1, q - 1);
    long long change = 0;
    for (int x : a) change += max(0, low - x) + max(0, x - high);
    return change;
}
`},n36:{pseudo:`function tilted(root, k)
    count = 0   // shared by all the functions here
    weight(root, k)
    return count

function weight(n, k)
    if n is none
        return 0
    l = weight(n.left, k)
    r = weight(n.right, k)
    if abs(l - r) > k
        count = count + 1
    return l + r + n.val`,java:`import java.util.*;

class Solution {
    static int tilted(TreeNode root, int k) {
        int[] count = {0};
        weight(root, k, count);
        return count[0];
    }
    static long weight(TreeNode n, int k, int[] count) {
        if (n == null) return 0;
        long l = weight(n.left, k, count), r = weight(n.right, k, count);
        if (Math.abs(l - r) > k) count[0]++;
        return l + r + n.val;
    }
}
`,python:`from prelude import *


def tilted(root, k):
    count = 0

    def weight(n, k):
        nonlocal count
        if n is None:
            return 0
        l = weight(n.left, k)
        r = weight(n.right, k)
        if abs(l - r) > k:
            count += 1
        return l + r + n.val

    weight(root, k)
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Tilted(TreeNode root, int k) {
        int count = 0;
        Weight(root, k, ref count);
        return count;
    }

    static long Weight(TreeNode n, int k, ref int count) {
        if (n == null) return 0;
        long l = Weight(n.left, k, ref count), r = Weight(n.right, k, ref count);
        if (Math.Abs(l - r) > k) count++;
        return l + r + n.val;
    }
}
`,c:`static long long weight(struct TreeNode* n, int k, int* count) {
    if (n == NULL) return 0;
    long long l = weight(n->left, k, count), r = weight(n->right, k, count);
    if (llabs(l - r) > k) (*count)++;
    return l + r + n->val;
}

int tilted(struct TreeNode* root, int k) {
    int count = 0;
    weight(root, k, &count);
    return count;
}
`,cpp:`long long weight(TreeNode* n, int k, int& count) {
    if (n == nullptr) return 0;
    long long l = weight(n->left, k, count), r = weight(n->right, k, count);
    if (abs(l - r) > k) count++;
    return l + r + n->val;
}

int tilted(TreeNode* root, int k) {
    int count = 0;
    weight(root, k, count);
    return count;
}
`},n37:{pseudo:`function awkwardGeneration(root)
    q = new queue
    q.add(root)
    bestGap = -1
    answer = -1
    gen = 0
    while q is not empty
        prev = none
        repeat size(q) times
            n = q.removeFirst()
            if prev is not none and abs(prev.val - n.val) > bestGap
                bestGap = abs(prev.val - n.val)
                answer = gen
            prev = n
            if n.left is not none
                q.add(n.left)
            if n.right is not none
                q.add(n.right)
        gen = gen + 1
    return answer`,java:`import java.util.*;

class Solution {
    static int awkwardGeneration(TreeNode root) {
        Queue<TreeNode> q = new ArrayDeque<>();
        q.add(root);
        int bestGap = -1, answer = -1;
        for (int gen = 0; !q.isEmpty(); gen++) {
            TreeNode prev = null;
            for (int i = q.size(); i > 0; i--) {
                TreeNode n = q.poll();
                if (prev != null && Math.abs(prev.val - n.val) > bestGap) {
                    bestGap = Math.abs(prev.val - n.val);
                    answer = gen;
                }
                prev = n;
                if (n.left != null) q.add(n.left);
                if (n.right != null) q.add(n.right);
            }
        }
        return answer;
    }
}
`,python:`from prelude import *


def awkward_generation(root):
    q = deque()
    q.append(root)
    best_gap = -1
    answer = -1
    gen = 0
    while q:
        prev = None
        for _ in range(len(q)):
            n = q.popleft()
            if prev is not None and abs(prev.val - n.val) > best_gap:
                best_gap = abs(prev.val - n.val)
                answer = gen
            prev = n
            if n.left is not None:
                q.append(n.left)
            if n.right is not None:
                q.append(n.right)
        gen += 1
    return answer
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int AwkwardGeneration(TreeNode root) {
        Queue<TreeNode> q = new Queue<TreeNode>();
        q.Enqueue(root);
        int bestGap = -1, answer = -1;
        for (int gen = 0; q.Count > 0; gen++) {
            TreeNode prev = null;
            for (int i = q.Count; i > 0; i--) {
                TreeNode n = q.Dequeue();
                if (prev != null && Math.Abs(prev.val - n.val) > bestGap) {
                    bestGap = Math.Abs(prev.val - n.val);
                    answer = gen;
                }
                prev = n;
                if (n.left != null) q.Enqueue(n.left);
                if (n.right != null) q.Enqueue(n.right);
            }
        }
        return answer;
    }
}
`,c:`typedef struct { struct TreeNode** data; int first, last, room; } NodeList;     // a list that grows

static void node_add(NodeList* list, struct TreeNode* x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(struct TreeNode*));
    }
    list->data[list->last++] = x;
}

int awkwardGeneration(struct TreeNode* root) {
    NodeList q = {0};
    node_add(&q, root);
    int bestGap = -1, answer = -1;
    for (int gen = 0; q.first != q.last; gen++) {
        struct TreeNode* prev = NULL;
        for (int i = q.last - q.first; i > 0; i--) {
            struct TreeNode* n = q.data[q.first++];
            if (prev != NULL && abs(prev->val - n->val) > bestGap) {
                bestGap = abs(prev->val - n->val);
                answer = gen;
            }
            prev = n;
            if (n->left != NULL) node_add(&q, n->left);
            if (n->right != NULL) node_add(&q, n->right);
        }
    }
    return answer;
}
`,cpp:`int awkwardGeneration(TreeNode* root) {
    queue<TreeNode*> q;
    q.push(root);
    int bestGap = -1, answer = -1;
    for (int gen = 0; !q.empty(); gen++) {
        TreeNode* prev = nullptr;
        for (int i = (int) q.size(); i > 0; i--) {
            TreeNode* n = q.front();
            q.pop();
            if (prev != nullptr && abs(prev->val - n->val) > bestGap) {
                bestGap = abs(prev->val - n->val);
                answer = gen;
            }
            prev = n;
            if (n->left != nullptr) q.push(n->left);
            if (n->right != nullptr) q.push(n->right);
        }
    }
    return answer;
}
`},n38:{pseudo:`function longestTrail(root)
    best = 0   // shared by all the functions here
    down(root)
    return best

function down(n)
    if n is none
        return 0
    l = down(n.left)
    r = down(n.right)
    l = l + 1 if n.left is not none and differs(n, n.left) else 0
    r = r + 1 if n.right is not none and differs(n, n.right) else 0
    best = max(best, l + r)
    return max(l, r)

function differs(a, b)
    return (a.val AND 1) != (b.val AND 1)`,java:`import java.util.*;

class Solution {
    static int longestTrail(TreeNode root) {
        int[] best = {0};
        down(root, best);
        return best[0];
    }
    static int down(TreeNode n, int[] best) {
        if (n == null) return 0;
        int l = down(n.left, best), r = down(n.right, best);
        l = n.left != null && differs(n, n.left) ? l + 1 : 0;
        r = n.right != null && differs(n, n.right) ? r + 1 : 0;
        best[0] = Math.max(best[0], l + r);
        return Math.max(l, r);
    }
    static boolean differs(TreeNode a, TreeNode b) { return (a.val & 1) != (b.val & 1); }
}
`,python:`from prelude import *


def longest_trail(root):
    best = 0

    def down(n):
        nonlocal best
        if n is None:
            return 0
        l = down(n.left)
        r = down(n.right)
        l = l + 1 if n.left is not None and differs(n, n.left) else 0
        r = r + 1 if n.right is not None and differs(n, n.right) else 0
        best = max(best, l + r)
        return max(l, r)

    def differs(a, b):
        return (a.val & 1) != (b.val & 1)

    down(root)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestTrail(TreeNode root) {
        int best = 0;
        Down(root, ref best);
        return best;
    }

    static int Down(TreeNode n, ref int best) {
        if (n == null) return 0;
        int l = Down(n.left, ref best), r = Down(n.right, ref best);
        l = n.left != null && Differs(n, n.left) ? l + 1 : 0;
        r = n.right != null && Differs(n, n.right) ? r + 1 : 0;
        best = Math.Max(best, l + r);
        return Math.Max(l, r);
    }

    static bool Differs(TreeNode a, TreeNode b) { return (a.val & 1) != (b.val & 1); }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static bool differs(struct TreeNode* a, struct TreeNode* b) { return (a->val & 1) != (b->val & 1); }

static int down(struct TreeNode* n, int* best) {
    if (n == NULL) return 0;
    int l = down(n->left, best), r = down(n->right, best);
    l = n->left != NULL && differs(n, n->left) ? l + 1 : 0;
    r = n->right != NULL && differs(n, n->right) ? r + 1 : 0;
    *best = max(*best, l + r);
    return max(l, r);
}

int longestTrail(struct TreeNode* root) {
    int best = 0;
    down(root, &best);
    return best;
}
`,cpp:`bool differs(TreeNode* a, TreeNode* b) { return (a->val & 1) != (b->val & 1); }

int down(TreeNode* n, int& best) {
    if (n == nullptr) return 0;
    int l = down(n->left, best), r = down(n->right, best);
    l = n->left != nullptr && differs(n, n->left) ? l + 1 : 0;
    r = n->right != nullptr && differs(n, n->right) ? r + 1 : 0;
    best = max(best, l + r);
    return max(l, r);
}

int longestTrail(TreeNode* root) {
    int best = 0;
    down(root, best);
    return best;
}
`},n39:{pseudo:`function kthFree(root, k)
    st = new stack
    n = root
    passed = 0
    while n is not none or st is not empty
        while n is not none
            st.push(n)
            n = n.left
        n = st.pop()
        if n.val - 1 - passed >= k
            break
        passed = passed + 1
        n = n.right
    return k + passed`,java:`import java.util.*;

class Solution {
    static long kthFree(TreeNode root, int k) {
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode n = root;
        long passed = 0;
        while (n != null || !st.isEmpty()) {
            while (n != null) { st.push(n); n = n.left; }
            n = st.pop();
            if (n.val - 1 - passed >= k) break;
            passed++;
            n = n.right;
        }
        return k + passed;
    }
}
`,python:`from prelude import *


def kth_free(root, k):
    st = []
    n = root
    passed = 0
    while n is not None or st:
        while n is not None:
            st.append(n)
            n = n.left
        n = st.pop()
        if n.val - 1 - passed >= k:
            break
        passed += 1
        n = n.right
    return k + passed
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long KthFree(TreeNode root, int k) {
        Stack<TreeNode> st = new Stack<TreeNode>();
        TreeNode n = root;
        long passed = 0;
        while (n != null || st.Count > 0) {
            while (n != null) { st.Push(n); n = n.left; }
            n = st.Pop();
            if (n.val - 1 - passed >= k) break;
            passed++;
            n = n.right;
        }
        return k + passed;
    }
}
`,c:`typedef struct { struct TreeNode** data; int first, last, room; } NodeList;     // a list that grows

static void node_add(NodeList* list, struct TreeNode* x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(struct TreeNode*));
    }
    list->data[list->last++] = x;
}

long long kthFree(struct TreeNode* root, int k) {
    NodeList st = {0};
    struct TreeNode* n = root;
    long long passed = 0;
    while (n != NULL || st.last > 0) {
        while (n != NULL) { node_add(&st, n); n = n->left; }
        n = st.data[--st.last];
        if (n->val - 1 - passed >= k) break;
        passed++;
        n = n->right;
    }
    return k + passed;
}
`,cpp:`long long kthFree(TreeNode* root, int k) {
    stack<TreeNode*> st;
    TreeNode* n = root;
    long long passed = 0;
    while (n != nullptr || !st.empty()) {
        while (n != nullptr) { st.push(n); n = n->left; }
        n = st.top();
        st.pop();
        if (n->val - 1 - passed >= k) break;
        passed++;
        n = n->right;
    }
    return k + passed;
}
`},n40:{pseudo:`function postorder(pre, leftSize)
    out = new list
    visit(pre, leftSize, 0, length(pre) - 1, out)
    return out

function visit(pre, leftSize, lo, hi, out)
    if lo > hi
        return
    leftEnd = lo + leftSize[lo]
    visit(pre, leftSize, lo + 1, leftEnd, out)
    visit(pre, leftSize, leftEnd + 1, hi, out)
    out.add(pre[lo])`,java:`import java.util.*;

class Solution {
    static List<Integer> postorder(int[] pre, int[] leftSize) {
        List<Integer> out = new ArrayList<>();
        visit(pre, leftSize, 0, pre.length - 1, out);
        return out;
    }
    static void visit(int[] pre, int[] leftSize, int lo, int hi, List<Integer> out) {
        if (lo > hi) return;
        int leftEnd = lo + leftSize[lo];
        visit(pre, leftSize, lo + 1, leftEnd, out);
        visit(pre, leftSize, leftEnd + 1, hi, out);
        out.add(pre[lo]);
    }
}
`,python:`from prelude import *


def postorder(pre, left_size):
    out = []
    visit(pre, left_size, 0, len(pre) - 1, out)
    return out


def visit(pre, left_size, lo, hi, out):
    if lo > hi:
        return
    left_end = lo + left_size[lo]
    visit(pre, left_size, lo + 1, left_end, out)
    visit(pre, left_size, left_end + 1, hi, out)
    out.append(pre[lo])
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Postorder(int[] pre, int[] leftSize) {
        List<int> out_ = new List<int>();
        Visit(pre, leftSize, 0, pre.Length - 1, out_);
        return out_;
    }

    static void Visit(int[] pre, int[] leftSize, int lo, int hi, List<int> out_) {
        if (lo > hi) return;
        int leftEnd = lo + leftSize[lo];
        Visit(pre, leftSize, lo + 1, leftEnd, out_);
        Visit(pre, leftSize, leftEnd + 1, hi, out_);
        out_.Add(pre[lo]);
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static void visit(int* pre, int* leftSize, int lo, int hi, List* out) {
    if (lo > hi) return;
    int leftEnd = lo + leftSize[lo];
    visit(pre, leftSize, lo + 1, leftEnd, out);
    visit(pre, leftSize, leftEnd + 1, hi, out);
    list_add(out, pre[lo]);
}

int* postorder(int* pre, int preSize, int* leftSize, int leftSizeSize, int* returnSize) {
    List out = {0};
    visit(pre, leftSize, 0, preSize - 1, &out);
    *returnSize = out.last;
    return out.data;
}
`,cpp:`void visit(vector<int>& pre, vector<int>& leftSize, int lo, int hi, vector<int>& out) {
    if (lo > hi) return;
    int leftEnd = lo + leftSize[lo];
    visit(pre, leftSize, lo + 1, leftEnd, out);
    visit(pre, leftSize, leftEnd + 1, hi, out);
    out.push_back(pre[lo]);
}

vector<int> postorder(vector<int>& pre, vector<int>& leftSize) {
    vector<int> out;
    visit(pre, leftSize, 0, (int) pre.size() - 1, out);
    return out;
}
`},n43:{pseudo:`class Node
    sign = none
    next = new array of 10 times none

function allowed(rules, addresses)
    root = new Node()
    for each r in rules
        n = root
        for i from 1 to length(r) - 1
            d = r[i] - '0'
            if n.next[d] is none
                n.next[d] = new Node()
            n = n.next[d]
        n.sign = r[0]
    count = 0
    for each a in addresses
        n = root
        last = '-'
        i = 0
        while n is not none
            if n.sign is not none
                last = n.sign
            n = n.next[a[i] - '0'] if i < length(a) else none
            i = i + 1
        if last == '+'
            count = count + 1
    return count`,java:`import java.util.*;

class Solution {
    static class Node { Node[] next = new Node[10]; char sign; }

    static int allowed(String[] rules, String[] addresses) {
        Node root = new Node();
        for (String r : rules) {
            Node n = root;
            for (int i = 1; i < r.length(); i++) {
                int d = r.charAt(i) - '0';
                if (n.next[d] == null) n.next[d] = new Node();
                n = n.next[d];
            }
            n.sign = r.charAt(0);
        }
        int count = 0;
        for (String a : addresses) {
            Node n = root;
            char last = '-';
            for (int i = 0; n != null; i++) {
                if (n.sign != 0) last = n.sign;
                n = i < a.length() ? n.next[a.charAt(i) - '0'] : null;
            }
            if (last == '+') count++;
        }
        return count;
    }
}
`,python:`from prelude import *


class Node:
    def __init__(self):
        self.next = {}
        self.sign = None


def allowed(rules, addresses):
    root = Node()
    for rule in rules:
        n = root
        for digit in rule[1:]:
            if digit not in n.next:
                n.next[digit] = Node()
            n = n.next[digit]
        n.sign = rule[0]
    count = 0
    for address in addresses:
        n = root
        last = root.sign or "-"
        for digit in address:
            n = n.next.get(digit)
            if n is None:
                break
            if n.sign is not None:
                last = n.sign
        if last == "+":
            count += 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    class Node {
        public Node[] next = new Node[10];
        public char sign;
    }

    public static int Allowed(string[] rules, string[] addresses) {
        Node root = new Node();
        foreach (string r in rules) {
            Node n = root;
            for (int i = 1; i < r.Length; i++) {
                int d = r[i] - '0';
                if (n.next[d] == null) n.next[d] = new Node();
                n = n.next[d];
            }
            n.sign = r[0];
        }
        int count = 0;
        foreach (string a in addresses) {
            Node n = root;
            char last = '-';
            for (int i = 0; n != null; i++) {
                if (n.sign != 0) last = n.sign;
                n = i < a.Length ? n.next[a[i] - '0'] : null;
            }
            if (last == '+') count++;
        }
        return count;
    }
}
`,c:`struct Node {
    struct Node* next[10];
    char sign;
};

int allowed(char** rules, int rulesSize, char** addresses, int addressesSize) {
    struct Node* root = calloc(1, sizeof(struct Node));
    for (int j = 0; j < rulesSize; j++) {
        char* r = rules[j];
        struct Node* n = root;
        for (int i = 1; i < (int) strlen(r); i++) {
            int d = r[i] - '0';
            if (n->next[d] == NULL) n->next[d] = calloc(1, sizeof(struct Node));
            n = n->next[d];
        }
        n->sign = r[0];
    }
    int count = 0;
    for (int j = 0; j < addressesSize; j++) {
        char* a = addresses[j];
        struct Node* n = root;
        char last = '-';
        for (int i = 0; n != NULL; i++) {
            if (n->sign != 0) last = n->sign;
            n = i < (int) strlen(a) ? n->next[a[i] - '0'] : NULL;
        }
        if (last == '+') count++;
    }
    return count;
}
`,cpp:`struct Node {
    Node* next[10] = {};
    char sign = 0;
};

int allowed(vector<string>& rules, vector<string>& addresses) {
    Node* root = new Node();
    for (const string& r : rules) {
        Node* n = root;
        for (int i = 1; i < (int) r.size(); i++) {
            int d = r[i] - '0';
            if (n->next[d] == nullptr) n->next[d] = new Node();
            n = n->next[d];
        }
        n->sign = r[0];
    }
    int count = 0;
    for (const string& a : addresses) {
        Node* n = root;
        char last = '-';
        for (int i = 0; n != nullptr; i++) {
            if (n->sign != 0) last = n->sign;
            n = i < (int) a.size() ? n->next[a[i] - '0'] : nullptr;
        }
        if (last == '+') count++;
    }
    return count;
}
`},n44:{pseudo:`function collect(arrive)
    heap = new max-heap
    total = 0
    now = 0
    while now < length(arrive) or heap is not empty
        if now < length(arrive)
            for each tip in arrive[now]
                heap.add(tip + now)
        if heap is not empty
            tip = heap.pop() - now
            if tip <= 0
                heap = new max-heap   // everyone waiting has left
            else
                total = total + tip
        now = now + 1
    return total`,java:`import java.util.*;

class Solution {
    static long collect(int[][] arrive) {
        PriorityQueue<Long> heap = new PriorityQueue<>(Comparator.reverseOrder());
        long total = 0;
        for (int now = 0; now < arrive.length || !heap.isEmpty(); now++) {
            if (now < arrive.length)
                for (int tip : arrive[now]) heap.offer((long) tip + now);
            if (heap.isEmpty()) continue;
            long tip = heap.poll() - now;
            if (tip <= 0) heap.clear();          // everyone waiting has left
            else total += tip;
        }
        return total;
    }
}
`,python:`from prelude import *


def collect(arrive):
    heap = []
    total = 0
    now = 0
    while now < len(arrive) or heap:
        if now < len(arrive):
            for tip in arrive[now]:
                heappush(heap, -(tip + now))
        if heap:
            tip = -heappop(heap) - now
            if tip <= 0:
                heap = []  # everyone waiting has left
            else:
                total += tip
        now += 1
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Collect(int[][] arrive) {
        Heap heap = new Heap();
        long total = 0;
        for (int now = 0; now < arrive.Length || heap.Count > 0; now++) {
            if (now < arrive.Length)
                foreach (int t in arrive[now]) heap.Add(-((long) t + now));
            if (heap.Count == 0) continue;
            long tip = -heap.Pop()[0] - now;
            if (tip <= 0) heap = new Heap();          // everyone waiting has left
            else total += tip;
        }
        return total;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

long long collect(int** arrive, int arriveSize, int* arriveColSize) {
    Heap heap = {0};
    long long total = 0;
    for (int now = 0; now < arriveSize || heap.size > 0; now++) {
        if (now < arriveSize)
            for (int i = 0; i < arriveColSize[now]; i++) {
                int t = arrive[now][i];
                heap_add(&heap, -((long long) t + now), 0, 0);
            }
        if (heap.size == 0) continue;
        long long tip = -heap_pop(&heap).key - now;
        if (tip <= 0) heap.size = 0;          // everyone waiting has left
        else total += tip;
    }
    return total;
}
`,cpp:`long long collect(vector<vector<int>>& arrive) {
    priority_queue<long long> heap;
    long long total = 0;
    for (int now = 0; now < (int) arrive.size() || !heap.empty(); now++) {
        if (now < (int) arrive.size())
            for (int t : arrive[now]) heap.push((long long) t + now);
        if (heap.empty()) continue;
        long long tip = heap.top() - now;
        heap.pop();
        if (tip <= 0) heap = {};          // everyone waiting has left
        else total += tip;
    }
    return total;
}
`},n45:{pseudo:`function smallestSafe(lists, q)
    heap = new heap, smallest item[0] on top
    for s from 0 to length(lists) - 1
        if length(lists[s]) > 0
            heap.add([lists[s][0], s, 0])
    current = -1
    copies = 0
    while heap is not empty
        top = heap.pop()
        copies = copies + 1 if top[0] == current else 1
        current = top[0]
        if copies == q
            return current
        s = top[1]
        next = top[2] + 1
        if next < length(lists[s])
            heap.add([lists[s][next], s, next])
    return -1`,java:`import java.util.*;

class Solution {
    static int smallestSafe(int[][] lists, int q) {
        PriorityQueue<int[]> heap =                         // {version, server, index}
            new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int s = 0; s < lists.length; s++)
            if (lists[s].length > 0) heap.offer(new int[]{lists[s][0], s, 0});
        int current = -1, copies = 0;
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            copies = top[0] == current ? copies + 1 : 1;
            current = top[0];
            if (copies == q) return current;
            int s = top[1], next = top[2] + 1;
            if (next < lists[s].length) heap.offer(new int[]{lists[s][next], s, next});
        }
        return -1;
    }
}
`,python:`from prelude import *


def smallest_safe(lists, q):
    heap = []
    for s in range(len(lists)):
        if len(lists[s]) > 0:
            heappush(heap, (lists[s][0], s, 0))
    current = -1
    copies = 0
    while heap:
        top = heappop(heap)
        copies = copies + 1 if top[0] == current else 1
        current = top[0]
        if copies == q:
            return current
        s = top[1]
        next_ = top[2] + 1
        if next_ < len(lists[s]):
            heappush(heap, (lists[s][next_], s, next_))
    return -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestSafe(int[][] lists, int q) {
        Heap heap = new Heap();
        for (int s = 0; s < lists.Length; s++)
            if (lists[s].Length > 0) heap.Add(lists[s][0], s, 0);
        int current = -1, copies = 0;
        while (heap.Count > 0) {
            long[] top = heap.Pop();
            int version = (int) top[0], s = (int) top[1], next = (int) (top[2] + 1);
            copies = version == current ? copies + 1 : 1;
            current = version;
            if (copies == q) return version;
            if (next < lists[s].Length) heap.Add(lists[s][next], s, next);
        }
        return -1;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

int smallestSafe(int** lists, int listsSize, int* listsColSize, int q) {
    Heap heap = {0};
    for (int s = 0; s < listsSize; s++)
        if (listsColSize[s] > 0) heap_add(&heap, lists[s][0], s, 0);
    int current = -1, copies = 0;
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int version = top.key, s = top.a, next = top.b + 1;
        copies = version == current ? copies + 1 : 1;
        current = version;
        if (copies == q) return version;
        if (next < listsColSize[s]) heap_add(&heap, lists[s][next], s, next);
    }
    return -1;
}
`,cpp:`int smallestSafe(vector<vector<int>>& lists, int q) {
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> heap;
    for (int s = 0; s < (int) lists.size(); s++)
        if ((int) lists[s].size() > 0) heap.push({lists[s][0], s, 0});
    int current = -1, copies = 0;
    while (!heap.empty()) {
        vector<int> top = heap.top();
        heap.pop();
        int version = top[0], s = top[1], next = top[2] + 1;
        copies = version == current ? copies + 1 : 1;
        current = version;
        if (copies == q) return version;
        if (next < (int) lists[s].size()) heap.push({lists[s][next], s, next});
    }
    return -1;
}
`},n46:{pseudo:`function annoyance(amount)
    lower = new max-heap
    upper = new min-heap
    lowSum = 0
    upSum = 0
    res = new list
    for each x in amount
        lower.add(x)
        moved = lower.pop()
        lowSum = lowSum + x - moved
        upper.add(moved)
        upSum = upSum + moved
        if size(upper) > size(lower)
            back = upper.pop()
            upSum = upSum - back
            lower.add(back)
            lowSum = lowSum + back
        m = lower.top()
        res.add(m * size(lower) - lowSum + upSum - m * size(upper))
    return res`,java:`import java.util.*;

class Solution {
    static List<Long> annoyance(int[] amount) {
        PriorityQueue<Integer> lower = new PriorityQueue<>(Comparator.reverseOrder());
        PriorityQueue<Integer> upper = new PriorityQueue<>();
        long lowSum = 0, upSum = 0;
        List<Long> res = new ArrayList<>();
        for (int x : amount) {
            lower.offer(x);
            int moved = lower.poll();
            lowSum += x - moved;
            upper.offer(moved);
            upSum += moved;
            if (upper.size() > lower.size()) {
                int back = upper.poll();
                upSum -= back;
                lower.offer(back);
                lowSum += back;
            }
            long m = lower.peek();
            res.add(m * lower.size() - lowSum + upSum - m * upper.size());
        }
        return res;
    }
}
`,python:`from prelude import *


def annoyance(amount):
    lower = []
    upper = []
    low_sum = 0
    up_sum = 0
    res = []
    for x in amount:
        heappush(lower, -x)
        moved = -heappop(lower)
        low_sum += x - moved
        heappush(upper, moved)
        up_sum += moved
        if len(upper) > len(lower):
            back = heappop(upper)
            up_sum -= back
            heappush(lower, -back)
            low_sum += back
        m = -lower[0]
        res.append(m * len(lower) - low_sum + up_sum - m * len(upper))
    return res
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<long> Annoyance(int[] amount) {
        Heap lower = new Heap();
        Heap upper = new Heap();
        long lowSum = 0, upSum = 0;
        List<long> res = new List<long>();
        foreach (int x in amount) {
            lower.Add(-x);
            int moved = (int) -lower.Pop()[0];
            lowSum += x - moved;
            upper.Add(moved);
            upSum += moved;
            if (upper.Count > lower.Count) {
                int back = (int) upper.Pop()[0];
                upSum -= back;
                lower.Add(-back);
                lowSum += back;
            }
            long m = -lower.Top()[0];
            res.Add(m * lower.Count - lowSum + upSum - m * upper.Count);
        }
        return res;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`typedef struct { long long* data; int first, last, room; } LongList;     // a list that grows

static void long_add(LongList* list, long long x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(long long));
    }
    list->data[list->last++] = x;
}

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

long long* annoyance(int* amount, int amountSize, int* returnSize) {
    Heap lower = {0};
    Heap upper = {0};
    long long lowSum = 0, upSum = 0;
    LongList res = {0};
    for (int i = 0; i < amountSize; i++) {
        int x = amount[i];
        heap_add(&lower, -x, 0, 0);
        int moved = -heap_pop(&lower).key;
        lowSum += x - moved;
        heap_add(&upper, moved, 0, 0);
        upSum += moved;
        if (upper.size > lower.size) {
            int back = heap_pop(&upper).key;
            upSum -= back;
            heap_add(&lower, -back, 0, 0);
            lowSum += back;
        }
        long long m = -lower.data[0].key;
        long_add(&res, m * lower.size - lowSum + upSum - m * upper.size);
    }
    *returnSize = res.last;
    return res.data;
}
`,cpp:`vector<long long> annoyance(vector<int>& amount) {
    priority_queue<int> lower;
    priority_queue<int, vector<int>, greater<int>> upper;
    long long lowSum = 0, upSum = 0;
    vector<long long> res;
    for (int x : amount) {
        lower.push(x);
        int moved = lower.top();
        lower.pop();
        lowSum += x - moved;
        upper.push(moved);
        upSum += moved;
        if ((int) upper.size() > (int) lower.size()) {
            int back = upper.top();
            upper.pop();
            upSum -= back;
            lower.push(back);
            lowSum += back;
        }
        long long m = lower.top();
        res.push_back(m * (int) lower.size() - lowSum + upSum - m * (int) upper.size());
    }
    return res;
}
`},n47:{pseudo:`function earliest(open, close, bookings, b, len)
    a = copy of bookings
    sort a by item[0]
    free = open
    for each m in a
        if m[0] - b - free >= len
            return free
        free = max(free, m[1] + b)
    return free if close - free >= len else -1`,java:`import java.util.*;

class Solution {
    static long earliest(int open, int close, int[][] bookings, int b, int len) {
        int[][] a = bookings.clone();
        Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
        long free = open;
        for (int[] m : a) {
            if ((long) m[0] - b - free >= len) return free;
            free = Math.max(free, (long) m[1] + b);
        }
        return close - free >= len ? free : -1;
    }
}
`,python:`from prelude import *


def earliest(open_, close, bookings, b, length):
    a = bookings[:]
    a.sort(key=lambda item: item[0])
    free = open_
    for m in a:
        if m[0] - b - free >= length:
            return free
        free = max(free, m[1] + b)
    return free if close - free >= length else -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Earliest(int open, int close, int[][] bookings, int b, int len) {
        int[][] a = (int[][]) bookings.Clone();
        Array.Sort(a, (x, y) => x[0].CompareTo(y[0]));
        long free = open;
        foreach (int[] m in a) {
            if ((long) m[0] - b - free >= len) return free;
            free = Math.Max(free, (long) m[1] + b);
        }
        return close - free >= len ? free : -1;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

long long earliest(int open, int close, int** bookings, int bookingsSize, int* bookingsColSize, int b, int len) {
    int** a = malloc(bookingsSize * sizeof(int*));
    memcpy(a, bookings, bookingsSize * sizeof(int*));
    qsort(a, bookingsSize, sizeof(int*), by_first);
    long long free = open;
    for (int i = 0; i < bookingsSize; i++) {
        int* m = a[i];
        if ((long long) m[0] - b - free >= len) return free;
        free = max(free, (long long) m[1] + b);
    }
    return close - free >= len ? free : -1;
}
`,cpp:`long long earliest(int open, int close, vector<vector<int>>& bookings, int b, int len) {
    vector<vector<int>> a = bookings;
    sort(a.begin(), a.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    long long free = open;
    for (auto& m : a) {
        if ((long long) m[0] - b - free >= len) return free;
        free = max(free, (long long) m[1] + b);
    }
    return close - free >= len ? free : -1;
}
`},n50:{pseudo:`function rushHour(visits)
    n = length(visits)
    arrive = new array of n times 0
    leave = new array of n times 0
    for i from 0 to n - 1
        arrive[i] = visits[i][0]
        leave[i] = visits[i][1]
    sort arrive
    sort leave
    guests = 0
    best = 0
    longest = 0
    last = 0
    i = 0
    j = 0
    while j < n
        time = min(arrive[i], leave[j]) if i < n else leave[j]
        if time > last and guests > 0
            if guests > best
                best = guests
                longest = 0
            if guests == best
                longest = longest + time - last
        last = time
        if i < n and arrive[i] == time
            guests = guests + 1
            i = i + 1
        else
            guests = guests - 1
            j = j + 1
    return longest`,java:`import java.util.*;

class Solution {
    static int rushHour(int[][] visits) {
        int n = visits.length;
        int[] in = new int[n], out = new int[n];
        for (int i = 0; i < n; i++) { in[i] = visits[i][0]; out[i] = visits[i][1]; }
        Arrays.sort(in);
        Arrays.sort(out);
        int guests = 0, best = 0, length = 0, last = 0;
        for (int i = 0, j = 0; j < n; ) {
            int time = i < n ? Math.min(in[i], out[j]) : out[j];
            if (time > last && guests > 0) {
                if (guests > best) { best = guests; length = 0; }
                if (guests == best) length += time - last;
            }
            last = time;
            if (i < n && in[i] == time) { guests++; i++; }
            else { guests--; j++; }
        }
        return length;
    }
}
`,python:`from prelude import *


def rush_hour(visits):
    n = len(visits)
    arrive = [0] * n
    leave = [0] * n
    for i in range(n):
        arrive[i] = visits[i][0]
        leave[i] = visits[i][1]
    arrive.sort()
    leave.sort()
    guests = 0
    best = 0
    longest = 0
    last = 0
    i = 0
    j = 0
    while j < n:
        time = min(arrive[i], leave[j]) if i < n else leave[j]
        if time > last and guests > 0:
            if guests > best:
                best = guests
                longest = 0
            if guests == best:
                longest += time - last
        last = time
        if i < n and arrive[i] == time:
            guests += 1
            i += 1
        else:
            guests -= 1
            j += 1
    return longest
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int RushHour(int[][] visits) {
        int n = visits.Length;
        int[] in_ = new int[n], out_ = new int[n];
        for (int i = 0; i < n; i++) { in_[i] = visits[i][0]; out_[i] = visits[i][1]; }
        Array.Sort(in_);
        Array.Sort(out_);
        int guests = 0, best = 0, length = 0, last = 0;
        for (int i = 0, j = 0; j < n; ) {
            int time = i < n ? Math.Min(in_[i], out_[j]) : out_[j];
            if (time > last && guests > 0) {
                if (guests > best) { best = guests; length = 0; }
                if (guests == best) length += time - last;
            }
            last = time;
            if (i < n && in_[i] == time) { guests++; i++; }
            else { guests--; j++; }
        }
        return length;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int rushHour(int** visits, int visitsSize, int* visitsColSize) {
    int n = visitsSize;
    int* in = calloc(n, sizeof(int));
    int* out = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) { in[i] = visits[i][0]; out[i] = visits[i][1]; }
    qsort(in, n, sizeof(int), by_value);
    qsort(out, n, sizeof(int), by_value);
    int guests = 0, best = 0, length = 0, last = 0;
    for (int i = 0, j = 0; j < n; ) {
        int time = i < n ? min(in[i], out[j]) : out[j];
        if (time > last && guests > 0) {
            if (guests > best) { best = guests; length = 0; }
            if (guests == best) length += time - last;
        }
        last = time;
        if (i < n && in[i] == time) { guests++; i++; }
        else { guests--; j++; }
    }
    return length;
}
`,cpp:`int rushHour(vector<vector<int>>& visits) {
    int n = (int) visits.size();
    vector<int> in(n), out(n);
    for (int i = 0; i < n; i++) { in[i] = visits[i][0]; out[i] = visits[i][1]; }
    sort(in.begin(), in.end());
    sort(out.begin(), out.end());
    int guests = 0, best = 0, length = 0, last = 0;
    for (int i = 0, j = 0; j < n; ) {
        int time = i < n ? min(in[i], out[j]) : out[j];
        if (time > last && guests > 0) {
            if (guests > best) { best = guests; length = 0; }
            if (guests == best) length += time - last;
        }
        last = time;
        if (i < n && in[i] == time) { guests++; i++; }
        else { guests--; j++; }
    }
    return length;
}
`},n51:{pseudo:`function canCross(power)
    plain = 0
    boosted = 0
    for i from 0 to length(power) - 1
        if i > boosted
            return false
        if i <= plain
            plain = max(plain, i + power[i])
            boosted = max(boosted, i + 2 * power[i])
        boosted = max(boosted, i + power[i])
    return true`,java:`import java.util.*;

class Solution {
    static boolean canCross(int[] power) {
        int plain = 0, boosted = 0;
        for (int i = 0; i < power.length; i++) {
            if (i > boosted) return false;
            if (i <= plain) {
                plain = Math.max(plain, i + power[i]);
                boosted = Math.max(boosted, i + 2 * power[i]);
            }
            boosted = Math.max(boosted, i + power[i]);
        }
        return true;
    }
}
`,python:`from prelude import *


def can_cross(power):
    plain = 0
    boosted = 0
    for i in range(len(power)):
        if i > boosted:
            return False
        if i <= plain:
            plain = max(plain, i + power[i])
            boosted = max(boosted, i + 2 * power[i])
        boosted = max(boosted, i + power[i])
    return True
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static bool CanCross(int[] power) {
        int plain = 0, boosted = 0;
        for (int i = 0; i < power.Length; i++) {
            if (i > boosted) return false;
            if (i <= plain) {
                plain = Math.Max(plain, i + power[i]);
                boosted = Math.Max(boosted, i + 2 * power[i]);
            }
            boosted = Math.Max(boosted, i + power[i]);
        }
        return true;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

bool canCross(int* power, int powerSize) {
    int plain = 0, boosted = 0;
    for (int i = 0; i < powerSize; i++) {
        if (i > boosted) return false;
        if (i <= plain) {
            plain = max(plain, i + power[i]);
            boosted = max(boosted, i + 2 * power[i]);
        }
        boosted = max(boosted, i + power[i]);
    }
    return true;
}
`,cpp:`bool canCross(vector<int>& power) {
    int plain = 0, boosted = 0;
    for (int i = 0; i < (int) power.size(); i++) {
        if (i > boosted) return false;
        if (i <= plain) {
            plain = max(plain, i + power[i]);
            boosted = max(boosted, i + 2 * power[i]);
        }
        boosted = max(boosted, i + power[i]);
    }
    return true;
}
`},n52:{pseudo:`function smallestWait(d, f, s)
    order = new array of length(d) times 0
    for i from 0 to length(d) - 1
        order[i] = i
    sort order by (d[item] + s) / f[item]
    time = 0
    total = 0
    for each i in order
        time = time + d[i]
        total = total + f[i] * time
        time = time + s   // setup before the next talk
    return total`,java:`import java.util.*;

class Solution {
    static long smallestWait(int[] d, int[] f, int s) {
        Integer[] order = new Integer[d.length];
        for (int i = 0; i < d.length; i++) order[i] = i;
        Arrays.sort(order, (i, j) ->
            Long.compare((long) f[j] * (d[i] + s), (long) f[i] * (d[j] + s)));
        long time = 0, total = 0;
        for (int i : order) {
            time += d[i];
            total += f[i] * time;
            time += s;                       // setup before the next talk
        }
        return total;
    }
}
`,python:`from prelude import *


def smallest_wait(d, f, s):
    order = [0] * len(d)
    for i in range(len(d)):
        order[i] = i
    order.sort(key=lambda item: (d[item] + s) / f[item])
    time = 0
    total = 0
    for i in order:
        time += d[i]
        total += f[i] * time
        time += s  # setup before the next talk
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SmallestWait(int[] d, int[] f, int s) {
        int[][] talks = Enumerable.Range(0, d.Length).Select(_ => new int[2]).ToArray();             // {length with setup, fee}
        for (int i = 0; i < d.Length; i++) { talks[i][0] = d[i] + s; talks[i][1] = f[i]; }
        Array.Sort(talks, (x, y) => ((long) y[1] * x[0]).CompareTo((long) x[1] * y[0]));
        long time = 0, total = 0;
        foreach (int[] talk in talks) {
            total += talk[1] * (time + talk[0] - s);
            time += talk[0];
        }
        return total;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int by_cost(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    long long p = (long long) y[1] * x[0], q = (long long) x[1] * y[0];
    return (p > q) - (p < q);
}

long long smallestWait(int* d, int dSize, int* f, int fSize, int s) {
    int** talks = grid_int(dSize, 2);             // {length with setup, fee}
    for (int i = 0; i < dSize; i++) { talks[i][0] = d[i] + s; talks[i][1] = f[i]; }
    qsort(talks, dSize, sizeof(int*), by_cost);
    long long time = 0, total = 0;
    for (int j = 0; j < dSize; j++) {
        int* talk = talks[j];
        total += talk[1] * (time + talk[0] - s);
        time += talk[0];
    }
    return total;
}
`,cpp:`long long smallestWait(vector<int>& d, vector<int>& f, int s) {
    vector<vector<int>> talks((int) d.size(), vector<int>(2));             // {length with setup, fee}
    for (int i = 0; i < (int) d.size(); i++) { talks[i][0] = d[i] + s; talks[i][1] = f[i]; }
    sort(talks.begin(), talks.end(), [](const vector<int>& x, const vector<int>& y) { return (long long) y[1] * x[0] < (long long) x[1] * y[0]; });
    long long time = 0, total = 0;
    for (auto& talk : talks) {
        total += talk[1] * (time + talk[0] - s);
        time += talk[0];
    }
    return total;
}
`},n53:{pseudo:`function lunchboxes(cal, g, lo, hi)
    return pick(cal, g, lo, hi, 0, 0, 0)

function pick(cal, g, lo, hi, i, sum, groups)
    if i == length(cal)
        return 1 if sum >= lo else 0
    ways = pick(cal, g, lo, hi, i + 1, sum, groups)   // leave it
    groupFree = (bit g[i] of groups) == 0
    if groupFree and sum + cal[i] <= hi
        ways = ways + pick(cal, g, lo, hi, i + 1, sum + cal[i], groups with bit g[i] on)
    return ways`,java:`import java.util.*;

class Solution {
    static int lunchboxes(int[] cal, int[] g, int lo, int hi) {
        return pick(cal, g, lo, hi, 0, 0, 0);
    }
    static int pick(int[] cal, int[] g, int lo, int hi, int i, int sum, int groups) {
        if (i == cal.length) return sum >= lo ? 1 : 0;
        int ways = pick(cal, g, lo, hi, i + 1, sum, groups);          // leave it
        boolean groupFree = (groups >> g[i] & 1) == 0;
        if (groupFree && sum + cal[i] <= hi)
            ways += pick(cal, g, lo, hi, i + 1, sum + cal[i], groups | 1 << g[i]);
        return ways;
    }
}
`,python:`from prelude import *


def lunchboxes(cal, g, lo, hi):
    return pick(cal, g, lo, hi, 0, 0, 0)


def pick(cal, g, lo, hi, i, total, groups):
    if i == len(cal):
        return 1 if total >= lo else 0
    ways = pick(cal, g, lo, hi, i + 1, total, groups)  # leave it
    group_free = ((groups >> g[i] & 1)) == 0
    if group_free and total + cal[i] <= hi:
        ways += pick(cal, g, lo, hi, i + 1, total + cal[i], (groups | 1 << g[i]))
    return ways
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Lunchboxes(int[] cal, int[] g, int lo, int hi) {
        return Pick(cal, g, lo, hi, 0, 0, 0);
    }

    static int Pick(int[] cal, int[] g, int lo, int hi, int i, int sum, int groups) {
        if (i == cal.Length) return sum >= lo ? 1 : 0;
        int ways = Pick(cal, g, lo, hi, i + 1, sum, groups);          // leave it
        bool groupFree = (groups >> g[i] & 1) == 0;
        if (groupFree && sum + cal[i] <= hi)
            ways += Pick(cal, g, lo, hi, i + 1, sum + cal[i], groups | 1 << g[i]);
        return ways;
    }
}
`,c:`static int pick(int* cal, int calSize, int* g, int lo, int hi, int i, int sum, int groups) {
    if (i == calSize) return sum >= lo ? 1 : 0;
    int ways = pick(cal, calSize, g, lo, hi, i + 1, sum, groups);          // leave it
    bool groupFree = (groups >> g[i] & 1) == 0;
    if (groupFree && sum + cal[i] <= hi)
        ways += pick(cal, calSize, g, lo, hi, i + 1, sum + cal[i], groups | 1 << g[i]);
    return ways;
}

int lunchboxes(int* cal, int calSize, int* g, int gSize, int lo, int hi) {
    return pick(cal, calSize, g, lo, hi, 0, 0, 0);
}
`,cpp:`int pick(vector<int>& cal, vector<int>& g, int lo, int hi, int i, int sum, int groups) {
    if (i == (int) cal.size()) return sum >= lo ? 1 : 0;
    int ways = pick(cal, g, lo, hi, i + 1, sum, groups);          // leave it
    bool groupFree = (groups >> g[i] & 1) == 0;
    if (groupFree && sum + cal[i] <= hi)
        ways += pick(cal, g, lo, hi, i + 1, sum + cal[i], groups | 1 << g[i]);
    return ways;
}

int lunchboxes(vector<int>& cal, vector<int>& g, int lo, int hi) {
    return pick(cal, g, lo, hi, 0, 0, 0);
}
`},n54:{pseudo:`function lineUps(height, gap)
    return place(height, gap, 0, -1)

function place(h, gap, used, last)
    if used == 2^length(h) - 1
        return 1
    ways = 0
    for i from 0 to length(h) - 1
        if (bit i of used) == 1
            continue
        if last >= 0 and abs(h[i] - h[last]) < gap
            continue
        ways = ways + place(h, gap, used with bit i on, i)
    return ways`,java:`import java.util.*;

class Solution {
    static int lineUps(int[] height, int gap) {
        return place(height, gap, 0, -1);
    }
    static int place(int[] h, int gap, int used, int last) {
        if (used == (1 << h.length) - 1) return 1;
        int ways = 0;
        for (int i = 0; i < h.length; i++) {
            if ((used >> i & 1) == 1) continue;
            if (last >= 0 && Math.abs(h[i] - h[last]) < gap) continue;
            ways += place(h, gap, used | 1 << i, i);
        }
        return ways;
    }
}
`,python:`from prelude import *


def line_ups(height, gap):
    return place(height, gap, 0, -1)


def place(h, gap, used, last):
    if used == 2**len(h) - 1:
        return 1
    ways = 0
    for i in range(len(h)):
        if ((used >> i & 1)) == 1:
            continue
        if last >= 0 and abs(h[i] - h[last]) < gap:
            continue
        ways += place(h, gap, (used | 1 << i), i)
    return ways
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LineUps(int[] height, int gap) {
        return Place(height, gap, 0, -1);
    }

    static int Place(int[] h, int gap, int used, int last) {
        if (used == (1 << h.Length) - 1) return 1;
        int ways = 0;
        for (int i = 0; i < h.Length; i++) {
            if ((used >> i & 1) == 1) continue;
            if (last >= 0 && Math.Abs(h[i] - h[last]) < gap) continue;
            ways += Place(h, gap, used | 1 << i, i);
        }
        return ways;
    }
}
`,c:`static int place(int* h, int hSize, int gap, int used, int last) {
    if (used == (1 << hSize) - 1) return 1;
    int ways = 0;
    for (int i = 0; i < hSize; i++) {
        if ((used >> i & 1) == 1) continue;
        if (last >= 0 && abs(h[i] - h[last]) < gap) continue;
        ways += place(h, hSize, gap, used | 1 << i, i);
    }
    return ways;
}

int lineUps(int* height, int heightSize, int gap) {
    return place(height, heightSize, gap, 0, -1);
}
`,cpp:`int place(vector<int>& h, int gap, int used, int last) {
    if (used == (1 << (int) h.size()) - 1) return 1;
    int ways = 0;
    for (int i = 0; i < (int) h.size(); i++) {
        if ((used >> i & 1) == 1) continue;
        if (last >= 0 && abs(h[i] - h[last]) < gap) continue;
        ways += place(h, gap, used | 1 << i, i);
    }
    return ways;
}

int lineUps(vector<int>& height, int gap) {
    return place(height, gap, 0, -1);
}
`},n57:{pseudo:`function lampPlans(grid)
    return hang(grid, 0, 0, -2)

function hang(grid, row, usedCols, last)
    n = length(grid)
    if row == n
        return 1
    ways = 0
    for c from 0 to n - 1
        if grid[row][c] == '#'
            continue
        if (bit c of usedCols) == 1 or abs(c - last) < 2
            continue
        ways = ways + hang(grid, row + 1, usedCols with bit c on, c)
    return ways`,java:`import java.util.*;

class Solution {
    static int lampPlans(String[] grid) {
        return hang(grid, 0, 0, -2);
    }
    static int hang(String[] grid, int row, int usedCols, int last) {
        int n = grid.length;
        if (row == n) return 1;
        int ways = 0;
        for (int c = 0; c < n; c++) {
            if (grid[row].charAt(c) == '#') continue;
            if ((usedCols >> c & 1) == 1 || Math.abs(c - last) < 2) continue;
            ways += hang(grid, row + 1, usedCols | 1 << c, c);
        }
        return ways;
    }
}
`,python:`from prelude import *


def lamp_plans(grid):
    return hang(grid, 0, 0, -2)


def hang(grid, row, used_cols, last):
    n = len(grid)
    if row == n:
        return 1
    ways = 0
    for c in range(n):
        if grid[row][c] == "#":
            continue
        if ((used_cols >> c & 1)) == 1 or abs(c - last) < 2:
            continue
        ways += hang(grid, row + 1, (used_cols | 1 << c), c)
    return ways
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LampPlans(string[] grid) {
        return Hang(grid, 0, 0, -2);
    }

    static int Hang(string[] grid, int row, int usedCols, int last) {
        int n = grid.Length;
        if (row == n) return 1;
        int ways = 0;
        for (int c = 0; c < n; c++) {
            if (grid[row][c] == '#') continue;
            if ((usedCols >> c & 1) == 1 || Math.Abs(c - last) < 2) continue;
            ways += Hang(grid, row + 1, usedCols | 1 << c, c);
        }
        return ways;
    }
}
`,c:`static int hang(char** grid, int gridSize, int row, int usedCols, int last) {
    int n = gridSize;
    if (row == n) return 1;
    int ways = 0;
    for (int c = 0; c < n; c++) {
        if (grid[row][c] == '#') continue;
        if ((usedCols >> c & 1) == 1 || abs(c - last) < 2) continue;
        ways += hang(grid, gridSize, row + 1, usedCols | 1 << c, c);
    }
    return ways;
}

int lampPlans(char** grid, int gridSize) {
    return hang(grid, gridSize, 0, 0, -2);
}
`,cpp:`int hang(vector<string>& grid, int row, int usedCols, int last) {
    int n = (int) grid.size();
    if (row == n) return 1;
    int ways = 0;
    for (int c = 0; c < n; c++) {
        if (grid[row][c] == '#') continue;
        if ((usedCols >> c & 1) == 1 || abs(c - last) < 2) continue;
        ways += hang(grid, row + 1, usedCols | 1 << c, c);
    }
    return ways;
}

int lampPlans(vector<string>& grid) {
    return hang(grid, 0, 0, -2);
}
`},n58:{pseudo:`function bridgeRegions(map)
    rows = length(map)
    cols = length(map[0])
    found = 0
    seen = new table of rows by cols, all false
    dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    for i from 0 to rows * cols - 1
        if seen[floor(i / cols)][i % cols] or map[floor(i / cols)][i % cols] == '0'
            continue
        todo = new stack
        todo.push(i)
        seen[floor(i / cols)][i % cols] = true
        sides = 0
        while todo is not empty
            cell = todo.pop()
            r = floor(cell / cols)
            c = cell % cols
            if r == 0
                sides = sides OR 1
            if r == rows - 1
                sides = sides OR 2
            if c == 0
                sides = sides OR 4
            if c == cols - 1
                sides = sides OR 8
            for each d in dirs
                y = r + d[0]
                x = c + d[1]
                if y < 0 or x < 0 or y == rows or x == cols
                    continue
                if seen[y][x] or map[y][x] == '0'
                    continue
                seen[y][x] = true
                todo.push(y * cols + x)
        if count of 1-bits in sides == 2
            found = found + 1
    return found`,java:`import java.util.*;

class Solution {
    static int bridgeRegions(String[] map) {
        int rows = map.length, cols = map[0].length(), found = 0;
        boolean[][] seen = new boolean[rows][cols];
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        for (int i = 0; i < rows * cols; i++) {
            if (seen[i / cols][i % cols] || map[i / cols].charAt(i % cols) == '0') continue;
            Deque<Integer> todo = new ArrayDeque<>();
            todo.push(i);
            seen[i / cols][i % cols] = true;
            int sides = 0;
            while (!todo.isEmpty()) {
                int cell = todo.pop(), r = cell / cols, c = cell % cols;
                if (r == 0) sides |= 1;
                if (r == rows - 1) sides |= 2;
                if (c == 0) sides |= 4;
                if (c == cols - 1) sides |= 8;
                for (int[] d : dirs) {
                    int y = r + d[0], x = c + d[1];
                    if (y < 0 || x < 0 || y == rows || x == cols) continue;
                    if (seen[y][x] || map[y].charAt(x) == '0') continue;
                    seen[y][x] = true;
                    todo.push(y * cols + x);
                }
            }
            if (Integer.bitCount(sides) == 2) found++;
        }
        return found;
    }
}
`,python:`from prelude import *


def bridge_regions(map_):
    rows = len(map_)
    cols = len(map_[0])
    found = 0
    seen = [[False] * cols for _ in range(rows)]
    dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    for i in range(rows * cols):
        if seen[i // cols][i % cols] or map_[i // cols][i % cols] == "0":
            continue
        todo = []
        todo.append(i)
        seen[i // cols][i % cols] = True
        sides = 0
        while todo:
            cell = todo.pop()
            r = cell // cols
            c = cell % cols
            if r == 0:
                sides = sides | 1
            if r == rows - 1:
                sides = sides | 2
            if c == 0:
                sides = sides | 4
            if c == cols - 1:
                sides = sides | 8
            for d in dirs:
                y = r + d[0]
                x = c + d[1]
                if y < 0 or x < 0 or y == rows or x == cols:
                    continue
                if seen[y][x] or map_[y][x] == "0":
                    continue
                seen[y][x] = True
                todo.append(y * cols + x)
        if bin(sides).count("1") == 2:
            found += 1
    return found
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BridgeRegions(string[] map) {
        int rows = map.Length, cols = map[0].Length, found = 0;
        bool[][] seen = Enumerable.Range(0, rows).Select(_ => new bool[cols]).ToArray();
        int[][] dirs = { new[] {1, 0}, new[] {-1, 0}, new[] {0, 1}, new[] {0, -1} };
        for (int i = 0; i < rows * cols; i++) {
            if (seen[i / cols][i % cols] || map[i / cols][i % cols] == '0') continue;
            Stack<int> todo = new Stack<int>();
            todo.Push(i);
            seen[i / cols][i % cols] = true;
            int sides = 0;
            while (todo.Count > 0) {
                int cell = todo.Pop(), r = cell / cols, c = cell % cols;
                if (r == 0) sides |= 1;
                if (r == rows - 1) sides |= 2;
                if (c == 0) sides |= 4;
                if (c == cols - 1) sides |= 8;
                foreach (int[] d in dirs) {
                    int y = r + d[0], x = c + d[1];
                    if (y < 0 || x < 0 || y == rows || x == cols) continue;
                    if (seen[y][x] || map[y][x] == '0') continue;
                    seen[y][x] = true;
                    todo.Push(y * cols + x);
                }
            }
            if (Convert.ToString(sides, 2).Count(bit => bit == '1') == 2) found++;
        }
        return found;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int bridgeRegions(char** map, int mapSize) {
    int rows = mapSize, cols = (int) strlen(map[0]), found = 0;
    bool** seen = grid_bool(rows, cols);
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    for (int i = 0; i < rows * cols; i++) {
        if (seen[i / cols][i % cols] || map[i / cols][i % cols] == '0') continue;
        List todo = {0};
        list_add(&todo, i);
        seen[i / cols][i % cols] = true;
        int sides = 0;
        while (todo.last > 0) {
            int cell = todo.data[--todo.last], r = cell / cols, c = cell % cols;
            if (r == 0) sides |= 1;
            if (r == rows - 1) sides |= 2;
            if (c == 0) sides |= 4;
            if (c == cols - 1) sides |= 8;
            for (int j = 0; j < 4; j++) {
                int* d = dirs[j];
                int y = r + d[0], x = c + d[1];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (seen[y][x] || map[y][x] == '0') continue;
                seen[y][x] = true;
                list_add(&todo, y * cols + x);
            }
        }
        if (__builtin_popcount(sides) == 2) found++;
    }
    return found;
}
`,cpp:`int bridgeRegions(vector<string>& map) {
    int rows = (int) map.size(), cols = (int) map[0].size(), found = 0;
    vector<vector<bool>> seen(rows, vector<bool>(cols));
    vector<vector<int>> dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    for (int i = 0; i < rows * cols; i++) {
        if (seen[i / cols][i % cols] || map[i / cols][i % cols] == '0') continue;
        stack<int> todo;
        todo.push(i);
        seen[i / cols][i % cols] = true;
        int sides = 0;
        while (!todo.empty()) {
            int cell = todo.top(), r = cell / cols, c = cell % cols;
            todo.pop();
            if (r == 0) sides |= 1;
            if (r == rows - 1) sides |= 2;
            if (c == 0) sides |= 4;
            if (c == cols - 1) sides |= 8;
            for (auto& d : dirs) {
                int y = r + d[0], x = c + d[1];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (seen[y][x] || map[y][x] == '0') continue;
                seen[y][x] = true;
                todo.push(y * cols + x);
            }
        }
        if (__builtin_popcount(sides) == 2) found++;
    }
    return found;
}
`},n59:{pseudo:`function meetingCells(map)
    water = spread(map, 'W')
    team = spread(map, 'R')
    count = 0
    for r from 0 to length(map) - 1
        for c from 0 to length(map[0]) - 1
            if water[r][c] >= 0 and water[r][c] == team[r][c]
                count = count + 1
    return count

function spread(map, source)
    rows = length(map)
    cols = length(map[0])
    time = new table of rows by cols, all 0
    q = new queue
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            time[r][c] = -1
            if map[r][c] == source
                time[r][c] = 0
                q.add([r, c])
    dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    while q is not empty
        cur = q.removeFirst()
        for each d in dirs
            r = cur[0] + d[0]
            c = cur[1] + d[1]
            if r < 0 or c < 0 or r == rows or c == cols
                continue
            if map[r][c] == '#' or time[r][c] >= 0
                continue
            time[r][c] = time[cur[0]][cur[1]] + 1
            q.add([r, c])
    return time`,java:`import java.util.*;

class Solution {
    static int meetingCells(String[] map) {
        int[][] water = spread(map, 'W'), team = spread(map, 'R');
        int count = 0;
        for (int r = 0; r < map.length; r++)
            for (int c = 0; c < map[0].length(); c++)
                if (water[r][c] >= 0 && water[r][c] == team[r][c]) count++;
        return count;
    }
    static int[][] spread(String[] map, char source) {
        int rows = map.length, cols = map[0].length();
        int[][] time = new int[rows][cols];
        Queue<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                time[r][c] = -1;
                if (map[r].charAt(c) == source) { time[r][c] = 0; q.add(new int[]{r, c}); }
            }
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int r = cur[0] + d[0], c = cur[1] + d[1];
                if (r < 0 || c < 0 || r == rows || c == cols) continue;
                if (map[r].charAt(c) == '#' || time[r][c] >= 0) continue;
                time[r][c] = time[cur[0]][cur[1]] + 1;
                q.add(new int[]{r, c});
            }
        }
        return time;
    }
}
`,python:`from prelude import *


def meeting_cells(map_):
    water = spread(map_, "W")
    team = spread(map_, "R")
    count = 0
    for r in range(len(map_)):
        for c in range(len(map_[0])):
            if water[r][c] >= 0 and water[r][c] == team[r][c]:
                count += 1
    return count


def spread(map_, source):
    rows = len(map_)
    cols = len(map_[0])
    time = [[0] * cols for _ in range(rows)]
    q = deque()
    for r in range(rows):
        for c in range(cols):
            time[r][c] = -1
            if map_[r][c] == source:
                time[r][c] = 0
                q.append([r, c])
    dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    while q:
        cur = q.popleft()
        for d in dirs:
            r = cur[0] + d[0]
            c = cur[1] + d[1]
            if r < 0 or c < 0 or r == rows or c == cols:
                continue
            if map_[r][c] == "#" or time[r][c] >= 0:
                continue
            time[r][c] = time[cur[0]][cur[1]] + 1
            q.append([r, c])
    return time
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MeetingCells(string[] map) {
        int[][] water = Spread(map, 'W'), team = Spread(map, 'R');
        int count = 0;
        for (int r = 0; r < map.Length; r++)
            for (int c = 0; c < map[0].Length; c++)
                if (water[r][c] >= 0 && water[r][c] == team[r][c]) count++;
        return count;
    }

    static int[][] Spread(string[] map, char source) {
        int rows = map.Length, cols = map[0].Length;
        int[][] time = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();
        Queue<int[]> q = new Queue<int[]>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                time[r][c] = -1;
                if (map[r][c] == source) { time[r][c] = 0; q.Enqueue(new int[] {r, c}); }
            }
        int[][] dirs = { new[] {1, 0}, new[] {-1, 0}, new[] {0, 1}, new[] {0, -1} };
        while (q.Count > 0) {
            int[] cur = q.Dequeue();
            foreach (int[] d in dirs) {
                int r = (int) (cur[0] + d[0]), c = (int) (cur[1] + d[1]);
                if (r < 0 || c < 0 || r == rows || c == cols) continue;
                if (map[r][c] == '#' || time[r][c] >= 0) continue;
                time[r][c] = time[cur[0]][cur[1]] + 1;
                q.Enqueue(new int[] {r, c});
            }
        }
        return time;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

static int** spread(char** map, int mapSize, char source) {
    int rows = mapSize, cols = (int) strlen(map[0]);
    int** time = grid_int(rows, cols);
    Rows q = {0};
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            time[r][c] = -1;
            if (map[r][c] == source) { time[r][c] = 0; rows_add(&q, r, c, 0); }
        }
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (q.first != q.last) {
        int cur[3];
        memcpy(cur, q.data[q.first++], sizeof(cur));
        for (int i = 0; i < 4; i++) {
            int* d = dirs[i];
            int r = cur[0] + d[0], c = cur[1] + d[1];
            if (r < 0 || c < 0 || r == rows || c == cols) continue;
            if (map[r][c] == '#' || time[r][c] >= 0) continue;
            time[r][c] = time[cur[0]][cur[1]] + 1;
            rows_add(&q, r, c, 0);
        }
    }
    return time;
}

int meetingCells(char** map, int mapSize) {
    int** water = spread(map, mapSize, 'W');
    int** team = spread(map, mapSize, 'R');
    int count = 0;
    for (int r = 0; r < mapSize; r++)
        for (int c = 0; c < (int) strlen(map[0]); c++)
            if (water[r][c] >= 0 && water[r][c] == team[r][c]) count++;
    return count;
}
`,cpp:`vector<vector<int>> spread(vector<string>& map, char source) {
    int rows = (int) map.size(), cols = (int) map[0].size();
    vector<vector<int>> time(rows, vector<int>(cols));
    queue<vector<int>> q;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            time[r][c] = -1;
            if (map[r][c] == source) { time[r][c] = 0; q.push({r, c}); }
        }
    vector<vector<int>> dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.empty()) {
        vector<int> cur = q.front();
        q.pop();
        for (auto& d : dirs) {
            int r = cur[0] + d[0], c = cur[1] + d[1];
            if (r < 0 || c < 0 || r == rows || c == cols) continue;
            if (map[r][c] == '#' || time[r][c] >= 0) continue;
            time[r][c] = time[cur[0]][cur[1]] + 1;
            q.push({r, c});
        }
    }
    return time;
}

int meetingCells(vector<string>& map) {
    vector<vector<int>> water = spread(map, 'W'), team = spread(map, 'R');
    int count = 0;
    for (int r = 0; r < (int) map.size(); r++)
        for (int c = 0; c < (int) map[0].size(); c++)
            if (water[r][c] >= 0 && water[r][c] == team[r][c]) count++;
    return count;
}
`},n60:{pseudo:`function safeRooms(n, doors, x, y)
    back = new list
    repeat n times
        back.add(new list)
    for each d in doors   // reversed
        back[d[1]].add(d[0])
    toX = search(back, x)
    toY = search(back, y)
    safe = 0
    for i from 0 to n - 1
        if toX[i] and toY[i]
            safe = safe + 1
    return safe

function search(next, start)
    seen = new array of size(next) times false
    todo = new stack
    todo.push(start)
    seen[start] = true
    while todo is not empty
        for each m in next[todo.pop()]
            if not seen[m]
                seen[m] = true
                todo.push(m)
    return seen`,java:`import java.util.*;

class Solution {
    static int safeRooms(int n, int[][] doors, int x, int y) {
        List<List<Integer>> from = new ArrayList<>();
        for (int i = 0; i < n; i++) from.add(new ArrayList<>());
        for (int[] d : doors) from.get(d[1]).add(d[0]);          // reversed
        boolean[] toX = search(from, x), toY = search(from, y);
        int safe = 0;
        for (int i = 0; i < n; i++) if (toX[i] && toY[i]) safe++;
        return safe;
    }
    static boolean[] search(List<List<Integer>> next, int start) {
        boolean[] seen = new boolean[next.size()];
        Deque<Integer> todo = new ArrayDeque<>();
        todo.push(start);
        seen[start] = true;
        while (!todo.isEmpty())
            for (int m : next.get(todo.pop()))
                if (!seen[m]) { seen[m] = true; todo.push(m); }
        return seen;
    }
}
`,python:`from prelude import *


def safe_rooms(n, doors, x, y):
    back = [[] for _ in range(n)]
    for d in doors:  # reversed
        back[d[1]].append(d[0])
    to_x = search(back, x)
    to_y = search(back, y)
    safe = 0
    for i in range(n):
        if to_x[i] and to_y[i]:
            safe += 1
    return safe


def search(next_, start):
    seen = [False] * len(next_)
    todo = []
    todo.append(start)
    seen[start] = True
    while todo:
        for m in next_[todo.pop()]:
            if not seen[m]:
                seen[m] = True
                todo.append(m)
    return seen
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SafeRooms(int n, int[][] doors, int x, int y) {
        List<List<int>> from = new List<List<int>>();
        for (int i = 0; i < n; i++) from.Add(new List<int>());
        foreach (int[] d in doors) from[d[1]].Add(d[0]);          // reversed
        bool[] toX = Search(from, x), toY = Search(from, y);
        int safe = 0;
        for (int i = 0; i < n; i++) if (toX[i] && toY[i]) safe++;
        return safe;
    }

    static bool[] Search(List<List<int>> next, int start) {
        bool[] seen = new bool[next.Count];
        Stack<int> todo = new Stack<int>();
        todo.Push(start);
        seen[start] = true;
        while (todo.Count > 0) {
            int room = todo.Pop();
            foreach (int m in next[room])
                if (!seen[m]) { seen[m] = true; todo.Push(m); }
        }
        return seen;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static bool* search(List* next, int nextSize, int start) {
    bool* seen = calloc(nextSize, sizeof(bool));
    List todo = {0};
    list_add(&todo, start);
    seen[start] = true;
    while (todo.last > 0) {
        int room = todo.data[--todo.last];
        for (int i = 0; i < next[room].last; i++) {
            int m = next[room].data[i];
            if (!seen[m]) { seen[m] = true; list_add(&todo, m); }
        }
    }
    return seen;
}

int safeRooms(int n, int** doors, int doorsSize, int* doorsColSize, int x, int y) {
    List* from = calloc(n, sizeof(List));
    for (int j = 0; j < doorsSize; j++) {
        int* d = doors[j];
        list_add(&from[d[1]], d[0]);
    }          // reversed
    bool* toX = search(from, n, x);
    bool* toY = search(from, n, y);
    int safe = 0;
    for (int i = 0; i < n; i++) if (toX[i] && toY[i]) safe++;
    return safe;
}
`,cpp:`vector<bool> search(vector<vector<int>>& next, int start) {
    vector<bool> seen((int) next.size());
    stack<int> todo;
    todo.push(start);
    seen[start] = true;
    while (!todo.empty()) {
        int room = todo.top();
        todo.pop();
        for (int m : next[room])
            if (!seen[m]) { seen[m] = true; todo.push(m); }
    }
    return seen;
}

int safeRooms(int n, vector<vector<int>>& doors, int x, int y) {
    vector<vector<int>> from;
    for (int i = 0; i < n; i++) from.push_back({});
    for (auto& d : doors) from[d[1]].push_back(d[0]);          // reversed
    vector<bool> toX = search(from, x), toY = search(from, y);
    int safe = 0;
    for (int i = 0; i < n; i++) if (toX[i] && toY[i]) safe++;
    return safe;
}
`},n61:{pseudo:`function critical(hours, needs)
    n = length(hours)
    next = new list
    repeat n times
        next.add(new list)
    open = new array of n times 0
    order = new array of n times 0
    end = copy of hours
    tail = copy of hours
    for each p in needs
        next[p[1]].add(p[0])
        open[p[0]] = open[p[0]] + 1
    size = 0
    finish = 0
    count = 0
    for i from 0 to n - 1
        if open[i] == 0
            order[size] = i
            size = size + 1
    for i from 0 to n - 1
        // order doubles as the queue
        t = order[i]
        finish = max(finish, end[t])
        for each m in next[t]
            end[m] = max(end[m], end[t] + hours[m])
            open[m] = open[m] - 1
            if open[m] == 0
                order[size] = m
                size = size + 1
    for i from n - 1 down to 0
        t = order[i]
        for each m in next[t]
            tail[t] = max(tail[t], hours[t] + tail[m])
        if end[t] + tail[t] - hours[t] == finish
            count = count + 1
    return [finish, count]`,java:`import java.util.*;

class Solution {
    static int[] critical(int[] hours, int[][] needs) {
        int n = hours.length;
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        int[] open = new int[n], order = new int[n], end = hours.clone(), tail = hours.clone();
        for (int[] p : needs) { next.get(p[1]).add(p[0]); open[p[0]]++; }
        int size = 0, finish = 0, count = 0;
        for (int i = 0; i < n; i++) if (open[i] == 0) order[size++] = i;
        for (int i = 0; i < n; i++) {                    // order doubles as the queue
            int t = order[i];
            finish = Math.max(finish, end[t]);
            for (int m : next.get(t)) {
                end[m] = Math.max(end[m], end[t] + hours[m]);
                if (--open[m] == 0) order[size++] = m;
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            int t = order[i];
            for (int m : next.get(t)) tail[t] = Math.max(tail[t], hours[t] + tail[m]);
            if (end[t] + tail[t] - hours[t] == finish) count++;
        }
        return new int[]{finish, count};
    }
}
`,python:`from prelude import *


def critical(hours, needs):
    n = len(hours)
    next_ = [[] for _ in range(n)]
    open_ = [0] * n
    order = [0] * n
    end = hours[:]
    tail = hours[:]
    for p in needs:
        next_[p[1]].append(p[0])
        open_[p[0]] += 1
    size = 0
    finish = 0
    count = 0
    for i in range(n):
        if open_[i] == 0:
            order[size] = i
            size += 1
    for i in range(n):
# order doubles as the queue
        t = order[i]
        finish = max(finish, end[t])
        for m in next_[t]:
            end[m] = max(end[m], end[t] + hours[m])
            open_[m] -= 1
            if open_[m] == 0:
                order[size] = m
                size += 1
    for i in range(n - 1, -1, -1):
        t = order[i]
        for m in next_[t]:
            tail[t] = max(tail[t], hours[t] + tail[m])
        if end[t] + tail[t] - hours[t] == finish:
            count += 1
    return [finish, count]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Critical(int[] hours, int[][] needs) {
        int n = hours.Length;
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        int[] open = new int[n], order = new int[n], end = (int[]) hours.Clone(), tail = (int[]) hours.Clone();
        foreach (int[] p in needs) { next[p[1]].Add(p[0]); open[p[0]]++; }
        int size = 0, finish = 0, count = 0;
        for (int i = 0; i < n; i++) if (open[i] == 0) order[size++] = i;
        for (int i = 0; i < n; i++) {                    // order doubles as the queue
            int t = order[i];
            finish = Math.Max(finish, end[t]);
            foreach (int m in next[t]) {
                end[m] = Math.Max(end[m], end[t] + hours[m]);
                if (--open[m] == 0) order[size++] = m;
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            int t = order[i];
            foreach (int m in next[t]) tail[t] = Math.Max(tail[t], hours[t] + tail[m]);
            if (end[t] + tail[t] - hours[t] == finish) count++;
        }
        return new int[] {finish, count};
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int* critical(int* hours, int hoursSize, int** needs, int needsSize, int* needsColSize, int* returnSize) {
    int n = hoursSize;
    List* next = calloc(n, sizeof(List));
    int* open = calloc(n, sizeof(int));
    int* order = calloc(n, sizeof(int));
    int* end = malloc(hoursSize * sizeof(int));
    memcpy(end, hours, hoursSize * sizeof(int));
    int* tail = malloc(hoursSize * sizeof(int));
    memcpy(tail, hours, hoursSize * sizeof(int));
    for (int j = 0; j < needsSize; j++) {
        int* p = needs[j];
        list_add(&next[p[1]], p[0]); open[p[0]]++;
    }
    int size = 0, finish = 0, count = 0;
    for (int i = 0; i < n; i++) if (open[i] == 0) order[size++] = i;
    for (int i = 0; i < n; i++) {                    // order doubles as the queue
        int t = order[i];
        finish = max(finish, end[t]);
        for (int j = 0; j < next[t].last; j++) {
            int m = next[t].data[j];
            end[m] = max(end[m], end[t] + hours[m]);
            if (--open[m] == 0) order[size++] = m;
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int t = order[i];
        for (int j = 0; j < next[t].last; j++) {
            int m = next[t].data[j];
            tail[t] = max(tail[t], hours[t] + tail[m]);
        }
        if (end[t] + tail[t] - hours[t] == finish) count++;
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = finish;
    pair[1] = count;
    *returnSize = 2;
    return pair;
}
`,cpp:`vector<int> critical(vector<int>& hours, vector<vector<int>>& needs) {
    int n = (int) hours.size();
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    vector<int> open(n), order(n), end = hours, tail = hours;
    for (auto& p : needs) { next[p[1]].push_back(p[0]); open[p[0]]++; }
    int size = 0, finish = 0, count = 0;
    for (int i = 0; i < n; i++) if (open[i] == 0) order[size++] = i;
    for (int i = 0; i < n; i++) {                    // order doubles as the queue
        int t = order[i];
        finish = max(finish, end[t]);
        for (int m : next[t]) {
            end[m] = max(end[m], end[t] + hours[m]);
            if (--open[m] == 0) order[size++] = m;
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int t = order[i];
        for (int m : next[t]) tail[t] = max(tail[t], hours[t] + tail[m]);
        if (end[t] + tail[t] - hours[t] == finish) count++;
    }
    return {finish, count};
}
`},n64:{pseudo:`function opening(n, lines)
    parent = new array of n times 0
    size = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
        size[i] = 1
    wasted = 0
    for day from 0 to length(lines) - 1
        a = find(parent, lines[day][0])
        b = find(parent, lines[day][1])
        if a == b
            wasted = wasted + 1
            continue
        if size[a] < size[b]
            t = a
            a = b
            b = t
        parent[b] = a
        size[a] = size[a] + size[b]
        if 2 * size[a] >= n
            return [day, wasted]
    return [-1, wasted]

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,java:`import java.util.*;

class Solution {
    static int[] opening(int n, int[][] lines) {
        int[] parent = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        int wasted = 0;
        for (int day = 0; day < lines.length; day++) {
            int a = find(parent, lines[day][0]), b = find(parent, lines[day][1]);
            if (a == b) { wasted++; continue; }
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
            if (2L * size[a] >= n) return new int[]{day, wasted};
        }
        return new int[]{-1, wasted};
    }
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }
}
`,python:`from prelude import *


def opening(n, lines):
    parent = [0] * n
    size = [0] * n
    for i in range(n):
        parent[i] = i
        size[i] = 1
    wasted = 0
    for day in range(len(lines)):
        a = find(parent, lines[day][0])
        b = find(parent, lines[day][1])
        if a == b:
            wasted += 1
            continue
        if size[a] < size[b]:
            t = a
            a = b
            b = t
        parent[b] = a
        size[a] += size[b]
        if 2 * size[a] >= n:
            return [day, wasted]
    return [-1, wasted]


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Opening(int n, int[][] lines) {
        int[] parent = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        int wasted = 0;
        for (int day = 0; day < lines.Length; day++) {
            int a = Find(parent, lines[day][0]), b = Find(parent, lines[day][1]);
            if (a == b) { wasted++; continue; }
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
            if (2L * size[a] >= n) return new int[] {day, wasted};
        }
        return new int[] {-1, wasted};
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
        return x;
    }
}
`,c:`static int find(int* parent, int x) {
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
}

int* opening(int n, int** lines, int linesSize, int* linesColSize, int* returnSize) {
    int* parent = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    int wasted = 0;
    for (int day = 0; day < linesSize; day++) {
        int a = find(parent, lines[day][0]), b = find(parent, lines[day][1]);
        if (a == b) { wasted++; continue; }
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        size[a] += size[b];
        if (2LL * size[a] >= n) {
            int* pair = malloc(2 * sizeof(int));
            pair[0] = day;
            pair[1] = wasted;
            *returnSize = 2;
            return pair;
        }
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = -1;
    pair[1] = wasted;
    *returnSize = 2;
    return pair;
}
`,cpp:`int find(vector<int>& parent, int x) {
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
}

vector<int> opening(int n, vector<vector<int>>& lines) {
    vector<int> parent(n), size(n);
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    int wasted = 0;
    for (int day = 0; day < (int) lines.size(); day++) {
        int a = find(parent, lines[day][0]), b = find(parent, lines[day][1]);
        if (a == b) { wasted++; continue; }
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        size[a] += size[b];
        if (2LL * size[a] >= n) return {day, wasted};
    }
    return {-1, wasted};
}
`},n65:{pseudo:`function loyal(purchases, goal)
    n = length(purchases)
    parent = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
    byCard = new map   // card -> first purchase with it
    byPhone = new map
    for i from 0 to n - 1
        card = purchases[i][0]
        phone = purchases[i][1]
        if card is in byCard
            link(parent, i, byCard[card])
        else
            byCard[card] = i
        if phone != ""
            if phone is in byPhone
                link(parent, i, byPhone[phone])
            else
                byPhone[phone] = i
    spent = new array of n times 0
    for i from 0 to n - 1
        spent[find(parent, i)] = spent[find(parent, i)] + number(purchases[i][2])
    count = 0
    for each s in spent
        if s >= goal and s > 0
            count = count + 1
    return count

function link(parent, i, first)
    parent[find(parent, i)] = find(parent, first)

function find(p, x)
    while p[x] != x
        p[x] = p[p[x]]
        x = p[x]
    return x`,java:`import java.util.*;

class Solution {
    static int loyal(String[][] purchases, long goal) {
        int n = purchases.length;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        Map<String, Integer> byCard = new HashMap<>(), byPhone = new HashMap<>();
        for (int i = 0; i < n; i++) {
            link(parent, i, byCard.putIfAbsent(purchases[i][0], i));
            if (!purchases[i][1].isEmpty())
                link(parent, i, byPhone.putIfAbsent(purchases[i][1], i));
        }
        long[] spent = new long[n];
        int count = 0;
        for (int i = 0; i < n; i++) spent[find(parent, i)] += Long.parseLong(purchases[i][2]);
        for (long s : spent) if (s >= goal && s > 0) count++;
        return count;
    }
    static void link(int[] parent, int i, Integer first) {
        if (first != null) parent[find(parent, i)] = find(parent, first);
    }
    static int find(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }
}
`,python:`from prelude import *


def loyal(purchases, goal):
    n = len(purchases)
    parent = [0] * n
    for i in range(n):
        parent[i] = i
    by_card = {}  # card -> first purchase with it
    by_phone = {}
    for i in range(n):
        card = purchases[i][0]
        phone = purchases[i][1]
        if card in by_card:
            link(parent, i, by_card[card])
        else:
            by_card[card] = i
        if phone != "":
            if phone in by_phone:
                link(parent, i, by_phone[phone])
            else:
                by_phone[phone] = i
    spent = [0] * n
    for i in range(n):
        spent[find(parent, i)] += int(purchases[i][2])
    count = 0
    for s in spent:
        if s >= goal and s > 0:
            count += 1
    return count


def link(parent, i, first):
    parent[find(parent, i)] = find(parent, first)


def find(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Loyal(string[][] purchases, long goal) {
        int n = purchases.Length;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        Dictionary<string, int> byCard = new Dictionary<string, int>(), byPhone = new Dictionary<string, int>();
        for (int i = 0; i < n; i++) {
            string card = purchases[i][0], phone = purchases[i][1];
            if (byCard.ContainsKey(card)) Link(parent, i, byCard[card]);
            else byCard[card] = i;
            if (phone == "") continue;
            if (byPhone.ContainsKey(phone)) Link(parent, i, byPhone[phone]);
            else byPhone[phone] = i;
        }
        long[] spent = new long[n];
        int count = 0;
        for (int i = 0; i < n; i++) spent[Find(parent, i)] += long.Parse(purchases[i][2]);
        foreach (long s in spent) if (s >= goal && s > 0) count++;
        return count;
    }

    static void Link(int[] parent, int i, int first) {
        parent[Find(parent, i)] = Find(parent, first);
    }

    static int Find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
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

// A number that stands for a text. Two different texts with the same number are extremely unlikely.
static long long hash(const char* text) {
    unsigned long long h = 14695981039346656037ULL;
    for (; *text; text++) h = (h ^ (unsigned char) *text) * 1099511628211ULL;
    return (long long) h;
}

static int find(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

// Joins purchase i with the first purchase that has the same card or phone.
static void join(Map* first, int* parent, const char* text, int i) {
    long long key = hash(text);
    int seen = (int) map_get(first, key);                     // counted from 1, so 0 means not seen
    if (seen) parent[find(parent, i)] = find(parent, seen - 1);
    else map_put(first, key, i + 1);
}

int loyal(char*** purchases, int purchasesSize, int* purchasesColSize, long long goal) {
    int n = purchasesSize, count = 0;
    int* parent = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    Map byCard = {0}, byPhone = {0};
    for (int i = 0; i < n; i++) {
        join(&byCard, parent, purchases[i][0], i);
        if (purchases[i][1][0]) join(&byPhone, parent, purchases[i][1], i);
    }
    long long* spent = calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) spent[find(parent, i)] += atoll(purchases[i][2]);
    for (int i = 0; i < n; i++) if (spent[i] >= goal && spent[i] > 0) count++;
    return count;
}
`,cpp:`int find(vector<int>& p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

void link(vector<int>& parent, int i, int first) {
    parent[find(parent, i)] = find(parent, first);
}

int loyal(vector<vector<string>>& purchases, long long goal) {
    int n = (int) purchases.size();
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    unordered_map<string, int> byCard, byPhone;
    for (int i = 0; i < n; i++) {
        string card = purchases[i][0], phone = purchases[i][1];
        if (byCard.count(card)) link(parent, i, byCard[card]);
        else byCard[card] = i;
        if (phone.empty()) continue;
        if (byPhone.count(phone)) link(parent, i, byPhone[phone]);
        else byPhone[phone] = i;
    }
    vector<long long> spent(n);
    int count = 0;
    for (int i = 0; i < n; i++) spent[find(parent, i)] += stoll(purchases[i][2]);
    for (long long s : spent) if (s >= goal && s > 0) count++;
    return count;
}
`},n66:{pseudo:`function earliest(n, lines)
    g = new list
    repeat n times
        g.add(new list)
    for each l in lines
        g[l[0]].add([l[1], l[2], l[3]])
        g[l[1]].add([l[0], l[2], l[3]])
    at = new array of n times infinity
    at[0] = 0
    pq = new heap, smallest item[0] on top
    pq.add([0, 0])
    while pq is not empty
        top = pq.pop()
        now = top[0]
        u = top[1]
        if u == n - 1
            return now
        if now > at[u]
            continue
        for each e in g[u]
            leave = floor((now + e[2] - 1) / e[2]) * e[2]   // next departure
            arrive = leave + e[1]
            if arrive < at[e[0]]
                at[e[0]] = arrive
                pq.add([arrive, e[0]])
    return -1`,java:`import java.util.*;

class Solution {
    static int earliest(int n, int[][] lines) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] l : lines) {
            g.get(l[0]).add(new int[]{l[1], l[2], l[3]});
            g.get(l[1]).add(new int[]{l[0], l[2], l[3]});
        }
        int[] at = new int[n];
        Arrays.fill(at, Integer.MAX_VALUE);
        at[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            int now = top[0], u = top[1];
            if (u == n - 1) return now;
            if (now > at[u]) continue;
            for (int[] e : g.get(u)) {
                int leave = (now + e[2] - 1) / e[2] * e[2];       // next departure
                int arrive = leave + e[1];
                if (arrive < at[e[0]]) {
                    at[e[0]] = arrive;
                    pq.offer(new int[]{arrive, e[0]});
                }
            }
        }
        return -1;
    }
}
`,python:`from prelude import *


def earliest(n, lines):
    g = [[] for _ in range(n)]
    for l in lines:
        g[l[0]].append([l[1], l[2], l[3]])
        g[l[1]].append([l[0], l[2], l[3]])
    at = [float("inf")] * n
    at[0] = 0
    pq = []
    heappush(pq, (0, 0))
    while pq:
        top = heappop(pq)
        now = top[0]
        u = top[1]
        if u == n - 1:
            return now
        if now > at[u]:
            continue
        for e in g[u]:
            leave = ((now + e[2] - 1) // e[2]) * e[2]  # next departure
            arrive = leave + e[1]
            if arrive < at[e[0]]:
                at[e[0]] = arrive
                heappush(pq, (arrive, e[0]))
    return -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Earliest(int n, int[][] lines) {
        List<List<int[]>> g = new List<List<int[]>>();
        for (int i = 0; i < n; i++) g.Add(new List<int[]>());
        foreach (int[] l in lines) {
            g[l[0]].Add(new int[] {l[1], l[2], l[3]});
            g[l[1]].Add(new int[] {l[0], l[2], l[3]});
        }
        int[] at = new int[n];
        for (int z = 0; z < at.Length; z++) at[z] = int.MaxValue;
        at[0] = 0;
        Heap pq = new Heap();
        pq.Add(0, 0);
        while (pq.Count > 0) {
            long[] top = pq.Pop();
            int now = (int) top[0], u = (int) top[1];
            if (u == n - 1) return now;
            if (now > at[u]) continue;
            foreach (int[] e in g[u]) {
                int leave = (now + e[2] - 1) / e[2] * e[2];       // next departure
                int arrive = leave + e[1];
                if (arrive < at[e[0]]) {
                    at[e[0]] = arrive;
                    pq.Add(arrive, e[0]);
                }
            }
        }
        return -1;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

int earliest(int n, int** lines, int linesSize, int* linesColSize) {
    Rows* g = calloc(n, sizeof(Rows));
    for (int j = 0; j < linesSize; j++) {
        int* l = lines[j];
        rows_add(&g[l[0]], l[1], l[2], l[3]);
        rows_add(&g[l[1]], l[0], l[2], l[3]);
    }
    int* at = calloc(n, sizeof(int));
    for (int j = 0; j < n; j++) at[j] = INT_MAX;
    at[0] = 0;
    Heap pq = {0};
    heap_add(&pq, 0, 0, 0);
    while (pq.size > 0) {
        Item top = heap_pop(&pq);
        int now = top.key, u = top.a;
        if (u == n - 1) return now;
        if (now > at[u]) continue;
        for (int j = 0; j < g[u].last; j++) {
            int* e = g[u].data[j];
            int leave = (now + e[2] - 1) / e[2] * e[2];       // next departure
            int arrive = leave + e[1];
            if (arrive < at[e[0]]) {
                at[e[0]] = arrive;
                heap_add(&pq, arrive, e[0], 0);
            }
        }
    }
    return -1;
}
`,cpp:`int earliest(int n, vector<vector<int>>& lines) {
    vector<vector<vector<int>>> g;
    for (int i = 0; i < n; i++) g.push_back({});
    for (auto& l : lines) {
        g[l[0]].push_back({l[1], l[2], l[3]});
        g[l[1]].push_back({l[0], l[2], l[3]});
    }
    vector<int> at(n);
    fill(at.begin(), at.end(), INT_MAX);
    at[0] = 0;
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> pq;
    pq.push({0, 0});
    while (!pq.empty()) {
        vector<int> top = pq.top();
        pq.pop();
        int now = top[0], u = top[1];
        if (u == n - 1) return now;
        if (now > at[u]) continue;
        for (auto& e : g[u]) {
            int leave = (now + e[2] - 1) / e[2] * e[2];       // next departure
            int arrive = leave + e[1];
            if (arrive < at[e[0]]) {
                at[e[0]] = arrive;
                pq.push({arrive, e[0]});
            }
        }
    }
    return -1;
}
`},n67:{pseudo:`function quickest(n, roads, k)
    g = new list
    repeat n times
        g.add(new list)
    for each r in roads
        g[r[0]].add([r[1], r[2], r[3]])
        g[r[1]].add([r[0], r[2], r[3]])
    best = new table of n by k + 1, all infinity
    best[0][0] = 0
    pq = new heap, smallest item[0] on top
    pq.add([0, 0, 0])   // items are [minutes, city, passes used]
    while pq is not empty
        top = pq.pop()
        time = top[0]
        u = top[1]
        used = top[2]
        if u == n - 1
            return time
        if time > best[u][used]
            continue
        for each e in g[u]
            nextUsed = used + e[2]
            t = time + e[1]
            if nextUsed > k or t >= best[e[0]][nextUsed]
                continue
            best[e[0]][nextUsed] = t
            pq.add([t, e[0], nextUsed])
    return -1`,java:`import java.util.*;

class Solution {
    static int quickest(int n, int[][] roads, int k) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] r : roads) {
            g.get(r[0]).add(new int[]{r[1], r[2], r[3]});
            g.get(r[1]).add(new int[]{r[0], r[2], r[3]});
        }
        int[][] best = new int[n][k + 1];
        for (int[] row : best) Arrays.fill(row, Integer.MAX_VALUE);
        best[0][0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, 0, 0});                       // {minutes, city, passes used}
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            int time = top[0], u = top[1], used = top[2];
            if (u == n - 1) return time;
            if (time > best[u][used]) continue;
            for (int[] e : g.get(u)) {
                int nextUsed = used + e[2], t = time + e[1];
                if (nextUsed > k || t >= best[e[0]][nextUsed]) continue;
                best[e[0]][nextUsed] = t;
                pq.offer(new int[]{t, e[0], nextUsed});
            }
        }
        return -1;
    }
}
`,python:`from prelude import *


def quickest(n, roads, k):
    g = [[] for _ in range(n)]
    for r in roads:
        g[r[0]].append([r[1], r[2], r[3]])
        g[r[1]].append([r[0], r[2], r[3]])
    best = [[float("inf")] * (k + 1) for _ in range(n)]
    best[0][0] = 0
    pq = []
    heappush(pq, (0, 0, 0))  # items are [minutes, city, passes used]
    while pq:
        top = heappop(pq)
        time = top[0]
        u = top[1]
        used = top[2]
        if u == n - 1:
            return time
        if time > best[u][used]:
            continue
        for e in g[u]:
            next_used = used + e[2]
            t = time + e[1]
            if next_used > k or t >= best[e[0]][next_used]:
                continue
            best[e[0]][next_used] = t
            heappush(pq, (t, e[0], next_used))
    return -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Quickest(int n, int[][] roads, int k) {
        List<List<int[]>> g = new List<List<int[]>>();
        for (int i = 0; i < n; i++) g.Add(new List<int[]>());
        foreach (int[] r in roads) {
            g[r[0]].Add(new int[] {r[1], r[2], r[3]});
            g[r[1]].Add(new int[] {r[0], r[2], r[3]});
        }
        int[][] best = Enumerable.Range(0, n).Select(_ => new int[k + 1]).ToArray();
        foreach (int[] row in best) for (int z = 0; z < row.Length; z++) row[z] = int.MaxValue;
        best[0][0] = 0;
        Heap pq = new Heap();
        pq.Add(0, 0, 0);                       // {minutes, city, passes used}
        while (pq.Count > 0) {
            long[] top = pq.Pop();
            int time = (int) top[0], u = (int) top[1], used = (int) top[2];
            if (u == n - 1) return time;
            if (time > best[u][used]) continue;
            foreach (int[] e in g[u]) {
                int nextUsed = used + e[2], t = time + e[1];
                if (nextUsed > k || t >= best[e[0]][nextUsed]) continue;
                best[e[0]][nextUsed] = t;
                pq.Add(t, e[0], nextUsed);
            }
        }
        return -1;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

int quickest(int n, int** roads, int roadsSize, int* roadsColSize, int k) {
    Rows* g = calloc(n, sizeof(Rows));
    for (int j = 0; j < roadsSize; j++) {
        int* r = roads[j];
        rows_add(&g[r[0]], r[1], r[2], r[3]);
        rows_add(&g[r[1]], r[0], r[2], r[3]);
    }
    int** best = grid_int(n, k + 1);
    for (int j = 0; j < n; j++) {
        int* row = best[j];
        for (int q = 0; q < k + 1; q++) row[q] = INT_MAX;
    }
    best[0][0] = 0;
    Heap pq = {0};
    heap_add(&pq, 0, 0, 0);                       // {minutes, city, passes used}
    while (pq.size > 0) {
        Item top = heap_pop(&pq);
        int time = top.key, u = top.a, used = top.b;
        if (u == n - 1) return time;
        if (time > best[u][used]) continue;
        for (int j = 0; j < g[u].last; j++) {
            int* e = g[u].data[j];
            int nextUsed = used + e[2], t = time + e[1];
            if (nextUsed > k || t >= best[e[0]][nextUsed]) continue;
            best[e[0]][nextUsed] = t;
            heap_add(&pq, t, e[0], nextUsed);
        }
    }
    return -1;
}
`,cpp:`int quickest(int n, vector<vector<int>>& roads, int k) {
    vector<vector<vector<int>>> g;
    for (int i = 0; i < n; i++) g.push_back({});
    for (auto& r : roads) {
        g[r[0]].push_back({r[1], r[2], r[3]});
        g[r[1]].push_back({r[0], r[2], r[3]});
    }
    vector<vector<int>> best(n, vector<int>(k + 1));
    for (auto& row : best) fill(row.begin(), row.end(), INT_MAX);
    best[0][0] = 0;
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> pq;
    pq.push({0, 0, 0});                       // {minutes, city, passes used}
    while (!pq.empty()) {
        vector<int> top = pq.top();
        pq.pop();
        int time = top[0], u = top[1], used = top[2];
        if (u == n - 1) return time;
        if (time > best[u][used]) continue;
        for (auto& e : g[u]) {
            int nextUsed = used + e[2], t = time + e[1];
            if (nextUsed > k || t >= best[e[0]][nextUsed]) continue;
            best[e[0]][nextUsed] = t;
            pq.push({t, e[0], nextUsed});
        }
    }
    return -1;
}
`},n68:{pseudo:`function presses(a, b)
    dist = new array of 10000 times -1
    dist[a] = 0
    q = new queue
    q.add(a)
    while dist[b] < 0
        cur = q.removeFirst()
        for each next in [(cur + 1) % 10000, reverse(cur), floor(cur / 10)]
            if dist[next] < 0
                dist[next] = dist[cur] + 1
                q.add(next)
    return dist[b]

function reverse(x)
    r = 0
    while x > 0
        r = r * 10 + x % 10
        x = floor(x / 10)
    return r`,java:`import java.util.*;

class Solution {
    static int presses(int a, int b) {
        int[] dist = new int[10000];
        Arrays.fill(dist, -1);
        dist[a] = 0;
        Queue<Integer> q = new ArrayDeque<>();
        q.add(a);
        while (dist[b] < 0) {
            int cur = q.poll();
            for (int next : new int[]{(cur + 1) % 10000, reverse(cur), cur / 10})
                if (dist[next] < 0) {
                    dist[next] = dist[cur] + 1;
                    q.add(next);
                }
        }
        return dist[b];
    }
    static int reverse(int x) {
        int r = 0;
        for (; x > 0; x /= 10) r = r * 10 + x % 10;
        return r;
    }
}
`,python:`from prelude import *


def presses(a, b):
    dist = [-1] * 10000
    dist[a] = 0
    q = deque()
    q.append(a)
    while dist[b] < 0:
        cur = q.popleft()
        for next_ in [(cur + 1) % 10000, reverse(cur), (cur // 10)]:
            if dist[next_] < 0:
                dist[next_] = dist[cur] + 1
                q.append(next_)
    return dist[b]


def reverse(x):
    r = 0
    while x > 0:
        r = r * 10 + x % 10
        x = x // 10
    return r
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Presses(int a, int b) {
        int[] dist = new int[10000];
        for (int z = 0; z < dist.Length; z++) dist[z] = -1;
        dist[a] = 0;
        Queue<int> q = new Queue<int>();
        q.Enqueue(a);
        while (dist[b] < 0) {
            int cur = q.Dequeue();
            int[] options = {(cur + 1) % 10000, Reverse(cur), cur / 10};
            foreach (int next in options) {
                if (dist[next] < 0) {
                    dist[next] = dist[cur] + 1;
                    q.Enqueue(next);
                }
            }
        }
        return dist[b];
    }

    static int Reverse(int x) {
        int r = 0;
        for (; x > 0; x /= 10) r = r * 10 + x % 10;
        return r;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static int reverse(int x) {
    int r = 0;
    for (; x > 0; x /= 10) r = r * 10 + x % 10;
    return r;
}

int presses(int a, int b) {
    int* dist = calloc(10000, sizeof(int));
    for (int i = 0; i < 10000; i++) dist[i] = -1;
    dist[a] = 0;
    List q = {0};
    list_add(&q, a);
    while (dist[b] < 0) {
        int cur = q.data[q.first++];
        int options[] = {(cur + 1) % 10000, reverse(cur), cur / 10};
        for (int i = 0; i < 3; i++) {
            int next = options[i];
            if (dist[next] < 0) {
                dist[next] = dist[cur] + 1;
                list_add(&q, next);
            }
        }
    }
    return dist[b];
}
`,cpp:`int reverse(int x) {
    int r = 0;
    for (; x > 0; x /= 10) r = r * 10 + x % 10;
    return r;
}

int presses(int a, int b) {
    vector<int> dist(10000);
    fill(dist.begin(), dist.end(), -1);
    dist[a] = 0;
    queue<int> q;
    q.push(a);
    while (dist[b] < 0) {
        int cur = q.front();
        q.pop();
        vector<int> options = {(cur + 1) % 10000, reverse(cur), cur / 10};
        for (int next : options) {
            if (dist[next] < 0) {
                dist[next] = dist[cur] + 1;
                q.push(next);
            }
        }
    }
    return dist[b];
}
`},n71:{pseudo:`function bestPlan(gain, bonus)
    n = length(gain)
    dp = new array of n + 1 times 0
    for i from 1 to n
        one = dp[max(0, i - 2)] + gain[i - 1]
        dp[i] = max(dp[i - 1], one)
        if i >= 2
            two = dp[max(0, i - 3)] + gain[i - 2] + gain[i - 1] + bonus
            dp[i] = max(dp[i], two)
    return dp[n]`,java:`import java.util.*;

class Solution {
    static long bestPlan(int[] gain, int bonus) {
        int n = gain.length;
        long[] dp = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long one = dp[Math.max(0, i - 2)] + gain[i - 1];
            dp[i] = Math.max(dp[i - 1], one);
            if (i >= 2) {
                long two = dp[Math.max(0, i - 3)] + gain[i - 2] + gain[i - 1] + bonus;
                dp[i] = Math.max(dp[i], two);
            }
        }
        return dp[n];
    }
}
`,python:`from prelude import *


def best_plan(gain, bonus):
    n = len(gain)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        one = dp[max(0, i - 2)] + gain[i - 1]
        dp[i] = max(dp[i - 1], one)
        if i >= 2:
            two = dp[max(0, i - 3)] + gain[i - 2] + gain[i - 1] + bonus
            dp[i] = max(dp[i], two)
    return dp[n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BestPlan(int[] gain, int bonus) {
        int n = gain.Length;
        long[] dp = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long one = dp[Math.Max(0, i - 2)] + gain[i - 1];
            dp[i] = Math.Max(dp[i - 1], one);
            if (i >= 2) {
                long two = dp[Math.Max(0, i - 3)] + gain[i - 2] + gain[i - 1] + bonus;
                dp[i] = Math.Max(dp[i], two);
            }
        }
        return dp[n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

long long bestPlan(int* gain, int gainSize, int bonus) {
    int n = gainSize;
    long long* dp = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long one = dp[max(0, i - 2)] + gain[i - 1];
        dp[i] = max(dp[i - 1], one);
        if (i >= 2) {
            long long two = dp[max(0, i - 3)] + gain[i - 2] + gain[i - 1] + bonus;
            dp[i] = max(dp[i], two);
        }
    }
    return dp[n];
}
`,cpp:`long long bestPlan(vector<int>& gain, int bonus) {
    int n = (int) gain.size();
    vector<long long> dp(n + 1);
    for (int i = 1; i <= n; i++) {
        long long one = dp[max(0, i - 2)] + gain[i - 1];
        dp[i] = max(dp[i - 1], one);
        if (i >= 2) {
            long long two = dp[max(0, i - 3)] + gain[i - 2] + gain[i - 1] + bonus;
            dp[i] = max(dp[i], two);
        }
    }
    return dp[n];
}
`},n72:{pseudo:`function fewestTiles(n, len)
    best = new array of n + 1 times infinity
    bestTile = new array of n + 1 times -1
    second = new array of n + 1 times infinity
    second[0] = 0
    best[0] = 0   // nothing placed, any tile may follow
    for x from 1 to n
        for t from 0 to length(len) - 1
            if len[t] > x
                continue
            rest = x - len[t]
            tiles = 1 + (second[rest] if bestTile[rest] == t else best[rest])
            if tiles < best[x]
                second[x] = best[x]
                best[x] = tiles
                bestTile[x] = t
            else if tiles < second[x]
                second[x] = tiles
    return -1 if best[n] == infinity else best[n]`,java:`import java.util.*;

class Solution {
    static int fewestTiles(int n, int[] len) {
        final int INF = 1_000_000;
        int[] best = new int[n + 1], bestTile = new int[n + 1], second = new int[n + 1];
        Arrays.fill(best, INF);
        Arrays.fill(second, INF);
        Arrays.fill(bestTile, -1);
        best[0] = second[0] = 0;                              // nothing placed, any tile may follow
        for (int x = 1; x <= n; x++)
            for (int t = 0; t < len.length; t++) {
                if (len[t] > x) continue;
                int rest = x - len[t];
                int tiles = 1 + (bestTile[rest] == t ? second[rest] : best[rest]);
                if (tiles < best[x]) { second[x] = best[x]; best[x] = tiles; bestTile[x] = t; }
                else if (tiles < second[x]) second[x] = tiles;
            }
        return best[n] >= INF ? -1 : best[n];
    }
}
`,python:`from prelude import *


def fewest_tiles(n, length):
    best = [float("inf")] * (n + 1)
    best_tile = [-1] * (n + 1)
    second = [float("inf")] * (n + 1)
    second[0] = 0
    best[0] = 0  # nothing placed, any tile may follow
    for x in range(1, n + 1):
        for t in range(len(length)):
            if length[t] > x:
                continue
            rest = x - length[t]
            tiles = 1 + (second[rest] if best_tile[rest] == t else best[rest])
            if tiles < best[x]:
                second[x] = best[x]
                best[x] = tiles
                best_tile[x] = t
            elif tiles < second[x]:
                second[x] = tiles
    return -1 if best[n] == float("inf") else best[n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestTiles(int n, int[] len) {
        const int INF = 1000000;
        int[] best = new int[n + 1], bestTile = new int[n + 1], second = new int[n + 1];
        for (int z = 0; z < best.Length; z++) best[z] = INF;
        for (int z = 0; z < second.Length; z++) second[z] = INF;
        for (int z = 0; z < bestTile.Length; z++) bestTile[z] = -1;
        best[0] = second[0] = 0;                              // nothing placed, any tile may follow
        for (int x = 1; x <= n; x++)
            for (int t = 0; t < len.Length; t++) {
                if (len[t] > x) continue;
                int rest = x - len[t];
                int tiles = 1 + (bestTile[rest] == t ? second[rest] : best[rest]);
                if (tiles < best[x]) { second[x] = best[x]; best[x] = tiles; bestTile[x] = t; }
                else if (tiles < second[x]) second[x] = tiles;
            }
        return best[n] >= INF ? -1 : best[n];
    }
}
`,c:`int fewestTiles(int n, int* len, int lenSize) {
    const int INF = 1000000;
    int* best = calloc(n + 1, sizeof(int));
    int* bestTile = calloc(n + 1, sizeof(int));
    int* second = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) best[i] = INF;
    for (int i = 0; i < n + 1; i++) second[i] = INF;
    for (int i = 0; i < n + 1; i++) bestTile[i] = -1;
    best[0] = second[0] = 0;                              // nothing placed, any tile may follow
    for (int x = 1; x <= n; x++)
        for (int t = 0; t < lenSize; t++) {
            if (len[t] > x) continue;
            int rest = x - len[t];
            int tiles = 1 + (bestTile[rest] == t ? second[rest] : best[rest]);
            if (tiles < best[x]) { second[x] = best[x]; best[x] = tiles; bestTile[x] = t; }
            else if (tiles < second[x]) second[x] = tiles;
        }
    return best[n] >= INF ? -1 : best[n];
}
`,cpp:`int fewestTiles(int n, vector<int>& len) {
    const int INF = 1000000;
    vector<int> best(n + 1), bestTile(n + 1), second(n + 1);
    fill(best.begin(), best.end(), INF);
    fill(second.begin(), second.end(), INF);
    fill(bestTile.begin(), bestTile.end(), -1);
    best[0] = second[0] = 0;                              // nothing placed, any tile may follow
    for (int x = 1; x <= n; x++)
        for (int t = 0; t < (int) len.size(); t++) {
            if (len[t] > x) continue;
            int rest = x - len[t];
            int tiles = 1 + (bestTile[rest] == t ? second[rest] : best[rest]);
            if (tiles < best[x]) { second[x] = best[x]; best[x] = tiles; bestTile[x] = t; }
            else if (tiles < second[x]) second[x] = tiles;
        }
    return best[n] >= INF ? -1 : best[n];
}
`},n73:{pseudo:`function mostHolds(h, reach)
    dp = new array of length(h) times 0
    best = 0
    for i from 0 to length(h) - 1
        dp[i] = 1
        for j from 0 to i - 1
            step = h[i] - h[j]
            if step > 0 and step <= reach
                dp[i] = max(dp[i], dp[j] + 1)
        best = max(best, dp[i])
    return best`,java:`import java.util.*;

class Solution {
    static int mostHolds(int[] h, int reach) {
        int[] dp = new int[h.length];
        int best = 0;
        for (int i = 0; i < h.length; i++) {
            dp[i] = 1;
            for (int j = 0; j < i; j++) {
                int step = h[i] - h[j];
                if (step > 0 && step <= reach) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            best = Math.max(best, dp[i]);
        }
        return best;
    }
}
`,python:`from prelude import *


def most_holds(h, reach):
    dp = [0] * len(h)
    best = 0
    for i in range(len(h)):
        dp[i] = 1
        for j in range(i):
            step = h[i] - h[j]
            if step > 0 and step <= reach:
                dp[i] = max(dp[i], dp[j] + 1)
        best = max(best, dp[i])
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostHolds(int[] h, int reach) {
        int[] dp = new int[h.Length];
        int best = 0;
        for (int i = 0; i < h.Length; i++) {
            dp[i] = 1;
            for (int j = 0; j < i; j++) {
                int step = h[i] - h[j];
                if (step > 0 && step <= reach) dp[i] = Math.Max(dp[i], dp[j] + 1);
            }
            best = Math.Max(best, dp[i]);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostHolds(int* h, int hSize, int reach) {
    int* dp = calloc(hSize, sizeof(int));
    int best = 0;
    for (int i = 0; i < hSize; i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            int step = h[i] - h[j];
            if (step > 0 && step <= reach) dp[i] = max(dp[i], dp[j] + 1);
        }
        best = max(best, dp[i]);
    }
    return best;
}
`,cpp:`int mostHolds(vector<int>& h, int reach) {
    vector<int> dp((int) h.size());
    int best = 0;
    for (int i = 0; i < (int) h.size(); i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            int step = h[i] - h[j];
            if (step > 0 && step <= reach) dp[i] = max(dp[i], dp[j] + 1);
        }
        best = max(best, dp[i]);
    }
    return best;
}
`},n74:{pseudo:`function withVoucher(fee)
    cols = length(fee[0])
    keep = new array of cols times infinity
    used = new array of cols times infinity
    for r from 0 to length(fee) - 1
        for c from 0 to cols - 1
            k = keep[c]   // from above
            u = used[c]
            if c > 0
                k = min(k, keep[c - 1])
                u = min(u, used[c - 1])
            if r == 0 and c == 0
                k = 0
            keep[c] = k + fee[r][c]
            used[c] = min(u + fee[r][c], k)
    return used[cols - 1]`,java:`import java.util.*;

class Solution {
    static int withVoucher(int[][] fee) {
        final int INF = 1_000_000_000;
        int cols = fee[0].length;
        int[] keep = new int[cols], used = new int[cols];
        Arrays.fill(keep, INF);
        Arrays.fill(used, INF);
        for (int r = 0; r < fee.length; r++)
            for (int c = 0; c < cols; c++) {
                int k = keep[c], u = used[c];                    // from above
                if (c > 0) { k = Math.min(k, keep[c - 1]); u = Math.min(u, used[c - 1]); }
                if (r == 0 && c == 0) k = 0;
                keep[c] = k + fee[r][c];
                used[c] = Math.min(u + fee[r][c], k);
            }
        return used[cols - 1];
    }
}
`,python:`from prelude import *


def with_voucher(fee):
    cols = len(fee[0])
    keep = [float("inf")] * cols
    used = [float("inf")] * cols
    for r in range(len(fee)):
        for c in range(cols):
            k = keep[c]  # from above
            u = used[c]
            if c > 0:
                k = min(k, keep[c - 1])
                u = min(u, used[c - 1])
            if r == 0 and c == 0:
                k = 0
            keep[c] = k + fee[r][c]
            used[c] = min(u + fee[r][c], k)
    return used[cols - 1]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WithVoucher(int[][] fee) {
        const int INF = 1000000000;
        int cols = fee[0].Length;
        int[] keep = new int[cols], used = new int[cols];
        for (int z = 0; z < keep.Length; z++) keep[z] = INF;
        for (int z = 0; z < used.Length; z++) used[z] = INF;
        for (int r = 0; r < fee.Length; r++)
            for (int c = 0; c < cols; c++) {
                int k = keep[c], u = used[c];                    // from above
                if (c > 0) { k = Math.Min(k, keep[c - 1]); u = Math.Min(u, used[c - 1]); }
                if (r == 0 && c == 0) k = 0;
                keep[c] = k + fee[r][c];
                used[c] = Math.Min(u + fee[r][c], k);
            }
        return used[cols - 1];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int withVoucher(int** fee, int feeSize, int* feeColSize) {
    const int INF = 1000000000;
    int cols = feeColSize[0];
    int* keep = calloc(cols, sizeof(int));
    int* used = calloc(cols, sizeof(int));
    for (int i = 0; i < cols; i++) keep[i] = INF;
    for (int i = 0; i < cols; i++) used[i] = INF;
    for (int r = 0; r < feeSize; r++)
        for (int c = 0; c < cols; c++) {
            int k = keep[c], u = used[c];                    // from above
            if (c > 0) { k = min(k, keep[c - 1]); u = min(u, used[c - 1]); }
            if (r == 0 && c == 0) k = 0;
            keep[c] = k + fee[r][c];
            used[c] = min(u + fee[r][c], k);
        }
    return used[cols - 1];
}
`,cpp:`int withVoucher(vector<vector<int>>& fee) {
    const int INF = 1000000000;
    int cols = (int) fee[0].size();
    vector<int> keep(cols), used(cols);
    fill(keep.begin(), keep.end(), INF);
    fill(used.begin(), used.end(), INF);
    for (int r = 0; r < (int) fee.size(); r++)
        for (int c = 0; c < cols; c++) {
            int k = keep[c], u = used[c];                    // from above
            if (c > 0) { k = min(k, keep[c - 1]); u = min(u, used[c - 1]); }
            if (r == 0 && c == 0) k = 0;
            keep[c] = k + fee[r][c];
            used[c] = min(u + fee[r][c], k);
        }
    return used[cols - 1];
}
`},n75:{pseudo:`function similarity(s, t)
    dp = new table of length(s) + 1 by length(t) + 1, all 0
    for i from 0 to length(s)
        for j from 0 to length(t)
            if i == 0 or j == 0
                dp[i][j] = -(i + j)
                continue
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) - 1
            gap = abs(s[i - 1] - t[j - 1])
            if gap <= 1
                dp[i][j] = max(dp[i][j], dp[i - 1][j - 1] + (3 if gap == 0 else 1))
    return dp[length(s)][length(t)]`,java:`import java.util.*;

class Solution {
    static int similarity(String s, String t) {
        int[][] dp = new int[s.length() + 1][t.length() + 1];
        for (int i = 0; i <= s.length(); i++)
            for (int j = 0; j <= t.length(); j++) {
                if (i == 0 || j == 0) { dp[i][j] = -(i + j); continue; }
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]) - 1;
                int gap = Math.abs(s.charAt(i - 1) - t.charAt(j - 1));
                if (gap <= 1)
                    dp[i][j] = Math.max(dp[i][j], dp[i - 1][j - 1] + (gap == 0 ? 3 : 1));
            }
        return dp[s.length()][t.length()];
    }
}
`,python:`from prelude import *


def similarity(s, t):
    dp = [[0] * (len(t) + 1) for _ in range(len(s) + 1)]
    for i in range(len(s) + 1):
        for j in range(len(t) + 1):
            if i == 0 or j == 0:
                dp[i][j] = -(i + j)
                continue
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) - 1
            gap = abs(ord(s[i - 1]) - ord(t[j - 1]))
            if gap <= 1:
                dp[i][j] = max(dp[i][j], dp[i - 1][j - 1] + (3 if gap == 0 else 1))
    return dp[len(s)][len(t)]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Similarity(string s, string t) {
        int[][] dp = Enumerable.Range(0, s.Length + 1).Select(_ => new int[t.Length + 1]).ToArray();
        for (int i = 0; i <= s.Length; i++)
            for (int j = 0; j <= t.Length; j++) {
                if (i == 0 || j == 0) { dp[i][j] = -(i + j); continue; }
                dp[i][j] = Math.Max(dp[i - 1][j], dp[i][j - 1]) - 1;
                int gap = Math.Abs(s[i - 1] - t[j - 1]);
                if (gap <= 1)
                    dp[i][j] = Math.Max(dp[i][j], dp[i - 1][j - 1] + (gap == 0 ? 3 : 1));
            }
        return dp[s.Length][t.Length];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int similarity(char* s, char* t) {
    int** dp = grid_int((int) strlen(s) + 1, (int) strlen(t) + 1);
    for (int i = 0; i <= (int) strlen(s); i++)
        for (int j = 0; j <= (int) strlen(t); j++) {
            if (i == 0 || j == 0) { dp[i][j] = -(i + j); continue; }
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) - 1;
            int gap = abs(s[i - 1] - t[j - 1]);
            if (gap <= 1)
                dp[i][j] = max(dp[i][j], dp[i - 1][j - 1] + (gap == 0 ? 3 : 1));
        }
    return dp[(int) strlen(s)][(int) strlen(t)];
}
`,cpp:`int similarity(string s, string t) {
    vector<vector<int>> dp((int) s.size() + 1, vector<int>((int) t.size() + 1));
    for (int i = 0; i <= (int) s.size(); i++)
        for (int j = 0; j <= (int) t.size(); j++) {
            if (i == 0 || j == 0) { dp[i][j] = -(i + j); continue; }
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) - 1;
            int gap = abs(s[i - 1] - t[j - 1]);
            if (gap <= 1)
                dp[i][j] = max(dp[i][j], dp[i - 1][j - 1] + (gap == 0 ? 3 : 1));
        }
    return dp[(int) s.size()][(int) t.size()];
}
`},n78:{pseudo:`function mostJoy(price, joy, budget)
    plain = new array of budget + 1 times 0
    used = new array of budget + 1 times 0
    for i from 0 to length(price) - 1
        full = price[i]
        half = floor(full / 2)
        for b from budget down to half
            if b >= full
                used[b] = max(used[b], used[b - full] + joy[i])
            used[b] = max(used[b], plain[b - half] + joy[i])
            if b >= full
                plain[b] = max(plain[b], plain[b - full] + joy[i])
    return max(plain[budget], used[budget])`,java:`import java.util.*;

class Solution {
    static int mostJoy(int[] price, int[] joy, int budget) {
        int[] plain = new int[budget + 1], used = new int[budget + 1];
        for (int i = 0; i < price.length; i++) {
            int full = price[i], half = full / 2;
            for (int b = budget; b >= half; b--) {
                if (b >= full) used[b] = Math.max(used[b], used[b - full] + joy[i]);
                used[b] = Math.max(used[b], plain[b - half] + joy[i]);
                if (b >= full) plain[b] = Math.max(plain[b], plain[b - full] + joy[i]);
            }
        }
        return Math.max(plain[budget], used[budget]);
    }
}
`,python:`from prelude import *


def most_joy(price, joy, budget):
    plain = [0] * (budget + 1)
    used = [0] * (budget + 1)
    for i in range(len(price)):
        full = price[i]
        half = full // 2
        for b in range(budget, half - 1, -1):
            if b >= full:
                used[b] = max(used[b], used[b - full] + joy[i])
            used[b] = max(used[b], plain[b - half] + joy[i])
            if b >= full:
                plain[b] = max(plain[b], plain[b - full] + joy[i])
    return max(plain[budget], used[budget])
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostJoy(int[] price, int[] joy, int budget) {
        int[] plain = new int[budget + 1], used = new int[budget + 1];
        for (int i = 0; i < price.Length; i++) {
            int full = price[i], half = full / 2;
            for (int b = budget; b >= half; b--) {
                if (b >= full) used[b] = Math.Max(used[b], used[b - full] + joy[i]);
                used[b] = Math.Max(used[b], plain[b - half] + joy[i]);
                if (b >= full) plain[b] = Math.Max(plain[b], plain[b - full] + joy[i]);
            }
        }
        return Math.Max(plain[budget], used[budget]);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int mostJoy(int* price, int priceSize, int* joy, int joySize, int budget) {
    int* plain = calloc(budget + 1, sizeof(int));
    int* used = calloc(budget + 1, sizeof(int));
    for (int i = 0; i < priceSize; i++) {
        int full = price[i], half = full / 2;
        for (int b = budget; b >= half; b--) {
            if (b >= full) used[b] = max(used[b], used[b - full] + joy[i]);
            used[b] = max(used[b], plain[b - half] + joy[i]);
            if (b >= full) plain[b] = max(plain[b], plain[b - full] + joy[i]);
        }
    }
    return max(plain[budget], used[budget]);
}
`,cpp:`int mostJoy(vector<int>& price, vector<int>& joy, int budget) {
    vector<int> plain(budget + 1), used(budget + 1);
    for (int i = 0; i < (int) price.size(); i++) {
        int full = price[i], half = full / 2;
        for (int b = budget; b >= half; b--) {
            if (b >= full) used[b] = max(used[b], used[b - full] + joy[i]);
            used[b] = max(used[b], plain[b - half] + joy[i]);
            if (b >= full) plain[b] = max(plain[b], plain[b - full] + joy[i]);
        }
    }
    return max(plain[budget], used[budget]);
}
`},n79:{pseudo:`function bestRoute(a, b, move)
    stayA = a[0]
    droveA = -infinity
    stayB = b[0]
    droveB = -infinity
    for i from 1 to length(a) - 1
        sA = max(stayA, droveA) + a[i]
        sB = max(stayB, droveB) + b[i]
        dA = max(stayB - move, droveB - floor(move / 2)) + a[i]
        dB = max(stayA - move, droveA - floor(move / 2)) + b[i]
        stayA = sA
        stayB = sB
        droveA = dA
        droveB = dB
    return max(max(stayA, droveA), max(stayB, droveB))`,java:`import java.util.*;

class Solution {
    static long bestRoute(int[] a, int[] b, int move) {
        long NO = Long.MIN_VALUE / 4;
        long stayA = a[0], droveA = NO, stayB = b[0], droveB = NO;
        for (int i = 1; i < a.length; i++) {
            long sA = Math.max(stayA, droveA) + a[i];
            long sB = Math.max(stayB, droveB) + b[i];
            long dA = Math.max(stayB - move, droveB - move / 2) + a[i];
            long dB = Math.max(stayA - move, droveA - move / 2) + b[i];
            stayA = sA;
            stayB = sB;
            droveA = dA;
            droveB = dB;
        }
        return Math.max(Math.max(stayA, droveA), Math.max(stayB, droveB));
    }
}
`,python:`from prelude import *


def best_route(a, b, move):
    stay_a = a[0]
    drove_a = -float("inf")
    stay_b = b[0]
    drove_b = -float("inf")
    for i in range(1, len(a)):
        s_a = max(stay_a, drove_a) + a[i]
        s_b = max(stay_b, drove_b) + b[i]
        d_a = max(stay_b - move, drove_b - (move // 2)) + a[i]
        d_b = max(stay_a - move, drove_a - (move // 2)) + b[i]
        stay_a = s_a
        stay_b = s_b
        drove_a = d_a
        drove_b = d_b
    return max(max(stay_a, drove_a), max(stay_b, drove_b))
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BestRoute(int[] a, int[] b, int move) {
        long NO = long.MinValue / 4;
        long stayA = a[0], droveA = NO, stayB = b[0], droveB = NO;
        for (int i = 1; i < a.Length; i++) {
            long sA = Math.Max(stayA, droveA) + a[i];
            long sB = Math.Max(stayB, droveB) + b[i];
            long dA = Math.Max(stayB - move, droveB - move / 2) + a[i];
            long dB = Math.Max(stayA - move, droveA - move / 2) + b[i];
            stayA = sA;
            stayB = sB;
            droveA = dA;
            droveB = dB;
        }
        return Math.Max(Math.Max(stayA, droveA), Math.Max(stayB, droveB));
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

long long bestRoute(int* a, int aSize, int* b, int bSize, int move) {
    long long NO = LLONG_MIN / 4;
    long long stayA = a[0], droveA = NO, stayB = b[0], droveB = NO;
    for (int i = 1; i < aSize; i++) {
        long long sA = max(stayA, droveA) + a[i];
        long long sB = max(stayB, droveB) + b[i];
        long long dA = max(stayB - move, droveB - move / 2) + a[i];
        long long dB = max(stayA - move, droveA - move / 2) + b[i];
        stayA = sA;
        stayB = sB;
        droveA = dA;
        droveB = dB;
    }
    return max(max(stayA, droveA), max(stayB, droveB));
}
`,cpp:`long long bestRoute(vector<int>& a, vector<int>& b, int move) {
    long long NO = LLONG_MIN / 4;
    long long stayA = a[0], droveA = NO, stayB = b[0], droveB = NO;
    for (int i = 1; i < (int) a.size(); i++) {
        long long sA = max(stayA, droveA) + a[i];
        long long sB = max(stayB, droveB) + b[i];
        long long dA = max(stayB - move, droveB - move / 2) + a[i];
        long long dB = max(stayA - move, droveA - move / 2) + b[i];
        stayA = sA;
        stayB = sB;
        droveA = dA;
        droveB = dB;
    }
    return max(max(stayA, droveA), max(stayB, droveB));
}
`},n80:{pseudo:`function zip(v)
    n = length(v)
    dp = new table of n + 2 by n + 2, all 0   // dp[i][j]: beads i to j - 1
    len = 2
    while len <= n
        i = 0
        while i + len <= n
            j = i + len
            k = i + 1
            while k < j
                dp[i][j] = max(dp[i][j], v[i] * v[k] + dp[i + 1][k] + dp[k + 1][j])
                k = k + 2
            i = i + 1
        len = len + 2
    return dp[0][n]`,java:`import java.util.*;

class Solution {
    static int zip(int[] v) {
        int n = v.length;
        int[][] dp = new int[n + 2][n + 2];           // dp[i][j]: beads i to j-1
        for (int len = 2; len <= n; len += 2)
            for (int i = 0; i + len <= n; i++) {
                int j = i + len;
                for (int k = i + 1; k < j; k += 2)
                    dp[i][j] = Math.max(dp[i][j], v[i] * v[k] + dp[i + 1][k] + dp[k + 1][j]);
            }
        return dp[0][n];
    }
}
`,python:`from prelude import *


def zip(v):
    n = len(v)
    dp = [[0] * (n + 2) for _ in range(n + 2)]  # dp[i][j]: beads i to j - 1
    length = 2
    while length <= n:
        i = 0
        while i + length <= n:
            j = i + length
            k = i + 1
            while k < j:
                dp[i][j] = max(dp[i][j], v[i] * v[k] + dp[i + 1][k] + dp[k + 1][j])
                k += 2
            i += 1
        length += 2
    return dp[0][n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Zip(int[] v) {
        int n = v.Length;
        int[][] dp = Enumerable.Range(0, n + 2).Select(_ => new int[n + 2]).ToArray();           // dp[i][j]: beads i to j-1
        for (int len = 2; len <= n; len += 2)
            for (int i = 0; i + len <= n; i++) {
                int j = i + len;
                for (int k = i + 1; k < j; k += 2)
                    dp[i][j] = Math.Max(dp[i][j], v[i] * v[k] + dp[i + 1][k] + dp[k + 1][j]);
            }
        return dp[0][n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int zip(int* v, int vSize) {
    int n = vSize;
    int** dp = grid_int(n + 2, n + 2);           // dp[i][j]: beads i to j-1
    for (int len = 2; len <= n; len += 2)
        for (int i = 0; i + len <= n; i++) {
            int j = i + len;
            for (int k = i + 1; k < j; k += 2)
                dp[i][j] = max(dp[i][j], v[i] * v[k] + dp[i + 1][k] + dp[k + 1][j]);
        }
    return dp[0][n];
}
`,cpp:`int zip(vector<int>& v) {
    int n = (int) v.size();
    vector<vector<int>> dp(n + 2, vector<int>(n + 2));           // dp[i][j]: beads i to j-1
    for (int len = 2; len <= n; len += 2)
        for (int i = 0; i + len <= n; i++) {
            int j = i + len;
            for (int k = i + 1; k < j; k += 2)
                dp[i][j] = max(dp[i][j], v[i] * v[k] + dp[i + 1][k] + dp[k + 1][j]);
        }
    return dp[0][n];
}
`},n81:{pseudo:`function leastTrouble(friction, alone)
    n = length(alone)
    dp = new array of 2^n times infinity
    dp[0] = 0
    for mask from 0 to 2^n - 2
        if dp[mask] == infinity
            continue
        i = 0   // the first hiker without a partner
        while (bit i of mask) == 1
            i = i + 1
        joined = mask with bit i on
        dp[joined] = min(dp[joined], dp[mask] + alone[i])
        for j from i + 1 to n - 1
            if (bit j of mask) == 1
                continue
            pair = joined with bit j on
            dp[pair] = min(dp[pair], dp[mask] + friction[i][j])
    return dp[2^n - 1]`,java:`import java.util.*;

class Solution {
    static int leastTrouble(int[][] friction, int[] alone) {
        int n = alone.length;
        int[] dp = new int[1 << n];
        Arrays.fill(dp, Integer.MAX_VALUE);
        dp[0] = 0;
        for (int mask = 0; mask < (1 << n) - 1; mask++) {
            if (dp[mask] == Integer.MAX_VALUE) continue;
            int i = Integer.numberOfTrailingZeros(~mask);           // lowest free hiker
            int with = mask | 1 << i;
            dp[with] = Math.min(dp[with], dp[mask] + alone[i]);
            for (int j = i + 1; j < n; j++) {
                if ((mask >> j & 1) == 1) continue;
                int pair = with | 1 << j;
                dp[pair] = Math.min(dp[pair], dp[mask] + friction[i][j]);
            }
        }
        return dp[(1 << n) - 1];
    }
}
`,python:`from prelude import *


def least_trouble(friction, alone):
    n = len(alone)
    dp = [float("inf")] * (2**n)
    dp[0] = 0
    for mask in range(2**n - 1):
        if dp[mask] == float("inf"):
            continue
        i = 0  # the first hiker without a partner
        while ((mask >> i & 1)) == 1:
            i += 1
        joined = (mask | 1 << i)
        dp[joined] = min(dp[joined], dp[mask] + alone[i])
        for j in range(i + 1, n):
            if ((mask >> j & 1)) == 1:
                continue
            pair = (joined | 1 << j)
            dp[pair] = min(dp[pair], dp[mask] + friction[i][j])
    return dp[2**n - 1]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeastTrouble(int[][] friction, int[] alone) {
        int n = alone.Length;
        int[] dp = new int[1 << n];
        for (int z = 0; z < dp.Length; z++) dp[z] = int.MaxValue;
        dp[0] = 0;
        for (int mask = 0; mask < (1 << n) - 1; mask++) {
            if (dp[mask] == int.MaxValue) continue;
            int i = 0;
            while ((mask >> i & 1) == 1) i++;           // lowest free hiker
            int with = mask | 1 << i;
            dp[with] = Math.Min(dp[with], dp[mask] + alone[i]);
            for (int j = i + 1; j < n; j++) {
                if ((mask >> j & 1) == 1) continue;
                int pair = with | 1 << j;
                dp[pair] = Math.Min(dp[pair], dp[mask] + friction[i][j]);
            }
        }
        return dp[(1 << n) - 1];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int leastTrouble(int** friction, int frictionSize, int* frictionColSize, int* alone, int aloneSize) {
    int n = aloneSize;
    int* dp = calloc(1 << n, sizeof(int));
    for (int k = 0; k < 1 << n; k++) dp[k] = INT_MAX;
    dp[0] = 0;
    for (int mask = 0; mask < (1 << n) - 1; mask++) {
        if (dp[mask] == INT_MAX) continue;
        int i = 0;
        while ((mask >> i & 1) == 1) i++;           // lowest free hiker
        int with = mask | 1 << i;
        dp[with] = min(dp[with], dp[mask] + alone[i]);
        for (int j = i + 1; j < n; j++) {
            if ((mask >> j & 1) == 1) continue;
            int pair = with | 1 << j;
            dp[pair] = min(dp[pair], dp[mask] + friction[i][j]);
        }
    }
    return dp[(1 << n) - 1];
}
`,cpp:`int leastTrouble(vector<vector<int>>& friction, vector<int>& alone) {
    int n = (int) alone.size();
    vector<int> dp(1 << n);
    fill(dp.begin(), dp.end(), INT_MAX);
    dp[0] = 0;
    for (int mask = 0; mask < (1 << n) - 1; mask++) {
        if (dp[mask] == INT_MAX) continue;
        int i = 0;
        while ((mask >> i & 1) == 1) i++;           // lowest free hiker
        int with = mask | 1 << i;
        dp[with] = min(dp[with], dp[mask] + alone[i]);
        for (int j = i + 1; j < n; j++) {
            if ((mask >> j & 1) == 1) continue;
            int pair = with | 1 << j;
            dp[pair] = min(dp[pair], dp[mask] + friction[i][j]);
        }
    }
    return dp[(1 << n) - 1];
}
`},n82:{pseudo:`function fewestSteps(p)
    panels = new array of 31 times 0
    for each x in p
        panels[count of 1-bits in x] = panels[count of 1-bits in x] + 1
    best = infinity
    for k from 0 to 30
        steps = 0
        for on from 0 to 30
            steps = steps + panels[on] * abs(on - k)
        best = min(best, steps)
    return best`,java:`import java.util.*;

class Solution {
    static long fewestSteps(int[] p) {
        int[] panels = new int[31];
        for (int x : p) panels[Integer.bitCount(x)]++;
        long best = Long.MAX_VALUE;
        for (int k = 0; k <= 30; k++) {
            long steps = 0;
            for (int on = 0; on <= 30; on++) steps += (long) panels[on] * Math.abs(on - k);
            best = Math.min(best, steps);
        }
        return best;
    }
}
`,python:`from prelude import *


def fewest_steps(p):
    panels = [0] * 31
    for x in p:
        panels[bin(x).count("1")] += 1
    best = float("inf")
    for k in range(31):
        steps = 0
        for on in range(31):
            steps += panels[on] * abs(on - k)
        best = min(best, steps)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long FewestSteps(int[] p) {
        int[] panels = new int[31];
        foreach (int x in p) panels[Convert.ToString(x, 2).Count(bit => bit == '1')]++;
        long best = long.MaxValue;
        for (int k = 0; k <= 30; k++) {
            long steps = 0;
            for (int on = 0; on <= 30; on++) steps += (long) panels[on] * Math.Abs(on - k);
            best = Math.Min(best, steps);
        }
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long fewestSteps(int* p, int pSize) {
    int* panels = calloc(31, sizeof(int));
    for (int i = 0; i < pSize; i++) {
        int x = p[i];
        panels[__builtin_popcount(x)]++;
    }
    long long best = LLONG_MAX;
    for (int k = 0; k <= 30; k++) {
        long long steps = 0;
        for (int on = 0; on <= 30; on++) steps += (long long) panels[on] * abs(on - k);
        best = min(best, steps);
    }
    return best;
}
`,cpp:`long long fewestSteps(vector<int>& p) {
    vector<int> panels(31);
    for (int x : p) panels[__builtin_popcount(x)]++;
    long long best = LLONG_MAX;
    for (int k = 0; k <= 30; k++) {
        long long steps = 0;
        for (int on = 0; on <= 30; on++) steps += (long long) panels[on] * abs(on - k);
        best = min(best, steps);
    }
    return best;
}
`},n85:{pseudo:`function ticket(m, n, r, c)
    k = min(min(r, c), min(m - 1 - r, n - 1 - c))
    h = m - 2 * k   // rectangle of this ring
    w = n - 2 * k
    before = m * n - h * w
    r = r - k
    c = c - k
    return before + (clockwise(h, w, r, c) if k % 2 == 0 else clockwise(w, h, c, r))

function clockwise(h, w, r, c)
    if r == 0   // top
        return c
    if c == w - 1   // right
        return w - 1 + r
    if r == h - 1   // bottom
        return w - 1 + h - 1 + w - 1 - c
    return 2 * (w - 1) + h - 1 + h - 1 - r   // left`,java:`import java.util.*;

class Solution {
    static long ticket(long m, long n, long r, long c) {
        long k = Math.min(Math.min(r, c), Math.min(m - 1 - r, n - 1 - c));
        long h = m - 2 * k, w = n - 2 * k;                  // rectangle of this ring
        long before = m * n - h * w;
        r -= k;
        c -= k;
        return before + (k % 2 == 0 ? clockwise(h, w, r, c) : clockwise(w, h, c, r));
    }
    static long clockwise(long h, long w, long r, long c) {
        if (r == 0) return c;                                               // top
        if (c == w - 1) return (w - 1) + r;                                 // right
        if (r == h - 1) return (w - 1) + (h - 1) + (w - 1 - c);             // bottom
        return 2 * (w - 1) + (h - 1) + (h - 1 - r);                         // left
    }
}
`,python:`from prelude import *


def ticket(m, n, r, c):
    k = min(min(r, c), min(m - 1 - r, n - 1 - c))
    h = m - 2 * k  # rectangle of this ring
    w = n - 2 * k
    before = m * n - h * w
    r -= k
    c -= k
    return before + (clockwise(h, w, r, c) if k % 2 == 0 else clockwise(w, h, c, r))


def clockwise(h, w, r, c):
    if r == 0:  # top
        return c
    if c == w - 1:  # right
        return w - 1 + r
    if r == h - 1:  # bottom
        return w - 1 + h - 1 + w - 1 - c
    return 2 * (w - 1) + h - 1 + h - 1 - r  # left
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Ticket(long m, long n, long r, long c) {
        long k = Math.Min(Math.Min(r, c), Math.Min(m - 1 - r, n - 1 - c));
        long h = m - 2 * k, w = n - 2 * k;                  // rectangle of this ring
        long before = m * n - h * w;
        r -= k;
        c -= k;
        return before + (k % 2 == 0 ? Clockwise(h, w, r, c) : Clockwise(w, h, c, r));
    }

    static long Clockwise(long h, long w, long r, long c) {
        if (r == 0) return c;                                               // top
        if (c == w - 1) return (w - 1) + r;                                 // right
        if (r == h - 1) return (w - 1) + (h - 1) + (w - 1 - c);             // bottom
        return 2 * (w - 1) + (h - 1) + (h - 1 - r);                         // left
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long clockwise(long long h, long long w, long long r, long long c) {
    if (r == 0) return c;                                               // top
    if (c == w - 1) return (w - 1) + r;                                 // right
    if (r == h - 1) return (w - 1) + (h - 1) + (w - 1 - c);             // bottom
    return 2 * (w - 1) + (h - 1) + (h - 1 - r);                         // left
}

long long ticket(long long m, long long n, long long r, long long c) {
    long long k = min(min(r, c), min(m - 1 - r, n - 1 - c));
    long long h = m - 2 * k, w = n - 2 * k;                  // rectangle of this ring
    long long before = m * n - h * w;
    r -= k;
    c -= k;
    return before + (k % 2 == 0 ? clockwise(h, w, r, c) : clockwise(w, h, c, r));
}
`,cpp:`long long clockwise(long long h, long long w, long long r, long long c) {
    if (r == 0) return c;                                               // top
    if (c == w - 1) return (w - 1) + r;                                 // right
    if (r == h - 1) return (w - 1) + (h - 1) + (w - 1 - c);             // bottom
    return 2 * (w - 1) + (h - 1) + (h - 1 - r);                         // left
}

long long ticket(long long m, long long n, long long r, long long c) {
    long long k = min(min(r, c), min(m - 1 - r, n - 1 - c));
    long long h = m - 2 * k, w = n - 2 * k;                  // rectangle of this ring
    long long before = m * n - h * w;
    r -= k;
    c -= k;
    return before + (k % 2 == 0 ? clockwise(h, w, r, c) : clockwise(w, h, c, r));
}
`},n86:{pseudo:`function coins(key)
    total = 0
    for i from 0 to length(key) - 1
        if key[i] < 0   // opened by an earlier trail
            continue
        total = total + i + 1
        j = i
        while key[j] > 0
            next = key[j] - 1
            key[j] = -key[j]
            j = next
    return total`,java:`import java.util.*;

class Solution {
    static long coins(int[] key) {
        long total = 0;
        for (int i = 0; i < key.length; i++) {
            if (key[i] < 0) continue;            // opened by an earlier trail
            total += i + 1;
            for (int j = i; key[j] > 0; ) {
                int next = key[j] - 1;
                key[j] = -key[j];
                j = next;
            }
        }
        return total;
    }
}
`,python:`from prelude import *


def coins(key):
    total = 0
    for i in range(len(key)):
        if key[i] < 0:  # opened by an earlier trail
            continue
        total += i + 1
        j = i
        while key[j] > 0:
            next_ = key[j] - 1
            key[j] = -key[j]
            j = next_
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Coins(int[] key) {
        long total = 0;
        for (int i = 0; i < key.Length; i++) {
            if (key[i] < 0) continue;            // opened by an earlier trail
            total += i + 1;
            for (int j = i; key[j] > 0; ) {
                int next = key[j] - 1;
                key[j] = -key[j];
                j = next;
            }
        }
        return total;
    }
}
`,c:`long long coins(int* key, int keySize) {
    long long total = 0;
    for (int i = 0; i < keySize; i++) {
        if (key[i] < 0) continue;            // opened by an earlier trail
        total += i + 1;
        for (int j = i; key[j] > 0; ) {
            int next = key[j] - 1;
            key[j] = -key[j];
            j = next;
        }
    }
    return total;
}
`,cpp:`long long coins(vector<int>& key) {
    long long total = 0;
    for (int i = 0; i < (int) key.size(); i++) {
        if (key[i] < 0) continue;            // opened by an earlier trail
        total += i + 1;
        for (int j = i; key[j] > 0; ) {
            int next = key[j] - 1;
            key[j] = -key[j];
            j = next;
        }
    }
    return total;
}
`},n87:{pseudo:`function lonelyFlash(a, b, n)
    lcm = floor(a / gcd(a, b)) * b
    lo = 1
    hi = 2 * n * min(a, b)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        lonely = floor(mid / a) + floor(mid / b) - 2 * floor(mid / lcm)
        if lonely >= n
            hi = mid
        else
            lo = mid + 1
    return lo

function gcd(a, b)
    return a if b == 0 else gcd(b, a % b)`,java:`import java.util.*;

class Solution {
    static long lonelyFlash(long a, long b, long n) {
        long lcm = a / gcd(a, b) * b;
        long lo = 1, hi = 2 * n * Math.min(a, b);
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long lonely = mid / a + mid / b - 2 * (mid / lcm);
            if (lonely >= n) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    static long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}
`,python:`from prelude import *


def lonely_flash(a, b, n):
    lcm = (a // gcd(a, b)) * b
    lo = 1
    hi = 2 * n * min(a, b)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        lonely = (mid // a) + (mid // b) - 2 * (mid // lcm)
        if lonely >= n:
            hi = mid
        else:
            lo = mid + 1
    return lo


def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LonelyFlash(long a, long b, long n) {
        long lcm = a / Gcd(a, b) * b;
        long lo = 1, hi = 2 * n * Math.Min(a, b);
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long lonely = mid / a + mid / b - 2 * (mid / lcm);
            if (lonely >= n) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static long Gcd(long a, long b) {
        return b == 0 ? a : Gcd(b, a % b);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long gcd(long long a, long long b) {
    return b == 0 ? a : gcd(b, a % b);
}

long long lonelyFlash(long long a, long long b, long long n) {
    long long lcm = a / gcd(a, b) * b;
    long long lo = 1, hi = 2 * n * min(a, b);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long lonely = mid / a + mid / b - 2 * (mid / lcm);
        if (lonely >= n) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,cpp:`long long gcd(long long a, long long b) {
    return b == 0 ? a : gcd(b, a % b);
}

long long lonelyFlash(long long a, long long b, long long n) {
    long long lcm = a / gcd(a, b) * b;
    long long lo = 1, hi = 2 * n * min(a, b);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long lonely = mid / a + mid / b - 2 * (mid / lcm);
        if (lonely >= n) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`},n88:{pseudo:`function starts(ring, design)
    n = length(ring)
    m = length(design)
    count = 0
    fail = new array of m times 0
    k = 0
    for i from 1 to m - 1
        while k > 0 and design[i] != design[k]
            k = fail[k - 1]
        if design[i] == design[k]
            k = k + 1
        fail[i] = k
    k = 0
    for i from 0 to n + m - 2
        bead = ring[i % n]
        while k > 0 and bead != design[k]
            k = fail[k - 1]
        if bead == design[k]
            k = k + 1
        if k == m
            count = count + 1
            k = fail[k - 1]
    return count`,java:`import java.util.*;

class Solution {
    static int starts(String ring, String design) {
        int n = ring.length(), m = design.length(), count = 0;
        int[] fail = new int[m];
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && design.charAt(i) != design.charAt(k)) k = fail[k - 1];
            if (design.charAt(i) == design.charAt(k)) k++;
            fail[i] = k;
        }
        for (int i = 0, k = 0; i < n + m - 1; i++) {
            char bead = ring.charAt(i % n);
            while (k > 0 && bead != design.charAt(k)) k = fail[k - 1];
            if (bead == design.charAt(k)) k++;
            if (k == m) {
                count++;
                k = fail[k - 1];
            }
        }
        return count;
    }
}
`,python:`from prelude import *


def starts(ring, design):
    n = len(ring)
    m = len(design)
    count = 0
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and design[i] != design[k]:
            k = fail[k - 1]
        if design[i] == design[k]:
            k += 1
        fail[i] = k
    k = 0
    for i in range(n + m - 1):
        bead = ring[i % n]
        while k > 0 and bead != design[k]:
            k = fail[k - 1]
        if bead == design[k]:
            k += 1
        if k == m:
            count += 1
            k = fail[k - 1]
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Starts(string ring, string design) {
        int n = ring.Length, m = design.Length, count = 0;
        int[] fail = new int[m];
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && design[i] != design[k]) k = fail[k - 1];
            if (design[i] == design[k]) k++;
            fail[i] = k;
        }
        for (int i = 0, k = 0; i < n + m - 1; i++) {
            char bead = ring[i % n];
            while (k > 0 && bead != design[k]) k = fail[k - 1];
            if (bead == design[k]) k++;
            if (k == m) {
                count++;
                k = fail[k - 1];
            }
        }
        return count;
    }
}
`,c:`int starts(char* ring, char* design) {
    int n = (int) strlen(ring), m = (int) strlen(design), count = 0;
    int* fail = calloc(m, sizeof(int));
    for (int i = 1, k = 0; i < m; i++) {
        while (k > 0 && design[i] != design[k]) k = fail[k - 1];
        if (design[i] == design[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < n + m - 1; i++) {
        char bead = ring[i % n];
        while (k > 0 && bead != design[k]) k = fail[k - 1];
        if (bead == design[k]) k++;
        if (k == m) {
            count++;
            k = fail[k - 1];
        }
    }
    return count;
}
`,cpp:`int starts(string ring, string design) {
    int n = (int) ring.size(), m = (int) design.size(), count = 0;
    vector<int> fail(m);
    for (int i = 1, k = 0; i < m; i++) {
        while (k > 0 && design[i] != design[k]) k = fail[k - 1];
        if (design[i] == design[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < n + m - 1; i++) {
        char bead = ring[i % n];
        while (k > 0 && bead != design[k]) k = fail[k - 1];
        if (bead == design[k]) k++;
        if (k == m) {
            count++;
            k = fail[k - 1];
        }
    }
    return count;
}
`},n89:{pseudo:`class FairShuffle
    songs = new list
    at = new map
    fresh = 0   // songs[0 to fresh - 1] are not played yet

    function add(song)
        songs.add(song)
        at[song] = size(songs) - 1
        swap(size(songs) - 1, fresh)
        fresh = fresh + 1

    function remove(song)
        i = at[song]
        if i < fresh
            fresh = fresh - 1
            swap(i, fresh)
            i = fresh
        swap(i, size(songs) - 1)
        songs.removeLast()
        remove song from at

    function next()
        if songs is empty
            return -1
        if fresh == 0
            fresh = size(songs)
        fresh = fresh - 1
        swap(random(0, fresh), fresh)
        return songs[fresh]

    function swap(i, j)
        a = songs[i]
        b = songs[j]
        songs[i] = b
        songs[j] = a
        at[b] = i
        at[a] = j`,java:`import java.util.*;

class FairShuffle {
    private final List<Integer> songs = new ArrayList<>();
    private final Map<Integer, Integer> at = new HashMap<>();
    private final Random random = new Random();
    private int fresh = 0;                         // songs[0..fresh) are not played yet
    void add(int song) {
        songs.add(song);
        at.put(song, songs.size() - 1);
        swap(songs.size() - 1, fresh++);
    }
    void remove(int song) {
        int i = at.get(song);
        if (i < fresh) {
            swap(i, --fresh);
            i = fresh;
        }
        swap(i, songs.size() - 1);
        songs.remove(songs.size() - 1);
        at.remove(song);
    }
    int next() {
        if (songs.isEmpty()) return -1;
        if (fresh == 0) fresh = songs.size();
        swap(random.nextInt(fresh), --fresh);
        return songs.get(fresh);
    }
    private void swap(int i, int j) {
        int a = songs.get(i), b = songs.get(j);
        songs.set(i, b);
        songs.set(j, a);
        at.put(b, i);
        at.put(a, j);
    }
}
`,python:`import random
from prelude import *


class FairShuffle:
    def __init__(self):
        self.songs = []
        self.at = {}
        self.fresh = 0          # songs[:fresh] are not played yet

    def add(self, song):
        self.songs.append(song)
        self.at[song] = len(self.songs) - 1
        self.swap(len(self.songs) - 1, self.fresh)
        self.fresh += 1

    def remove(self, song):
        i = self.at[song]
        if i < self.fresh:
            self.fresh -= 1
            self.swap(i, self.fresh)
            i = self.fresh
        self.swap(i, len(self.songs) - 1)
        self.songs.pop()
        del self.at[song]

    def next(self):
        if not self.songs:
            return -1
        if self.fresh == 0:
            self.fresh = len(self.songs)
        self.fresh -= 1
        self.swap(random.randint(0, self.fresh), self.fresh)
        return self.songs[self.fresh]

    def swap(self, i, j):
        a, b = self.songs[i], self.songs[j]
        self.songs[i], self.songs[j] = b, a
        self.at[b] = i
        self.at[a] = j
`,csharp:`using System;
using System.Collections.Generic;

class FairShuffle {
    readonly List<int> songs = new List<int>();
    readonly Dictionary<int, int> at = new Dictionary<int, int>();
    readonly Random random = new Random();
    int fresh = 0;                         // songs[0] to songs[fresh - 1] are not played yet

    public void Add(int song) {
        songs.Add(song);
        at[song] = songs.Count - 1;
        Swap(songs.Count - 1, fresh);
        fresh++;
    }
    public void Remove(int song) {
        int i = at[song];
        if (i < fresh) {
            fresh--;
            Swap(i, fresh);
            i = fresh;
        }
        Swap(i, songs.Count - 1);
        songs.RemoveAt(songs.Count - 1);
        at.Remove(song);
    }
    public int Next() {
        if (songs.Count == 0) return -1;
        if (fresh == 0) fresh = songs.Count;
        int pick = random.Next(fresh);
        fresh--;
        Swap(pick, fresh);
        return songs[fresh];
    }
    void Swap(int i, int j) {
        int a = songs[i], b = songs[j];
        songs[i] = b;
        songs[j] = a;
        at[b] = i;
        at[a] = j;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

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
static void map_remove(Map* m, long long key) {
    int i = map_slot(m, key);
    if (!m->used[i]) return;
    m->used[i] = 0;
    m->size--;
    for (int j = (i + 1) & (m->room - 1); m->used[j]; j = (j + 1) & (m->room - 1)) {   // put the ones behind it again
        m->used[j] = 0;
        int k = map_slot(m, m->keys[j]);
        m->used[k] = 1; m->keys[k] = m->keys[j]; m->values[k] = m->values[j];
    }
}

typedef struct {
    List songs;
    Map at;
    int fresh;                                                // the first fresh songs are not played yet
} FairShuffle;                                                // start with FairShuffle s = {0};

static void shuffle_swap(FairShuffle* s, int i, int j) {
    int a = s->songs.data[i], b = s->songs.data[j];
    s->songs.data[i] = b;
    s->songs.data[j] = a;
    map_put(&s->at, b, i);
    map_put(&s->at, a, j);
}

void shuffle_add(FairShuffle* s, int song) {
    list_add(&s->songs, song);
    map_put(&s->at, song, s->songs.last - 1);
    shuffle_swap(s, s->songs.last - 1, s->fresh);
    s->fresh++;
}

void shuffle_remove(FairShuffle* s, int song) {
    int i = (int) map_get(&s->at, song);
    if (i < s->fresh) {
        s->fresh--;
        shuffle_swap(s, i, s->fresh);
        i = s->fresh;
    }
    shuffle_swap(s, i, s->songs.last - 1);
    s->songs.last--;
    map_remove(&s->at, song);
}

int shuffle_next(FairShuffle* s) {
    if (s->songs.last == 0) return -1;
    if (s->fresh == 0) s->fresh = s->songs.last;
    int pick = rand() % s->fresh;
    s->fresh--;
    shuffle_swap(s, pick, s->fresh);
    return s->songs.data[s->fresh];
}
`,cpp:`class FairShuffle {
    vector<int> songs;
    unordered_map<int, int> at;
    int fresh = 0;                         // songs[0] to songs[fresh - 1] are not played yet

    void swapSongs(int i, int j) {
        swap(songs[i], songs[j]);
        at[songs[i]] = i;
        at[songs[j]] = j;
    }

public:
    void add(int song) {
        songs.push_back(song);
        at[song] = (int) songs.size() - 1;
        swapSongs((int) songs.size() - 1, fresh);
        fresh++;
    }
    void remove(int song) {
        int i = at[song];
        if (i < fresh) {
            fresh--;
            swapSongs(i, fresh);
            i = fresh;
        }
        swapSongs(i, (int) songs.size() - 1);
        songs.pop_back();
        at.erase(song);
    }
    int next() {
        if (songs.empty()) return -1;
        if (fresh == 0) fresh = (int) songs.size();
        int pick = rand() % fresh;
        fresh--;
        swapSongs(pick, fresh);
        return songs[fresh];
    }
};
`},n92:{pseudo:`function closeOvertakes(finish, k)
    n = length(finish)
    sorted = copy of finish
    sort sorted
    rankOf = new map   // 1 for the smallest value
    for each x in sorted
        if x is not in rankOf
            rankOf[x] = size(rankOf) + 1
    rank = new array of n times 0
    tree = new array of n + 1 times 0
    pairs = 0
    for j from 0 to n - 1
        rank[j] = rankOf[finish[j]]
        if j > k
            add(tree, rank[j - k - 1], -1)
        inWindow = min(j, k)
        notSlower = 0
        i = rank[j]
        while i > 0
            notSlower = notSlower + tree[i]
            i = i - (i AND -i)
        pairs = pairs + inWindow - notSlower
        add(tree, rank[j], 1)
    return pairs

function add(tree, i, change)
    while i < length(tree)
        tree[i] = tree[i] + change
        i = i + (i AND -i)`,java:`import java.util.*;

class Solution {
    static long closeOvertakes(int[] finish, int k) {
        int n = finish.length;
        int[] sorted = Arrays.stream(finish).sorted().distinct().toArray();
        int[] rank = new int[n], tree = new int[n + 1];
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            rank[j] = Arrays.binarySearch(sorted, finish[j]) + 1;
            if (j > k) add(tree, rank[j - k - 1], -1);
            int inWindow = Math.min(j, k), notSlower = 0;
            for (int i = rank[j]; i > 0; i -= i & -i) notSlower += tree[i];
            pairs += inWindow - notSlower;
            add(tree, rank[j], 1);
        }
        return pairs;
    }
    static void add(int[] tree, int i, int change) {
        for (; i < tree.length; i += i & -i) tree[i] += change;
    }
}
`,python:`from prelude import *


def close_overtakes(finish, k):
    n = len(finish)
    sorted_ = finish[:]
    sorted_.sort()
    rank_of = {}  # 1 for the smallest value
    for x in sorted_:
        if x not in rank_of:
            rank_of[x] = len(rank_of) + 1
    rank = [0] * n
    tree = [0] * (n + 1)
    pairs = 0
    for j in range(n):
        rank[j] = rank_of[finish[j]]
        if j > k:
            add(tree, rank[j - k - 1], -1)
        in_window = min(j, k)
        not_slower = 0
        i = rank[j]
        while i > 0:
            not_slower += tree[i]
            i -= (i & -i)
        pairs += in_window - not_slower
        add(tree, rank[j], 1)
    return pairs


def add(tree, i, change):
    while i < len(tree):
        tree[i] += change
        i += (i & -i)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CloseOvertakes(int[] finish, int k) {
        int n = finish.Length;
        int[] sorted = (int[]) finish.Clone();
        Array.Sort(sorted);
        Dictionary<int, int> rankOf = new Dictionary<int, int>();          // 1 for the smallest value
        foreach (int x in sorted) if (!rankOf.ContainsKey(x)) rankOf[x] = rankOf.Count + 1;
        int[] rank = new int[n], tree = new int[n + 1];
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            rank[j] = rankOf[finish[j]];
            if (j > k) Add(tree, rank[j - k - 1], -1);
            int inWindow = Math.Min(j, k), notSlower = 0;
            for (int i = rank[j]; i > 0; i -= i & -i) notSlower += tree[i];
            pairs += inWindow - notSlower;
            Add(tree, rank[j], 1);
        }
        return pairs;
    }

    static void Add(int[] tree, int i, int change) {
        for (; i < tree.Length; i += i & -i) tree[i] += change;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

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

static void add(int* tree, int treeSize, int i, int change) {
    for (; i < treeSize; i += i & -i) tree[i] += change;
}

long long closeOvertakes(int* finish, int finishSize, int k) {
    int n = finishSize;
    int* sorted = malloc(finishSize * sizeof(int));
    memcpy(sorted, finish, finishSize * sizeof(int));
    qsort(sorted, finishSize, sizeof(int), by_value);
    Map rankOf = {0};          // 1 for the smallest value
    for (int q = 0; q < finishSize; q++) {
        int x = sorted[q];
        if (!map_has(&rankOf, x)) map_put(&rankOf, x, rankOf.size + 1);
    }
    int* rank = calloc(n, sizeof(int));
    int* tree = calloc(n + 1, sizeof(int));
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        rank[j] = map_get(&rankOf, finish[j]);
        if (j > k) add(tree, n + 1, rank[j - k - 1], -1);
        int inWindow = min(j, k), notSlower = 0;
        for (int i = rank[j]; i > 0; i -= i & -i) notSlower += tree[i];
        pairs += inWindow - notSlower;
        add(tree, n + 1, rank[j], 1);
    }
    return pairs;
}
`,cpp:`void add(vector<int>& tree, int i, int change) {
    for (; i < (int) tree.size(); i += i & -i) tree[i] += change;
}

long long closeOvertakes(vector<int>& finish, int k) {
    int n = (int) finish.size();
    vector<int> sorted = finish;
    sort(sorted.begin(), sorted.end());
    unordered_map<int, int> rankOf;          // 1 for the smallest value
    for (int x : sorted) if (!rankOf.count(x)) rankOf[x] = (int) rankOf.size() + 1;
    vector<int> rank(n), tree(n + 1);
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        rank[j] = rankOf[finish[j]];
        if (j > k) add(tree, rank[j - k - 1], -1);
        int inWindow = min(j, k), notSlower = 0;
        for (int i = rank[j]; i > 0; i -= i & -i) notSlower += tree[i];
        pairs += inWindow - notSlower;
        add(tree, rank[j], 1);
    }
    return pairs;
}
`},n93:{pseudo:`function worstRoad(n, roads)
    next = new list
    repeat n times
        next.add(new list)
    for i from 0 to length(roads) - 1
        next[roads[i][0]].add([roads[i][1], i])
        next[roads[i][1]].add([roads[i][0], i])
    worst = 0   // shared by all the functions here
    clock = 0   // shared by all the functions here
    number = new array of n times 0   // 0 means not visited
    low = new array of n times 0
    towns(0, -1, next, number, low)
    return worst

// Returns the number of towns below u, counting u.
function towns(u, cameBy, next, number, low)
    clock = clock + 1
    number[u] = clock
    low[u] = clock
    total = 1
    for each e in next[u]
        v = e[0]
        if e[1] == cameBy
            continue
        if number[v] > 0
            low[u] = min(low[u], number[v])
            continue
        below = towns(v, e[1], next, number, low)
        total = total + below
        low[u] = min(low[u], low[v])
        if low[v] > number[u]
            worst = max(worst, below * (length(number) - below))
    return total`,java:`import java.util.*;

class Solution {
    static long worstRoad(int n, int[][] roads) {
        List<List<int[]>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int i = 0; i < roads.length; i++) {
            next.get(roads[i][0]).add(new int[]{roads[i][1], i});
            next.get(roads[i][1]).add(new int[]{roads[i][0], i});
        }
        long[] worst = {0};
        size(0, -1, next, new int[n], new int[n], new int[1], worst);
        return worst[0];
    }
    static int size(int u, int from, List<List<int[]>> next, int[] number, int[] low,
                    int[] clock, long[] worst) {
        number[u] = low[u] = ++clock[0];
        int towns = 1;
        for (int[] e : next.get(u)) {
            int v = e[0];
            if (e[1] == from) continue;
            if (number[v] > 0) {
                low[u] = Math.min(low[u], number[v]);
                continue;
            }
            int below = size(v, e[1], next, number, low, clock, worst);
            towns += below;
            low[u] = Math.min(low[u], low[v]);
            if (low[v] > number[u])
                worst[0] = Math.max(worst[0], (long) below * (number.length - below));
        }
        return towns;
    }
}
`,python:`from prelude import *


def worst_road(n, roads):
    next_ = [[] for _ in range(n)]
    for i in range(len(roads)):
        next_[roads[i][0]].append([roads[i][1], i])
        next_[roads[i][1]].append([roads[i][0], i])
    worst = 0
    clock = 0

    # Returns the number of towns below u, counting u.
    def towns(u, came_by, next_, number, low):
        nonlocal worst, clock
        clock += 1
        number[u] = clock
        low[u] = clock
        total = 1
        for e in next_[u]:
            v = e[0]
            if e[1] == came_by:
                continue
            if number[v] > 0:
                low[u] = min(low[u], number[v])
                continue
            below = towns(v, e[1], next_, number, low)
            total += below
            low[u] = min(low[u], low[v])
            if low[v] > number[u]:
                worst = max(worst, below * (len(number) - below))
        return total

    number = [0] * n  # 0 means not visited
    low = [0] * n
    towns(0, -1, next_, number, low)
    return worst
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WorstRoad(int n, int[][] roads) {
        List<List<int[]>> next = new List<List<int[]>>();
        for (int i = 0; i < n; i++) next.Add(new List<int[]>());
        for (int i = 0; i < roads.Length; i++) {
            next[roads[i][0]].Add(new int[] {roads[i][1], i});
            next[roads[i][1]].Add(new int[] {roads[i][0], i});
        }
        long worst = 0;
        int[] number = new int[n], low = new int[n];
        int clock = 0;
        Size(0, -1, next, number, low, ref clock, ref worst);
        return worst;
    }

    static int Size(int u, int from, List<List<int[]>> next, int[] number, int[] low, ref int clock, ref long worst) {
        number[u] = low[u] = ++clock;
        int towns = 1;
        foreach (int[] e in next[u]) {
            int v = e[0];
            if (e[1] == from) continue;
            if (number[v] > 0) {
                low[u] = Math.Min(low[u], number[v]);
                continue;
            }
            int below = Size(v, e[1], next, number, low, ref clock, ref worst);
            towns += below;
            low[u] = Math.Min(low[u], low[v]);
            if (low[v] > number[u])
                worst = Math.Max(worst, (long) below * (number.Length - below));
        }
        return towns;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

static int size(int u, int from, Rows* next, int* number, int numberSize, int* low, int* clock, long long* worst) {
    number[u] = low[u] = ++(*clock);
    int towns = 1;
    for (int i = 0; i < next[u].last; i++) {
        int* e = next[u].data[i];
        int v = e[0];
        if (e[1] == from) continue;
        if (number[v] > 0) {
            low[u] = min(low[u], number[v]);
            continue;
        }
        int below = size(v, e[1], next, number, numberSize, low, clock, worst);
        towns += below;
        low[u] = min(low[u], low[v]);
        if (low[v] > number[u])
            *worst = max(*worst, (long long) below * (numberSize - below));
    }
    return towns;
}

long long worstRoad(int n, int** roads, int roadsSize, int* roadsColSize) {
    Rows* next = calloc(n, sizeof(Rows));
    for (int i = 0; i < roadsSize; i++) {
        rows_add(&next[roads[i][0]], roads[i][1], i, 0);
        rows_add(&next[roads[i][1]], roads[i][0], i, 0);
    }
    long long worst = 0;
    int* number = calloc(n, sizeof(int));
    int* low = calloc(n, sizeof(int));
    int clock = 0;
    size(0, -1, next, number, n, low, &clock, &worst);
    return worst;
}
`,cpp:`int size(int u, int from, vector<vector<vector<int>>>& next, vector<int>& number, vector<int>& low, int& clock, long long& worst) {
    number[u] = low[u] = ++clock;
    int towns = 1;
    for (auto& e : next[u]) {
        int v = e[0];
        if (e[1] == from) continue;
        if (number[v] > 0) {
            low[u] = min(low[u], number[v]);
            continue;
        }
        int below = size(v, e[1], next, number, low, clock, worst);
        towns += below;
        low[u] = min(low[u], low[v]);
        if (low[v] > number[u])
            worst = max(worst, (long long) below * ((int) number.size() - below));
    }
    return towns;
}

long long worstRoad(int n, vector<vector<int>>& roads) {
    vector<vector<vector<int>>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (int i = 0; i < (int) roads.size(); i++) {
        next[roads[i][0]].push_back({roads[i][1], i});
        next[roads[i][1]].push_back({roads[i][0], i});
    }
    long long worst = 0;
    vector<int> number(n), low(n);
    int clock = 0;
    size(0, -1, next, number, low, clock, worst);
    return worst;
}
`},"hash-1":{pseudo:`function exactly(stamps, k)
    count = new map
    for each s in stamps
        count[s] = (count[s] or 0) + 1
    sets = 0
    for each value c in count
        if c == k
            sets = sets + 1
    return sets`,java:`import java.util.*;

class Solution {
    static int exactly(int[] stamps, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int s : stamps) count.merge(s, 1, Integer::sum);
        int sets = 0;
        for (int c : count.values()) if (c == k) sets++;
        return sets;
    }
}
`,python:`from prelude import *


def exactly(stamps, k):
    count = {}
    for s in stamps:
        count[s] = count.get(s, 0) + 1
    sets = 0
    for c in count.values():
        if c == k:
            sets += 1
    return sets
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Exactly(int[] stamps, int k) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        foreach (int s in stamps) count[s] = Get(count, s) + 1;
        int sets = 0;
        foreach (int c in count.Values) if (c == k) sets++;
        return sets;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

int exactly(int* stamps, int stampsSize, int k) {
    Map count = {0};
    for (int i = 0; i < stampsSize; i++) {
        int s = stamps[i];
        map_add(&count, s, 1);
    }
    int sets = 0;
    for (int i = 0; i < count.room; i++) {
        if (!count.used[i]) continue;
        int c = count.values[i];
        if (c == k) sets++;
    }
    return sets;
}
`,cpp:`int exactly(vector<int>& stamps, int k) {
    unordered_map<int, int> count;
    for (int s : stamps) ++count[s];
    int sets = 0;
    for (auto& [key, c] : count) if (c == k) sets++;
    return sets;
}
`},"hash-2":{pseudo:`function fairSwaps(mine, yours)
    seen = new map
    pairs = 0
    for i from 0 to length(mine) - 1
        seen[mine[i] - yours[i]] = (seen[mine[i] - yours[i]] or 0) + 1
        earlier = seen[mine[i] - yours[i]] - 1
        pairs = pairs + earlier
    return pairs`,java:`import java.util.*;

class Solution {
    static long fairSwaps(int[] mine, int[] yours) {
        Map<Integer, Integer> seen = new HashMap<>();
        long pairs = 0;
        for (int i = 0; i < mine.length; i++) {
            int earlier = seen.merge(mine[i] - yours[i], 1, Integer::sum) - 1;
            pairs += earlier;
        }
        return pairs;
    }
}
`,python:`from prelude import *


def fair_swaps(mine, yours):
    seen = {}
    pairs = 0
    for i in range(len(mine)):
        seen[mine[i] - yours[i]] = seen.get(mine[i] - yours[i], 0) + 1
        earlier = seen[mine[i] - yours[i]] - 1
        pairs += earlier
    return pairs
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long FairSwaps(int[] mine, int[] yours) {
        Dictionary<int, int> seen = new Dictionary<int, int>();
        long pairs = 0;
        for (int i = 0; i < mine.Length; i++) {
            int earlier = (seen[mine[i] - yours[i]] = Get(seen, mine[i] - yours[i]) + 1) - 1;
            pairs += earlier;
        }
        return pairs;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

long long fairSwaps(int* mine, int mineSize, int* yours, int yoursSize) {
    Map seen = {0};
    long long pairs = 0;
    for (int i = 0; i < mineSize; i++) {
        int earlier = map_add(&seen, mine[i] - yours[i], 1) - 1;
        pairs += earlier;
    }
    return pairs;
}
`,cpp:`long long fairSwaps(vector<int>& mine, vector<int>& yours) {
    unordered_map<int, int> seen;
    long long pairs = 0;
    for (int i = 0; i < (int) mine.size(); i++) {
        int earlier = ++seen[mine[i] - yours[i]] - 1;
        pairs += earlier;
    }
    return pairs;
}
`},"hash-3":{pseudo:`function longestRun(cards)
    set = new set
    for each c in cards
        set.add(c)
    lengthFrom = new map   // first card of a run -> its length
    for each x in set
        if x - 1 is in set
            continue
        end = x
        while end + 1 is in set
            end = end + 1
        lengthFrom[x] = end - x + 1
    best = 0
    for each key x in lengthFrom
        gap = x + lengthFrom[x]   // the first missing number
        best = max(best, lengthFrom[x] + 1 + (lengthFrom[gap + 1] or 0))
    return best`,java:`import java.util.*;

class Solution {
    static int longestRun(int[] cards) {
        Set<Integer> set = new HashSet<>();
        for (int c : cards) set.add(c);
        Map<Integer, Integer> lengthFrom = new HashMap<>();
        for (int x : set) {
            if (set.contains(x - 1)) continue;
            int end = x;
            while (set.contains(end + 1)) end++;
            lengthFrom.put(x, end - x + 1);
        }
        int best = 0;
        for (Map.Entry<Integer, Integer> block : lengthFrom.entrySet()) {
            int gap = block.getKey() + block.getValue();            // the first missing number
            best = Math.max(best, block.getValue() + 1 + lengthFrom.getOrDefault(gap + 1, 0));
        }
        return best;
    }
}
`,python:`from prelude import *


def longest_run(cards):
    set_ = set()
    for c in cards:
        set_.add(c)
    length_from = {}  # first card of a run -> its length
    for x in set_:
        if x - 1 in set_:
            continue
        end = x
        while end + 1 in set_:
            end += 1
        length_from[x] = end - x + 1
    best = 0
    for x in length_from:
        gap = x + length_from[x]  # the first missing number
        best = max(best, length_from[x] + 1 + length_from.get(gap + 1, 0))
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestRun(int[] cards) {
        HashSet<int> set = new HashSet<int>();
        foreach (int c in cards) set.Add(c);
        Dictionary<int, int> lengthFrom = new Dictionary<int, int>();
        foreach (int x in set) {
            if (set.Contains(x - 1)) continue;
            int end = x;
            while (set.Contains(end + 1)) end++;
            lengthFrom[x] = end - x + 1;
        }
        int best = 0;
        foreach (int x in lengthFrom.Keys) {
            int gap = x + lengthFrom[x];                        // the first missing number
            best = Math.Max(best, lengthFrom[x] + 1 + Get(lengthFrom, gap + 1));
        }
        return best;
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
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

int longestRun(int* cards, int cardsSize) {
    Map set = {0};
    for (int i = 0; i < cardsSize; i++) {
        int c = cards[i];
        map_put(&set, c, 1);
    }
    Map lengthFrom = {0};
    for (int i = 0; i < set.room; i++) {
        if (!set.used[i]) continue;
        int x = set.keys[i];
        if (map_has(&set, x - 1)) continue;
        int end = x;
        while (map_has(&set, end + 1)) end++;
        map_put(&lengthFrom, x, end - x + 1);
    }
    int best = 0;
    for (int i = 0; i < lengthFrom.room; i++) {
        if (!lengthFrom.used[i]) continue;
        int x = lengthFrom.keys[i];
        int gap = x + map_get(&lengthFrom, x);                        // the first missing number
        best = max(best, map_get(&lengthFrom, x) + 1 + map_get(&lengthFrom, gap + 1));
    }
    return best;
}
`,cpp:`int longestRun(vector<int>& cards) {
    unordered_set<int> set;
    for (int c : cards) set.insert(c);
    unordered_map<int, int> lengthFrom;
    for (int x : set) {
        if (set.count(x - 1)) continue;
        int end = x;
        while (set.count(end + 1)) end++;
        lengthFrom[x] = end - x + 1;
    }
    int best = 0;
    for (auto& [x, value] : lengthFrom) {
        int gap = x + lengthFrom[x];                        // the first missing number
        best = max(best, lengthFrom[x] + 1 + (lengthFrom.count(gap + 1) ? lengthFrom[gap + 1] : 0));
    }
    return best;
}
`},"prefix-1":{pseudo:`function balancePoints(w)
    total = 0
    left = 0
    for each x in w
        total = total + x
    points = 0
    for each x in w
        if left == total - left - x
            points = points + 1
        left = left + x
    return points`,java:`import java.util.*;

class Solution {
    static int balancePoints(int[] w) {
        long total = 0, left = 0;
        for (int x : w) total += x;
        int points = 0;
        for (int x : w) {
            if (left == total - left - x) points++;
            left += x;
        }
        return points;
    }
}
`,python:`from prelude import *


def balance_points(w):
    total = 0
    left = 0
    for x in w:
        total += x
    points = 0
    for x in w:
        if left == total - left - x:
            points += 1
        left += x
    return points
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BalancePoints(int[] w) {
        long total = 0, left = 0;
        foreach (int x in w) total += x;
        int points = 0;
        foreach (int x in w) {
            if (left == total - left - x) points++;
            left += x;
        }
        return points;
    }
}
`,c:`int balancePoints(int* w, int wSize) {
    long long total = 0, left = 0;
    for (int i = 0; i < wSize; i++) {
        int x = w[i];
        total += x;
    }
    int points = 0;
    for (int i = 0; i < wSize; i++) {
        int x = w[i];
        if (left == total - left - x) points++;
        left += x;
    }
    return points;
}
`,cpp:`int balancePoints(vector<int>& w) {
    long long total = 0, left = 0;
    for (int x : w) total += x;
    int points = 0;
    for (int x : w) {
        if (left == total - left - x) points++;
        left += x;
    }
    return points;
}
`},"prefix-2":{pseudo:`function shifts(tips, goal)
    count = new map
    before = 0   // before is the sum up to the previous hour, not counting it
    now = 0
    shifts = 0
    for i from 0 to length(tips) - 1
        previous = now
        now = now + tips[i]
        if i > 0
            count[before] = (count[before] or 0) + 1
        shifts = shifts + (count[now - goal] or 0)
        before = previous
    return shifts`,java:`import java.util.*;

class Solution {
    static long shifts(int[] tips, int goal) {
        Map<Long, Integer> count = new HashMap<>();
        long before = 0, now = 0, shifts = 0;           // before is the sum up to the previous hour, not counting it
        for (int i = 0; i < tips.length; i++) {
            long previous = now;
            now += tips[i];
            if (i > 0) count.merge(before, 1, Integer::sum);
            shifts += count.getOrDefault(now - goal, 0);
            before = previous;
        }
        return shifts;
    }
}
`,python:`from prelude import *


def shifts(tips, goal):
    count = {}
    before = 0  # before is the sum up to the previous hour, not counting it
    now = 0
    shifts = 0
    for i in range(len(tips)):
        previous = now
        now += tips[i]
        if i > 0:
            count[before] = count.get(before, 0) + 1
        shifts += count.get(now - goal, 0)
        before = previous
    return shifts
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Shifts(int[] tips, int goal) {
        Dictionary<long, int> count = new Dictionary<long, int>();
        long before = 0, now = 0, shifts = 0;           // before is the sum up to the previous hour, not counting it
        for (int i = 0; i < tips.Length; i++) {
            long previous = now;
            now += tips[i];
            if (i > 0) count[before] = Get(count, before) + 1;
            shifts += Get(count, now - goal);
            before = previous;
        }
        return shifts;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

long long shifts(int* tips, int tipsSize, int goal) {
    Map count = {0};
    long long before = 0, now = 0, shifts = 0;           // before is the sum up to the previous hour, not counting it
    for (int i = 0; i < tipsSize; i++) {
        long long previous = now;
        now += tips[i];
        if (i > 0) map_add(&count, before, 1);
        shifts += map_get(&count, now - goal);
        before = previous;
    }
    return shifts;
}
`,cpp:`long long shifts(vector<int>& tips, int goal) {
    unordered_map<long long, int> count;
    long long before = 0, now = 0, shifts = 0;           // before is the sum up to the previous hour, not counting it
    for (int i = 0; i < (int) tips.size(); i++) {
        long long previous = now;
        now += tips[i];
        if (i > 0) ++count[before];
        shifts += count[now - goal];
        before = previous;
    }
    return shifts;
}
`},"prefix-3":{pseudo:`function quiet(change)
    seen = new map   // keys are [sum, parity, place]
    sum = 0
    stretches = 0
    parity = 0
    seen[[0, 0, 0]] = 1
    for i from 0 to length(change) - 1
        sum = sum + change[i]
        if change[i] < 0
            parity = parity XOR 1
        state = [sum, parity, (i + 1) % 3]
        seen[state] = (seen[state] or 0) + 1
        stretches = stretches + seen[state] - 1
    return stretches`,java:`import java.util.*;

class Solution {
    record State(long sum, int parity, int place) {}
    static long quiet(int[] change) {
        Map<State, Integer> seen = new HashMap<>();
        long sum = 0, stretches = 0;
        int parity = 0;
        seen.put(new State(0, 0, 0), 1);
        for (int i = 0; i < change.length; i++) {
            sum += change[i];
            if (change[i] < 0) parity ^= 1;
            stretches += seen.merge(new State(sum, parity, (i + 1) % 3), 1, Integer::sum) - 1;
        }
        return stretches;
    }
}
`,python:`from prelude import *


def quiet(change):
    seen = {}  # keys are (sum, parity, place)
    total = 0
    stretches = 0
    parity = 0
    seen[0, 0, 0] = 1
    for i in range(len(change)):
        total += change[i]
        if change[i] < 0:
            parity ^= 1
        state = (total, parity, (i + 1) % 3)
        seen[state] = seen.get(state, 0) + 1
        stretches += seen[state] - 1
    return stretches
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Quiet(int[] change) {
        Dictionary<long, int> seen = new Dictionary<long, int>();         // the key holds sum, parity and place
        long sum = 0, stretches = 0;
        int parity = 0;
        seen[0L] = 1;
        for (int i = 0; i < change.Length; i++) {
            sum += change[i];
            if (change[i] < 0) parity ^= 1;
            stretches += (seen[sum * 6 + parity * 3 + (i + 1) % 3] = Get(seen, sum * 6 + parity * 3 + (i + 1) % 3) + 1) - 1;
        }
        return stretches;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

long long quiet(int* change, int changeSize) {
    Map seen = {0};         // the key holds sum, parity and place
    long long sum = 0, stretches = 0;
    int parity = 0;
    map_put(&seen, 0LL, 1);
    for (int i = 0; i < changeSize; i++) {
        sum += change[i];
        if (change[i] < 0) parity ^= 1;
        stretches += map_add(&seen, sum * 6 + parity * 3 + (i + 1) % 3, 1) - 1;
    }
    return stretches;
}
`,cpp:`long long quiet(vector<int>& change) {
    unordered_map<long long, int> seen;         // the key holds sum, parity and place
    long long sum = 0, stretches = 0;
    int parity = 0;
    seen[0LL] = 1;
    for (int i = 0; i < (int) change.size(); i++) {
        sum += change[i];
        if (change[i] < 0) parity ^= 1;
        stretches += ++seen[sum * 6 + parity * 3 + (i + 1) % 3] - 1;
    }
    return stretches;
}
`},"twoptr-1":{pseudo:`function shortestWait(a, b)
    i = 0
    j = 0
    best = infinity
    while i < length(a) and j < length(b)
        best = min(best, abs(a[i] - b[j]))
        if a[i] < b[j]
            i = i + 1
        else
            j = j + 1
    return best`,java:`import java.util.*;

class Solution {
    static long shortestWait(int[] a, int[] b) {
        int i = 0, j = 0;
        long best = Long.MAX_VALUE;
        while (i < a.length && j < b.length) {
            best = Math.min(best, Math.abs((long) a[i] - b[j]));
            if (a[i] < b[j]) i++;
            else j++;
        }
        return best;
    }
}
`,python:`from prelude import *


def shortest_wait(a, b):
    i = 0
    j = 0
    best = float("inf")
    while i < len(a) and j < len(b):
        best = min(best, abs(a[i] - b[j]))
        if a[i] < b[j]:
            i += 1
        else:
            j += 1
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long ShortestWait(int[] a, int[] b) {
        int i = 0, j = 0;
        long best = long.MaxValue;
        while (i < a.Length && j < b.Length) {
            best = Math.Min(best, Math.Abs((long) a[i] - b[j]));
            if (a[i] < b[j]) i++;
            else j++;
        }
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

long long shortestWait(int* a, int aSize, int* b, int bSize) {
    int i = 0, j = 0;
    long long best = LLONG_MAX;
    while (i < aSize && j < bSize) {
        best = min(best, llabs((long long) a[i] - b[j]));
        if (a[i] < b[j]) i++;
        else j++;
    }
    return best;
}
`,cpp:`long long shortestWait(vector<int>& a, vector<int>& b) {
    int i = 0, j = 0;
    long long best = LLONG_MAX;
    while (i < (int) a.size() && j < (int) b.size()) {
        best = min(best, abs((long long) a[i] - b[j]));
        if (a[i] < b[j]) i++;
        else j++;
    }
    return best;
}
`},"twoptr-2":{pseudo:`function pairs(weight, lo, hi)
    w = copy of weight
    sort w
    return atMost(w, hi) - atMost(w, lo - 1)

function atMost(w, limit)
    count = 0
    l = 0
    r = length(w) - 1
    while l < r
        if w[l] + w[r] <= limit
            count = count + r - l
            l = l + 1
        else
            r = r - 1
    return count`,java:`import java.util.*;

class Solution {
    static long pairs(int[] weight, int lo, int hi) {
        int[] w = weight.clone();
        Arrays.sort(w);
        return atMost(w, hi) - atMost(w, (long) lo - 1);
    }
    static long atMost(int[] w, long limit) {
        long count = 0;
        int l = 0, r = w.length - 1;
        while (l < r) {
            if ((long) w[l] + w[r] <= limit) count += r - l++;
            else r--;
        }
        return count;
    }
}
`,python:`from prelude import *


def pairs(weight, lo, hi):
    w = weight[:]
    w.sort()
    return at_most(w, hi) - at_most(w, lo - 1)


def at_most(w, limit):
    count = 0
    l = 0
    r = len(w) - 1
    while l < r:
        if w[l] + w[r] <= limit:
            count += r - l
            l += 1
        else:
            r -= 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Pairs(int[] weight, int lo, int hi) {
        int[] w = (int[]) weight.Clone();
        Array.Sort(w);
        return AtMost(w, hi) - AtMost(w, (long) lo - 1);
    }

    static long AtMost(int[] w, long limit) {
        long count = 0;
        int l = 0, r = w.Length - 1;
        while (l < r) {
            if ((long) w[l] + w[r] <= limit) count += r - l++;
            else r--;
        }
        return count;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

static long long atMost(int* w, int wSize, long long limit) {
    long long count = 0;
    int l = 0, r = wSize - 1;
    while (l < r) {
        if ((long long) w[l] + w[r] <= limit) count += r - l++;
        else r--;
    }
    return count;
}

long long pairs(int* weight, int weightSize, int lo, int hi) {
    int* w = malloc(weightSize * sizeof(int));
    memcpy(w, weight, weightSize * sizeof(int));
    qsort(w, weightSize, sizeof(int), by_value);
    return atMost(w, weightSize, hi) - atMost(w, weightSize, (long long) lo - 1);
}
`,cpp:`long long atMost(vector<int>& w, long long limit) {
    long long count = 0;
    int l = 0, r = (int) w.size() - 1;
    while (l < r) {
        if ((long long) w[l] + w[r] <= limit) count += r - l++;
        else r--;
    }
    return count;
}

long long pairs(vector<int>& weight, int lo, int hi) {
    vector<int> w = weight;
    sort(w.begin(), w.end());
    return atMost(w, hi) - atMost(w, (long long) lo - 1);
}
`},"twoptr-3":{pseudo:`function triangles(stick, rope)
    s = copy of stick
    sort s
    total = 0
    for c from 2 to length(s) - 1
        if rope - s[c] > s[c]
            total = total + atMost(s, c, rope - s[c]) - atMost(s, c, s[c])
    return total

// Pairs among the first n sticks with a sum of at most limit.
function atMost(s, n, limit)
    count = 0
    l = 0
    r = n - 1
    while l < r
        if s[l] + s[r] <= limit
            count = count + r - l
            l = l + 1
        else
            r = r - 1
    return count`,java:`import java.util.*;

class Solution {
    static long triangles(int[] stick, int rope) {
        int[] s = stick.clone();
        Arrays.sort(s);
        long total = 0;
        for (int c = 2; c < s.length; c++) {
            if (rope - s[c] > s[c]) total += atMost(s, c, rope - s[c]) - atMost(s, c, s[c]);
        }
        return total;
    }
    /** Pairs among the first n sticks with a sum of at most limit. */
    static long atMost(int[] s, int n, int limit) {
        long count = 0;
        int l = 0, r = n - 1;
        while (l < r) {
            if (s[l] + s[r] <= limit) count += r - l++;
            else r--;
        }
        return count;
    }
}
`,python:`from prelude import *


def triangles(stick, rope):
    s = stick[:]
    s.sort()
    total = 0
    for c in range(2, len(s)):
        if rope - s[c] > s[c]:
            total += at_most(s, c, rope - s[c]) - at_most(s, c, s[c])
    return total


# Pairs among the first n sticks with a sum of at most limit.
def at_most(s, n, limit):
    count = 0
    l = 0
    r = n - 1
    while l < r:
        if s[l] + s[r] <= limit:
            count += r - l
            l += 1
        else:
            r -= 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Triangles(int[] stick, int rope) {
        int[] s = (int[]) stick.Clone();
        Array.Sort(s);
        long total = 0;
        for (int c = 2; c < s.Length; c++) {
            if (rope - s[c] > s[c]) total += AtMost(s, c, rope - s[c]) - AtMost(s, c, s[c]);
        }
        return total;
    }

    // Pairs among the first n sticks with a sum of at most limit.
    static long AtMost(int[] s, int n, int limit) {
        long count = 0;
        int l = 0, r = n - 1;
        while (l < r) {
            if (s[l] + s[r] <= limit) count += r - l++;
            else r--;
        }
        return count;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

// Pairs among the first n sticks with a sum of at most limit.
static long long atMost(int* s, int n, int limit) {
    long long count = 0;
    int l = 0, r = n - 1;
    while (l < r) {
        if (s[l] + s[r] <= limit) count += r - l++;
        else r--;
    }
    return count;
}

long long triangles(int* stick, int stickSize, int rope) {
    int* s = malloc(stickSize * sizeof(int));
    memcpy(s, stick, stickSize * sizeof(int));
    qsort(s, stickSize, sizeof(int), by_value);
    long long total = 0;
    for (int c = 2; c < stickSize; c++) {
        if (rope - s[c] > s[c]) total += atMost(s, c, rope - s[c]) - atMost(s, c, s[c]);
    }
    return total;
}
`,cpp:`// Pairs among the first n sticks with a sum of at most limit.
long long atMost(vector<int>& s, int n, int limit) {
    long long count = 0;
    int l = 0, r = n - 1;
    while (l < r) {
        if (s[l] + s[r] <= limit) count += r - l++;
        else r--;
    }
    return count;
}

long long triangles(vector<int>& stick, int rope) {
    vector<int> s = stick;
    sort(s.begin(), s.end());
    long long total = 0;
    for (int c = 2; c < (int) s.size(); c++) {
        if (rope - s[c] > s[c]) total += atMost(s, c, rope - s[c]) - atMost(s, c, s[c]);
    }
    return total;
}
`},"window-1":{pseudo:`function sunny(hours, k, goal)
    sum = 0
    needed = goal * k
    count = 0
    for i from 0 to length(hours) - 1
        sum = sum + hours[i]
        if i >= k
            sum = sum - hours[i - k]
        if i >= k - 1 and sum >= needed
            count = count + 1
    return count`,java:`import java.util.*;

class Solution {
    static int sunny(int[] hours, int k, int goal) {
        long sum = 0, needed = (long) goal * k;
        int count = 0;
        for (int i = 0; i < hours.length; i++) {
            sum += hours[i];
            if (i >= k) sum -= hours[i - k];
            if (i >= k - 1 && sum >= needed) count++;
        }
        return count;
    }
}
`,python:`from prelude import *


def sunny(hours, k, goal):
    total = 0
    needed = goal * k
    count = 0
    for i in range(len(hours)):
        total += hours[i]
        if i >= k:
            total -= hours[i - k]
        if i >= k - 1 and total >= needed:
            count += 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Sunny(int[] hours, int k, int goal) {
        long sum = 0, needed = (long) goal * k;
        int count = 0;
        for (int i = 0; i < hours.Length; i++) {
            sum += hours[i];
            if (i >= k) sum -= hours[i - k];
            if (i >= k - 1 && sum >= needed) count++;
        }
        return count;
    }
}
`,c:`int sunny(int* hours, int hoursSize, int k, int goal) {
    long long sum = 0, needed = (long long) goal * k;
    int count = 0;
    for (int i = 0; i < hoursSize; i++) {
        sum += hours[i];
        if (i >= k) sum -= hours[i - k];
        if (i >= k - 1 && sum >= needed) count++;
    }
    return count;
}
`,cpp:`int sunny(vector<int>& hours, int k, int goal) {
    long long sum = 0, needed = (long long) goal * k;
    int count = 0;
    for (int i = 0; i < (int) hours.size(); i++) {
        sum += hours[i];
        if (i >= k) sum -= hours[i - k];
        if (i >= k - 1 && sum >= needed) count++;
    }
    return count;
}
`},"window-2":{pseudo:`function longestTour(water, need, spare)
    cost = 0
    best = 0
    l = 0
    for r from 0 to length(water) - 1
        cost = cost + max(0, need - water[r])
        while cost > spare
            cost = cost - max(0, need - water[l])
            l = l + 1
        best = max(best, r - l + 1)
    return best`,java:`import java.util.*;

class Solution {
    static int longestTour(int[] water, int need, long spare) {
        long cost = 0;
        int best = 0;
        for (int l = 0, r = 0; r < water.length; r++) {
            cost += Math.max(0, need - water[r]);
            while (cost > spare) cost -= Math.max(0, need - water[l++]);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}
`,python:`from prelude import *


def longest_tour(water, need, spare):
    cost = 0
    best = 0
    l = 0
    for r in range(len(water)):
        cost += max(0, need - water[r])
        while cost > spare:
            cost -= max(0, need - water[l])
            l += 1
        best = max(best, r - l + 1)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestTour(int[] water, int need, long spare) {
        long cost = 0;
        int best = 0;
        for (int l = 0, r = 0; r < water.Length; r++) {
            cost += Math.Max(0, need - water[r]);
            while (cost > spare) cost -= Math.Max(0, need - water[l++]);
            best = Math.Max(best, r - l + 1);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestTour(int* water, int waterSize, int need, long long spare) {
    long long cost = 0;
    int best = 0;
    for (int l = 0, r = 0; r < waterSize; r++) {
        cost += max(0, need - water[r]);
        while (cost > spare) cost -= max(0, need - water[l++]);
        best = max(best, r - l + 1);
    }
    return best;
}
`,cpp:`int longestTour(vector<int>& water, int need, long long spare) {
    long long cost = 0;
    int best = 0;
    for (int l = 0, r = 0; r < (int) water.size(); r++) {
        cost += max(0, need - water[r]);
        while (cost > spare) cost -= max(0, need - water[l++]);
        best = max(best, r - l + 1);
    }
    return best;
}
`},"window-3":{pseudo:`function playlists(artist, a, b)
    return atMost(artist, b) - atMost(artist, a - 1)

function atMost(artist, limit)
    count = new map
    parts = 0
    l = 0
    for r from 0 to length(artist) - 1
        count[artist[r]] = (count[artist[r]] or 0) + 1
        while size(count) > limit
            left = artist[l]
            l = l + 1
            count[left] = count[left] - 1
            if count[left] == 0
                remove left from count
        parts = parts + r - l + 1
    return parts`,java:`import java.util.*;

class Solution {
    static long playlists(int[] artist, int a, int b) {
        return atMost(artist, b) - atMost(artist, a - 1);
    }
    static long atMost(int[] artist, int limit) {
        Map<Integer, Integer> count = new HashMap<>();
        long parts = 0;
        for (int l = 0, r = 0; r < artist.length; r++) {
            count.merge(artist[r], 1, Integer::sum);
            while (count.size() > limit) {
                int left = artist[l++];
                if (count.merge(left, -1, Integer::sum) == 0) count.remove(left);
            }
            parts += r - l + 1;
        }
        return parts;
    }
}
`,python:`from prelude import *


def playlists(artist, a, b):
    return at_most(artist, b) - at_most(artist, a - 1)


def at_most(artist, limit):
    count = {}
    parts = 0
    l = 0
    for r in range(len(artist)):
        count[artist[r]] = count.get(artist[r], 0) + 1
        while len(count) > limit:
            left = artist[l]
            l += 1
            count[left] -= 1
            if count[left] == 0:
                del count[left]
        parts += r - l + 1
    return parts
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Playlists(int[] artist, int a, int b) {
        return AtMost(artist, b) - AtMost(artist, a - 1);
    }

    static long AtMost(int[] artist, int limit) {
        Dictionary<int, int> count = new Dictionary<int, int>();
        long parts = 0;
        for (int l = 0, r = 0; r < artist.Length; r++) {
            count[artist[r]] = Get(count, artist[r]) + 1;
            while (count.Count > limit) {
                int left = artist[l++];
                if ((count[left] = Get(count, left) - 1) == 0) count.Remove(left);
            }
            parts += r - l + 1;
        }
        return parts;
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}
static void map_remove(Map* m, long long key) {
    int i = map_slot(m, key);
    if (!m->used[i]) return;
    m->used[i] = 0;
    m->size--;
    for (int j = (i + 1) & (m->room - 1); m->used[j]; j = (j + 1) & (m->room - 1)) {   // put the ones behind it again
        m->used[j] = 0;
        int k = map_slot(m, m->keys[j]);
        m->used[k] = 1; m->keys[k] = m->keys[j]; m->values[k] = m->values[j];
    }
}

static long long atMost(int* artist, int artistSize, int limit) {
    Map count = {0};
    long long parts = 0;
    for (int l = 0, r = 0; r < artistSize; r++) {
        map_add(&count, artist[r], 1);
        while (count.size > limit) {
            int left = artist[l++];
            if (map_add(&count, left, -1) == 0) map_remove(&count, left);
        }
        parts += r - l + 1;
    }
    return parts;
}

long long playlists(int* artist, int artistSize, int a, int b) {
    return atMost(artist, artistSize, b) - atMost(artist, artistSize, a - 1);
}
`,cpp:`long long atMost(vector<int>& artist, int limit) {
    unordered_map<int, int> count;
    long long parts = 0;
    for (int l = 0, r = 0; r < (int) artist.size(); r++) {
        ++count[artist[r]];
        while ((int) count.size() > limit) {
            int left = artist[l++];
            if (--count[left] == 0) count.erase(left);
        }
        parts += r - l + 1;
    }
    return parts;
}

long long playlists(vector<int>& artist, int a, int b) {
    return atMost(artist, b) - atMost(artist, a - 1);
}
`},"stack-1":{pseudo:`function typed(keys)
    page = new list
    for each k in keys
        if k == '<'
            if page is not empty
                page.removeLast()
        else if k == '!'
            if page is not empty
                page.add(page.last())
        else
            page.add(k)
    return text of page`,java:`import java.util.*;

class Solution {
    static String typed(String keys) {
        StringBuilder page = new StringBuilder();
        for (char k : keys.toCharArray()) {
            int n = page.length();
            if (k == '<') { if (n > 0) page.setLength(n - 1); }
            else if (k == '!') { if (n > 0) page.append(page.charAt(n - 1)); }
            else page.append(k);
        }
        return page.toString();
    }
}
`,python:`from prelude import *


def typed(keys):
    page = []
    for k in keys:
        if k == "<":
            if page:
                page.pop()
        elif k == "!":
            if page:
                page.append(page[-1])
        else:
            page.append(k)
    return "".join(page)
`,csharp:`using System.Text;

public class Solution {
    public static string Typed(string keys) {
        StringBuilder page = new StringBuilder();
        foreach (char k in keys) {
            int n = page.Length;
            if (k == '<') {
                if (n > 0) page.Length = n - 1;
            } else if (k == '!') {
                if (n > 0) page.Append(page[n - 1]);
            } else page.Append(k);
        }
        return page.ToString();
    }
}
`,c:`char* typed(char* keys) {
    char* page = malloc(strlen(keys) + 1);
    int n = 0;
    for (char* k = keys; *k; k++) {
        if (*k == '<') {
            if (n > 0) n--;
        } else if (*k == '!') {
            if (n > 0) { page[n] = page[n - 1]; n++; }
        } else page[n++] = *k;
    }
    page[n] = '\\0';
    return page;
}
`,cpp:`string typed(string keys) {
    string page;
    for (char k : keys) {
        if (k == '<') {
            if (!page.empty()) page.pop_back();
        } else if (k == '!') {
            if (!page.empty()) page += page.back();
        } else page += k;
    }
    return page;
}
`},"stack-2":{pseudo:`function lookBack(height)
    stack = new stack
    sum = 0
    for i from 0 to length(height) - 1
        while stack is not empty and height[stack.top()] <= height[i]
            stack.pop()
        if stack is not empty
            sum = sum + i - stack.top()
        stack.push(i)
    return sum`,java:`import java.util.*;

class Solution {
    static long lookBack(int[] height) {
        Deque<Integer> stack = new ArrayDeque<>();
        long sum = 0;
        for (int i = 0; i < height.length; i++) {
            while (!stack.isEmpty() && height[stack.peek()] <= height[i]) stack.pop();
            if (!stack.isEmpty()) sum += i - stack.peek();
            stack.push(i);
        }
        return sum;
    }
}
`,python:`from prelude import *


def look_back(height):
    stack = []
    total = 0
    for i in range(len(height)):
        while stack and height[stack[-1]] <= height[i]:
            stack.pop()
        if stack:
            total += i - stack[-1]
        stack.append(i)
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LookBack(int[] height) {
        Stack<int> stack = new Stack<int>();
        long sum = 0;
        for (int i = 0; i < height.Length; i++) {
            while (stack.Count > 0 && height[stack.Peek()] <= height[i]) stack.Pop();
            if (stack.Count > 0) sum += i - stack.Peek();
            stack.Push(i);
        }
        return sum;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

long long lookBack(int* height, int heightSize) {
    List stack = {0};
    long long sum = 0;
    for (int i = 0; i < heightSize; i++) {
        while (stack.last > 0 && height[stack.data[stack.last - 1]] <= height[i]) stack.last--;
        if (stack.last > 0) sum += i - stack.data[stack.last - 1];
        list_add(&stack, i);
    }
    return sum;
}
`,cpp:`long long lookBack(vector<int>& height) {
    stack<int> stack;
    long long sum = 0;
    for (int i = 0; i < (int) height.size(); i++) {
        while (!stack.empty() && height[stack.top()] <= height[i]) stack.pop();
        if (!stack.empty()) sum += i - stack.top();
        stack.push(i);
    }
    return sum;
}
`},"stack-3":{pseudo:`function descents(h)
    n = length(h)
    starts = new array of n times 0   // two stacks of positions
    lows = new array of n times 0
    s = 0
    l = 0
    count = 0
    for j from 0 to n - 1
        while s > 0 and h[starts[s - 1]] < h[j]
            s = s - 1
        starts[s] = j
        s = s + 1
        while l > 0 and h[lows[l - 1]] >= h[j]
            l = l - 1
        lower = lows[l - 1] if l > 0 else -1
        lows[l] = j
        l = l + 1
        lo = 0   // first start after the lower point
        hi = s
        while lo < hi
            mid = floor((lo + hi) / 2)
            if starts[mid] > lower
                hi = mid
            else
                lo = mid + 1
        count = count + s - lo
    return count`,java:`import java.util.*;

class Solution {
    static long descents(int[] h) {
        int n = h.length;
        int[] starts = new int[n], lows = new int[n];       // two stacks of positions
        int s = 0, l = 0;
        long count = 0;
        for (int j = 0; j < n; j++) {
            while (s > 0 && h[starts[s - 1]] < h[j]) s--;
            starts[s++] = j;
            while (l > 0 && h[lows[l - 1]] >= h[j]) l--;
            int lower = l > 0 ? lows[l - 1] : -1;
            lows[l++] = j;
            int lo = 0, hi = s;                             // first start after the lower point
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (starts[mid] > lower) hi = mid;
                else lo = mid + 1;
            }
            count += s - lo;
        }
        return count;
    }
}
`,python:`from prelude import *


def descents(h):
    n = len(h)
    starts = [0] * n  # two stacks of positions
    lows = [0] * n
    s = 0
    l = 0
    count = 0
    for j in range(n):
        while s > 0 and h[starts[s - 1]] < h[j]:
            s -= 1
        starts[s] = j
        s += 1
        while l > 0 and h[lows[l - 1]] >= h[j]:
            l -= 1
        lower = lows[l - 1] if l > 0 else -1
        lows[l] = j
        l += 1
        lo = 0  # first start after the lower point
        hi = s
        while lo < hi:
            mid = (lo + hi) // 2
            if starts[mid] > lower:
                hi = mid
            else:
                lo = mid + 1
        count += s - lo
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Descents(int[] h) {
        int n = h.Length;
        int[] starts = new int[n], lows = new int[n];       // two stacks of positions
        int s = 0, l = 0;
        long count = 0;
        for (int j = 0; j < n; j++) {
            while (s > 0 && h[starts[s - 1]] < h[j]) s--;
            starts[s++] = j;
            while (l > 0 && h[lows[l - 1]] >= h[j]) l--;
            int lower = l > 0 ? lows[l - 1] : -1;
            lows[l++] = j;
            int lo = 0, hi = s;                             // first start after the lower point
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (starts[mid] > lower) hi = mid;
                else lo = mid + 1;
            }
            count += s - lo;
        }
        return count;
    }
}
`,c:`long long descents(int* h, int hSize) {
    int n = hSize;
    int* starts = calloc(n, sizeof(int));
    int* lows = calloc(n, sizeof(int));       // two stacks of positions
    int s = 0, l = 0;
    long long count = 0;
    for (int j = 0; j < n; j++) {
        while (s > 0 && h[starts[s - 1]] < h[j]) s--;
        starts[s++] = j;
        while (l > 0 && h[lows[l - 1]] >= h[j]) l--;
        int lower = l > 0 ? lows[l - 1] : -1;
        lows[l++] = j;
        int lo = 0, hi = s;                             // first start after the lower point
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (starts[mid] > lower) hi = mid;
            else lo = mid + 1;
        }
        count += s - lo;
    }
    return count;
}
`,cpp:`long long descents(vector<int>& h) {
    int n = (int) h.size();
    vector<int> starts(n), lows(n);       // two stacks of positions
    int s = 0, l = 0;
    long long count = 0;
    for (int j = 0; j < n; j++) {
        while (s > 0 && h[starts[s - 1]] < h[j]) s--;
        starts[s++] = j;
        while (l > 0 && h[lows[l - 1]] >= h[j]) l--;
        int lower = l > 0 ? lows[l - 1] : -1;
        lows[l++] = j;
        int lo = 0, hi = s;                             // first start after the lower point
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (starts[mid] > lower) hi = mid;
            else lo = mid + 1;
        }
        count += s - lo;
    }
    return count;
}
`},"bsearch-1":{pseudo:`function inRange(price, filter)
    seen = new array of length(filter) times 0
    for i from 0 to length(filter) - 1
        seen[i] = firstAtLeast(price, filter[i][1] + 1) - firstAtLeast(price, filter[i][0])
    return seen

function firstAtLeast(a, x)
    lo = 0
    hi = length(a)
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if a[mid] >= x
            hi = mid
        else
            lo = mid + 1
    return lo`,java:`import java.util.*;

class Solution {
    static int[] inRange(int[] price, int[][] filter) {
        int[] seen = new int[filter.length];
        for (int i = 0; i < filter.length; i++) {
            seen[i] = firstAtLeast(price, filter[i][1] + 1) - firstAtLeast(price, filter[i][0]);
        }
        return seen;
    }
    static int firstAtLeast(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,python:`from prelude import *


def in_range(price, filter_):
    seen = [0] * len(filter_)
    for i in range(len(filter_)):
        seen[i] = first_at_least(price, filter_[i][1] + 1) - first_at_least(price, filter_[i][0])
    return seen


def first_at_least(a, x):
    lo = 0
    hi = len(a)
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if a[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] InRange(int[] price, int[][] filter) {
        int[] seen = new int[filter.Length];
        for (int i = 0; i < filter.Length; i++) {
            seen[i] = FirstAtLeast(price, filter[i][1] + 1) - FirstAtLeast(price, filter[i][0]);
        }
        return seen;
    }

    static int FirstAtLeast(int[] a, int x) {
        int lo = 0, hi = a.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static int firstAtLeast(int* a, int aSize, int x) {
    int lo = 0, hi = aSize;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int* inRange(int* price, int priceSize, int** filter, int filterSize, int* filterColSize, int* returnSize) {
    int* seen = calloc(filterSize, sizeof(int));
    for (int i = 0; i < filterSize; i++) {
        seen[i] = firstAtLeast(price, priceSize, filter[i][1] + 1) - firstAtLeast(price, priceSize, filter[i][0]);
    }
    *returnSize = filterSize;
    return seen;
}
`,cpp:`int firstAtLeast(vector<int>& a, int x) {
    int lo = 0, hi = (int) a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

vector<int> inRange(vector<int>& price, vector<vector<int>>& filter) {
    vector<int> seen((int) filter.size());
    for (int i = 0; i < (int) filter.size(); i++) {
        seen[i] = firstAtLeast(price, filter[i][1] + 1) - firstAtLeast(price, filter[i][0]);
    }
    return seen;
}
`},"bsearch-2":{pseudo:`function soonest(perPage, warmUp, pages)
    lo = 1
    hi = warmUp[0] + perPage[0] * pages
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if enough(perPage, warmUp, pages, mid)
            hi = mid
        else
            lo = mid + 1
    return lo

function enough(perPage, warmUp, pages, t)
    done = 0
    for i from 0 to length(perPage) - 1
        if done >= pages
            break
        if t > warmUp[i]
            done = done + floor((t - warmUp[i]) / perPage[i])
    return done >= pages`,java:`import java.util.*;

class Solution {
    static long soonest(int[] perPage, int[] warmUp, int pages) {
        long lo = 1, hi = warmUp[0] + (long) perPage[0] * pages;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (enough(perPage, warmUp, pages, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    static boolean enough(int[] perPage, int[] warmUp, int pages, long t) {
        long done = 0;
        for (int i = 0; i < perPage.length && done < pages; i++) {
            if (t > warmUp[i]) done += (t - warmUp[i]) / perPage[i];
        }
        return done >= pages;
    }
}
`,python:`from prelude import *


def soonest(per_page, warm_up, pages):
    lo = 1
    hi = warm_up[0] + per_page[0] * pages
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if enough(per_page, warm_up, pages, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def enough(per_page, warm_up, pages, t):
    done = 0
    for i in range(len(per_page)):
        if done >= pages:
            break
        if t > warm_up[i]:
            done += (t - warm_up[i]) // per_page[i]
    return done >= pages
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Soonest(int[] perPage, int[] warmUp, int pages) {
        long lo = 1, hi = warmUp[0] + (long) perPage[0] * pages;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (Enough(perPage, warmUp, pages, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static bool Enough(int[] perPage, int[] warmUp, int pages, long t) {
        long done = 0;
        for (int i = 0; i < perPage.Length && done < pages; i++) {
            if (t > warmUp[i]) done += (t - warmUp[i]) / perPage[i];
        }
        return done >= pages;
    }
}
`,c:`static bool enough(int* perPage, int perPageSize, int* warmUp, int pages, long long t) {
    long long done = 0;
    for (int i = 0; i < perPageSize && done < pages; i++) {
        if (t > warmUp[i]) done += (t - warmUp[i]) / perPage[i];
    }
    return done >= pages;
}

long long soonest(int* perPage, int perPageSize, int* warmUp, int warmUpSize, int pages) {
    long long lo = 1, hi = warmUp[0] + (long long) perPage[0] * pages;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (enough(perPage, perPageSize, warmUp, pages, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,cpp:`bool enough(vector<int>& perPage, vector<int>& warmUp, int pages, long long t) {
    long long done = 0;
    for (int i = 0; i < (int) perPage.size() && done < pages; i++) {
        if (t > warmUp[i]) done += (t - warmUp[i]) / perPage[i];
    }
    return done >= pages;
}

long long soonest(vector<int>& perPage, vector<int>& warmUp, int pages) {
    long long lo = 1, hi = warmUp[0] + (long long) perPage[0] * pages;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (enough(perPage, warmUp, pages, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`},"bsearch-3":{pseudo:`function kthMenu(main, dessert, k)
    lo = main[0] + dessert[0]
    hi = main[length(main) - 1] + dessert[length(dessert) - 1]
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        if countUpTo(main, dessert, mid) >= k
            hi = mid
        else
            lo = mid + 1
    return lo

function countUpTo(main, dessert, price)
    count = 0
    fit = length(dessert)
    for each m in main
        while fit > 0 and m + dessert[fit - 1] > price
            fit = fit - 1
        count = count + fit
    return count`,java:`import java.util.*;

class Solution {
    static long kthMenu(int[] main, int[] dessert, long k) {
        long lo = (long) main[0] + dessert[0];
        long hi = (long) main[main.length - 1] + dessert[dessert.length - 1];
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (countUpTo(main, dessert, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    static long countUpTo(int[] main, int[] dessert, long price) {
        long count = 0;
        int fit = dessert.length;
        for (int m : main) {
            while (fit > 0 && (long) m + dessert[fit - 1] > price) fit--;
            count += fit;
        }
        return count;
    }
}
`,python:`from prelude import *


def kth_menu(main, dessert, k):
    lo = main[0] + dessert[0]
    hi = main[len(main) - 1] + dessert[len(dessert) - 1]
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        if count_up_to(main, dessert, mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


def count_up_to(main, dessert, price):
    count = 0
    fit = len(dessert)
    for m in main:
        while fit > 0 and m + dessert[fit - 1] > price:
            fit -= 1
        count += fit
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long KthMenu(int[] main, int[] dessert, long k) {
        long lo = (long) main[0] + dessert[0];
        long hi = (long) main[main.Length - 1] + dessert[dessert.Length - 1];
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (CountUpTo(main, dessert, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    static long CountUpTo(int[] main, int[] dessert, long price) {
        long count = 0;
        int fit = dessert.Length;
        foreach (int m in main) {
            while (fit > 0 && (long) m + dessert[fit - 1] > price) fit--;
            count += fit;
        }
        return count;
    }
}
`,c:`static long long countUpTo(int* main, int mainSize, int* dessert, int dessertSize, long long price) {
    long long count = 0;
    int fit = dessertSize;
    for (int i = 0; i < mainSize; i++) {
        int m = main[i];
        while (fit > 0 && (long long) m + dessert[fit - 1] > price) fit--;
        count += fit;
    }
    return count;
}

long long kthMenu(int* main, int mainSize, int* dessert, int dessertSize, long long k) {
    long long lo = (long long) main[0] + dessert[0];
    long long hi = (long long) main[mainSize - 1] + dessert[dessertSize - 1];
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (countUpTo(main, mainSize, dessert, dessertSize, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,cpp:`long long countUpTo(vector<int>& main, vector<int>& dessert, long long price) {
    long long count = 0;
    int fit = (int) dessert.size();
    for (int m : main) {
        while (fit > 0 && (long long) m + dessert[fit - 1] > price) fit--;
        count += fit;
    }
    return count;
}

long long kthMenu(vector<int>& main, vector<int>& dessert, long long k) {
    long long lo = (long long) main[0] + dessert[0];
    long long hi = (long long) main[(int) main.size() - 1] + dessert[(int) dessert.size() - 1];
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (countUpTo(main, dessert, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`},"list-1":{pseudo:`function thinOut(head, k)
    dummy = new ListNode(0, head)
    last = dummy
    number = 1
    n = head
    while n is not none
        if number % k == 0
            last.next = n.next
        else
            last = n
        n = n.next
        number = number + 1
    return dummy.next`,java:`import java.util.*;

class Solution {
    static ListNode thinOut(ListNode head, int k) {
        ListNode dummy = new ListNode(0, head), last = dummy;
        int number = 1;
        for (ListNode n = head; n != null; n = n.next, number++) {
            if (number % k == 0) last.next = n.next;
            else last = n;
        }
        return dummy.next;
    }
}
`,python:`from prelude import *


def thin_out(head, k):
    dummy = ListNode(0, head)
    last = dummy
    number = 1
    n = head
    while n is not None:
        if number % k == 0:
            last.next = n.next
        else:
            last = n
        n = n.next
        number += 1
    return dummy.next
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode ThinOut(ListNode head, int k) {
        ListNode dummy = new ListNode(0, head), last = dummy;
        int number = 1;
        for (ListNode n = head; n != null; n = n.next, number++) {
            if (number % k == 0) last.next = n.next;
            else last = n;
        }
        return dummy.next;
    }
}
`,c:`struct ListNode* thinOut(struct ListNode* head, int k) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    dummy->next = head;
    struct ListNode* last = dummy;
    int number = 1;
    for (struct ListNode* n = head; n != NULL; n = n->next, number++) {
        if (number % k == 0) last->next = n->next;
        else last = n;
    }
    return dummy->next;
}
`,cpp:`ListNode* thinOut(ListNode* head, int k) {
    ListNode* dummy = new ListNode(0, head), *last = dummy;
    int number = 1;
    for (ListNode* n = head; n != nullptr; n = n->next, number++) {
        if (number % k == 0) last->next = n->next;
        else last = n;
    }
    return dummy->next;
}
`},"list-2":{pseudo:`function photo(head, x)
    dummy = new ListNode()
    tail = dummy
    tall = none
    while head is not none
        next = head.next
        if head.val > x
            head.next = tall
            tall = head
        else
            tail.next = head
            tail = head
        head = next
    tail.next = tall
    return dummy.next`,java:`import java.util.*;

class Solution {
    static ListNode photo(ListNode head, int x) {
        ListNode dummy = new ListNode(), tail = dummy, tall = null;
        while (head != null) {
            ListNode next = head.next;
            if (head.val > x) { head.next = tall; tall = head; }
            else { tail.next = head; tail = head; }
            head = next;
        }
        tail.next = tall;
        return dummy.next;
    }
}
`,python:`from prelude import *


def photo(head, x):
    dummy = ListNode()
    tail = dummy
    tall = None
    while head is not None:
        next_ = head.next
        if head.val > x:
            head.next = tall
            tall = head
        else:
            tail.next = head
            tail = head
        head = next_
    tail.next = tall
    return dummy.next
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode Photo(ListNode head, int x) {
        ListNode dummy = new ListNode(), tail = dummy, tall = null;
        while (head != null) {
            ListNode next = head.next;
            if (head.val > x) { head.next = tall; tall = head; }
            else { tail.next = head; tail = head; }
            head = next;
        }
        tail.next = tall;
        return dummy.next;
    }
}
`,c:`struct ListNode* photo(struct ListNode* head, int x) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    struct ListNode* tail = dummy;
    struct ListNode* tall = NULL;
    while (head != NULL) {
        struct ListNode* next = head->next;
        if (head->val > x) { head->next = tall; tall = head; }
        else { tail->next = head; tail = head; }
        head = next;
    }
    tail->next = tall;
    return dummy->next;
}
`,cpp:`ListNode* photo(ListNode* head, int x) {
    ListNode* dummy = new ListNode(), *tail = dummy, *tall = nullptr;
    while (head != nullptr) {
        ListNode* next = head->next;
        if (head->val > x) { head->next = tall; tall = head; }
        else { tail->next = head; tail = head; }
        head = next;
    }
    tail->next = tall;
    return dummy->next;
}
`},"list-3":{pseudo:`function waves(head)
    dummy = new ListNode(0, head)
    before = dummy
    size = 1
    while true
        end = before
        for i from 0 to size - 1
            if end is none
                break
            end = end.next
        if end is none
            return dummy.next
        first = before.next
        repeat size - 1 times
            // move the node after \`first\` to the front
            moved = first.next
            first.next = moved.next
            moved.next = before.next
            before.next = moved
        before = first
        size = size + 1`,java:`import java.util.*;

class Solution {
    static ListNode waves(ListNode head) {
        ListNode dummy = new ListNode(0, head), before = dummy;
        for (int size = 1; ; size++) {
            ListNode end = before;
            for (int i = 0; i < size && end != null; i++) end = end.next;
            if (end == null) return dummy.next;
            ListNode first = before.next;
            for (int i = 1; i < size; i++) {                 // move the node after \`first\` to the front
                ListNode moved = first.next;
                first.next = moved.next;
                moved.next = before.next;
                before.next = moved;
            }
            before = first;
        }
    }
}
`,python:`from prelude import *


def waves(head):
    dummy = ListNode(0, head)
    before = dummy
    size = 1
    while True:
        end = before
        for i in range(size):
            if end is None:
                break
            end = end.next
        if end is None:
            return dummy.next
        first = before.next
        for _ in range(size - 1):
# move the node after \`first\` to the front
            moved = first.next
            first.next = moved.next
            moved.next = before.next
            before.next = moved
        before = first
        size += 1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode Waves(ListNode head) {
        ListNode dummy = new ListNode(0, head), before = dummy;
        for (int size = 1; ; size++) {
            ListNode end = before;
            for (int i = 0; i < size && end != null; i++) end = end.next;
            if (end == null) return dummy.next;
            ListNode first = before.next;
            for (int i = 1; i < size; i++) {                 // move the node after \`first\` to the front
                ListNode moved = first.next;
                first.next = moved.next;
                moved.next = before.next;
                before.next = moved;
            }
            before = first;
        }
    }
}
`,c:`struct ListNode* waves(struct ListNode* head) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    dummy->next = head;
    struct ListNode* before = dummy;
    for (int size = 1; ; size++) {
        struct ListNode* end = before;
        for (int i = 0; i < size && end != NULL; i++) end = end->next;
        if (end == NULL) return dummy->next;
        struct ListNode* first = before->next;
        for (int i = 1; i < size; i++) {                 // move the node after \`first\` to the front
            struct ListNode* moved = first->next;
            first->next = moved->next;
            moved->next = before->next;
            before->next = moved;
        }
        before = first;
    }
}
`,cpp:`ListNode* waves(ListNode* head) {
    ListNode* dummy = new ListNode(0, head), *before = dummy;
    for (int size = 1; ; size++) {
        ListNode* end = before;
        for (int i = 0; i < size && end != nullptr; i++) end = end->next;
        if (end == nullptr) return dummy->next;
        ListNode* first = before->next;
        for (int i = 1; i < size; i++) {                 // move the node after \`first\` to the front
            ListNode* moved = first->next;
            first->next = moved->next;
            moved->next = before->next;
            before->next = moved;
        }
        before = first;
    }
}
`},"sort-1":{pseudo:`function ranking(score)
    players = new array of length(score) times none
    for i from 0 to length(players) - 1
        players[i] = i
    sort players by score[item] from high to low, then by item
    result = new array of length(players) times 0
    for i from 0 to length(result) - 1
        result[i] = players[i]
    return result`,java:`import java.util.*;

class Solution {
    static int[] ranking(int[] score) {
        Integer[] players = new Integer[score.length];
        for (int i = 0; i < players.length; i++) players[i] = i;
        Arrays.sort(players, (a, b) -> score[a] != score[b] ? Integer.compare(score[b], score[a]) : Integer.compare(a, b));
        int[] result = new int[players.length];
        for (int i = 0; i < result.length; i++) result[i] = players[i];
        return result;
    }
}
`,python:`from prelude import *


def ranking(score):
    players = [None] * len(score)
    for i in range(len(players)):
        players[i] = i
    players.sort(key=lambda item: (-score[item], item))
    result = [0] * len(players)
    for i in range(len(result)):
        result[i] = players[i]
    return result
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Ranking(int[] score) {
        int n = score.Length;
        int[][] players = Enumerable.Range(0, n).Select(_ => new int[2]).ToArray();
        for (int i = 0; i < n; i++) { players[i][0] = score[i]; players[i][1] = i; }
        Array.Sort(players, (x, y) => x[0] != y[0] ? y[0].CompareTo(x[0]) : x[1].CompareTo(y[1]));
        int[] result = new int[n];
        for (int i = 0; i < n; i++) result[i] = players[i][1];
        return result;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

static int by_score(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return x[0] != y[0] ? (y[0] > x[0]) - (y[0] < x[0]) : (x[1] > y[1]) - (x[1] < y[1]);
}

int* ranking(int* score, int scoreSize, int* returnSize) {
    int n = scoreSize;
    int** players = grid_int(n, 2);
    for (int i = 0; i < n; i++) { players[i][0] = score[i]; players[i][1] = i; }
    qsort(players, n, sizeof(int*), by_score);
    int* result = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) result[i] = players[i][1];
    *returnSize = n;
    return result;
}
`,cpp:`vector<int> ranking(vector<int>& score) {
    int n = (int) score.size();
    vector<vector<int>> players(n, vector<int>(2));
    for (int i = 0; i < n; i++) { players[i][0] = score[i]; players[i][1] = i; }
    sort(players.begin(), players.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] != y[0] ? y[0] < x[0] : x[1] < y[1]; });
    vector<int> result(n);
    for (int i = 0; i < n; i++) result[i] = players[i][1];
    return result;
}
`},"sort-2":{pseudo:`function swaps(height)
    return sort(copy of height, new array of length(height) times 0, 0, length(height))

function sort(a, tmp, lo, hi)
    if hi - lo < 2
        return 0
    mid = floor((lo + hi) / 2)
    count = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi)
    i = lo
    j = mid
    for k from lo to hi - 1
        if j == hi or i < mid and a[i] <= a[j]
            tmp[k] = a[i]
            i = i + 1
        else
            tmp[k] = a[j]
            j = j + 1
            count = count + mid - i
    copy tmp[lo to hi - 1] into a, starting at lo
    return count`,java:`import java.util.*;

class Solution {
    static long swaps(int[] height) {
        return sort(height.clone(), new int[height.length], 0, height.length);
    }
    static long sort(int[] a, int[] tmp, int lo, int hi) {
        if (hi - lo < 2) return 0;
        int mid = (lo + hi) / 2;
        long count = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi);
        for (int i = lo, j = mid, k = lo; k < hi; k++) {
            if (j == hi || (i < mid && a[i] <= a[j])) tmp[k] = a[i++];
            else {
                tmp[k] = a[j++];
                count += mid - i;
            }
        }
        System.arraycopy(tmp, lo, a, lo, hi - lo);
        return count;
    }
}
`,python:`from prelude import *


def swaps(height):
    return sort(height[:], [0] * len(height), 0, len(height))


def sort(a, tmp, lo, hi):
    if hi - lo < 2:
        return 0
    mid = (lo + hi) // 2
    count = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi)
    i = lo
    j = mid
    for k in range(lo, hi):
        if j == hi or i < mid and a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            j += 1
            count += mid - i
    a[lo:hi] = tmp[lo:hi]
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Swaps(int[] height) {
        int n = height.Length;
        int[] a = (int[]) height.Clone(), tmp = new int[n];
        return Sort(a, tmp, 0, n);
    }

    static long Sort(int[] a, int[] tmp, int lo, int hi) {
        if (hi - lo < 2) return 0;
        int mid = (lo + hi) / 2;
        long count = Sort(a, tmp, lo, mid) + Sort(a, tmp, mid, hi);
        for (int i = lo, j = mid, k = lo; k < hi; k++) {
            if (j == hi || (i < mid && a[i] <= a[j])) tmp[k] = a[i++];
            else {
                tmp[k] = a[j++];
                count += mid - i;
            }
        }
        Array.Copy(tmp, lo, a, lo, hi - lo);
        return count;
    }
}
`,c:`static long long sort(int* a, int aSize, int* tmp, int lo, int hi) {
    if (hi - lo < 2) return 0;
    int mid = (lo + hi) / 2;
    long long count = sort(a, aSize, tmp, lo, mid) + sort(a, aSize, tmp, mid, hi);
    for (int i = lo, j = mid, k = lo; k < hi; k++) {
        if (j == hi || (i < mid && a[i] <= a[j])) tmp[k] = a[i++];
        else {
            tmp[k] = a[j++];
            count += mid - i;
        }
    }
    memcpy(a + lo, tmp + lo, (hi - lo) * sizeof(int));
    return count;
}

long long swaps(int* height, int heightSize) {
    int n = heightSize;
    int* a = malloc(heightSize * sizeof(int));
    memcpy(a, height, heightSize * sizeof(int));
    int* tmp = calloc(n, sizeof(int));
    return sort(a, heightSize, tmp, 0, n);
}
`,cpp:`long long sort(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    if (hi - lo < 2) return 0;
    int mid = (lo + hi) / 2;
    long long count = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi);
    for (int i = lo, j = mid, k = lo; k < hi; k++) {
        if (j == hi || (i < mid && a[i] <= a[j])) tmp[k] = a[i++];
        else {
            tmp[k] = a[j++];
            count += mid - i;
        }
    }
    copy(tmp.begin() + lo, tmp.begin() + lo + (hi - lo), a.begin() + lo);
    return count;
}

long long swaps(vector<int>& height) {
    int n = (int) height.size();
    vector<int> a = height, tmp(n);
    return sort(a, tmp, 0, n);
}
`},"sort-3":{pseudo:`function growth(sales, lo, hi)
    return sort(copy of sales, 0, length(sales), lo, hi)

function sort(a, begin, end, lo, hi)
    if end - begin < 2
        return 0
    mid = floor((begin + end) / 2)
    count = sort(a, begin, mid, lo, hi) + sort(a, mid, end, lo, hi)
    first = mid
    after = mid
    for i from begin to mid - 1
        while first < end and a[first] < a[i] + lo
            first = first + 1
        while after < end and a[after] <= a[i] + hi
            after = after + 1
        count = count + after - first
    merged = new list   // merge the two halves
    i = begin
    j = mid
    while i < mid or j < end
        if j == end or (i < mid and a[i] <= a[j])
            merged.add(a[i])
            i = i + 1
        else
            merged.add(a[j])
            j = j + 1
    copy merged into a, starting at begin
    return count`,java:`import java.util.*;

class Solution {
    static long growth(int[] sales, int lo, int hi) {
        return sort(sales.clone(), 0, sales.length, lo, hi);
    }
    static long sort(int[] a, int from, int to, long lo, long hi) {
        if (to - from < 2) return 0;
        int mid = (from + to) / 2;
        long count = sort(a, from, mid, lo, hi) + sort(a, mid, to, lo, hi);
        for (int i = from, first = mid, after = mid; i < mid; i++) {
            while (first < to && a[first] < a[i] + lo) first++;
            while (after < to && a[after] <= a[i] + hi) after++;
            count += after - first;
        }
        int[] merged = new int[to - from];
        for (int i = from, j = mid, k = 0; k < merged.length; k++) {
            merged[k] = j == to || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++];
        }
        System.arraycopy(merged, 0, a, from, merged.length);
        return count;
    }
}
`,python:`from prelude import *


def growth(sales, lo, hi):
    return sort(sales[:], 0, len(sales), lo, hi)


def sort(a, begin, end, lo, hi):
    if end - begin < 2:
        return 0
    mid = (begin + end) // 2
    count = sort(a, begin, mid, lo, hi) + sort(a, mid, end, lo, hi)
    first = mid
    after = mid
    for i in range(begin, mid):
        while first < end and a[first] < a[i] + lo:
            first += 1
        while after < end and a[after] <= a[i] + hi:
            after += 1
        count += after - first
    merged = []  # merge the two halves
    i = begin
    j = mid
    while i < mid or j < end:
        if j == end or (i < mid and a[i] <= a[j]):
            merged.append(a[i])
            i += 1
        else:
            merged.append(a[j])
            j += 1
    a[begin:begin + len(merged)] = merged
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Growth(int[] sales, int lo, int hi) {
        int n = sales.Length;
        int[] a = (int[]) sales.Clone();
        return Sort(a, 0, n, lo, hi);
    }

    static long Sort(int[] a, int from, int to, long lo, long hi) {
        if (to - from < 2) return 0;
        int mid = (from + to) / 2;
        long count = Sort(a, from, mid, lo, hi) + Sort(a, mid, to, lo, hi);
        for (int i = from, first = mid, after = mid; i < mid; i++) {
            while (first < to && a[first] < a[i] + lo) first++;
            while (after < to && a[after] <= a[i] + hi) after++;
            count += after - first;
        }
        int[] merged = new int[to - from];
        for (int i = from, j = mid, k = 0; k < merged.Length; k++) {
            merged[k] = j == to || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++];
        }
        Array.Copy(merged, 0, a, from, merged.Length);
        return count;
    }
}
`,c:`static long long sort(int* a, int aSize, int from, int to, long long lo, long long hi) {
    if (to - from < 2) return 0;
    int mid = (from + to) / 2;
    long long count = sort(a, aSize, from, mid, lo, hi) + sort(a, aSize, mid, to, lo, hi);
    for (int i = from, first = mid, after = mid; i < mid; i++) {
        while (first < to && a[first] < a[i] + lo) first++;
        while (after < to && a[after] <= a[i] + hi) after++;
        count += after - first;
    }
    int* merged = calloc(to - from, sizeof(int));
    for (int i = from, j = mid, k = 0; k < to - from; k++) {
        merged[k] = j == to || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++];
    }
    memcpy(a + from, merged, (to - from) * sizeof(int));
    return count;
}

long long growth(int* sales, int salesSize, int lo, int hi) {
    int n = salesSize;
    int* a = malloc(salesSize * sizeof(int));
    memcpy(a, sales, salesSize * sizeof(int));
    return sort(a, salesSize, 0, n, lo, hi);
}
`,cpp:`long long sort(vector<int>& a, int from, int to, long long lo, long long hi) {
    if (to - from < 2) return 0;
    int mid = (from + to) / 2;
    long long count = sort(a, from, mid, lo, hi) + sort(a, mid, to, lo, hi);
    for (int i = from, first = mid, after = mid; i < mid; i++) {
        while (first < to && a[first] < a[i] + lo) first++;
        while (after < to && a[after] <= a[i] + hi) after++;
        count += after - first;
    }
    vector<int> merged(to - from);
    for (int i = from, j = mid, k = 0; k < (int) merged.size(); k++) {
        merged[k] = j == to || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++];
    }
    copy(merged.begin(), merged.begin() + (int) merged.size(), a.begin() + from);
    return count;
}

long long growth(vector<int>& sales, int lo, int hi) {
    int n = (int) sales.size();
    vector<int> a = sales;
    return sort(a, 0, n, lo, hi);
}
`},"tree-1":{pseudo:`function evenLeaves(root)
    return sum(root, 0)

function sum(n, depth)
    if n is none
        return 0
    if n.left is none and n.right is none
        return n.val if depth % 2 == 0 else 0
    return sum(n.left, depth + 1) + sum(n.right, depth + 1)`,java:`import java.util.*;

class Solution {
    static int evenLeaves(TreeNode root) {
        return sum(root, 0);
    }
    static int sum(TreeNode n, int depth) {
        if (n == null) return 0;
        if (n.left == null && n.right == null) return depth % 2 == 0 ? n.val : 0;
        return sum(n.left, depth + 1) + sum(n.right, depth + 1);
    }
}
`,python:`from prelude import *


def even_leaves(root):
    return sum(root, 0)


def sum(n, depth):
    if n is None:
        return 0
    if n.left is None and n.right is None:
        return n.val if depth % 2 == 0 else 0
    return sum(n.left, depth + 1) + sum(n.right, depth + 1)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int EvenLeaves(TreeNode root) {
        return Sum(root, 0);
    }

    static int Sum(TreeNode n, int depth) {
        if (n == null) return 0;
        if (n.left == null && n.right == null) return depth % 2 == 0 ? n.val : 0;
        return Sum(n.left, depth + 1) + Sum(n.right, depth + 1);
    }
}
`,c:`static int sum(struct TreeNode* n, int depth) {
    if (n == NULL) return 0;
    if (n->left == NULL && n->right == NULL) return depth % 2 == 0 ? n->val : 0;
    return sum(n->left, depth + 1) + sum(n->right, depth + 1);
}

int evenLeaves(struct TreeNode* root) {
    return sum(root, 0);
}
`,cpp:`int sum(TreeNode* n, int depth) {
    if (n == nullptr) return 0;
    if (n->left == nullptr && n->right == nullptr) return depth % 2 == 0 ? n->val : 0;
    return sum(n->left, depth + 1) + sum(n->right, depth + 1);
}

int evenLeaves(TreeNode* root) {
    return sum(root, 0);
}
`},"tree-2":{pseudo:`function champions(root)
    count = 0   // shared by all the functions here
    visit(root, 0)
    return count

// Returns the highest score in this subtree.
function visit(n, above)
    if n is none
        return 0
    next = max(above, n.val)
    below = max(visit(n.left, next), visit(n.right, next))
    if n.val > above and n.val > below
        count = count + 1
    return max(below, n.val)`,java:`import java.util.*;

class Solution {
    static int champions(TreeNode root) {
        int[] count = {0};
        visit(root, 0, count);
        return count[0];
    }
    /** Returns the highest score in this subtree. */
    static int visit(TreeNode n, int above, int[] count) {
        if (n == null) return 0;
        int next = Math.max(above, n.val);
        int below = Math.max(visit(n.left, next, count), visit(n.right, next, count));
        if (n.val > above && n.val > below) count[0]++;
        return Math.max(below, n.val);
    }
}
`,python:`from prelude import *


def champions(root):
    count = 0

    # Returns the highest score in this subtree.
    def visit(n, above):
        nonlocal count
        if n is None:
            return 0
        next_ = max(above, n.val)
        below = max(visit(n.left, next_), visit(n.right, next_))
        if n.val > above and n.val > below:
            count += 1
        return max(below, n.val)

    visit(root, 0)
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Champions(TreeNode root) {
        int count = 0;
        Visit(root, 0, ref count);
        return count;
    }

    // Returns the highest score in this subtree.
    static int Visit(TreeNode n, int above, ref int count) {
        if (n == null) return 0;
        int next = Math.Max(above, n.val);
        int below = Math.Max(Visit(n.left, next, ref count), Visit(n.right, next, ref count));
        if (n.val > above && n.val > below) count++;
        return Math.Max(below, n.val);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// Returns the highest score in this subtree.
static int visit(struct TreeNode* n, int above, int* count) {
    if (n == NULL) return 0;
    int next = max(above, n->val);
    int below = max(visit(n->left, next, count), visit(n->right, next, count));
    if (n->val > above && n->val > below) (*count)++;
    return max(below, n->val);
}

int champions(struct TreeNode* root) {
    int count = 0;
    visit(root, 0, &count);
    return count;
}
`,cpp:`// Returns the highest score in this subtree.
int visit(TreeNode* n, int above, int& count) {
    if (n == nullptr) return 0;
    int next = max<int>(above, n->val);
    int below = max(visit(n->left, next, count), visit(n->right, next, count));
    if (n->val > above && n->val > below) count++;
    return max<int>(below, n->val);
}

int champions(TreeNode* root) {
    int count = 0;
    visit(root, 0, count);
    return count;
}
`},"tree-3":{pseudo:`function bestTrip(root)
    best = -infinity   // shared by all the functions here
    down(root)
    return best

// The best branch below n, at least 0: [without the doubler, with the doubler allowed].
function down(n)
    if n is none
        return [0, 0]
    l = down(n.left)
    r = down(n.right)
    v = n.val
    trip = max(v + v + l[0] + r[0], max(v + l[1] + r[0], v + l[0] + r[1]))
    best = max(best, max(trip, v + l[0] + r[0]))
    plain = v + max(l[0], r[0])
    doubled = max(v + v + max(l[0], r[0]), v + max(l[1], r[1]))
    return [max(0, plain), max(0, max(plain, doubled))]`,java:`import java.util.*;

class Solution {
    static int bestTrip(TreeNode root) {
        int[] best = {Integer.MIN_VALUE};
        down(root, best);
        return best[0];
    }
    /** The best branch below n, at least 0: { without the doubler, with the doubler allowed }. */
    static int[] down(TreeNode n, int[] best) {
        if (n == null) return new int[2];
        int[] l = down(n.left, best), r = down(n.right, best);
        int v = n.val;
        int trip = Math.max(v + v + l[0] + r[0], Math.max(v + l[1] + r[0], v + l[0] + r[1]));
        best[0] = Math.max(best[0], Math.max(trip, v + l[0] + r[0]));
        int plain = v + Math.max(l[0], r[0]);
        int doubled = Math.max(v + v + Math.max(l[0], r[0]), v + Math.max(l[1], r[1]));
        return new int[] {Math.max(0, plain), Math.max(0, Math.max(plain, doubled))};
    }
}
`,python:`from prelude import *


def best_trip(root):
    best = -float("inf")

    # The best branch below n, at least 0: [without the doubler, with the doubler allowed].
    def down(n):
        nonlocal best
        if n is None:
            return [0, 0]
        l = down(n.left)
        r = down(n.right)
        v = n.val
        trip = max(v + v + l[0] + r[0], max(v + l[1] + r[0], v + l[0] + r[1]))
        best = max(best, max(trip, v + l[0] + r[0]))
        plain = v + max(l[0], r[0])
        doubled = max(v + v + max(l[0], r[0]), v + max(l[1], r[1]))
        return [max(0, plain), max(0, max(plain, doubled))]

    down(root)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestTrip(TreeNode root) {
        int best = int.MinValue;
        Down(root, ref best);
        return best;
    }

    // The best branch below n, at least 0: { without the doubler, with the doubler allowed }.
    static int[] Down(TreeNode n, ref int best) {
        if (n == null) return new int[2];
        int[] l = Down(n.left, ref best), r = Down(n.right, ref best);
        int v = n.val;
        int trip = Math.Max(v + v + l[0] + r[0], Math.Max(v + l[1] + r[0], v + l[0] + r[1]));
        best = Math.Max(best, Math.Max(trip, v + l[0] + r[0]));
        int plain = v + Math.Max(l[0], r[0]);
        int doubled = Math.Max(v + v + Math.Max(l[0], r[0]), v + Math.Max(l[1], r[1]));
        return new int[] {Math.Max(0, plain), Math.Max(0, Math.Max(plain, doubled))};
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// The best branch below n, at least 0: { without the doubler, with the doubler allowed }.
static int* down(struct TreeNode* n, int* best) {
    if (n == NULL) return calloc(2, sizeof(int));
    int* l = down(n->left, best);
    int* r = down(n->right, best);
    int v = n->val;
    int trip = max(v + v + l[0] + r[0], max(v + l[1] + r[0], v + l[0] + r[1]));
    *best = max(*best, max(trip, v + l[0] + r[0]));
    int plain = v + max(l[0], r[0]);
    int doubled = max(v + v + max(l[0], r[0]), v + max(l[1], r[1]));
    int* pair = malloc(2 * sizeof(int));
    pair[0] = max(0, plain);
    pair[1] = max(0, max(plain, doubled));
    return pair;
}

int bestTrip(struct TreeNode* root) {
    int best = INT_MIN;
    down(root, &best);
    return best;
}
`,cpp:`// The best branch below n, at least 0: { without the doubler, with the doubler allowed }.
vector<int> down(TreeNode* n, int& best) {
    if (n == nullptr) return vector<int>(2);
    vector<int> l = down(n->left, best), r = down(n->right, best);
    int v = n->val;
    int trip = max(v + v + l[0] + r[0], max(v + l[1] + r[0], v + l[0] + r[1]));
    best = max(best, max(trip, v + l[0] + r[0]));
    int plain = v + max(l[0], r[0]);
    int doubled = max(v + v + max(l[0], r[0]), v + max(l[1], r[1]));
    return {max(0, plain), max(0, max(plain, doubled))};
}

int bestTrip(TreeNode* root) {
    int best = INT_MIN;
    down(root, best);
    return best;
}
`},"trie-1":{pseudo:`class Node
    next = new array of 26 times none
    words = 0

function suggestions(words, typed)
    root = new Node()
    for each w in words
        n = root
        for each c in w
            if n.next[c - 'a'] is none
                n.next[c - 'a'] = new Node()
            n = n.next[c - 'a']
            n.words = n.words + 1
    shown = new array of length(typed) times 0
    for i from 0 to length(typed) - 1
        n = root
        for each c in typed[i]
            if n is not none
                n = n.next[c - 'a']
        shown[i] = 0 if n is none else n.words
    return shown`,java:`import java.util.*;

class Solution {
    static class Node {
        Node[] next = new Node[26];
        int words;
    }
    static int[] suggestions(String[] words, String[] typed) {
        Node root = new Node();
        for (String w : words) {
            Node n = root;
            for (char c : w.toCharArray()) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();
                n = n.next[c - 'a'];
                n.words++;
            }
        }
        int[] shown = new int[typed.length];
        for (int i = 0; i < typed.length; i++) {
            Node n = root;
            for (char c : typed[i].toCharArray()) if (n != null) n = n.next[c - 'a'];
            shown[i] = n == null ? 0 : n.words;
        }
        return shown;
    }
}
`,python:`from prelude import *


class Node:
    def __init__(self):
        self.next = {}
        self.words = 0


def suggestions(words, typed):
    root = Node()
    for w in words:
        n = root
        for c in w:
            if c not in n.next:
                n.next[c] = Node()
            n = n.next[c]
            n.words += 1
    shown = []
    for t in typed:
        n = root
        for c in t:
            n = n.next.get(c)
            if n is None:
                break
        shown.append(0 if n is None else n.words)
    return shown
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    class Node {
        public Node[] next = new Node[26];
        public int words;
    }

    public static int[] Suggestions(string[] words, string[] typed) {
        Node root = new Node();
        foreach (string w in words) {
            Node n = root;
            foreach (char c in w) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();
                n = n.next[c - 'a'];
                n.words++;
            }
        }
        int[] shown = new int[typed.Length];
        for (int i = 0; i < typed.Length; i++) {
            Node n = root;
            foreach (char c in typed[i]) if (n != null) n = n.next[c - 'a'];
            shown[i] = n == null ? 0 : n.words;
        }
        return shown;
    }
}
`,c:`struct Node {
    struct Node* next[26];
    int words;
};

int* suggestions(char** words, int wordsSize, char** typed, int typedSize, int* returnSize) {
    struct Node* root = calloc(1, sizeof(struct Node));
    for (int j = 0; j < wordsSize; j++) {
        char* w = words[j];
        struct Node* n = root;
        for (char* k = w; *k; k++) {
            char c = *k;
            if (n->next[c - 'a'] == NULL) n->next[c - 'a'] = calloc(1, sizeof(struct Node));
            n = n->next[c - 'a'];
            n->words++;
        }
    }
    int* shown = calloc(typedSize, sizeof(int));
    for (int i = 0; i < typedSize; i++) {
        struct Node* n = root;
        for (char* j = typed[i]; *j; j++) {
            char c = *j;
            if (n != NULL) n = n->next[c - 'a'];
        }
        shown[i] = n == NULL ? 0 : n->words;
    }
    *returnSize = typedSize;
    return shown;
}
`,cpp:`struct Node {
    Node* next[26] = {};
    int words = 0;
};

vector<int> suggestions(vector<string>& words, vector<string>& typed) {
    Node* root = new Node();
    for (const string& w : words) {
        Node* n = root;
        for (char c : w) {
            if (n->next[c - 'a'] == nullptr) n->next[c - 'a'] = new Node();
            n = n->next[c - 'a'];
            n->words++;
        }
    }
    vector<int> shown((int) typed.size());
    for (int i = 0; i < (int) typed.size(); i++) {
        Node* n = root;
        for (char c : typed[i]) if (n != nullptr) n = n->next[c - 'a'];
        shown[i] = n == nullptr ? 0 : n->words;
    }
    return shown;
}
`},"trie-2":{pseudo:`class Node
    next = new array of 26 times none
    names = 0

function shortNames(names)
    root = new Node()
    for each name in names
        n = root
        for each c in name
            if n.next[c - 'a'] is none
                n.next[c - 'a'] = new Node()
            n = n.next[c - 'a']
            n.names = n.names + 1
    letters = new array of length(names) times 0
    for i from 0 to length(names) - 1
        n = root
        used = 0
        while used < length(names[i])
            n = n.next[names[i][used] - 'a']
            used = used + 1
            if n.names == 1
                break
        letters[i] = used
    return letters`,java:`import java.util.*;

class Solution {
    static class Node {
        Node[] next = new Node[26];
        int names;
    }
    static int[] shortNames(String[] names) {
        Node root = new Node();
        for (String name : names) {
            Node n = root;
            for (char c : name.toCharArray()) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();
                n = n.next[c - 'a'];
                n.names++;
            }
        }
        int[] letters = new int[names.length];
        for (int i = 0; i < names.length; i++) {
            Node n = root;
            int used = 0;
            while (used < names[i].length()) {
                n = n.next[names[i].charAt(used++) - 'a'];
                if (n.names == 1) break;
            }
            letters[i] = used;
        }
        return letters;
    }
}
`,python:`from prelude import *


class Node:
    def __init__(self):
        self.next = {}
        self.names = 0


def short_names(names):
    root = Node()
    for name in names:
        n = root
        for c in name:
            if c not in n.next:
                n.next[c] = Node()
            n = n.next[c]
            n.names += 1
    letters = []
    for name in names:
        n = root
        used = 0
        for c in name:
            n = n.next[c]
            used += 1
            if n.names == 1:
                break
        letters.append(used)
    return letters
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    class Node {
        public Node[] next = new Node[26];
        public int names;
    }

    public static int[] ShortNames(string[] names) {
        Node root = new Node();
        foreach (string name in names) {
            Node n = root;
            foreach (char c in name) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();
                n = n.next[c - 'a'];
                n.names++;
            }
        }
        int[] letters = new int[names.Length];
        for (int i = 0; i < names.Length; i++) {
            Node n = root;
            int used = 0;
            while (used < names[i].Length) {
                n = n.next[names[i][used++] - 'a'];
                if (n.names == 1) break;
            }
            letters[i] = used;
        }
        return letters;
    }
}
`,c:`struct Node {
    struct Node* next[26];
    int names;
};

int* shortNames(char** names, int namesSize, int* returnSize) {
    struct Node* root = calloc(1, sizeof(struct Node));
    for (int j = 0; j < namesSize; j++) {
        char* name = names[j];
        struct Node* n = root;
        for (char* k = name; *k; k++) {
            char c = *k;
            if (n->next[c - 'a'] == NULL) n->next[c - 'a'] = calloc(1, sizeof(struct Node));
            n = n->next[c - 'a'];
            n->names++;
        }
    }
    int* letters = calloc(namesSize, sizeof(int));
    for (int i = 0; i < namesSize; i++) {
        struct Node* n = root;
        int used = 0;
        while (used < (int) strlen(names[i])) {
            n = n->next[names[i][used++] - 'a'];
            if (n->names == 1) break;
        }
        letters[i] = used;
    }
    *returnSize = namesSize;
    return letters;
}
`,cpp:`struct Node {
    Node* next[26] = {};
    int names = 0;
};

vector<int> shortNames(vector<string>& names) {
    Node* root = new Node();
    for (const string& name : names) {
        Node* n = root;
        for (char c : name) {
            if (n->next[c - 'a'] == nullptr) n->next[c - 'a'] = new Node();
            n = n->next[c - 'a'];
            n->names++;
        }
    }
    vector<int> letters((int) names.size());
    for (int i = 0; i < (int) names.size(); i++) {
        Node* n = root;
        int used = 0;
        while (used < (int) names[i].size()) {
            n = n->next[names[i][used++] - 'a'];
            if (n->names == 1) break;
        }
        letters[i] = used;
    }
    return letters;
}
`},"trie-3":{pseudo:`function strongest(pulse)
    next = new table of (length(pulse) + 1) * 30 + 1 by 2, all 0   // 0 means that there is no child
    nodes = 1
    prefix = 0
    best = 0
    for i from 0 to length(pulse)
        node = 0   // first store the prefix of length i
        for b from 29 down to 0
            bit = bit b of prefix
            if next[node][bit] == 0
                next[node][bit] = nodes
                nodes = nodes + 1
            node = next[node][bit]
        if i == length(pulse)
            break
        prefix = prefix XOR pulse[i]
        node = 0
        strength = 0
        for b from 29 down to 0
            bit = bit b of prefix
            if next[node][1 - bit] != 0
                strength = strength with bit b on
                node = next[node][1 - bit]
            else
                node = next[node][bit]
        best = max(best, strength)
    return best`,java:`import java.util.*;

class Solution {
    static int strongest(int[] pulse) {
        int[][] next = new int[(pulse.length + 1) * 30 + 1][2];     // 0 means that there is no child
        int nodes = 1, prefix = 0, best = 0;
        for (int i = 0; i <= pulse.length; i++) {
            int node = 0;                                           // first store the prefix of length i
            for (int b = 29; b >= 0; b--) {
                int bit = prefix >> b & 1;
                if (next[node][bit] == 0) next[node][bit] = nodes++;
                node = next[node][bit];
            }
            if (i == pulse.length) break;
            prefix ^= pulse[i];
            node = 0;
            int strength = 0;
            for (int b = 29; b >= 0; b--) {
                int bit = prefix >> b & 1;
                if (next[node][1 - bit] != 0) {
                    strength |= 1 << b;
                    node = next[node][1 - bit];
                } else node = next[node][bit];
            }
            best = Math.max(best, strength);
        }
        return best;
    }
}
`,python:`from prelude import *


def strongest(pulse):
    next_ = [[0] * 2 for _ in range((len(pulse) + 1) * 30 + 1)]  # 0 means that there is no child
    nodes = 1
    prefix = 0
    best = 0
    for i in range(len(pulse) + 1):
        node = 0  # first store the prefix of length i
        for b in range(29, -1, -1):
            bit = (prefix >> b & 1)
            if next_[node][bit] == 0:
                next_[node][bit] = nodes
                nodes += 1
            node = next_[node][bit]
        if i == len(pulse):
            break
        prefix = prefix ^ pulse[i]
        node = 0
        strength = 0
        for b in range(29, -1, -1):
            bit = (prefix >> b & 1)
            if next_[node][1 - bit] != 0:
                strength = (strength | 1 << b)
                node = next_[node][1 - bit]
            else:
                node = next_[node][bit]
        best = max(best, strength)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Strongest(int[] pulse) {
        int[][] next = Enumerable.Range(0, (pulse.Length + 1) * 30 + 1).Select(_ => new int[2]).ToArray();     // 0 means that there is no child
        int nodes = 1, prefix = 0, best = 0;
        for (int i = 0; i <= pulse.Length; i++) {
            int node = 0;                                           // first store the prefix of length i
            for (int b = 29; b >= 0; b--) {
                int bit = prefix >> b & 1;
                if (next[node][bit] == 0) next[node][bit] = nodes++;
                node = next[node][bit];
            }
            if (i == pulse.Length) break;
            prefix ^= pulse[i];
            node = 0;
            int strength = 0;
            for (int b = 29; b >= 0; b--) {
                int bit = prefix >> b & 1;
                if (next[node][1 - bit] != 0) {
                    strength |= 1 << b;
                    node = next[node][1 - bit];
                } else node = next[node][bit];
            }
            best = Math.Max(best, strength);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int strongest(int* pulse, int pulseSize) {
    int** next = grid_int((pulseSize + 1) * 30 + 1, 2);     // 0 means that there is no child
    int nodes = 1, prefix = 0, best = 0;
    for (int i = 0; i <= pulseSize; i++) {
        int node = 0;                                           // first store the prefix of length i
        for (int b = 29; b >= 0; b--) {
            int bit = prefix >> b & 1;
            if (next[node][bit] == 0) next[node][bit] = nodes++;
            node = next[node][bit];
        }
        if (i == pulseSize) break;
        prefix ^= pulse[i];
        node = 0;
        int strength = 0;
        for (int b = 29; b >= 0; b--) {
            int bit = prefix >> b & 1;
            if (next[node][1 - bit] != 0) {
                strength |= 1 << b;
                node = next[node][1 - bit];
            } else node = next[node][bit];
        }
        best = max(best, strength);
    }
    return best;
}
`,cpp:`int strongest(vector<int>& pulse) {
    vector<vector<int>> next(((int) pulse.size() + 1) * 30 + 1, vector<int>(2));     // 0 means that there is no child
    int nodes = 1, prefix = 0, best = 0;
    for (int i = 0; i <= (int) pulse.size(); i++) {
        int node = 0;                                           // first store the prefix of length i
        for (int b = 29; b >= 0; b--) {
            int bit = prefix >> b & 1;
            if (next[node][bit] == 0) next[node][bit] = nodes++;
            node = next[node][bit];
        }
        if (i == (int) pulse.size()) break;
        prefix ^= pulse[i];
        node = 0;
        int strength = 0;
        for (int b = 29; b >= 0; b--) {
            int bit = prefix >> b & 1;
            if (next[node][1 - bit] != 0) {
                strength |= 1 << b;
                node = next[node][1 - bit];
            } else node = next[node][bit];
        }
        best = max(best, strength);
    }
    return best;
}
`},"heap-1":{pseudo:`function eat(cake, days)
    cakes = new max-heap
    for each c in cake
        cakes.add(c)
    eaten = 0
    for d from 0 to days - 1
        if cakes is empty
            break
        x = cakes.pop()
        eaten = eaten + x - floor(x / 2)
        if floor(x / 2) > 0
            cakes.add(floor(x / 2))
    return eaten`,java:`import java.util.*;

class Solution {
    static long eat(int[] cake, int days) {
        PriorityQueue<Integer> cakes = new PriorityQueue<>(Comparator.reverseOrder());
        for (int c : cake) cakes.offer(c);
        long eaten = 0;
        for (int d = 0; d < days && !cakes.isEmpty(); d++) {
            int x = cakes.poll();
            eaten += x - x / 2;
            if (x / 2 > 0) cakes.offer(x / 2);
        }
        return eaten;
    }
}
`,python:`from prelude import *


def eat(cake, days):
    cakes = []
    for c in cake:
        heappush(cakes, -c)
    eaten = 0
    for d in range(days):
        if not cakes:
            break
        x = -heappop(cakes)
        eaten += x - (x // 2)
        if (x // 2) > 0:
            heappush(cakes, -(x // 2))
    return eaten
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Eat(int[] cake, int days) {
        Heap cakes = new Heap();
        foreach (int c in cake) cakes.Add(-c);
        long eaten = 0;
        for (int d = 0; d < days && cakes.Count > 0; d++) {
            int x = (int) -cakes.Pop()[0];
            eaten += x - x / 2;
            if (x / 2 > 0) cakes.Add(-(x / 2));
        }
        return eaten;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

long long eat(int* cake, int cakeSize, int days) {
    Heap cakes = {0};
    for (int i = 0; i < cakeSize; i++) {
        int c = cake[i];
        heap_add(&cakes, -c, 0, 0);
    }
    long long eaten = 0;
    for (int d = 0; d < days && cakes.size > 0; d++) {
        int x = -heap_pop(&cakes).key;
        eaten += x - x / 2;
        if (x / 2 > 0) heap_add(&cakes, -(x / 2), 0, 0);
    }
    return eaten;
}
`,cpp:`long long eat(vector<int>& cake, int days) {
    priority_queue<int> cakes;
    for (int c : cake) cakes.push(c);
    long long eaten = 0;
    for (int d = 0; d < days && !cakes.empty(); d++) {
        int x = cakes.top();
        cakes.pop();
        eaten += x - x / 2;
        if (x / 2 > 0) cakes.push(x / 2);
    }
    return eaten;
}
`},"heap-2":{pseudo:`function waiting(arrive, minutes, desks)
    freeAt = new min-heap
    wait = 0
    for i from 0 to length(arrive) - 1
        start = arrive[i]
        if size(freeAt) == desks
            start = max(start, freeAt.pop())
        wait = wait + start - arrive[i]
        freeAt.add(start + minutes[i])
    return wait`,java:`import java.util.*;

class Solution {
    static long waiting(int[] arrive, int[] minutes, int desks) {
        PriorityQueue<Long> freeAt = new PriorityQueue<>();
        long wait = 0;
        for (int i = 0; i < arrive.length; i++) {
            long start = arrive[i];
            if (freeAt.size() == desks) start = Math.max(start, freeAt.poll());
            wait += start - arrive[i];
            freeAt.offer(start + minutes[i]);
        }
        return wait;
    }
}
`,python:`from prelude import *


def waiting(arrive, minutes, desks):
    free_at = []
    wait = 0
    for i in range(len(arrive)):
        start = arrive[i]
        if len(free_at) == desks:
            start = max(start, heappop(free_at))
        wait += start - arrive[i]
        heappush(free_at, start + minutes[i])
    return wait
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Waiting(int[] arrive, int[] minutes, int desks) {
        Heap freeAt = new Heap();
        long wait = 0;
        for (int i = 0; i < arrive.Length; i++) {
            long start = arrive[i];
            if (freeAt.Count == desks) start = Math.Max(start, freeAt.Pop()[0]);
            wait += start - arrive[i];
            freeAt.Add(start + minutes[i]);
        }
        return wait;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

long long waiting(int* arrive, int arriveSize, int* minutes, int minutesSize, int desks) {
    Heap freeAt = {0};
    long long wait = 0;
    for (int i = 0; i < arriveSize; i++) {
        long long start = arrive[i];
        if (freeAt.size == desks) start = max(start, heap_pop(&freeAt).key);
        wait += start - arrive[i];
        heap_add(&freeAt, start + minutes[i], 0, 0);
    }
    return wait;
}
`,cpp:`long long waiting(vector<int>& arrive, vector<int>& minutes, int desks) {
    priority_queue<long long, vector<long long>, greater<long long>> freeAt;
    long long wait = 0;
    for (int i = 0; i < (int) arrive.size(); i++) {
        long long start = arrive[i];
        if ((int) freeAt.size() == desks) {
            start = max(start, freeAt.top());
            freeAt.pop();
        }
        wait += start - arrive[i];
        freeAt.push(start + minutes[i]);
    }
    return wait;
}
`},"heap-3":{pseudo:`function mostValue(lastDay, value)
    order = new array of length(value) times none
    for i from 0 to length(order) - 1
        order[i] = i
    sort order by lastDay[item]
    plan = new min-heap
    total = 0
    for each i in order
        plan.add(value[i])
        total = total + value[i]
        if size(plan) > lastDay[i]
            total = total - plan.pop()
    return total`,java:`import java.util.*;

class Solution {
    static long mostValue(int[] lastDay, int[] value) {
        Integer[] order = new Integer[value.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, Comparator.comparingInt(i -> lastDay[i]));
        PriorityQueue<Integer> plan = new PriorityQueue<>();
        long total = 0;
        for (int i : order) {
            plan.offer(value[i]);
            total += value[i];
            if (plan.size() > lastDay[i]) total -= plan.poll();
        }
        return total;
    }
}
`,python:`from prelude import *


def most_value(last_day, value):
    order = [None] * len(value)
    for i in range(len(order)):
        order[i] = i
    order.sort(key=lambda item: last_day[item])
    plan = []
    total = 0
    for i in order:
        heappush(plan, value[i])
        total += value[i]
        if len(plan) > last_day[i]:
            total -= heappop(plan)
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long MostValue(int[] lastDay, int[] value) {
        int n = value.Length;
        int[][] jobs = Enumerable.Range(0, n).Select(_ => new int[2]).ToArray();
        for (int i = 0; i < n; i++) { jobs[i][0] = lastDay[i]; jobs[i][1] = value[i]; }
        Array.Sort(jobs, (x, y) => x[0].CompareTo(y[0]));
        Heap plan = new Heap();
        long total = 0;
        foreach (int[] job in jobs) {
            plan.Add(job[1]);
            total += job[1];
            if (plan.Count > job[0]) total -= plan.Pop()[0];
        }
        return total;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

long long mostValue(int* lastDay, int lastDaySize, int* value, int valueSize) {
    int n = valueSize;
    int** jobs = grid_int(n, 2);
    for (int i = 0; i < n; i++) { jobs[i][0] = lastDay[i]; jobs[i][1] = value[i]; }
    qsort(jobs, n, sizeof(int*), by_first);
    Heap plan = {0};
    long long total = 0;
    for (int j = 0; j < n; j++) {
        int* job = jobs[j];
        heap_add(&plan, job[1], 0, 0);
        total += job[1];
        if (plan.size > job[0]) total -= heap_pop(&plan).key;
    }
    return total;
}
`,cpp:`long long mostValue(vector<int>& lastDay, vector<int>& value) {
    int n = (int) value.size();
    vector<vector<int>> jobs(n, vector<int>(2));
    for (int i = 0; i < n; i++) { jobs[i][0] = lastDay[i]; jobs[i][1] = value[i]; }
    sort(jobs.begin(), jobs.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    priority_queue<int, vector<int>, greater<int>> plan;
    long long total = 0;
    for (auto& job : jobs) {
        plan.push(job[1]);
        total += job[1];
        if ((int) plan.size() > job[0]) {
            total -= plan.top();
            plan.pop();
        }
    }
    return total;
}
`},"interval-1":{pseudo:`function lightsOn(visits)
    v = copy of visits
    sort v by item[0]
    total = 0
    end = 0
    for each x in v
        if x[1] > end
            total = total + x[1] - max(end, x[0])
            end = x[1]
    return total`,java:`import java.util.*;

class Solution {
    static long lightsOn(int[][] visits) {
        int[][] v = visits.clone();
        Arrays.sort(v, Comparator.comparingInt(x -> x[0]));
        long total = 0, end = 0;
        for (int[] x : v) {
            if (x[1] > end) {
                total += x[1] - Math.max(end, x[0]);
                end = x[1];
            }
        }
        return total;
    }
}
`,python:`from prelude import *


def lights_on(visits):
    v = visits[:]
    v.sort(key=lambda item: item[0])
    total = 0
    end = 0
    for x in v:
        if x[1] > end:
            total += x[1] - max(end, x[0])
            end = x[1]
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LightsOn(int[][] visits) {
        int[][] v = (int[][]) visits.Clone();
        Array.Sort(v, (x, y) => x[0].CompareTo(y[0]));
        long total = 0, end = 0;
        foreach (int[] x in v) {
            if (x[1] > end) {
                total += x[1] - Math.Max(end, x[0]);
                end = x[1];
            }
        }
        return total;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

long long lightsOn(int** visits, int visitsSize, int* visitsColSize) {
    int** v = malloc(visitsSize * sizeof(int*));
    memcpy(v, visits, visitsSize * sizeof(int*));
    qsort(v, visitsSize, sizeof(int*), by_first);
    long long total = 0, end = 0;
    for (int i = 0; i < visitsSize; i++) {
        int* x = v[i];
        if (x[1] > end) {
            total += x[1] - max(end, x[0]);
            end = x[1];
        }
    }
    return total;
}
`,cpp:`long long lightsOn(vector<vector<int>>& visits) {
    vector<vector<int>> v = visits;
    sort(v.begin(), v.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    long long total = 0, end = 0;
    for (auto& x : v) {
        if (x[1] > end) {
            total += x[1] - max<long long>(end, x[0]);
            end = x[1];
        }
    }
    return total;
}
`},"interval-2":{pseudo:`function bothBusy(a, b)
    x = merge(a)
    y = merge(b)
    total = 0
    i = 0
    j = 0
    while i < size(x) and j < size(y)
        p = x[i]
        q = y[j]
        total = total + max(0, min(p[1], q[1]) - max(p[0], q[0]))
        if p[1] < q[1]
            i = i + 1
        else
            j = j + 1
    return total

function merge(meetings)
    sorted = copy of meetings
    sort sorted by item[0]
    blocks = new list
    for each m in sorted
        last = none if blocks is empty else blocks[size(blocks) - 1]
        if last is not none and m[0] <= last[1]
            last[1] = max(last[1], m[1])
        else
            blocks.add(copy of m)
    return blocks`,java:`import java.util.*;

class Solution {
    static long bothBusy(int[][] a, int[][] b) {
        List<int[]> x = merge(a), y = merge(b);
        long total = 0;
        int i = 0, j = 0;
        while (i < x.size() && j < y.size()) {
            int[] p = x.get(i), q = y.get(j);
            total += Math.max(0, Math.min(p[1], q[1]) - Math.max(p[0], q[0]));
            if (p[1] < q[1]) i++;
            else j++;
        }
        return total;
    }
    static List<int[]> merge(int[][] meetings) {
        int[][] sorted = meetings.clone();
        Arrays.sort(sorted, Comparator.comparingInt(m -> m[0]));
        List<int[]> blocks = new ArrayList<>();
        for (int[] m : sorted) {
            int[] last = blocks.isEmpty() ? null : blocks.get(blocks.size() - 1);
            if (last != null && m[0] <= last[1]) last[1] = Math.max(last[1], m[1]);
            else blocks.add(m.clone());
        }
        return blocks;
    }
}
`,python:`from prelude import *


def both_busy(a, b):
    x = merge(a)
    y = merge(b)
    total = 0
    i = 0
    j = 0
    while i < len(x) and j < len(y):
        p = x[i]
        q = y[j]
        total += max(0, min(p[1], q[1]) - max(p[0], q[0]))
        if p[1] < q[1]:
            i += 1
        else:
            j += 1
    return total


def merge(meetings):
    sorted_ = meetings[:]
    sorted_.sort(key=lambda item: item[0])
    blocks = []
    for m in sorted_:
        last = None if not blocks else blocks[len(blocks) - 1]
        if last is not None and m[0] <= last[1]:
            last[1] = max(last[1], m[1])
        else:
            blocks.append(m[:])
    return blocks
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BothBusy(int[][] a, int[][] b) {
        List<int[]> x = Merge(a), y = Merge(b);
        long total = 0;
        int i = 0, j = 0;
        while (i < x.Count && j < y.Count) {
            int[] p = x[i], q = y[j];
            total += Math.Max(0, Math.Min(p[1], q[1]) - Math.Max(p[0], q[0]));
            if (p[1] < q[1]) i++;
            else j++;
        }
        return total;
    }

    static List<int[]> Merge(int[][] meetings) {
        int[][] sorted = (int[][]) meetings.Clone();
        Array.Sort(sorted, (x, y) => x[0].CompareTo(y[0]));
        List<int[]> blocks = new List<int[]>();
        foreach (int[] m in sorted) {
            int last = blocks.Count - 1;
            if (last >= 0 && m[0] <= blocks[last][1]) blocks[last][1] = Math.Max(blocks[last][1], m[1]);
            else blocks.Add(new int[] {m[0], m[1]});
        }
        return blocks;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

static Rows merge(int** meetings, int meetingsSize) {
    int** sorted = malloc(meetingsSize * sizeof(int*));
    memcpy(sorted, meetings, meetingsSize * sizeof(int*));
    qsort(sorted, meetingsSize, sizeof(int*), by_first);
    Rows blocks = {0};
    for (int i = 0; i < meetingsSize; i++) {
        int* m = sorted[i];
        int last = blocks.last - 1;
        if (last >= 0 && m[0] <= blocks.data[last][1]) blocks.data[last][1] = max(blocks.data[last][1], m[1]);
        else rows_add(&blocks, m[0], m[1], 0);
    }
    return blocks;
}

long long bothBusy(int** a, int aSize, int* aColSize, int** b, int bSize, int* bColSize) {
    Rows x = merge(a, aSize), y = merge(b, bSize);
    long long total = 0;
    int i = 0, j = 0;
    while (i < x.last && j < y.last) {
        int* p = x.data[i];
        int* q = y.data[j];
        total += max(0, min(p[1], q[1]) - max(p[0], q[0]));
        if (p[1] < q[1]) i++;
        else j++;
    }
    return total;
}
`,cpp:`vector<vector<int>> merge(vector<vector<int>>& meetings) {
    vector<vector<int>> sorted = meetings;
    sort(sorted.begin(), sorted.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    vector<vector<int>> blocks;
    for (auto& m : sorted) {
        int last = (int) blocks.size() - 1;
        if (last >= 0 && m[0] <= blocks[last][1]) blocks[last][1] = max(blocks[last][1], m[1]);
        else blocks.push_back({m[0], m[1]});
    }
    return blocks;
}

long long bothBusy(vector<vector<int>>& a, vector<vector<int>>& b) {
    vector<vector<int>> x = merge(a), y = merge(b);
    long long total = 0;
    int i = 0, j = 0;
    while (i < (int) x.size() && j < (int) y.size()) {
        vector<int> p = x[i], q = y[j];
        total += max(0, min(p[1], q[1]) - max(p[0], q[0]));
        if (p[1] < q[1]) i++;
        else j++;
    }
    return total;
}
`},"interval-3":{pseudo:`function bestWithout(shifts)
    n = length(shifts)
    events = new array of 2 * n times none
    for i from 0 to n - 1
        events[2 * i] = [shifts[i][0], i, 1]
        events[2 * i + 1] = [shifts[i][1], i, -1]
    sort events by item[0]
    alone = new array of n times 0
    covered = 0
    sumOfNumbers = 0
    present = 0
    last = 0
    for each e in events
        passed = e[0] - last
        if present > 0
            covered = covered + passed
        if present == 1
            alone[sumOfNumbers] = alone[sumOfNumbers] + passed
        present = present + e[2]
        sumOfNumbers = sumOfNumbers + e[1] * e[2]
        last = e[0]
    least = infinity
    for each a in alone
        least = min(least, a)
    return covered - least`,java:`import java.util.*;

class Solution {
    static long bestWithout(int[][] shifts) {
        int n = shifts.length;
        long[][] events = new long[2 * n][];
        for (int i = 0; i < n; i++) {
            events[2 * i] = new long[] {shifts[i][0], i, 1};
            events[2 * i + 1] = new long[] {shifts[i][1], i, -1};
        }
        Arrays.sort(events, Comparator.comparingLong(e -> e[0]));
        long[] alone = new long[n];
        long covered = 0, sumOfNumbers = 0, present = 0, last = 0;
        for (long[] e : events) {
            long passed = e[0] - last;
            if (present > 0) covered += passed;
            if (present == 1) alone[(int) sumOfNumbers] += passed;
            present += e[2];
            sumOfNumbers += e[1] * e[2];
            last = e[0];
        }
        long least = Long.MAX_VALUE;
        for (long a : alone) least = Math.min(least, a);
        return covered - least;
    }
}
`,python:`from prelude import *


def best_without(shifts):
    n = len(shifts)
    events = [None] * (2 * n)
    for i in range(n):
        events[2 * i] = [shifts[i][0], i, 1]
        events[2 * i + 1] = [shifts[i][1], i, -1]
    events.sort(key=lambda item: item[0])
    alone = [0] * n
    covered = 0
    sum_of_numbers = 0
    present = 0
    last = 0
    for e in events:
        passed = e[0] - last
        if present > 0:
            covered += passed
        if present == 1:
            alone[sum_of_numbers] += passed
        present += e[2]
        sum_of_numbers += e[1] * e[2]
        last = e[0]
    least = float("inf")
    for a in alone:
        least = min(least, a)
    return covered - least
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BestWithout(int[][] shifts) {
        int n = shifts.Length;
        long[][] events = Enumerable.Range(0, 2 * n).Select(_ => new long[3]).ToArray();
        for (int i = 0; i < n; i++) {
            long[] start = events[2 * i], stop = events[2 * i + 1];
            start[0] = shifts[i][0]; start[1] = i; start[2] = 1;
            stop[0] = shifts[i][1]; stop[1] = i; stop[2] = -1;
        }
        Array.Sort(events, (x, y) => x[0].CompareTo(y[0]));
        long[] alone = new long[n];
        long covered = 0, sumOfNumbers = 0, present = 0, last = 0;
        foreach (long[] e in events) {
            long passed = e[0] - last;
            if (present > 0) covered += passed;
            if (present == 1) alone[(int) sumOfNumbers] += passed;
            present += e[2];
            sumOfNumbers += e[1] * e[2];
            last = e[0];
        }
        long least = long.MaxValue;
        foreach (long a in alone) least = Math.Min(least, a);
        return covered - least;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long** grid_long(int rows, int cols) {             // a table filled with 0
    long long** a = malloc(rows * sizeof(long long*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));
    return a;
}

static int by_first(const void* a, const void* b) {
    long long* x = *(long long* const*) a;
    long long* y = *(long long* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

long long bestWithout(int** shifts, int shiftsSize, int* shiftsColSize) {
    int n = shiftsSize;
    long long** events = grid_long(2 * n, 3);
    for (int i = 0; i < n; i++) {
        long long* start = events[2 * i];
        long long* stop = events[2 * i + 1];
        start[0] = shifts[i][0]; start[1] = i; start[2] = 1;
        stop[0] = shifts[i][1]; stop[1] = i; stop[2] = -1;
    }
    qsort(events, 2 * n, sizeof(long long*), by_first);
    long long* alone = calloc(n, sizeof(long long));
    long long covered = 0, sumOfNumbers = 0, present = 0, last = 0;
    for (int j = 0; j < 2 * n; j++) {
        long long* e = events[j];
        long long passed = e[0] - last;
        if (present > 0) covered += passed;
        if (present == 1) alone[(int) sumOfNumbers] += passed;
        present += e[2];
        sumOfNumbers += e[1] * e[2];
        last = e[0];
    }
    long long least = LLONG_MAX;
    for (int j = 0; j < n; j++) {
        long long a = alone[j];
        least = min(least, a);
    }
    return covered - least;
}
`,cpp:`long long bestWithout(vector<vector<int>>& shifts) {
    int n = (int) shifts.size();
    vector<vector<long long>> events(2 * n, vector<long long>(3));
    for (int i = 0; i < n; i++) {
        vector<long long> &start = events[2 * i], &stop = events[2 * i + 1];
        start[0] = shifts[i][0]; start[1] = i; start[2] = 1;
        stop[0] = shifts[i][1]; stop[1] = i; stop[2] = -1;
    }
    sort(events.begin(), events.end(), [](const vector<long long>& x, const vector<long long>& y) { return x[0] < y[0]; });
    vector<long long> alone(n);
    long long covered = 0, sumOfNumbers = 0, present = 0, last = 0;
    for (auto& e : events) {
        long long passed = e[0] - last;
        if (present > 0) covered += passed;
        if (present == 1) alone[(int) sumOfNumbers] += passed;
        present += e[2];
        sumOfNumbers += e[1] * e[2];
        last = e[0];
    }
    long long least = LLONG_MAX;
    for (long long a : alone) least = min(least, a);
    return covered - least;
}
`},"greedy-1":{pseudo:`function shelves(width, shelf)
    count = 1
    used = 0
    for each w in width
        if used + w > shelf
            count = count + 1
            used = 0
        used = used + w
    return count`,java:`import java.util.*;

class Solution {
    static int shelves(int[] width, int shelf) {
        int count = 1;
        long used = 0;
        for (int w : width) {
            if (used + w > shelf) {
                count++;
                used = 0;
            }
            used += w;
        }
        return count;
    }
}
`,python:`from prelude import *


def shelves(width, shelf):
    count = 1
    used = 0
    for w in width:
        if used + w > shelf:
            count += 1
            used = 0
        used += w
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Shelves(int[] width, int shelf) {
        int count = 1;
        long used = 0;
        foreach (int w in width) {
            if (used + w > shelf) {
                count++;
                used = 0;
            }
            used += w;
        }
        return count;
    }
}
`,c:`int shelves(int* width, int widthSize, int shelf) {
    int count = 1;
    long long used = 0;
    for (int i = 0; i < widthSize; i++) {
        int w = width[i];
        if (used + w > shelf) {
            count++;
            used = 0;
        }
        used += w;
    }
    return count;
}
`,cpp:`int shelves(vector<int>& width, int shelf) {
    int count = 1;
    long long used = 0;
    for (int w : width) {
        if (used + w > shelf) {
            count++;
            used = 0;
        }
        used += w;
    }
    return count;
}
`},"greedy-2":{pseudo:`function lamps(house, reach)
    h = copy of house
    sort h
    count = 0
    lightUpTo = -1
    for each x in h
        if x > lightUpTo
            count = count + 1
            lightUpTo = x + 2 * reach
    return count`,java:`import java.util.*;

class Solution {
    static int lamps(int[] house, int reach) {
        int[] h = house.clone();
        Arrays.sort(h);
        int count = 0;
        long lightUpTo = -1;
        for (int x : h) {
            if (x > lightUpTo) {
                count++;
                lightUpTo = x + 2L * reach;
            }
        }
        return count;
    }
}
`,python:`from prelude import *


def lamps(house, reach):
    h = house[:]
    h.sort()
    count = 0
    light_up_to = -1
    for x in h:
        if x > light_up_to:
            count += 1
            light_up_to = x + 2 * reach
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Lamps(int[] house, int reach) {
        int[] h = (int[]) house.Clone();
        Array.Sort(h);
        int count = 0;
        long lightUpTo = -1;
        foreach (int x in h) {
            if (x > lightUpTo) {
                count++;
                lightUpTo = x + 2L * reach;
            }
        }
        return count;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

int lamps(int* house, int houseSize, int reach) {
    int* h = malloc(houseSize * sizeof(int));
    memcpy(h, house, houseSize * sizeof(int));
    qsort(h, houseSize, sizeof(int), by_value);
    int count = 0;
    long long lightUpTo = -1;
    for (int i = 0; i < houseSize; i++) {
        int x = h[i];
        if (x > lightUpTo) {
            count++;
            lightUpTo = x + 2LL * reach;
        }
    }
    return count;
}
`,cpp:`int lamps(vector<int>& house, int reach) {
    vector<int> h = house;
    sort(h.begin(), h.end());
    int count = 0;
    long long lightUpTo = -1;
    for (int x : h) {
        if (x > lightUpTo) {
            count++;
            lightUpTo = x + 2LL * reach;
        }
    }
    return count;
}
`},"greedy-3":{pseudo:`function keep(digits, m)
    stack = new array of length(digits) times 0
    size = 0
    mayDrop = length(digits) - m
    for each d in digits
        while size > 0 and mayDrop > 0 and stack[size - 1] > d
            size = size - 1
            mayDrop = mayDrop - 1
        stack[size] = d
        size = size + 1
    return the first m of stack`,java:`import java.util.*;

class Solution {
    static int[] keep(int[] digits, int m) {
        int[] stack = new int[digits.length];
        int size = 0, mayDrop = digits.length - m;
        for (int d : digits) {
            while (size > 0 && mayDrop > 0 && stack[size - 1] > d) {
                size--;
                mayDrop--;
            }
            stack[size++] = d;
        }
        return Arrays.copyOf(stack, m);
    }
}
`,python:`from prelude import *


def keep(digits, m):
    stack = [0] * len(digits)
    size = 0
    may_drop = len(digits) - m
    for d in digits:
        while size > 0 and may_drop > 0 and stack[size - 1] > d:
            size -= 1
            may_drop -= 1
        stack[size] = d
        size += 1
    return stack[:m]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Keep(int[] digits, int m) {
        int[] stack = new int[digits.Length];
        int size = 0, mayDrop = digits.Length - m;
        foreach (int d in digits) {
            while (size > 0 && mayDrop > 0 && stack[size - 1] > d) {
                size--;
                mayDrop--;
            }
            stack[size++] = d;
        }
        return stack.Take(m).ToArray();
    }
}
`,c:`int* keep(int* digits, int digitsSize, int m, int* returnSize) {
    int* stack = calloc(digitsSize, sizeof(int));
    int size = 0, mayDrop = digitsSize - m;
    for (int i = 0; i < digitsSize; i++) {
        int d = digits[i];
        while (size > 0 && mayDrop > 0 && stack[size - 1] > d) {
            size--;
            mayDrop--;
        }
        stack[size++] = d;
    }
    *returnSize = m;
    return stack;
}
`,cpp:`vector<int> keep(vector<int>& digits, int m) {
    vector<int> stack((int) digits.size());
    int size = 0, mayDrop = (int) digits.size() - m;
    for (int d : digits) {
        while (size > 0 && mayDrop > 0 && stack[size - 1] > d) {
            size--;
            mayDrop--;
        }
        stack[size++] = d;
    }
    return vector<int>(stack.begin(), stack.begin() + m);
}
`},"backtrack-1":{pseudo:`function codes(digits, buttons, gap)
    return count(digits, buttons, gap, -100)

function count(left, buttons, gap, last)
    if left == 0
        return 1
    ways = 0
    for b from 1 to buttons
        if abs(b - last) >= gap
            ways = ways + count(left - 1, buttons, gap, b)
    return ways`,java:`import java.util.*;

class Solution {
    static int codes(int length, int buttons, int gap) {
        return count(length, buttons, gap, -100);
    }
    static int count(int left, int buttons, int gap, int last) {
        if (left == 0) return 1;
        int ways = 0;
        for (int b = 1; b <= buttons; b++) {
            if (Math.abs(b - last) >= gap) ways += count(left - 1, buttons, gap, b);
        }
        return ways;
    }
}
`,python:`from prelude import *


def codes(digits, buttons, gap):
    return count(digits, buttons, gap, -100)


def count(left, buttons, gap, last):
    if left == 0:
        return 1
    ways = 0
    for b in range(1, buttons + 1):
        if abs(b - last) >= gap:
            ways += count(left - 1, buttons, gap, b)
    return ways
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Codes(int length, int buttons, int gap) {
        return Count(length, buttons, gap, -100);
    }

    static int Count(int left, int buttons, int gap, int last) {
        if (left == 0) return 1;
        int ways = 0;
        for (int b = 1; b <= buttons; b++) {
            if (Math.Abs(b - last) >= gap) ways += Count(left - 1, buttons, gap, b);
        }
        return ways;
    }
}
`,c:`static int count(int left, int buttons, int gap, int last) {
    if (left == 0) return 1;
    int ways = 0;
    for (int b = 1; b <= buttons; b++) {
        if (abs(b - last) >= gap) ways += count(left - 1, buttons, gap, b);
    }
    return ways;
}

int codes(int length, int buttons, int gap) {
    return count(length, buttons, gap, -100);
}
`,cpp:`int count(int left, int buttons, int gap, int last) {
    if (left == 0) return 1;
    int ways = 0;
    for (int b = 1; b <= buttons; b++) {
        if (abs(b - last) >= gap) ways += count(left - 1, buttons, gap, b);
    }
    return ways;
}

int codes(int length, int buttons, int gap) {
    return count(length, buttons, gap, -100);
}
`},"backtrack-2":{pseudo:`function bouquets(price, flowers, money)
    return choose(price, 0, flowers, money)

function choose(price, i, flowers, money)
    if flowers == 0
        return 1 if money == 0 else 0
    if money <= 0 or length(price) - i < flowers
        return 0
    return choose(price, i + 1, flowers - 1, money - price[i]) + choose(price, i + 1, flowers, money)`,java:`import java.util.*;

class Solution {
    static int bouquets(int[] price, int flowers, int money) {
        return choose(price, 0, flowers, money);
    }
    static int choose(int[] price, int i, int flowers, int money) {
        if (flowers == 0) return money == 0 ? 1 : 0;
        if (money <= 0 || price.length - i < flowers) return 0;
        return choose(price, i + 1, flowers - 1, money - price[i]) + choose(price, i + 1, flowers, money);
    }
}
`,python:`from prelude import *


def bouquets(price, flowers, money):
    return choose(price, 0, flowers, money)


def choose(price, i, flowers, money):
    if flowers == 0:
        return 1 if money == 0 else 0
    if money <= 0 or len(price) - i < flowers:
        return 0
    return choose(price, i + 1, flowers - 1, money - price[i]) + choose(price, i + 1, flowers, money)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Bouquets(int[] price, int flowers, int money) {
        return Choose(price, 0, flowers, money);
    }

    static int Choose(int[] price, int i, int flowers, int money) {
        if (flowers == 0) return money == 0 ? 1 : 0;
        if (money <= 0 || price.Length - i < flowers) return 0;
        return Choose(price, i + 1, flowers - 1, money - price[i]) + Choose(price, i + 1, flowers, money);
    }
}
`,c:`static int choose(int* price, int priceSize, int i, int flowers, int money) {
    if (flowers == 0) return money == 0 ? 1 : 0;
    if (money <= 0 || priceSize - i < flowers) return 0;
    return choose(price, priceSize, i + 1, flowers - 1, money - price[i]) + choose(price, priceSize, i + 1, flowers, money);
}

int bouquets(int* price, int priceSize, int flowers, int money) {
    return choose(price, priceSize, 0, flowers, money);
}
`,cpp:`int choose(vector<int>& price, int i, int flowers, int money) {
    if (flowers == 0) return money == 0 ? 1 : 0;
    if (money <= 0 || (int) price.size() - i < flowers) return 0;
    return choose(price, i + 1, flowers - 1, money - price[i]) + choose(price, i + 1, flowers, money);
}

int bouquets(vector<int>& price, int flowers, int money) {
    return choose(price, 0, flowers, money);
}
`},"backtrack-3":{pseudo:`BACK = [[-1, -2], [-1, 2], [-2, -1], [-2, 1]]

function calmKnights(rows, cols, knights)
    return place(new table of rows by cols, all false, 0, knights)

function place(board, first, left)
    if left == 0
        return 1
    cols = length(board[0])
    ways = 0
    for s from first to length(board) * cols - 1
        r = floor(s / cols)
        c = s % cols
        if attacked(board, r, c)
            continue
        board[r][c] = true
        ways = ways + place(board, s + 1, left - 1)
        board[r][c] = false
    return ways

function attacked(board, r, c)
    for each d in BACK
        y = r + d[0]
        x = c + d[1]
        if y >= 0 and x >= 0 and x < length(board[0]) and board[y][x]
            return true
    return false`,java:`import java.util.*;

class Solution {
    static int calmKnights(int rows, int cols, int knights) {
        return place(new boolean[rows][cols], 0, knights);
    }
    static final int[][] BACK = {{-1, -2}, {-1, 2}, {-2, -1}, {-2, 1}};
    static int place(boolean[][] board, int from, int left) {
        if (left == 0) return 1;
        int cols = board[0].length, ways = 0;
        for (int s = from; s < board.length * cols; s++) {
            int r = s / cols, c = s % cols;
            if (attacked(board, r, c)) continue;
            board[r][c] = true;
            ways += place(board, s + 1, left - 1);
            board[r][c] = false;
        }
        return ways;
    }
    static boolean attacked(boolean[][] board, int r, int c) {
        for (int[] d : BACK) {
            int y = r + d[0], x = c + d[1];
            if (y >= 0 && x >= 0 && x < board[0].length && board[y][x]) return true;
        }
        return false;
    }
}
`,python:`from prelude import *


BACK = [[-1, -2], [-1, 2], [-2, -1], [-2, 1]]


def calm_knights(rows, cols, knights):
    return place([[False] * cols for _ in range(rows)], 0, knights)


def place(board, first, left):
    if left == 0:
        return 1
    cols = len(board[0])
    ways = 0
    for s in range(first, len(board) * cols):
        r = s // cols
        c = s % cols
        if attacked(board, r, c):
            continue
        board[r][c] = True
        ways += place(board, s + 1, left - 1)
        board[r][c] = False
    return ways


def attacked(board, r, c):
    for d in BACK:
        y = r + d[0]
        x = c + d[1]
        if y >= 0 and x >= 0 and x < len(board[0]) and board[y][x]:
            return True
    return False
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    static readonly int[][] BACK = { new[] {-1, -2}, new[] {-1, 2}, new[] {-2, -1}, new[] {-2, 1} };

    public static int CalmKnights(int rows, int cols, int knights) {
        bool[][] board = Enumerable.Range(0, rows).Select(_ => new bool[cols]).ToArray();
        return Place(board, 0, knights);
    }

    static int Place(bool[][] board, int from, int left) {
        if (left == 0) return 1;
        int cols = board[0].Length, ways = 0;
        for (int s = from; s < board.Length * cols; s++) {
            int r = s / cols, c = s % cols;
            if (Attacked(board, r, c)) continue;
            board[r][c] = true;
            ways += Place(board, s + 1, left - 1);
            board[r][c] = false;
        }
        return ways;
    }

    static bool Attacked(bool[][] board, int r, int c) {
        foreach (int[] d in BACK) {
            int y = r + d[0], x = c + d[1];
            if (y >= 0 && x >= 0 && x < board[0].Length && board[y][x]) return true;
        }
        return false;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

static int BACK[4][2] = {{-1, -2}, {-1, 2}, {-2, -1}, {-2, 1}};

static bool attacked(bool** board, int boardCols, int r, int c) {
    for (int i = 0; i < 4; i++) {
        int* d = BACK[i];
        int y = r + d[0], x = c + d[1];
        if (y >= 0 && x >= 0 && x < boardCols && board[y][x]) return true;
    }
    return false;
}

static int place(bool** board, int boardSize, int boardCols, int from, int left) {
    if (left == 0) return 1;
    int cols = boardCols, ways = 0;
    for (int s = from; s < boardSize * cols; s++) {
        int r = s / cols, c = s % cols;
        if (attacked(board, boardCols, r, c)) continue;
        board[r][c] = true;
        ways += place(board, boardSize, boardCols, s + 1, left - 1);
        board[r][c] = false;
    }
    return ways;
}

int calmKnights(int rows, int cols, int knights) {
    bool** board = grid_bool(rows, cols);
    return place(board, rows, cols, 0, knights);
}
`,cpp:`const vector<vector<int>> BACK = {{-1, -2}, {-1, 2}, {-2, -1}, {-2, 1}};

bool attacked(vector<vector<bool>>& board, int r, int c) {
    for (auto& d : BACK) {
        int y = r + d[0], x = c + d[1];
        if (y >= 0 && x >= 0 && x < (int) board[0].size() && board[y][x]) return true;
    }
    return false;
}

int place(vector<vector<bool>>& board, int from, int left) {
    if (left == 0) return 1;
    int cols = (int) board[0].size(), ways = 0;
    for (int s = from; s < (int) board.size() * cols; s++) {
        int r = s / cols, c = s % cols;
        if (attacked(board, r, c)) continue;
        board[r][c] = true;
        ways += place(board, s + 1, left - 1);
        board[r][c] = false;
    }
    return ways;
}

int calmKnights(int rows, int cols, int knights) {
    vector<vector<bool>> board(rows, vector<bool>(cols));
    return place(board, 0, knights);
}
`},"graph-1":{pseudo:`function painted(floor, r, c)
    rows = length(floor)
    cols = length(floor[0])
    tiles = 0
    if floor[r][c] == '#'
        return 0
    seen = new table of rows by cols, all false
    queue = new queue
    queue.add([r, c])
    seen[r][c] = true
    step = [0, 1, 0, -1, 0]
    while queue is not empty
        cell = queue.removeFirst()
        tiles = tiles + 1
        for d from 0 to 3
            y = cell[0] + step[d]
            x = cell[1] + step[d + 1]
            if y < 0 or x < 0 or y == rows or x == cols or seen[y][x] or floor[y][x] == '#'
                continue
            seen[y][x] = true
            queue.add([y, x])
    return tiles`,java:`import java.util.*;

class Solution {
    static int painted(String[] floor, int r, int c) {
        int rows = floor.length, cols = floor[0].length(), tiles = 0;
        if (floor[r].charAt(c) == '#') return 0;
        boolean[][] seen = new boolean[rows][cols];
        Deque<int[]> queue = new ArrayDeque<>();
        queue.add(new int[] {r, c});
        seen[r][c] = true;
        int[] step = {0, 1, 0, -1, 0};
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            tiles++;
            for (int d = 0; d < 4; d++) {
                int y = cell[0] + step[d], x = cell[1] + step[d + 1];
                if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || floor[y].charAt(x) == '#') continue;
                seen[y][x] = true;
                queue.add(new int[] {y, x});
            }
        }
        return tiles;
    }
}
`,python:`from prelude import *


def painted(floor, r, c):
    rows = len(floor)
    cols = len(floor[0])
    tiles = 0
    if floor[r][c] == "#":
        return 0
    seen = [[False] * cols for _ in range(rows)]
    queue = deque()
    queue.append([r, c])
    seen[r][c] = True
    step = [0, 1, 0, -1, 0]
    while queue:
        cell = queue.popleft()
        tiles += 1
        for d in range(4):
            y = cell[0] + step[d]
            x = cell[1] + step[d + 1]
            if y < 0 or x < 0 or y == rows or x == cols or seen[y][x] or floor[y][x] == "#":
                continue
            seen[y][x] = True
            queue.append([y, x])
    return tiles
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Painted(string[] floor, int r, int c) {
        int rows = floor.Length, cols = floor[0].Length, tiles = 0;
        if (floor[r][c] == '#') return 0;
        bool[][] seen = Enumerable.Range(0, rows).Select(_ => new bool[cols]).ToArray();
        Queue<int[]> queue = new Queue<int[]>();
        queue.Enqueue(new int[] {r, c});
        seen[r][c] = true;
        int[] step = {0, 1, 0, -1, 0};
        while (queue.Count > 0) {
            int[] cell = queue.Dequeue();
            tiles++;
            for (int d = 0; d < 4; d++) {
                int y = (int) (cell[0] + step[d]), x = (int) (cell[1] + step[d + 1]);
                if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || floor[y][x] == '#') continue;
                seen[y][x] = true;
                queue.Enqueue(new int[] {y, x});
            }
        }
        return tiles;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

int painted(char** floor, int floorSize, int r, int c) {
    int rows = floorSize, cols = (int) strlen(floor[0]), tiles = 0;
    if (floor[r][c] == '#') return 0;
    bool** seen = grid_bool(rows, cols);
    Rows queue = {0};
    rows_add(&queue, r, c, 0);
    seen[r][c] = true;
    int step[] = {0, 1, 0, -1, 0};
    while (queue.first != queue.last) {
        int cell[3];
        memcpy(cell, queue.data[queue.first++], sizeof(cell));
        tiles++;
        for (int d = 0; d < 4; d++) {
            int y = cell[0] + step[d], x = cell[1] + step[d + 1];
            if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || floor[y][x] == '#') continue;
            seen[y][x] = true;
            rows_add(&queue, y, x, 0);
        }
    }
    return tiles;
}
`,cpp:`int painted(vector<string>& floor, int r, int c) {
    int rows = (int) floor.size(), cols = (int) floor[0].size(), tiles = 0;
    if (floor[r][c] == '#') return 0;
    vector<vector<bool>> seen(rows, vector<bool>(cols));
    queue<vector<int>> queue;
    queue.push({r, c});
    seen[r][c] = true;
    vector<int> step = {0, 1, 0, -1, 0};
    while (!queue.empty()) {
        vector<int> cell = queue.front();
        queue.pop();
        tiles++;
        for (int d = 0; d < 4; d++) {
            int y = cell[0] + step[d], x = cell[1] + step[d + 1];
            if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || floor[y][x] == '#') continue;
            seen[y][x] = true;
            queue.push({y, x});
        }
    }
    return tiles;
}
`},"graph-2":{pseudo:`function totalWalk(map)
    rows = length(map)
    cols = length(map[0])
    dist = new table of rows by cols, all 0
    queue = new queue
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            dist[r][c] = -1
            if map[r][c] == 'S'
                dist[r][c] = 0
                queue.add([r, c])
    step = [0, 1, 0, -1, 0]
    while queue is not empty
        cell = queue.removeFirst()
        for d from 0 to 3
            y = cell[0] + step[d]
            x = cell[1] + step[d + 1]
            if y < 0 or x < 0 or y == rows or x == cols or dist[y][x] >= 0 or map[y][x] == '#'
                continue
            dist[y][x] = dist[cell[0]][cell[1]] + 1
            queue.add([y, x])
    total = 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            if map[r][c] != 'H'
                continue
            if dist[r][c] < 0
                return -1
            total = total + dist[r][c]
    return total`,java:`import java.util.*;

class Solution {
    static long totalWalk(String[] map) {
        int rows = map.length, cols = map[0].length();
        int[][] dist = new int[rows][cols];
        Deque<int[]> queue = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                dist[r][c] = -1;
                if (map[r].charAt(c) == 'S') {
                    dist[r][c] = 0;
                    queue.add(new int[] {r, c});
                }
            }
        }
        int[] step = {0, 1, 0, -1, 0};
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            for (int d = 0; d < 4; d++) {
                int y = cell[0] + step[d], x = cell[1] + step[d + 1];
                if (y < 0 || x < 0 || y == rows || x == cols || dist[y][x] >= 0 || map[y].charAt(x) == '#') continue;
                dist[y][x] = dist[cell[0]][cell[1]] + 1;
                queue.add(new int[] {y, x});
            }
        }
        long total = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (map[r].charAt(c) != 'H') continue;
                if (dist[r][c] < 0) return -1;
                total += dist[r][c];
            }
        }
        return total;
    }
}
`,python:`from prelude import *


def total_walk(map_):
    rows = len(map_)
    cols = len(map_[0])
    dist = [[0] * cols for _ in range(rows)]
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            dist[r][c] = -1
            if map_[r][c] == "S":
                dist[r][c] = 0
                queue.append([r, c])
    step = [0, 1, 0, -1, 0]
    while queue:
        cell = queue.popleft()
        for d in range(4):
            y = cell[0] + step[d]
            x = cell[1] + step[d + 1]
            if y < 0 or x < 0 or y == rows or x == cols or dist[y][x] >= 0 or map_[y][x] == "#":
                continue
            dist[y][x] = dist[cell[0]][cell[1]] + 1
            queue.append([y, x])
    total = 0
    for r in range(rows):
        for c in range(cols):
            if map_[r][c] != "H":
                continue
            if dist[r][c] < 0:
                return -1
            total += dist[r][c]
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long TotalWalk(string[] map) {
        int rows = map.Length, cols = map[0].Length;
        int[][] dist = Enumerable.Range(0, rows).Select(_ => new int[cols]).ToArray();
        Queue<int[]> queue = new Queue<int[]>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                dist[r][c] = -1;
                if (map[r][c] == 'S') {
                    dist[r][c] = 0;
                    queue.Enqueue(new int[] {r, c});
                }
            }
        }
        int[] step = {0, 1, 0, -1, 0};
        while (queue.Count > 0) {
            int[] cell = queue.Dequeue();
            for (int d = 0; d < 4; d++) {
                int y = (int) (cell[0] + step[d]), x = (int) (cell[1] + step[d + 1]);
                if (y < 0 || x < 0 || y == rows || x == cols || dist[y][x] >= 0 || map[y][x] == '#') continue;
                dist[y][x] = dist[cell[0]][cell[1]] + 1;
                queue.Enqueue(new int[] {y, x});
            }
        }
        long total = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (map[r][c] != 'H') continue;
                if (dist[r][c] < 0) return -1;
                total += dist[r][c];
            }
        }
        return total;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

long long totalWalk(char** map, int mapSize) {
    int rows = mapSize, cols = (int) strlen(map[0]);
    int** dist = grid_int(rows, cols);
    Rows queue = {0};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            dist[r][c] = -1;
            if (map[r][c] == 'S') {
                dist[r][c] = 0;
                rows_add(&queue, r, c, 0);
            }
        }
    }
    int step[] = {0, 1, 0, -1, 0};
    while (queue.first != queue.last) {
        int cell[3];
        memcpy(cell, queue.data[queue.first++], sizeof(cell));
        for (int d = 0; d < 4; d++) {
            int y = cell[0] + step[d], x = cell[1] + step[d + 1];
            if (y < 0 || x < 0 || y == rows || x == cols || dist[y][x] >= 0 || map[y][x] == '#') continue;
            dist[y][x] = dist[cell[0]][cell[1]] + 1;
            rows_add(&queue, y, x, 0);
        }
    }
    long long total = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (map[r][c] != 'H') continue;
            if (dist[r][c] < 0) return -1;
            total += dist[r][c];
        }
    }
    return total;
}
`,cpp:`long long totalWalk(vector<string>& map) {
    int rows = (int) map.size(), cols = (int) map[0].size();
    vector<vector<int>> dist(rows, vector<int>(cols));
    queue<vector<int>> queue;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            dist[r][c] = -1;
            if (map[r][c] == 'S') {
                dist[r][c] = 0;
                queue.push({r, c});
            }
        }
    }
    vector<int> step = {0, 1, 0, -1, 0};
    while (!queue.empty()) {
        vector<int> cell = queue.front();
        queue.pop();
        for (int d = 0; d < 4; d++) {
            int y = cell[0] + step[d], x = cell[1] + step[d + 1];
            if (y < 0 || x < 0 || y == rows || x == cols || dist[y][x] >= 0 || map[y][x] == '#') continue;
            dist[y][x] = dist[cell[0]][cell[1]] + 1;
            queue.push({y, x});
        }
    }
    long long total = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (map[r][c] != 'H') continue;
            if (dist[r][c] < 0) return -1;
            total += dist[r][c];
        }
    }
    return total;
}
`},"graph-3":{pseudo:`function escape(yard)
    rows = length(yard)
    cols = length(yard[0])
    seen = new set   // states [row, column, jumps used]
    queue = new queue of [[0, 0, 0]]
    seen.add([0, 0, 0])
    dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    moves = 0
    while queue is not empty
        repeat size(queue) times
            s = queue.removeFirst()
            if s[0] == rows - 1 and s[1] == cols - 1
                return moves
            for each d in dirs
                for far from 1 to 2 - s[2]   // 2 cells only if the jump is left
                    y = s[0] + d[0] * far
                    x = s[1] + d[1] * far
                    used = s[2] + far - 1
                    if y < 0 or x < 0 or y >= rows or x >= cols
                        continue
                    if yard[y][x] == '#' or [y, x, used] is in seen
                        continue
                    seen.add([y, x, used])
                    queue.add([y, x, used])
        moves = moves + 1
    return -1`,java:`import java.util.*;

class Solution {
    static int escape(String[] yard) {
        int rows = yard.length, cols = yard[0].length();
        boolean[][][] seen = new boolean[rows][cols][2];
        Deque<int[]> queue = new ArrayDeque<>();
        queue.add(new int[] {0, 0, 0});
        seen[0][0][0] = true;
        int[] step = {0, 1, 0, -1, 0};
        for (int moves = 0; !queue.isEmpty(); moves++) {
            for (int i = queue.size(); i > 0; i--) {
                int[] s = queue.poll();
                if (s[0] == rows - 1 && s[1] == cols - 1) return moves;
                for (int d = 0; d < 4; d++) {
                    for (int far = 1; far <= 2 - s[2]; far++) {
                        int y = s[0] + step[d] * far, x = s[1] + step[d + 1] * far, used = s[2] + far - 1;
                        if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                        if (yard[y].charAt(x) == '#' || seen[y][x][used]) continue;
                        seen[y][x][used] = true;
                        queue.add(new int[] {y, x, used});
                    }
                }
            }
        }
        return -1;
    }
}
`,python:`from prelude import *


def escape(yard):
    rows = len(yard)
    cols = len(yard[0])
    seen = set()  # states [row, column, jumps used]
    queue = deque([[0, 0, 0]])
    seen.add((0, 0, 0))
    dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    moves = 0
    while queue:
        for _ in range(len(queue)):
            s = queue.popleft()
            if s[0] == rows - 1 and s[1] == cols - 1:
                return moves
            for d in dirs:
                for far in range(1, 2 - s[2] + 1):  # 2 cells only if the jump is left
                    y = s[0] + d[0] * far
                    x = s[1] + d[1] * far
                    used = s[2] + far - 1
                    if y < 0 or x < 0 or y >= rows or x >= cols:
                        continue
                    if yard[y][x] == "#" or (y, x, used) in seen:
                        continue
                    seen.add((y, x, used))
                    queue.append([y, x, used])
        moves += 1
    return -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Escape(string[] yard) {
        int rows = yard.Length, cols = yard[0].Length;
        bool[][] seen = Enumerable.Range(0, rows * cols).Select(_ => new bool[2]).ToArray();
        Queue<int[]> queue = new Queue<int[]>();
        queue.Enqueue(new int[] {0, 0, 0});
        seen[0][0] = true;
        int[] step = {0, 1, 0, -1, 0};
        for (int moves = 0; queue.Count > 0; moves++) {
            for (int i = queue.Count; i > 0; i--) {
                int[] s = queue.Dequeue();
                if (s[0] == rows - 1 && s[1] == cols - 1) return moves;
                for (int d = 0; d < 4; d++) {
                    for (int far = 1; far <= 2 - s[2]; far++) {
                        int y = (int) (s[0] + step[d] * far), x = (int) (s[1] + step[d + 1] * far), used = (int) (s[2] + far - 1);
                        if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                        if (yard[y][x] == '#' || seen[y * cols + x][used]) continue;
                        seen[y * cols + x][used] = true;
                        queue.Enqueue(new int[] {y, x, used});
                    }
                }
            }
        }
        return -1;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

int escape(char** yard, int yardSize) {
    int rows = yardSize, cols = (int) strlen(yard[0]);
    bool** seen = grid_bool(rows * cols, 2);
    Rows queue = {0};
    rows_add(&queue, 0, 0, 0);
    seen[0][0] = true;
    int step[] = {0, 1, 0, -1, 0};
    for (int moves = 0; queue.first != queue.last; moves++) {
        for (int i = queue.last - queue.first; i > 0; i--) {
            int s[3];
            memcpy(s, queue.data[queue.first++], sizeof(s));
            if (s[0] == rows - 1 && s[1] == cols - 1) return moves;
            for (int d = 0; d < 4; d++) {
                for (int far = 1; far <= 2 - s[2]; far++) {
                    int y = s[0] + step[d] * far, x = s[1] + step[d + 1] * far, used = s[2] + far - 1;
                    if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                    if (yard[y][x] == '#' || seen[y * cols + x][used]) continue;
                    seen[y * cols + x][used] = true;
                    rows_add(&queue, y, x, used);
                }
            }
        }
    }
    return -1;
}
`,cpp:`int escape(vector<string>& yard) {
    int rows = (int) yard.size(), cols = (int) yard[0].size();
    vector<vector<bool>> seen(rows * cols, vector<bool>(2));
    queue<vector<int>> queue;
    queue.push({0, 0, 0});
    seen[0][0] = true;
    vector<int> step = {0, 1, 0, -1, 0};
    for (int moves = 0; !queue.empty(); moves++) {
        for (int i = (int) queue.size(); i > 0; i--) {
            vector<int> s = queue.front();
            queue.pop();
            if (s[0] == rows - 1 && s[1] == cols - 1) return moves;
            for (int d = 0; d < 4; d++) {
                for (int far = 1; far <= 2 - s[2]; far++) {
                    int y = s[0] + step[d] * far, x = s[1] + step[d + 1] * far, used = s[2] + far - 1;
                    if (y < 0 || x < 0 || y >= rows || x >= cols) continue;
                    if (yard[y][x] == '#' || seen[y * cols + x][used]) continue;
                    seen[y * cols + x][used] = true;
                    queue.push({y, x, used});
                }
            }
        }
    }
    return -1;
}
`},"uf-1":{pseudo:`function biggest(n, knows)
    parent = new array of n times 0
    size = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
        size[i] = 1
    best = 1
    for each k in knows
        a = find(parent, k[0])
        b = find(parent, k[1])
        if a == b
            continue
        if size[a] < size[b]
            t = a
            a = b
            b = t
        parent[b] = a
        size[a] = size[a] + size[b]
        best = max(best, size[a])
    return best

function find(p, x)
    while p[x] != x
        p[x] = p[p[x]]
        x = p[x]
    return x`,java:`import java.util.*;

class Solution {
    static int biggest(int n, int[][] knows) {
        int[] parent = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        int best = 1;
        for (int[] k : knows) {
            int a = find(parent, k[0]), b = find(parent, k[1]);
            if (a == b) continue;
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
            best = Math.max(best, size[a]);
        }
        return best;
    }
    static int find(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }
}
`,python:`from prelude import *


def biggest(n, knows):
    parent = [0] * n
    size = [0] * n
    for i in range(n):
        parent[i] = i
        size[i] = 1
    best = 1
    for k in knows:
        a = find(parent, k[0])
        b = find(parent, k[1])
        if a == b:
            continue
        if size[a] < size[b]:
            t = a
            a = b
            b = t
        parent[b] = a
        size[a] += size[b]
        best = max(best, size[a])
    return best


def find(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Biggest(int n, int[][] knows) {
        int[] parent = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        int best = 1;
        foreach (int[] k in knows) {
            int a = Find(parent, k[0]), b = Find(parent, k[1]);
            if (a == b) continue;
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
            best = Math.Max(best, size[a]);
        }
        return best;
    }

    static int Find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int find(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

int biggest(int n, int** knows, int knowsSize, int* knowsColSize) {
    int* parent = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    int best = 1;
    for (int j = 0; j < knowsSize; j++) {
        int* k = knows[j];
        int a = find(parent, k[0]), b = find(parent, k[1]);
        if (a == b) continue;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        size[a] += size[b];
        best = max(best, size[a]);
    }
    return best;
}
`,cpp:`int find(vector<int>& p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

int biggest(int n, vector<vector<int>>& knows) {
    vector<int> parent(n), size(n);
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    int best = 1;
    for (auto& k : knows) {
        int a = find(parent, k[0]), b = find(parent, k[1]);
        if (a == b) continue;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        size[a] += size[b];
        best = max(best, size[a]);
    }
    return best;
}
`},"uf-2":{pseudo:`function afterEach(n, bridges)
    parent = new array of n times 0
    size = new array of n times 0
    result = new array of length(bridges) times 0
    for i from 0 to n - 1
        parent[i] = i
        size[i] = 1
    for i from 0 to length(bridges) - 1
        a = find(parent, bridges[i][0])
        b = find(parent, bridges[i][1])
        if a != b
            if size[a] < size[b]
                t = a
                a = b
                b = t
            parent[b] = a
            size[a] = size[a] + size[b]
        result[i] = n - size[find(parent, 0)]
    return result

function find(p, x)
    while p[x] != x
        p[x] = p[p[x]]
        x = p[x]
    return x`,java:`import java.util.*;

class Solution {
    static int[] afterEach(int n, int[][] bridges) {
        int[] parent = new int[n], size = new int[n], result = new int[bridges.length];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        for (int i = 0; i < bridges.length; i++) {
            int a = find(parent, bridges[i][0]), b = find(parent, bridges[i][1]);
            if (a != b) {
                if (size[a] < size[b]) { int t = a; a = b; b = t; }
                parent[b] = a;
                size[a] += size[b];
            }
            result[i] = n - size[find(parent, 0)];
        }
        return result;
    }
    static int find(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }
}
`,python:`from prelude import *


def after_each(n, bridges):
    parent = [0] * n
    size = [0] * n
    result = [0] * len(bridges)
    for i in range(n):
        parent[i] = i
        size[i] = 1
    for i in range(len(bridges)):
        a = find(parent, bridges[i][0])
        b = find(parent, bridges[i][1])
        if a != b:
            if size[a] < size[b]:
                t = a
                a = b
                b = t
            parent[b] = a
            size[a] += size[b]
        result[i] = n - size[find(parent, 0)]
    return result


def find(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] AfterEach(int n, int[][] bridges) {
        int[] parent = new int[n], size = new int[n], result = new int[bridges.Length];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        for (int i = 0; i < bridges.Length; i++) {
            int a = Find(parent, bridges[i][0]), b = Find(parent, bridges[i][1]);
            if (a != b) {
                if (size[a] < size[b]) { int t = a; a = b; b = t; }
                parent[b] = a;
                size[a] += size[b];
            }
            result[i] = n - size[Find(parent, 0)];
        }
        return result;
    }

    static int Find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
}
`,c:`static int find(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

int* afterEach(int n, int** bridges, int bridgesSize, int* bridgesColSize, int* returnSize) {
    int* parent = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    int* result = calloc(bridgesSize, sizeof(int));
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    for (int i = 0; i < bridgesSize; i++) {
        int a = find(parent, bridges[i][0]), b = find(parent, bridges[i][1]);
        if (a != b) {
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
        }
        result[i] = n - size[find(parent, 0)];
    }
    *returnSize = bridgesSize;
    return result;
}
`,cpp:`int find(vector<int>& p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

vector<int> afterEach(int n, vector<vector<int>>& bridges) {
    vector<int> parent(n), size(n), result((int) bridges.size());
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    for (int i = 0; i < (int) bridges.size(); i++) {
        int a = find(parent, bridges[i][0]), b = find(parent, bridges[i][1]);
        if (a != b) {
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
        }
        result[i] = n - size[find(parent, 0)];
    }
    return result;
}
`},"uf-3":{pseudo:`function shrinking(n, tracks, closing)
    next = new list
    parent = new array of n times 0
    size = new array of n times 0
    result = new array of n times 0
    for i from 0 to n - 1
        next.add(new list)
        parent[i] = i
    for each t in tracks
        next[t[0]].add(t[1])
        next[t[1]].add(t[0])
    largest = 0
    for i from n - 1 down to 0
        result[i] = largest
        s = closing[i]
        size[s] = 1   // a size of 0 means closed
        for each t in next[s]
            if size[t] == 0
                continue
            a = find(parent, s)
            b = find(parent, t)
            if a == b
                continue
            if size[a] < size[b]
                x = a
                a = b
                b = x
            parent[b] = a
            size[a] = size[a] + size[b]
        largest = max(largest, size[find(parent, s)])
    return result

function find(p, x)
    while p[x] != x
        p[x] = p[p[x]]
        x = p[x]
    return x`,java:`import java.util.*;

class Solution {
    static int[] shrinking(int n, int[][] tracks, int[] closing) {
        List<List<Integer>> next = new ArrayList<>();
        int[] parent = new int[n], size = new int[n], result = new int[n];
        for (int i = 0; i < n; i++) { next.add(new ArrayList<>()); parent[i] = i; }
        for (int[] t : tracks) {
            next.get(t[0]).add(t[1]);
            next.get(t[1]).add(t[0]);
        }
        int largest = 0;
        for (int i = n - 1; i >= 0; i--) {
            result[i] = largest;
            int s = closing[i];
            size[s] = 1;                                    // a size of 0 means closed
            for (int t : next.get(s)) {
                if (size[t] == 0) continue;
                int a = find(parent, s), b = find(parent, t);
                if (a == b) continue;
                if (size[a] < size[b]) { int x = a; a = b; b = x; }
                parent[b] = a;
                size[a] += size[b];
            }
            largest = Math.max(largest, size[find(parent, s)]);
        }
        return result;
    }
    static int find(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }
}
`,python:`from prelude import *


def shrinking(n, tracks, closing):
    next_ = []
    parent = [0] * n
    size = [0] * n
    result = [0] * n
    for i in range(n):
        next_.append([])
        parent[i] = i
    for t in tracks:
        next_[t[0]].append(t[1])
        next_[t[1]].append(t[0])
    largest = 0
    for i in range(n - 1, -1, -1):
        result[i] = largest
        s = closing[i]
        size[s] = 1  # a size of 0 means closed
        for t in next_[s]:
            if size[t] == 0:
                continue
            a = find(parent, s)
            b = find(parent, t)
            if a == b:
                continue
            if size[a] < size[b]:
                x = a
                a = b
                b = x
            parent[b] = a
            size[a] += size[b]
        largest = max(largest, size[find(parent, s)])
    return result


def find(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Shrinking(int n, int[][] tracks, int[] closing) {
        List<List<int>> next = new List<List<int>>();
        int[] parent = new int[n], size = new int[n], result = new int[n];
        for (int i = 0; i < n; i++) { next.Add(new List<int>()); parent[i] = i; }
        foreach (int[] t in tracks) {
            next[t[0]].Add(t[1]);
            next[t[1]].Add(t[0]);
        }
        int largest = 0;
        for (int i = n - 1; i >= 0; i--) {
            result[i] = largest;
            int s = closing[i];
            size[s] = 1;                                    // a size of 0 means closed
            foreach (int t in next[s]) {
                if (size[t] == 0) continue;
                int a = Find(parent, s), b = Find(parent, t);
                if (a == b) continue;
                if (size[a] < size[b]) { int x = a; a = b; b = x; }
                parent[b] = a;
                size[a] += size[b];
            }
            largest = Math.Max(largest, size[Find(parent, s)]);
        }
        return result;
    }

    static int Find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

static int find(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

int* shrinking(int n, int** tracks, int tracksSize, int* tracksColSize, int* closing, int closingSize, int* returnSize) {
    List* next = calloc(n, sizeof(List));
    int* parent = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    int* result = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) { parent[i] = i; }
    for (int j = 0; j < tracksSize; j++) {
        int* t = tracks[j];
        list_add(&next[t[0]], t[1]);
        list_add(&next[t[1]], t[0]);
    }
    int largest = 0;
    for (int i = n - 1; i >= 0; i--) {
        result[i] = largest;
        int s = closing[i];
        size[s] = 1;                                    // a size of 0 means closed
        for (int j = 0; j < next[s].last; j++) {
            int t = next[s].data[j];
            if (size[t] == 0) continue;
            int a = find(parent, s), b = find(parent, t);
            if (a == b) continue;
            if (size[a] < size[b]) { int x = a; a = b; b = x; }
            parent[b] = a;
            size[a] += size[b];
        }
        largest = max(largest, size[find(parent, s)]);
    }
    *returnSize = n;
    return result;
}
`,cpp:`int find(vector<int>& p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}

vector<int> shrinking(int n, vector<vector<int>>& tracks, vector<int>& closing) {
    vector<vector<int>> next;
    vector<int> parent(n), size(n), result(n);
    for (int i = 0; i < n; i++) { next.push_back({}); parent[i] = i; }
    for (auto& t : tracks) {
        next[t[0]].push_back(t[1]);
        next[t[1]].push_back(t[0]);
    }
    int largest = 0;
    for (int i = n - 1; i >= 0; i--) {
        result[i] = largest;
        int s = closing[i];
        size[s] = 1;                                    // a size of 0 means closed
        for (int t : next[s]) {
            if (size[t] == 0) continue;
            int a = find(parent, s), b = find(parent, t);
            if (a == b) continue;
            if (size[a] < size[b]) { int x = a; a = b; b = x; }
            parent[b] = a;
            size[a] += size[b];
        }
        largest = max(largest, size[find(parent, s)]);
    }
    return result;
}
`},"path-1":{pseudo:`function fewestFlights(n, flights)
    next = new list
    repeat n times
        next.add(new list)
    for each f in flights
        next[f[0]].add(f[1])
        next[f[1]].add(f[0])
    dist = new array of n times -1
    dist[0] = 0
    queue = new queue of [0]
    while queue is not empty
        city = queue.removeFirst()
        for each other in next[city]
            if dist[other] >= 0
                continue
            dist[other] = dist[city] + 1
            queue.add(other)
    return dist[n - 1]`,java:`import java.util.*;

class Solution {
    static int fewestFlights(int n, int[][] flights) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] f : flights) {
            next.get(f[0]).add(f[1]);
            next.get(f[1]).add(f[0]);
        }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        dist[0] = 0;
        Deque<Integer> queue = new ArrayDeque<>(List.of(0));
        while (!queue.isEmpty()) {
            int city = queue.poll();
            for (int to : next.get(city)) {
                if (dist[to] >= 0) continue;
                dist[to] = dist[city] + 1;
                queue.add(to);
            }
        }
        return dist[n - 1];
    }
}
`,python:`from prelude import *


def fewest_flights(n, flights):
    next_ = [[] for _ in range(n)]
    for f in flights:
        next_[f[0]].append(f[1])
        next_[f[1]].append(f[0])
    dist = [-1] * n
    dist[0] = 0
    queue = deque([0])
    while queue:
        city = queue.popleft()
        for other in next_[city]:
            if dist[other] >= 0:
                continue
            dist[other] = dist[city] + 1
            queue.append(other)
    return dist[n - 1]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestFlights(int n, int[][] flights) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        foreach (int[] f in flights) {
            next[f[0]].Add(f[1]);
            next[f[1]].Add(f[0]);
        }
        int[] dist = new int[n];
        for (int z = 0; z < dist.Length; z++) dist[z] = -1;
        dist[0] = 0;
        Queue<int> queue = new Queue<int>();
        queue.Enqueue(0);
        while (queue.Count > 0) {
            int city = queue.Dequeue();
            foreach (int to in next[city]) {
                if (dist[to] >= 0) continue;
                dist[to] = dist[city] + 1;
                queue.Enqueue(to);
            }
        }
        return dist[n - 1];
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int fewestFlights(int n, int** flights, int flightsSize, int* flightsColSize) {
    List* next = calloc(n, sizeof(List));
    for (int j = 0; j < flightsSize; j++) {
        int* f = flights[j];
        list_add(&next[f[0]], f[1]);
        list_add(&next[f[1]], f[0]);
    }
    int* dist = calloc(n, sizeof(int));
    for (int j = 0; j < n; j++) dist[j] = -1;
    dist[0] = 0;
    List queue = {0};
    list_add(&queue, 0);
    while (queue.first != queue.last) {
        int city = queue.data[queue.first++];
        for (int j = 0; j < next[city].last; j++) {
            int to = next[city].data[j];
            if (dist[to] >= 0) continue;
            dist[to] = dist[city] + 1;
            list_add(&queue, to);
        }
    }
    return dist[n - 1];
}
`,cpp:`int fewestFlights(int n, vector<vector<int>>& flights) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& f : flights) {
        next[f[0]].push_back(f[1]);
        next[f[1]].push_back(f[0]);
    }
    vector<int> dist(n);
    fill(dist.begin(), dist.end(), -1);
    dist[0] = 0;
    queue<int> queue;
    queue.push(0);
    while (!queue.empty()) {
        int city = queue.front();
        queue.pop();
        for (int to : next[city]) {
            if (dist[to] >= 0) continue;
            dist[to] = dist[city] + 1;
            queue.push(to);
        }
    }
    return dist[n - 1];
}
`},"path-2":{pseudo:`function meet(n, roads, a, b)
    next = new list
    repeat n times
        next.add(new list)
    for each r in roads
        next[r[0]].add([r[1], r[2]])
        next[r[1]].add([r[0], r[2]])
    fromA = times(next, a)
    fromB = times(next, b)
    best = infinity
    for i from 0 to n - 1
        best = min(best, max(fromA[i], fromB[i]))
    return -1 if best == infinity else best

function times(next, start)
    time = new array of size(next) times infinity
    time[start] = 0
    heap = new heap, smallest item[1] on top
    heap.add([start, 0])
    while heap is not empty
        top = heap.pop()
        if top[1] > time[top[0]]
            continue
        for each road in next[top[0]]
            t = top[1] + road[1]
            if t < time[road[0]]
                time[road[0]] = t
                heap.add([road[0], t])
    return time`,java:`import java.util.*;

class Solution {
    static int meet(int n, int[][] roads, int a, int b) {
        List<List<int[]>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] r : roads) {
            next.get(r[0]).add(new int[] {r[1], r[2]});
            next.get(r[1]).add(new int[] {r[0], r[2]});
        }
        int[] fromA = times(next, a), fromB = times(next, b);
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < n; i++) best = Math.min(best, Math.max(fromA[i], fromB[i]));
        return best == Integer.MAX_VALUE ? -1 : best;
    }
    static int[] times(List<List<int[]>> next, int start) {
        int[] time = new int[next.size()];
        Arrays.fill(time, Integer.MAX_VALUE);
        time[start] = 0;
        PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(x -> x[1]));
        heap.offer(new int[] {start, 0});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            if (top[1] > time[top[0]]) continue;
            for (int[] road : next.get(top[0])) {
                int t = top[1] + road[1];
                if (t < time[road[0]]) {
                    time[road[0]] = t;
                    heap.offer(new int[] {road[0], t});
                }
            }
        }
        return time;
    }
}
`,python:`from prelude import *


def meet(n, roads, a, b):
    near = [[] for _ in range(n)]
    for x, y, minutes in roads:
        near[x].append((y, minutes))
        near[y].append((x, minutes))
    from_a = times(near, a)
    from_b = times(near, b)
    best = min(max(p, q) for p, q in zip(from_a, from_b))
    return -1 if best == math.inf else best


def times(near, start):
    time = [math.inf] * len(near)
    time[start] = 0
    heap = [(0, start)]
    while heap:
        now, place = heappop(heap)
        if now > time[place]:
            continue
        for other, minutes in near[place]:
            t = now + minutes
            if t < time[other]:
                time[other] = t
                heappush(heap, (t, other))
    return time
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Meet(int n, int[][] roads, int a, int b) {
        List<List<int[]>> next = new List<List<int[]>>();
        for (int i = 0; i < n; i++) next.Add(new List<int[]>());
        foreach (int[] r in roads) {
            next[r[0]].Add(new int[] {r[1], r[2]});
            next[r[1]].Add(new int[] {r[0], r[2]});
        }
        int[] fromA = Times(next, a), fromB = Times(next, b);
        int best = int.MaxValue;
        for (int i = 0; i < n; i++) best = Math.Min(best, Math.Max(fromA[i], fromB[i]));
        return best == int.MaxValue ? -1 : best;
    }

    static int[] Times(List<List<int[]>> next, int start) {
        int[] time = new int[next.Count];
        for (int z = 0; z < time.Length; z++) time[z] = int.MaxValue;
        time[start] = 0;
        Heap heap = new Heap();
        heap.Add(0, start);
        while (heap.Count > 0) {
            long[] top = heap.Pop();
            int now = (int) top[0], place = (int) top[1];
            if (now > time[place]) continue;
            foreach (int[] road in next[place]) {
                int t = now + road[1];
                if (t < time[road[0]]) {
                    time[road[0]] = t;
                    heap.Add(t, road[0]);
                }
            }
        }
        return time;
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

static int* times(Rows* next, int nextSize, int start) {
    int* time = calloc(nextSize, sizeof(int));
    for (int i = 0; i < nextSize; i++) time[i] = INT_MAX;
    time[start] = 0;
    Heap heap = {0};
    heap_add(&heap, 0, start, 0);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int now = top.key, place = top.a;
        if (now > time[place]) continue;
        for (int i = 0; i < next[place].last; i++) {
            int* road = next[place].data[i];
            int t = now + road[1];
            if (t < time[road[0]]) {
                time[road[0]] = t;
                heap_add(&heap, t, road[0], 0);
            }
        }
    }
    return time;
}

int meet(int n, int** roads, int roadsSize, int* roadsColSize, int a, int b) {
    Rows* next = calloc(n, sizeof(Rows));
    for (int j = 0; j < roadsSize; j++) {
        int* r = roads[j];
        rows_add(&next[r[0]], r[1], r[2], 0);
        rows_add(&next[r[1]], r[0], r[2], 0);
    }
    int* fromA = times(next, n, a);
    int* fromB = times(next, n, b);
    int best = INT_MAX;
    for (int i = 0; i < n; i++) best = min(best, max(fromA[i], fromB[i]));
    return best == INT_MAX ? -1 : best;
}
`,cpp:`vector<int> times(vector<vector<vector<int>>>& next, int start) {
    vector<int> time((int) next.size());
    fill(time.begin(), time.end(), INT_MAX);
    time[start] = 0;
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> heap;
    heap.push({0, start});
    while (!heap.empty()) {
        vector<int> top = heap.top();
        heap.pop();
        int now = top[0], place = top[1];
        if (now > time[place]) continue;
        for (auto& road : next[place]) {
            int t = now + road[1];
            if (t < time[road[0]]) {
                time[road[0]] = t;
                heap.push({t, road[0]});
            }
        }
    }
    return time;
}

int meet(int n, vector<vector<int>>& roads, int a, int b) {
    vector<vector<vector<int>>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& r : roads) {
        next[r[0]].push_back({r[1], r[2]});
        next[r[1]].push_back({r[0], r[2]});
    }
    vector<int> fromA = times(next, a), fromB = times(next, b);
    int best = INT_MAX;
    for (int i = 0; i < n; i++) best = min(best, max(fromA[i], fromB[i]));
    return best == INT_MAX ? -1 : best;
}
`},"path-3":JSON.parse(`{"pseudo":"function cheapest(n, lines)\\n    next = new list\\n    repeat n times\\n        next.add(new list)\\n    for each l in lines\\n        next[l[0]].add([l[1], l[2]])\\n        next[l[1]].add([l[0], l[2]])\\n    cost = new table of 2 by n, all infinity   // cost[voucher used][city]\\n    cost[0][0] = 0\\n    heap = new heap, smallest item[0] on top\\n    heap.add([0, 0, 0])   // price, voucher used, city\\n    while heap is not empty\\n        top = heap.pop()\\n        used = top[1]\\n        city = top[2]\\n        if city == n - 1\\n            return top[0]\\n        if top[0] > cost[used][city]\\n            continue\\n        for each line in next[city]\\n            for now from used to 1\\n                price = top[0] + (floor(line[1] / 2) if now > used else line[1])\\n                if price < cost[now][line[0]]\\n                    cost[now][line[0]] = price\\n                    heap.add([price, now, line[0]])\\n    return -1","java":"import java.util.*;\\n\\nclass Solution {\\n    static long cheapest(int n, int[][] lines) {\\n        List<List<int[]>> next = new ArrayList<>();\\n        for (int i = 0; i < n; i++) next.add(new ArrayList<>());\\n        for (int[] l : lines) {\\n            next.get(l[0]).add(new int[] {l[1], l[2]});\\n            next.get(l[1]).add(new int[] {l[0], l[2]});\\n        }\\n        long[][] cost = new long[2][n];                      // [voucher used][city]\\n        for (long[] row : cost) Arrays.fill(row, Long.MAX_VALUE);\\n        cost[0][0] = 0;\\n        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(x -> x[0]));\\n        heap.offer(new long[] {0, 0, 0});                    // price, voucher used, city\\n        while (!heap.isEmpty()) {\\n            long[] top = heap.poll();\\n            int used = (int) top[1], city = (int) top[2];\\n            if (city == n - 1) return top[0];\\n            if (top[0] > cost[used][city]) continue;\\n            for (int[] line : next.get(city)) {\\n                for (int now = used; now < 2; now++) {\\n                    long price = top[0] + (now > used ? line[1] / 2 : line[1]);\\n                    if (price < cost[now][line[0]]) {\\n                        cost[now][line[0]] = price;\\n                        heap.offer(new long[] {price, now, line[0]});\\n                    }\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n}\\n","python":"from prelude import *\\n\\n\\ndef cheapest(n, lines):\\n    next_ = [[] for _ in range(n)]\\n    for l in lines:\\n        next_[l[0]].append([l[1], l[2]])\\n        next_[l[1]].append([l[0], l[2]])\\n    cost = [[float(\\"inf\\")] * n for _ in range(2)]  # cost[voucher used][city]\\n    cost[0][0] = 0\\n    heap = []\\n    heappush(heap, (0, 0, 0))  # price, voucher used, city\\n    while heap:\\n        top = heappop(heap)\\n        used = top[1]\\n        city = top[2]\\n        if city == n - 1:\\n            return top[0]\\n        if top[0] > cost[used][city]:\\n            continue\\n        for line in next_[city]:\\n            for now in range(used, 2):\\n                price = top[0] + ((line[1] // 2) if now > used else line[1])\\n                if price < cost[now][line[0]]:\\n                    cost[now][line[0]] = price\\n                    heappush(heap, (price, now, line[0]))\\n    return -1\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static long Cheapest(int n, int[][] lines) {\\n        List<List<int[]>> next = new List<List<int[]>>();\\n        for (int i = 0; i < n; i++) next.Add(new List<int[]>());\\n        foreach (int[] l in lines) {\\n            next[l[0]].Add(new int[] {l[1], l[2]});\\n            next[l[1]].Add(new int[] {l[0], l[2]});\\n        }\\n        long[][] cost = Enumerable.Range(0, 2).Select(_ => new long[n]).ToArray();                      // [voucher used][city]\\n        foreach (long[] row in cost) for (int z = 0; z < row.Length; z++) row[z] = long.MaxValue;\\n        cost[0][0] = 0;\\n        Heap heap = new Heap();\\n        heap.Add(0, 0, 0);                    // price, voucher used, city\\n        while (heap.Count > 0) {\\n            long[] top = heap.Pop();\\n            int used = (int) (int) top[1], city = (int) (int) top[2];\\n            if (city == n - 1) return top[0];\\n            if (top[0] > cost[used][city]) continue;\\n            foreach (int[] line in next[city]) {\\n                for (int now = used; now < 2; now++) {\\n                    long price = top[0] + (now > used ? line[1] / 2 : line[1]);\\n                    if (price < cost[now][line[0]]) {\\n                        cost[now][line[0]] = price;\\n                        heap.Add(price, now, line[0]);\\n                    }\\n                }\\n            }\\n        }\\n        return -1;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static long long** grid_long(int rows, int cols) {             // a table filled with 0\\n    long long** a = malloc(rows * sizeof(long long*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));\\n    return a;\\n}\\n\\ntypedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each\\n\\nstatic void rows_add(Rows* list, int a, int b, int c) {\\n    if (list->last == list->room) {\\n        list->room = list->room * 2 + 8;\\n        list->data = realloc(list->data, list->room * sizeof(*list->data));\\n    }\\n    int* row = list->data[list->last++];\\n    row[0] = a; row[1] = b; row[2] = c;\\n}\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nlong long cheapest(int n, int** lines, int linesSize, int* linesColSize) {\\n    Rows* next = calloc(n, sizeof(Rows));\\n    for (int j = 0; j < linesSize; j++) {\\n        int* l = lines[j];\\n        rows_add(&next[l[0]], l[1], l[2], 0);\\n        rows_add(&next[l[1]], l[0], l[2], 0);\\n    }\\n    long long** cost = grid_long(2, n);                      // [voucher used][city]\\n    for (int j = 0; j < 2; j++) {\\n        long long* row = cost[j];\\n        for (int k = 0; k < n; k++) row[k] = LLONG_MAX;\\n    }\\n    cost[0][0] = 0;\\n    Heap heap = {0};\\n    heap_add(&heap, 0, 0, 0);                    // price, voucher used, city\\n    while (heap.size > 0) {\\n        Item top = heap_pop(&heap);\\n        int used = (int) top.a, city = (int) top.b;\\n        if (city == n - 1) return top.key;\\n        if (top.key > cost[used][city]) continue;\\n        for (int j = 0; j < next[city].last; j++) {\\n            int* line = next[city].data[j];\\n            for (int now = used; now < 2; now++) {\\n                long long price = top.key + (now > used ? line[1] / 2 : line[1]);\\n                if (price < cost[now][line[0]]) {\\n                    cost[now][line[0]] = price;\\n                    heap_add(&heap, price, now, line[0]);\\n                }\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n","cpp":"long long cheapest(int n, vector<vector<int>>& lines) {\\n    vector<vector<vector<int>>> next;\\n    for (int i = 0; i < n; i++) next.push_back({});\\n    for (auto& l : lines) {\\n        next[l[0]].push_back({l[1], l[2]});\\n        next[l[1]].push_back({l[0], l[2]});\\n    }\\n    vector<vector<long long>> cost(2, vector<long long>(n));                      // [voucher used][city]\\n    for (auto& row : cost) fill(row.begin(), row.end(), LLONG_MAX);\\n    cost[0][0] = 0;\\n    priority_queue<vector<long long>, vector<vector<long long>>, greater<vector<long long>>> heap;\\n    heap.push({0, 0, 0});                    // price, voucher used, city\\n    while (!heap.empty()) {\\n        vector<long long> top = heap.top();\\n        heap.pop();\\n        int used = (int) top[1], city = (int) top[2];\\n        if (city == n - 1) return top[0];\\n        if (top[0] > cost[used][city]) continue;\\n        for (auto& line : next[city]) {\\n            for (int now = used; now < 2; now++) {\\n                long long price = top[0] + (now > used ? line[1] / 2 : line[1]);\\n                if (price < cost[now][line[0]]) {\\n                    cost[now][line[0]] = price;\\n                    heap.push({price, now, line[0]});\\n                }\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n"}`),"dp1-1":{pseudo:`function climbs(steps, broken)
    bad = new array of steps + 1 times false
    for each b in broken
        bad[b] = true
    before = 0   // ways to stand on step i - 2 and i - 1
    here = 1
    for i from 1 to steps
        ways = 0 if bad[i] else (before + here) % 1000000007
        before = here
        here = ways
    return here`,java:`import java.util.*;

class Solution {
    static int climbs(int steps, int[] broken) {
        boolean[] bad = new boolean[steps + 1];
        for (int b : broken) bad[b] = true;
        int before = 0, here = 1;                            // ways to stand on step i - 2 and i - 1
        for (int i = 1; i <= steps; i++) {
            int ways = bad[i] ? 0 : (before + here) % 1_000_000_007;
            before = here;
            here = ways;
        }
        return here;
    }
}
`,python:`from prelude import *


def climbs(steps, broken):
    bad = [False] * (steps + 1)
    for b in broken:
        bad[b] = True
    before = 0  # ways to stand on step i - 2 and i - 1
    here = 1
    for i in range(1, steps + 1):
        ways = 0 if bad[i] else (before + here) % 1000000007
        before = here
        here = ways
    return here
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Climbs(int steps, int[] broken) {
        bool[] bad = new bool[steps + 1];
        foreach (int b in broken) bad[b] = true;
        int before = 0, here = 1;                            // ways to stand on step i - 2 and i - 1
        for (int i = 1; i <= steps; i++) {
            int ways = bad[i] ? 0 : (before + here) % 1000000007;
            before = here;
            here = ways;
        }
        return here;
    }
}
`,c:`int climbs(int steps, int* broken, int brokenSize) {
    bool* bad = calloc(steps + 1, sizeof(bool));
    for (int j = 0; j < brokenSize; j++) {
        int b = broken[j];
        bad[b] = true;
    }
    int before = 0, here = 1;                            // ways to stand on step i - 2 and i - 1
    for (int i = 1; i <= steps; i++) {
        int ways = bad[i] ? 0 : (before + here) % 1000000007;
        before = here;
        here = ways;
    }
    return here;
}
`,cpp:`int climbs(int steps, vector<int>& broken) {
    vector<bool> bad(steps + 1);
    for (int b : broken) bad[b] = true;
    int before = 0, here = 1;                            // ways to stand on step i - 2 and i - 1
    for (int i = 1; i <= steps; i++) {
        int ways = bad[i] ? 0 : (before + here) % 1000000007;
        before = here;
        here = ways;
    }
    return here;
}
`},"dp1-2":{pseudo:`function bestRaces(prize, rest)
    n = length(prize)
    best = new array of n + 1 times 0
    for i from 1 to n
        race = prize[i - 1] + best[max(0, i - 1 - rest)]
        best[i] = max(best[i - 1], race)
    return best[n]`,java:`import java.util.*;

class Solution {
    static long bestRaces(int[] prize, int rest) {
        int n = prize.length;
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long race = prize[i - 1] + best[Math.max(0, i - 1 - rest)];
            best[i] = Math.max(best[i - 1], race);
        }
        return best[n];
    }
}
`,python:`from prelude import *


def best_races(prize, rest):
    n = len(prize)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        race = prize[i - 1] + best[max(0, i - 1 - rest)]
        best[i] = max(best[i - 1], race)
    return best[n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BestRaces(int[] prize, int rest) {
        int n = prize.Length;
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long race = prize[i - 1] + best[Math.Max(0, i - 1 - rest)];
            best[i] = Math.Max(best[i - 1], race);
        }
        return best[n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

long long bestRaces(int* prize, int prizeSize, int rest) {
    int n = prizeSize;
    long long* best = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long race = prize[i - 1] + best[max(0, i - 1 - rest)];
        best[i] = max(best[i - 1], race);
    }
    return best[n];
}
`,cpp:`long long bestRaces(vector<int>& prize, int rest) {
    int n = (int) prize.size();
    vector<long long> best(n + 1);
    for (int i = 1; i <= n; i++) {
        long long race = prize[i - 1] + best[max(0, i - 1 - rest)];
        best[i] = max(best[i - 1], race);
    }
    return best[n];
}
`},"dp1-3":{pseudo:`function cheapestGroups(height, fee)
    n = length(height)
    best = new array of n + 1 times 0   // best[i] covers the first i people
    for i from 1 to n
        best[i] = infinity
        low = infinity
        high = -infinity
        for j from i - 1 down to 0
            low = min(low, height[j])
            high = max(high, height[j])
            best[i] = min(best[i], best[j] + fee + high - low)
    return best[n]`,java:`import java.util.*;

class Solution {
    static long cheapestGroups(int[] height, int fee) {
        int n = height.length;
        long[] best = new long[n + 1];                       // best[i] covers the first i people
        for (int i = 1; i <= n; i++) {
            best[i] = Long.MAX_VALUE;
            int low = Integer.MAX_VALUE, high = Integer.MIN_VALUE;
            for (int j = i - 1; j >= 0; j--) {
                low = Math.min(low, height[j]);
                high = Math.max(high, height[j]);
                best[i] = Math.min(best[i], best[j] + fee + high - low);
            }
        }
        return best[n];
    }
}
`,python:`from prelude import *


def cheapest_groups(height, fee):
    n = len(height)
    best = [0] * (n + 1)  # best[i] covers the first i people
    for i in range(1, n + 1):
        best[i] = float("inf")
        low = float("inf")
        high = -float("inf")
        for j in range(i - 1, -1, -1):
            low = min(low, height[j])
            high = max(high, height[j])
            best[i] = min(best[i], best[j] + fee + high - low)
    return best[n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CheapestGroups(int[] height, int fee) {
        int n = height.Length;
        long[] best = new long[n + 1];                       // best[i] covers the first i people
        for (int i = 1; i <= n; i++) {
            best[i] = long.MaxValue;
            int low = int.MaxValue, high = int.MinValue;
            for (int j = i - 1; j >= 0; j--) {
                low = Math.Min(low, height[j]);
                high = Math.Max(high, height[j]);
                best[i] = Math.Min(best[i], best[j] + fee + high - low);
            }
        }
        return best[n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

long long cheapestGroups(int* height, int heightSize, int fee) {
    int n = heightSize;
    long long* best = calloc(n + 1, sizeof(long long));                       // best[i] covers the first i people
    for (int i = 1; i <= n; i++) {
        best[i] = LLONG_MAX;
        int low = INT_MAX, high = INT_MIN;
        for (int j = i - 1; j >= 0; j--) {
            low = min(low, height[j]);
            high = max(high, height[j]);
            best[i] = min(best[i], best[j] + fee + high - low);
        }
    }
    return best[n];
}
`,cpp:`long long cheapestGroups(vector<int>& height, int fee) {
    int n = (int) height.size();
    vector<long long> best(n + 1);                       // best[i] covers the first i people
    for (int i = 1; i <= n; i++) {
        best[i] = LLONG_MAX;
        int low = INT_MAX, high = INT_MIN;
        for (int j = i - 1; j >= 0; j--) {
            low = min(low, height[j]);
            high = max(high, height[j]);
            best[i] = min(best[i], best[j] + fee + high - low);
        }
    }
    return best[n];
}
`},"dp2-1":{pseudo:`function slide(points)
    cols = length(points[0])
    best = copy of points[0]
    for r from 1 to length(points) - 1
        now = new array of cols times 0
        for c from 0 to cols - 1
            left = best[c - 1] if c > 0 else -infinity
            right = best[c + 1] if c < cols - 1 else -infinity
            now[c] = points[r][c] + max(left, right)
        best = now
    return max(best)`,java:`import java.util.*;

class Solution {
    static int slide(int[][] points) {
        int cols = points[0].length;
        int[] best = points[0].clone();
        for (int r = 1; r < points.length; r++) {
            int[] now = new int[cols];
            for (int c = 0; c < cols; c++) {
                int left = c > 0 ? best[c - 1] : Integer.MIN_VALUE;
                int right = c < cols - 1 ? best[c + 1] : Integer.MIN_VALUE;
                now[c] = points[r][c] + Math.max(left, right);
            }
            best = now;
        }
        return Arrays.stream(best).max().getAsInt();
    }
}
`,python:`from prelude import *


def slide(points):
    cols = len(points[0])
    best = points[0][:]
    for r in range(1, len(points)):
        now = [0] * cols
        for c in range(cols):
            left = best[c - 1] if c > 0 else -float("inf")
            right = best[c + 1] if c < cols - 1 else -float("inf")
            now[c] = points[r][c] + max(left, right)
        best = now
    return max(best)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Slide(int[][] points) {
        int cols = points[0].Length;
        int[] best = (int[]) points[0].Clone();
        for (int r = 1; r < points.Length; r++) {
            int[] now = new int[cols];
            for (int c = 0; c < cols; c++) {
                int left = c > 0 ? best[c - 1] : int.MinValue;
                int right = c < cols - 1 ? best[c + 1] : int.MinValue;
                now[c] = points[r][c] + Math.Max(left, right);
            }
            best = now;
        }
        return best.Max();
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int slide(int** points, int pointsSize, int* pointsColSize) {
    int cols = pointsColSize[0];
    int* best = malloc(pointsColSize[0] * sizeof(int));
    memcpy(best, points[0], pointsColSize[0] * sizeof(int));
    for (int r = 1; r < pointsSize; r++) {
        int* now = calloc(cols, sizeof(int));
        for (int c = 0; c < cols; c++) {
            int left = c > 0 ? best[c - 1] : INT_MIN;
            int right = c < cols - 1 ? best[c + 1] : INT_MIN;
            now[c] = points[r][c] + max(left, right);
        }
        best = now;
    }
    int top = best[0];
    for (int c = 1; c < cols; c++) top = max(top, best[c]);
    return top;
}
`,cpp:`int slide(vector<vector<int>>& points) {
    int cols = (int) points[0].size();
    vector<int> best = points[0];
    for (int r = 1; r < (int) points.size(); r++) {
        vector<int> now(cols);
        for (int c = 0; c < cols; c++) {
            int left = c > 0 ? best[c - 1] : INT_MIN;
            int right = c < cols - 1 ? best[c + 1] : INT_MIN;
            now[c] = points[r][c] + max(left, right);
        }
        best = now;
    }
    return *max_element(best.begin(), best.end());
}
`},"dp2-2":{pseudo:`function inStep(a, b, d)
    m = length(a)
    n = length(b)
    dp = new array of n + 1 times 0
    for i from 1 to m
        diagonal = 0   // dp[i - 1][j - 1]
        for j from 1 to n
            above = dp[j]
            dp[j] = max(above, dp[j - 1])
            if a[i - 1] == b[j - 1] and abs(i - j) <= d
                dp[j] = max(dp[j], diagonal + 1)
            diagonal = above
    return dp[n]`,java:`import java.util.*;

class Solution {
    static int inStep(String a, String b, int d) {
        int m = a.length(), n = b.length();
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int diagonal = 0;                                // dp[i - 1][j - 1]
            for (int j = 1; j <= n; j++) {
                int above = dp[j];
                dp[j] = Math.max(above, dp[j - 1]);
                if (a.charAt(i - 1) == b.charAt(j - 1) && Math.abs(i - j) <= d) dp[j] = Math.max(dp[j], diagonal + 1);
                diagonal = above;
            }
        }
        return dp[n];
    }
}
`,python:`from prelude import *


def in_step(a, b, d):
    m = len(a)
    n = len(b)
    dp = [0] * (n + 1)
    for i in range(1, m + 1):
        diagonal = 0  # dp[i - 1][j - 1]
        for j in range(1, n + 1):
            above = dp[j]
            dp[j] = max(above, dp[j - 1])
            if a[i - 1] == b[j - 1] and abs(i - j) <= d:
                dp[j] = max(dp[j], diagonal + 1)
            diagonal = above
    return dp[n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int InStep(string a, string b, int d) {
        int m = a.Length, n = b.Length;
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int diagonal = 0;                                // dp[i - 1][j - 1]
            for (int j = 1; j <= n; j++) {
                int above = dp[j];
                dp[j] = Math.Max(above, dp[j - 1]);
                if (a[i - 1] == b[j - 1] && Math.Abs(i - j) <= d) dp[j] = Math.Max(dp[j], diagonal + 1);
                diagonal = above;
            }
        }
        return dp[n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int inStep(char* a, char* b, int d) {
    int m = (int) strlen(a), n = (int) strlen(b);
    int* dp = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= m; i++) {
        int diagonal = 0;                                // dp[i - 1][j - 1]
        for (int j = 1; j <= n; j++) {
            int above = dp[j];
            dp[j] = max(above, dp[j - 1]);
            if (a[i - 1] == b[j - 1] && abs(i - j) <= d) dp[j] = max(dp[j], diagonal + 1);
            diagonal = above;
        }
    }
    return dp[n];
}
`,cpp:`int inStep(string a, string b, int d) {
    int m = (int) a.size(), n = (int) b.size();
    vector<int> dp(n + 1);
    for (int i = 1; i <= m; i++) {
        int diagonal = 0;                                // dp[i - 1][j - 1]
        for (int j = 1; j <= n; j++) {
            int above = dp[j];
            dp[j] = max(above, dp[j - 1]);
            if (a[i - 1] == b[j - 1] && abs(i - j) <= d) dp[j] = max(dp[j], diagonal + 1);
            diagonal = above;
        }
    }
    return dp[n];
}
`},"dp2-3":{pseudo:`function mirror(word, cost)
    n = length(word)
    dp = new table of n + 1 by n + 1, all 0   // dp[i][j] is the cost for positions i to j - 1
    for i from n - 1 down to 0
        for j from i + 2 to n
            dp[i][j] = min(cost[i] + dp[i + 1][j], cost[j - 1] + dp[i][j - 1])
            if word[i] == word[j - 1]
                dp[i][j] = min(dp[i][j], dp[i + 1][j - 1])
    return dp[0][n]`,java:`import java.util.*;

class Solution {
    static long mirror(String word, int[] cost) {
        int n = word.length();
        long[][] dp = new long[n + 1][n + 1];                // dp[i][j] is the cost for positions i to j - 1
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 2; j <= n; j++) {
                dp[i][j] = Math.min(cost[i] + dp[i + 1][j], cost[j - 1] + dp[i][j - 1]);
                if (word.charAt(i) == word.charAt(j - 1)) dp[i][j] = Math.min(dp[i][j], dp[i + 1][j - 1]);
            }
        }
        return dp[0][n];
    }
}
`,python:`from prelude import *


def mirror(word, cost):
    n = len(word)
    dp = [[0] * (n + 1) for _ in range(n + 1)]  # dp[i][j] is the cost for positions i to j - 1
    for i in range(n - 1, -1, -1):
        for j in range(i + 2, n + 1):
            dp[i][j] = min(cost[i] + dp[i + 1][j], cost[j - 1] + dp[i][j - 1])
            if word[i] == word[j - 1]:
                dp[i][j] = min(dp[i][j], dp[i + 1][j - 1])
    return dp[0][n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Mirror(string word, int[] cost) {
        int n = word.Length;
        long[][] dp = Enumerable.Range(0, n + 1).Select(_ => new long[n + 1]).ToArray();                // dp[i][j] is the cost for positions i to j - 1
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 2; j <= n; j++) {
                dp[i][j] = Math.Min(cost[i] + dp[i + 1][j], cost[j - 1] + dp[i][j - 1]);
                if (word[i] == word[j - 1]) dp[i][j] = Math.Min(dp[i][j], dp[i + 1][j - 1]);
            }
        }
        return dp[0][n];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long** grid_long(int rows, int cols) {             // a table filled with 0
    long long** a = malloc(rows * sizeof(long long*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));
    return a;
}

long long mirror(char* word, int* cost, int costSize) {
    int n = (int) strlen(word);
    long long** dp = grid_long(n + 1, n + 1);                // dp[i][j] is the cost for positions i to j - 1
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i + 2; j <= n; j++) {
            dp[i][j] = min(cost[i] + dp[i + 1][j], cost[j - 1] + dp[i][j - 1]);
            if (word[i] == word[j - 1]) dp[i][j] = min(dp[i][j], dp[i + 1][j - 1]);
        }
    }
    return dp[0][n];
}
`,cpp:`long long mirror(string word, vector<int>& cost) {
    int n = (int) word.size();
    vector<vector<long long>> dp(n + 1, vector<long long>(n + 1));                // dp[i][j] is the cost for positions i to j - 1
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i + 2; j <= n; j++) {
            dp[i][j] = min(cost[i] + dp[i + 1][j], cost[j - 1] + dp[i][j - 1]);
            if (word[i] == word[j - 1]) dp[i][j] = min(dp[i][j], dp[i + 1][j - 1]);
        }
    }
    return dp[0][n];
}
`},"bits-1":{pseudo:`function flips(now, wanted)
    total = 0
    for i from 0 to length(now) - 1
        x = now[i] XOR wanted[i]
        while x != 0
            total = total + 1
            x = x AND (x - 1)
    return total`,java:`import java.util.*;

class Solution {
    static int flips(int[] now, int[] wanted) {
        int total = 0;
        for (int i = 0; i < now.length; i++) {
            for (int x = now[i] ^ wanted[i]; x != 0; x &= x - 1) total++;
        }
        return total;
    }
}
`,python:`from prelude import *


def flips(now, wanted):
    total = 0
    for i in range(len(now)):
        x = now[i] ^ wanted[i]
        while x != 0:
            total += 1
            x = x & (x - 1)
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Flips(int[] now, int[] wanted) {
        int total = 0;
        for (int i = 0; i < now.Length; i++) {
            for (int x = now[i] ^ wanted[i]; x != 0; x &= x - 1) total++;
        }
        return total;
    }
}
`,c:`int flips(int* now, int nowSize, int* wanted, int wantedSize) {
    int total = 0;
    for (int i = 0; i < nowSize; i++) {
        for (int x = now[i] ^ wanted[i]; x != 0; x &= x - 1) total++;
    }
    return total;
}
`,cpp:`int flips(vector<int>& now, vector<int>& wanted) {
    int total = 0;
    for (int i = 0; i < (int) now.size(); i++) {
        for (int x = now[i] ^ wanted[i]; x != 0; x &= x - 1) total++;
    }
    return total;
}
`},"bits-2":{pseudo:`function bestPair(skills)
    best = 0
    for b from 29 down to 0
        goal = best with bit b on
        people = 0
        for each s in skills
            if (s AND goal) == goal
                people = people + 1
        if people >= 2
            best = goal
    return best`,java:`import java.util.*;

class Solution {
    static int bestPair(int[] skills) {
        int best = 0;
        for (int b = 29; b >= 0; b--) {
            int goal = best | 1 << b, people = 0;
            for (int s : skills) if ((s & goal) == goal) people++;
            if (people >= 2) best = goal;
        }
        return best;
    }
}
`,python:`from prelude import *


def best_pair(skills):
    best = 0
    for b in range(29, -1, -1):
        goal = (best | 1 << b)
        people = 0
        for s in skills:
            if (s & goal) == goal:
                people += 1
        if people >= 2:
            best = goal
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestPair(int[] skills) {
        int best = 0;
        for (int b = 29; b >= 0; b--) {
            int goal = best | 1 << b, people = 0;
            foreach (int s in skills) if ((s & goal) == goal) people++;
            if (people >= 2) best = goal;
        }
        return best;
    }
}
`,c:`int bestPair(int* skills, int skillsSize) {
    int best = 0;
    for (int b = 29; b >= 0; b--) {
        int goal = best | 1 << b, people = 0;
        for (int i = 0; i < skillsSize; i++) {
            int s = skills[i];
            if ((s & goal) == goal) people++;
        }
        if (people >= 2) best = goal;
    }
    return best;
}
`,cpp:`int bestPair(vector<int>& skills) {
    int best = 0;
    for (int b = 29; b >= 0; b--) {
        int goal = best | 1 << b, people = 0;
        for (int s : skills) if ((s & goal) == goal) people++;
        if (people >= 2) best = goal;
    }
    return best;
}
`},"bits-3":{pseudo:`function cheapestSet(tools, box, price)
    all = 2^tools - 1
    cost = new array of all + 1 times infinity
    cost[0] = 0
    for i from 0 to length(box) - 1
        for chosen from all down to 0
            if cost[chosen] == infinity
                continue
            bigger = chosen OR box[i]
            cost[bigger] = min(cost[bigger], cost[chosen] + price[i])
    return -1 if cost[all] == infinity else cost[all]`,java:`import java.util.*;

class Solution {
    static int cheapestSet(int tools, int[] box, int[] price) {
        int all = (1 << tools) - 1, none = Integer.MAX_VALUE;
        int[] cost = new int[all + 1];
        Arrays.fill(cost, none);
        cost[0] = 0;
        for (int i = 0; i < box.length; i++) {
            for (int set = all; set >= 0; set--) {
                if (cost[set] == none) continue;
                int bigger = set | box[i];
                cost[bigger] = Math.min(cost[bigger], cost[set] + price[i]);
            }
        }
        return cost[all] == none ? -1 : cost[all];
    }
}
`,python:`from prelude import *


def cheapest_set(tools, box, price):
    all_ = 2**tools - 1
    cost = [float("inf")] * (all_ + 1)
    cost[0] = 0
    for i in range(len(box)):
        for chosen in range(all_, -1, -1):
            if cost[chosen] == float("inf"):
                continue
            bigger = chosen | box[i]
            cost[bigger] = min(cost[bigger], cost[chosen] + price[i])
    return -1 if cost[all_] == float("inf") else cost[all_]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CheapestSet(int tools, int[] box, int[] price) {
        int all = (1 << tools) - 1, none = int.MaxValue;
        int[] cost = new int[all + 1];
        for (int z = 0; z < cost.Length; z++) cost[z] = none;
        cost[0] = 0;
        for (int i = 0; i < box.Length; i++) {
            for (int set = all; set >= 0; set--) {
                if (cost[set] == none) continue;
                int bigger = set | box[i];
                cost[bigger] = Math.Min(cost[bigger], cost[set] + price[i]);
            }
        }
        return cost[all] == none ? -1 : cost[all];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int cheapestSet(int tools, int* box, int boxSize, int* price, int priceSize) {
    int all = (1 << tools) - 1, none = INT_MAX;
    int* cost = calloc(all + 1, sizeof(int));
    for (int j = 0; j < all + 1; j++) cost[j] = none;
    cost[0] = 0;
    for (int i = 0; i < boxSize; i++) {
        for (int set = all; set >= 0; set--) {
            if (cost[set] == none) continue;
            int bigger = set | box[i];
            cost[bigger] = min(cost[bigger], cost[set] + price[i]);
        }
    }
    return cost[all] == none ? -1 : cost[all];
}
`,cpp:`int cheapestSet(int tools, vector<int>& box, vector<int>& price) {
    int all = (1 << tools) - 1, none = INT_MAX;
    vector<int> cost(all + 1);
    fill(cost.begin(), cost.end(), none);
    cost[0] = 0;
    for (int i = 0; i < (int) box.size(); i++) {
        for (int set = all; set >= 0; set--) {
            if (cost[set] == none) continue;
            int bigger = set | box[i];
            cost[bigger] = min(cost[bigger], cost[set] + price[i]);
        }
    }
    return cost[all] == none ? -1 : cost[all];
}
`},"matrix-1":{pseudo:`function ringSum(seats, ring)
    bottom = length(seats) - 1 - ring
    right = length(seats[0]) - 1 - ring
    sum = 0
    for c from ring to right
        sum = sum + seats[ring][c]
        if bottom > ring
            sum = sum + seats[bottom][c]
    for r from ring + 1 to bottom - 1
        sum = sum + seats[r][ring]
        if right > ring
            sum = sum + seats[r][right]
    return sum`,java:`import java.util.*;

class Solution {
    static long ringSum(int[][] seats, int ring) {
        int bottom = seats.length - 1 - ring, right = seats[0].length - 1 - ring;
        long sum = 0;
        for (int c = ring; c <= right; c++) {
            sum += seats[ring][c];
            if (bottom > ring) sum += seats[bottom][c];
        }
        for (int r = ring + 1; r < bottom; r++) {
            sum += seats[r][ring];
            if (right > ring) sum += seats[r][right];
        }
        return sum;
    }
}
`,python:`from prelude import *


def ring_sum(seats, ring):
    bottom = len(seats) - 1 - ring
    right = len(seats[0]) - 1 - ring
    total = 0
    for c in range(ring, right + 1):
        total += seats[ring][c]
        if bottom > ring:
            total += seats[bottom][c]
    for r in range(ring + 1, bottom):
        total += seats[r][ring]
        if right > ring:
            total += seats[r][right]
    return total
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long RingSum(int[][] seats, int ring) {
        int bottom = seats.Length - 1 - ring, right = seats[0].Length - 1 - ring;
        long sum = 0;
        for (int c = ring; c <= right; c++) {
            sum += seats[ring][c];
            if (bottom > ring) sum += seats[bottom][c];
        }
        for (int r = ring + 1; r < bottom; r++) {
            sum += seats[r][ring];
            if (right > ring) sum += seats[r][right];
        }
        return sum;
    }
}
`,c:`long long ringSum(int** seats, int seatsSize, int* seatsColSize, int ring) {
    int bottom = seatsSize - 1 - ring, right = seatsColSize[0] - 1 - ring;
    long long sum = 0;
    for (int c = ring; c <= right; c++) {
        sum += seats[ring][c];
        if (bottom > ring) sum += seats[bottom][c];
    }
    for (int r = ring + 1; r < bottom; r++) {
        sum += seats[r][ring];
        if (right > ring) sum += seats[r][right];
    }
    return sum;
}
`,cpp:`long long ringSum(vector<vector<int>>& seats, int ring) {
    int bottom = (int) seats.size() - 1 - ring, right = (int) seats[0].size() - 1 - ring;
    long long sum = 0;
    for (int c = ring; c <= right; c++) {
        sum += seats[ring][c];
        if (bottom > ring) sum += seats[bottom][c];
    }
    for (int r = ring + 1; r < bottom; r++) {
        sum += seats[r][ring];
        if (right > ring) sum += seats[r][right];
    }
    return sum;
}
`},"matrix-2":{pseudo:`function thickest(rows, cols, posters)
    d = new table of rows + 1 by cols + 1, all 0
    for each p in posters
        d[p[0]][p[1]] = d[p[0]][p[1]] + 1
        d[p[0]][p[3] + 1] = d[p[0]][p[3] + 1] - 1
        d[p[2] + 1][p[1]] = d[p[2] + 1][p[1]] - 1
        d[p[2] + 1][p[3] + 1] = d[p[2] + 1][p[3] + 1] + 1
    most = 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            if r > 0
                d[r][c] = d[r][c] + d[r - 1][c]
            if c > 0
                d[r][c] = d[r][c] + d[r][c - 1]
            if r > 0 and c > 0
                d[r][c] = d[r][c] - d[r - 1][c - 1]
            most = max(most, d[r][c])
    return most`,java:`import java.util.*;

class Solution {
    static int thickest(int rows, int cols, int[][] posters) {
        int[][] d = new int[rows + 1][cols + 1];
        for (int[] p : posters) {
            d[p[0]][p[1]]++;
            d[p[0]][p[3] + 1]--;
            d[p[2] + 1][p[1]]--;
            d[p[2] + 1][p[3] + 1]++;
        }
        int most = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r > 0) d[r][c] += d[r - 1][c];
                if (c > 0) d[r][c] += d[r][c - 1];
                if (r > 0 && c > 0) d[r][c] -= d[r - 1][c - 1];
                most = Math.max(most, d[r][c]);
            }
        }
        return most;
    }
}
`,python:`from prelude import *


def thickest(rows, cols, posters):
    d = [[0] * (cols + 1) for _ in range(rows + 1)]
    for p in posters:
        d[p[0]][p[1]] += 1
        d[p[0]][p[3] + 1] -= 1
        d[p[2] + 1][p[1]] -= 1
        d[p[2] + 1][p[3] + 1] += 1
    most = 0
    for r in range(rows):
        for c in range(cols):
            if r > 0:
                d[r][c] += d[r - 1][c]
            if c > 0:
                d[r][c] += d[r][c - 1]
            if r > 0 and c > 0:
                d[r][c] -= d[r - 1][c - 1]
            most = max(most, d[r][c])
    return most
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Thickest(int rows, int cols, int[][] posters) {
        int[][] d = Enumerable.Range(0, rows + 1).Select(_ => new int[cols + 1]).ToArray();
        foreach (int[] p in posters) {
            d[p[0]][p[1]]++;
            d[p[0]][p[3] + 1]--;
            d[p[2] + 1][p[1]]--;
            d[p[2] + 1][p[3] + 1]++;
        }
        int most = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r > 0) d[r][c] += d[r - 1][c];
                if (c > 0) d[r][c] += d[r][c - 1];
                if (r > 0 && c > 0) d[r][c] -= d[r - 1][c - 1];
                most = Math.Max(most, d[r][c]);
            }
        }
        return most;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int thickest(int rows, int cols, int** posters, int postersSize, int* postersColSize) {
    int** d = grid_int(rows + 1, cols + 1);
    for (int i = 0; i < postersSize; i++) {
        int* p = posters[i];
        d[p[0]][p[1]]++;
        d[p[0]][p[3] + 1]--;
        d[p[2] + 1][p[1]]--;
        d[p[2] + 1][p[3] + 1]++;
    }
    int most = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r > 0) d[r][c] += d[r - 1][c];
            if (c > 0) d[r][c] += d[r][c - 1];
            if (r > 0 && c > 0) d[r][c] -= d[r - 1][c - 1];
            most = max(most, d[r][c]);
        }
    }
    return most;
}
`,cpp:`int thickest(int rows, int cols, vector<vector<int>>& posters) {
    vector<vector<int>> d(rows + 1, vector<int>(cols + 1));
    for (auto& p : posters) {
        d[p[0]][p[1]]++;
        d[p[0]][p[3] + 1]--;
        d[p[2] + 1][p[1]]--;
        d[p[2] + 1][p[3] + 1]++;
    }
    int most = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r > 0) d[r][c] += d[r - 1][c];
            if (c > 0) d[r][c] += d[r][c - 1];
            if (r > 0 && c > 0) d[r][c] -= d[r - 1][c - 1];
            most = max(most, d[r][c]);
        }
    }
    return most;
}
`},"matrix-3":{pseudo:`function largestSquare(price, budget)
    rows = length(price)
    cols = length(price[0])
    k = 0
    sum = new table of rows + 1 by cols + 1, all 0
    for r from 1 to rows
        for c from 1 to cols
            sum[r][c] = price[r - 1][c - 1] + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1]
            // (r, c) is the bottom right corner of the square
            while k < min(r, c) and square(sum, r, c, k + 1) <= budget
                k = k + 1
    return k

function square(sum, r, c, k)
    return sum[r][c] - sum[r - k][c] - sum[r][c - k] + sum[r - k][c - k]`,java:`import java.util.*;

class Solution {
    static int largestSquare(int[][] price, long budget) {
        int rows = price.length, cols = price[0].length, k = 0;
        long[][] sum = new long[rows + 1][cols + 1];
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                sum[r][c] = price[r - 1][c - 1] + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
                // (r, c) is the bottom right corner of the square
                while (k < Math.min(r, c) && square(sum, r, c, k + 1) <= budget) k++;
            }
        }
        return k;
    }
    static long square(long[][] sum, int r, int c, int k) {
        return sum[r][c] - sum[r - k][c] - sum[r][c - k] + sum[r - k][c - k];
    }
}
`,python:`from prelude import *


def largest_square(price, budget):
    rows = len(price)
    cols = len(price[0])
    k = 0
    total = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            total[r][c] = price[r - 1][c - 1] + total[r - 1][c] + total[r][c - 1] - total[r - 1][c - 1]
# (r, c) is the bottom right corner of the square
            while k < min(r, c) and square(total, r, c, k + 1) <= budget:
                k += 1
    return k


def square(total, r, c, k):
    return total[r][c] - total[r - k][c] - total[r][c - k] + total[r - k][c - k]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LargestSquare(int[][] price, long budget) {
        int rows = price.Length, cols = price[0].Length, k = 0;
        long[][] sum = Enumerable.Range(0, rows + 1).Select(_ => new long[cols + 1]).ToArray();
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= cols; c++) {
                sum[r][c] = price[r - 1][c - 1] + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
                // (r, c) is the bottom right corner of the square
                while (k < Math.Min(r, c) && Square(sum, r, c, k + 1) <= budget) k++;
            }
        }
        return k;
    }

    static long Square(long[][] sum, int r, int c, int k) {
        return sum[r][c] - sum[r - k][c] - sum[r][c - k] + sum[r - k][c - k];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long** grid_long(int rows, int cols) {             // a table filled with 0
    long long** a = malloc(rows * sizeof(long long*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(long long));
    return a;
}

static long long square(long long** sum, int r, int c, int k) {
    return sum[r][c] - sum[r - k][c] - sum[r][c - k] + sum[r - k][c - k];
}

int largestSquare(int** price, int priceSize, int* priceColSize, long long budget) {
    int rows = priceSize, cols = priceColSize[0], k = 0;
    long long** sum = grid_long(rows + 1, cols + 1);
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            sum[r][c] = price[r - 1][c - 1] + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
            // (r, c) is the bottom right corner of the square
            while (k < min(r, c) && square(sum, r, c, k + 1) <= budget) k++;
        }
    }
    return k;
}
`,cpp:`long long square(vector<vector<long long>>& sum, int r, int c, int k) {
    return sum[r][c] - sum[r - k][c] - sum[r][c - k] + sum[r - k][c - k];
}

int largestSquare(vector<vector<int>>& price, long long budget) {
    int rows = (int) price.size(), cols = (int) price[0].size(), k = 0;
    vector<vector<long long>> sum(rows + 1, vector<long long>(cols + 1));
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= cols; c++) {
            sum[r][c] = price[r - 1][c - 1] + sum[r - 1][c] + sum[r][c - 1] - sum[r - 1][c - 1];
            // (r, c) is the bottom right corner of the square
            while (k < min(r, c) && square(sum, r, c, k + 1) <= budget) k++;
        }
    }
    return k;
}
`},"math-1":{pseudo:`function teams(children)
    size = 0
    total = 0
    for each c in children
        size = gcd(size, c)
    for each c in children
        total = total + floor(c / size)
    return total

function gcd(a, b)
    return a if b == 0 else gcd(b, a % b)`,java:`import java.util.*;

class Solution {
    static int teams(int[] children) {
        int size = 0, total = 0;
        for (int c : children) size = gcd(size, c);
        for (int c : children) total += c / size;
        return total;
    }
    static int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}
`,python:`from prelude import *


def teams(children):
    size = 0
    total = 0
    for c in children:
        size = gcd(size, c)
    for c in children:
        total += c // size
    return total


def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Teams(int[] children) {
        int size = 0, total = 0;
        foreach (int c in children) size = Gcd(size, c);
        foreach (int c in children) total += c / size;
        return total;
    }

    static int Gcd(int a, int b) {
        return b == 0 ? a : Gcd(b, a % b);
    }
}
`,c:`static int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}

int teams(int* children, int childrenSize) {
    int size = 0, total = 0;
    for (int i = 0; i < childrenSize; i++) {
        int c = children[i];
        size = gcd(size, c);
    }
    for (int i = 0; i < childrenSize; i++) {
        int c = children[i];
        total += c / size;
    }
    return total;
}
`,cpp:`int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}

int teams(vector<int>& children) {
    int size = 0, total = 0;
    for (int c : children) size = gcd(size, c);
    for (int c : children) total += c / size;
    return total;
}
`},"math-2":{pseudo:`function rings(n, a, b, c)
    return either(n, a, b) - either(n, lcm(a, c), lcm(b, c))

// Numbers from 1 to n that are divisible by a or by b.
function either(n, a, b)
    return floor(n / a) + floor(n / b) - floor(n / lcm(a, b))

function lcm(a, b)
    return floor(a / gcd(a, b)) * b

function gcd(a, b)
    return a if b == 0 else gcd(b, a % b)`,java:`import java.util.*;

class Solution {
    static long rings(long n, int a, int b, int c) {
        return either(n, a, b) - either(n, lcm(a, c), lcm(b, c));
    }
    /** Numbers from 1 to n that are divisible by a or by b. */
    static long either(long n, long a, long b) {
        return n / a + n / b - n / lcm(a, b);
    }
    static long lcm(long a, long b) {
        return a / gcd(a, b) * b;
    }
    static long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}
`,python:`from prelude import *


def rings(n, a, b, c):
    return either(n, a, b) - either(n, lcm(a, c), lcm(b, c))


# Numbers from 1 to n that are divisible by a or by b.
def either(n, a, b):
    return (n // a) + (n // b) - (n // lcm(a, b))


def lcm(a, b):
    return (a // gcd(a, b)) * b


def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Rings(long n, int a, int b, int c) {
        return Either(n, a, b) - Either(n, Lcm(a, c), Lcm(b, c));
    }

    // Numbers from 1 to n that are divisible by a or by b.
    static long Either(long n, long a, long b) {
        return n / a + n / b - n / Lcm(a, b);
    }

    static long Lcm(long a, long b) {
        return a / Gcd(a, b) * b;
    }

    static long Gcd(long a, long b) {
        return b == 0 ? a : Gcd(b, a % b);
    }
}
`,c:`static long long gcd(long long a, long long b) {
    return b == 0 ? a : gcd(b, a % b);
}

static long long lcm(long long a, long long b) {
    return a / gcd(a, b) * b;
}

// Numbers from 1 to n that are divisible by a or by b.
static long long either(long long n, long long a, long long b) {
    return n / a + n / b - n / lcm(a, b);
}

long long rings(long long n, int a, int b, int c) {
    return either(n, a, b) - either(n, lcm(a, c), lcm(b, c));
}
`,cpp:`long long divisor(long long a, long long b) {
    return b == 0 ? a : divisor(b, a % b);
}

long long multiple(long long a, long long b) {
    return a / divisor(a, b) * b;
}

// Numbers from 1 to n that are divisible by a or by b.
long long either(long long n, long long a, long long b) {
    return n / a + n / b - n / multiple(a, b);
}

long long rings(long long n, int a, int b, int c) {
    return either(n, a, b) - either(n, multiple(a, c), multiple(b, c));
}
`},"math-3":{pseudo:`function squarePairs(tile)
    seen = new map
    pairs = 0
    for each t in tile
        seen[core(t)] = (seen[core(t)] or 0) + 1
        pairs = pairs + seen[core(t)] - 1
    return pairs

// Removes all square factors from x.
function core(x)
    result = 1
    p = 2
    while p * p <= x
        odd = false
        while x % p == 0
            x = floor(x / p)
            odd = not odd
        if odd
            result = result * p
        p = p + 1
    return result * x   // what is left of x is 1 or a prime`,java:`import java.util.*;

class Solution {
    static long squarePairs(int[] tile) {
        Map<Integer, Integer> seen = new HashMap<>();
        long pairs = 0;
        for (int t : tile) pairs += seen.merge(core(t), 1, Integer::sum) - 1;
        return pairs;
    }
    /** Removes all square factors from x. */
    static int core(int x) {
        int core = 1;
        for (int p = 2; p * p <= x; p++) {
            boolean odd = false;
            while (x % p == 0) {
                x /= p;
                odd = !odd;
            }
            if (odd) core *= p;
        }
        return core * x;                                     // what is left of x is 1 or a prime
    }
}
`,python:`from prelude import *


def square_pairs(tile):
    seen = {}
    pairs = 0
    for t in tile:
        seen[core(t)] = seen.get(core(t), 0) + 1
        pairs += seen[core(t)] - 1
    return pairs


# Removes all square factors from x.
def core(x):
    result = 1
    p = 2
    while p * p <= x:
        odd = False
        while x % p == 0:
            x = x // p
            odd = not odd
        if odd:
            result *= p
        p += 1
    return result * x  # what is left of x is 1 or a prime
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SquarePairs(int[] tile) {
        Dictionary<int, int> seen = new Dictionary<int, int>();
        long pairs = 0;
        foreach (int t in tile) pairs += (seen[Core(t)] = Get(seen, Core(t)) + 1) - 1;
        return pairs;
    }

    // Removes all square factors from x.
    static int Core(int x) {
        int core = 1;
        for (int p = 2; p * p <= x; p++) {
            bool odd = false;
            while (x % p == 0) {
                x /= p;
                odd = !odd;
            }
            if (odd) core *= p;
        }
        return core * x;                                     // what is left of x is 1 or a prime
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
static long long map_add(Map* m, long long key, int change) {    // returns the new value
    long long value = map_get(m, key) + change;
    map_put(m, key, value);
    return value;
}

// Removes all square factors from x.
static int core(int x) {
    int core = 1;
    for (int p = 2; p * p <= x; p++) {
        bool odd = false;
        while (x % p == 0) {
            x /= p;
            odd = !odd;
        }
        if (odd) core *= p;
    }
    return core * x;                                     // what is left of x is 1 or a prime
}

long long squarePairs(int* tile, int tileSize) {
    Map seen = {0};
    long long pairs = 0;
    for (int i = 0; i < tileSize; i++) {
        int t = tile[i];
        pairs += map_add(&seen, core(t), 1) - 1;
    }
    return pairs;
}
`,cpp:`// Removes all square factors from x.
int core(int x) {
    int core = 1;
    for (int p = 2; p * p <= x; p++) {
        bool odd = false;
        while (x % p == 0) {
            x /= p;
            odd = !odd;
        }
        if (odd) core *= p;
    }
    return core * x;                                     // what is left of x is 1 or a prime
}

long long squarePairs(vector<int>& tile) {
    unordered_map<int, int> seen;
    long long pairs = 0;
    for (int t : tile) pairs += ++seen[core(t)] - 1;
    return pairs;
}
`},"string-1":{pseudo:`function turned(a, b)
    n = length(b)
    fail = new array of n times 0
    k = 0
    for i from 1 to n - 1
        while k > 0 and b[i] != b[k]
            k = fail[k - 1]
        if b[i] == b[k]
            k = k + 1
        fail[i] = k
    k = 0
    for i from 0 to 2 * n - 2
        c = a[i % n]
        while k > 0 and c != b[k]
            k = fail[k - 1]
        if c == b[k]
            k = k + 1
        if k == n
            return i - n + 1
    return -1`,java:`import java.util.*;

class Solution {
    static int turned(String a, String b) {
        int n = b.length();
        int[] fail = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && b.charAt(i) != b.charAt(k)) k = fail[k - 1];
            if (b.charAt(i) == b.charAt(k)) k++;
            fail[i] = k;
        }
        for (int i = 0, k = 0; i < 2 * n - 1; i++) {
            char c = a.charAt(i % n);
            while (k > 0 && c != b.charAt(k)) k = fail[k - 1];
            if (c == b.charAt(k)) k++;
            if (k == n) return i - n + 1;
        }
        return -1;
    }
}
`,python:`from prelude import *


def turned(a, b):
    n = len(b)
    fail = [0] * n
    k = 0
    for i in range(1, n):
        while k > 0 and b[i] != b[k]:
            k = fail[k - 1]
        if b[i] == b[k]:
            k += 1
        fail[i] = k
    k = 0
    for i in range(2 * n - 1):
        c = a[i % n]
        while k > 0 and c != b[k]:
            k = fail[k - 1]
        if c == b[k]:
            k += 1
        if k == n:
            return i - n + 1
    return -1
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Turned(string a, string b) {
        int n = b.Length;
        int[] fail = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && b[i] != b[k]) k = fail[k - 1];
            if (b[i] == b[k]) k++;
            fail[i] = k;
        }
        for (int i = 0, k = 0; i < 2 * n - 1; i++) {
            char c = a[i % n];
            while (k > 0 && c != b[k]) k = fail[k - 1];
            if (c == b[k]) k++;
            if (k == n) return i - n + 1;
        }
        return -1;
    }
}
`,c:`int turned(char* a, char* b) {
    int n = (int) strlen(b);
    int* fail = calloc(n, sizeof(int));
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && b[i] != b[k]) k = fail[k - 1];
        if (b[i] == b[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < 2 * n - 1; i++) {
        char c = a[i % n];
        while (k > 0 && c != b[k]) k = fail[k - 1];
        if (c == b[k]) k++;
        if (k == n) return i - n + 1;
    }
    return -1;
}
`,cpp:`int turned(string a, string b) {
    int n = (int) b.size();
    vector<int> fail(n);
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && b[i] != b[k]) k = fail[k - 1];
        if (b[i] == b[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < 2 * n - 1; i++) {
        char c = a[i % n];
        while (k > 0 && c != b[k]) k = fail[k - 1];
        if (c == b[k]) k++;
        if (k == n) return i - n + 1;
    }
    return -1;
}
`},"string-2":{pseudo:`function pattern(strip)
    n = length(strip)
    fail = new array of n times 0
    k = 0
    for i from 1 to n - 1
        while k > 0 and strip[i] != strip[k]
            k = fail[k - 1]
        if strip[i] == strip[k]
            k = k + 1
        fail[i] = k
    return n - fail[n - 1]`,java:`import java.util.*;

class Solution {
    static int pattern(String strip) {
        int n = strip.length();
        int[] fail = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && strip.charAt(i) != strip.charAt(k)) k = fail[k - 1];
            if (strip.charAt(i) == strip.charAt(k)) k++;
            fail[i] = k;
        }
        return n - fail[n - 1];
    }
}
`,python:`from prelude import *


def pattern(strip):
    n = len(strip)
    fail = [0] * n
    k = 0
    for i in range(1, n):
        while k > 0 and strip[i] != strip[k]:
            k = fail[k - 1]
        if strip[i] == strip[k]:
            k += 1
        fail[i] = k
    return n - fail[n - 1]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Pattern(string strip) {
        int n = strip.Length;
        int[] fail = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && strip[i] != strip[k]) k = fail[k - 1];
            if (strip[i] == strip[k]) k++;
            fail[i] = k;
        }
        return n - fail[n - 1];
    }
}
`,c:`int pattern(char* strip) {
    int n = (int) strlen(strip);
    int* fail = calloc(n, sizeof(int));
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && strip[i] != strip[k]) k = fail[k - 1];
        if (strip[i] == strip[k]) k++;
        fail[i] = k;
    }
    return n - fail[n - 1];
}
`,cpp:`int pattern(string strip) {
    int n = (int) strip.size();
    vector<int> fail(n);
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && strip[i] != strip[k]) k = fail[k - 1];
        if (strip[i] == strip[k]) k++;
        fail[i] = k;
    }
    return n - fail[n - 1];
}
`},"string-3":{pseudo:`function shortestFilm(a, b)
    return length(a) + length(b) - max(overlap(a, b), overlap(b, a))

// The longest ending of text that is also a beginning of pattern, or the whole pattern if text contains it.
function overlap(text, pattern)
    m = length(pattern)
    k = 0
    fail = new array of m times 0
    for i from 1 to m - 1
        while k > 0 and pattern[i] != pattern[k]
            k = fail[k - 1]
        if pattern[i] == pattern[k]
            k = k + 1
        fail[i] = k
    k = 0
    for i from 0 to length(text) - 1
        while k > 0 and text[i] != pattern[k]
            k = fail[k - 1]
        if text[i] == pattern[k]
            k = k + 1
        if k == m
            return m
    return k`,java:`import java.util.*;

class Solution {
    static int shortestFilm(String a, String b) {
        return a.length() + b.length() - Math.max(overlap(a, b), overlap(b, a));
    }
    /** The longest ending of text that is also a beginning of pattern, or the whole pattern if text contains it. */
    static int overlap(String text, String pattern) {
        int m = pattern.length(), k = 0;
        int[] fail = new int[m];
        for (int i = 1; i < m; i++) {
            while (k > 0 && pattern.charAt(i) != pattern.charAt(k)) k = fail[k - 1];
            if (pattern.charAt(i) == pattern.charAt(k)) k++;
            fail[i] = k;
        }
        k = 0;
        for (int i = 0; i < text.length(); i++) {
            while (k > 0 && text.charAt(i) != pattern.charAt(k)) k = fail[k - 1];
            if (text.charAt(i) == pattern.charAt(k)) k++;
            if (k == m) return m;
        }
        return k;
    }
}
`,python:`from prelude import *


def shortest_film(a, b):
    return len(a) + len(b) - max(overlap(a, b), overlap(b, a))


# The longest ending of text that is also a beginning of pattern, or the whole pattern if text contains it.
def overlap(text, pattern):
    m = len(pattern)
    k = 0
    fail = [0] * m
    for i in range(1, m):
        while k > 0 and pattern[i] != pattern[k]:
            k = fail[k - 1]
        if pattern[i] == pattern[k]:
            k += 1
        fail[i] = k
    k = 0
    for i in range(len(text)):
        while k > 0 and text[i] != pattern[k]:
            k = fail[k - 1]
        if text[i] == pattern[k]:
            k += 1
        if k == m:
            return m
    return k
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ShortestFilm(string a, string b) {
        return a.Length + b.Length - Math.Max(Overlap(a, b), Overlap(b, a));
    }

    // The longest ending of text that is also a beginning of pattern, or the whole pattern if text contains it.
    static int Overlap(string text, string pattern) {
        int m = pattern.Length, k = 0;
        int[] fail = new int[m];
        for (int i = 1; i < m; i++) {
            while (k > 0 && pattern[i] != pattern[k]) k = fail[k - 1];
            if (pattern[i] == pattern[k]) k++;
            fail[i] = k;
        }
        k = 0;
        int n = text.Length;
        for (int i = 0; i < n; i++) {
            while (k > 0 && text[i] != pattern[k]) k = fail[k - 1];
            if (text[i] == pattern[k]) k++;
            if (k == m) return m;
        }
        return k;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

// The longest ending of text that is also a beginning of pattern, or the whole pattern if text contains it.
static int overlap(char* text, char* pattern) {
    int m = (int) strlen(pattern), k = 0;
    int* fail = calloc(m, sizeof(int));
    for (int i = 1; i < m; i++) {
        while (k > 0 && pattern[i] != pattern[k]) k = fail[k - 1];
        if (pattern[i] == pattern[k]) k++;
        fail[i] = k;
    }
    k = 0;
    int n = (int) strlen(text);
    for (int i = 0; i < n; i++) {
        while (k > 0 && text[i] != pattern[k]) k = fail[k - 1];
        if (text[i] == pattern[k]) k++;
        if (k == m) return m;
    }
    return k;
}

int shortestFilm(char* a, char* b) {
    return (int) strlen(a) + (int) strlen(b) - max(overlap(a, b), overlap(b, a));
}
`,cpp:`// The longest ending of text that is also a beginning of pattern, or the whole pattern if text contains it.
int overlap(const string& text, const string& pattern) {
    int m = (int) pattern.size(), k = 0;
    vector<int> fail(m);
    for (int i = 1; i < m; i++) {
        while (k > 0 && pattern[i] != pattern[k]) k = fail[k - 1];
        if (pattern[i] == pattern[k]) k++;
        fail[i] = k;
    }
    k = 0;
    int n = (int) text.size();
    for (int i = 0; i < n; i++) {
        while (k > 0 && text[i] != pattern[k]) k = fail[k - 1];
        if (text[i] == pattern[k]) k++;
        if (k == m) return m;
    }
    return k;
}

int shortestFilm(string a, string b) {
    return (int) a.size() + (int) b.size() - max(overlap(a, b), overlap(b, a));
}
`},"design-1":{pseudo:`function drawer(ops)
    added = new stack
    answers = new list
    total = 0
    for each op in ops
        if op starts with "add "
            x = number(op[from 4])
            added.push(x)
            total = total + x
        else if op == "undo"
            if added is not empty
                total = total - added.pop()
        else
            answers.add(total)
    return answers`,java:`import java.util.*;

class Solution {
    static long[] drawer(String[] ops) {
        Deque<Integer> added = new ArrayDeque<>();
        List<Long> answers = new ArrayList<>();
        long total = 0;
        for (String op : ops) {
            if (op.startsWith("add ")) {
                int x = Integer.parseInt(op.substring(4));
                added.push(x);
                total += x;
            } else if (op.equals("undo")) {
                if (!added.isEmpty()) total -= added.pop();
            } else answers.add(total);
        }
        return answers.stream().mapToLong(x -> x).toArray();
    }
}
`,python:`from prelude import *


def drawer(ops):
    added = []
    answers = []
    total = 0
    for op in ops:
        if op.startswith("add "):
            x = int(op[4:])
            added.append(x)
            total += x
        elif op == "undo":
            if added:
                total -= added.pop()
        else:
            answers.append(total)
    return answers
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<long> Drawer(string[] ops) {
        Stack<int> added = new Stack<int>();
        List<long> answers = new List<long>();
        long total = 0;
        foreach (string op in ops) {
            if (op.StartsWith("add ")) {
                int x = int.Parse(op.Substring(4));
                added.Push(x);
                total += x;
            } else if (op == "undo") {
                if (added.Count > 0) total -= added.Pop();
            } else answers.Add(total);
        }
        return answers;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

typedef struct { long long* data; int first, last, room; } LongList;     // a list that grows

static void long_add(LongList* list, long long x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(long long));
    }
    list->data[list->last++] = x;
}

long long* drawer(char** ops, int opsSize, int* returnSize) {
    List added = {0};
    LongList answers = {0};
    long long total = 0;
    for (int i = 0; i < opsSize; i++) {
        char* op = ops[i];
        if (strncmp(op, "add ", 4) == 0) {
            int x = atoi(op + 4);
            list_add(&added, x);
            total += x;
        } else if (strcmp(op, "undo") == 0) {
            if (added.last > 0) total -= added.data[--added.last];
        } else long_add(&answers, total);
    }
    *returnSize = answers.last;
    return answers.data;
}
`,cpp:`vector<long long> drawer(vector<string>& ops) {
    stack<int> added;
    vector<long long> answers;
    long long total = 0;
    for (const string& op : ops) {
        if (op.rfind("add ", 0) == 0) {
            int x = stoi(op.substr(4));
            added.push(x);
            total += x;
        } else if (op == "undo") {
            if (!added.empty()) {
                total -= added.top();
                added.pop();
            }
        } else answers.push_back(total);
    }
    return answers;
}
`},"design-2":{pseudo:`function clicks(window, ops)
    recent = new queue
    answers = new list
    for each op in ops
        t = number(op[from (position of ' ' in op) + 1])
        if op starts with "hit"
            recent.add(t)
        else
            while recent is not empty and recent.first() <= t - window
                recent.removeFirst()
            answers.add(size(recent))
    return answers`,java:`import java.util.*;

class Solution {
    static int[] clicks(int window, String[] ops) {
        Deque<Integer> recent = new ArrayDeque<>();
        List<Integer> answers = new ArrayList<>();
        for (String op : ops) {
            int t = Integer.parseInt(op.substring(op.indexOf(' ') + 1));
            if (op.startsWith("hit")) recent.addLast(t);
            else {
                while (!recent.isEmpty() && recent.peekFirst() <= t - window) recent.pollFirst();
                answers.add(recent.size());
            }
        }
        return answers.stream().mapToInt(x -> x).toArray();
    }
}
`,python:`from prelude import *


def clicks(window, ops):
    recent = deque()
    answers = []
    for op in ops:
        t = int(op[(op.index(" ")) + 1:])
        if op.startswith("hit"):
            recent.append(t)
        else:
            while recent and recent[0] <= t - window:
                recent.popleft()
            answers.append(len(recent))
    return answers
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> Clicks(int window, string[] ops) {
        Queue<int> recent = new Queue<int>();
        List<int> answers = new List<int>();
        foreach (string op in ops) {
            int t = int.Parse(op.Substring(op.IndexOf(' ') + 1));
            if (op.StartsWith("hit")) recent.Enqueue(t);
            else {
                while (recent.Count > 0 && recent.Peek() <= t - window) recent.Dequeue();
                answers.Add(recent.Count);
            }
        }
        return answers;
    }
}
`,c:`typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int* clicks(int window, char** ops, int opsSize, int* returnSize) {
    List recent = {0};
    List answers = {0};
    for (int i = 0; i < opsSize; i++) {
        char* op = ops[i];
        int t = atoi(strchr(op, ' ') + 1);
        if (strncmp(op, "hit", 3) == 0) list_add(&recent, t);
        else {
            while (recent.first != recent.last && recent.data[recent.first] <= t - window) recent.first++;
            list_add(&answers, recent.last - recent.first);
        }
    }
    *returnSize = answers.last;
    return answers.data;
}
`,cpp:`vector<int> clicks(int window, vector<string>& ops) {
    queue<int> recent;
    vector<int> answers;
    for (const string& op : ops) {
        int t = stoi(op.substr((int) op.find(' ') + 1));
        if (op.rfind("hit", 0) == 0) recent.push(t);
        else {
            while (!recent.empty() && recent.front() <= t - window) recent.pop();
            answers.push_back((int) recent.size());
        }
    }
    return answers;
}
`},"design-3":{pseudo:`function notebook(ops)
    changes = new map   // key -> list of [copy number, value], oldest first
    answers = new list
    copies = 0
    for each op in ops
        p = split(op, " ")
        if p[0] == "save"
            copies = copies + 1
        else if p[0] == "set"
            if p[1] is not in changes
                changes[p[1]] = new list
            changes[p[1]].add([copies, number(p[2])])
        else if p[0] == "old"
            answers.add(valueAt(changes[p[2]], number(p[1])))
        else
            answers.add(valueAt(changes[p[1]], copies))
    return answers

// The value of the last change made in this copy or before it.
function valueAt(history, copy)
    if history is none
        return -1
    lo = 0
    hi = size(history)
    while lo < hi
        mid = floor((lo + hi) / 2)
        if history[mid][0] > copy
            hi = mid
        else
            lo = mid + 1
    return -1 if lo == 0 else history[lo - 1][1]`,java:`import java.util.*;

class Solution {
    static int[] notebook(String[] ops) {
        Map<Integer, TreeMap<Integer, Integer>> changes = new HashMap<>();    // key -> copy number -> value
        List<Integer> answers = new ArrayList<>();
        int copy = 0;
        for (String op : ops) {
            String[] p = op.split(" ");
            switch (p[0]) {
                case "save" -> copy++;
                case "set" -> changes.computeIfAbsent(Integer.parseInt(p[1]), k -> new TreeMap<>())
                        .put(copy, Integer.parseInt(p[2]));
                default -> {
                    boolean old = p[0].equals("old");
                    int when = old ? Integer.parseInt(p[1]) : copy;
                    TreeMap<Integer, Integer> history = changes.get(Integer.parseInt(p[old ? 2 : 1]));
                    Map.Entry<Integer, Integer> change = history == null ? null : history.floorEntry(when);
                    answers.add(change == null ? -1 : change.getValue());
                }
            }
        }
        return answers.stream().mapToInt(x -> x).toArray();
    }
}
`,python:`from prelude import *


def notebook(ops):
    changes = {}                # key -> list of (copy number, value), oldest first
    answers = []
    copies = 0
    for op in ops:
        p = op.split(" ")
        if p[0] == "save":
            copies += 1
        elif p[0] == "set":
            changes.setdefault(p[1], []).append((copies, int(p[2])))
        elif p[0] == "old":
            answers.append(value_at(changes.get(p[2]), int(p[1])))
        else:
            answers.append(value_at(changes.get(p[1]), copies))
    return answers


# The value of the last change made in this copy or before it.
def value_at(history, copy):
    if history is None:
        return -1
    lo = 0
    hi = len(history)
    while lo < hi:
        mid = (lo + hi) // 2
        if history[mid][0] > copy:
            hi = mid
        else:
            lo = mid + 1
    return -1 if lo == 0 else history[lo - 1][1]
`,csharp:`using System.Collections.Generic;

public class Solution {
    public static int[] Notebook(string[] ops) {
        var changes = new Dictionary<int, List<int[]>>();         // key -> {copy number, value}, oldest first
        List<int> answers = new List<int>();
        int copies = 0;
        foreach (string op in ops) {
            string[] words = op.Split(' ');
            if (words[0] == "save") { copies++; continue; }
            int first = int.Parse(words[1]), second = words.Length > 2 ? int.Parse(words[2]) : 0;
            int key = words[0] == "old" ? second : first;
            if (!changes.ContainsKey(key)) changes[key] = new List<int[]>();
            List<int[]> history = changes[key];
            if (words[0] == "set") {
                history.Add(new int[] {copies, second});
                continue;
            }
            int when = words[0] == "old" ? first : copies;
            int lo = 0, hi = history.Count;                       // the first change after that copy
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (history[mid][0] > when) hi = mid;
                else lo = mid + 1;
            }
            answers.Add(lo == 0 ? -1 : history[lo - 1][1]);
        }
        return answers.ToArray();
    }
}
`,c:`typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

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

int* notebook(char** ops, int opsSize, int* returnSize) {
    Map number = {0};                                         // key -> its place in changes, counted from 1
    Rows* changes = calloc(opsSize + 1, sizeof(Rows));        // for each key: {copy number, value}, oldest first
    int* answers = malloc((opsSize + 1) * sizeof(int));
    int copies = 0, count = 0;
    for (int i = 0; i < opsSize; i++) {
        char name[8];
        int first = 0, second = 0;
        sscanf(ops[i], "%7s %d %d", name, &first, &second);
        if (strcmp(name, "save") == 0) { copies++; continue; }
        bool old = strcmp(name, "old") == 0;
        int key = old ? second : first;
        if (map_get(&number, key) == 0) map_put(&number, key, number.size + 1);
        Rows* history = &changes[map_get(&number, key)];
        if (strcmp(name, "set") == 0) { rows_add(history, copies, second, 0); continue; }
        int when = old ? first : copies;
        int lo = 0, hi = history->last;                       // the first change after that copy
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (history->data[mid][0] > when) hi = mid;
            else lo = mid + 1;
        }
        answers[count++] = lo == 0 ? -1 : history->data[lo - 1][1];
    }
    *returnSize = count;
    return answers;
}
`,cpp:`vector<int> notebook(vector<string>& ops) {
    unordered_map<int, vector<pair<int, int>>> changes;       // key -> {copy number, value}, oldest first
    vector<int> answers;
    int copies = 0;
    for (const string& op : ops) {
        stringstream words(op);
        string name;
        int first, second;
        words >> name >> first >> second;
        if (name == "save") copies++;
        else if (name == "set") changes[first].push_back({copies, second});
        else {
            int when = name == "old" ? first : copies, key = name == "old" ? second : first;
            auto& history = changes[key];
            int lo = 0, hi = (int) history.size();            // the first change after that copy
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (history[mid].first > when) hi = mid;
                else lo = mid + 1;
            }
            answers.push_back(lo == 0 ? -1 : history[lo - 1].second);
        }
    }
    return answers;
}
`},"mix1-1":{pseudo:`function soonest(bus)
    last = new map
    best = infinity
    for i from 0 to length(bus) - 1
        if bus[i] is in last
            best = min(best, i - last[bus[i]])
        last[bus[i]] = i
    return -1 if best == infinity else best`,java:`import java.util.*;

class Solution {
    static int soonest(int[] bus) {
        Map<Integer, Integer> last = new HashMap<>();
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < bus.length; i++) {
            Integer before = last.put(bus[i], i);
            if (before != null) best = Math.min(best, i - before);
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}
`,python:`from prelude import *


def soonest(bus):
    last = {}
    best = float("inf")
    for i in range(len(bus)):
        if bus[i] in last:
            best = min(best, i - last[bus[i]])
        last[bus[i]] = i
    return -1 if best == float("inf") else best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Soonest(int[] bus) {
        Dictionary<int, int> last = new Dictionary<int, int>();
        int best = int.MaxValue;
        for (int i = 0; i < bus.Length; i++) {
            if (last.ContainsKey(bus[i])) best = Math.Min(best, i - last[bus[i]]);
            last[bus[i]] = i;
        }
        return best == int.MaxValue ? -1 : best;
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int soonest(int* bus, int busSize) {
    Map last = {0};
    int best = INT_MAX;
    for (int i = 0; i < busSize; i++) {
        if (map_has(&last, bus[i])) best = min(best, i - map_get(&last, bus[i]));
        map_put(&last, bus[i], i);
    }
    return best == INT_MAX ? -1 : best;
}
`,cpp:`int soonest(vector<int>& bus) {
    unordered_map<int, int> last;
    int best = INT_MAX;
    for (int i = 0; i < (int) bus.size(); i++) {
        if (last.count(bus[i])) best = min(best, i - last[bus[i]]);
        last[bus[i]] = i;
    }
    return best == INT_MAX ? -1 : best;
}
`},"mix1-2":{pseudo:`function balanced(house)
    first = new map
    first[0] = 0
    sum = 0
    best = 0
    for i from 0 to length(house) - 1
        sum = sum + (1 if house[i] % 2 == 1 else -1)
        if sum is in first
            best = max(best, i + 1 - first[sum])
        else
            first[sum] = i + 1
    return best`,java:`import java.util.*;

class Solution {
    static int balanced(int[] house) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, 0);
        int sum = 0, best = 0;
        for (int i = 0; i < house.length; i++) {
            sum += house[i] % 2 == 1 ? 1 : -1;
            Integer start = first.putIfAbsent(sum, i + 1);
            if (start != null) best = Math.max(best, i + 1 - start);
        }
        return best;
    }
}
`,python:`from prelude import *


def balanced(house):
    first = {}
    first[0] = 0
    total = 0
    best = 0
    for i in range(len(house)):
        total = total + (1 if house[i] % 2 == 1 else -1)
        if total in first:
            best = max(best, i + 1 - first[total])
        else:
            first[total] = i + 1
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Balanced(int[] house) {
        Dictionary<int, int> first = new Dictionary<int, int>();
        first[0] = 0;
        int sum = 0, best = 0;
        for (int i = 0; i < house.Length; i++) {
            sum += house[i] % 2 == 1 ? 1 : -1;
            if (first.ContainsKey(sum)) best = Math.Max(best, i + 1 - first[sum]);
            else first[sum] = i + 1;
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

int balanced(int* house, int houseSize) {
    Map first = {0};
    map_put(&first, 0, 0);
    int sum = 0, best = 0;
    for (int i = 0; i < houseSize; i++) {
        sum += house[i] % 2 == 1 ? 1 : -1;
        if (map_has(&first, sum)) best = max(best, i + 1 - map_get(&first, sum));
        else map_put(&first, sum, i + 1);
    }
    return best;
}
`,cpp:`int balanced(vector<int>& house) {
    unordered_map<int, int> first;
    first[0] = 0;
    int sum = 0, best = 0;
    for (int i = 0; i < (int) house.size(); i++) {
        sum += house[i] % 2 == 1 ? 1 : -1;
        if (first.count(sum)) best = max(best, i + 1 - first[sum]);
        else first[sum] = i + 1;
    }
    return best;
}
`},"mix1-3":{pseudo:`function walks(metres, lo, hi)
    return atMost(metres, hi) - atMost(metres, lo - 1)

function atMost(metres, limit)
    sum = 0
    count = 0
    l = 0
    for r from 0 to length(metres) - 1
        sum = sum + metres[r]
        while l <= r and sum > limit
            sum = sum - metres[l]
            l = l + 1
        count = count + r - l + 1
    return count`,java:`import java.util.*;

class Solution {
    static long walks(int[] metres, long lo, long hi) {
        return atMost(metres, hi) - atMost(metres, lo - 1);
    }
    static long atMost(int[] metres, long limit) {
        long sum = 0, count = 0;
        for (int l = 0, r = 0; r < metres.length; r++) {
            sum += metres[r];
            while (l <= r && sum > limit) sum -= metres[l++];
            count += r - l + 1;
        }
        return count;
    }
}
`,python:`from prelude import *


def walks(metres, lo, hi):
    return at_most(metres, hi) - at_most(metres, lo - 1)


def at_most(metres, limit):
    total = 0
    count = 0
    l = 0
    for r in range(len(metres)):
        total += metres[r]
        while l <= r and total > limit:
            total -= metres[l]
            l += 1
        count += r - l + 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Walks(int[] metres, long lo, long hi) {
        return AtMost(metres, hi) - AtMost(metres, lo - 1);
    }

    static long AtMost(int[] metres, long limit) {
        long sum = 0, count = 0;
        for (int l = 0, r = 0; r < metres.Length; r++) {
            sum += metres[r];
            while (l <= r && sum > limit) sum -= metres[l++];
            count += r - l + 1;
        }
        return count;
    }
}
`,c:`static long long atMost(int* metres, int metresSize, long long limit) {
    long long sum = 0, count = 0;
    for (int l = 0, r = 0; r < metresSize; r++) {
        sum += metres[r];
        while (l <= r && sum > limit) sum -= metres[l++];
        count += r - l + 1;
    }
    return count;
}

long long walks(int* metres, int metresSize, long long lo, long long hi) {
    return atMost(metres, metresSize, hi) - atMost(metres, metresSize, lo - 1);
}
`,cpp:`long long atMost(vector<int>& metres, long long limit) {
    long long sum = 0, count = 0;
    for (int l = 0, r = 0; r < (int) metres.size(); r++) {
        sum += metres[r];
        while (l <= r && sum > limit) sum -= metres[l++];
        count += r - l + 1;
    }
    return count;
}

long long walks(vector<int>& metres, long long lo, long long hi) {
    return atMost(metres, hi) - atMost(metres, lo - 1);
}
`},"mix2-1":{pseudo:`function zip(a, b)
    dummy = new ListNode()
    tail = dummy
    while a is not none
        tail.next = a
        tail = tail.next
        rest = a.next
        a = b
        b = rest
    tail.next = b
    return dummy.next`,java:`import java.util.*;

class Solution {
    static ListNode zip(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(), tail = dummy;
        while (a != null) {
            tail = tail.next = a;
            ListNode rest = a.next;
            a = b;
            b = rest;
        }
        tail.next = b;
        return dummy.next;
    }
}
`,python:`from prelude import *


def zip(a, b):
    dummy = ListNode()
    tail = dummy
    while a is not None:
        tail.next = a
        tail = tail.next
        rest = a.next
        a = b
        b = rest
    tail.next = b
    return dummy.next
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode Zip(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(), tail = dummy;
        while (a != null) {
            tail.next = a;
            tail = a;
            ListNode rest = a.next;
            a = b;
            b = rest;
        }
        tail.next = b;
        return dummy.next;
    }
}
`,c:`struct ListNode* zip(struct ListNode* a, struct ListNode* b) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    struct ListNode* tail = dummy;
    while (a != NULL) {
        tail->next = a;
        tail = a;
        struct ListNode* rest = a->next;
        a = b;
        b = rest;
    }
    tail->next = b;
    return dummy->next;
}
`,cpp:`ListNode* zip(ListNode* a, ListNode* b) {
    ListNode* dummy = new ListNode(), *tail = dummy;
    while (a != nullptr) {
        tail->next = a;
        tail = a;
        ListNode* rest = a->next;
        a = b;
        b = rest;
    }
    tail->next = b;
    return dummy->next;
}
`},"mix2-2":{pseudo:`function farthest(place, tents)
    p = copy of place
    sort p
    lo = 1   // lo is always possible
    hi = p[length(p) - 1] - p[0]
    while lo < hi
        mid = lo + floor((hi - lo + 1) / 2)   // rounded up, because lo = mid keeps mid
        if fits(p, mid) >= tents
            lo = mid
        else
            hi = mid - 1
    return lo

function fits(p, d)
    count = 1
    last = p[0]
    for each x in p
        if x - last >= d
            count = count + 1
            last = x
    return count`,java:`import java.util.*;

class Solution {
    static int farthest(int[] place, int tents) {
        int[] p = place.clone();
        Arrays.sort(p);
        int lo = 1, hi = p[p.length - 1] - p[0];             // lo is always possible
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;                // rounded up, because lo = mid keeps mid
            if (fits(p, mid) >= tents) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
    static int fits(int[] p, int d) {
        int count = 1, last = p[0];
        for (int x : p) {
            if (x - last >= d) {
                count++;
                last = x;
            }
        }
        return count;
    }
}
`,python:`from prelude import *


def farthest(place, tents):
    p = place[:]
    p.sort()
    lo = 1  # lo is always possible
    hi = p[len(p) - 1] - p[0]
    while lo < hi:
        mid = lo + ((hi - lo + 1) // 2)  # rounded up, because lo = mid keeps mid
        if fits(p, mid) >= tents:
            lo = mid
        else:
            hi = mid - 1
    return lo


def fits(p, d):
    count = 1
    last = p[0]
    for x in p:
        if x - last >= d:
            count += 1
            last = x
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Farthest(int[] place, int tents) {
        int[] p = (int[]) place.Clone();
        Array.Sort(p);
        int lo = 1, hi = p[p.Length - 1] - p[0];             // lo is always possible
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;                // rounded up, because lo = mid keeps mid
            if (Fits(p, mid) >= tents) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    static int Fits(int[] p, int d) {
        int count = 1, last = p[0];
        foreach (int x in p) {
            if (x - last >= d) {
                count++;
                last = x;
            }
        }
        return count;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

static int fits(int* p, int pSize, int d) {
    int count = 1, last = p[0];
    for (int i = 0; i < pSize; i++) {
        int x = p[i];
        if (x - last >= d) {
            count++;
            last = x;
        }
    }
    return count;
}

int farthest(int* place, int placeSize, int tents) {
    int* p = malloc(placeSize * sizeof(int));
    memcpy(p, place, placeSize * sizeof(int));
    qsort(p, placeSize, sizeof(int), by_value);
    int lo = 1, hi = p[placeSize - 1] - p[0];             // lo is always possible
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;                // rounded up, because lo = mid keeps mid
        if (fits(p, placeSize, mid) >= tents) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
`,cpp:`int fits(vector<int>& p, int d) {
    int count = 1, last = p[0];
    for (int x : p) {
        if (x - last >= d) {
            count++;
            last = x;
        }
    }
    return count;
}

int farthest(vector<int>& place, int tents) {
    vector<int> p = place;
    sort(p.begin(), p.end());
    int lo = 1, hi = p[(int) p.size() - 1] - p[0];             // lo is always possible
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;                // rounded up, because lo = mid keeps mid
        if (fits(p, mid) >= tents) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
`},"mix2-3":{pseudo:`function strongest(link)
    n = length(link)
    sum = new array of n + 1 times 0
    for i from 0 to n - 1
        sum[i + 1] = sum[i] + link[i]
    stack = new stack
    best = 0
    for i from 0 to n
        strength = link[i] if i < n else -1
        while stack is not empty and link[stack.top()] >= strength
            weakest = link[stack.pop()]
            start = 0 if stack is empty else stack.top() + 1
            best = max(best, weakest * (sum[i] - sum[start]))
        stack.push(i)
    return best`,java:`import java.util.*;

class Solution {
    static long strongest(int[] link) {
        int n = link.length;
        long[] sum = new long[n + 1];
        for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + link[i];
        Deque<Integer> stack = new ArrayDeque<>();
        long best = 0;
        for (int i = 0; i <= n; i++) {
            int strength = i < n ? link[i] : -1;
            while (!stack.isEmpty() && link[stack.peek()] >= strength) {
                int weakest = link[stack.pop()];
                int from = stack.isEmpty() ? 0 : stack.peek() + 1;
                best = Math.max(best, weakest * (sum[i] - sum[from]));
            }
            stack.push(i);
        }
        return best;
    }
}
`,python:`from prelude import *


def strongest(link):
    n = len(link)
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + link[i]
    stack = []
    best = 0
    for i in range(n + 1):
        strength = link[i] if i < n else -1
        while stack and link[stack[-1]] >= strength:
            weakest = link[stack.pop()]
            start = 0 if not stack else stack[-1] + 1
            best = max(best, weakest * (total[i] - total[start]))
        stack.append(i)
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long Strongest(int[] link) {
        int n = link.Length;
        long[] sum = new long[n + 1];
        for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + link[i];
        Stack<int> stack = new Stack<int>();
        long best = 0;
        for (int i = 0; i <= n; i++) {
            int strength = i < n ? link[i] : -1;
            while (stack.Count > 0 && link[stack.Peek()] >= strength) {
                int weakest = link[stack.Pop()];
                int from = stack.Count == 0 ? 0 : stack.Peek() + 1;
                best = Math.Max(best, weakest * (sum[i] - sum[from]));
            }
            stack.Push(i);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

long long strongest(int* link, int linkSize) {
    int n = linkSize;
    long long* sum = calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + link[i];
    List stack = {0};
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        int strength = i < n ? link[i] : -1;
        while (stack.last > 0 && link[stack.data[stack.last - 1]] >= strength) {
            int weakest = link[stack.data[--stack.last]];
            int from = stack.last == 0 ? 0 : stack.data[stack.last - 1] + 1;
            best = max(best, weakest * (sum[i] - sum[from]));
        }
        list_add(&stack, i);
    }
    return best;
}
`,cpp:`long long strongest(vector<int>& link) {
    int n = (int) link.size();
    vector<long long> sum(n + 1);
    for (int i = 0; i < n; i++) sum[i + 1] = sum[i] + link[i];
    stack<int> stack;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        int strength = i < n ? link[i] : -1;
        while (!stack.empty() && link[stack.top()] >= strength) {
            int weakest = link[stack.top()];
            stack.pop();
            int from = stack.empty() ? 0 : stack.top() + 1;
            best = max(best, weakest * (sum[i] - sum[from]));
        }
        stack.push(i);
    }
    return best;
}
`},"mix3-1":{pseudo:`function longestBreak(meetings)
    m = copy of meetings
    sort m by item[0]
    end = m[0][1]
    best = 0
    for each x in m
        best = max(best, x[0] - end)
        end = max(end, x[1])
    return best`,java:`import java.util.*;

class Solution {
    static int longestBreak(int[][] meetings) {
        int[][] m = meetings.clone();
        Arrays.sort(m, Comparator.comparingInt(x -> x[0]));
        int end = m[0][1], best = 0;
        for (int[] x : m) {
            best = Math.max(best, x[0] - end);
            end = Math.max(end, x[1]);
        }
        return best;
    }
}
`,python:`from prelude import *


def longest_break(meetings):
    m = meetings[:]
    m.sort(key=lambda item: item[0])
    end = m[0][1]
    best = 0
    for x in m:
        best = max(best, x[0] - end)
        end = max(end, x[1])
    return best
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestBreak(int[][] meetings) {
        int[][] m = (int[][]) meetings.Clone();
        Array.Sort(m, (x, y) => x[0].CompareTo(y[0]));
        int end = m[0][1], best = 0;
        foreach (int[] x in m) {
            best = Math.Max(best, x[0] - end);
            end = Math.Max(end, x[1]);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_first(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

int longestBreak(int** meetings, int meetingsSize, int* meetingsColSize) {
    int** m = malloc(meetingsSize * sizeof(int*));
    memcpy(m, meetings, meetingsSize * sizeof(int*));
    qsort(m, meetingsSize, sizeof(int*), by_first);
    int end = m[0][1], best = 0;
    for (int i = 0; i < meetingsSize; i++) {
        int* x = m[i];
        best = max(best, x[0] - end);
        end = max(end, x[1]);
    }
    return best;
}
`,cpp:`int longestBreak(vector<vector<int>>& meetings) {
    vector<vector<int>> m = meetings;
    sort(m.begin(), m.end(), [](const vector<int>& x, const vector<int>& y) { return x[0] < y[0]; });
    int end = m[0][1], best = 0;
    for (auto& x : m) {
        best = max(best, x[0] - end);
        end = max(end, x[1]);
    }
    return best;
}
`},"mix3-2":{pseudo:`function smallBus(n, quarrels)
    next = new list
    repeat n times
        next.add(new list)
    for each q in quarrels
        next[q[0]].add(q[1])
        next[q[1]].add(q[0])
    bus = new array of n times 0   // 0 means no bus yet, otherwise 1 or 2
    small = 0
    for s from 0 to n - 1
        if bus[s] != 0
            continue
        count = new array of 3 times 0
        queue = new queue of [s]
        bus[s] = 1
        while queue is not empty
            p = queue.removeFirst()
            count[bus[p]] = count[bus[p]] + 1
            for each q in next[p]
                if bus[q] == bus[p]
                    return -1
                if bus[q] == 0
                    bus[q] = 3 - bus[p]
                    queue.add(q)
        small = small + min(count[1], count[2])
    return small`,java:`import java.util.*;

class Solution {
    static int smallBus(int n, int[][] quarrels) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] q : quarrels) {
            next.get(q[0]).add(q[1]);
            next.get(q[1]).add(q[0]);
        }
        int[] bus = new int[n];                              // 0 means no bus yet, otherwise 1 or 2
        int small = 0;
        for (int s = 0; s < n; s++) {
            if (bus[s] != 0) continue;
            int[] count = new int[3];
            Deque<Integer> queue = new ArrayDeque<>(List.of(s));
            bus[s] = 1;
            while (!queue.isEmpty()) {
                int p = queue.poll();
                count[bus[p]]++;
                for (int q : next.get(p)) {
                    if (bus[q] == bus[p]) return -1;
                    if (bus[q] == 0) {
                        bus[q] = 3 - bus[p];
                        queue.add(q);
                    }
                }
            }
            small += Math.min(count[1], count[2]);
        }
        return small;
    }
}
`,python:`from prelude import *


def small_bus(n, quarrels):
    next_ = [[] for _ in range(n)]
    for q in quarrels:
        next_[q[0]].append(q[1])
        next_[q[1]].append(q[0])
    bus = [0] * n  # 0 means no bus yet, otherwise 1 or 2
    small = 0
    for s in range(n):
        if bus[s] != 0:
            continue
        count = [0] * 3
        queue = deque([s])
        bus[s] = 1
        while queue:
            p = queue.popleft()
            count[bus[p]] += 1
            for q in next_[p]:
                if bus[q] == bus[p]:
                    return -1
                if bus[q] == 0:
                    bus[q] = 3 - bus[p]
                    queue.append(q)
        small += min(count[1], count[2])
    return small
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallBus(int n, int[][] quarrels) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        foreach (int[] q in quarrels) {
            next[q[0]].Add(q[1]);
            next[q[1]].Add(q[0]);
        }
        int[] bus = new int[n];                              // 0 means no bus yet, otherwise 1 or 2
        int small = 0;
        for (int s = 0; s < n; s++) {
            if (bus[s] != 0) continue;
            int[] count = new int[3];
            Queue<int> queue = new Queue<int>();
            queue.Enqueue(s);
            bus[s] = 1;
            while (queue.Count > 0) {
                int p = queue.Dequeue();
                count[bus[p]]++;
                foreach (int q in next[p]) {
                    if (bus[q] == bus[p]) return -1;
                    if (bus[q] == 0) {
                        bus[q] = 3 - bus[p];
                        queue.Enqueue(q);
                    }
                }
            }
            small += Math.Min(count[1], count[2]);
        }
        return small;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

typedef struct { int* data; int first, last, room; } List;     // a list that grows

static void list_add(List* list, int x) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(int));
    }
    list->data[list->last++] = x;
}

int smallBus(int n, int** quarrels, int quarrelsSize, int* quarrelsColSize) {
    List* next = calloc(n, sizeof(List));
    for (int j = 0; j < quarrelsSize; j++) {
        int* q = quarrels[j];
        list_add(&next[q[0]], q[1]);
        list_add(&next[q[1]], q[0]);
    }
    int* bus = calloc(n, sizeof(int));                              // 0 means no bus yet, otherwise 1 or 2
    int small = 0;
    for (int s = 0; s < n; s++) {
        if (bus[s] != 0) continue;
        int* count = calloc(3, sizeof(int));
        List queue = {0};
        list_add(&queue, s);
        bus[s] = 1;
        while (queue.first != queue.last) {
            int p = queue.data[queue.first++];
            count[bus[p]]++;
            for (int j = 0; j < next[p].last; j++) {
                int q = next[p].data[j];
                if (bus[q] == bus[p]) return -1;
                if (bus[q] == 0) {
                    bus[q] = 3 - bus[p];
                    list_add(&queue, q);
                }
            }
        }
        small += min(count[1], count[2]);
    }
    return small;
}
`,cpp:`int smallBus(int n, vector<vector<int>>& quarrels) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& q : quarrels) {
        next[q[0]].push_back(q[1]);
        next[q[1]].push_back(q[0]);
    }
    vector<int> bus(n);                              // 0 means no bus yet, otherwise 1 or 2
    int small = 0;
    for (int s = 0; s < n; s++) {
        if (bus[s] != 0) continue;
        vector<int> count(3);
        queue<int> queue;
        queue.push(s);
        bus[s] = 1;
        while (!queue.empty()) {
            int p = queue.front();
            queue.pop();
            count[bus[p]]++;
            for (int q : next[p]) {
                if (bus[q] == bus[p]) return -1;
                if (bus[q] == 0) {
                    bus[q] = 3 - bus[p];
                    queue.push(q);
                }
            }
        }
        small += min(count[1], count[2]);
    }
    return small;
}
`},"mix3-3":{pseudo:`function fastestWays(n, streets)
    next = new list
    repeat n times
        next.add(new list)
    for each s in streets
        next[s[0]].add([s[1], s[2]])
        next[s[1]].add([s[0], s[2]])
    time = new array of n times infinity
    ways = new array of n times 0
    time[0] = 0
    ways[0] = 1
    heap = new heap, smallest item[1] on top
    heap.add([0, 0])
    while heap is not empty
        top = heap.pop()
        a = top[0]
        if top[1] > time[a]
            continue
        for each street in next[a]
            b = street[0]
            t = top[1] + street[1]
            if t < time[b]
                time[b] = t
                ways[b] = ways[a]
                heap.add([b, t])
            else if t == time[b]
                ways[b] = (ways[b] + ways[a]) % 1000000007
    return ways[n - 1]`,java:`import java.util.*;

class Solution {
    static int fastestWays(int n, int[][] streets) {
        List<List<int[]>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] s : streets) {
            next.get(s[0]).add(new int[] {s[1], s[2]});
            next.get(s[1]).add(new int[] {s[0], s[2]});
        }
        int[] time = new int[n], ways = new int[n];
        Arrays.fill(time, Integer.MAX_VALUE);
        time[0] = 0;
        ways[0] = 1;
        PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(x -> x[1]));
        heap.offer(new int[] {0, 0});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int a = top[0];
            if (top[1] > time[a]) continue;
            for (int[] street : next.get(a)) {
                int b = street[0], t = top[1] + street[1];
                if (t < time[b]) {
                    time[b] = t;
                    ways[b] = ways[a];
                    heap.offer(new int[] {b, t});
                } else if (t == time[b]) ways[b] = (ways[b] + ways[a]) % 1_000_000_007;
            }
        }
        return ways[n - 1];
    }
}
`,python:`from prelude import *


def fastest_ways(n, streets):
    near = [[] for _ in range(n)]
    for a, b, minutes in streets:
        near[a].append((b, minutes))
        near[b].append((a, minutes))
    time = [math.inf] * n
    ways = [0] * n
    time[0] = 0
    ways[0] = 1
    heap = [(0, 0)]
    while heap:
        now, a = heappop(heap)
        if now > time[a]:
            continue
        for b, minutes in near[a]:
            t = now + minutes
            if t < time[b]:
                time[b] = t
                ways[b] = ways[a]
                heappush(heap, (t, b))
            elif t == time[b]:
                ways[b] = (ways[b] + ways[a]) % 1000000007
    return ways[n - 1]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FastestWays(int n, int[][] streets) {
        List<List<int[]>> next = new List<List<int[]>>();
        for (int i = 0; i < n; i++) next.Add(new List<int[]>());
        foreach (int[] s in streets) {
            next[s[0]].Add(new int[] {s[1], s[2]});
            next[s[1]].Add(new int[] {s[0], s[2]});
        }
        int[] time = new int[n], ways = new int[n];
        for (int z = 0; z < time.Length; z++) time[z] = int.MaxValue;
        time[0] = 0;
        ways[0] = 1;
        Heap heap = new Heap();
        heap.Add(0, 0);
        while (heap.Count > 0) {
            long[] top = heap.Pop();
            int a = (int) top[1];
            if (top[0] > time[a]) continue;
            foreach (int[] street in next[a]) {
                int b = street[0], t = (int) (top[0] + street[1]);
                if (t < time[b]) {
                    time[b] = t;
                    ways[b] = ways[a];
                    heap.Add(t, b);
                } else if (t == time[b]) ways[b] = (ways[b] + ways[a]) % 1000000007;
            }
        }
        return ways[n - 1];
    }

    // A heap of rows. The row with the smallest first number is on top.
    class Heap {
        readonly List<long[]> rows = new List<long[]>();
        public int Count { get { return rows.Count; } }
        public long[] Top() { return rows[0]; }

        public void Add(params long[] row) {
            int i = rows.Count;
            rows.Add(row);
            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down
                rows[i] = rows[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            rows[i] = row;
        }

        public long[] Pop() {
            long[] top = rows[0], last = rows[rows.Count - 1];
            rows.RemoveAt(rows.Count - 1);
            int i = 0, n = rows.Count;
            while (2 * i + 1 < n) {                                 // move the smaller child up
                int child = 2 * i + 1;
                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;
                if (rows[child][0] >= last[0]) break;
                rows[i] = rows[child];
                i = child;
            }
            if (n > 0) rows[i] = last;
            return top;
        }
    }
}
`,c:`typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

// A heap. The item with the smallest key is on top.
typedef struct { long long key; int a, b; } Item;
typedef struct { Item* data; int size, room; } Heap;

static void heap_add(Heap* h, long long key, int a, int b) {
    if (h->size == h->room) {
        h->room = h->room * 2 + 8;
        h->data = realloc(h->data, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down
        h->data[i] = h->data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->data[i] = (Item) {key, a, b};
}
static Item heap_pop(Heap* h) {
    Item top = h->data[0], last = h->data[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {                                // move the smaller child up
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;
        if (h->data[child].key >= last.key) break;
        h->data[i] = h->data[child];
        i = child;
    }
    h->data[i] = last;
    return top;
}

int fastestWays(int n, int** streets, int streetsSize, int* streetsColSize) {
    Rows* next = calloc(n, sizeof(Rows));
    for (int j = 0; j < streetsSize; j++) {
        int* s = streets[j];
        rows_add(&next[s[0]], s[1], s[2], 0);
        rows_add(&next[s[1]], s[0], s[2], 0);
    }
    int* time = calloc(n, sizeof(int));
    int* ways = calloc(n, sizeof(int));
    for (int j = 0; j < n; j++) time[j] = INT_MAX;
    time[0] = 0;
    ways[0] = 1;
    Heap heap = {0};
    heap_add(&heap, 0, 0, 0);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int a = top.a;
        if (top.key > time[a]) continue;
        for (int j = 0; j < next[a].last; j++) {
            int* street = next[a].data[j];
            int b = street[0], t = top.key + street[1];
            if (t < time[b]) {
                time[b] = t;
                ways[b] = ways[a];
                heap_add(&heap, t, b, 0);
            } else if (t == time[b]) ways[b] = (ways[b] + ways[a]) % 1000000007;
        }
    }
    return ways[n - 1];
}
`,cpp:`int fastestWays(int n, vector<vector<int>>& streets) {
    vector<vector<vector<int>>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& s : streets) {
        next[s[0]].push_back({s[1], s[2]});
        next[s[1]].push_back({s[0], s[2]});
    }
    vector<int> time(n), ways(n);
    fill(time.begin(), time.end(), INT_MAX);
    time[0] = 0;
    ways[0] = 1;
    priority_queue<vector<int>, vector<vector<int>>, greater<vector<int>>> heap;
    heap.push({0, 0});
    while (!heap.empty()) {
        vector<int> top = heap.top();
        heap.pop();
        int a = top[1];
        if (top[0] > time[a]) continue;
        for (auto& street : next[a]) {
            int b = street[0], t = top[0] + street[1];
            if (t < time[b]) {
                time[b] = t;
                ways[b] = ways[a];
                heap.push({t, b});
            } else if (t == time[b]) ways[b] = (ways[b] + ways[a]) % 1000000007;
        }
    }
    return ways[n - 1];
}
`},"mix4-1":{pseudo:`function lucky(n)
    bits = new array of n + 1 times 0
    primes = [2, 3, 5, 7, 11, 13, 17]
    count = 0
    for i from 1 to n
        bits[i] = bits[floor(i / 2)] + (i AND 1)
        if bits[i] is in primes
            count = count + 1
    return count`,java:`import java.util.*;

class Solution {
    static int lucky(int n) {
        int[] bits = new int[n + 1];
        Set<Integer> primes = Set.of(2, 3, 5, 7, 11, 13, 17);
        int count = 0;
        for (int i = 1; i <= n; i++) {
            bits[i] = bits[i >> 1] + (i & 1);
            if (primes.contains(bits[i])) count++;
        }
        return count;
    }
}
`,python:`from prelude import *


def lucky(n):
    bits = [0] * (n + 1)
    primes = [2, 3, 5, 7, 11, 13, 17]
    count = 0
    for i in range(1, n + 1):
        bits[i] = bits[i // 2] + (i & 1)
        if bits[i] in primes:
            count += 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Lucky(int n) {
        int[] bits = new int[n + 1];
        HashSet<int> primes = new HashSet<int>();
        int[] small = {2, 3, 5, 7, 11, 13, 17};
        foreach (int p in small) primes.Add(p);
        int count = 0;
        for (int i = 1; i <= n; i++) {
            bits[i] = bits[i >> 1] + (i & 1);
            if (primes.Contains(bits[i])) count++;
        }
        return count;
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int lucky(int n) {
    int* bits = calloc(n + 1, sizeof(int));
    Map primes = {0};
    int small[] = {2, 3, 5, 7, 11, 13, 17};
    for (int j = 0; j < 7; j++) {
        int p = small[j];
        map_put(&primes, p, 1);
    }
    int count = 0;
    for (int i = 1; i <= n; i++) {
        bits[i] = bits[i >> 1] + (i & 1);
        if (map_has(&primes, bits[i])) count++;
    }
    return count;
}
`,cpp:`int lucky(int n) {
    vector<int> bits(n + 1);
    unordered_set<int> primes;
    vector<int> small = {2, 3, 5, 7, 11, 13, 17};
    for (int p : small) primes.insert(p);
    int count = 0;
    for (int i = 1; i <= n; i++) {
        bits[i] = bits[i >> 1] + (i & 1);
        if (primes.count(bits[i])) count++;
    }
    return count;
}
`},"mix4-2":{pseudo:`function pack(weight, value, limit, k)
    best = new table of k + 1 by limit + 1, all 0
    for c from 1 to k
        set all of best[c] to -1
    for i from 0 to length(weight) - 1
        for c from k down to 1
            for w from limit down to weight[i]
                before = best[c - 1][w - weight[i]]
                if before >= 0
                    best[c][w] = max(best[c][w], before + value[i])
    return best[k][limit]`,java:`import java.util.*;

class Solution {
    static int pack(int[] weight, int[] value, int limit, int k) {
        int[][] best = new int[k + 1][limit + 1];
        for (int c = 1; c <= k; c++) Arrays.fill(best[c], -1);
        for (int i = 0; i < weight.length; i++) {
            for (int c = k; c > 0; c--) {
                for (int w = limit; w >= weight[i]; w--) {
                    int before = best[c - 1][w - weight[i]];
                    if (before >= 0) best[c][w] = Math.max(best[c][w], before + value[i]);
                }
            }
        }
        return best[k][limit];
    }
}
`,python:`from prelude import *


def pack(weight, value, limit, k):
    best = [[0] * (limit + 1) for _ in range(k + 1)]
    for c in range(1, k + 1):
        best[c] = [-1] * len(best[c])
    for i in range(len(weight)):
        for c in range(k, 0, -1):
            for w in range(limit, weight[i] - 1, -1):
                before = best[c - 1][w - weight[i]]
                if before >= 0:
                    best[c][w] = max(best[c][w], before + value[i])
    return best[k][limit]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Pack(int[] weight, int[] value, int limit, int k) {
        int[][] best = Enumerable.Range(0, k + 1).Select(_ => new int[limit + 1]).ToArray();
        for (int c = 1; c <= k; c++) for (int z = 0; z < best[c].Length; z++) best[c][z] = -1;
        for (int i = 0; i < weight.Length; i++) {
            for (int c = k; c > 0; c--) {
                for (int w = limit; w >= weight[i]; w--) {
                    int before = best[c - 1][w - weight[i]];
                    if (before >= 0) best[c][w] = Math.Max(best[c][w], before + value[i]);
                }
            }
        }
        return best[k][limit];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int pack(int* weight, int weightSize, int* value, int valueSize, int limit, int k) {
    int** best = grid_int(k + 1, limit + 1);
    for (int c = 1; c <= k; c++) for (int j = 0; j < limit + 1; j++) best[c][j] = -1;
    for (int i = 0; i < weightSize; i++) {
        for (int c = k; c > 0; c--) {
            for (int w = limit; w >= weight[i]; w--) {
                int before = best[c - 1][w - weight[i]];
                if (before >= 0) best[c][w] = max(best[c][w], before + value[i]);
            }
        }
    }
    return best[k][limit];
}
`,cpp:`int pack(vector<int>& weight, vector<int>& value, int limit, int k) {
    vector<vector<int>> best(k + 1, vector<int>(limit + 1));
    for (int c = 1; c <= k; c++) fill(best[c].begin(), best[c].end(), -1);
    for (int i = 0; i < (int) weight.size(); i++) {
        for (int c = k; c > 0; c--) {
            for (int w = limit; w >= weight[i]; w--) {
                int before = best[c - 1][w - weight[i]];
                if (before >= 0) best[c][w] = max(best[c][w], before + value[i]);
            }
        }
    }
    return best[k][limit];
}
`},"mix4-3":{pseudo:`function fix(typed, wanted, insertCost, deleteCost, swapCost)
    m = length(typed)
    n = length(wanted)
    dp = new table of m + 1 by n + 1, all 0
    for i from 0 to m
        for j from 0 to n
            if i == 0 or j == 0
                dp[i][j] = i * deleteCost + j * insertCost
                continue
            a = typed[i - 1]
            b = wanted[j - 1]
            best = min(dp[i - 1][j] + deleteCost, dp[i][j - 1] + insertCost)
            if a == b
                best = min(best, dp[i - 1][j - 1])
            if i > 1 and j > 1 and a == wanted[j - 2] and b == typed[i - 2]
                best = min(best, dp[i - 2][j - 2] + swapCost)
            dp[i][j] = best
    return dp[m][n]`,java:`import java.util.*;

class Solution {
    static int fix(String typed, String wanted, int insertCost, int deleteCost, int swapCost) {
        int m = typed.length(), n = wanted.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j <= n; j++) {
                if (i == 0 || j == 0) {
                    dp[i][j] = i * deleteCost + j * insertCost;
                    continue;
                }
                char a = typed.charAt(i - 1), b = wanted.charAt(j - 1);
                int best = Math.min(dp[i - 1][j] + deleteCost, dp[i][j - 1] + insertCost);
                if (a == b) best = Math.min(best, dp[i - 1][j - 1]);
                if (i > 1 && j > 1 && a == wanted.charAt(j - 2) && b == typed.charAt(i - 2)) {
                    best = Math.min(best, dp[i - 2][j - 2] + swapCost);
                }
                dp[i][j] = best;
            }
        }
        return dp[m][n];
    }
}
`,python:`from prelude import *


def fix(typed, wanted, insert_cost, delete_cost, swap_cost):
    m = len(typed)
    n = len(wanted)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0 or j == 0:
                dp[i][j] = i * delete_cost + j * insert_cost
                continue
            a = typed[i - 1]
            b = wanted[j - 1]
            best = min(dp[i - 1][j] + delete_cost, dp[i][j - 1] + insert_cost)
            if a == b:
                best = min(best, dp[i - 1][j - 1])
            if i > 1 and j > 1 and a == wanted[j - 2] and b == typed[i - 2]:
                best = min(best, dp[i - 2][j - 2] + swap_cost)
            dp[i][j] = best
    return dp[m][n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Fix(string typed, string wanted, int insertCost, int deleteCost, int swapCost) {
        int m = typed.Length, n = wanted.Length;
        int[][] dp = Enumerable.Range(0, m + 1).Select(_ => new int[n + 1]).ToArray();
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j <= n; j++) {
                if (i == 0 || j == 0) {
                    dp[i][j] = i * deleteCost + j * insertCost;
                    continue;
                }
                char a = typed[i - 1], b = wanted[j - 1];
                int best = Math.Min(dp[i - 1][j] + deleteCost, dp[i][j - 1] + insertCost);
                if (a == b) best = Math.Min(best, dp[i - 1][j - 1]);
                if (i > 1 && j > 1 && a == wanted[j - 2] && b == typed[i - 2]) {
                    best = Math.Min(best, dp[i - 2][j - 2] + swapCost);
                }
                dp[i][j] = best;
            }
        }
        return dp[m][n];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int fix(char* typed, char* wanted, int insertCost, int deleteCost, int swapCost) {
    int m = (int) strlen(typed), n = (int) strlen(wanted);
    int** dp = grid_int(m + 1, n + 1);
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 || j == 0) {
                dp[i][j] = i * deleteCost + j * insertCost;
                continue;
            }
            char a = typed[i - 1], b = wanted[j - 1];
            int best = min(dp[i - 1][j] + deleteCost, dp[i][j - 1] + insertCost);
            if (a == b) best = min(best, dp[i - 1][j - 1]);
            if (i > 1 && j > 1 && a == wanted[j - 2] && b == typed[i - 2]) {
                best = min(best, dp[i - 2][j - 2] + swapCost);
            }
            dp[i][j] = best;
        }
    }
    return dp[m][n];
}
`,cpp:`int fix(string typed, string wanted, int insertCost, int deleteCost, int swapCost) {
    int m = (int) typed.size(), n = (int) wanted.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1));
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 || j == 0) {
                dp[i][j] = i * deleteCost + j * insertCost;
                continue;
            }
            char a = typed[i - 1], b = wanted[j - 1];
            int best = min(dp[i - 1][j] + deleteCost, dp[i][j - 1] + insertCost);
            if (a == b) best = min(best, dp[i - 1][j - 1]);
            if (i > 1 && j > 1 && a == wanted[j - 2] && b == typed[i - 2]) {
                best = min(best, dp[i - 2][j - 2] + swapCost);
            }
            dp[i][j] = best;
        }
    }
    return dp[m][n];
}
`},"final-1":{pseudo:`function visible(tower)
    n = length(tower)
    count = 0
    seen = new array of n times false
    high = 0
    for i from 0 to n - 1
        if tower[i] > high
            high = tower[i]
            seen[i] = true
    high = 0
    for i from n - 1 down to 0
        if tower[i] > high
            high = tower[i]
            seen[i] = true
    for each s in seen
        if s
            count = count + 1
    return count`,java:`import java.util.*;

class Solution {
    static int visible(int[] tower) {
        int n = tower.length, count = 0;
        boolean[] seen = new boolean[n];
        for (int i = 0, high = 0; i < n; i++) {
            if (tower[i] > high) { high = tower[i]; seen[i] = true; }
        }
        for (int i = n - 1, high = 0; i >= 0; i--) {
            if (tower[i] > high) { high = tower[i]; seen[i] = true; }
        }
        for (boolean s : seen) if (s) count++;
        return count;
    }
}
`,python:`from prelude import *


def visible(tower):
    n = len(tower)
    count = 0
    seen = [False] * n
    high = 0
    for i in range(n):
        if tower[i] > high:
            high = tower[i]
            seen[i] = True
    high = 0
    for i in range(n - 1, -1, -1):
        if tower[i] > high:
            high = tower[i]
            seen[i] = True
    for s in seen:
        if s:
            count += 1
    return count
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Visible(int[] tower) {
        int n = tower.Length, count = 0;
        bool[] seen = new bool[n];
        for (int i = 0, high = 0; i < n; i++) {
            if (tower[i] > high) { high = tower[i]; seen[i] = true; }
        }
        for (int i = n - 1, high = 0; i >= 0; i--) {
            if (tower[i] > high) { high = tower[i]; seen[i] = true; }
        }
        foreach (bool s in seen) if (s) count++;
        return count;
    }
}
`,c:`int visible(int* tower, int towerSize) {
    int n = towerSize, count = 0;
    bool* seen = calloc(n, sizeof(bool));
    for (int i = 0, high = 0; i < n; i++) {
        if (tower[i] > high) { high = tower[i]; seen[i] = true; }
    }
    for (int i = n - 1, high = 0; i >= 0; i--) {
        if (tower[i] > high) { high = tower[i]; seen[i] = true; }
    }
    for (int j = 0; j < n; j++) {
        bool s = seen[j];
        if (s) count++;
    }
    return count;
}
`,cpp:`int visible(vector<int>& tower) {
    int n = (int) tower.size(), count = 0;
    vector<bool> seen(n);
    for (int i = 0, high = 0; i < n; i++) {
        if (tower[i] > high) { high = tower[i]; seen[i] = true; }
    }
    for (int i = n - 1, high = 0; i >= 0; i--) {
        if (tower[i] > high) { high = tower[i]; seen[i] = true; }
    }
    for (bool s : seen) if (s) count++;
    return count;
}
`},"final-2":{pseudo:`function drill(plan)
    rows = length(plan)
    cols = length(plan[0])
    people = 0
    last = 0
    seen = new table of rows by cols, all false
    queue = new queue
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            if plan[r][c] == 'P'
                people = people + 1
            if plan[r][c] == 'E'
                seen[r][c] = true
                queue.add([r, c])
    step = [0, 1, 0, -1, 0]
    second = 1
    while queue is not empty and people > 0
        repeat size(queue) times
            cell = queue.removeFirst()
            for d from 0 to 3
                y = cell[0] + step[d]
                x = cell[1] + step[d + 1]
                if y < 0 or x < 0 or y == rows or x == cols or seen[y][x] or plan[y][x] == '#'
                    continue
                seen[y][x] = true
                queue.add([y, x])
                if plan[y][x] == 'P'
                    people = people - 1
                    last = second
        second = second + 1
    return -1 if people > 0 else last`,java:`import java.util.*;

class Solution {
    static int drill(String[] plan) {
        int rows = plan.length, cols = plan[0].length(), people = 0, last = 0;
        boolean[][] seen = new boolean[rows][cols];
        Deque<int[]> queue = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (plan[r].charAt(c) == 'P') people++;
                if (plan[r].charAt(c) == 'E') { seen[r][c] = true; queue.add(new int[] {r, c}); }
            }
        }
        int[] step = {0, 1, 0, -1, 0};
        for (int second = 1; !queue.isEmpty() && people > 0; second++) {
            for (int i = queue.size(); i > 0; i--) {
                int[] cell = queue.poll();
                for (int d = 0; d < 4; d++) {
                    int y = cell[0] + step[d], x = cell[1] + step[d + 1];
                    if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || plan[y].charAt(x) == '#') continue;
                    seen[y][x] = true;
                    queue.add(new int[] {y, x});
                    if (plan[y].charAt(x) == 'P') { people--; last = second; }
                }
            }
        }
        return people > 0 ? -1 : last;
    }
}
`,python:`from prelude import *


def drill(plan):
    rows = len(plan)
    cols = len(plan[0])
    people = 0
    last = 0
    seen = [[False] * cols for _ in range(rows)]
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if plan[r][c] == "P":
                people += 1
            if plan[r][c] == "E":
                seen[r][c] = True
                queue.append([r, c])
    step = [0, 1, 0, -1, 0]
    second = 1
    while queue and people > 0:
        for _ in range(len(queue)):
            cell = queue.popleft()
            for d in range(4):
                y = cell[0] + step[d]
                x = cell[1] + step[d + 1]
                if y < 0 or x < 0 or y == rows or x == cols or seen[y][x] or plan[y][x] == "#":
                    continue
                seen[y][x] = True
                queue.append([y, x])
                if plan[y][x] == "P":
                    people -= 1
                    last = second
        second += 1
    return -1 if people > 0 else last
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Drill(string[] plan) {
        int rows = plan.Length, cols = plan[0].Length, people = 0, last = 0;
        bool[][] seen = Enumerable.Range(0, rows).Select(_ => new bool[cols]).ToArray();
        Queue<int[]> queue = new Queue<int[]>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (plan[r][c] == 'P') people++;
                if (plan[r][c] == 'E') { seen[r][c] = true; queue.Enqueue(new int[] {r, c}); }
            }
        }
        int[] step = {0, 1, 0, -1, 0};
        for (int second = 1; queue.Count > 0 && people > 0; second++) {
            for (int i = queue.Count; i > 0; i--) {
                int[] cell = queue.Dequeue();
                for (int d = 0; d < 4; d++) {
                    int y = (int) (cell[0] + step[d]), x = (int) (cell[1] + step[d + 1]);
                    if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || plan[y][x] == '#') continue;
                    seen[y][x] = true;
                    queue.Enqueue(new int[] {y, x});
                    if (plan[y][x] == 'P') { people--; last = second; }
                }
            }
        }
        return people > 0 ? -1 : last;
    }
}
`,c:`static bool** grid_bool(int rows, int cols) {             // a table filled with 0
    bool** a = malloc(rows * sizeof(bool*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(bool));
    return a;
}

typedef struct { int (*data)[3]; int first, last, room; } Rows;  // a growing list of up to 3 numbers each

static void rows_add(Rows* list, int a, int b, int c) {
    if (list->last == list->room) {
        list->room = list->room * 2 + 8;
        list->data = realloc(list->data, list->room * sizeof(*list->data));
    }
    int* row = list->data[list->last++];
    row[0] = a; row[1] = b; row[2] = c;
}

int drill(char** plan, int planSize) {
    int rows = planSize, cols = (int) strlen(plan[0]), people = 0, last = 0;
    bool** seen = grid_bool(rows, cols);
    Rows queue = {0};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (plan[r][c] == 'P') people++;
            if (plan[r][c] == 'E') { seen[r][c] = true; rows_add(&queue, r, c, 0); }
        }
    }
    int step[] = {0, 1, 0, -1, 0};
    for (int second = 1; queue.first != queue.last && people > 0; second++) {
        for (int i = queue.last - queue.first; i > 0; i--) {
            int cell[3];
            memcpy(cell, queue.data[queue.first++], sizeof(cell));
            for (int d = 0; d < 4; d++) {
                int y = cell[0] + step[d], x = cell[1] + step[d + 1];
                if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || plan[y][x] == '#') continue;
                seen[y][x] = true;
                rows_add(&queue, y, x, 0);
                if (plan[y][x] == 'P') { people--; last = second; }
            }
        }
    }
    return people > 0 ? -1 : last;
}
`,cpp:`int drill(vector<string>& plan) {
    int rows = (int) plan.size(), cols = (int) plan[0].size(), people = 0, last = 0;
    vector<vector<bool>> seen(rows, vector<bool>(cols));
    queue<vector<int>> queue;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (plan[r][c] == 'P') people++;
            if (plan[r][c] == 'E') { seen[r][c] = true; queue.push({r, c}); }
        }
    }
    vector<int> step = {0, 1, 0, -1, 0};
    for (int second = 1; !queue.empty() && people > 0; second++) {
        for (int i = (int) queue.size(); i > 0; i--) {
            vector<int> cell = queue.front();
            queue.pop();
            for (int d = 0; d < 4; d++) {
                int y = cell[0] + step[d], x = cell[1] + step[d + 1];
                if (y < 0 || x < 0 || y == rows || x == cols || seen[y][x] || plan[y][x] == '#') continue;
                seen[y][x] = true;
                queue.push({y, x});
                if (plan[y][x] == 'P') { people--; last = second; }
            }
        }
    }
    return people > 0 ? -1 : last;
}
`},"final-3":{pseudo:`function bestSeason(offer, k)
    o = copy of offer
    sort o by item[1]
    n = length(o)
    before = new array of n times 0   // how many offers end by the start of offer i
    for i from 0 to n - 1
        lo = 0
        hi = i
        while lo < hi
            mid = floor((lo + hi) / 2)
            if o[mid][1] > o[i][0]
                hi = mid
            else
                lo = mid + 1
        before[i] = lo
    fewer = new array of n + 1 times 0   // the best with one event less
    repeat k times
        best = new array of n + 1 times 0
        for i from 1 to n
            best[i] = max(best[i - 1], o[i - 1][2] + fewer[before[i - 1]])
        fewer = best
    return fewer[n]`,java:`import java.util.*;

class Solution {
    static long bestSeason(int[][] offer, int k) {
        int[][] o = offer.clone();
        Arrays.sort(o, Comparator.comparingInt(x -> x[1]));
        int n = o.length;
        int[] before = new int[n];                           // how many offers end by the start of offer i
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (o[mid][1] > o[i][0]) hi = mid;
                else lo = mid + 1;
            }
            before[i] = lo;
        }
        long[] fewer = new long[n + 1];                      // the best with one event less
        for (int c = 1; c <= k; c++) {
            long[] best = new long[n + 1];
            for (int i = 1; i <= n; i++) best[i] = Math.max(best[i - 1], o[i - 1][2] + fewer[before[i - 1]]);
            fewer = best;
        }
        return fewer[n];
    }
}
`,python:`from prelude import *


def best_season(offer, k):
    o = offer[:]
    o.sort(key=lambda item: item[1])
    n = len(o)
    before = [0] * n  # how many offers end by the start of offer i
    for i in range(n):
        lo = 0
        hi = i
        while lo < hi:
            mid = (lo + hi) // 2
            if o[mid][1] > o[i][0]:
                hi = mid
            else:
                lo = mid + 1
        before[i] = lo
    fewer = [0] * (n + 1)  # the best with one event less
    for _ in range(k):
        best = [0] * (n + 1)
        for i in range(1, n + 1):
            best[i] = max(best[i - 1], o[i - 1][2] + fewer[before[i - 1]])
        fewer = best
    return fewer[n]
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BestSeason(int[][] offer, int k) {
        int[][] o = (int[][]) offer.Clone();
        Array.Sort(o, (x, y) => x[1].CompareTo(y[1]));
        int n = o.Length;
        int[] before = new int[n];                           // how many offers end by the start of offer i
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (o[mid][1] > o[i][0]) hi = mid;
                else lo = mid + 1;
            }
            before[i] = lo;
        }
        long[] fewer = new long[n + 1];                      // the best with one event less
        for (int c = 1; c <= k; c++) {
            long[] best = new long[n + 1];
            for (int i = 1; i <= n; i++) best[i] = Math.Max(best[i - 1], o[i - 1][2] + fewer[before[i - 1]]);
            fewer = best;
        }
        return fewer[n];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int by_second(const void* a, const void* b) {
    int* x = *(int* const*) a;
    int* y = *(int* const*) b;
    return (x[1] > y[1]) - (x[1] < y[1]);
}

long long bestSeason(int** offer, int offerSize, int* offerColSize, int k) {
    int** o = malloc(offerSize * sizeof(int*));
    memcpy(o, offer, offerSize * sizeof(int*));
    qsort(o, offerSize, sizeof(int*), by_second);
    int n = offerSize;
    int* before = calloc(n, sizeof(int));                           // how many offers end by the start of offer i
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (o[mid][1] > o[i][0]) hi = mid;
            else lo = mid + 1;
        }
        before[i] = lo;
    }
    long long* fewer = calloc(n + 1, sizeof(long long));                      // the best with one event less
    for (int c = 1; c <= k; c++) {
        long long* best = calloc(n + 1, sizeof(long long));
        for (int i = 1; i <= n; i++) best[i] = max(best[i - 1], o[i - 1][2] + fewer[before[i - 1]]);
        fewer = best;
    }
    return fewer[n];
}
`,cpp:`long long bestSeason(vector<vector<int>>& offer, int k) {
    vector<vector<int>> o = offer;
    sort(o.begin(), o.end(), [](const vector<int>& x, const vector<int>& y) { return x[1] < y[1]; });
    int n = (int) o.size();
    vector<int> before(n);                           // how many offers end by the start of offer i
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (o[mid][1] > o[i][0]) hi = mid;
            else lo = mid + 1;
        }
        before[i] = lo;
    }
    vector<long long> fewer(n + 1);                      // the best with one event less
    for (int c = 1; c <= k; c++) {
        vector<long long> best(n + 1);
        for (int i = 1; i <= n; i++) best[i] = max(best[i - 1], o[i - 1][2] + fewer[before[i - 1]]);
        fewer = best;
    }
    return fewer[n];
}
`}};export{e as default};