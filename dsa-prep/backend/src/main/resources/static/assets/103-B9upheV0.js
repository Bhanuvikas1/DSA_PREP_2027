var e={n2031:{question:"An old clock with hands shows 12 hours, which is 720 minutes. Today it shows the right time. But the clock runs too fast, and each day it is `gain` minutes further ahead.\nReturn after how many full days the clock shows the right time again.",limits:`- 1 <= gain <= 1,000,000,000`,note:`After 8 days, the clock is 8 × 90 = 720 minutes ahead. That is exactly one full round, so it looks right again.`,hints:[`When does a clock that is ahead look right again?`,`When the minutes that it is ahead make full rounds. So d × gain must be divisible by 720.`,`The part that gain and 720 have in common is already there. Which part of 720 is missing? Use the greatest common divisor.`],solution:`The clock looks right if it is ahead by a multiple of 720 minutes. So we look for the smallest d where d × gain is divisible by 720. Let g be the greatest common divisor of the two numbers. The factor g is already in gain. So d must bring the rest, which is 720 / g. This is also enough, so it is the answer. To find g, use the old trick of Euclid: replace the pair (a, b) by (b, a % b) until b is 0. This needs only O(log gain) steps and O(1) memory. You could also try all d from 1 to 720, because the answer is never larger than 720. That is fine too, if you use 64-bit numbers.`,tests:{sig:`int daysUntilRight(int gain)`,tests:[[[90],`8`],[[7],`720`],[[144],`5`],[[154],`360`],[[500],`36`],[[1440],`1`],[[77],`720`],[[10],`72`],[[720],`1`],[[3e3],`6`],[[48],`15`]],seed:1031,speed:`6`},answers:{java:`import java.util.*;

class Solution {
    static int daysUntilRight(int gain) {
        int a = 720, b = gain;
        while (b > 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return 720 / a;
    }
}
`,pseudo:`function daysUntilRight(gain)
    a = 720
    b = gain
    while b > 0
        rest = a % b
        a = b
        b = rest
    return floor(720 / a)`,python:`from prelude import *


def days_until_right(gain):
    a = 720
    b = gain
    while b > 0:
        rest = a % b
        a = b
        b = rest
    return 720 // a
`,cpp:`int daysUntilRight(int gain) {
    int a = 720, b = gain;
    while (b > 0) {
        int rest = a % b;
        a = b;
        b = rest;
    }
    return 720 / a;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DaysUntilRight(int gain) {
        int a = 720, b = gain;
        while (b > 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return 720 / a;
    }
}
`,c:`int daysUntilRight(int gain) {
    int a = 720, b = gain;
    while (b > 0) {
        int rest = a % b;
        a = b;
        b = rest;
    }
    return 720 / a;
}
`}},n2032:{question:"A poet collects words. In this language, two words rhyme if they are the same from the **last vowel** to the end. The vowels are a, e, i, o and u. For example, `night` and `light` rhyme, because both end with `ight`. A word without a vowel rhymes only with the same word.\nReturn the number of words in the biggest group of words that all rhyme with each other. If a word appears several times, count it each time.",limits:`- 1 to 20,000 words with 1 to 20 small letters`,note:"The words `cat`, `hat` and `sat` all end with `at`.",hints:[`Which part of a word decides about the rhymes?`,`Cut each word: keep only the part from the last vowel to the end. Words that rhyme now look the same.`,`Count the same parts in a hash map. For a word without a vowel, keep the whole word.`],solution:`Two words rhyme exactly if their endings from the last vowel are equal. So each word gets a key: this ending. Go from the end of the word to the left until you find a vowel, and cut there. A word without a vowel keeps all its letters. Could such a key be the same as the key of another word by accident? No, because every other key begins with a vowel. Then count the keys in a hash map, and remember the largest count. If all words together have L letters, the time is O(L), and the map needs O(L) memory.`,tests:{sig:`int biggestRhyme(String[] words)`,tests:[[[[`night`,`cat`,`light`,`hat`,`sat`]],`3`],[[[`shh`,`shh`,`no`]],`2`],[[[`t`,`be`,`eb`]],`1`],[[[`ea`,`a`,`aa`,`bat`,`eaab`]],`3`],[[[`e`,`baa`,`bb`,`at`,`ebe`,`btea`,`et`]],`2`],[[[`eabe`,`tete`,`baee`,`ate`,`t`,`t`,`tt`,`ette`]],`5`],[[[`ab`,`a`,`aea`,`eeea`,`aaeb`,`a`,`t`,`ea`,`eae`,`ea`]],`6`],[[[`tet`,`beee`,`e`,`baba`,`eb`,`eb`,`aabt`,`ab`,`taab`,`teee`,`e`,`etee`]],`5`],[[[`at`,`ee`,`b`,`eaa`,`ta`,`a`,`att`,`bt`,`abab`,`tt`,`bt`,`batt`,`tbeb`,`teb`]],`3`],[[[`te`,`at`,`ae`,`bbb`,`t`,`eata`,`ba`,`e`,`ta`,`etb`,`aae`,`te`,`tae`,`eaeb`,`e`,`t`]],`7`],[[[`ae`,`etb`,`atee`,`t`,`aa`,`b`,`ebe`,`babb`,`e`,`et`,`eaa`,`abb`,`taee`,`bbbt`,`t`,`ett`,`bb`,`e`]],`6`]],seed:1032,speed:`1835`},answers:{java:`import java.util.*;

class Solution {
    static int biggestRhyme(String[] words) {
        Map<String, Integer> count = new HashMap<>();
        int best = 0;
        for (String w : words) {
            int at = w.length() - 1;
            while (at > 0 && !isVowel(w.charAt(at))) at--;
            String key = w.substring(at);
            int many = count.getOrDefault(key, 0) + 1;
            count.put(key, many);
            best = Math.max(best, many);
        }
        return best;
    }

    static boolean isVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }
}
`,pseudo:`function biggestRhyme(words)
    count = new map
    best = 0
    for each w in words
        at = length(w) - 1
        while at > 0 and not isVowel(w[at])
            at = at - 1
        key = w[from at]
        many = (count[key] or 0) + 1
        count[key] = many
        best = max(best, many)
    return best

function isVowel(c)
    return c == 'a' or c == 'e' or c == 'i' or c == 'o' or c == 'u'`,python:`from prelude import *


def biggest_rhyme(words):
    count = {}
    best = 0
    for w in words:
        at = len(w) - 1
        while at > 0 and not is_vowel(w[at]):
            at -= 1
        key = w[at:]
        many = count.get(key, 0) + 1
        count[key] = many
        best = max(best, many)
    return best


def is_vowel(c):
    return c == "a" or c == "e" or c == "i" or c == "o" or c == "u"
`,cpp:`bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int biggestRhyme(vector<string>& words) {
    unordered_map<string, int> count;
    int best = 0;
    for (const string& w : words) {
        int at = (int) w.size() - 1;
        while (at > 0 && !isVowel(w[at])) at--;
        string key = w.substr(at);
        int many = count[key] + 1;
        count[key] = many;
        best = max(best, many);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BiggestRhyme(string[] words) {
        Dictionary<string, int> count = new Dictionary<string, int>();
        int best = 0;
        foreach (string w in words) {
            int at = w.Length - 1;
            while (at > 0 && !IsVowel(w[at])) at--;
            string key = w.Substring(at);
            int many = Get(count, key) + 1;
            count[key] = many;
            best = Math.Max(best, many);
        }
        return best;
    }

    static bool IsVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    // The value of a key, or 0 if the key is missing.
    static int Get<K>(Dictionary<K, int> map, K key) {
        int value;
        return map.TryGetValue(key, out value) ? value : 0;
    }
}
`,c:`static int by_text(const void* a, const void* b) {
    return strcmp(*(char* const*) a, *(char* const*) b);
}

int biggestRhyme(char** words, int wordsSize) {
    char** keys = malloc(wordsSize * sizeof(char*));      // each key is the end of a word
    for (int i = 0; i < wordsSize; i++) {
        int at = strlen(words[i]) - 1;
        while (at > 0 && !strchr("aeiou", words[i][at])) at--;
        keys[i] = words[i] + at;
    }
    qsort(keys, wordsSize, sizeof(char*), by_text);       // equal keys now stand together
    int best = 0, many = 0;
    for (int i = 0; i < wordsSize; i++) {
        if (i > 0 && strcmp(keys[i], keys[i - 1]) == 0) many++;
        else many = 1;
        if (many > best) best = many;
    }
    free(keys);
    return best;
}
`}},n2033:{question:"Two cities compare the names of their streets. For a street in the city `one` and a street in the city `two`, count how many letters at the beginning are the same. For example, `rosen` and `rose` have four.\nReturn the largest such number that is possible for any street of the first city together with any street of the second city.",limits:`- 1 to 20,000 names in each list, with 1 to 20 small letters`,note:"`river` and `rivet` begin with the same four letters.",hints:[`Comparing each name with each name means 400 million pairs. Which work is done again and again?`,`Names with the same beginning can share their letters. Which structure stores words like this?`,`Put all names of the first city into a trie. Then walk down with each name of the second city, as far as you can.`],solution:`Put all names of the first city into a trie. In a trie, all names with the same beginning share the same path. Now take each name of the second city and walk down letter by letter. If the next letter has no path, no street in the first city shares more letters with this name. The depth that we reached is the best number for this name, against all streets at once. The largest depth is the answer. Building and walking both take one step per letter. So the time is O(L), where L is the number of all letters, and the trie needs O(L) memory (times 26 for the table). A hash set with all beginnings is a good second solution.`,tests:{sig:`int longestTwin(String[] one, String[] two)`,tests:[[[[`garden`,`river`],[`gate`,`rivet`,`road`]],`4`],[[[`a`],[`b`]],`0`],[[[`aabab`,`a`,`abb`],[`baa`,`aa`,`bbab`,`bbabab`]],`2`],[[[`bbabab`],[`bbab`,`babbb`]],`4`],[[[`bbb`,`b`,`a`],[`bbb`,`baa`]],`3`],[[[`aab`],[`bbba`,`aaaabb`]],`2`],[[[`b`,`bbbbba`,`b`,`aababb`],[`bbbbb`,`bb`]],`5`],[[[`a`,`babaab`,`aa`],[`abaa`,`abab`]],`1`],[[[`aa`,`aab`,`ab`,`aaba`],[`b`]],`0`],[[[`a`,`babbab`],[`aaaaba`,`babaab`,`abab`]],`3`],[[[`abb`],[`bab`]],`0`]],seed:1033,speed:`15`},answers:{java:`import java.util.*;

class Solution {
    static int longestTwin(String[] one, String[] two) {
        int places = 1;
        for (String w : one) places += w.length();
        int[][] next = new int[places][26];
        int used = 1;
        for (String w : one) {
            int at = 0;
            for (int i = 0; i < w.length(); i++) {
                int c = w.charAt(i) - 'a';
                if (next[at][c] == 0) {
                    next[at][c] = used;
                    used++;
                }
                at = next[at][c];
            }
        }
        int best = 0;
        for (String w : two) {
            int at = 0, depth = 0;
            while (depth < w.length() && next[at][w.charAt(depth) - 'a'] > 0) {
                at = next[at][w.charAt(depth) - 'a'];
                depth++;
            }
            best = Math.max(best, depth);
        }
        return best;
    }
}
`,pseudo:`function longestTwin(one, two)
    places = 1
    for each w in one
        places = places + length(w)
    next = new table of places by 26, all 0
    used = 1
    for each w in one
        at = 0
        for i from 0 to length(w) - 1
            c = w[i] - 'a'
            if next[at][c] == 0
                next[at][c] = used
                used = used + 1
            at = next[at][c]
    best = 0
    for each w in two
        at = 0
        depth = 0
        while depth < length(w) and next[at][w[depth] - 'a'] > 0
            at = next[at][w[depth] - 'a']
            depth = depth + 1
        best = max(best, depth)
    return best`,python:`from prelude import *


def longest_twin(one, two):
    places = 1
    for w in one:
        places += len(w)
    next_ = [[0] * 26 for _ in range(places)]
    used = 1
    for w in one:
        at = 0
        for i in range(len(w)):
            c = ord(w[i]) - ord("a")
            if next_[at][c] == 0:
                next_[at][c] = used
                used += 1
            at = next_[at][c]
    best = 0
    for w in two:
        at = 0
        depth = 0
        while depth < len(w) and next_[at][ord(w[depth]) - ord("a")] > 0:
            at = next_[at][ord(w[depth]) - ord("a")]
            depth += 1
        best = max(best, depth)
    return best
`,cpp:`int longestTwin(vector<string>& one, vector<string>& two) {
    int places = 1;
    for (const string& w : one) places += (int) w.size();
    vector<vector<int>> next(places, vector<int>(26));
    int used = 1;
    for (const string& w : one) {
        int at = 0;
        for (int i = 0; i < (int) w.size(); i++) {
            int c = w[i] - 'a';
            if (next[at][c] == 0) {
                next[at][c] = used;
                used++;
            }
            at = next[at][c];
        }
    }
    int best = 0;
    for (const string& w : two) {
        int at = 0, depth = 0;
        while (depth < (int) w.size() && next[at][w[depth] - 'a'] > 0) {
            at = next[at][w[depth] - 'a'];
            depth++;
        }
        best = max(best, depth);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestTwin(string[] one, string[] two) {
        int places = 1;
        foreach (string w in one) places += w.Length;
        int[][] next = Enumerable.Range(0, places).Select(_ => new int[26]).ToArray();
        int used = 1;
        foreach (string w in one) {
            int at = 0;
            for (int i = 0; i < w.Length; i++) {
                int c = w[i] - 'a';
                if (next[at][c] == 0) {
                    next[at][c] = used;
                    used++;
                }
                at = next[at][c];
            }
        }
        int best = 0;
        foreach (string w in two) {
            int at = 0, depth = 0;
            while (depth < w.Length && next[at][w[depth] - 'a'] > 0) {
                at = next[at][w[depth] - 'a'];
                depth++;
            }
            best = Math.Max(best, depth);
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

int longestTwin(char** one, int oneSize, char** two, int twoSize) {
    int places = 1;
    for (int j = 0; j < oneSize; j++) {
        char* w = one[j];
        places += (int) strlen(w);
    }
    int** next = grid_int(places, 26);
    int used = 1;
    for (int j = 0; j < oneSize; j++) {
        char* w = one[j];
        int at = 0;
        for (int i = 0; i < (int) strlen(w); i++) {
            int c = w[i] - 'a';
            if (next[at][c] == 0) {
                next[at][c] = used;
                used++;
            }
            at = next[at][c];
        }
    }
    int best = 0;
    for (int j = 0; j < twoSize; j++) {
        char* w = two[j];
        int at = 0, depth = 0;
        while (depth < (int) strlen(w) && next[at][w[depth] - 'a'] > 0) {
            at = next[at][w[depth] - 'a'];
            depth++;
        }
        best = max(best, depth);
    }
    return best;
}
`}},n2034:{question:"A playlist is a linked list, and each node holds the length of a song in minutes. A radio station needs a pause for the news. Without a pause, it must never play more than `limit` minutes of music in a row.\nGo through the songs in order. If the next song would break the rule, put a node with the value 0 directly before it. The time then starts again from 0. Return the new list. Don’t add a pause where it is not needed.",limits:`- 1 to 50,000 songs
- 1 <= song <= limit <= 1,000,000`,note:`After 20 + 30 minutes, the song with 15 minutes would make 65. So a pause comes before it. After 15 + 40 minutes, the last song needs a pause too.`,hints:[`Which number do you have to know at each song?`,`The minutes since the last pause. If the next song is too long, you need a new node.`,"To put a node before a song, you must stand on the song before it. So always look at `at.next`."],solution:`Walk through the list and keep the minutes since the last pause. Stand on one song and look at the next one. If the sum would be larger than the limit, make a new node with the value 0. It points to the next song, and the current song points to it. Then the time starts again with the length of the next song. Otherwise, just add the length. We always look one node ahead, because in a list you can’t go back to change the link of the node before. We never have to add a pause before the first song, because each song alone fits. The time is O(n), and apart from the new nodes, the memory is O(1).`,tests:{sig:`ListNode addPauses(ListNode head, int limit)`,tests:[[[[20,30,15,40,25],60],`[20,30,0,15,40,0,25]`],[[[5,5],10],`[5,5]`],[[[2],3],`[2]`],[[[1,3,3],5],`[1,3,0,3]`],[[[1,4,3,3,1],8],`[1,4,3,0,3,1]`],[[[1,3,3,5,3,1],7],`[1,3,3,0,5,0,3,1]`],[[[2,6,5,2,5,2,2,4],10],`[2,6,0,5,2,0,5,2,2,0,4]`],[[[1,2,1,7,3,1,3,1,2,6],7],`[1,2,1,0,7,0,3,1,3,0,1,2,0,6]`],[[[3,7,9,2,7,4,3,8,8,2,9,8],11],`[3,7,0,9,2,0,7,4,0,3,8,0,8,2,0,9,0,8]`],[[[7,1,10,5,3,7,12,6,9,5,11,2,3,4],18],`[7,1,10,0,5,3,7,0,12,6,0,9,5,0,11,2,3,0,4]`],[[[1,8,7,10,5,13,10,9,11,10,1,7,6,14,3,4],27],`[1,8,7,10,0,5,13,0,10,9,0,11,10,1,0,7,6,14,0,3,4]`]],seed:1034,speed:`#258823:810d6218`},answers:{java:`import java.util.*;

class Solution {
    static ListNode addPauses(ListNode head, int limit) {
        ListNode at = head;
        int minutes = head.val;
        while (at.next != null) {
            ListNode song = at.next;
            if (minutes + song.val > limit) {
                ListNode pause = new ListNode(0);
                pause.next = song;
                at.next = pause;
                minutes = 0;
            }
            minutes += song.val;
            at = song;
        }
        return head;
    }
}
`,pseudo:`function addPauses(head, limit)
    at = head
    minutes = head.val
    while at.next is not none
        song = at.next
        if minutes + song.val > limit
            pause = new ListNode(0)
            pause.next = song
            at.next = pause
            minutes = 0
        minutes = minutes + song.val
        at = song
    return head`,python:`from prelude import *


def add_pauses(head, limit):
    at = head
    minutes = head.val
    while at.next is not None:
        song = at.next
        if minutes + song.val > limit:
            pause = ListNode(0)
            pause.next = song
            at.next = pause
            minutes = 0
        minutes += song.val
        at = song
    return head
`,cpp:`ListNode* addPauses(ListNode* head, int limit) {
    ListNode* at = head;
    int minutes = head->val;
    while (at->next != nullptr) {
        ListNode* song = at->next;
        if (minutes + song->val > limit) {
            ListNode* pause = new ListNode(0);
            pause->next = song;
            at->next = pause;
            minutes = 0;
        }
        minutes += song->val;
        at = song;
    }
    return head;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode AddPauses(ListNode head, int limit) {
        ListNode at = head;
        int minutes = head.val;
        while (at.next != null) {
            ListNode song = at.next;
            if (minutes + song.val > limit) {
                ListNode pause = new ListNode(0);
                pause.next = song;
                at.next = pause;
                minutes = 0;
            }
            minutes += song.val;
            at = song;
        }
        return head;
    }
}
`,c:`struct ListNode* addPauses(struct ListNode* head, int limit) {
    struct ListNode* at = head;
    int minutes = head->val;
    while (at->next != NULL) {
        struct ListNode* song = at->next;
        if (minutes + song->val > limit) {
            struct ListNode* pause = calloc(1, sizeof(struct ListNode));
            pause->next = song;
            at->next = pause;
            minutes = 0;
        }
        minutes += song->val;
        at = song;
    }
    return head;
}
`}},n2035:{question:"A garden is a small grid: 0 is grass and 1 is a wall. You have `k` dogs that all look the same, and you put them on different grass fields.\nTwo dogs see each other if they are in the same row or in the same column and there is no wall between them. Then they bark. Return the number of ways to place all k dogs so that nobody barks.",limits:`- 1 to 5 rows and 1 to 5 columns
- 1 <= k <= 6`,note:`The two dogs can only stand at the top left and at the bottom right. The other pairs of fields are in the same row or column.`,hints:[`Go through the fields one after another. Which choices do you have on each field?`,`Leave it empty, or put a dog there if this is allowed. When is it allowed?`,`Look only to the left and up, because the later fields are still empty. Walk until you meet a wall (fine), a dog (not allowed) or the edge (fine). After the choice, take the dog away again.`],solution:`Use backtracking. Number the fields from left to right and from top to bottom, and decide on each one: leave it empty, or put a dog on it. Because we go in this order, each arrangement is counted exactly once, although the dogs look the same. Before we put a dog on a field, look to the left and up, until a wall or the edge comes. If there is a dog before, this place is not allowed. We don’t have to look right or down, because nothing stands there yet. After the call for the next field, take the dog away, so that the other choice starts clean. If all k dogs are placed, count 1. There are at most C(25, 6) = 177,100 ways to choose the fields, and the rule cuts off most of them early. The memory is O(rows × columns).`,tests:{sig:`int quietWays(int[][] garden, int k)`,tests:[[[[[0,0],[1,0]],2],`1`],[[[[0,1,0]],2],`1`],[[[[0,0],[0,0],[0,0]],3],`0`],[[[[1,0,0],[0,0,0],[0,1,0],[0,1,0]],2],`22`],[[[[0,0],[0,0]],2],`2`],[[[[1,0,1,0],[0,0,0,0]],3],`2`],[[[[0,0],[1,0],[0,0],[0,0]],2],`11`],[[[[0,0,1,1],[1,0,1,0]],3],`1`],[[[[0,0],[0,1]],1],`3`],[[[[1,0]],2],`0`],[[[[0,1,0],[1,0,1],[0,0,0]],2],`11`]],seed:1035,speed:`114`},answers:{java:`import java.util.*;

class Solution {
    static int quietWays(int[][] garden, int k) {
        return place(garden, 0, k);
    }

    static int place(int[][] garden, int at, int dogs) {
        if (dogs == 0) return 1;
        int rows = garden.length, cols = garden[0].length;
        if (at == rows * cols) return 0;
        int ways = place(garden, at + 1, dogs);
        int r = at / cols, c = at % cols;
        if (garden[r][c] == 0 && isQuiet(garden, r, c)) {
            garden[r][c] = 2;
            ways += place(garden, at + 1, dogs - 1);
            garden[r][c] = 0;
        }
        return ways;
    }

    static boolean isQuiet(int[][] garden, int r, int c) {
        int y = r - 1, x = c - 1;
        while (y >= 0 && garden[y][c] == 0) y--;
        while (x >= 0 && garden[r][x] == 0) x--;
        boolean quiet = true;
        if (y >= 0 && garden[y][c] == 2) quiet = false;
        if (x >= 0 && garden[r][x] == 2) quiet = false;
        return quiet;
    }
}
`,pseudo:`function quietWays(garden, k)
    return place(garden, 0, k)

function place(garden, at, dogs)
    if dogs == 0
        return 1
    rows = length(garden)
    cols = length(garden[0])
    if at == rows * cols
        return 0
    ways = place(garden, at + 1, dogs)
    r = floor(at / cols)
    c = at % cols
    if garden[r][c] == 0 and isQuiet(garden, r, c)
        garden[r][c] = 2
        ways = ways + place(garden, at + 1, dogs - 1)
        garden[r][c] = 0
    return ways

function isQuiet(garden, r, c)
    y = r - 1
    x = c - 1
    while y >= 0 and garden[y][c] == 0
        y = y - 1
    while x >= 0 and garden[r][x] == 0
        x = x - 1
    quiet = true
    if y >= 0 and garden[y][c] == 2
        quiet = false
    if x >= 0 and garden[r][x] == 2
        quiet = false
    return quiet`,python:`from prelude import *


def quiet_ways(garden, k):
    return place(garden, 0, k)


def place(garden, at, dogs):
    if dogs == 0:
        return 1
    rows = len(garden)
    cols = len(garden[0])
    if at == rows * cols:
        return 0
    ways = place(garden, at + 1, dogs)
    r = at // cols
    c = at % cols
    if garden[r][c] == 0 and is_quiet(garden, r, c):
        garden[r][c] = 2
        ways += place(garden, at + 1, dogs - 1)
        garden[r][c] = 0
    return ways


def is_quiet(garden, r, c):
    y = r - 1
    x = c - 1
    while y >= 0 and garden[y][c] == 0:
        y -= 1
    while x >= 0 and garden[r][x] == 0:
        x -= 1
    quiet = True
    if y >= 0 and garden[y][c] == 2:
        quiet = False
    if x >= 0 and garden[r][x] == 2:
        quiet = False
    return quiet
`,cpp:`bool isQuiet(vector<vector<int>>& garden, int r, int c) {
    int y = r - 1, x = c - 1;
    while (y >= 0 && garden[y][c] == 0) y--;
    while (x >= 0 && garden[r][x] == 0) x--;
    bool quiet = true;
    if (y >= 0 && garden[y][c] == 2) quiet = false;
    if (x >= 0 && garden[r][x] == 2) quiet = false;
    return quiet;
}

int place(vector<vector<int>>& garden, int at, int dogs) {
    if (dogs == 0) return 1;
    int rows = (int) garden.size(), cols = (int) garden[0].size();
    if (at == rows * cols) return 0;
    int ways = place(garden, at + 1, dogs);
    int r = at / cols, c = at % cols;
    if (garden[r][c] == 0 && isQuiet(garden, r, c)) {
        garden[r][c] = 2;
        ways += place(garden, at + 1, dogs - 1);
        garden[r][c] = 0;
    }
    return ways;
}

int quietWays(vector<vector<int>>& garden, int k) {
    return place(garden, 0, k);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int QuietWays(int[][] garden, int k) {
        return Place(garden, 0, k);
    }

    static int Place(int[][] garden, int at, int dogs) {
        if (dogs == 0) return 1;
        int rows = garden.Length, cols = garden[0].Length;
        if (at == rows * cols) return 0;
        int ways = Place(garden, at + 1, dogs);
        int r = at / cols, c = at % cols;
        if (garden[r][c] == 0 && IsQuiet(garden, r, c)) {
            garden[r][c] = 2;
            ways += Place(garden, at + 1, dogs - 1);
            garden[r][c] = 0;
        }
        return ways;
    }

    static bool IsQuiet(int[][] garden, int r, int c) {
        int y = r - 1, x = c - 1;
        while (y >= 0 && garden[y][c] == 0) y--;
        while (x >= 0 && garden[r][x] == 0) x--;
        bool quiet = true;
        if (y >= 0 && garden[y][c] == 2) quiet = false;
        if (x >= 0 && garden[r][x] == 2) quiet = false;
        return quiet;
    }
}
`,c:`static bool isQuiet(int** garden, int r, int c) {
    int y = r - 1, x = c - 1;
    while (y >= 0 && garden[y][c] == 0) y--;
    while (x >= 0 && garden[r][x] == 0) x--;
    bool quiet = true;
    if (y >= 0 && garden[y][c] == 2) quiet = false;
    if (x >= 0 && garden[r][x] == 2) quiet = false;
    return quiet;
}

static int place(int** garden, int gardenSize, int gardenCols, int at, int dogs) {
    if (dogs == 0) return 1;
    int rows = gardenSize, cols = gardenCols;
    if (at == rows * cols) return 0;
    int ways = place(garden, gardenSize, gardenCols, at + 1, dogs);
    int r = at / cols, c = at % cols;
    if (garden[r][c] == 0 && isQuiet(garden, r, c)) {
        garden[r][c] = 2;
        ways += place(garden, gardenSize, gardenCols, at + 1, dogs - 1);
        garden[r][c] = 0;
    }
    return ways;
}

int quietWays(int** garden, int gardenSize, int* gardenColSize, int k) {
    return place(garden, gardenSize, gardenColSize[0], 0, k);
}
`}},n2036:{question:`A child walks through a haunted house. The house is a grid, and each field has a fear number. The child starts at the top left, goes only right or down, and leaves at the bottom right. All fear numbers on the way are added, also those of the first and the last field.
Once on the way, the child can close the eyes. Then **one** field doesn’t count. Return the smallest possible sum.`,limits:`- 1 to 300 rows and 1 to 300 columns
- 0 <= fear <= 1,000,000`,note:`Go 1, 9, 2, 1, 3 and close the eyes at the 9. The sum is 7. The cheapest way with open eyes is 1, 4, 5, 1, 3. It has the sum 14, and even without the 5 it is still 9.`,hints:[`Does it help to find the cheapest way first, and then take away its largest number? Look at the example.`,`No. You need two results for each field: one if the eyes were never closed, and one if they were closed already.`,`closed = the smaller one of: closed before and add this field, or open before and skip this field.`],solution:"First finding the cheapest way and then skipping its largest field is wrong, as the first example shows. The skip must be part of the search. So keep two numbers for each field: `open` is the smallest sum if every field counted so far, and `closed` is the smallest sum if one field was already skipped. A field is reached from above or from the left. For open, take the better one of the two and add the fear. For closed, there are two possibilities: the skip was earlier, so add the fear to the better closed value, or the skip is here, so take the better open value without adding anything. All numbers are at least 0, so skipping never makes the result worse. The answer is closed at the last field. One row is enough to store, so the memory is O(columns), and the time is O(rows × columns).",tests:{sig:`int leastFear(int[][] house)`,tests:[[[[[1,9,2],[4,5,1],[8,7,3]]],`7`],[[[[6]]],`0`],[[[[3,2,2],[2,0,3],[1,0,2],[0,2,3]]],`7`],[[[[1,0,1,2,0],[1,0,1,2,1],[2,0,3,0,3]]],`4`],[[[[4,0,0,4,2],[2,4,2,4,4]]],`10`],[[[[5,1,0],[0,4,4],[5,1,1],[2,0,2]]],`7`],[[[[6,4],[3,4]]],`7`],[[[[0],[8],[8],[2]]],`10`],[[[[1,5,0,0],[5,4,2,1],[3,3,4,5]]],`7`],[[[[10,3,9,4],[11,11,1,5],[11,4,4,5]]],`22`],[[[[14,0,10,5],[14,4,13,9],[11,9,2,15]]],`29`]],seed:1036,speed:`155717886`},answers:{java:`import java.util.*;

class Solution {
    static int leastFear(int[][] house) {
        int rows = house.length, cols = house[0].length;
        int[] open = new int[cols], closed = new int[cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int seen = Integer.MAX_VALUE, skipped = Integer.MAX_VALUE;
                if (r > 0) {
                    seen = open[c];
                    skipped = closed[c];
                }
                if (c > 0) {
                    seen = Math.min(seen, open[c - 1]);
                    skipped = Math.min(skipped, closed[c - 1]);
                }
                if (r == 0 && c == 0) {
                    seen = 0;
                    skipped = 0;
                }
                open[c] = seen + house[r][c];
                closed[c] = Math.min(seen, skipped + house[r][c]);
            }
        }
        return closed[cols - 1];
    }
}
`,pseudo:`function leastFear(house)
    rows = length(house)
    cols = length(house[0])
    open = new array of cols times 0
    closed = new array of cols times 0
    for r from 0 to rows - 1
        for c from 0 to cols - 1
            seen = infinity
            skipped = infinity
            if r > 0
                seen = open[c]
                skipped = closed[c]
            if c > 0
                seen = min(seen, open[c - 1])
                skipped = min(skipped, closed[c - 1])
            if r == 0 and c == 0
                seen = 0
                skipped = 0
            open[c] = seen + house[r][c]
            closed[c] = min(seen, skipped + house[r][c])
    return closed[cols - 1]`,python:`from prelude import *


def least_fear(house):
    rows = len(house)
    cols = len(house[0])
    open_ = [0] * cols
    closed = [0] * cols
    for r in range(rows):
        for c in range(cols):
            seen = float("inf")
            skipped = float("inf")
            if r > 0:
                seen = open_[c]
                skipped = closed[c]
            if c > 0:
                seen = min(seen, open_[c - 1])
                skipped = min(skipped, closed[c - 1])
            if r == 0 and c == 0:
                seen = 0
                skipped = 0
            open_[c] = seen + house[r][c]
            closed[c] = min(seen, skipped + house[r][c])
    return closed[cols - 1]
`,cpp:`int leastFear(vector<vector<int>>& house) {
    int rows = (int) house.size(), cols = (int) house[0].size();
    vector<int> open(cols), closed(cols);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int seen = INT_MAX, skipped = INT_MAX;
            if (r > 0) {
                seen = open[c];
                skipped = closed[c];
            }
            if (c > 0) {
                seen = min(seen, open[c - 1]);
                skipped = min(skipped, closed[c - 1]);
            }
            if (r == 0 && c == 0) {
                seen = 0;
                skipped = 0;
            }
            open[c] = seen + house[r][c];
            closed[c] = min(seen, skipped + house[r][c]);
        }
    }
    return closed[cols - 1];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LeastFear(int[][] house) {
        int rows = house.Length, cols = house[0].Length;
        int[] open = new int[cols], closed = new int[cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int seen = int.MaxValue, skipped = int.MaxValue;
                if (r > 0) {
                    seen = open[c];
                    skipped = closed[c];
                }
                if (c > 0) {
                    seen = Math.Min(seen, open[c - 1]);
                    skipped = Math.Min(skipped, closed[c - 1]);
                }
                if (r == 0 && c == 0) {
                    seen = 0;
                    skipped = 0;
                }
                open[c] = seen + house[r][c];
                closed[c] = Math.Min(seen, skipped + house[r][c]);
            }
        }
        return closed[cols - 1];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int leastFear(int** house, int houseSize, int* houseColSize) {
    int rows = houseSize, cols = houseColSize[0];
    int* open = calloc(cols, sizeof(int));
    int* closed = calloc(cols, sizeof(int));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int seen = INT_MAX, skipped = INT_MAX;
            if (r > 0) {
                seen = open[c];
                skipped = closed[c];
            }
            if (c > 0) {
                seen = min(seen, open[c - 1]);
                skipped = min(skipped, closed[c - 1]);
            }
            if (r == 0 && c == 0) {
                seen = 0;
                skipped = 0;
            }
            open[c] = seen + house[r][c];
            closed[c] = min(seen, skipped + house[r][c]);
        }
    }
    return closed[cols - 1];
}
`}},n2037:{question:"In a town, each of the `n` football players has their own club at first. Then clubs want to join. The wish `[a, b]` means: the club of player a and the club of player b want to become one club. The wishes come one after another.\nThe town says no if the new club would have more than `limit` players. If both players are already in the same club, nothing happens. Return `[no, clubs]`: how many times the town said no, and how many clubs there are at the end.",limits:`- 1 to 50,000 players, 0 to 100,000 wishes
- 1 <= limit <= 50,000`,note:`The clubs {0, 1} and {2, 3} appear. Together they would have 4 players, so the town says no. The next wish changes nothing. Then player 4 joins 2 and 3. At the end, there are two clubs.`,hints:[`For each wish you must know two things: are both in the same club, and how big are the clubs?`,`Union-find answers the first question. Where can you store the size?`,`Store the size at the boss of each club. Join only if the two bosses are different and the sizes together are at most the limit.`],solution:`Union-find is made for groups that only grow. Each club has one player as its boss, and each player points towards the boss. The size of the club is stored at the boss. For each wish, find the two bosses. If they are the same, nothing happens. If the sizes together are larger than the limit, count one "no". Otherwise, the boss of the smaller club points to the boss of the larger one, the size is added, and there is one club less. Hanging the smaller club below the larger one, and making the ways shorter while we search, keeps each search almost constant. So the time is about O(n + w) for w wishes, and the memory is O(n).`,tests:{sig:`int[] joinClubs(int n, int[][] wishes, int limit)`,tests:[[[5,[[0,1],[2,3],[1,2],[0,1],[3,4]],3],`[1,2]`],[[2,[[0,1]],1],`[1,2]`],[[3,[[2,1],[1,2],[0,1],[1,2],[0,2]],5],`[0,1]`],[[7,[[2,4],[4,2],[0,5],[5,1],[3,5],[0,3]],2],`[3,5]`],[[3,[[0,1]],2],`[0,2]`],[[4,[[0,1],[3,1],[0,3]],3],`[0,2]`],[[8,[[0,6],[6,5],[6,7],[3,2]],5],`[0,4]`],[[2,[[0,1],[1,0],[0,1],[1,0],[0,1],[1,0]],2],`[0,1]`],[[3,[[1,2],[1,0],[2,1],[2,0],[1,2]],5],`[0,1]`],[[8,[[1,0],[5,2],[1,6]],4],`[0,5]`],[[3,[[0,1],[1,2],[0,1],[0,1],[1,0],[2,0],[0,1]],5],`[0,1]`]],seed:1037,speed:`[55560,6323]`},answers:{java:`import java.util.*;

class Solution {
    static int[] joinClubs(int n, int[][] wishes, int limit) {
        int[] boss = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) {
            boss[i] = i;
            size[i] = 1;
        }
        int no = 0, clubs = n;
        for (int[] w : wishes) {
            int a = find(boss, w[0]), b = find(boss, w[1]);
            if (a == b) continue;
            if (size[a] + size[b] > limit) {
                no++;
                continue;
            }
            if (size[a] < size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            boss[b] = a;
            size[a] += size[b];
            clubs--;
        }
        return new int[]{no, clubs};
    }

    static int find(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }
}
`,pseudo:`function joinClubs(n, wishes, limit)
    boss = new array of n times 0
    size = new array of n times 0
    for i from 0 to n - 1
        boss[i] = i
        size[i] = 1
    no = 0
    clubs = n
    for each w in wishes
        a = find(boss, w[0])
        b = find(boss, w[1])
        if a == b
            continue
        if size[a] + size[b] > limit
            no = no + 1
            continue
        if size[a] < size[b]
            t = a
            a = b
            b = t
        boss[b] = a
        size[a] = size[a] + size[b]
        clubs = clubs - 1
    return [no, clubs]

function find(boss, x)
    while boss[x] != x
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x`,python:`from prelude import *


def join_clubs(n, wishes, limit):
    boss = [0] * n
    size = [0] * n
    for i in range(n):
        boss[i] = i
        size[i] = 1
    no = 0
    clubs = n
    for w in wishes:
        a = find(boss, w[0])
        b = find(boss, w[1])
        if a == b:
            continue
        if size[a] + size[b] > limit:
            no += 1
            continue
        if size[a] < size[b]:
            t = a
            a = b
            b = t
        boss[b] = a
        size[a] += size[b]
        clubs -= 1
    return [no, clubs]


def find(boss, x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x
`,cpp:`int find(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

vector<int> joinClubs(int n, vector<vector<int>>& wishes, int limit) {
    vector<int> boss(n), size(n);
    for (int i = 0; i < n; i++) {
        boss[i] = i;
        size[i] = 1;
    }
    int no = 0, clubs = n;
    for (auto& w : wishes) {
        int a = find(boss, w[0]), b = find(boss, w[1]);
        if (a == b) continue;
        if (size[a] + size[b] > limit) {
            no++;
            continue;
        }
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        boss[b] = a;
        size[a] += size[b];
        clubs--;
    }
    return {no, clubs};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] JoinClubs(int n, int[][] wishes, int limit) {
        int[] boss = new int[n], size = new int[n];
        for (int i = 0; i < n; i++) {
            boss[i] = i;
            size[i] = 1;
        }
        int no = 0, clubs = n;
        foreach (int[] w in wishes) {
            int a = Find(boss, w[0]), b = Find(boss, w[1]);
            if (a == b) continue;
            if (size[a] + size[b] > limit) {
                no++;
                continue;
            }
            if (size[a] < size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            boss[b] = a;
            size[a] += size[b];
            clubs--;
        }
        return new int[] {no, clubs};
    }

    static int Find(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }
}
`,c:`static int find(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

int* joinClubs(int n, int** wishes, int wishesSize, int* wishesColSize, int limit, int* returnSize) {
    int* boss = calloc(n, sizeof(int));
    int* size = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        boss[i] = i;
        size[i] = 1;
    }
    int no = 0, clubs = n;
    for (int j = 0; j < wishesSize; j++) {
        int* w = wishes[j];
        int a = find(boss, w[0]), b = find(boss, w[1]);
        if (a == b) continue;
        if (size[a] + size[b] > limit) {
            no++;
            continue;
        }
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        boss[b] = a;
        size[a] += size[b];
        clubs--;
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = no;
    pair[1] = clubs;
    *returnSize = 2;
    return pair;
}
`}},n2038:{question:"Along a dark path there are places for lanterns. A lantern at the place i costs `cost[i]`. The path is safe if any `k` places next to each other have at least one lantern among them.\nThe shop gives you **one** lantern for free, and you choose which one. Return the smallest amount of money that makes the path safe.",limits:`- 1 to 100,000 places
- 1 <= k <= number of places
- 0 <= cost[i] <= 10,000`,note:`Put lanterns at the places with the costs 9, 8 and 2, and take the 9 for free. This costs 10. The lanterns 9, 3, 2 leave the 8 between them. They cost only 5 with the gift, and each pair of neighbours still has a lantern.`,hints:[`Let best[i] be the smallest cost if the last lantern so far stands at the place i. Where can the lantern before it stand?`,`At most k places before. So you need the smallest value among the last k values, again and again. A sliding window gives it quickly.`,`For the gift, keep two values for each place: with the gift still in your hand, and with the gift already used.`],solution:"Look at the last lantern. If it stands at the place i, the one before it stands at most k places earlier, or it is the first one and i is among the first k places. So the cost is cost[i] plus the smallest value of the last k places. The gift makes it a little harder. Keep two values: `paid[i]`, where every lantern was paid, and `gift[i]`, where one was free. For gift[i], either the free one came earlier, so add cost[i] to the smallest gift value, or this one is free, so take the smallest paid value. To get the smallest value of the last k places in O(1), use a queue in which the values only grow from front to back: throw away old places in front, and at the back throw away all values that are not smaller than the new one. The place before the path is a start value of 0. At the end, take the smallest gift value among the last k places. Each place enters and leaves each queue once, so time and memory are O(n).",tests:{sig:`int cheapestPath(int[] cost, int k)`,tests:[[[[4,9,3,8,2,7],2],`5`],[[[5,6],2],`0`],[[[7,6],2],`0`],[[[8,5,8,9],2],`5`],[[[6,4,9,6,9,5],3],`4`],[[[3,8,1,3,1,9,9],3],`1`],[[[9,1,8,3,6,1,5,0,7],1],`31`],[[[7,6,8,9,0,1,9,7,1,6,3],1],`48`],[[[9,8,2,2,5,5,2,4,3,7,9,6],1],`53`],[[[8,3,6,1,0,6,2,2,5,4,8,4],2],`11`],[[[3,1,6,2,5,5,9,0,7,0,9,2],3],`1`]],seed:1038,speed:`3895`},answers:{java:`import java.util.*;

class Solution {
    static int cheapestPath(int[] cost, int k) {
        int n = cost.length;
        int[] paid = new int[n + 1], gift = new int[n + 1];
        int[] a = new int[n + 1], b = new int[n + 1];
        int headA = 0, tailA = 1, headB = 0, tailB = 1;
        for (int i = 1; i <= n; i++) {
            while (a[headA] < i - k) headA++;
            while (b[headB] < i - k) headB++;
            paid[i] = paid[a[headA]] + cost[i - 1];
            gift[i] = Math.min(paid[a[headA]], gift[b[headB]] + cost[i - 1]);
            while (tailA > headA && paid[a[tailA - 1]] >= paid[i]) tailA--;
            a[tailA] = i;
            tailA++;
            while (tailB > headB && gift[b[tailB - 1]] >= gift[i]) tailB--;
            b[tailB] = i;
            tailB++;
        }
        int best = Integer.MAX_VALUE;
        for (int i = n - k + 1; i <= n; i++) best = Math.min(best, gift[i]);
        return best;
    }
}
`,pseudo:`function cheapestPath(cost, k)
    n = length(cost)
    paid = new array of n + 1 times 0
    gift = new array of n + 1 times 0
    a = new array of n + 1 times 0
    b = new array of n + 1 times 0
    headA = 0
    tailA = 1
    headB = 0
    tailB = 1
    for i from 1 to n
        while a[headA] < i - k
            headA = headA + 1
        while b[headB] < i - k
            headB = headB + 1
        paid[i] = paid[a[headA]] + cost[i - 1]
        gift[i] = min(paid[a[headA]], gift[b[headB]] + cost[i - 1])
        while tailA > headA and paid[a[tailA - 1]] >= paid[i]
            tailA = tailA - 1
        a[tailA] = i
        tailA = tailA + 1
        while tailB > headB and gift[b[tailB - 1]] >= gift[i]
            tailB = tailB - 1
        b[tailB] = i
        tailB = tailB + 1
    best = infinity
    for i from n - k + 1 to n
        best = min(best, gift[i])
    return best`,python:`from prelude import *


def cheapest_path(cost, k):
    n = len(cost)
    paid = [0] * (n + 1)
    gift = [0] * (n + 1)
    a = [0] * (n + 1)
    b = [0] * (n + 1)
    head_a = 0
    tail_a = 1
    head_b = 0
    tail_b = 1
    for i in range(1, n + 1):
        while a[head_a] < i - k:
            head_a += 1
        while b[head_b] < i - k:
            head_b += 1
        paid[i] = paid[a[head_a]] + cost[i - 1]
        gift[i] = min(paid[a[head_a]], gift[b[head_b]] + cost[i - 1])
        while tail_a > head_a and paid[a[tail_a - 1]] >= paid[i]:
            tail_a -= 1
        a[tail_a] = i
        tail_a += 1
        while tail_b > head_b and gift[b[tail_b - 1]] >= gift[i]:
            tail_b -= 1
        b[tail_b] = i
        tail_b += 1
    best = float("inf")
    for i in range(n - k + 1, n + 1):
        best = min(best, gift[i])
    return best
`,cpp:`int cheapestPath(vector<int>& cost, int k) {
    int n = (int) cost.size();
    vector<int> paid(n + 1), gift(n + 1);
    vector<int> a(n + 1), b(n + 1);
    int headA = 0, tailA = 1, headB = 0, tailB = 1;
    for (int i = 1; i <= n; i++) {
        while (a[headA] < i - k) headA++;
        while (b[headB] < i - k) headB++;
        paid[i] = paid[a[headA]] + cost[i - 1];
        gift[i] = min(paid[a[headA]], gift[b[headB]] + cost[i - 1]);
        while (tailA > headA && paid[a[tailA - 1]] >= paid[i]) tailA--;
        a[tailA] = i;
        tailA++;
        while (tailB > headB && gift[b[tailB - 1]] >= gift[i]) tailB--;
        b[tailB] = i;
        tailB++;
    }
    int best = INT_MAX;
    for (int i = n - k + 1; i <= n; i++) best = min(best, gift[i]);
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CheapestPath(int[] cost, int k) {
        int n = cost.Length;
        int[] paid = new int[n + 1], gift = new int[n + 1];
        int[] a = new int[n + 1], b = new int[n + 1];
        int headA = 0, tailA = 1, headB = 0, tailB = 1;
        for (int i = 1; i <= n; i++) {
            while (a[headA] < i - k) headA++;
            while (b[headB] < i - k) headB++;
            paid[i] = paid[a[headA]] + cost[i - 1];
            gift[i] = Math.Min(paid[a[headA]], gift[b[headB]] + cost[i - 1]);
            while (tailA > headA && paid[a[tailA - 1]] >= paid[i]) tailA--;
            a[tailA] = i;
            tailA++;
            while (tailB > headB && gift[b[tailB - 1]] >= gift[i]) tailB--;
            b[tailB] = i;
            tailB++;
        }
        int best = int.MaxValue;
        for (int i = n - k + 1; i <= n; i++) best = Math.Min(best, gift[i]);
        return best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int cheapestPath(int* cost, int costSize, int k) {
    int n = costSize;
    int* paid = calloc(n + 1, sizeof(int));
    int* gift = calloc(n + 1, sizeof(int));
    int* a = calloc(n + 1, sizeof(int));
    int* b = calloc(n + 1, sizeof(int));
    int headA = 0, tailA = 1, headB = 0, tailB = 1;
    for (int i = 1; i <= n; i++) {
        while (a[headA] < i - k) headA++;
        while (b[headB] < i - k) headB++;
        paid[i] = paid[a[headA]] + cost[i - 1];
        gift[i] = min(paid[a[headA]], gift[b[headB]] + cost[i - 1]);
        while (tailA > headA && paid[a[tailA - 1]] >= paid[i]) tailA--;
        a[tailA] = i;
        tailA++;
        while (tailB > headB && gift[b[tailB - 1]] >= gift[i]) tailB--;
        b[tailB] = i;
        tailB++;
    }
    int best = INT_MAX;
    for (int i = n - k + 1; i <= n; i++) best = min(best, gift[i]);
    return best;
}
`}},n2039:{question:"Along a road there are sights, and `kind[i]` is the kind of sight i (such as a museum, a lake or a castle). A tour visits some sights that stand next to each other on the road.\nA guide wants tours with exactly `k` different kinds of sights, and the kind `castle` must be one of them. Return the number of possible tours.",limits:`- 1 to 100,000 sights
- 1 <= kind[i], castle <= 100,000
- 1 <= k <= 100,000`,note:`With the kind 2 as the castle, the tours 1, 2 and 2, 1 and 1, 2, 1 have exactly two kinds. The tour 1, 3 has no castle, and 2, 1, 3 has three kinds.`,hints:[`Counting "exactly k" with one window is hard, because the count doesn’t grow evenly. What about "at most k"?`,`Exactly k = at most k minus at most k - 1. And how do you handle the castle?`,`Count all tours, and take away the tours without a castle. For these, let the window start again behind each castle.`],solution:`Two tricks make this easy. First: with a sliding window, "at most k kinds" is simple. For each right end, move the left end until the window is fine again. Then all starts from left to right are allowed, so add the length of the window. "Exactly k" is "at most k" minus "at most k - 1". Second: the tours with a castle are all tours minus the tours without a castle. To count the tours without a castle, use the same function, but when a castle comes, empty the window and begin again behind it. So the answer needs four runs: (all, k) - (all, k - 1) - (without, k) + (without, k - 1). In each run, both ends move only forward, so the time is O(n). The counters need O(n) memory. The answer can be larger than an int.`,tests:{sig:`long castleTours(int[] kind, int k, int castle)`,tests:[[[[1,2,1,3],2,2],`3`],[[[4,4],1,4],`3`],[[[3,4,1],2,1],`1`],[[[1,4,3,2,2],3,1],`1`],[[[3,3,4,1,1,4,1],3,3],`8`],[[[1,4,1,2,2,1,3,3],3,2],`12`],[[[3,1,2,1,4,4,1,1,1,1],1,2],`1`],[[[2,1,4,4,1,2,2,3,4,2,4,4],3,3],`12`],[[[2,3,2,3,3,4,3,3,1,4,1,3,1,1],2,1],`10`],[[[4,4,1,1,4,3,3,1,1,3,4,3,3,3,1,4],1,1],`7`],[[[1,3,3,3,4,1,1,2,3,1,1,3,3,4,3,4,3,2],1,2],`2`]],seed:1039,speed:`71406`},answers:{java:`import java.util.*;

class Solution {
    static long castleTours(int[] kind, int k, int castle) {
        long all = atMost(kind, k, 0) - atMost(kind, k - 1, 0);
        long without = atMost(kind, k, castle) - atMost(kind, k - 1, castle);
        return all - without;
    }

    static long atMost(int[] kind, int k, int banned) {
        int[] count = new int[100001];
        int left = 0, kinds = 0;
        long tours = 0;
        for (int right = 0; right < kind.length; right++) {
            if (count[kind[right]] == 0) kinds++;
            count[kind[right]]++;
            while (kinds > k || (kind[right] == banned && left <= right)) {
                count[kind[left]]--;
                if (count[kind[left]] == 0) kinds--;
                left++;
            }
            tours += right - left + 1;
        }
        return tours;
    }
}
`,pseudo:`function castleTours(kind, k, castle)
    all = atMost(kind, k, 0) - atMost(kind, k - 1, 0)
    without = atMost(kind, k, castle) - atMost(kind, k - 1, castle)
    return all - without

function atMost(kind, k, banned)
    count = new array of 100001 times 0
    left = 0
    kinds = 0
    tours = 0
    for right from 0 to length(kind) - 1
        if count[kind[right]] == 0
            kinds = kinds + 1
        count[kind[right]] = count[kind[right]] + 1
        while kinds > k or kind[right] == banned and left <= right
            count[kind[left]] = count[kind[left]] - 1
            if count[kind[left]] == 0
                kinds = kinds - 1
            left = left + 1
        tours = tours + right - left + 1
    return tours`,python:`from prelude import *


def castle_tours(kind, k, castle):
    all_ = at_most(kind, k, 0) - at_most(kind, k - 1, 0)
    without = at_most(kind, k, castle) - at_most(kind, k - 1, castle)
    return all_ - without


def at_most(kind, k, banned):
    count = [0] * 100001
    left = 0
    kinds = 0
    tours = 0
    for right in range(len(kind)):
        if count[kind[right]] == 0:
            kinds += 1
        count[kind[right]] += 1
        while kinds > k or kind[right] == banned and left <= right:
            count[kind[left]] -= 1
            if count[kind[left]] == 0:
                kinds -= 1
            left += 1
        tours += right - left + 1
    return tours
`,cpp:`long long atMost(vector<int>& kind, int k, int banned) {
    vector<int> count(100001);
    int left = 0, kinds = 0;
    long long tours = 0;
    for (int right = 0; right < (int) kind.size(); right++) {
        if (count[kind[right]] == 0) kinds++;
        count[kind[right]]++;
        while (kinds > k || (kind[right] == banned && left <= right)) {
            count[kind[left]]--;
            if (count[kind[left]] == 0) kinds--;
            left++;
        }
        tours += right - left + 1;
    }
    return tours;
}

long long castleTours(vector<int>& kind, int k, int castle) {
    long long all = atMost(kind, k, 0) - atMost(kind, k - 1, 0);
    long long without = atMost(kind, k, castle) - atMost(kind, k - 1, castle);
    return all - without;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long CastleTours(int[] kind, int k, int castle) {
        long all = AtMost(kind, k, 0) - AtMost(kind, k - 1, 0);
        long without = AtMost(kind, k, castle) - AtMost(kind, k - 1, castle);
        return all - without;
    }

    static long AtMost(int[] kind, int k, int banned) {
        int[] count = new int[100001];
        int left = 0, kinds = 0;
        long tours = 0;
        for (int right = 0; right < kind.Length; right++) {
            if (count[kind[right]] == 0) kinds++;
            count[kind[right]]++;
            while (kinds > k || (kind[right] == banned && left <= right)) {
                count[kind[left]]--;
                if (count[kind[left]] == 0) kinds--;
                left++;
            }
            tours += right - left + 1;
        }
        return tours;
    }
}
`,c:`static long long atMost(int* kind, int kindSize, int k, int banned) {
    int* count = calloc(100001, sizeof(int));
    int left = 0, kinds = 0;
    long long tours = 0;
    for (int right = 0; right < kindSize; right++) {
        if (count[kind[right]] == 0) kinds++;
        count[kind[right]]++;
        while (kinds > k || (kind[right] == banned && left <= right)) {
            count[kind[left]]--;
            if (count[kind[left]] == 0) kinds--;
            left++;
        }
        tours += right - left + 1;
    }
    return tours;
}

long long castleTours(int* kind, int kindSize, int k, int castle) {
    long long all = atMost(kind, kindSize, k, 0) - atMost(kind, kindSize, k - 1, 0);
    long long without = atMost(kind, kindSize, k, castle) - atMost(kind, kindSize, k - 1, castle);
    return all - without;
}
`}},n2040:{question:`A map of a city is a grid. Each number says how much you like this place, and it can be negative. A slanted street goes from corner to corner: in each step, it moves one row down **and** one column to the right, or one row down **and** one column to the left. It never changes its direction, and it can begin and end anywhere.
Return the largest sum of the places on a slanted street with at least one place.`,limits:`- 1 to 500 rows and 1 to 500 columns
- -10,000 <= value <= 10,000`,note:`From the 7, one step down and to the right leads to the 6. The sum is 13. The street 5, 7 has the sum 12, and 5, 3 has the sum 8.`,hints:[`Take one slanted line alone, as a normal list of numbers. How do you find the best part of it?`,`For each place: either the street begins here, or it goes on from the place before. Take the better one.`,`You don’t need to copy the lines. best[r][c] looks at best[r - 1][c - 1] for one direction, and at best[r - 1][c + 1] for the other one.`],solution:`On one slanted line, this is the question for the best stretch of a list. For each place, the best street that ends there is its own number, plus the best street that ends at the place before it, but only if that one is positive. In the grid, the place before is one row higher and one column to the left, or to the right for the other direction. So go through the grid row by row, and keep two values for each place, one for each direction. We need only the row above, so two old and two new rows are enough. The answer is the largest value that we ever see. Begin with a very small number and not with 0, because all places can be negative. The time is O(rows × columns), and the memory is O(columns).`,tests:{sig:`int bestStreet(int[][] city)`,tests:[[[[[1,5,-2],[7,-9,3],[4,6,2]]],`13`],[[[[-3,-8]]],`-3`],[[[[0],[0],[3],[-2]]],`3`],[[[[-3,-1,1]]],`1`],[[[[1]]],`1`],[[[[-3,1],[3,0],[4,4],[2,-3]]],`7`],[[[[-1,-3,-1,-1,-6],[-6,3,3,-2,3],[4,-1,1,3,1]]],`7`],[[[[4],[-2],[3]]],`4`],[[[[-8],[2]]],`2`],[[[[3,1,1,4],[-11,5,5,-7],[-1,3,-11,3],[-5,10,10,8]]],`13`],[[[[-12,15,-1,-12,-5],[5,1,8,1,6],[-10,3,-2,9,-12]]],`32`]],seed:1040,speed:`305555`},answers:{java:`import java.util.*;

class Solution {
    static int bestStreet(int[][] city) {
        int cols = city[0].length, best = Integer.MIN_VALUE;
        int[] right = new int[cols + 2], left = new int[cols + 2];
        for (int[] row : city) {
            int[] nextRight = new int[cols + 2], nextLeft = new int[cols + 2];
            for (int c = 1; c <= cols; c++) {
                nextRight[c] = row[c - 1] + Math.max(0, right[c - 1]);
                nextLeft[c] = row[c - 1] + Math.max(0, left[c + 1]);
                best = Math.max(best, Math.max(nextRight[c], nextLeft[c]));
            }
            right = nextRight;
            left = nextLeft;
        }
        return best;
    }
}
`,pseudo:`function bestStreet(city)
    cols = length(city[0])
    best = -infinity
    right = new array of cols + 2 times 0
    left = new array of cols + 2 times 0
    for each row in city
        nextRight = new array of cols + 2 times 0
        nextLeft = new array of cols + 2 times 0
        for c from 1 to cols
            nextRight[c] = row[c - 1] + max(0, right[c - 1])
            nextLeft[c] = row[c - 1] + max(0, left[c + 1])
            best = max(best, max(nextRight[c], nextLeft[c]))
        right = nextRight
        left = nextLeft
    return best`,python:`from prelude import *


def best_street(city):
    cols = len(city[0])
    best = -float("inf")
    right = [0] * (cols + 2)
    left = [0] * (cols + 2)
    for row in city:
        next_right = [0] * (cols + 2)
        next_left = [0] * (cols + 2)
        for c in range(1, cols + 1):
            next_right[c] = row[c - 1] + max(0, right[c - 1])
            next_left[c] = row[c - 1] + max(0, left[c + 1])
            best = max(best, max(next_right[c], next_left[c]))
        right = next_right
        left = next_left
    return best
`,cpp:`int bestStreet(vector<vector<int>>& city) {
    int cols = (int) city[0].size(), best = INT_MIN;
    vector<int> right(cols + 2), left(cols + 2);
    for (auto& row : city) {
        vector<int> nextRight(cols + 2), nextLeft(cols + 2);
        for (int c = 1; c <= cols; c++) {
            nextRight[c] = row[c - 1] + max(0, right[c - 1]);
            nextLeft[c] = row[c - 1] + max(0, left[c + 1]);
            best = max(best, max(nextRight[c], nextLeft[c]));
        }
        right = nextRight;
        left = nextLeft;
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int BestStreet(int[][] city) {
        int cols = city[0].Length, best = int.MinValue;
        int[] right = new int[cols + 2], left = new int[cols + 2];
        foreach (int[] row in city) {
            int[] nextRight = new int[cols + 2], nextLeft = new int[cols + 2];
            for (int c = 1; c <= cols; c++) {
                nextRight[c] = row[c - 1] + Math.Max(0, right[c - 1]);
                nextLeft[c] = row[c - 1] + Math.Max(0, left[c + 1]);
                best = Math.Max(best, Math.Max(nextRight[c], nextLeft[c]));
            }
            right = nextRight;
            left = nextLeft;
        }
        return best;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int bestStreet(int** city, int citySize, int* cityColSize) {
    int cols = cityColSize[0], best = INT_MIN;
    int* right = calloc(cols + 2, sizeof(int));
    int* left = calloc(cols + 2, sizeof(int));
    for (int i = 0; i < citySize; i++) {
        int* row = city[i];
        int* nextRight = calloc(cols + 2, sizeof(int));
        int* nextLeft = calloc(cols + 2, sizeof(int));
        for (int c = 1; c <= cols; c++) {
            nextRight[c] = row[c - 1] + max(0, right[c - 1]);
            nextLeft[c] = row[c - 1] + max(0, left[c + 1]);
            best = max(best, max(nextRight[c], nextLeft[c]));
        }
        right = nextRight;
        left = nextLeft;
    }
    return best;
}
`}}};export{e as default};