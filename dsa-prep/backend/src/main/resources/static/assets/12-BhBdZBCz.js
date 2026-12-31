var e={n1121:{question:"A path has many parts. `climb[i]` is the number of metres that you climb in part i. It is 0 if the part is flat.\nToday you want to climb at most `limit` metres in total. You start at any part, and you walk without leaving out a part.\nReturn the largest number of parts that you can walk.",limits:`- 1 to 100,000 parts, climb from 0 to 10,000
- limit from 0 to 1,000,000,000`,note:`The parts 0, 35, 10 and 5 climb exactly 50 metres. That is 4 parts. With the 20 before them, it is too much. In the second example, no part is possible.`,hints:[`If a walk is too steep, does it help to make it longer?`,`Let one part in on the right. If the sum is too large, let parts out on the left.`,`Use a loop to let parts out, because one is not always enough. The window can become empty.`],solution:`Grow the window by one part on the right and add its climb. While the sum is larger than the limit, take away parts on the left. After that, the window is allowed, so compare its length with the best. The climb is never negative, so a longer window can never have a smaller sum, and the left side never has to go back. Time O(n), memory O(1).`,tests:{sig:`int longestWalk(int[] climb, int limit)`,tests:[[[[20,0,35,10,5,40,0],50],`4`],[[[9,8],5],`0`],[[[1],3],`1`],[[[1,1,2],4],`3`],[[[0,2,2,4,2],7],`3`],[[[0,0,1,3,4,5],7],`4`],[[[4,2,1,1,3,4,6,0],11],`5`],[[[0,0,3,1,3,3,2,2,4,2],3],`3`],[[[9,0,9,8,10,5,2,0,2,5,4,5],17],`5`],[[[0,7,5,9,5,0,4,1,2,12,12,1,10,12],4],`2`],[[[6,4,6,4,14,6,12,7,4,5,7,4,10,6,5,8],23],`4`]],seed:121,speed:`18085`},answers:{java:`import java.util.*;

class Solution {
    static int longestWalk(int[] climb, int limit) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < climb.length; right++) {
            sum += climb[right];
            while (sum > limit) {
                sum -= climb[left];
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,pseudo:`function longestWalk(climb, limit)
    left = 0
    sum = 0
    best = 0
    for right from 0 to length(climb) - 1
        sum = sum + climb[right]
        while sum > limit
            sum = sum - climb[left]
            left = left + 1
        best = max(best, right - left + 1)
    return best`,python:`from prelude import *


def longest_walk(climb, limit):
    left = 0
    total = 0
    best = 0
    for right in range(len(climb)):
        total += climb[right]
        while total > limit:
            total -= climb[left]
            left += 1
        best = max(best, right - left + 1)
    return best
`,cpp:`int longestWalk(vector<int>& climb, int limit) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < (int) climb.size(); right++) {
        sum += climb[right];
        while (sum > limit) {
            sum -= climb[left];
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
    public static int LongestWalk(int[] climb, int limit) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < climb.Length; right++) {
            sum += climb[right];
            while (sum > limit) {
                sum -= climb[left];
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestWalk(int* climb, int climbSize, int limit) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < climbSize; right++) {
        sum += climb[right];
        while (sum > limit) {
            sum -= climb[left];
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`}},n1122:{question:`Dogs walk past a camera, one after another. \`breed\` is a text with one letter for the breed of each dog.
You cut out one part of the film. In this part, **at most one breed** may appear more than once, but this breed may appear as often as it likes. All other breeds may appear at most once.
Return the largest number of dogs in such a part.`,limits:`- 1 to 100,000 dogs, breeds from a to z`,note:`"abacb" is not allowed, because a and b both appear twice. In "bacbd" only the breed b appears twice, so it is allowed. That is 5 dogs, and all 6 dogs together are not allowed.`,hints:[`When is a window not allowed? Say it with a number.`,`Count the breeds that appear at least twice in the window. This number may be 0 or 1.`,`The number goes up when a counter becomes 2. It goes down when a counter falls back to 1.`],solution:`Keep a counter for each breed, and the number of breeds that appear at least twice. A new dog on the right can raise this number, if its counter becomes 2. While the number is larger than 1, let dogs out on the left. If a counter falls to 1, the number goes down. After that, compare the length with the best. Time O(n), and the memory is O(1), because there are only 26 letters.`,tests:{sig:`int longestFilm(String breed)`,tests:[[[`abacbd`],`5`],[[`aabb`],`3`],[[`aa`],`2`],[[`accacd`],`5`],[[`dbcaceedaa`],`6`],[[`dbcdbdbbedea`],`5`],[[`ccacabdddabeadea`],`6`],[[`aedcdbebccbebdbbeeac`],`7`],[[`ddeedccaacbabbdadbbbadea`],`6`],[[`ddeedbddcacddbdbeaadbddbeabe`],`7`],[[`cbbdaeeedbebacbeeeeeeeeadbaeccbe`],`12`]],seed:122,speed:`78`},answers:{java:`import java.util.*;

class Solution {
    static int longestFilm(String breed) {
        int[] count = new int[26];
        int left = 0, repeated = 0, best = 0;
        for (int right = 0; right < breed.length(); right++) {
            int added = breed.charAt(right) - 'a';
            count[added]++;
            if (count[added] == 2) repeated++;
            while (repeated > 1) {
                int gone = breed.charAt(left) - 'a';
                count[gone]--;
                if (count[gone] == 1) repeated--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,pseudo:`function longestFilm(breed)
    count = new array of 26 times 0
    left = 0
    repeated = 0
    best = 0
    for right from 0 to length(breed) - 1
        added = breed[right] - 'a'
        count[added] = count[added] + 1
        if count[added] == 2
            repeated = repeated + 1
        while repeated > 1
            gone = breed[left] - 'a'
            count[gone] = count[gone] - 1
            if count[gone] == 1
                repeated = repeated - 1
            left = left + 1
        best = max(best, right - left + 1)
    return best`,python:`from prelude import *


def longest_film(breed):
    count = [0] * 26
    left = 0
    repeated = 0
    best = 0
    for right in range(len(breed)):
        added = ord(breed[right]) - ord("a")
        count[added] += 1
        if count[added] == 2:
            repeated += 1
        while repeated > 1:
            gone = ord(breed[left]) - ord("a")
            count[gone] -= 1
            if count[gone] == 1:
                repeated -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,cpp:`int longestFilm(string breed) {
    vector<int> count(26);
    int left = 0, repeated = 0, best = 0;
    for (int right = 0; right < (int) breed.size(); right++) {
        int added = breed[right] - 'a';
        count[added]++;
        if (count[added] == 2) repeated++;
        while (repeated > 1) {
            int gone = breed[left] - 'a';
            count[gone]--;
            if (count[gone] == 1) repeated--;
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
    public static int LongestFilm(string breed) {
        int[] count = new int[26];
        int left = 0, repeated = 0, best = 0;
        for (int right = 0; right < breed.Length; right++) {
            int added = breed[right] - 'a';
            count[added]++;
            if (count[added] == 2) repeated++;
            while (repeated > 1) {
                int gone = breed[left] - 'a';
                count[gone]--;
                if (count[gone] == 1) repeated--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestFilm(char* breed) {
    int* count = calloc(26, sizeof(int));
    int left = 0, repeated = 0, best = 0;
    for (int right = 0; right < (int) strlen(breed); right++) {
        int added = breed[right] - 'a';
        count[added]++;
        if (count[added] == 2) repeated++;
        while (repeated > 1) {
            int gone = breed[left] - 'a';
            count[gone]--;
            if (count[gone] == 1) repeated--;
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`}},n1123:{question:"`weather` is a text with one letter for each day: `s` for sun, `r` for rain, and `t` for a storm.\nYou plan a hike on neighbouring days. On a sunny day you need nothing. On a rainy day you need one umbrella, and you can use it only once. You have `u` umbrellas. In a storm you can’t hike, but **once** in the whole hike you may stay in a hut for one stormy day.\nReturn the largest number of days of the hike. The day in the hut counts too.",limits:`- 1 to 100,000 days
- u from 0 to 100,000`,note:`The days "srts" need one umbrella and one day in the hut. That is 4 days. With the next day "r" you would need a second umbrella. In the second example, one day in the hut is the whole hike.`,hints:[`There are two rules. Keep one counter for each.`,`The window is not allowed if it has more than u rainy days, or more than one storm.`,`While one of the rules is broken, let days out on the left.`],solution:`Count the rainy days and the storms in the window. Let one day in on the right. While there are more than u rainy days or more than one storm, let a day out on the left and lower its counter. Then compare the length with the best. Both counters can only fall when the window shrinks, so the left side never goes back. Time O(n), memory O(1).`,tests:{sig:`int longestHike(String weather, int u)`,tests:[[[`srtsrrs`,1],`4`],[[`tt`,0],`1`],[[`tt`,2],`1`],[[`ssrt`,2],`4`],[[`sttrsr`,2],`4`],[[`srrssst`,2],`7`],[[`rrrssrrrt`,1],`3`],[[`ssrrrssrsrs`,2],`6`],[[`ssttrtsrrttss`,1],`3`],[[`ssrsrttssrrtrtt`,2],`6`],[[`tsrstrrrtsrssrrrr`,0],`2`]],seed:123,speed:`9374`},answers:{java:`import java.util.*;

class Solution {
    static int longestHike(String weather, int u) {
        int left = 0, rain = 0, storms = 0, best = 0;
        for (int right = 0; right < weather.length(); right++) {
            char added = weather.charAt(right);
            if (added == 'r') rain++;
            if (added == 't') storms++;
            while (rain > u || storms > 1) {
                char gone = weather.charAt(left);
                if (gone == 'r') rain--;
                if (gone == 't') storms--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,pseudo:`function longestHike(weather, u)
    left = 0
    rain = 0
    storms = 0
    best = 0
    for right from 0 to length(weather) - 1
        added = weather[right]
        if added == 'r'
            rain = rain + 1
        if added == 't'
            storms = storms + 1
        while rain > u or storms > 1
            gone = weather[left]
            if gone == 'r'
                rain = rain - 1
            if gone == 't'
                storms = storms - 1
            left = left + 1
        best = max(best, right - left + 1)
    return best`,python:`from prelude import *


def longest_hike(weather, u):
    left = 0
    rain = 0
    storms = 0
    best = 0
    for right in range(len(weather)):
        added = weather[right]
        if added == "r":
            rain += 1
        if added == "t":
            storms += 1
        while rain > u or storms > 1:
            gone = weather[left]
            if gone == "r":
                rain -= 1
            if gone == "t":
                storms -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,cpp:`int longestHike(string weather, int u) {
    int left = 0, rain = 0, storms = 0, best = 0;
    for (int right = 0; right < (int) weather.size(); right++) {
        char added = weather[right];
        if (added == 'r') rain++;
        if (added == 't') storms++;
        while (rain > u || storms > 1) {
            char gone = weather[left];
            if (gone == 'r') rain--;
            if (gone == 't') storms--;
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
    public static int LongestHike(string weather, int u) {
        int left = 0, rain = 0, storms = 0, best = 0;
        for (int right = 0; right < weather.Length; right++) {
            char added = weather[right];
            if (added == 'r') rain++;
            if (added == 't') storms++;
            while (rain > u || storms > 1) {
                char gone = weather[left];
                if (gone == 'r') rain--;
                if (gone == 't') storms--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestHike(char* weather, int u) {
    int left = 0, rain = 0, storms = 0, best = 0;
    for (int right = 0; right < (int) strlen(weather); right++) {
        char added = weather[right];
        if (added == 'r') rain++;
        if (added == 't') storms++;
        while (rain > u || storms > 1) {
            char gone = weather[left];
            if (gone == 'r') rain--;
            if (gone == 't') storms--;
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`}},n1124:{question:"People stand in a queue for a lift. `weight[i]` is the weight of person i, and `group[i]` is the number of their group of friends.\nThe lift takes neighbours from the queue. Together they may weigh at most `limit` kilos, and they may come from at most **two different groups**.\nReturn the largest number of people who can ride together.",limits:`- 1 to 100,000 people, weights from 1 to 200
- groups from 1 to 1,000,000,000
- limit from 1 to 20,000,000`,note:`The persons 2 to 5 weigh 50 + 80 + 40 + 30 = 200, and they come from the groups 2 and 3. That is 4 people. With the person before them, there would be three groups.`,hints:[`Again there are two rules. What do you need to know about the window for each of them?`,`Keep the total weight, and a map that counts the people of each group in the window.`,`If the counter of a group becomes 0, delete it from the map. Then the size of the map is the number of groups.`],solution:`Keep the total weight of the window, and a map that counts how many people of each group are inside. Let one person in on the right. While the weight is too large or the map has more than two groups, let a person out on the left. If the counter of a group becomes 0, delete the group. Then compare the length with the best. Time O(n). The map never has more than three entries, so the memory is O(1).`,tests:{sig:`int mostPeople(int[] weight, int[] group, int limit)`,tests:[[[[60,70,50,80,40,30],[1,1,2,2,3,2],250],`4`],[[[90],[5],80],`0`],[[[8],[4],21],`1`],[[[9,2,4],[4,3,1],26],`2`],[[[8,6,5,2,9],[1,3,2,2,1],27],`3`],[[[8,8,8,7,9,3],[2,3,2,2,1,2],15],`2`],[[[8,2,9,4,9,5,8,8],[2,4,3,4,4,1,3,2],15],`3`],[[[8,1,1,2,7,9,9,9,4,9],[1,3,3,4,4,4,4,1,3,1],15],`4`],[[[8,8,5,8,3,5,5,3,2,4,6,8],[2,1,3,4,1,2,4,3,1,4,2,3],21],`2`],[[[5,7,4,2,1,3,2,1,4,9,1,4,2,5],[1,1,4,4,2,4,1,2,1,2,2,2,2,4],19],`5`],[[[5,2,7,1,7,8,4,7,7,1,4,6,6,4,2,4],[4,4,2,1,2,3,1,3,1,1,1,4,3,1,4,3],17],`3`]],seed:124,speed:`7017`},answers:{java:`import java.util.*;

class Solution {
    static int mostPeople(int[] weight, int[] group, int limit) {
        Map<Integer, Integer> inside = new HashMap<>();
        int left = 0, total = 0, best = 0;
        for (int right = 0; right < weight.length; right++) {
            total += weight[right];
            inside.merge(group[right], 1, Integer::sum);
            while (total > limit || inside.size() > 2) {
                total -= weight[left];
                int g = group[left];
                inside.put(g, inside.get(g) - 1);
                if (inside.get(g) == 0) inside.remove(g);
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,pseudo:`function mostPeople(weight, group, limit)
    inside = new map
    left = 0
    total = 0
    best = 0
    for right from 0 to length(weight) - 1
        total = total + weight[right]
        inside[group[right]] = (inside[group[right]] or 0) + 1
        while total > limit or size(inside) > 2
            total = total - weight[left]
            g = group[left]
            inside[g] = inside[g] - 1
            if inside[g] == 0
                remove g from inside
            left = left + 1
        best = max(best, right - left + 1)
    return best`,python:`from prelude import *


def most_people(weight, group, limit):
    inside = {}
    left = 0
    total = 0
    best = 0
    for right in range(len(weight)):
        total += weight[right]
        inside[group[right]] = inside.get(group[right], 0) + 1
        while total > limit or len(inside) > 2:
            total -= weight[left]
            g = group[left]
            inside[g] -= 1
            if inside[g] == 0:
                del inside[g]
            left += 1
        best = max(best, right - left + 1)
    return best
`,cpp:`int mostPeople(vector<int>& weight, vector<int>& group, int limit) {
    unordered_map<int, int> inside;
    int left = 0, total = 0, best = 0;
    for (int right = 0; right < (int) weight.size(); right++) {
        total += weight[right];
        ++inside[group[right]];
        while (total > limit || (int) inside.size() > 2) {
            total -= weight[left];
            int g = group[left];
            inside[g] = inside[g] - 1;
            if (inside[g] == 0) inside.erase(g);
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
    public static int MostPeople(int[] weight, int[] group, int limit) {
        Dictionary<int, int> inside = new Dictionary<int, int>();
        int left = 0, total = 0, best = 0;
        for (int right = 0; right < weight.Length; right++) {
            total += weight[right];
            inside[group[right]] = Get(inside, group[right]) + 1;
            while (total > limit || inside.Count > 2) {
                total -= weight[left];
                int g = group[left];
                inside[g] = inside[g] - 1;
                if (inside[g] == 0) inside.Remove(g);
                left++;
            }
            best = Math.Max(best, right - left + 1);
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

int mostPeople(int* weight, int weightSize, int* group, int groupSize, int limit) {
    Map inside = {0};
    int left = 0, total = 0, best = 0;
    for (int right = 0; right < weightSize; right++) {
        total += weight[right];
        map_add(&inside, group[right], 1);
        while (total > limit || inside.size > 2) {
            total -= weight[left];
            int g = group[left];
            map_put(&inside, g, map_get(&inside, g) - 1);
            if (map_get(&inside, g) == 0) map_remove(&inside, g);
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}
`}}};export{e as default};