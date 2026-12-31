var e={n1311:{question:"The people 1, 2, 3, up to `n` stand in a queue in this order, and 1 is in front. One after the other, some of them lose their patience and leave. `leaves[i]` is the number of the person who leaves next.\nFor each person who leaves, return who stood **directly in front of them** at this moment. If they were the first in the queue, return 0.",limits:`- n from 1 to 100,000, everybody leaves at most once`,note:`3 leaves, and 2 stood in front. Then 4 leaves: 3 is gone, so 2 stood in front again. 1 was the first. After that, 2 is the first.`,hints:[`If you search for the neighbour each time, how long can this take?`,`Everybody only needs to know two people: the one in front and the one behind.`,`When somebody leaves, their two neighbours must learn about each other.`],solution:`Keep two lists: front[p] is the person in front of p, and behind[p] is the one behind p. Place 0 and place n + 1 are helpers, so that everybody has two neighbours. When p leaves, the answer is front[p]. Then connect both neighbours: behind[front[p]] = behind[p], and front[behind[p]] = front[p]. This is a list with arrows in both directions, and the number of a person takes you directly to their node. Each step is O(1), so it is O(n) in total. Memory O(n).`,tests:{sig:`int[] whoWasInFront(int n, int[] leaves)`,tests:[[[5,[3,4,1,2]],`[2,2,0,0]`],[[2,[2]],`[1]`],[[1,[1]],`[0]`],[[3,[3,1,2]],`[2,0,0]`],[[5,[4,3,2,1,5]],`[3,2,1,0,0]`],[[6,[6,2,5,3,1,4]],`[5,1,4,1,0,0]`],[[8,[1]],`[0]`],[[10,[5,4,7]],`[4,3,6]`],[[12,[10,7,11,5,1,9]],`[9,6,9,4,0,8]`],[[14,[10]],`[9]`],[[16,[13,15,14,6,5,8,4]],`[12,14,12,5,4,7,3]`]],seed:311,speed:`#588859:53a43738`},answers:{java:`import java.util.*;

class Solution {
    static int[] whoWasInFront(int n, int[] leaves) {
        int[] front = new int[n + 2];
        int[] behind = new int[n + 2];
        for (int p = 1; p <= n + 1; p++) {
            front[p] = p - 1;
            behind[p - 1] = p;
        }
        int[] answer = new int[leaves.length];
        for (int i = 0; i < leaves.length; i++) {
            int p = leaves[i];
            answer[i] = front[p];
            behind[front[p]] = behind[p];
            front[behind[p]] = front[p];
        }
        return answer;
    }
}
`,pseudo:`function whoWasInFront(n, leaves)
    front = new array of n + 2 times 0
    behind = new array of n + 2 times 0
    for p from 1 to n + 1
        front[p] = p - 1
        behind[p - 1] = p
    answer = new array of length(leaves) times 0
    for i from 0 to length(leaves) - 1
        p = leaves[i]
        answer[i] = front[p]
        behind[front[p]] = behind[p]
        front[behind[p]] = front[p]
    return answer`,python:`from prelude import *


def who_was_in_front(n, leaves):
    front = [0] * (n + 2)
    behind = [0] * (n + 2)
    for p in range(1, n + 2):
        front[p] = p - 1
        behind[p - 1] = p
    answer = [0] * len(leaves)
    for i in range(len(leaves)):
        p = leaves[i]
        answer[i] = front[p]
        behind[front[p]] = behind[p]
        front[behind[p]] = front[p]
    return answer
`,cpp:`vector<int> whoWasInFront(int n, vector<int>& leaves) {
    vector<int> front(n + 2);
    vector<int> behind(n + 2);
    for (int p = 1; p <= n + 1; p++) {
        front[p] = p - 1;
        behind[p - 1] = p;
    }
    vector<int> answer((int) leaves.size());
    for (int i = 0; i < (int) leaves.size(); i++) {
        int p = leaves[i];
        answer[i] = front[p];
        behind[front[p]] = behind[p];
        front[behind[p]] = front[p];
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] WhoWasInFront(int n, int[] leaves) {
        int[] front = new int[n + 2];
        int[] behind = new int[n + 2];
        for (int p = 1; p <= n + 1; p++) {
            front[p] = p - 1;
            behind[p - 1] = p;
        }
        int[] answer = new int[leaves.Length];
        for (int i = 0; i < leaves.Length; i++) {
            int p = leaves[i];
            answer[i] = front[p];
            behind[front[p]] = behind[p];
            front[behind[p]] = front[p];
        }
        return answer;
    }
}
`,c:`int* whoWasInFront(int n, int* leaves, int leavesSize, int* returnSize) {
    int* front = calloc(n + 2, sizeof(int));
    int* behind = calloc(n + 2, sizeof(int));
    for (int p = 1; p <= n + 1; p++) {
        front[p] = p - 1;
        behind[p - 1] = p;
    }
    int* answer = calloc(leavesSize, sizeof(int));
    for (int i = 0; i < leavesSize; i++) {
        int p = leaves[i];
        answer[i] = front[p];
        behind[front[p]] = behind[p];
        front[behind[p]] = front[p];
    }
    *returnSize = leavesSize;
    return answer;
}
`}},n1312:{question:"A talent show counts votes live. `votes[i]` = x with x above 0 means that singer x gets one vote. `votes[i]` = -x means that singer x loses one vote, because somebody took it back. Nobody ever has fewer than 0 votes.\nAfter each change, the screen shows the **largest number of votes** that any singer has. Return all numbers on the screen.\nEach change should take O(1).",limits:`- 1 to 100,000 changes, singers from 1 to 1,000,000,000`,note:`Singer 7 has 1 and then 2 votes. Singer 4 gets 1. Then 7 loses one, so the largest number is 1. Then singer 4 has 2 and 3 votes.`,hints:[`If a vote is added, it is easy. What is difficult when a vote is taken back?`,`When the best singer loses a vote, you must know if another singer has as many votes as they had.`,`Use a second structure: for each number of votes, how many singers have exactly this number?`],solution:`Keep a map from each singer to their votes, and a second list: singers[v] is how many singers have exactly v votes. When a singer goes from v to v + 1, change both, and the largest number is at least v + 1. When a singer goes from v to v - 1, and v was the largest number, and nobody has v votes any more, then the largest number is now v - 1, because this singer has it. So the largest number never needs a search. Each change is O(1). Memory O(n).`,tests:{sig:`int[] screen(int[] votes)`,tests:[[[[7,7,4,-7,4,4]],`[1,2,2,1,2,3]`],[[[2,-2]],`[1,0]`],[[[3]],`[1]`],[[[1,3,2]],`[1,1,1]`],[[[1,2,2,1,3]],`[1,1,2,2,2]`],[[[1,1,3,2,1,-3]],`[1,2,2,2,3,3]`],[[[1,2,1,-1,1,-2,3,1]],`[1,1,2,1,2,2,2,3]`],[[[2,2,-2,2,2,3,1,1,1,3]],`[1,2,1,2,3,3,3,3,3,3]`],[[[1,2,2,3,-2,1,-3,3,2,1,-1,2]],`[1,1,2,2,1,2,2,2,2,3,2,3]`],[[[3,1,3,2,-1,2,1,1,2,-3,2,2,3,-2]],`[1,1,2,2,2,2,2,2,3,3,4,5,5,4]`],[[[3,3,2,-2,1,-3,2,3,2,2,-3,3,2,-1,-2,1]],`[1,2,2,2,2,1,1,2,2,3,3,3,4,4,3,3]`]],seed:312,speed:`#384252:2539c299`},answers:{java:`import java.util.*;

class Solution {
    static int[] screen(int[] votes) {
        Map<Integer, Integer> has = new HashMap<>();
        int[] singers = new int[votes.length + 2];
        int[] answer = new int[votes.length];
        int most = 0;
        for (int i = 0; i < votes.length; i++) {
            int x = Math.abs(votes[i]);
            int old = has.getOrDefault(x, 0);
            int now = votes[i] > 0 ? old + 1 : old - 1;
            has.put(x, now);
            singers[old]--;
            singers[now]++;
            if (now > most) most = now;
            else if (old == most && singers[old] == 0) most = now;
            answer[i] = most;
        }
        return answer;
    }
}
`,pseudo:`function screen(votes)
    has = new map
    singers = new array of length(votes) + 2 times 0
    answer = new array of length(votes) times 0
    most = 0
    for i from 0 to length(votes) - 1
        x = abs(votes[i])
        old = has[x] or 0
        now = old + 1 if votes[i] > 0 else old - 1
        has[x] = now
        singers[old] = singers[old] - 1
        singers[now] = singers[now] + 1
        if now > most
            most = now
        else if old == most and singers[old] == 0
            most = now
        answer[i] = most
    return answer`,python:`from prelude import *


def screen(votes):
    has = {}
    singers = [0] * (len(votes) + 2)
    answer = [0] * len(votes)
    most = 0
    for i in range(len(votes)):
        x = abs(votes[i])
        old = has.get(x, 0)
        now = old + 1 if votes[i] > 0 else old - 1
        has[x] = now
        singers[old] -= 1
        singers[now] += 1
        if now > most:
            most = now
        elif old == most and singers[old] == 0:
            most = now
        answer[i] = most
    return answer
`,cpp:`vector<int> screen(vector<int>& votes) {
    unordered_map<int, int> has;
    vector<int> singers((int) votes.size() + 2);
    vector<int> answer((int) votes.size());
    int most = 0;
    for (int i = 0; i < (int) votes.size(); i++) {
        int x = abs(votes[i]);
        int old = has[x];
        int now = votes[i] > 0 ? old + 1 : old - 1;
        has[x] = now;
        singers[old]--;
        singers[now]++;
        if (now > most) most = now;
        else if (old == most && singers[old] == 0) most = now;
        answer[i] = most;
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Screen(int[] votes) {
        Dictionary<int, int> has = new Dictionary<int, int>();
        int[] singers = new int[votes.Length + 2];
        int[] answer = new int[votes.Length];
        int most = 0;
        for (int i = 0; i < votes.Length; i++) {
            int x = Math.Abs(votes[i]);
            int old = Get(has, x);
            int now = votes[i] > 0 ? old + 1 : old - 1;
            has[x] = now;
            singers[old]--;
            singers[now]++;
            if (now > most) most = now;
            else if (old == most && singers[old] == 0) most = now;
            answer[i] = most;
        }
        return answer;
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

int* screen(int* votes, int votesSize, int* returnSize) {
    Map has = {0};
    int* singers = calloc(votesSize + 2, sizeof(int));
    int* answer = calloc(votesSize, sizeof(int));
    int most = 0;
    for (int i = 0; i < votesSize; i++) {
        int x = abs(votes[i]);
        int old = map_get(&has, x);
        int now = votes[i] > 0 ? old + 1 : old - 1;
        map_put(&has, x, now);
        singers[old]--;
        singers[now]++;
        if (now > most) most = now;
        else if (old == most && singers[old] == 0) most = now;
        answer[i] = most;
    }
    *returnSize = votesSize;
    return answer;
}
`}},n1313:{question:"A small shelf has room for `places` toys. All other toys are in the cellar. The toy `love` always has its own place on the shelf and never leaves it. All other places are empty at the beginning.\n`play[i]` is the toy that a child wants next. If it is not on the shelf, somebody must go to the cellar and get it. If the shelf is full, the toy that nobody has used **for the longest time** goes down to the cellar on the same way. But this is never the toy `love`.\nReturn how many times somebody must go to the cellar.",limits:`- 1 to 100,000 wishes, toys from 1 to 100,000
- places from 2 to 100,000`,note:`Toy 5 always stays, so there are 2 places for the others. 1 and 2 are brought up. 5 is there, and 1 is there. For 3, toy 2 must go, because 1 was used later. Then 2 must be brought up again, and 1 goes down. That is 4 ways.`,hints:[`You need two answers fast: "Is this toy on the shelf?" and "Which one was not used for the longest time?"`,`Keep the toys in a list with arrows in both directions. The toy that was used last stands in front.`,`The toy number can take you directly to its node. And the loved toy needs no node at all.`],solution:`This is a cache that forgets the item that was not used for the longest time. Keep the toys on the shelf in a list with arrows in both directions, newest first, with a helper node at each end. The toy number leads directly to its two arrows, so taking a toy out of the list is O(1). If a toy is there, take it out of the list and put it in front. If not, count one way. If the shelf is full, take out the last toy of the list. Then put the new one in front. The loved toy is skipped, and it uses one place. Each wish is O(1). Memory O(number of toys).`,tests:{sig:`int waysToCellar(int[] play, int places, int love)`,tests:[[[[1,2,5,1,3,2,5],3,5],`4`],[[[4,4,4],2,9],`1`],[[[5,3,2,1],2,1],`3`],[[[2,3,1,2,2,4],2,4],`4`],[[[5,5,1,2,4,2,1,3],4,5],`4`],[[[3,3,3,2,2,3,3,3,2],4,2],`1`],[[[2,3,3,3,3,5,5,3,5,3,2],4,5],`2`],[[[1,3,2,5,1,1,1,4,4,4,1,5,4],4,4],`5`],[[[3,4,3,2,2,3,2,5,5,4,2,5,3,1,4],2,2],`9`],[[[2,3,3,3,3,1,3,5,4,2,3,4,2,2,2,1,3],3,2],`7`],[[[3,2,2,1,4,1,4,5,4,5,4,2,4,4,5,5,5,4,4],2,3],`13`]],seed:313,speed:`66834`},answers:{java:`import java.util.*;

class Solution {
    static int waysToCellar(int[] play, int places, int love) {
        int end = 100001;
        int[] prev = new int[end + 1];
        int[] next = new int[end + 1];
        boolean[] onShelf = new boolean[end + 1];
        next[0] = end;
        prev[end] = 0;
        int free = places - 1;
        int ways = 0;
        for (int toy : play) {
            if (toy == love) continue;
            int gone = toy;
            if (!onShelf[toy]) {
                ways++;
                if (free > 0) {
                    free--;
                    gone = 0;
                } else {
                    gone = prev[end];
                }
            }
            if (gone > 0) {
                next[prev[gone]] = next[gone];
                prev[next[gone]] = prev[gone];
                onShelf[gone] = false;
            }
            onShelf[toy] = true;
            next[toy] = next[0];
            prev[toy] = 0;
            prev[next[0]] = toy;
            next[0] = toy;
        }
        return ways;
    }
}
`,pseudo:`function waysToCellar(play, places, love)
    end = 100001
    prev = new array of end + 1 times 0
    next = new array of end + 1 times 0
    onShelf = new array of end + 1 times false
    next[0] = end
    prev[end] = 0
    free = places - 1
    ways = 0
    for each toy in play
        if toy == love
            continue
        gone = toy
        if not onShelf[toy]
            ways = ways + 1
            if free > 0
                free = free - 1
                gone = 0
            else
                gone = prev[end]
        if gone > 0
            next[prev[gone]] = next[gone]
            prev[next[gone]] = prev[gone]
            onShelf[gone] = false
        onShelf[toy] = true
        next[toy] = next[0]
        prev[toy] = 0
        prev[next[0]] = toy
        next[0] = toy
    return ways`,python:`from prelude import *


def ways_to_cellar(play, places, love):
    end = 100001
    prev = [0] * (end + 1)
    next_ = [0] * (end + 1)
    on_shelf = [False] * (end + 1)
    next_[0] = end
    prev[end] = 0
    free = places - 1
    ways = 0
    for toy in play:
        if toy == love:
            continue
        gone = toy
        if not on_shelf[toy]:
            ways += 1
            if free > 0:
                free -= 1
                gone = 0
            else:
                gone = prev[end]
        if gone > 0:
            next_[prev[gone]] = next_[gone]
            prev[next_[gone]] = prev[gone]
            on_shelf[gone] = False
        on_shelf[toy] = True
        next_[toy] = next_[0]
        prev[toy] = 0
        prev[next_[0]] = toy
        next_[0] = toy
    return ways
`,cpp:`int waysToCellar(vector<int>& play, int places, int love) {
    int end = 100001;
    vector<int> prev(end + 1);
    vector<int> next(end + 1);
    vector<bool> onShelf(end + 1);
    next[0] = end;
    prev[end] = 0;
    int free = places - 1;
    int ways = 0;
    for (int toy : play) {
        if (toy == love) continue;
        int gone = toy;
        if (!onShelf[toy]) {
            ways++;
            if (free > 0) {
                free--;
                gone = 0;
            } else {
                gone = prev[end];
            }
        }
        if (gone > 0) {
            next[prev[gone]] = next[gone];
            prev[next[gone]] = prev[gone];
            onShelf[gone] = false;
        }
        onShelf[toy] = true;
        next[toy] = next[0];
        prev[toy] = 0;
        prev[next[0]] = toy;
        next[0] = toy;
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToCellar(int[] play, int places, int love) {
        int end = 100001;
        int[] prev = new int[end + 1];
        int[] next = new int[end + 1];
        bool[] onShelf = new bool[end + 1];
        next[0] = end;
        prev[end] = 0;
        int free = places - 1;
        int ways = 0;
        foreach (int toy in play) {
            if (toy == love) continue;
            int gone = toy;
            if (!onShelf[toy]) {
                ways++;
                if (free > 0) {
                    free--;
                    gone = 0;
                } else {
                    gone = prev[end];
                }
            }
            if (gone > 0) {
                next[prev[gone]] = next[gone];
                prev[next[gone]] = prev[gone];
                onShelf[gone] = false;
            }
            onShelf[toy] = true;
            next[toy] = next[0];
            prev[toy] = 0;
            prev[next[0]] = toy;
            next[0] = toy;
        }
        return ways;
    }
}
`,c:`int waysToCellar(int* play, int playSize, int places, int love) {
    int end = 100001;
    int* prev = calloc(end + 1, sizeof(int));
    int* next = calloc(end + 1, sizeof(int));
    bool* onShelf = calloc(end + 1, sizeof(bool));
    next[0] = end;
    prev[end] = 0;
    int free = places - 1;
    int ways = 0;
    for (int i = 0; i < playSize; i++) {
        int toy = play[i];
        if (toy == love) continue;
        int gone = toy;
        if (!onShelf[toy]) {
            ways++;
            if (free > 0) {
                free--;
                gone = 0;
            } else {
                gone = prev[end];
            }
        }
        if (gone > 0) {
            next[prev[gone]] = next[gone];
            prev[next[gone]] = prev[gone];
            onShelf[gone] = false;
        }
        onShelf[toy] = true;
        next[toy] = next[0];
        prev[toy] = 0;
        prev[next[0]] = toy;
        next[0] = toy;
    }
    return ways;
}
`}},n1314:{question:"The children 1, 2, 3, up to `n` stand in a line in this order. Then they change their places. `moves[i] = [a, b]` means that child a leaves their place and goes **directly behind** child b. All others close the gap.\nReturn the line at the end.",limits:`- n from 2 to 100,000, 1 to 100,000 moves, a and b are different`,note:`First: 2 3 4 1 5. Then 5 goes behind 2: 2 5 3 4 1. Then 4 goes behind 5: 2 5 4 3 1.`,hints:[`In an array, each move can shift thousands of children. What do you want instead?`,`If each child knows both neighbours, how many arrows change in one move?`,`First take a out and close the gap. Then put a behind b. What if a stands directly behind b already?`],solution:`Use a list with arrows in both directions, and a helper 0 in front and n + 1 at the end. For a move, first take a out: its two neighbours point to each other. Then read who stands behind b now, and put a between these two. This order also works if a and b are neighbours. Each move changes only a few arrows, so it is O(1). At the end, walk along the list once. Time O(n + moves), memory O(n).`,tests:{sig:`int[] lineAtTheEnd(int n, int[][] moves)`,tests:[[[5,[[1,4],[5,2],[4,5]]],`[2,5,4,3,1]`],[[2,[[1,2]]],`[2,1]`],[[2,[[2,1],[2,1]]],`[1,2]`],[[3,[[1,2],[2,1],[2,1]]],`[1,2,3]`],[[5,[[2,4],[1,4],[5,2],[4,2],[3,2]]],`[1,2,3,4,5]`],[[6,[[5,2],[5,6],[5,6],[2,1],[1,6],[6,2]]],`[2,6,3,4,1,5]`],[[8,[[4,7],[3,8],[6,2],[3,2],[3,1],[1,5],[4,8],[4,6]]],`[3,2,6,4,5,1,7,8]`],[[10,[[2,4],[5,1],[6,4],[8,9],[1,6],[7,6],[10,4],[1,7],[8,1],[9,10]]],`[5,3,4,10,9,6,7,1,8,2]`],[[12,[[10,3],[12,9],[4,12],[7,9],[1,12],[6,9],[7,5],[3,1],[3,10],[9,3],[6,12],[1,8]]],`[2,10,3,9,5,7,8,1,12,6,4,11]`],[[14,[[5,14],[12,7],[5,11],[6,2],[8,10],[5,10],[3,9],[8,7],[7,10],[8,10],[11,2],[11,8],[8,10],[4,14]]],`[1,2,6,12,9,3,10,8,11,7,5,13,14,4]`],[[16,[[8,7],[15,1],[13,11],[2,9],[15,1],[8,12],[6,11],[8,12],[2,15],[2,4],[9,11],[7,1],[5,12],[5,13],[15,12],[13,4]]],`[1,7,3,4,13,2,10,11,9,6,5,12,15,8,14,16]`]],seed:314,speed:`#588896:e4184652`},answers:{java:`import java.util.*;

class Solution {
    static int[] lineAtTheEnd(int n, int[][] moves) {
        int[] prev = new int[n + 2];
        int[] next = new int[n + 2];
        for (int c = 1; c <= n + 1; c++) {
            prev[c] = c - 1;
            next[c - 1] = c;
        }
        for (int[] move : moves) {
            int a = move[0];
            int b = move[1];
            next[prev[a]] = next[a];
            prev[next[a]] = prev[a];
            int after = next[b];
            next[b] = a;
            prev[a] = b;
            next[a] = after;
            prev[after] = a;
        }
        int[] line = new int[n];
        int child = next[0];
        for (int i = 0; i < n; i++) {
            line[i] = child;
            child = next[child];
        }
        return line;
    }
}
`,pseudo:`function lineAtTheEnd(n, moves)
    prev = new array of n + 2 times 0
    next = new array of n + 2 times 0
    for c from 1 to n + 1
        prev[c] = c - 1
        next[c - 1] = c
    for each move in moves
        a = move[0]
        b = move[1]
        next[prev[a]] = next[a]
        prev[next[a]] = prev[a]
        after = next[b]
        next[b] = a
        prev[a] = b
        next[a] = after
        prev[after] = a
    line = new array of n times 0
    child = next[0]
    for i from 0 to n - 1
        line[i] = child
        child = next[child]
    return line`,python:`from prelude import *


def line_at_the_end(n, moves):
    prev = [0] * (n + 2)
    next_ = [0] * (n + 2)
    for c in range(1, n + 2):
        prev[c] = c - 1
        next_[c - 1] = c
    for move in moves:
        a = move[0]
        b = move[1]
        next_[prev[a]] = next_[a]
        prev[next_[a]] = prev[a]
        after = next_[b]
        next_[b] = a
        prev[a] = b
        next_[a] = after
        prev[after] = a
    line = [0] * n
    child = next_[0]
    for i in range(n):
        line[i] = child
        child = next_[child]
    return line
`,cpp:`vector<int> lineAtTheEnd(int n, vector<vector<int>>& moves) {
    vector<int> prev(n + 2);
    vector<int> next(n + 2);
    for (int c = 1; c <= n + 1; c++) {
        prev[c] = c - 1;
        next[c - 1] = c;
    }
    for (auto& move : moves) {
        int a = move[0];
        int b = move[1];
        next[prev[a]] = next[a];
        prev[next[a]] = prev[a];
        int after = next[b];
        next[b] = a;
        prev[a] = b;
        next[a] = after;
        prev[after] = a;
    }
    vector<int> line(n);
    int child = next[0];
    for (int i = 0; i < n; i++) {
        line[i] = child;
        child = next[child];
    }
    return line;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] LineAtTheEnd(int n, int[][] moves) {
        int[] prev = new int[n + 2];
        int[] next = new int[n + 2];
        for (int c = 1; c <= n + 1; c++) {
            prev[c] = c - 1;
            next[c - 1] = c;
        }
        foreach (int[] move in moves) {
            int a = move[0];
            int b = move[1];
            next[prev[a]] = next[a];
            prev[next[a]] = prev[a];
            int after = next[b];
            next[b] = a;
            prev[a] = b;
            next[a] = after;
            prev[after] = a;
        }
        int[] line = new int[n];
        int child = next[0];
        for (int i = 0; i < n; i++) {
            line[i] = child;
            child = next[child];
        }
        return line;
    }
}
`,c:`int* lineAtTheEnd(int n, int** moves, int movesSize, int* movesColSize, int* returnSize) {
    int* prev = calloc(n + 2, sizeof(int));
    int* next = calloc(n + 2, sizeof(int));
    for (int c = 1; c <= n + 1; c++) {
        prev[c] = c - 1;
        next[c - 1] = c;
    }
    for (int j = 0; j < movesSize; j++) {
        int* move = moves[j];
        int a = move[0];
        int b = move[1];
        next[prev[a]] = next[a];
        prev[next[a]] = prev[a];
        int after = next[b];
        next[b] = a;
        prev[a] = b;
        next[a] = after;
        prev[after] = a;
    }
    int* line = calloc(n, sizeof(int));
    int child = next[0];
    for (int i = 0; i < n; i++) {
        line[i] = child;
        child = next[child];
    }
    *returnSize = n;
    return line;
}
`}}};export{e as default};