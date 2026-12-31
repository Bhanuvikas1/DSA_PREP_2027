var e={n1011:{question:"A parrot listens to people. When it hears a word for the first time, it only remembers it. When it hears the word again, it says the word out loud, and then it forgets it. After that, the word is new for the parrot again.\n`heard` is the list of words in the order in which the parrot hears them. Return how many times the parrot speaks.",limits:`- 1 to 100,000 words, each with 1 to 10 small letters`,note:`It speaks at the second "hello" and forgets it. The third "hello" is new again. Then it speaks at the second "tea" and at the fourth "hello".`,hints:[`What does the parrot have to know when it hears a word?`,`Keep the words that it remembers in a set. Saying a word also means taking it out of the set.`],solution:`Keep a set of the words that the parrot remembers. For each word, ask if it is in the set. If yes, count one and remove the word. If no, add it. Each word takes about one step, so the time is O(n), and the set needs O(n) memory.`,tests:{sig:`int timesSpoken(String[] heard)`,tests:[[[[`hello`,`tea`,`hello`,`hello`,`tea`,`hello`]],`3`],[[[`good`,`day`]],`0`],[[[`b`]],`0`],[[[`b`,`d`,`c`]],`0`],[[[`c`,`a`,`a`,`a`,`a`]],`2`],[[[`a`,`a`,`c`,`b`,`a`,`a`]],`2`],[[[`b`,`b`,`d`,`b`,`d`,`d`,`a`,`c`]],`2`],[[[`a`,`d`,`b`,`a`,`c`,`b`,`c`,`b`,`c`,`a`]],`3`],[[[`a`,`d`,`a`,`d`,`a`,`c`,`a`,`d`,`d`,`d`,`d`,`a`]],`5`],[[[`d`,`b`,`c`,`d`,`a`,`b`,`c`,`d`,`d`,`d`,`b`,`a`,`c`,`a`]],`5`],[[[`a`,`b`,`b`,`b`,`d`,`a`,`a`,`d`,`c`,`c`,`c`,`a`,`b`,`b`,`b`,`c`]],`8`]],seed:11,speed:`49754`},answers:{java:`import java.util.*;

class Solution {
    static int timesSpoken(String[] heard) {
        Set<String> remembered = new HashSet<>();
        int spoken = 0;
        for (String word : heard) {
            if (remembered.contains(word)) {
                spoken++;
                remembered.remove(word);
            } else {
                remembered.add(word);
            }
        }
        return spoken;
    }
}
`,pseudo:`function timesSpoken(heard)
    remembered = new set
    spoken = 0
    for each word in heard
        if word is in remembered
            spoken = spoken + 1
            remove word from remembered
        else
            remembered.add(word)
    return spoken`,python:`from prelude import *


def times_spoken(heard):
    remembered = set()
    spoken = 0
    for word in heard:
        if word in remembered:
            spoken += 1
            remembered.remove(word)
        else:
            remembered.add(word)
    return spoken
`,cpp:`int timesSpoken(vector<string>& heard) {
    unordered_set<string> remembered;
    int spoken = 0;
    for (const string& word : heard) {
        if (remembered.count(word)) {
            spoken++;
            remembered.erase(word);
        } else {
            remembered.insert(word);
        }
    }
    return spoken;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int TimesSpoken(string[] heard) {
        HashSet<string> remembered = new HashSet<string>();
        int spoken = 0;
        foreach (string word in heard) {
            if (remembered.Contains(word)) {
                spoken++;
                remembered.Remove(word);
            } else {
                remembered.Add(word);
            }
        }
        return spoken;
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

// A word with up to 10 small letters as one number.
static long long number_of(const char* word) {
    long long number = 0;
    for (int i = 0; word[i]; i++) number = number * 27 + (word[i] - 'a' + 1);
    return number;
}

int timesSpoken(char** heard, int heardSize) {
    Map remembered = {0};                                        // 1 if the parrot remembers the word
    int spoken = 0;
    for (int i = 0; i < heardSize; i++) {
        long long word = number_of(heard[i]);
        if (map_get(&remembered, word) == 1) {
            spoken++;
            map_put(&remembered, word, 0);
        } else {
            map_put(&remembered, word, 1);
        }
    }
    return spoken;
}
`}},n1012:{question:`Mia and Leo collect stickers. They open packets in turns, and Mia opens the first one. Each packet has one sticker.
Whoever opens the packet keeps the sticker if it is missing in their own album. If they already have it, they give it to the other child. If the other child has it too, the sticker goes into the bin.
\`stickers[i]\` is the number of the sticker in packet i. Return how many stickers end up in the bin.`,limits:`- 1 to 100,000 packets, sticker numbers from 1 to 10^9`,note:`Mia keeps the first 7, and Leo keeps the second 7. The third 7 goes into the bin. Leo keeps the 4. The fifth sticker is a 7 again, so it goes into the bin. Leo has the 4 already and gives the next one to Mia. The last 4 goes into the bin.`,hints:[`How do you know quickly if a child has a sticker?`,`Use one set for each album. The position of the packet, even or odd, tells you who opens it.`],solution:`Keep one set for each child. For packet i, the opener is Mia if i is even, and Leo if i is odd. Try the album of the opener first, and then the other one. If both have the sticker, count it. This is a few lookups for each packet, so O(n) time and O(n) memory.
There is also a shortcut: a sticker goes into the bin exactly when it was seen at least twice before.`,tests:{sig:`int inTheBin(int[] stickers)`,tests:[[[[7,7,7,4,7,4,4]],`3`],[[[1,2,3]],`0`],[[[1]],`0`],[[[4,4,1]],`0`],[[[2,1,2,1,3]],`0`],[[[2,3,1,4,4,2]],`0`],[[[2,3,4,1,1,3,3,2]],`1`],[[[2,3,2,1,4,2,2,1,3,1]],`3`],[[[1,1,3,2,4,2,3,1,2,1,3,4]],`4`],[[[4,4,2,2,3,3,1,4,1,2,2,4,2,3]],`6`],[[[4,4,1,1,4,3,1,2,3,4,4,1,2,3,1,2]],`8`]],seed:12,speed:`34679`},answers:{java:`import java.util.*;

class Solution {
    static int inTheBin(int[] stickers) {
        Set<Integer> mia = new HashSet<>();
        Set<Integer> leo = new HashSet<>();
        int bin = 0;
        for (int i = 0; i < stickers.length; i++) {
            int s = stickers[i];
            boolean miaNeeds = !mia.contains(s);
            boolean leoNeeds = !leo.contains(s);
            if (miaNeeds && (i % 2 == 0 || !leoNeeds)) {
                mia.add(s);
            } else if (leoNeeds) {
                leo.add(s);
            } else {
                bin++;
            }
        }
        return bin;
    }
}
`,pseudo:`function inTheBin(stickers)
    mia = new set
    leo = new set
    bin = 0
    for i from 0 to length(stickers) - 1
        s = stickers[i]
        miaNeeds = s is not in mia
        leoNeeds = s is not in leo
        if miaNeeds and (i % 2 == 0 or not leoNeeds)
            mia.add(s)
        else if leoNeeds
            leo.add(s)
        else
            bin = bin + 1
    return bin`,python:`from prelude import *


def in_the_bin(stickers):
    mia = set()
    leo = set()
    bin_ = 0
    for i in range(len(stickers)):
        s = stickers[i]
        mia_needs = s not in mia
        leo_needs = s not in leo
        if mia_needs and (i % 2 == 0 or not leo_needs):
            mia.add(s)
        elif leo_needs:
            leo.add(s)
        else:
            bin_ += 1
    return bin_
`,cpp:`int inTheBin(vector<int>& stickers) {
    unordered_set<int> mia;
    unordered_set<int> leo;
    int bin = 0;
    for (int i = 0; i < (int) stickers.size(); i++) {
        int s = stickers[i];
        bool miaNeeds = !mia.count(s);
        bool leoNeeds = !leo.count(s);
        if (miaNeeds && (i % 2 == 0 || !leoNeeds)) {
            mia.insert(s);
        } else if (leoNeeds) {
            leo.insert(s);
        } else {
            bin++;
        }
    }
    return bin;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int InTheBin(int[] stickers) {
        HashSet<int> mia = new HashSet<int>();
        HashSet<int> leo = new HashSet<int>();
        int bin = 0;
        for (int i = 0; i < stickers.Length; i++) {
            int s = stickers[i];
            bool miaNeeds = !mia.Contains(s);
            bool leoNeeds = !leo.Contains(s);
            if (miaNeeds && (i % 2 == 0 || !leoNeeds)) {
                mia.Add(s);
            } else if (leoNeeds) {
                leo.Add(s);
            } else {
                bin++;
            }
        }
        return bin;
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

int inTheBin(int* stickers, int stickersSize) {
    Map mia = {0};
    Map leo = {0};
    int bin = 0;
    for (int i = 0; i < stickersSize; i++) {
        int s = stickers[i];
        bool miaNeeds = !map_has(&mia, s);
        bool leoNeeds = !map_has(&leo, s);
        if (miaNeeds && (i % 2 == 0 || !leoNeeds)) {
            map_put(&mia, s, 1);
        } else if (leoNeeds) {
            map_put(&leo, s, 1);
        } else {
            bin++;
        }
    }
    return bin;
}
`}},n1013:{question:"You listen to the radio for a whole day. A song is a surprise if it was not played before on this day.\n`songs[i]` is the number of the song at place i. Return the largest number of surprises that come directly one after the other.",limits:`- 1 to 100,000 songs, song numbers from 1 to 10^9`,note:`5 and 8 are surprises. The second 5 is not. Then 2, 9 and 4 are three surprises in a row. The 8 is not a surprise, because it was played at the start.`,hints:[`When is a song a surprise? Which tool answers this in one step?`,`Count the surprises in a row. Set the counter back to 0 when a song is not new. But never empty the set.`],solution:`Keep a set of all songs so far, and a counter for the surprises in a row. If the song is new, add it to the set, make the counter one larger, and compare it with the best. If it is not new, the counter goes back to 0. The set stays as it is, because an old song stays old for the whole day. Time O(n), memory O(n).`,tests:{sig:`int longestSurprise(int[] songs)`,tests:[[[[5,8,5,2,9,4,8,1]],`3`],[[[3,3,3]],`1`],[[[3]],`1`],[[[1,1,1]],`1`],[[[4,2,3,2,2]],`3`],[[[5,1,5,4,1,5]],`2`],[[[4,3,5,6,2,4,6,4]],`5`],[[[8,5,7,8,4,6,6,3,8,7]],`3`],[[[6,6,10,6,1,7,5,1,2,8,6,1]],`3`],[[[1,10,12,12,7,11,9,10,8,4,10,7,4,10]],`3`],[[[11,5,4,11,12,15,10,1,14,14,7,7,7,8,12,5]],`5`]],seed:13,speed:`1652`},answers:{java:`import java.util.*;

class Solution {
    static int longestSurprise(int[] songs) {
        Set<Integer> played = new HashSet<>();
        int row = 0, best = 0;
        for (int song : songs) {
            if (played.contains(song)) {
                row = 0;
            } else {
                played.add(song);
                row++;
                best = Math.max(best, row);
            }
        }
        return best;
    }
}
`,pseudo:`function longestSurprise(songs)
    played = new set
    row = 0
    best = 0
    for each song in songs
        if song is in played
            row = 0
        else
            played.add(song)
            row = row + 1
            best = max(best, row)
    return best`,python:`from prelude import *


def longest_surprise(songs):
    played = set()
    row = 0
    best = 0
    for song in songs:
        if song in played:
            row = 0
        else:
            played.add(song)
            row += 1
            best = max(best, row)
    return best
`,cpp:`int longestSurprise(vector<int>& songs) {
    unordered_set<int> played;
    int row = 0, best = 0;
    for (int song : songs) {
        if (played.count(song)) {
            row = 0;
        } else {
            played.insert(song);
            row++;
            best = max(best, row);
        }
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestSurprise(int[] songs) {
        HashSet<int> played = new HashSet<int>();
        int row = 0, best = 0;
        foreach (int song in songs) {
            if (played.Contains(song)) {
                row = 0;
            } else {
                played.Add(song);
                row++;
                best = Math.Max(best, row);
            }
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
static bool map_has(Map* m, long long key) {
    return m->size > 0 && m->used[map_slot(m, key)];
}

int longestSurprise(int* songs, int songsSize) {
    Map played = {0};
    int row = 0, best = 0;
    for (int i = 0; i < songsSize; i++) {
        int song = songs[i];
        if (map_has(&played, song)) {
            row = 0;
        } else {
            map_put(&played, song, 1);
            row++;
            best = max(best, row);
        }
    }
    return best;
}
`}},n1014:{question:`You find a box with old bus tickets, sorted by date. \`tickets[i] = [from, to]\` are the numbers of two different towns.
A round trip is a ticket from town a to town b, together with a later ticket from b back to a. Each ticket can belong to only one round trip.
Return the largest number of round trips that you can make with the tickets.`,limits:`- 1 to 100,000 tickets, town numbers from 1 to 100,000`,note:`The first ticket 1 to 2 goes with the first ticket 2 to 1. The second ticket 2 to 1 goes with the next ticket 1 to 2. And 3 to 1 goes with 1 to 3.`,hints:[`You hold a ticket from b to a. What must its partner look like? Did you see it before?`,`There can be several equal tickets that are still waiting. So count them in a map, with the pair of towns as the key.`,`If a partner is waiting, use it and make its counter smaller. If not, your ticket waits.`],solution:`Walk through the tickets, and keep a map with the tickets that still wait for their way back. For the ticket [a, b], look up [b, a]. If one is waiting, count a round trip and take one away. If not, add [a, b] to the waiting ones. Using a partner at once is never worse, because all tickets between the same two towns are worth the same.
To use a pair as a key, you can turn it into one number: a × 100,001 + b. Time O(n), memory O(n).`,tests:{sig:`int roundTrips(int[][] tickets)`,tests:[[[[[1,2],[3,1],[2,1],[2,1],[1,2],[1,3]]],`3`],[[[[1,2],[1,2]]],`0`],[[[[2,1]]],`0`],[[[[3,2],[3,1],[3,2]]],`0`],[[[[2,3],[3,2],[3,2],[3,2],[1,3]]],`1`],[[[[3,1],[3,2],[2,3],[1,2],[2,3],[1,2]]],`1`],[[[[1,3],[2,1],[2,3],[2,3],[2,1],[2,3],[3,1],[1,3]]],`1`],[[[[3,1],[2,3],[1,2],[1,3],[3,1],[2,3],[1,3],[1,2],[2,3],[1,2]]],`2`],[[[[3,1],[1,3],[1,2],[2,3],[2,3],[1,2],[1,3],[2,1],[3,1],[2,1],[1,2],[1,3]]],`4`],[[[[3,1],[2,1],[3,1],[1,3],[3,1],[1,3],[2,1],[1,2],[2,3],[3,1],[1,3],[2,1],[3,1],[3,1]]],`4`],[[[[1,2],[1,2],[3,2],[2,1],[2,3],[1,3],[3,2],[3,1],[3,1],[3,2],[1,3],[2,3],[1,3],[1,2],[2,1],[3,1]]],`7`]],seed:14,speed:`24984`},answers:{java:`import java.util.*;

class Solution {
    static int roundTrips(int[][] tickets) {
        Map<Long, Integer> waiting = new HashMap<>();
        int trips = 0;
        for (int[] t : tickets) {
            long back = t[1] * 100001L + t[0];
            long there = t[0] * 100001L + t[1];
            if (waiting.getOrDefault(back, 0) > 0) {
                trips++;
                waiting.merge(back, -1, Integer::sum);
            } else {
                waiting.merge(there, 1, Integer::sum);
            }
        }
        return trips;
    }
}
`,pseudo:`function roundTrips(tickets)
    waiting = new map
    trips = 0
    for each t in tickets
        back = t[1] * 100001 + t[0]
        there = t[0] * 100001 + t[1]
        if (waiting[back] or 0) > 0
            trips = trips + 1
            waiting[back] = waiting[back] - 1
        else
            waiting[there] = (waiting[there] or 0) + 1
    return trips`,python:`from prelude import *


def round_trips(tickets):
    waiting = {}
    trips = 0
    for t in tickets:
        back = t[1] * 100001 + t[0]
        there = t[0] * 100001 + t[1]
        if waiting.get(back, 0) > 0:
            trips += 1
            waiting[back] -= 1
        else:
            waiting[there] = waiting.get(there, 0) + 1
    return trips
`,cpp:`int roundTrips(vector<vector<int>>& tickets) {
    unordered_map<long long, int> waiting;
    int trips = 0;
    for (auto& t : tickets) {
        long long back = t[1] * 100001LL + t[0];
        long long there = t[0] * 100001LL + t[1];
        if (waiting[back] > 0) {
            trips++;
            --waiting[back];
        } else {
            ++waiting[there];
        }
    }
    return trips;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int RoundTrips(int[][] tickets) {
        Dictionary<long, int> waiting = new Dictionary<long, int>();
        int trips = 0;
        foreach (int[] t in tickets) {
            long back = t[1] * 100001L + t[0];
            long there = t[0] * 100001L + t[1];
            if (Get(waiting, back) > 0) {
                trips++;
                waiting[back] = Get(waiting, back) - 1;
            } else {
                waiting[there] = Get(waiting, there) + 1;
            }
        }
        return trips;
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

int roundTrips(int** tickets, int ticketsSize, int* ticketsColSize) {
    Map waiting = {0};
    int trips = 0;
    for (int i = 0; i < ticketsSize; i++) {
        int* t = tickets[i];
        long long back = t[1] * 100001LL + t[0];
        long long there = t[0] * 100001LL + t[1];
        if (map_get(&waiting, back) > 0) {
            trips++;
            map_add(&waiting, back, -1);
        } else {
            map_add(&waiting, there, 1);
        }
    }
    return trips;
}
`}}};export{e as default};