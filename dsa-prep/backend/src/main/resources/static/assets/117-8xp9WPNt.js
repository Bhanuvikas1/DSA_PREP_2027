var e={n2171:{question:"A cat sat in the park from the minute `from` until the minute `to`. The visitor i was in the park from `visits[i][0]` until `visits[i][1]`.\nA visitor met the cat if both were in the park at the same time for at least one minute. If one of them comes exactly when the other one leaves, they don’t meet. Return how many visitors met the cat.",limits:`- 1 to 50,000 visitors
- 0 <= from < to <= 1,000,000, and the same for each visit`,note:`The visitors with 15 to 18, 5 to 60 and 20 to 25 met the cat. The first one left when the cat came, and the third one came when the cat left.`,hints:[`There are many cases: inside, around, overlapping on the left or on the right. Is it easier to say when they did **not** meet?`,`They didn’t meet if the visitor left before the cat came, or came after the cat left.`,`So they met if visit[0] < to and visit[1] > from.`],solution:"Two time spans can overlap in many ways, and it is easy to forget one of them. It is much simpler to think of the opposite. They did not meet if the visitor left at `from` or earlier, or came at `to` or later. In all other cases, they met. So the condition is: the visitor came before `to` **and** left after `from`. This one line covers all cases, also when the visit is completely around the time of the cat. Because an equal time is no meeting, we use < and >, and not <= and >=. The time is O(n), and the memory is O(1). You need this test in nearly all problems with time spans.",tests:{sig:`int metTheCat(int[][] visits, int from, int to)`,tests:[[[[[0,10],[15,18],[30,45],[5,60],[20,25]],10,30],`3`],[[[[3,4]],1,9],`1`],[[[[5,6],[4,12],[1,8]],10,15],`1`],[[[[0,8],[10,17],[4,9],[9,12]],13,17],`1`],[[[[11,14]],6,10],`0`],[[[[0,6],[13,14]],9,16],`1`],[[[[5,10]],12,13],`0`],[[[[12,15]],12,19],`1`],[[[[3,8],[11,14],[1,4],[0,3],[13,19],[12,18],[8,10]],0,6],`3`],[[[[14,21],[7,14],[4,6],[5,6],[14,19],[7,14],[12,20]],2,3],`0`],[[[[14,22],[10,16],[11,12],[10,17],[1,5]],13,21],`3`]],seed:1171,speed:`13551`},answers:{java:`import java.util.*;

class Solution {
    static int metTheCat(int[][] visits, int from, int to) {
        int met = 0;
        for (int[] v : visits) {
            if (v[0] < to && v[1] > from) met++;
        }
        return met;
    }
}
`,pseudo:`function metTheCat(visits, from, to)
    met = 0
    for each v in visits
        if v[0] < to and v[1] > from
            met = met + 1
    return met`,python:`from prelude import *


def met_the_cat(visits, from_, to):
    met = 0
    for v in visits:
        if v[0] < to and v[1] > from_:
            met += 1
    return met
`,cpp:`int metTheCat(vector<vector<int>>& visits, int from, int to) {
    int met = 0;
    for (auto& v : visits) {
        if (v[0] < to && v[1] > from) met++;
    }
    return met;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MetTheCat(int[][] visits, int from, int to) {
        int met = 0;
        foreach (int[] v in visits) {
            if (v[0] < to && v[1] > from) met++;
        }
        return met;
    }
}
`,c:`int metTheCat(int** visits, int visitsSize, int* visitsColSize, int from, int to) {
    int met = 0;
    for (int i = 0; i < visitsSize; i++) {
        int* v = visits[i];
        if (v[0] < to && v[1] > from) met++;
    }
    return met;
}
`}},n2172:{question:"Two children can play on a seesaw if the heavier one weighs **at most twice** as much as the lighter one. `kilos[i]` is the weight of child i.\nReturn how many different pairs of children can play together.",limits:`- 1 to 100,000 children
- 1 <= kilos[i] <= 1,000,000`,note:`The pairs are 20 with 30, 20 with 12, 20 with 40, 45 with 30, 45 with 40 and 30 with 40.`,hints:[`Does the order of the children in the list matter?`,`No, so sort them. For the heavier child of a pair, which lighter ones fit?`,`All from half of the weight upwards. When the heavier child gets heavier, this border only moves to the right.`],solution:"The order in the list doesn’t matter, so sort the weights. Now take each child as the heavier one of a pair. The partners stand before this child in the sorted list. A partner fits if the doubled weight is at least as large as the weight of the heavier child. So the partners are one block directly before this child, and we only need the beginning of this block. When we go to the next child, who is at least as heavy, the beginning can only move to the right and never back. So two pointers are enough. The child at the place `right` has right - left partners. After sorting, both pointers together make at most 2n steps. So the time is O(n log n), and the memory is O(1) besides the sorting. The number of pairs can be about 5 billion, so it needs 64 bits.",tests:{sig:`long seesawPairs(int[] kilos)`,tests:[[[[20,45,30,12,40]],`6`],[[[5,5]],`1`],[[[25]],`0`],[[[6,21,16]],`1`],[[[6,4,24,15,25]],`4`],[[[22,30,21,6,11,29]],`9`],[[[3,21,27,9,17,30,5,21]],`13`],[[[24,25,30,5,8,12,17,28,16,27]],`27`],[[[28,9,9,25,17,27,2,8,22,7,16,4]],`29`],[[[24,30,5,23,23,1,11,26,27,11,30,13,15,12]],`45`],[[[10,3,15,25,3,2,30,10,29,29,10,7,3,3,18,19]],`46`]],seed:1172,speed:`2493855671`},answers:{java:`import java.util.*;

class Solution {
    static long seesawPairs(int[] kilos) {
        Arrays.sort(kilos);
        long pairs = 0;
        int left = 0;
        for (int right = 0; right < kilos.length; right++) {
            while (2 * kilos[left] < kilos[right]) left++;
            pairs += right - left;
        }
        return pairs;
    }
}
`,pseudo:`function seesawPairs(kilos)
    sort kilos
    pairs = 0
    left = 0
    for right from 0 to length(kilos) - 1
        while 2 * kilos[left] < kilos[right]
            left = left + 1
        pairs = pairs + right - left
    return pairs`,python:`from prelude import *


def seesaw_pairs(kilos):
    kilos.sort()
    pairs = 0
    left = 0
    for right in range(len(kilos)):
        while 2 * kilos[left] < kilos[right]:
            left += 1
        pairs += right - left
    return pairs
`,cpp:`long long seesawPairs(vector<int>& kilos) {
    sort(kilos.begin(), kilos.end());
    long long pairs = 0;
    int left = 0;
    for (int right = 0; right < (int) kilos.size(); right++) {
        while (2 * kilos[left] < kilos[right]) left++;
        pairs += right - left;
    }
    return pairs;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long SeesawPairs(int[] kilos) {
        Array.Sort(kilos);
        long pairs = 0;
        int left = 0;
        for (int right = 0; right < kilos.Length; right++) {
            while (2 * kilos[left] < kilos[right]) left++;
            pairs += right - left;
        }
        return pairs;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

long long seesawPairs(int* kilos, int kilosSize) {
    qsort(kilos, kilosSize, sizeof(int), by_value);
    long long pairs = 0;
    int left = 0;
    for (int right = 0; right < kilosSize; right++) {
        while (2 * kilos[left] < kilos[right]) left++;
        pairs += right - left;
    }
    return pairs;
}
`}},n2173:{question:"There are 20 hobbies. The number `person[i]` shows the hobbies of person i: written with ones and zeros, a 1 at the place b means that the person has the hobby b.\nPeople come to a party in the order of the list, and you invite some of them to a table, in the same order. Two people who sit down directly one after the other must have **at least one hobby in common**. Return the largest number of people at the table.",limits:`- 1 to 50,000 people
- 0 <= person[i] < 2^20`,note:`5 is 101, 4 is 100 and 6 is 110. These three share the hobby 2. With 2, 3 and 6, there are three people too.`,hints:[`Let chain[i] be the longest chain that ends with person i. Comparing with all earlier people takes O(n²).`,`What must you know about the earlier people? Only which hobbies they have, and how long their chains are.`,`So keep for each hobby the longest chain that ends with a person who has this hobby. For a new person, look at their hobbies.`],solution:`Let the chain of a person be the longest one that ends with this person. The person before must share a hobby. We could test all earlier people, but this takes O(n²). Turn the question around: for each hobby b, remember best[b], the longest chain so far whose last person has the hobby b. For a new person, look at all their hobbies and take the largest best[b]. The own chain is one longer. Then write this value to best[b] for **all** hobbies of this person, because the next one can use any of them. The new value is at least as large as each old one there, so we never lose something. A person without hobbies can only sit alone, which is a chain of length 1. There are 20 hobbies, so the time is O(20 × n), which is O(n), and the memory is O(20). Taking the first person that fits is wrong, because a chain with other hobbies may become longer.`,tests:{sig:`int longestTable(int[] person)`,tests:[[[[5,2,4,3,8,6]],`3`],[[[0]],`1`],[[[4]],`1`],[[[16,1,4]],`1`],[[[7,8,19,8,21]],`3`],[[[9,2,1,4,16,16]],`2`],[[[4,2,8,2,1,8,2,2]],`4`],[[[23,1,1,1,1,1,8,4,16,11]],`7`],[[[1,8,2,20,1,1,8,21,16,4,26]],`6`],[[[8,8,16,8,1,4,16,19,16,28,1]],`5`],[[[26,1,8,9,2,28,16,1,16,4,8]],`6`]],seed:1173,speed:`13159`},answers:{java:`import java.util.*;

class Solution {
    static int longestTable(int[] person) {
        int[] best = new int[20];
        int most = 0;
        for (int p : person) {
            int chain = 0;
            for (int b = 0; b < 20; b++) {
                if ((p >> b & 1) == 1) chain = Math.max(chain, best[b]);
            }
            chain++;
            for (int b = 0; b < 20; b++) {
                if ((p >> b & 1) == 1) best[b] = chain;
            }
            most = Math.max(most, chain);
        }
        return most;
    }
}
`,pseudo:`function longestTable(person)
    best = new array of 20 times 0
    most = 0
    for each p in person
        chain = 0
        for b from 0 to 19
            if (bit b of p) == 1
                chain = max(chain, best[b])
        chain = chain + 1
        for b from 0 to 19
            if (bit b of p) == 1
                best[b] = chain
        most = max(most, chain)
    return most`,python:`from prelude import *


def longest_table(person):
    best = [0] * 20
    most = 0
    for p in person:
        chain = 0
        for b in range(20):
            if ((p >> b & 1)) == 1:
                chain = max(chain, best[b])
        chain += 1
        for b in range(20):
            if ((p >> b & 1)) == 1:
                best[b] = chain
        most = max(most, chain)
    return most
`,cpp:`int longestTable(vector<int>& person) {
    vector<int> best(20);
    int most = 0;
    for (int p : person) {
        int chain = 0;
        for (int b = 0; b < 20; b++) {
            if ((p >> b & 1) == 1) chain = max(chain, best[b]);
        }
        chain++;
        for (int b = 0; b < 20; b++) {
            if ((p >> b & 1) == 1) best[b] = chain;
        }
        most = max(most, chain);
    }
    return most;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestTable(int[] person) {
        int[] best = new int[20];
        int most = 0;
        foreach (int p in person) {
            int chain = 0;
            for (int b = 0; b < 20; b++) {
                if ((p >> b & 1) == 1) chain = Math.Max(chain, best[b]);
            }
            chain++;
            for (int b = 0; b < 20; b++) {
                if ((p >> b & 1) == 1) best[b] = chain;
            }
            most = Math.Max(most, chain);
        }
        return most;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestTable(int* person, int personSize) {
    int* best = calloc(20, sizeof(int));
    int most = 0;
    for (int i = 0; i < personSize; i++) {
        int p = person[i];
        int chain = 0;
        for (int b = 0; b < 20; b++) {
            if ((p >> b & 1) == 1) chain = max(chain, best[b]);
        }
        chain++;
        for (int b = 0; b < 20; b++) {
            if ((p >> b & 1) == 1) best[b] = chain;
        }
        most = max(most, chain);
    }
    return most;
}
`}},n2174:{question:"`n` children compare their heights. The sentence `[a, b, d]` means: the child b is exactly `d` centimetres taller than the child a. If d is negative, b is smaller.\nThe sentences are written down one after another. Return the number of the first sentence that contradicts the sentences before it, counted from 0, or -1 if everything fits together.",limits:`- 2 to 50,000 children, 1 to 50,000 sentences, a is not equal to b
- -1,000 <= d <= 1,000`,note:`Child 1 is 5 taller than 0, and 2 is 3 taller than 0, which fits. Then 3 is 4 taller than 2, so 3 is 7 taller than 0. The last sentence says 8.`,hints:[`When can a sentence contradict the ones before? Only if a and b are already connected by other sentences.`,`So use union-find. But you must also know the difference between two children in the same group.`,`Store for each child how much taller it is than its parent in the union-find tree. The sum on the way up is the difference to the leader.`],solution:`If two children were never connected, also not over others, any difference is possible, and the sentence is new information. If they are already connected, their difference is fixed, and we must check it. So we need groups, which is a job for union-find, but with one more thing: for each child, we store how much taller it is than its parent in the tree. If we walk up to the leader and add these numbers, we get how much taller the child is than the leader. For a sentence [a, b, d], calculate both: up(a) and up(b). If the leaders are the same, up(b) - up(a) must be d. If not, return the number of this sentence. If the leaders are different, we join the groups by hanging one leader under the other one. Its difference must be chosen so that the sentence becomes true: leader of b compared with leader of a is up(a) + d - up(b). If we hang the smaller group under the larger one, the way up is never longer than log n. So the time is O(m log n) for m sentences, and the memory is O(n).`,tests:{sig:`int firstContradiction(int n, int[][] sentences)`,tests:[[[4,[[0,1,5],[2,1,2],[0,2,3],[3,2,-4],[0,3,8]]],`4`],[[2,[[0,1,4],[1,0,-4]]],`-1`],[[5,[[2,3,-2],[2,4,-2],[4,2,2],[3,1,0],[3,0,1],[0,2,1],[2,1,-2]]],`-1`],[[4,[[0,2,-5],[0,3,4],[3,2,-9],[2,3,10],[3,1,-3]]],`3`],[[6,[[5,3,5]]],`-1`],[[5,[[2,4,1],[0,4,-4],[0,4,-4]]],`-1`],[[6,[[4,5,-5],[3,4,-1],[4,0,-2]]],`-1`],[[2,[[1,0,-5],[0,1,5],[1,0,-5],[0,1,5],[0,1,5]]],`-1`],[[5,[[1,2,5],[3,4,-7]]],`-1`],[[3,[[2,0,1],[0,1,3],[2,0,2],[2,0,1],[1,0,-3]]],`2`],[[4,[[0,1,3],[0,1,3]]],`-1`]],seed:1174,speed:`49001`},answers:{java:`import java.util.*;

class Solution {
    static int firstContradiction(int n, int[][] sentences) {
        int[] parent = new int[n], taller = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = 0; i < sentences.length; i++) {
            int a = sentences[i][0], b = sentences[i][1], upA = 0, upB = 0;
            while (parent[a] != a) {
                upA += taller[a];
                a = parent[a];
            }
            while (parent[b] != b) {
                upB += taller[b];
                b = parent[b];
            }
            int diff = upA + sentences[i][2] - upB;
            if (a == b) {
                if (diff != 0) return i;
            } else if (size[a] >= size[b]) {
                parent[b] = a;
                taller[b] = diff;
                size[a] += size[b];
            } else {
                parent[a] = b;
                taller[a] = -diff;
                size[b] += size[a];
            }
        }
        return -1;
    }
}
`,pseudo:`function firstContradiction(n, sentences)
    parent = new array of n times 0
    taller = new array of n times 0
    size = new array of n times 0
    for i from 0 to n - 1
        parent[i] = i
        size[i] = 1
    for i from 0 to length(sentences) - 1
        a = sentences[i][0]
        b = sentences[i][1]
        upA = 0
        upB = 0
        while parent[a] != a
            upA = upA + taller[a]
            a = parent[a]
        while parent[b] != b
            upB = upB + taller[b]
            b = parent[b]
        diff = upA + sentences[i][2] - upB
        if a == b
            if diff != 0
                return i
        else if size[a] >= size[b]
            parent[b] = a
            taller[b] = diff
            size[a] = size[a] + size[b]
        else
            parent[a] = b
            taller[a] = -diff
            size[b] = size[b] + size[a]
    return -1`,python:`from prelude import *


def first_contradiction(n, sentences):
    parent = [0] * n
    taller = [0] * n
    size = [0] * n
    for i in range(n):
        parent[i] = i
        size[i] = 1
    for i in range(len(sentences)):
        a = sentences[i][0]
        b = sentences[i][1]
        up_a = 0
        up_b = 0
        while parent[a] != a:
            up_a += taller[a]
            a = parent[a]
        while parent[b] != b:
            up_b += taller[b]
            b = parent[b]
        diff = up_a + sentences[i][2] - up_b
        if a == b:
            if diff != 0:
                return i
        elif size[a] >= size[b]:
            parent[b] = a
            taller[b] = diff
            size[a] += size[b]
        else:
            parent[a] = b
            taller[a] = -diff
            size[b] += size[a]
    return -1
`,cpp:`int firstContradiction(int n, vector<vector<int>>& sentences) {
    vector<int> parent(n), taller(n), size(n);
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = 0; i < (int) sentences.size(); i++) {
        int a = sentences[i][0], b = sentences[i][1], upA = 0, upB = 0;
        while (parent[a] != a) {
            upA += taller[a];
            a = parent[a];
        }
        while (parent[b] != b) {
            upB += taller[b];
            b = parent[b];
        }
        int diff = upA + sentences[i][2] - upB;
        if (a == b) {
            if (diff != 0) return i;
        } else if (size[a] >= size[b]) {
            parent[b] = a;
            taller[b] = diff;
            size[a] += size[b];
        } else {
            parent[a] = b;
            taller[a] = -diff;
            size[b] += size[a];
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstContradiction(int n, int[][] sentences) {
        int[] parent = new int[n], taller = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = 0; i < sentences.Length; i++) {
            int a = sentences[i][0], b = sentences[i][1], upA = 0, upB = 0;
            while (parent[a] != a) {
                upA += taller[a];
                a = parent[a];
            }
            while (parent[b] != b) {
                upB += taller[b];
                b = parent[b];
            }
            int diff = upA + sentences[i][2] - upB;
            if (a == b) {
                if (diff != 0) return i;
            } else if (size[a] >= size[b]) {
                parent[b] = a;
                taller[b] = diff;
                size[a] += size[b];
            } else {
                parent[a] = b;
                taller[a] = -diff;
                size[b] += size[a];
            }
        }
        return -1;
    }
}
`,c:`int firstContradiction(int n, int** sentences, int sentencesSize, int* sentencesColSize) {
    int* parent = calloc(n, sizeof(int));
    int* taller = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = 0; i < sentencesSize; i++) {
        int a = sentences[i][0], b = sentences[i][1], upA = 0, upB = 0;
        while (parent[a] != a) {
            upA += taller[a];
            a = parent[a];
        }
        while (parent[b] != b) {
            upB += taller[b];
            b = parent[b];
        }
        int diff = upA + sentences[i][2] - upB;
        if (a == b) {
            if (diff != 0) return i;
        } else if (size[a] >= size[b]) {
            parent[b] = a;
            taller[b] = diff;
            size[a] += size[b];
        } else {
            parent[a] = b;
            taller[a] = -diff;
            size[b] += size[a];
        }
    }
    return -1;
}
`}},n2175:{question:"A linked list holds the cards of a pile, and the head is the card on top. You deal all cards to `k` places on the table: the first card goes to the place 1, the next one to the place 2 and so on, and after the place k, you begin again with the place 1. Each new card is put **on top** of its little pile.\nThen you collect the piles: the pile of the place 1 is on top, below it comes the pile of the place 2, and so on. Return the new pile from top to bottom.",limits:`- 1 to 50,000 cards
- 1 <= k <= 1,000`,note:`The first pile is 7 4 1 from top to bottom, the second one is 5 2, and the third one is 6 3.`,hints:[`Which operation on a linked list is the same as putting a card on top of a pile?`,`Putting a node in front of the head. So keep one head for each of the k piles.`,`To collect the piles without searching for their ends, remember also the last card of each pile. It is the first one that was put there.`],solution:`Each little pile is a linked list too. Putting a card on top means that the card points to the old head and becomes the new head. This takes O(1), and no new nodes are needed. To collect the piles, the last card of one pile must point to the first card of the next one. Searching for the end of each pile is possible, but it is easier to remember it: the last card of a pile is the very first card that came there. If there are fewer cards than places, some piles are empty, and we skip them. An easy way without any extra list of ends is to collect from the back: go through the places from k to 1, and through each pile, but this turns the piles around. So here we use the list of ends. The time is O(n + k), and the memory is O(k).`,tests:{sig:`ListNode deal(ListNode head, int k)`,tests:[[[[1,2,3,4,5,6,7],3],`[7,4,1,5,2,6,3]`],[[[4,9],5],`[4,9]`],[[[2],3],`[2]`],[[[5,4,8],2],`[8,5,4]`],[[[6,8,4,3,5],3],`[3,6,5,8,4]`],[[[3,5,1,1,2,7],2],`[2,1,3,7,1,5]`],[[[5,4,2,3,8,1,3,6],5],`[1,5,3,4,6,2,3,8]`],[[[2,3,5,9,6,9,4,3,7,5],2],`[7,4,6,5,2,5,3,9,9,3]`],[[[9,5,7,9,3,6,7,2,9,6,3,7],5],`[3,6,9,7,7,5,2,7,9,9,6,3]`],[[[9,1,4,7,9,1,2,3,7,3,2,4,7,4],2],`[7,2,7,2,9,4,9,4,4,3,3,1,7,1]`],[[[2,7,7,3,8,5,7,6,1,4,5,8,6,6,9,4],3],`[4,6,4,7,3,2,6,5,6,8,7,9,8,1,5,7]`]],seed:1175,speed:`#194537:ad3f3185`},answers:{java:`import java.util.*;

class Solution {
    static ListNode deal(ListNode head, int k) {
        ListNode[] top = new ListNode[k], end = new ListNode[k];
        ListNode card = head;
        int place = 0;
        while (card != null) {
            ListNode after = card.next;
            if (top[place] == null) end[place] = card;
            card.next = top[place];
            top[place] = card;
            card = after;
            place = (place + 1) % k;
        }
        for (int i = 0; i + 1 < k; i++) {
            ListNode last = end[i];
            if (top[i + 1] != null) last.next = top[i + 1];
        }
        return top[0];
    }
}
`,pseudo:`function deal(head, k)
    top = new array of k times none
    end = new array of k times none
    card = head
    place = 0
    while card is not none
        after = card.next
        if top[place] is none
            end[place] = card
        card.next = top[place]
        top[place] = card
        card = after
        place = (place + 1) % k
    for i from 0 to k - 2
        last = end[i]
        if top[i + 1] is not none
            last.next = top[i + 1]
    return top[0]`,python:`from prelude import *


def deal(head, k):
    top = [None] * k
    end = [None] * k
    card = head
    place = 0
    while card is not None:
        after = card.next
        if top[place] is None:
            end[place] = card
        card.next = top[place]
        top[place] = card
        card = after
        place = (place + 1) % k
    for i in range(k - 1):
        last = end[i]
        if top[i + 1] is not None:
            last.next = top[i + 1]
    return top[0]
`,cpp:`ListNode* deal(ListNode* head, int k) {
    vector<ListNode*> top(k), end(k);
    ListNode* card = head;
    int place = 0;
    while (card != nullptr) {
        ListNode* after = card->next;
        if (top[place] == nullptr) end[place] = card;
        card->next = top[place];
        top[place] = card;
        card = after;
        place = (place + 1) % k;
    }
    for (int i = 0; i + 1 < k; i++) {
        ListNode* last = end[i];
        if (top[i + 1] != nullptr) last->next = top[i + 1];
    }
    return top[0];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode Deal(ListNode head, int k) {
        ListNode[] top = new ListNode[k], end = new ListNode[k];
        ListNode card = head;
        int place = 0;
        while (card != null) {
            ListNode after = card.next;
            if (top[place] == null) end[place] = card;
            card.next = top[place];
            top[place] = card;
            card = after;
            place = (place + 1) % k;
        }
        for (int i = 0; i + 1 < k; i++) {
            ListNode last = end[i];
            if (top[i + 1] != null) last.next = top[i + 1];
        }
        return top[0];
    }
}
`,c:`struct ListNode* deal(struct ListNode* head, int k) {
    struct ListNode** top = calloc(k, sizeof(struct ListNode*));
    struct ListNode** end = calloc(k, sizeof(struct ListNode*));
    struct ListNode* card = head;
    int place = 0;
    while (card != NULL) {
        struct ListNode* after = card->next;
        if (top[place] == NULL) end[place] = card;
        card->next = top[place];
        top[place] = card;
        card = after;
        place = (place + 1) % k;
    }
    for (int i = 0; i + 1 < k; i++) {
        struct ListNode* last = end[i];
        if (top[i + 1] != NULL) last->next = top[i + 1];
    }
    return top[0];
}
`}},n2176:{question:"In the binary tree `root`, each node is a worker with a number of points. The team of a worker is the worker together with everybody below.\nReturn how many workers have **more** points than the average of their own team. Use the exact average and don’t round it.",limits:`- 1 to 50,000 workers
- 0 <= points <= 1,000`,note:`The left worker with 8 points has the team 8, 9, 2 with the average 6.33. The root has the average 27 / 6 = 4.5. All others are equal to their average.`,hints:[`What do you need from the left and from the right part to calculate the average of a team?`,`The averages of the parts are not enough. You need the sum and the number of people of each part.`,`To avoid rounding, compare points × people with the sum.`],solution:`For the average of a team, we need two numbers: the sum of the points and the number of people. The averages of the two sides are not enough, because the sides can have different sizes. So a recursive function returns the sum and the number of people for each part. The team of a node has the sum left + right + own points, and left + right + 1 people. Then compare. Instead of dividing, which could round, check if points × people is larger than the sum. This is the same question, but with whole numbers. How can one function return two numbers? Here we pack them into one long number: sum × 100,000 + people. An array with two numbers or a small class works too. The good workers are counted in a list with one element, which all calls share. The time is O(n), because each node is visited once, and the memory is O(h) for the open calls.`,tests:{sig:`int betterThanTeam(TreeNode root)`,tests:[[[[`6`,`8`,`1`,`9`,`2`,`null`,`1`]],`2`],[[[`3`]],`0`],[[[`9`,`1`,`9`,`null`,`0`,`7`,`9`,`8`,`1`]],`2`],[[[`3`,`6`,`null`,`null`,`1`,`4`,`null`,`3`,`6`,`4`]],`1`],[[[`6`,`null`,`4`,`4`,`3`,`null`,`null`,`null`,`7`,`null`,`0`,`2`,`null`,`0`,`5`,`0`,`2`,`null`,`null`,`null`,`null`,`0`,`null`,`null`,`1`]],`6`],[[[`6`,`5`,`3`,`null`,`null`,`7`,`3`,`null`,`null`,`null`,`1`,`null`,`2`,`5`,`4`,`null`,`7`,`9`,`8`]],`1`],[[[`0`,`3`,`null`,`null`,`5`,`6`,`0`,`null`,`null`,`null`,`6`,`1`,`null`,`5`,`7`,`null`,`2`,`9`]],`3`],[[[`1`,`null`,`7`,`2`,`0`]],`1`],[[[`5`,`9`,`7`,`2`,`9`,`2`,`4`,`1`]],`4`],[[[`6`,`null`,`2`,`2`,`7`,`3`,`2`,`6`,`1`]],`2`],[[[`5`,`7`,`2`,`null`,`null`,`3`,`9`,`null`,`2`,`2`,`null`,`7`,`9`,`7`]],`1`]],seed:1176,speed:`16099`},answers:{java:`import java.util.*;

class Solution {
    static int betterThanTeam(TreeNode root) {
        int[] good = {0};
        long all = team(root, good);
        if (all == 0) return 0;
        return good[0];
    }

    static long team(TreeNode node, int[] good) {
        if (node == null) return 0;
        long both = team(node.left, good) + team(node.right, good);
        both += (long) node.val * 100000 + 1;
        long sum = both / 100000, people = both % 100000;
        if (node.val * people > sum) good[0]++;
        return both;
    }
}
`,pseudo:`function betterThanTeam(root)
    good = [0]
    all = team(root, good)
    if all == 0
        return 0
    return good[0]

function team(node, good)
    if node is none
        return 0
    both = team(node.left, good) + team(node.right, good)
    both = both + node.val * 100000 + 1
    sum = floor(both / 100000)
    people = both % 100000
    if node.val * people > sum
        good[0] = good[0] + 1
    return both`,python:`from prelude import *


def better_than_team(root):
    good = [0]
    all_ = team(root, good)
    if all_ == 0:
        return 0
    return good[0]


def team(node, good):
    if node is None:
        return 0
    both = team(node.left, good) + team(node.right, good)
    both += node.val * 100000 + 1
    total = both // 100000
    people = both % 100000
    if node.val * people > total:
        good[0] += 1
    return both
`,cpp:`long long team(TreeNode* node, int& good) {
    if (node == nullptr) return 0;
    long long both = team(node->left, good) + team(node->right, good);
    both += (long long) node->val * 100000 + 1;
    long long sum = both / 100000, people = both % 100000;
    if (node->val * people > sum) good++;
    return both;
}

int betterThanTeam(TreeNode* root) {
    int good = 0;
    long long all = team(root, good);
    if (all == 0) return 0;
    return good;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BetterThanTeam(TreeNode root) {
        int good = 0;
        long all = Team(root, ref good);
        if (all == 0) return 0;
        return good;
    }

    static long Team(TreeNode node, ref int good) {
        if (node == null) return 0;
        long both = Team(node.left, ref good) + Team(node.right, ref good);
        both += (long) node.val * 100000 + 1;
        long sum = both / 100000, people = both % 100000;
        if (node.val * people > sum) good++;
        return both;
    }
}
`,c:`static long long team(struct TreeNode* node, int* good) {
    if (node == NULL) return 0;
    long long both = team(node->left, good) + team(node->right, good);
    both += (long long) node->val * 100000 + 1;
    long long sum = both / 100000, people = both % 100000;
    if (node->val * people > sum) (*good)++;
    return both;
}

int betterThanTeam(struct TreeNode* root) {
    int good = 0;
    long long all = team(root, &good);
    if (all == 0) return 0;
    return good;
}
`}},n2177:{question:"Two rows of children stand opposite each other. `left[i]` and `right[j]` are the heights in the two rows. A child can give a hand to a child in the other row if their heights differ by at most `d`. Each child gives a hand to at most one other child.\nThe arms must not cross: if the child i holds the hand of j, a child after i can only hold the hand of a child after j. Return the largest number of pairs.",limits:`- 1 to 1,000 children in each row
- 1 <= height <= 200, 0 <= d <= 200`,note:`One way is 120 with 121, 110 with 112 and 128 with 130.`,hints:[`Look at the last child in each row. What are the possibilities?`,`They hold hands, if they fit. Or at least one of them holds no hand.`,`pairs[i][j] is the best result for the first i children on the left and the first j on the right. If the last two fit, joining them is never worse.`],solution:`Look only at the first i children on the left and the first j on the right, and let pairs[i][j] be the best number for them. What happens with the last two? If at least one of them holds no hand of a child in this part, we can leave this child out: pairs[i - 1][j] or pairs[i][j - 1]. If both hold hands, then it must be with each other, because otherwise the arms would cross. This is possible if the heights fit, and it gives pairs[i - 1][j - 1] + 1. The answer for i and j is the largest of these. This is the same idea as for the longest common part of two texts, but "equal" is replaced by "close enough". There are n × m fields in the table, and each one takes O(1). So the time is O(n × m), which is a million steps. The row i needs only the row i - 1, so two rows of memory would be enough. Taking the first partner that fits is wrong, because it can block many others.`,tests:{sig:`int mostPairs(int[] left, int[] right, int d)`,tests:[[[[120,135,110,128],[133,121,112,130,111],3],`3`],[[[100],[150],9],`0`],[[[10,7,1,2,4,6],[1,2,9,11,8],3],`3`],[[[2,11,4,10,5],[8,12,8,11],2],`2`],[[[8,11,6,8,6],[9,9],0],`0`],[[[5,1,1,10,11,10],[2,7,3,6,5],0],`1`],[[[1,6,10,3,11,12],[12,4,7,2],2],`2`],[[[11,10,2,3,1,7],[6,1,3],1],`2`],[[[2,5,1,10,3,8],[8,5],2],`2`],[[[3,7],[12],0],`0`],[[[6,5,6],[10,9,6,12,8],3],`3`]],seed:1177,speed:`337`},answers:{java:`import java.util.*;

class Solution {
    static int mostPairs(int[] left, int[] right, int d) {
        int n = left.length, m = right.length;
        int[][] pairs = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                pairs[i][j] = Math.max(pairs[i - 1][j], pairs[i][j - 1]);
                if (Math.abs(left[i - 1] - right[j - 1]) <= d) {
                    pairs[i][j] = Math.max(pairs[i][j], pairs[i - 1][j - 1] + 1);
                }
            }
        }
        return pairs[n][m];
    }
}
`,pseudo:`function mostPairs(left, right, d)
    n = length(left)
    m = length(right)
    pairs = new table of n + 1 by m + 1, all 0
    for i from 1 to n
        for j from 1 to m
            pairs[i][j] = max(pairs[i - 1][j], pairs[i][j - 1])
            if abs(left[i - 1] - right[j - 1]) <= d
                pairs[i][j] = max(pairs[i][j], pairs[i - 1][j - 1] + 1)
    return pairs[n][m]`,python:`from prelude import *


def most_pairs(left, right, d):
    n = len(left)
    m = len(right)
    pairs = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            pairs[i][j] = max(pairs[i - 1][j], pairs[i][j - 1])
            if abs(left[i - 1] - right[j - 1]) <= d:
                pairs[i][j] = max(pairs[i][j], pairs[i - 1][j - 1] + 1)
    return pairs[n][m]
`,cpp:`int mostPairs(vector<int>& left, vector<int>& right, int d) {
    int n = (int) left.size(), m = (int) right.size();
    vector<vector<int>> pairs(n + 1, vector<int>(m + 1));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            pairs[i][j] = max(pairs[i - 1][j], pairs[i][j - 1]);
            if (abs(left[i - 1] - right[j - 1]) <= d) {
                pairs[i][j] = max(pairs[i][j], pairs[i - 1][j - 1] + 1);
            }
        }
    }
    return pairs[n][m];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int MostPairs(int[] left, int[] right, int d) {
        int n = left.Length, m = right.Length;
        int[][] pairs = Enumerable.Range(0, n + 1).Select(_ => new int[m + 1]).ToArray();
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                pairs[i][j] = Math.Max(pairs[i - 1][j], pairs[i][j - 1]);
                if (Math.Abs(left[i - 1] - right[j - 1]) <= d) {
                    pairs[i][j] = Math.Max(pairs[i][j], pairs[i - 1][j - 1] + 1);
                }
            }
        }
        return pairs[n][m];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int mostPairs(int* left, int leftSize, int* right, int rightSize, int d) {
    int n = leftSize, m = rightSize;
    int** pairs = grid_int(n + 1, m + 1);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            pairs[i][j] = max(pairs[i - 1][j], pairs[i][j - 1]);
            if (abs(left[i - 1] - right[j - 1]) <= d) {
                pairs[i][j] = max(pairs[i][j], pairs[i - 1][j - 1] + 1);
            }
        }
    }
    return pairs[n][m];
}
`}},n2178:JSON.parse('{"question":"You live at the place 0 of a town with `n` places. The street `[a, b, m]` connects a and b in both directions and takes m minutes. You must go to **all** places in `shops`, in any order, and then come back home. You may pass places and streets several times.\\nReturn the shortest total time, or -1 if a shop can’t be reached.","limits":"- 2 to 2,000 places, 0 to 10,000 streets, 1 <= m <= 1,000\\n- 1 to 10 different shops, and none of them is at the place 0","note":"Go to 4 and back in 2 minutes. Then go over 1 and 2 to 3 in 9 minutes, and back in 9 minutes.","hints":["Between two shops, you always take the shortest way. So which numbers do you need first?","The shortest times between home and all shops, and between each two shops. One Dijkstra from each of these places gives them.","Then only the order of the shops is open. Use a table: the best time for a set of visited shops and the last shop."],"solution":"The problem has two parts. First, between two important places, which are home and the shops, we always take the shortest way. So make one Dijkstra from each shop. This gives the times to all other shops and to home, because the streets go in both directions. Second, we must find the best order. Trying all orders of 10 shops means 3.6 million orders with 11 steps each. It is better to notice that after some shops, only two things matter: which shops are done, and where we are now. So let best[set][last] be the shortest time to visit exactly the shops in the set and to be at `last`. A set is a number with one bit for each shop. From there, go to each shop that is not in the set. At the end, add the way home from the last shop. For s shops, the first part takes O(s × m log m), and the second part O(2^s × s²), which is only about 100,000 steps. The memory is O(n + m + 2^s × s). Always going to the nearest shop next can be wrong.","tests":{"sig":"int shoppingTime(int n, int[][] streets, int[] shops)","tests":[[[5,[[0,1,4],[1,2,3],[2,0,9],[2,3,2],[0,4,1]],[3,4]],"20"],[[3,[[0,1,5]],[2]],"-1"],[[6,[[0,1,3],[1,2,4],[2,3,2],[3,4,8],[4,5,6]],[1,4,3,5]],"46"],[[6,[[0,1,6],[1,2,3],[2,3,9],[3,4,7],[4,5,4],[3,4,6],[0,5,1],[2,0,1],[3,2,4]],[3,2,1,5]],"18"],[[2,[[0,1,2],[1,0,4],[1,0,8]],[1]],"4"],[[5,[[0,1,5],[1,2,6],[2,3,9],[3,4,8],[4,3,9]],[1]],"10"],[[6,[[0,1,4],[1,2,9],[2,3,3],[3,1,3],[4,5,7],[2,5,5],[4,5,1],[0,2,7],[0,4,6]],[4,5,2,3]],"22"],[[6,[[0,1,4],[1,5,8],[2,3,5],[3,4,1],[4,5,1],[4,0,8],[1,4,4],[1,0,9],[5,1,4]],[2]],"28"],[[5,[[0,1,1],[1,2,3],[2,3,4],[3,4,9],[1,2,6],[3,1,7]],[3,1,4]],"34"],[[2,[[0,1,8],[0,1,6],[1,0,7],[0,1,6],[1,0,8],[0,1,5],[1,0,7],[1,0,5],[1,0,4]],[1]],"8"],[[6,[[0,1,8],[1,2,4],[2,3,3],[3,4,6],[4,5,4],[2,5,9],[1,2,1],[3,0,5]],[4]],"22"]],"seed":1178,"speed":"9087"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static int shoppingTime(int n, int[][] streets, int[] shops) {\\n        int m = streets.length, s = shops.length, far = 1000000000, result = far;\\n        int[] first = new int[n], other = new int[2 * m];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = streets[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        int[][] way = new int[s][n], best = new int[1 << s][s];\\n        for (int i = 0; i < s; i++) {\\n            int[] time = way[i];\\n            for (int j = 0; j < n; j++) time[j] = far;\\n            time[shops[i]] = 0;\\n            PriorityQueue<Long> heap = new PriorityQueue<>();\\n            heap.offer((long) shops[i]);\\n            while (!heap.isEmpty()) {\\n                long top = heap.poll();\\n                int now = (int) (top % n), t = (int) (top / n);\\n                if (t > time[now]) continue;\\n                for (int e = first[now]; e >= 0; e = other[e]) {\\n                    int to = streets[e / 2][1 - e % 2], then = t + streets[e / 2][2];\\n                    if (then >= time[to]) continue;\\n                    time[to] = then;\\n                    heap.offer((long) then * n + to);\\n                }\\n            }\\n            if (time[0] == far) return -1;\\n        }\\n        for (int set = 1; set < 1 << s; set++) {\\n            for (int last = 0; last < s; last++) {\\n                best[set][last] = far;\\n                if ((set >> last & 1) == 0) continue;\\n                int before = set ^ (1 << last);\\n                if (before == 0) best[set][last] = way[last][0];\\n                for (int i = 0; i < s; i++) {\\n                    if ((before >> i & 1) == 0) continue;\\n                    best[set][last] = Math.min(best[set][last], best[before][i] + way[i][shops[last]]);\\n                }\\n            }\\n        }\\n        for (int last = 0; last < s; last++) {\\n            result = Math.min(result, best[(1 << s) - 1][last] + way[last][0]);\\n        }\\n        return result;\\n    }\\n}\\n","pseudo":"function shoppingTime(n, streets, shops)\\n    m = length(streets)\\n    s = length(shops)\\n    far = 1000000000\\n    result = far\\n    first = new array of n times 0\\n    other = new array of 2 * m times 0\\n    for i from 0 to n - 1\\n        first[i] = -1\\n    for e from 0 to 2 * m - 1\\n        from = streets[floor(e / 2)][e % 2]\\n        other[e] = first[from]\\n        first[from] = e\\n    way = new table of s by n, all 0\\n    best = new table of 2^s by s, all 0\\n    for i from 0 to s - 1\\n        time = way[i]\\n        for j from 0 to n - 1\\n            time[j] = far\\n        time[shops[i]] = 0\\n        heap = new min-heap\\n        heap.add(shops[i])\\n        while heap is not empty\\n            top = heap.pop()\\n            now = top % n\\n            t = floor(top / n)\\n            if t > time[now]\\n                continue\\n            e = first[now]\\n            while e >= 0\\n                to = streets[floor(e / 2)][1 - e % 2]\\n                then = t + streets[floor(e / 2)][2]\\n                if then >= time[to]\\n                    e = other[e]\\n                    continue\\n                time[to] = then\\n                heap.add(then * n + to)\\n                e = other[e]\\n        if time[0] == far\\n            return -1\\n    for set from 1 to 2^s - 1\\n        for last from 0 to s - 1\\n            best[set][last] = far\\n            if (bit last of set) == 0\\n                continue\\n            before = set XOR 2^last\\n            if before == 0\\n                best[set][last] = way[last][0]\\n            for i from 0 to s - 1\\n                if (bit i of before) == 0\\n                    continue\\n                best[set][last] = min(best[set][last], best[before][i] + way[i][shops[last]])\\n    for last from 0 to s - 1\\n        result = min(result, best[2^s - 1][last] + way[last][0])\\n    return result","python":"from prelude import *\\n\\n\\ndef shopping_time(n, streets, shops):\\n    m = len(streets)\\n    s = len(shops)\\n    far = 1000000000\\n    result = far\\n    first = [0] * n\\n    other = [0] * (2 * m)\\n    for i in range(n):\\n        first[i] = -1\\n    for e in range(2 * m):\\n        from_ = streets[e // 2][e % 2]\\n        other[e] = first[from_]\\n        first[from_] = e\\n    way = [[0] * n for _ in range(s)]\\n    best = [[0] * s for _ in range(2**s)]\\n    for i in range(s):\\n        time = way[i]\\n        for j in range(n):\\n            time[j] = far\\n        time[shops[i]] = 0\\n        heap = []\\n        heappush(heap, shops[i])\\n        while heap:\\n            top = heappop(heap)\\n            now = top % n\\n            t = top // n\\n            if t > time[now]:\\n                continue\\n            e = first[now]\\n            while e >= 0:\\n                to = streets[e // 2][1 - e % 2]\\n                then = t + streets[e // 2][2]\\n                if then >= time[to]:\\n                    e = other[e]\\n                    continue\\n                time[to] = then\\n                heappush(heap, then * n + to)\\n                e = other[e]\\n        if time[0] == far:\\n            return -1\\n    for set_ in range(1, 2**s):\\n        for last in range(s):\\n            best[set_][last] = far\\n            if ((set_ >> last & 1)) == 0:\\n                continue\\n            before = set_ ^ 2**last\\n            if before == 0:\\n                best[set_][last] = way[last][0]\\n            for i in range(s):\\n                if ((before >> i & 1)) == 0:\\n                    continue\\n                best[set_][last] = min(best[set_][last], best[before][i] + way[i][shops[last]])\\n    for last in range(s):\\n        result = min(result, best[2**s - 1][last] + way[last][0])\\n    return result\\n","cpp":"int shoppingTime(int n, vector<vector<int>>& streets, vector<int>& shops) {\\n    int m = (int) streets.size(), s = (int) shops.size(), far = 1000000000, result = far;\\n    vector<int> first(n), other(2 * m);\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = streets[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    vector<vector<int>> way(s, vector<int>(n)), best(1 << s, vector<int>(s));\\n    for (int i = 0; i < s; i++) {\\n        vector<int> &time = way[i];\\n        for (int j = 0; j < n; j++) time[j] = far;\\n        time[shops[i]] = 0;\\n        priority_queue<long long, vector<long long>, greater<long long>> heap;\\n        heap.push((long long) shops[i]);\\n        while (!heap.empty()) {\\n            long long top = heap.top();\\n            heap.pop();\\n            int now = (int) (top % n), t = (int) (top / n);\\n            if (t > time[now]) continue;\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = streets[e / 2][1 - e % 2], then = t + streets[e / 2][2];\\n                if (then >= time[to]) continue;\\n                time[to] = then;\\n                heap.push((long long) then * n + to);\\n            }\\n        }\\n        if (time[0] == far) return -1;\\n    }\\n    for (int set = 1; set < 1 << s; set++) {\\n        for (int last = 0; last < s; last++) {\\n            best[set][last] = far;\\n            if ((set >> last & 1) == 0) continue;\\n            int before = set ^ (1 << last);\\n            if (before == 0) best[set][last] = way[last][0];\\n            for (int i = 0; i < s; i++) {\\n                if ((before >> i & 1) == 0) continue;\\n                best[set][last] = min(best[set][last], best[before][i] + way[i][shops[last]]);\\n            }\\n        }\\n    }\\n    for (int last = 0; last < s; last++) {\\n        result = min(result, best[(1 << s) - 1][last] + way[last][0]);\\n    }\\n    return result;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static int ShoppingTime(int n, int[][] streets, int[] shops) {\\n        int m = streets.Length, s = shops.Length, far = 1000000000, result = far;\\n        int[] first = new int[n], other = new int[2 * m];\\n        for (int i = 0; i < n; i++) first[i] = -1;\\n        for (int e = 0; e < 2 * m; e++) {\\n            int from = streets[e / 2][e % 2];\\n            other[e] = first[from];\\n            first[from] = e;\\n        }\\n        int[][] way = Enumerable.Range(0, s).Select(_ => new int[n]).ToArray(), best = Enumerable.Range(0, 1 << s).Select(_ => new int[s]).ToArray();\\n        for (int i = 0; i < s; i++) {\\n            int[] time = way[i];\\n            for (int j = 0; j < n; j++) time[j] = far;\\n            time[shops[i]] = 0;\\n            Heap heap = new Heap();\\n            heap.Add((long) shops[i]);\\n            while (heap.Count > 0) {\\n                long top = heap.Pop()[0];\\n                int now = (int) (top % n), t = (int) (top / n);\\n                if (t > time[now]) continue;\\n                for (int e = first[now]; e >= 0; e = other[e]) {\\n                    int to = streets[e / 2][1 - e % 2], then = t + streets[e / 2][2];\\n                    if (then >= time[to]) continue;\\n                    time[to] = then;\\n                    heap.Add((long) then * n + to);\\n                }\\n            }\\n            if (time[0] == far) return -1;\\n        }\\n        for (int set = 1; set < 1 << s; set++) {\\n            for (int last = 0; last < s; last++) {\\n                best[set][last] = far;\\n                if ((set >> last & 1) == 0) continue;\\n                int before = set ^ (1 << last);\\n                if (before == 0) best[set][last] = way[last][0];\\n                for (int i = 0; i < s; i++) {\\n                    if ((before >> i & 1) == 0) continue;\\n                    best[set][last] = Math.Min(best[set][last], best[before][i] + way[i][shops[last]]);\\n                }\\n            }\\n        }\\n        for (int last = 0; last < s; last++) {\\n            result = Math.Min(result, best[(1 << s) - 1][last] + way[last][0]);\\n        }\\n        return result;\\n    }\\n\\n    // A heap of rows. The row with the smallest first number is on top.\\n    class Heap {\\n        readonly List<long[]> rows = new List<long[]>();\\n        public int Count { get { return rows.Count; } }\\n        public long[] Top() { return rows[0]; }\\n\\n        public void Add(params long[] row) {\\n            int i = rows.Count;\\n            rows.Add(row);\\n            while (i > 0 && rows[(i - 1) / 2][0] > row[0]) {        // move bigger parents down\\n                rows[i] = rows[(i - 1) / 2];\\n                i = (i - 1) / 2;\\n            }\\n            rows[i] = row;\\n        }\\n\\n        public long[] Pop() {\\n            long[] top = rows[0], last = rows[rows.Count - 1];\\n            rows.RemoveAt(rows.Count - 1);\\n            int i = 0, n = rows.Count;\\n            while (2 * i + 1 < n) {                                 // move the smaller child up\\n                int child = 2 * i + 1;\\n                if (child + 1 < n && rows[child + 1][0] < rows[child][0]) child++;\\n                if (rows[child][0] >= last[0]) break;\\n                rows[i] = rows[child];\\n                i = child;\\n            }\\n            if (n > 0) rows[i] = last;\\n            return top;\\n        }\\n    }\\n}\\n","c":"static long long min(long long a, long long b) { return a < b ? a : b; }\\n\\nstatic int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\n// A heap. The item with the smallest key is on top.\\ntypedef struct { long long key; int a, b; } Item;\\ntypedef struct { Item* data; int size, room; } Heap;\\n\\nstatic void heap_add(Heap* h, long long key, int a, int b) {\\n    if (h->size == h->room) {\\n        h->room = h->room * 2 + 8;\\n        h->data = realloc(h->data, h->room * sizeof(Item));\\n    }\\n    int i = h->size++;\\n    while (i > 0 && h->data[(i - 1) / 2].key > key) {            // move bigger parents down\\n        h->data[i] = h->data[(i - 1) / 2];\\n        i = (i - 1) / 2;\\n    }\\n    h->data[i] = (Item) {key, a, b};\\n}\\nstatic Item heap_pop(Heap* h) {\\n    Item top = h->data[0], last = h->data[--h->size];\\n    int i = 0;\\n    while (2 * i + 1 < h->size) {                                // move the smaller child up\\n        int child = 2 * i + 1;\\n        if (child + 1 < h->size && h->data[child + 1].key < h->data[child].key) child++;\\n        if (h->data[child].key >= last.key) break;\\n        h->data[i] = h->data[child];\\n        i = child;\\n    }\\n    h->data[i] = last;\\n    return top;\\n}\\n\\nint shoppingTime(int n, int** streets, int streetsSize, int* streetsColSize, int* shops, int shopsSize) {\\n    int m = streetsSize, s = shopsSize, far = 1000000000, result = far;\\n    int* first = calloc(n, sizeof(int));\\n    int* other = calloc(2 * m, sizeof(int));\\n    for (int i = 0; i < n; i++) first[i] = -1;\\n    for (int e = 0; e < 2 * m; e++) {\\n        int from = streets[e / 2][e % 2];\\n        other[e] = first[from];\\n        first[from] = e;\\n    }\\n    int** way = grid_int(s, n);\\n    int** best = grid_int(1 << s, s);\\n    for (int i = 0; i < s; i++) {\\n        int* time = way[i];\\n        for (int j = 0; j < n; j++) time[j] = far;\\n        time[shops[i]] = 0;\\n        Heap heap = {0};\\n        heap_add(&heap, (long long) shops[i], 0, 0);\\n        while (heap.size > 0) {\\n            long long top = heap_pop(&heap).key;\\n            int now = (int) (top % n), t = (int) (top / n);\\n            if (t > time[now]) continue;\\n            for (int e = first[now]; e >= 0; e = other[e]) {\\n                int to = streets[e / 2][1 - e % 2], then = t + streets[e / 2][2];\\n                if (then >= time[to]) continue;\\n                time[to] = then;\\n                heap_add(&heap, (long long) then * n + to, 0, 0);\\n            }\\n        }\\n        if (time[0] == far) return -1;\\n    }\\n    for (int set = 1; set < 1 << s; set++) {\\n        for (int last = 0; last < s; last++) {\\n            best[set][last] = far;\\n            if ((set >> last & 1) == 0) continue;\\n            int before = set ^ (1 << last);\\n            if (before == 0) best[set][last] = way[last][0];\\n            for (int i = 0; i < s; i++) {\\n                if ((before >> i & 1) == 0) continue;\\n                best[set][last] = min(best[set][last], best[before][i] + way[i][shops[last]]);\\n            }\\n        }\\n    }\\n    for (int last = 0; last < s; last++) {\\n        result = min(result, best[(1 << s) - 1][last] + way[last][0]);\\n    }\\n    return result;\\n}\\n"}}'),n2179:{question:"A menu is one main dish and one dessert. `dishes[i]` and `sweets[j]` are the prices. If you write down the prices of all possible menus and sort them, the cheapest one is number 1.\nReturn the price of the menu number `k`. Menus with the same price are counted separately.",limits:`- 1 to 50,000 main dishes and 1 to 50,000 desserts
- 1 <= price <= 1,000,000,000
- 1 <= k <= 1,000,000,000, and there are at least k menus`,note:`The prices are 7, 8, 10, 11, 11, 13, 14, 14 and 17. The fifth one is 11.`,hints:[`There can be 2.5 billion menus, so you can’t write them all down. Can you count quickly how many menus cost at most x?`,`Sort both lists. When the main dish gets dearer, fewer desserts fit. So one pointer walks forward and the other one walks back.`,`This count grows with x. So use binary search to find the smallest x with at least k menus.`],solution:`We can’t build all menus, but we can turn the question around: how many menus cost at most x? With this count, binary search finds the answer: the smallest x for which at least k menus cost at most x. This x is always the price of a real menu, because at this price the count has just grown. For the counting, sort both lists. Take the main dishes from cheap to dear. For each one, the desserts that fit are a block at the beginning of the list. When the main dish gets dearer, this block only gets shorter. So the second pointer moves only to the left, and one count takes O(n + m) steps. For the binary search, the lowest price is 2 and the highest one 2 billion, which is slightly too large for some additions with 32 bits, so we use 64 bits. This makes about 31 rounds. The time is O(n log n + m log m + 31 × (n + m)), and the memory is O(1) besides the sorting. A heap that takes out the cheapest menu k times would be too slow for a large k.`,tests:{sig:`long menuPrice(int[] dishes, int[] sweets, int k)`,tests:[[[[8,5,11],[2,6,3],5],`11`],[[[4],[4],1],`8`],[[[15,3,1,11,20,19],[4,19,7,18,20,5],5],`8`],[[[3,5,8,4],[17],3],`22`],[[[18,12,17],[10,4,12,15],8],`28`],[[[13,6,17],[14],2],`27`],[[[13,2],[17,19],4],`32`],[[[20,16,13,3],[2],3],`18`],[[[14,18,8],[16,2],2],`16`],[[[15,12],[18,11],1],`23`],[[[4],[19,19,2,16,15,11],1],`6`]],seed:1179,speed:`850552993`},answers:{java:`import java.util.*;

class Solution {
    static long menuPrice(int[] dishes, int[] sweets, int k) {
        Arrays.sort(dishes);
        Arrays.sort(sweets);
        long lo = 2, hi = (long) 2 * 1000000000;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2, menus = 0;
            int j = sweets.length;
            for (int dish : dishes) {
                while (j > 0 && (long) dish + sweets[j - 1] > mid) j--;
                menus += j;
            }
            if (menus >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,pseudo:`function menuPrice(dishes, sweets, k)
    sort dishes
    sort sweets
    lo = 2
    hi = 2 * 1000000000
    while lo < hi
        mid = lo + floor((hi - lo) / 2)
        menus = 0
        j = length(sweets)
        for each dish in dishes
            while j > 0 and dish + sweets[j - 1] > mid
                j = j - 1
            menus = menus + j
        if menus >= k
            hi = mid
        else
            lo = mid + 1
    return lo`,python:`from prelude import *


def menu_price(dishes, sweets, k):
    dishes.sort()
    sweets.sort()
    lo = 2
    hi = 2 * 1000000000
    while lo < hi:
        mid = lo + ((hi - lo) // 2)
        menus = 0
        j = len(sweets)
        for dish in dishes:
            while j > 0 and dish + sweets[j - 1] > mid:
                j -= 1
            menus += j
        if menus >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,cpp:`long long menuPrice(vector<int>& dishes, vector<int>& sweets, int k) {
    sort(dishes.begin(), dishes.end());
    sort(sweets.begin(), sweets.end());
    long long lo = 2, hi = (long long) 2 * 1000000000;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, menus = 0;
        int j = (int) sweets.size();
        for (int dish : dishes) {
            while (j > 0 && (long long) dish + sweets[j - 1] > mid) j--;
            menus += j;
        }
        if (menus >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long MenuPrice(int[] dishes, int[] sweets, int k) {
        Array.Sort(dishes);
        Array.Sort(sweets);
        long lo = 2, hi = (long) 2 * 1000000000;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2, menus = 0;
            int j = sweets.Length;
            foreach (int dish in dishes) {
                while (j > 0 && (long) dish + sweets[j - 1] > mid) j--;
                menus += j;
            }
            if (menus >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,c:`static int by_value(const void* a, const void* b) {
    int x = *(const int*) a, y = *(const int*) b;
    return (x > y) - (x < y);
}

long long menuPrice(int* dishes, int dishesSize, int* sweets, int sweetsSize, int k) {
    qsort(dishes, dishesSize, sizeof(int), by_value);
    qsort(sweets, sweetsSize, sizeof(int), by_value);
    long long lo = 2, hi = (long long) 2 * 1000000000;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, menus = 0;
        int j = sweetsSize;
        for (int i = 0; i < dishesSize; i++) {
            int dish = dishes[i];
            while (j > 0 && (long long) dish + sweets[j - 1] > mid) j--;
            menus += j;
        }
        if (menus >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
`}},n2180:{question:"A chain has links in a row, and `link[i]` is the strength of link i. You cut out a piece: some links that hang next to each other. The strength of a piece is the strength of its **weakest** link.\nOnly pieces with at least `k` links are useful. Return the sum of the strengths of all possible useful pieces.",limits:`- 1 to 50,000 links
- 1 <= link[i] <= 1,000, 1 <= k <= number of links`,note:`The pieces 3 1, then 1 4 and 4 2 have the strengths 1, 1 and 2. The pieces 3 1 4 and 1 4 2 have 1 each, and the whole chain has 1.`,hints:[`There are more than a billion pieces. Instead of going through the pieces, go through the links: in how many pieces is this link the weakest one?`,`A stack gives how far a piece can go to the left and to the right without a weaker link. For links with the same strength, only one of them may count.`,`With a possible beginnings and b possible ends, there are a × b pieces. How many of them have fewer than k links? Count for each beginning, or find a formula.`],solution:`For each link, we count the pieces in which it is the weakest one, and multiply by its strength. A stack finds for each link the nearest weaker link on both sides. So a piece can begin at a different places and end at b different places. If two links are equally strong, the left one gets the piece: on the left side, we stop at links that are weaker or equal, and on the right side only at weaker ones. Without k, there would be a × b pieces. Now take away the pieces with fewer than k links. If a piece goes x links to the left and y links to the right, it has x + y + 1 links. So we need the number of pairs with x < a, y < b and x + y <= k - 2. We get it with a formula: let t(s) = (s + 1) × (s + 2) / 2 be the number of pairs with x + y <= s without other limits. Then take away the pairs with x too large, which are t(s - a), and those with y too large, t(s - b). Both too large at the same time was taken away twice, so add t(s - a - b) again. For a negative s, t is 0. So each link takes O(1) after the stack. The time is O(n), and the memory is O(n).`,tests:{sig:`long usefulPieces(int[] link, int k)`,tests:[[[[3,1,4,2],2],`7`],[[[5,5,5],1],`30`],[[[1],1],`1`],[[[5,7,8],1],`37`],[[[2,1,5,3,6],5],`1`],[[[2,1,9,5,1,2],6],`1`],[[[8,7,1,2,1,4,7,6],5],`10`],[[[5,8,5,4,9,7,7,4,5,7],8],`24`],[[[7,9,1,8,9,8,7,8,9,6,5,4],11],`3`],[[[5,3,5,4,7,4,9,9,3,3,4,3,3,6],2],`293`],[[[1,5,5,8,5,3,8,5,1,5,2,4,5,5,1,9],5],`91`]],seed:1180,speed:`1440003895`},answers:{java:`import java.util.*;

class Solution {
    static long usefulPieces(int[] link, int k) {
        int n = link.length, size = 0;
        int[] stack = new int[n], left = new int[n], right = new int[n];
        for (int i = 0; i < n; i++) right[i] = n;
        for (int i = 0; i < n; i++) {
            while (size > 0 && link[stack[size - 1]] > link[i]) {
                right[stack[size - 1]] = i;
                size--;
            }
            left[i] = -1;
            if (size > 0) left[i] = stack[size - 1];
            stack[size] = i;
            size++;
        }
        long sum = 0;
        for (int i = 0; i < n; i++) {
            long a = i - left[i], b = right[i] - i, s = k - 2;
            long tooShort = under(s) - under(s - a) - under(s - b) + under(s - a - b);
            sum += (a * b - tooShort) * link[i];
        }
        return sum;
    }

    static long under(long s) {
        if (s < 0) return 0;
        return (s + 1) * (s + 2) / 2;
    }
}
`,pseudo:`function usefulPieces(link, k)
    n = length(link)
    size = 0
    stack = new array of n times 0
    left = new array of n times 0
    right = new array of n times 0
    for i from 0 to n - 1
        right[i] = n
    for i from 0 to n - 1
        while size > 0 and link[stack[size - 1]] > link[i]
            right[stack[size - 1]] = i
            size = size - 1
        left[i] = -1
        if size > 0
            left[i] = stack[size - 1]
        stack[size] = i
        size = size + 1
    sum = 0
    for i from 0 to n - 1
        a = i - left[i]
        b = right[i] - i
        s = k - 2
        tooShort = under(s) - under(s - a) - under(s - b) + under(s - a - b)
        sum = sum + (a * b - tooShort) * link[i]
    return sum

function under(s)
    if s < 0
        return 0
    return floor((s + 1) * (s + 2) / 2)`,python:`from prelude import *


def useful_pieces(link, k):
    n = len(link)
    size = 0
    stack = [0] * n
    left = [0] * n
    right = [0] * n
    for i in range(n):
        right[i] = n
    for i in range(n):
        while size > 0 and link[stack[size - 1]] > link[i]:
            right[stack[size - 1]] = i
            size -= 1
        left[i] = -1
        if size > 0:
            left[i] = stack[size - 1]
        stack[size] = i
        size += 1
    total = 0
    for i in range(n):
        a = i - left[i]
        b = right[i] - i
        s = k - 2
        too_short = under(s) - under(s - a) - under(s - b) + under(s - a - b)
        total += (a * b - too_short) * link[i]
    return total


def under(s):
    if s < 0:
        return 0
    return (s + 1) * (s + 2) // 2
`,cpp:`long long under(long long s) {
    if (s < 0) return 0;
    return (s + 1) * (s + 2) / 2;
}

long long usefulPieces(vector<int>& link, int k) {
    int n = (int) link.size(), size = 0;
    vector<int> stack(n), left(n), right(n);
    for (int i = 0; i < n; i++) right[i] = n;
    for (int i = 0; i < n; i++) {
        while (size > 0 && link[stack[size - 1]] > link[i]) {
            right[stack[size - 1]] = i;
            size--;
        }
        left[i] = -1;
        if (size > 0) left[i] = stack[size - 1];
        stack[size] = i;
        size++;
    }
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long a = i - left[i], b = right[i] - i, s = k - 2;
        long long tooShort = under(s) - under(s - a) - under(s - b) + under(s - a - b);
        sum += (a * b - tooShort) * link[i];
    }
    return sum;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long UsefulPieces(int[] link, int k) {
        int n = link.Length, size = 0;
        int[] stack = new int[n], left = new int[n], right = new int[n];
        for (int i = 0; i < n; i++) right[i] = n;
        for (int i = 0; i < n; i++) {
            while (size > 0 && link[stack[size - 1]] > link[i]) {
                right[stack[size - 1]] = i;
                size--;
            }
            left[i] = -1;
            if (size > 0) left[i] = stack[size - 1];
            stack[size] = i;
            size++;
        }
        long sum = 0;
        for (int i = 0; i < n; i++) {
            long a = i - left[i], b = right[i] - i, s = k - 2;
            long tooShort = Under(s) - Under(s - a) - Under(s - b) + Under(s - a - b);
            sum += (a * b - tooShort) * link[i];
        }
        return sum;
    }

    static long Under(long s) {
        if (s < 0) return 0;
        return (s + 1) * (s + 2) / 2;
    }
}
`,c:`static long long under(long long s) {
    if (s < 0) return 0;
    return (s + 1) * (s + 2) / 2;
}

long long usefulPieces(int* link, int linkSize, int k) {
    int n = linkSize, size = 0;
    int* stack = calloc(n, sizeof(int));
    int* left = calloc(n, sizeof(int));
    int* right = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) right[i] = n;
    for (int i = 0; i < n; i++) {
        while (size > 0 && link[stack[size - 1]] > link[i]) {
            right[stack[size - 1]] = i;
            size--;
        }
        left[i] = -1;
        if (size > 0) left[i] = stack[size - 1];
        stack[size] = i;
        size++;
    }
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long a = i - left[i], b = right[i] - i, s = k - 2;
        long long tooShort = under(s) - under(s - a) - under(s - b) + under(s - a - b);
        sum += (a * b - tooShort) * link[i];
    }
    return sum;
}
`}}};export{e as default};