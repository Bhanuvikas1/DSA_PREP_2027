var e={n1651:JSON.parse('{"question":"In a village, many people have more than one name. Each `same[i]` = [x, y] says that the names x and y belong to the same person. If x is y, and y is z, then x is z too.\\nThe list `guests` holds the names on a guest list. Return how many different people are on it. A name that is not in `same` belongs to a person of its own.","limits":"- 0 to 20,000 pairs, 1 to 20,000 guests\\n- names have 1 to 10 small letters","note":"bob and bert are the same person, because both are robert. So there are three people: bob, liz and tom.","hints":["Union-find works with numbers. How do you get from names to numbers?","Give each new name the next free number, and remember it in a map.","Join the numbers of each pair. At the end, count the different leaders of the guests."],"solution":"Give each name a number: a map tells you the number, and a new name gets the next one. Then join the two numbers of each pair with union-find. For each guest, find the leader. Count a leader only the first time that you see it. With m names in all lists together, the time is almost O(m), and the memory is O(m).","tests":{"sig":"int differentPeople(String[][] same, String[] guests)","tests":[[[[["bob","robert"],["liz","beth"],["robert","bert"]],["bob","liz","bert","tom","bob"]],"3"],[[[["ann","anna"]],["ann","anna"]],"1"],[[[["g","i"]],["b"]],"1"],[[[["j","i"],["j","h"],["a","i"]],["g","g","i"]],"2"],[[[],["b","g","c","b","j"]],"4"],[[[["j","g"],["i","g"],["e","f"],["a","d"]],["i","e","f","d","c","i"]],"4"],[[[["b","d"],["c","f"],["e","d"]],["g","d","i","h","e","e","a","c"]],"6"],[[[["b","h"],["d","i"],["i","e"],["j","h"],["d","f"],["a","j"],["i","b"],["e","e"],["h","d"],["d","g"]],["g","h","a","g","c","b","e","d","c","g"]],"2"],[[[["h","a"],["f","j"],["i","b"],["g","j"],["h","c"],["f","h"],["f","b"],["c","j"],["e","f"]],["i","i","e","j","g","e","d","f","b","e","i","f"]],"2"],[[[["f","e"],["f","i"],["g","j"],["f","f"],["h","f"],["i","e"]],["h","h","h","h","e","c","i","b","e","f","e","a","a","i"]],"4"],[[[["j","i"],["f","h"],["a","h"],["h","c"],["g","a"],["i","b"],["h","f"]],["b","c","g","g","c","i","b","c","b","e","i","d","j","b","b","h"]],"4"]],"seed":651,"speed":"9254"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int differentPeople(String[][] same, String[] guests) {\\n        Map<String, Integer> number = new HashMap<>();\\n        int most = 2 * same.length + guests.length;\\n        int[] parent = new int[most];\\n        for (int i = 0; i < most; i++) parent[i] = i;\\n        for (String[] pair : same) {\\n            if (!number.containsKey(pair[0])) number.put(pair[0], number.size());\\n            if (!number.containsKey(pair[1])) number.put(pair[1], number.size());\\n            int a = find(parent, number.get(pair[0])), b = find(parent, number.get(pair[1]));\\n            parent[a] = b;\\n        }\\n        boolean[] seen = new boolean[most];\\n        int count = 0;\\n        for (String name : guests) {\\n            if (!number.containsKey(name)) number.put(name, number.size());\\n            int leader = find(parent, number.get(name));\\n            if (!seen[leader]) {\\n                seen[leader] = true;\\n                count++;\\n            }\\n        }\\n        return count;\\n    }\\n\\n    static int find(int[] parent, int x) {\\n        while (parent[x] != x) {\\n            parent[x] = parent[parent[x]];\\n            x = parent[x];\\n        }\\n        return x;\\n    }\\n}\\n","pseudo":"function differentPeople(same, guests)\\n    number = new map\\n    most = 2 * length(same) + length(guests)\\n    parent = new array of most times 0\\n    for i from 0 to most - 1\\n        parent[i] = i\\n    for each pair in same\\n        if pair[0] is not in number\\n            number[pair[0]] = size(number)\\n        if pair[1] is not in number\\n            number[pair[1]] = size(number)\\n        a = find(parent, number[pair[0]])\\n        b = find(parent, number[pair[1]])\\n        parent[a] = b\\n    seen = new array of most times false\\n    count = 0\\n    for each name in guests\\n        if name is not in number\\n            number[name] = size(number)\\n        leader = find(parent, number[name])\\n        if not seen[leader]\\n            seen[leader] = true\\n            count = count + 1\\n    return count\\n\\nfunction find(parent, x)\\n    while parent[x] != x\\n        parent[x] = parent[parent[x]]\\n        x = parent[x]\\n    return x","python":"from prelude import *\\n\\n\\ndef different_people(same, guests):\\n    number = {}\\n    most = 2 * len(same) + len(guests)\\n    parent = [0] * most\\n    for i in range(most):\\n        parent[i] = i\\n    for pair in same:\\n        if pair[0] not in number:\\n            number[pair[0]] = len(number)\\n        if pair[1] not in number:\\n            number[pair[1]] = len(number)\\n        a = find(parent, number[pair[0]])\\n        b = find(parent, number[pair[1]])\\n        parent[a] = b\\n    seen = [False] * most\\n    count = 0\\n    for name in guests:\\n        if name not in number:\\n            number[name] = len(number)\\n        leader = find(parent, number[name])\\n        if not seen[leader]:\\n            seen[leader] = True\\n            count += 1\\n    return count\\n\\n\\ndef find(parent, x):\\n    while parent[x] != x:\\n        parent[x] = parent[parent[x]]\\n        x = parent[x]\\n    return x\\n","cpp":"int find(vector<int>& parent, int x) {\\n    while (parent[x] != x) {\\n        parent[x] = parent[parent[x]];\\n        x = parent[x];\\n    }\\n    return x;\\n}\\n\\nint differentPeople(vector<vector<string>>& same, vector<string>& guests) {\\n    unordered_map<string, int> number;\\n    int most = 2 * (int) same.size() + (int) guests.size();\\n    vector<int> parent(most);\\n    for (int i = 0; i < most; i++) parent[i] = i;\\n    for (auto& pair : same) {\\n        if (!number.count(pair[0])) number[pair[0]] = (int) number.size();\\n        if (!number.count(pair[1])) number[pair[1]] = (int) number.size();\\n        int a = find(parent, number[pair[0]]), b = find(parent, number[pair[1]]);\\n        parent[a] = b;\\n    }\\n    vector<bool> seen(most);\\n    int count = 0;\\n    for (const string& name : guests) {\\n        if (!number.count(name)) number[name] = (int) number.size();\\n        int leader = find(parent, number[name]);\\n        if (!seen[leader]) {\\n            seen[leader] = true;\\n            count++;\\n        }\\n    }\\n    return count;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int DifferentPeople(string[][] same, string[] guests) {\\n        Dictionary<string, int> number = new Dictionary<string, int>();\\n        int most = 2 * same.Length + guests.Length;\\n        int[] parent = new int[most];\\n        for (int i = 0; i < most; i++) parent[i] = i;\\n        foreach (string[] pair in same) {\\n            if (!number.ContainsKey(pair[0])) number[pair[0]] = number.Count;\\n            if (!number.ContainsKey(pair[1])) number[pair[1]] = number.Count;\\n            int a = Find(parent, number[pair[0]]), b = Find(parent, number[pair[1]]);\\n            parent[a] = b;\\n        }\\n        bool[] seen = new bool[most];\\n        int count = 0;\\n        foreach (string name in guests) {\\n            if (!number.ContainsKey(name)) number[name] = number.Count;\\n            int leader = Find(parent, number[name]);\\n            if (!seen[leader]) {\\n                seen[leader] = true;\\n                count++;\\n            }\\n        }\\n        return count;\\n    }\\n\\n    static int Find(int[] parent, int x) {\\n        while (parent[x] != x) {\\n            parent[x] = parent[parent[x]];\\n            x = parent[x];\\n        }\\n        return x;\\n    }\\n}\\n","c":"// A hash map from whole numbers to whole numbers. C has none of its own.\\ntypedef struct { long long *keys, *values; char* used; int size, room; } Map;\\n\\nstatic int map_slot(Map* m, long long key) {                    // where the key is, or where it can go\\n    int i = (int) (((unsigned long long) key * 11400714819323198485ULL >> 32) & (m->room - 1));\\n    while (m->used[i] && m->keys[i] != key) i = (i + 1) & (m->room - 1);\\n    return i;\\n}\\nstatic void map_put(Map* m, long long key, long long value) {\\n    if (2 * (m->size + 1) > m->room) {                           // make it twice as large\\n        Map old = *m;\\n        m->room = old.room ? 2 * old.room : 16;\\n        m->keys = malloc(m->room * sizeof(long long));\\n        m->values = malloc(m->room * sizeof(long long));\\n        m->used = calloc(m->room, 1);\\n        for (int i = 0; i < old.room; i++) {\\n            if (!old.used[i]) continue;\\n            int j = map_slot(m, old.keys[i]);\\n            m->used[j] = 1; m->keys[j] = old.keys[i]; m->values[j] = old.values[i];\\n        }\\n        free(old.keys); free(old.values); free(old.used);\\n    }\\n    int i = map_slot(m, key);\\n    if (!m->used[i]) { m->used[i] = 1; m->keys[i] = key; m->size++; }\\n    m->values[i] = value;\\n}\\nstatic long long map_get(Map* m, long long key) {                // 0 if the key is missing\\n    if (m->size == 0) return 0;\\n    int i = map_slot(m, key);\\n    return m->used[i] ? m->values[i] : 0;\\n}\\nstatic bool map_has(Map* m, long long key) {\\n    return m->size > 0 && m->used[map_slot(m, key)];\\n}\\n\\nstatic int find(int* parent, int x) {\\n    while (parent[x] != x) {\\n        parent[x] = parent[parent[x]];\\n        x = parent[x];\\n    }\\n    return x;\\n}\\n\\n// At most 10 small letters fit into one number, with 27 possible values for each place.\\nstatic long long code(char* name) {\\n    long long x = 0;\\n    for (int i = 0; name[i]; i++) x = 27 * x + (name[i] - \'a\' + 1);\\n    return x;\\n}\\n\\nint differentPeople(char*** same, int sameSize, int* sameColSize, char** guests, int guestsSize) {\\n    Map number = {0};\\n    int most = 2 * sameSize + guestsSize;\\n    int* parent = calloc(most, sizeof(int));\\n    for (int i = 0; i < most; i++) parent[i] = i;\\n    for (int j = 0; j < sameSize; j++) {\\n        char** pair = same[j];\\n        if (!map_has(&number, code(pair[0]))) map_put(&number, code(pair[0]), number.size);\\n        if (!map_has(&number, code(pair[1]))) map_put(&number, code(pair[1]), number.size);\\n        int a = find(parent, map_get(&number, code(pair[0]))), b = find(parent, map_get(&number, code(pair[1])));\\n        parent[a] = b;\\n    }\\n    bool* seen = calloc(most, sizeof(bool));\\n    int count = 0;\\n    for (int j = 0; j < guestsSize; j++) {\\n        char* name = guests[j];\\n        if (!map_has(&number, code(name))) map_put(&number, code(name), number.size);\\n        int leader = find(parent, map_get(&number, code(name)));\\n        if (!seen[leader]) {\\n            seen[leader] = true;\\n            count++;\\n        }\\n    }\\n    return count;\\n}\\n"}}'),n1652:{question:'Each of `n` players belongs to one of two teams, but you don’t know who is in which team. People tell you things, one after the other. `said[i]` = [a, b, s] is about two different players: if s is 1, it says "a and b are in the same team". If s is 0, it says "a and b are in different teams".\nReturn the position of the first sentence that can’t be true together with all sentences before it. If everything fits together, return -1.',limits:`- 2 <= n <= 100,000, 1 to 100,000 sentences`,note:`0 and 2 are both not in the team of 1, so they are in the same team. 3 is with 2, so 3 is with 0 too. The last sentence says something else.`,hints:[`"Same team" is easy for union-find. But what does "different teams" tell you, if there are only two teams?`,`Imagine that each player a has a shadow, who is always in the other team.`,`If a and b are in different teams, then a is in the team of the shadow of b. Join both. What must never happen?`],solution:`Give each player a shadow, which stands for "the other team". Player a has the number a, and the shadow of a has the number a + n. If a and b are in the same team, join a with b, and also both shadows. If they are in different teams, join a with the shadow of b, and b with the shadow of a. Before you join, check if the sentence can be true: "same team" is wrong if a is already in one group with the shadow of b. "Different teams" is wrong if a is already in one group with b. With m sentences, the time is almost O(n + m), and the memory is O(n).`,tests:{sig:`int firstLie(int n, int[][] said)`,tests:[[[4,[[0,1,0],[1,2,0],[2,3,1],[0,3,0]]],`3`],[[3,[[0,1,1],[1,2,0],[0,2,0]]],`-1`],[[2,[[0,1,0]]],`-1`],[[2,[[1,0,1],[1,0,1],[1,0,1]]],`-1`],[[3,[[0,1,1],[1,2,1],[2,1,1],[1,2,1],[1,0,1]]],`-1`],[[4,[[0,2,1],[1,0,1],[2,0,1],[0,1,0],[2,0,1],[2,1,0]]],`3`],[[2,[[1,0,0],[1,0,0],[1,0,1],[1,0,0],[0,1,0],[0,1,0],[1,0,0],[0,1,0]]],`2`],[[3,[[0,2,0],[1,0,0],[0,2,0],[0,2,0],[2,0,0],[0,1,0],[0,1,1],[1,2,0],[0,1,0],[0,1,0]]],`6`],[[3,[[1,0,1],[2,0,0],[0,2,0],[1,2,0],[2,0,0],[0,1,0],[2,0,0],[0,2,0],[1,2,0],[1,0,0],[0,2,0],[2,0,0]]],`5`],[[6,[[4,1,0],[5,4,0],[1,3,0],[3,4,1],[0,4,1],[4,2,0],[1,3,1],[4,5,0],[0,1,0],[4,5,1],[2,4,0],[3,1,0],[0,1,0],[1,5,1]]],`6`],[[3,[[2,0,1],[1,2,1],[0,2,0],[0,2,1],[2,0,1],[2,0,0],[2,0,0],[2,1,1],[2,1,1],[1,0,1],[2,0,1],[0,2,1],[1,0,1],[2,1,1],[2,0,1],[1,2,1]]],`2`]],seed:652,speed:`87999`},answers:{java:`import java.util.*;

class Solution {
    static int firstLie(int n, int[][] said) {
        int[] parent = new int[2 * n];
        for (int i = 0; i < 2 * n; i++) parent[i] = i;
        for (int i = 0; i < said.length; i++) {
            int a = said[i][0], b = said[i][1];
            int friend1 = b, enemy = b + n;
            if (said[i][2] == 0) {
                friend1 = b + n;
                enemy = b;
            }
            int x = find(parent, a), y = find(parent, enemy);
            if (x == y) return i;
            int same = find(parent, friend1);
            parent[x] = same;
            int shadow = find(parent, a + n), other = find(parent, enemy);
            parent[shadow] = other;
        }
        return -1;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function firstLie(n, said)
    parent = new array of 2 * n times 0
    for i from 0 to 2 * n - 1
        parent[i] = i
    for i from 0 to length(said) - 1
        a = said[i][0]
        b = said[i][1]
        friend1 = b
        enemy = b + n
        if said[i][2] == 0
            friend1 = b + n
            enemy = b
        x = find(parent, a)
        y = find(parent, enemy)
        if x == y
            return i
        same = find(parent, friend1)
        parent[x] = same
        shadow = find(parent, a + n)
        other = find(parent, enemy)
        parent[shadow] = other
    return -1

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def first_lie(n, said):
    parent = [0] * (2 * n)
    for i in range(2 * n):
        parent[i] = i
    for i in range(len(said)):
        a = said[i][0]
        b = said[i][1]
        friend1 = b
        enemy = b + n
        if said[i][2] == 0:
            friend1 = b + n
            enemy = b
        x = find(parent, a)
        y = find(parent, enemy)
        if x == y:
            return i
        same = find(parent, friend1)
        parent[x] = same
        shadow = find(parent, a + n)
        other = find(parent, enemy)
        parent[shadow] = other
    return -1


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int find(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int firstLie(int n, vector<vector<int>>& said) {
    vector<int> parent(2 * n);
    for (int i = 0; i < 2 * n; i++) parent[i] = i;
    for (int i = 0; i < (int) said.size(); i++) {
        int a = said[i][0], b = said[i][1];
        int friend1 = b, enemy = b + n;
        if (said[i][2] == 0) {
            friend1 = b + n;
            enemy = b;
        }
        int x = find(parent, a), y = find(parent, enemy);
        if (x == y) return i;
        int same = find(parent, friend1);
        parent[x] = same;
        int shadow = find(parent, a + n), other = find(parent, enemy);
        parent[shadow] = other;
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstLie(int n, int[][] said) {
        int[] parent = new int[2 * n];
        for (int i = 0; i < 2 * n; i++) parent[i] = i;
        for (int i = 0; i < said.Length; i++) {
            int a = said[i][0], b = said[i][1];
            int friend1 = b, enemy = b + n;
            if (said[i][2] == 0) {
                friend1 = b + n;
                enemy = b;
            }
            int x = Find(parent, a), y = Find(parent, enemy);
            if (x == y) return i;
            int same = Find(parent, friend1);
            parent[x] = same;
            int shadow = Find(parent, a + n), other = Find(parent, enemy);
            parent[shadow] = other;
        }
        return -1;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int firstLie(int n, int** said, int saidSize, int* saidColSize) {
    int* parent = calloc(2 * n, sizeof(int));
    for (int i = 0; i < 2 * n; i++) parent[i] = i;
    for (int i = 0; i < saidSize; i++) {
        int a = said[i][0], b = said[i][1];
        int friend1 = b, enemy = b + n;
        if (said[i][2] == 0) {
            friend1 = b + n;
            enemy = b;
        }
        int x = find(parent, a), y = find(parent, enemy);
        if (x == y) return i;
        int same = find(parent, friend1);
        parent[x] = same;
        int shadow = find(parent, a + n), other = find(parent, enemy);
        parent[shadow] = other;
    }
    return -1;
}
`}},n1653:{question:"In a large office, `keys[i]` holds the numbers of all doors for which person i has a key. If two people have a key for the same door, they meet there one day and copy all their keys for each other. After this, they may share a door with more people, and so on.\nReturn how many different doors person 0 can open in the end.",limits:`- 1 to 50,000 people, together up to 100,000 keys
- door numbers from 1 to 100,000, different for each person
- a person can have no key at all`,note:`Person 0 meets person 2 at door 2 and gets key 3. Then person 3 is met at door 3 and gives key 4. So it is 1, 2, 3 and 4. Nobody shares the doors 5 and 6 with them.`,hints:[`Comparing all pairs of people takes too long. What connects two people? A door.`,`Put people and doors into the same union-find. Join each person with all of their doors.`,`At the end, count the doors that are in the group of person 0. But count only doors for which somebody has a key.`],solution:`The trick is to treat doors as members of the groups too. With n people, person i has the number i, and door d has the number n + d. Join each person with each of their doors. Then two people with the same door are in one group by themselves, without comparing them. At the end, go through all doors and count those that have the same leader as person 0. A door without any key is alone in its group, so it is never counted. With m keys and D door numbers, the time is almost O(n + m + D), and the memory is O(n + D).`,tests:{sig:`int doorsForFirst(int[][] keys)`,tests:[[[[[1,2],[5],[2,3],[3,4],[5,6]]],`4`],[[[[],[1,2]]],`0`],[[[[7,6],[9],[]]],`2`],[[[[7],[1,4]]],`1`],[[[[2,7]]],`2`],[[[[1,7],[],[8,5]]],`2`],[[[[9,1,8],[],[1],[1],[4]]],`3`],[[[[6,8]]],`2`],[[[[9,6],[]]],`2`],[[[[4,8,7],[7,4],[1,5,8],[8,7],[6]]],`5`],[[[[4,3,8],[],[2,1,5],[],[7,2],[9,8]]],`4`]],seed:653,speed:`32034`},answers:{java:`import java.util.*;

class Solution {
    static int doorsForFirst(int[][] keys) {
        int n = keys.length, doors = 100000;
        int[] parent = new int[n + doors + 1];
        for (int i = 0; i <= n + doors; i++) parent[i] = i;
        for (int i = 0; i < n; i++) {
            for (int door : keys[i]) {
                int a = find(parent, i), b = find(parent, n + door);
                parent[a] = b;
            }
        }
        int count = 0, first = find(parent, 0);
        for (int d = 1; d <= doors; d++) {
            if (find(parent, n + d) == first) count++;
        }
        return count;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function doorsForFirst(keys)
    n = length(keys)
    doors = 100000
    parent = new array of n + doors + 1 times 0
    for i from 0 to n + doors
        parent[i] = i
    for i from 0 to n - 1
        for each door in keys[i]
            a = find(parent, i)
            b = find(parent, n + door)
            parent[a] = b
    count = 0
    first = find(parent, 0)
    for d from 1 to doors
        if find(parent, n + d) == first
            count = count + 1
    return count

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def doors_for_first(keys):
    n = len(keys)
    doors = 100000
    parent = [0] * (n + doors + 1)
    for i in range(n + doors + 1):
        parent[i] = i
    for i in range(n):
        for door in keys[i]:
            a = find(parent, i)
            b = find(parent, n + door)
            parent[a] = b
    count = 0
    first = find(parent, 0)
    for d in range(1, doors + 1):
        if find(parent, n + d) == first:
            count += 1
    return count


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int find(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int doorsForFirst(vector<vector<int>>& keys) {
    int n = (int) keys.size(), doors = 100000;
    vector<int> parent(n + doors + 1);
    for (int i = 0; i <= n + doors; i++) parent[i] = i;
    for (int i = 0; i < n; i++) {
        for (int door : keys[i]) {
            int a = find(parent, i), b = find(parent, n + door);
            parent[a] = b;
        }
    }
    int count = 0, first = find(parent, 0);
    for (int d = 1; d <= doors; d++) {
        if (find(parent, n + d) == first) count++;
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DoorsForFirst(int[][] keys) {
        int n = keys.Length, doors = 100000;
        int[] parent = new int[n + doors + 1];
        for (int i = 0; i <= n + doors; i++) parent[i] = i;
        for (int i = 0; i < n; i++) {
            foreach (int door in keys[i]) {
                int a = Find(parent, i), b = Find(parent, n + door);
                parent[a] = b;
            }
        }
        int count = 0, first = Find(parent, 0);
        for (int d = 1; d <= doors; d++) {
            if (Find(parent, n + d) == first) count++;
        }
        return count;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int doorsForFirst(int** keys, int keysSize, int* keysColSize) {
    int n = keysSize, doors = 100000;
    int* parent = calloc(n + doors + 1, sizeof(int));
    for (int i = 0; i <= n + doors; i++) parent[i] = i;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < keysColSize[i]; j++) {
            int door = keys[i][j];
            int a = find(parent, i), b = find(parent, n + door);
            parent[a] = b;
        }
    }
    int count = 0, first = find(parent, 0);
    for (int d = 1; d <= doors; d++) {
        if (find(parent, n + d) == first) count++;
    }
    return count;
}
`}},n1654:{question:"After a holiday, `money[i]` tells you how person i stands: a positive number is money that they have left, and a negative number is money that they owe to a shop. People help each other, but only friends give money to friends: `friends[i]` = [a, b]. Money can be passed on over several friends.\nIf the money of a group is not enough for all of its debts, the group needs the rest from a bank. Return the smallest sum that all groups together need from the bank.",limits:`- 1 to 100,000 people, -1,000 <= money[i] <= 1,000
- 0 to 100,000 friendships`,note:`The people 0, 1 and 2 have 5 - 8 + 2 = -1, so they need 1. The people 3 and 5 owe 7 and have nothing, so they need 7. Person 4 has 10 left, but no friends. That makes 8.`,hints:[`Inside of one group, does it matter who has the money and who owes it?`,`No. For each group, only the sum is important.`,`Find the leader of each person, and add their money there. Then look at the sums below 0.`],solution:`Money can go everywhere inside of a group, so only the sum of the group counts. Build the groups with union-find. Then go through all people and add their money to the sum of their leader. If a sum is negative, the group needs this amount from the bank. A positive sum helps nobody else, because the groups are not connected. With n people and m friendships, the time is almost O(n + m), and the memory is O(n).`,tests:{sig:`int fromTheBank(int[] money, int[][] friends)`,tests:[[[[5,-8,2,-4,10,-3],[[0,1],[1,2],[3,5]]],`8`],[[[-2,7],[]],`2`],[[[0],[]],`0`],[[[0,-3,3],[[0,1],[1,2]]],`0`],[[[1,1,-1,-4,-4],[[4,0],[3,0]]],`8`],[[[-3,5,3,4,1,2],[[5,0],[1,2],[3,2],[0,2]]],`0`],[[[-4,6,4,-3,-2,5,2,3],[[5,1],[5,3],[2,6],[5,6],[5,3]]],`6`],[[[-2,-6,6,1,-7,5,5,-3,6,-6],[[9,1],[9,4],[9,4],[8,1],[0,8],[5,3],[4,8],[4,5],[0,8]]],`12`],[[[-7,6,1,-9,-6,3,8,-6,-8,1,7,-7],[[1,8],[0,8],[10,3],[0,1],[10,3],[9,7],[5,0]]],`26`],[[[-7,11,4,-5,8,4,3,-11,4,7,5,11,10,6],[[2,12]]],`23`],[[[8,-10,-7,-4,10,-10,6,-8,-7,14,-8,3,-12,11,-9,-13],[[4,8],[8,9],[13,0],[6,13],[1,5],[9,4],[8,10],[11,13],[9,6],[13,0],[2,5],[13,10],[14,15],[6,2],[8,1]]],`46`]],seed:654,speed:`5886309`},answers:{java:`import java.util.*;

class Solution {
    static int fromTheBank(int[] money, int[][] friends) {
        int n = money.length;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int[] f : friends) {
            int a = find(parent, f[0]), b = find(parent, f[1]);
            parent[a] = b;
        }
        int[] sum = new int[n];
        for (int i = 0; i < n; i++) {
            int leader = find(parent, i);
            sum[leader] += money[i];
        }
        int need = 0;
        for (int s : sum) {
            if (s < 0) need -= s;
        }
        return need;
    }

    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,pseudo:`function fromTheBank(money, friends)
    n = length(money)
    parent = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
    for each f in friends
        a = find(parent, f[0])
        b = find(parent, f[1])
        parent[a] = b
    sum = new array of n times 0
    for i from 0 to n - 1
        leader = find(parent, i)
        sum[leader] = sum[leader] + money[i]
    need = 0
    for each s in sum
        if s < 0
            need = need - s
    return need

function find(parent, x)
    while parent[x] != x
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,python:`from prelude import *


def from_the_bank(money, friends):
    n = len(money)
    parent = [0] * n
    for i in range(n):
        parent[i] = i
    for f in friends:
        a = find(parent, f[0])
        b = find(parent, f[1])
        parent[a] = b
    total = [0] * n
    for i in range(n):
        leader = find(parent, i)
        total[leader] += money[i]
    need = 0
    for s in total:
        if s < 0:
            need -= s
    return need


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
`,cpp:`int find(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int fromTheBank(vector<int>& money, vector<vector<int>>& friends) {
    int n = (int) money.size();
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    for (auto& f : friends) {
        int a = find(parent, f[0]), b = find(parent, f[1]);
        parent[a] = b;
    }
    vector<int> sum(n);
    for (int i = 0; i < n; i++) {
        int leader = find(parent, i);
        sum[leader] += money[i];
    }
    int need = 0;
    for (int s : sum) {
        if (s < 0) need -= s;
    }
    return need;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FromTheBank(int[] money, int[][] friends) {
        int n = money.Length;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        foreach (int[] f in friends) {
            int a = Find(parent, f[0]), b = Find(parent, f[1]);
            parent[a] = b;
        }
        int[] sum = new int[n];
        for (int i = 0; i < n; i++) {
            int leader = Find(parent, i);
            sum[leader] += money[i];
        }
        int need = 0;
        foreach (int s in sum) {
            if (s < 0) need -= s;
        }
        return need;
    }

    static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,c:`static int find(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int fromTheBank(int* money, int moneySize, int** friends, int friendsSize, int* friendsColSize) {
    int n = moneySize;
    int* parent = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int j = 0; j < friendsSize; j++) {
        int* f = friends[j];
        int a = find(parent, f[0]), b = find(parent, f[1]);
        parent[a] = b;
    }
    int* sum = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        int leader = find(parent, i);
        sum[leader] += money[i];
    }
    int need = 0;
    for (int j = 0; j < n; j++) {
        int s = sum[j];
        if (s < 0) need -= s;
    }
    return need;
}
`}}};export{e as default};