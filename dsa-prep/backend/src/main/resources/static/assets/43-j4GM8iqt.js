var e={n1431:JSON.parse(`{"question":"A phone knows a list of \`words\`. The same word can stand in the list several times. For each text in \`starts\`, look at all words that begin with this text and go on after it. Which letter comes directly after the text most often? If several letters are equally frequent, take the first one in the alphabet. If no word goes on after the text, the answer is a minus sign.\\nReturn one text with all answers, one sign for each start.","limits":"- 1 to 20,000 words and 1 to 20,000 starts, each with 1 to 10 letters from a to z","note":"After \\"te\\" come a, n, n and a. That is twice a and twice n, so the answer is a. After \\"t\\" comes an e four times and an o once. After \\"ten\\" comes only the t of \\"tent\\". No word goes on after \\"to\\", and no word begins with x.","hints":["If you compare each start with each word, it is too slow. Which words share the same work?","Put all words into a tree of letters. At each place, count how many words come through it.","For a start, walk down letter by letter. Then compare the counters of the 26 places below."],"solution":"Build a tree of letters (a trie) from all words. Each place counts the words that go through it. For a start, follow its letters from the root. If a step is missing, no word begins with this text. At the end, look at the 26 possible next places and take the one with the largest counter. Because you go from a to z and only change for a larger counter, the first letter wins if they are equal. Time O(all letters + 26 × starts), memory O(all letters).","tests":{"sig":"String nextLetters(String[] words, String[] starts)","tests":[[[["tea","ten","tent","to","tea"],["te","t","ten","to","x"]],"\\"aet--\\""],[[["a"],["a"]],"\\"-\\""],[[["bba"],["cc"]],"\\"-\\""],[[["c","ccc","aba"],["a","aa","ac"]],"\\"b--\\""],[[["bbc","bbaa","a","bb","bcc"],["b","a","aa","bc","a"]],"\\"b--c-\\""],[[["bbca","ab","acb","bca","bcab","c"],["bcb","ab","bbc","c","ca","c"]],"\\"--a---\\""],[[["acba","caab","bb","bca","caac","cbca","aacb","bbcccc"],["c","bc","ccb","ba","ac","b","b","b"]],"\\"aa--bbbb\\""],[[["cbacbbc","b","caaccc","cbbbcac","cccaa","bcca","bcbbbcca","ccaacc","cbab","ccbaaba"],["abca","cbbb","c","c","babc","ac","c","b","bc","a"]],"\\"-cbb--bcb-\\""],[[["accab","accbcc","abcbccaa","bbab","cccc","aacbcaac","acab","abac","bbb","cbba","bb","abaabb"],["cc","aabc","acc","abcbc","bcbcc","b","a","aba","acb","c","baab","bcba"]],"\\"c-ac-bba-b--\\""],[[["bccbcb","ac","aacaba","bbacca","a","aaccbcaaca","bbcc","c","cc","b","bcaab","ccbbabc","bacbcca","ccacacbabc"],["a","aaab","cab","acca","ba","accc","c","bcca","ccab","abcaa","cab","a","ca","b"]],"\\"a---c-c----a-b\\""],[[["cbcaaaaabc","ab","acbb","ccc","acbcabccb","abac","aacabcb","bcbcaaacaa","ccbbcab","cabbbbabb","cbbaca","b","caac","ababc","abccb","cccabccabc"],["cbb","bca","acc","cb","bcbb","bb","aaa","ccaba","cab","bcbaa","cba","aacc","babcb","bca","ccb","cca"]],"\\"a--b----b-----b-\\""]],"seed":431,"speed":"#20002:f3ff2ee3"},"answers":{"java":"import java.util.*;\\n\\nclass Solution {\\n    static String nextLetters(String[] words, String[] starts) {\\n        int places = 1;\\n        for (String w : words) places += w.length();\\n        int[][] next = new int[places][26];\\n        int[] count = new int[places];\\n        int used = 1;\\n        for (String w : words) {\\n            int at = 0;\\n            for (int i = 0; i < w.length(); i++) {\\n                int c = w.charAt(i) - 'a';\\n                if (next[at][c] == 0) next[at][c] = used++;\\n                at = next[at][c];\\n                count[at]++;\\n            }\\n        }\\n        char[] answer = new char[starts.length];\\n        for (int k = 0; k < starts.length; k++) {\\n            String s = starts[k];\\n            int at = 0;\\n            boolean found = true;\\n            for (int i = 0; i < s.length() && found; i++) {\\n                at = next[at][s.charAt(i) - 'a'];\\n                if (at == 0) found = false;\\n            }\\n            int best = 0;\\n            char sign = '-';\\n            for (int c = 0; c < 26 && found; c++) {\\n                int below = next[at][c];\\n                if (below > 0 && count[below] > best) {\\n                    best = count[below];\\n                    sign = (char) ('a' + c);\\n                }\\n            }\\n            answer[k] = sign;\\n        }\\n        return new String(answer);\\n    }\\n}\\n","pseudo":"function nextLetters(words, starts)\\n    places = 1\\n    for each w in words\\n        places = places + length(w)\\n    next = new table of places by 26, all 0\\n    count = new array of places times 0\\n    used = 1\\n    for each w in words\\n        at = 0\\n        for i from 0 to length(w) - 1\\n            c = w[i] - 'a'\\n            if next[at][c] == 0\\n                next[at][c] = used\\n                used = used + 1\\n            at = next[at][c]\\n            count[at] = count[at] + 1\\n    answer = new array of length(starts) times 0\\n    for k from 0 to length(starts) - 1\\n        s = starts[k]\\n        at = 0\\n        found = true\\n        for i from 0 to length(s) - 1\\n            if not found\\n                break\\n            at = next[at][s[i] - 'a']\\n            if at == 0\\n                found = false\\n        best = 0\\n        sign = '-'\\n        for c from 0 to 25\\n            if not found\\n                break\\n            below = next[at][c]\\n            if below > 0 and count[below] > best\\n                best = count[below]\\n                sign = letter('a' + c)\\n        answer[k] = sign\\n    return text of answer","python":"from prelude import *\\n\\n\\ndef next_letters(words, starts):\\n    places = 1\\n    for w in words:\\n        places += len(w)\\n    next_ = [[0] * 26 for _ in range(places)]\\n    count = [0] * places\\n    used = 1\\n    for w in words:\\n        at = 0\\n        for i in range(len(w)):\\n            c = ord(w[i]) - ord(\\"a\\")\\n            if next_[at][c] == 0:\\n                next_[at][c] = used\\n                used += 1\\n            at = next_[at][c]\\n            count[at] += 1\\n    answer = [0] * len(starts)\\n    for k in range(len(starts)):\\n        s = starts[k]\\n        at = 0\\n        found = True\\n        for i in range(len(s)):\\n            if not found:\\n                break\\n            at = next_[at][ord(s[i]) - ord(\\"a\\")]\\n            if at == 0:\\n                found = False\\n        best = 0\\n        sign = \\"-\\"\\n        for c in range(26):\\n            if not found:\\n                break\\n            below = next_[at][c]\\n            if below > 0 and count[below] > best:\\n                best = count[below]\\n                sign = chr(ord(\\"a\\") + c)\\n        answer[k] = sign\\n    return \\"\\".join(answer)\\n","cpp":"string nextLetters(vector<string>& words, vector<string>& starts) {\\n    int places = 1;\\n    for (const string& w : words) places += (int) w.size();\\n    vector<vector<int>> next(places, vector<int>(26));\\n    vector<int> count(places);\\n    int used = 1;\\n    for (const string& w : words) {\\n        int at = 0;\\n        for (int i = 0; i < (int) w.size(); i++) {\\n            int c = w[i] - 'a';\\n            if (next[at][c] == 0) next[at][c] = used++;\\n            at = next[at][c];\\n            count[at]++;\\n        }\\n    }\\n    string answer(starts.size(), '-');\\n    for (int k = 0; k < (int) starts.size(); k++) {\\n        string s = starts[k];\\n        int at = 0;\\n        bool found = true;\\n        for (int i = 0; i < (int) s.size() && found; i++) {\\n            at = next[at][s[i] - 'a'];\\n            if (at == 0) found = false;\\n        }\\n        int best = 0;\\n        char sign = '-';\\n        for (int c = 0; c < 26 && found; c++) {\\n            int below = next[at][c];\\n            if (below > 0 && count[below] > best) {\\n                best = count[below];\\n                sign = (char) ('a' + c);\\n            }\\n        }\\n        answer[k] = sign;\\n    }\\n    return answer;\\n}\\n","csharp":"using System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\n\\npublic class Solution {\\n    public static string NextLetters(string[] words, string[] starts) {\\n        int places = 1;\\n        foreach (string w in words) places += w.Length;\\n        int[][] next = Enumerable.Range(0, places).Select(_ => new int[26]).ToArray();\\n        int[] count = new int[places];\\n        int used = 1;\\n        foreach (string w in words) {\\n            int at = 0;\\n            for (int i = 0; i < w.Length; i++) {\\n                int c = w[i] - 'a';\\n                if (next[at][c] == 0) next[at][c] = used++;\\n                at = next[at][c];\\n                count[at]++;\\n            }\\n        }\\n        char[] answer = new char[starts.Length];\\n        for (int k = 0; k < starts.Length; k++) {\\n            string s = starts[k];\\n            int at = 0;\\n            bool found = true;\\n            for (int i = 0; i < s.Length && found; i++) {\\n                at = next[at][s[i] - 'a'];\\n                if (at == 0) found = false;\\n            }\\n            int best = 0;\\n            char sign = '-';\\n            for (int c = 0; c < 26 && found; c++) {\\n                int below = next[at][c];\\n                if (below > 0 && count[below] > best) {\\n                    best = count[below];\\n                    sign = (char) ('a' + c);\\n                }\\n            }\\n            answer[k] = sign;\\n        }\\n        return new String(answer);\\n    }\\n}\\n","c":"static int** grid_int(int rows, int cols) {             // a table filled with 0\\n    int** a = malloc(rows * sizeof(int*));\\n    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));\\n    return a;\\n}\\n\\nchar* nextLetters(char** words, int wordsSize, char** starts, int startsSize) {\\n    int places = 1;\\n    for (int j = 0; j < wordsSize; j++) places += (int) strlen(words[j]);\\n    int** next = grid_int(places, 26);\\n    int* count = calloc(places, sizeof(int));\\n    int used = 1;\\n    for (int j = 0; j < wordsSize; j++) {\\n        int at = 0;\\n        for (char* p = words[j]; *p; p++) {\\n            int c = *p - 'a';\\n            if (next[at][c] == 0) next[at][c] = used++;\\n            at = next[at][c];\\n            count[at]++;\\n        }\\n    }\\n    char* answer = malloc(startsSize + 1);\\n    for (int k = 0; k < startsSize; k++) {\\n        int at = 0;\\n        bool found = true;\\n        for (char* p = starts[k]; *p && found; p++) {\\n            at = next[at][*p - 'a'];\\n            if (at == 0) found = false;\\n        }\\n        int best = 0;\\n        char sign = '-';\\n        for (int c = 0; c < 26 && found; c++) {\\n            int below = next[at][c];\\n            if (below > 0 && count[below] > best) {\\n                best = count[below];\\n                sign = (char) ('a' + c);\\n            }\\n        }\\n        answer[k] = sign;\\n    }\\n    answer[startsSize] = '\\\\0';\\n    return answer;\\n}\\n"}}`),n1432:{question:`A door has a list of number codes. You press one key after the other, and the door opens at once when the keys that you pressed are one of the codes. So some codes can never be typed to the end, because the door is already open.
Return how many codes can never be typed to the end.`,limits:`- 1 to 50,000 different codes, each with 1 to 10 digits`,note:`For 1234 and 129, the door opens after 12. All other codes can be typed to the end.`,hints:[`When does the door open too early? What does this say about two codes?`,`Put all codes into a tree of digits, and mark the places where a code ends.`,`Walk through each code. If you pass a mark before its last digit, count it.`],solution:`A code can’t be typed to the end if a shorter code is the beginning of it. Build a tree of digits (a trie) from all codes, and mark each place where a code ends. Then walk through each code again. If you meet a mark before the last digit, the door opens there, so count this code. Time and memory O(number of all digits).`,tests:{sig:`int neverTyped(String[] codes)`,tests:[[[[`12`,`1234`,`3`,`129`,`41`]],`2`],[[[`5`,`6`]],`0`],[[[`31`]],`0`],[[[`213`,`11`,`31`]],`0`],[[[`2`,`221`,`121`,`1`]],`2`],[[[`12`,`332`,`12311`,`211`,`21`,`1123`]],`2`],[[[`2`,`22`,`32222`,`233223`,`111323`,`32`]],`3`],[[[`3221`,`221`,`112131`,`2`,`13`,`322`,`212`,`232`,`21`,`312`]],`5`],[[[`31`,`232231311`,`3222`,`222`,`3112331`,`2222112323`,`21`,`233133123`,`1322122`,`222121321`,`32`]],`4`],[[[`3`,`31`,`32113233`,`1122`,`12332231`,`22231`,`23`,`311`,`222`,`32`,`33`,`12`,`23211212`,`1112323`]],`8`],[[[`332221233`,`333213`,`1323211`,`3223111`,`33322`,`1221113311`,`111323`,`3123223232`,`3132133322`,`2113312`,`2331213`,`131232`,`31122`,`123123231`,`221231`,`332322321`]],`0`]],seed:432,speed:`23209`},answers:{java:`import java.util.*;

class Solution {
    static int neverTyped(String[] codes) {
        int places = 1;
        for (String c : codes) places += c.length();
        int[][] next = new int[places][10];
        boolean[] ends = new boolean[places];
        int used = 1;
        for (String c : codes) {
            int at = 0;
            for (int i = 0; i < c.length(); i++) {
                int d = c.charAt(i) - '0';
                if (next[at][d] == 0) next[at][d] = used++;
                at = next[at][d];
            }
            ends[at] = true;
        }
        int answer = 0;
        for (String c : codes) {
            int at = 0;
            boolean open = false;
            for (int i = 0; i + 1 < c.length(); i++) {
                at = next[at][c.charAt(i) - '0'];
                if (ends[at]) open = true;
            }
            if (open) answer++;
        }
        return answer;
    }
}
`,pseudo:`function neverTyped(codes)
    places = 1
    for each c in codes
        places = places + length(c)
    next = new table of places by 10, all 0
    ends = new array of places times false
    used = 1
    for each c in codes
        at = 0
        for i from 0 to length(c) - 1
            d = c[i] - '0'
            if next[at][d] == 0
                next[at][d] = used
                used = used + 1
            at = next[at][d]
        ends[at] = true
    answer = 0
    for each c in codes
        at = 0
        open = false
        for i from 0 to length(c) - 2
            at = next[at][c[i] - '0']
            if ends[at]
                open = true
        if open
            answer = answer + 1
    return answer`,python:`from prelude import *


def never_typed(codes):
    places = 1
    for c in codes:
        places += len(c)
    next_ = [[0] * 10 for _ in range(places)]
    ends = [False] * places
    used = 1
    for c in codes:
        at = 0
        for i in range(len(c)):
            d = ord(c[i]) - ord("0")
            if next_[at][d] == 0:
                next_[at][d] = used
                used += 1
            at = next_[at][d]
        ends[at] = True
    answer = 0
    for c in codes:
        at = 0
        open_ = False
        for i in range(len(c) - 1):
            at = next_[at][ord(c[i]) - ord("0")]
            if ends[at]:
                open_ = True
        if open_:
            answer += 1
    return answer
`,cpp:`int neverTyped(vector<string>& codes) {
    int places = 1;
    for (const string& c : codes) places += (int) c.size();
    vector<vector<int>> next(places, vector<int>(10));
    vector<bool> ends(places);
    int used = 1;
    for (const string& c : codes) {
        int at = 0;
        for (int i = 0; i < (int) c.size(); i++) {
            int d = c[i] - '0';
            if (next[at][d] == 0) next[at][d] = used++;
            at = next[at][d];
        }
        ends[at] = true;
    }
    int answer = 0;
    for (const string& c : codes) {
        int at = 0;
        bool open = false;
        for (int i = 0; i + 1 < (int) c.size(); i++) {
            at = next[at][c[i] - '0'];
            if (ends[at]) open = true;
        }
        if (open) answer++;
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int NeverTyped(string[] codes) {
        int places = 1;
        foreach (string c in codes) places += c.Length;
        int[][] next = Enumerable.Range(0, places).Select(_ => new int[10]).ToArray();
        bool[] ends = new bool[places];
        int used = 1;
        foreach (string c in codes) {
            int at = 0;
            for (int i = 0; i < c.Length; i++) {
                int d = c[i] - '0';
                if (next[at][d] == 0) next[at][d] = used++;
                at = next[at][d];
            }
            ends[at] = true;
        }
        int answer = 0;
        foreach (string c in codes) {
            int at = 0;
            bool open = false;
            for (int i = 0; i + 1 < c.Length; i++) {
                at = next[at][c[i] - '0'];
                if (ends[at]) open = true;
            }
            if (open) answer++;
        }
        return answer;
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

int neverTyped(char** codes, int codesSize) {
    int places = 1;
    for (int j = 0; j < codesSize; j++) {
        char* c = codes[j];
        places += (int) strlen(c);
    }
    int** next = grid_int(places, 10);
    bool* ends = calloc(places, sizeof(bool));
    int used = 1;
    for (int j = 0; j < codesSize; j++) {
        char* c = codes[j];
        int at = 0;
        for (int i = 0; i < (int) strlen(c); i++) {
            int d = c[i] - '0';
            if (next[at][d] == 0) next[at][d] = used++;
            at = next[at][d];
        }
        ends[at] = true;
    }
    int answer = 0;
    for (int j = 0; j < codesSize; j++) {
        char* c = codes[j];
        int at = 0;
        bool open = false;
        for (int i = 0; i + 1 < (int) strlen(c); i++) {
            at = next[at][c[i] - '0'];
            if (ends[at]) open = true;
        }
        if (open) answer++;
    }
    return answer;
}
`}},n1433:{question:`You build a tower from the words of a list. The lowest word can be any word. Each word above it must begin with the complete word below it, and it must be longer. It can be longer by several letters: on "an" you may put "animal" directly.
Return the largest possible number of words in one tower.`,limits:`- 1 to 50,000 different words, each with 1 to 12 letters from a to z`,note:`The tower a, an, animal, animals has 4 words. The other towers, such as car and card, are lower.`,hints:[`Look at the highest word of a tower. What do you know about all words below it?`,`All of them are beginnings of the highest word. So each word gives exactly one best tower that ends with it.`,`Put all words into a tree of letters with marks. How many marks do you pass on the way of a word?`],solution:`All words of a tower are beginnings of its highest word. So for each word, count how many words of the list are a beginning of it, itself included. Build a tree of letters (a trie) and mark the places where words end. Then walk through each word and count the marks on the way. The largest count is the answer. Time and memory O(number of all letters).`,tests:{sig:`int highestTower(String[] words)`,tests:[[[[`car`,`an`,`a`,`animal`,`animals`,`card`,`cat`]],`4`],[[[`x`,`y`]],`1`],[[[`b`]],`1`],[[[`aaa`,`aab`,`a`]],`2`],[[[`ab`,`a`,`aba`,`abb`,`bbbb`]],`3`],[[[`bbbba`,`bbaaa`,`bb`,`b`,`ba`,`aaaaa`]],`3`],[[[`a`,`bbbb`,`b`,`bb`,`ba`,`bbaba`,`aaaa`]],`3`],[[[`abbbab`,`abbbbaba`,`ababaaa`,`babbbbb`,`bbabbb`,`b`,`a`,`abbbbbab`,`aab`,`bb`]],`3`],[[[`bbb`,`aa`,`aabbbabbba`,`bb`,`aaa`,`bbabababa`,`baabb`,`bbbabb`,`abbaa`,`abaaaa`,`abababb`,`abababba`]],`3`],[[[`abbaa`,`a`,`bbaaabbbbba`,`babbaba`,`abbbaabab`,`aabbba`,`aabbab`,`baabbbb`,`bbbbb`,`babbbb`,`bbabbabbba`,`aababa`,`aaabbabbbbbb`,`aaaab`]],`2`],[[[`abaabbabaa`,`baabbbbbbbab`,`aaaaaab`,`a`,`bbbbaa`,`aabbbb`,`aabb`,`aababa`,`aabba`,`aabbabaa`,`baab`,`ab`,`aaaaabaab`,`aab`,`bbbbbab`,`babbb`]],`5`]],seed:433,speed:`12`},answers:{java:`import java.util.*;

class Solution {
    static int highestTower(String[] words) {
        int places = 1;
        for (String w : words) places += w.length();
        int[][] next = new int[places][26];
        boolean[] ends = new boolean[places];
        int used = 1;
        for (String w : words) {
            int at = 0;
            for (int i = 0; i < w.length(); i++) {
                int c = w.charAt(i) - 'a';
                if (next[at][c] == 0) next[at][c] = used++;
                at = next[at][c];
            }
            ends[at] = true;
        }
        int best = 0;
        for (String w : words) {
            int at = 0, marks = 0;
            for (int i = 0; i < w.length(); i++) {
                at = next[at][w.charAt(i) - 'a'];
                if (ends[at]) marks++;
            }
            best = Math.max(best, marks);
        }
        return best;
    }
}
`,pseudo:`function highestTower(words)
    places = 1
    for each w in words
        places = places + length(w)
    next = new table of places by 26, all 0
    ends = new array of places times false
    used = 1
    for each w in words
        at = 0
        for i from 0 to length(w) - 1
            c = w[i] - 'a'
            if next[at][c] == 0
                next[at][c] = used
                used = used + 1
            at = next[at][c]
        ends[at] = true
    best = 0
    for each w in words
        at = 0
        marks = 0
        for i from 0 to length(w) - 1
            at = next[at][w[i] - 'a']
            if ends[at]
                marks = marks + 1
        best = max(best, marks)
    return best`,python:`from prelude import *


def highest_tower(words):
    places = 1
    for w in words:
        places += len(w)
    next_ = [[0] * 26 for _ in range(places)]
    ends = [False] * places
    used = 1
    for w in words:
        at = 0
        for i in range(len(w)):
            c = ord(w[i]) - ord("a")
            if next_[at][c] == 0:
                next_[at][c] = used
                used += 1
            at = next_[at][c]
        ends[at] = True
    best = 0
    for w in words:
        at = 0
        marks = 0
        for i in range(len(w)):
            at = next_[at][ord(w[i]) - ord("a")]
            if ends[at]:
                marks += 1
        best = max(best, marks)
    return best
`,cpp:`int highestTower(vector<string>& words) {
    int places = 1;
    for (const string& w : words) places += (int) w.size();
    vector<vector<int>> next(places, vector<int>(26));
    vector<bool> ends(places);
    int used = 1;
    for (const string& w : words) {
        int at = 0;
        for (int i = 0; i < (int) w.size(); i++) {
            int c = w[i] - 'a';
            if (next[at][c] == 0) next[at][c] = used++;
            at = next[at][c];
        }
        ends[at] = true;
    }
    int best = 0;
    for (const string& w : words) {
        int at = 0, marks = 0;
        for (int i = 0; i < (int) w.size(); i++) {
            at = next[at][w[i] - 'a'];
            if (ends[at]) marks++;
        }
        best = max(best, marks);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int HighestTower(string[] words) {
        int places = 1;
        foreach (string w in words) places += w.Length;
        int[][] next = Enumerable.Range(0, places).Select(_ => new int[26]).ToArray();
        bool[] ends = new bool[places];
        int used = 1;
        foreach (string w in words) {
            int at = 0;
            for (int i = 0; i < w.Length; i++) {
                int c = w[i] - 'a';
                if (next[at][c] == 0) next[at][c] = used++;
                at = next[at][c];
            }
            ends[at] = true;
        }
        int best = 0;
        foreach (string w in words) {
            int at = 0, marks = 0;
            for (int i = 0; i < w.Length; i++) {
                at = next[at][w[i] - 'a'];
                if (ends[at]) marks++;
            }
            best = Math.Max(best, marks);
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

int highestTower(char** words, int wordsSize) {
    int places = 1;
    for (int j = 0; j < wordsSize; j++) {
        char* w = words[j];
        places += (int) strlen(w);
    }
    int** next = grid_int(places, 26);
    bool* ends = calloc(places, sizeof(bool));
    int used = 1;
    for (int j = 0; j < wordsSize; j++) {
        char* w = words[j];
        int at = 0;
        for (int i = 0; i < (int) strlen(w); i++) {
            int c = w[i] - 'a';
            if (next[at][c] == 0) next[at][c] = used++;
            at = next[at][c];
        }
        ends[at] = true;
    }
    int best = 0;
    for (int j = 0; j < wordsSize; j++) {
        char* w = words[j];
        int at = 0, marks = 0;
        for (int i = 0; i < (int) strlen(w); i++) {
            at = next[at][w[i] - 'a'];
            if (ends[at]) marks++;
        }
        best = max(best, marks);
    }
    return best;
}
`}},n1434:{question:"A teacher needs exactly `k` children. The teacher says the beginning of a name, with at least one letter, and all children whose names begin like this come. Two children can have the same name.\nReturn the shortest beginning for which exactly k children come. If there are several, return the first one in the alphabet. If it is not possible, return an empty text.",limits:`- 1 to 20,000 names, each with 1 to 12 letters from a to z
- 1 <= k <= number of names`,note:`For "m" three children come, and for "b" only one. For "t" exactly two come: Tom and Tim. "mi" would also work, but it is longer.`,hints:[`How can you know for each possible beginning how many children come?`,`Put all names into a tree of letters. Each place counts the names that go through it.`,`You want the shortest beginning, so visit the places level by level. If you go from a to z, the first place that fits is the answer.`],solution:`Build a tree of letters (a trie) from all names, where each place counts the names that go through it. For each place, also remember one name and the number of letters, so that you can write down the beginning later. Then visit the tree level by level with a queue, and go from a to z at each place. So shorter beginnings come first, and beginnings of the same length come in alphabetical order. The first place with the counter k is the answer. Time O(26 × all letters), memory O(all letters).`,tests:{sig:`String shortestStart(String[] names, int k)`,tests:[[[[`mia`,`max`,`mila`,`tom`,`tim`,`ben`],2],`"t"`],[[[`ann`,`ann`,`anna`],1],`"anna"`],[[[`c`],1],`"c"`],[[[`bcb`,`ca`,`b`],3],`""`],[[[`b`,`ba`,`aa`,`abc`,`bbcb`],4],`""`],[[[`c`,`bab`,`baa`,`ab`,`bba`,`bcaba`],4],`"b"`],[[[`accbc`,`bcbaac`,`cbacc`,`cbcb`,`ccac`,`bacc`,`baaacb`,`aa`],3],`"b"`],[[[`baaa`,`bcac`,`bcbcaba`,`aabb`,`cbac`,`bba`,`ca`,`cababb`,`c`,`ac`],3],`""`],[[[`abcc`,`babcabbac`,`abc`,`aacbcaaccb`,`ccabbca`,`b`,`bca`,`ccabbab`,`bcaabaabbb`,`bcccc`,`abcaacba`,`c`],4],`"a"`],[[[`aacccabccab`,`cbabbb`,`baab`,`baacaa`,`cccaabbac`,`bbabb`,`bbbccac`,`acbacbaba`,`acbbabcbb`,`acaacabb`,`bcca`,`acaaa`,`cabb`,`bbccbbbc`],3],`"c"`],[[[`a`,`acbbccaa`,`ab`,`aaaaaccabb`,`baa`,`cbcbb`,`cbcbbbacc`,`babcab`,`aab`,`aa`,`caccbbaaaab`,`c`,`bacaaccbaab`,`aaccacccab`,`bbacaabaa`,`cabcbb`],3],`"ba"`]],seed:434,speed:`"aada"`},answers:{java:`import java.util.*;

class Solution {
    static String shortestStart(String[] names, int k) {
        int places = 1;
        for (String w : names) places += w.length();
        int[][] next = new int[places][26];
        int[] count = new int[places];
        int[] name = new int[places];
        int[] letters = new int[places];
        int used = 1;
        for (int n = 0; n < names.length; n++) {
            int at = 0;
            for (int i = 0; i < names[n].length(); i++) {
                int c = names[n].charAt(i) - 'a';
                if (next[at][c] == 0) next[at][c] = used++;
                at = next[at][c];
                count[at]++;
                name[at] = n;
                letters[at] = i + 1;
            }
        }
        Deque<Integer> queue = new ArrayDeque<>();
        queue.offer(0);
        while (!queue.isEmpty()) {
            int at = queue.poll();
            if (at > 0 && count[at] == k) {
                String found = names[name[at]];
                return found.substring(0, letters[at]);
            }
            for (int c = 0; c < 26; c++)
                if (next[at][c] > 0) queue.offer(next[at][c]);
        }
        return "";
    }
}
`,pseudo:`function shortestStart(names, k)
    places = 1
    for each w in names
        places = places + length(w)
    next = new table of places by 26, all 0
    count = new array of places times 0
    name = new array of places times 0
    letters = new array of places times 0
    used = 1
    for n from 0 to length(names) - 1
        at = 0
        for i from 0 to length(names[n]) - 1
            c = names[n][i] - 'a'
            if next[at][c] == 0
                next[at][c] = used
                used = used + 1
            at = next[at][c]
            count[at] = count[at] + 1
            name[at] = n
            letters[at] = i + 1
    queue = new queue
    queue.add(0)
    while queue is not empty
        at = queue.removeFirst()
        if at > 0 and count[at] == k
            found = names[name[at]]
            return found[0 to letters[at] - 1]
        for c from 0 to 25
            if next[at][c] > 0
                queue.add(next[at][c])
    return ""`,python:`from prelude import *


def shortest_start(names, k):
    places = 1
    for w in names:
        places += len(w)
    next_ = [[0] * 26 for _ in range(places)]
    count = [0] * places
    name = [0] * places
    letters = [0] * places
    used = 1
    for n in range(len(names)):
        at = 0
        for i in range(len(names[n])):
            c = ord(names[n][i]) - ord("a")
            if next_[at][c] == 0:
                next_[at][c] = used
                used += 1
            at = next_[at][c]
            count[at] += 1
            name[at] = n
            letters[at] = i + 1
    queue = deque()
    queue.append(0)
    while queue:
        at = queue.popleft()
        if at > 0 and count[at] == k:
            found = names[name[at]]
            return found[:letters[at]]
        for c in range(26):
            if next_[at][c] > 0:
                queue.append(next_[at][c])
    return ""
`,cpp:`string shortestStart(vector<string>& names, int k) {
    int places = 1;
    for (const string& w : names) places += (int) w.size();
    vector<vector<int>> next(places, vector<int>(26));
    vector<int> count(places);
    vector<int> name(places);
    vector<int> letters(places);
    int used = 1;
    for (int n = 0; n < (int) names.size(); n++) {
        int at = 0;
        for (int i = 0; i < (int) names[n].size(); i++) {
            int c = names[n][i] - 'a';
            if (next[at][c] == 0) next[at][c] = used++;
            at = next[at][c];
            count[at]++;
            name[at] = n;
            letters[at] = i + 1;
        }
    }
    queue<int> queue;
    queue.push(0);
    while (!queue.empty()) {
        int at = queue.front();
        queue.pop();
        if (at > 0 && count[at] == k) {
            string found = names[name[at]];
            return found.substr(0, letters[at]);
        }
        for (int c = 0; c < 26; c++)
            if (next[at][c] > 0) queue.push(next[at][c]);
    }
    return "";
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static string ShortestStart(string[] names, int k) {
        int places = 1;
        foreach (string w in names) places += w.Length;
        int[][] next = Enumerable.Range(0, places).Select(_ => new int[26]).ToArray();
        int[] count = new int[places];
        int[] name = new int[places];
        int[] letters = new int[places];
        int used = 1;
        for (int n = 0; n < names.Length; n++) {
            int at = 0;
            for (int i = 0; i < names[n].Length; i++) {
                int c = names[n][i] - 'a';
                if (next[at][c] == 0) next[at][c] = used++;
                at = next[at][c];
                count[at]++;
                name[at] = n;
                letters[at] = i + 1;
            }
        }
        Queue<int> queue = new Queue<int>();
        queue.Enqueue(0);
        while (queue.Count > 0) {
            int at = queue.Dequeue();
            if (at > 0 && count[at] == k) {
                string found = names[name[at]];
                return found.Substring(0, letters[at]);
            }
            for (int c = 0; c < 26; c++)
                if (next[at][c] > 0) queue.Enqueue(next[at][c]);
        }
        return "";
    }
}
`,c:`static int** grid_int(int rows, int cols) {             // a table filled with 0
    int** a = malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) a[i] = calloc(cols, sizeof(int));
    return a;
}

char* shortestStart(char** names, int namesSize, int k) {
    int places = 1;
    for (int n = 0; n < namesSize; n++) places += (int) strlen(names[n]);
    int** next = grid_int(places, 26);
    int* count = calloc(places, sizeof(int));
    int* name = calloc(places, sizeof(int));
    int* letters = calloc(places, sizeof(int));
    int used = 1;
    for (int n = 0; n < namesSize; n++) {
        int at = 0;
        for (int i = 0; names[n][i]; i++) {
            int c = names[n][i] - 'a';
            if (next[at][c] == 0) next[at][c] = used++;
            at = next[at][c];
            count[at]++;
            name[at] = n;
            letters[at] = i + 1;
        }
    }
    int* queue = malloc(places * sizeof(int));          // each place comes in only once
    int first = 0, last = 0;
    queue[last++] = 0;
    while (first < last) {
        int at = queue[first++];
        if (at > 0 && count[at] == k) {
            char* found = calloc(letters[at] + 1, 1);
            memcpy(found, names[name[at]], letters[at]);
            return found;
        }
        for (int c = 0; c < 26; c++)
            if (next[at][c] > 0) queue[last++] = next[at][c];
    }
    return calloc(1, 1);
}
`}}};export{e as default};