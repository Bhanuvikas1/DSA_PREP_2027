var e={n1881:{question:`Above a shop is a sign with a running text. Every second, the first letter disappears on the left and comes back at the right end.
Return the number of seconds until the sign shows exactly the same text as at the beginning. After 0 seconds does not count.`,limits:`- 1 to 100,000 small letters`,note:`After one second, the sign shows "baba". After two seconds, it shows "abab" again. The text "aab" needs a full round: "aba", "baa", "aab".`,hints:[`After as many seconds as there are letters, the text is back for sure. When is it back earlier?`,`It is back earlier if the text is one piece that is repeated, as in ab + ab.`,`Find the longest beginning that is also an ending. What is left in front of this ending is the piece.`],solution:`If the text comes back after d seconds, and d is less than its length n, then the text is a piece of length d, repeated several times. We find the shortest such piece with the table of KMP. Its last entry is the length of the longest beginning that is also an ending. Take n minus this number: this is how far the text must move until it covers itself. If this length divides n, it is the answer. If not, the text needs a full round of n seconds. The table takes O(n) time and O(n) memory. Trying every shift and comparing all letters could take O(n²).`,tests:{sig:`int secondsUntilSame(String sign)`,tests:[[[`abab`],`2`],[[`aab`],`3`],[[`bbbbbb`],`1`],[[`abaa`],`4`],[[`aabaaabaaaba`],`4`],[[`bb`],`1`],[[`bbbbbbbbbbbbbbbb`],`1`],[[`abaaabaaabaaabaa`],`4`],[[`aabaaabaaabaaaba`],`4`],[[`bbb`],`1`],[[`aa`],`1`]],seed:881,speed:`10000`},answers:{java:`import java.util.*;

class Solution {
    static int secondsUntilSame(String sign) {
        int n = sign.length();
        int[] table = new int[n];
        int k = 0;
        for (int i = 1; i < n; i++) {
            while (k > 0 && sign.charAt(i) != sign.charAt(k)) k = table[k - 1];
            if (sign.charAt(i) == sign.charAt(k)) k++;
            table[i] = k;
        }
        int piece = n - k;
        return n % piece == 0 ? piece : n;
    }
}
`,pseudo:`function secondsUntilSame(sign)
    n = length(sign)
    table = new array of n times 0
    k = 0
    for i from 1 to n - 1
        while k > 0 and sign[i] != sign[k]
            k = table[k - 1]
        if sign[i] == sign[k]
            k = k + 1
        table[i] = k
    piece = n - k
    return piece if n % piece == 0 else n`,python:`from prelude import *


def seconds_until_same(sign):
    n = len(sign)
    table = [0] * n
    k = 0
    for i in range(1, n):
        while k > 0 and sign[i] != sign[k]:
            k = table[k - 1]
        if sign[i] == sign[k]:
            k += 1
        table[i] = k
    piece = n - k
    return piece if n % piece == 0 else n
`,cpp:`int secondsUntilSame(string sign) {
    int n = (int) sign.size();
    vector<int> table(n);
    int k = 0;
    for (int i = 1; i < n; i++) {
        while (k > 0 && sign[i] != sign[k]) k = table[k - 1];
        if (sign[i] == sign[k]) k++;
        table[i] = k;
    }
    int piece = n - k;
    return n % piece == 0 ? piece : n;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SecondsUntilSame(string sign) {
        int n = sign.Length;
        int[] table = new int[n];
        int k = 0;
        for (int i = 1; i < n; i++) {
            while (k > 0 && sign[i] != sign[k]) k = table[k - 1];
            if (sign[i] == sign[k]) k++;
            table[i] = k;
        }
        int piece = n - k;
        return n % piece == 0 ? piece : n;
    }
}
`,c:`int secondsUntilSame(char* sign) {
    int n = (int) strlen(sign);
    int* table = calloc(n, sizeof(int));
    int k = 0;
    for (int i = 1; i < n; i++) {
        while (k > 0 && sign[i] != sign[k]) k = table[k - 1];
        if (sign[i] == sign[k]) k++;
        table[i] = k;
    }
    int piece = n - k;
    return n % piece == 0 ? piece : n;
}
`}},n1882:{question:`A song is a list of notes, and each note is a number: a larger number is a higher note. A tune is a shorter list. People recognise a tune also if somebody sings it higher or lower, as long as **all** its notes move by the same amount.
Return at how many places of the song you can hear the tune. These places may overlap.`,limits:`- 2 <= number of notes in the tune <= number of notes in the song <= 100,000
- 0 <= note <= 1,000`,note:`You hear it as 5, 7, 8 (4 higher) and as 7, 9, 10 (6 higher). In the second example, the song never stays on the same note.`,hints:[`The notes themselves are not important. What stays the same if somebody sings higher?`,`The steps between the notes stay the same: +2, +1. So change both lists into lists of steps.`,`Now look for one list inside the other. This works exactly as with letters, so use KMP.`],solution:`If all notes move by the same amount, the steps from one note to the next stay the same. So we compare steps: step i is note i + 1 minus note i. The tune is at a place if its list of steps is there in the song. This is normal text search, only with numbers in place of letters. A simple comparison at each place could take O(n × m) steps. With KMP, build the table of the tune first. Then go through the steps of the song once. After a hit, go on with the table, because places may overlap. Time O(n + m), memory O(m) for the table.`,tests:{sig:`int countTune(int[] song, int[] tune)`,tests:[[[[5,7,8,7,9,10,9],[1,3,4]],`2`],[[[1,2,3],[4,4]],`0`],[[[0,3,2],[5,4]],`1`],[[[0,0,0,2,2],[2,2]],`3`],[[[0,1,2,2,2,2,1],[4,4]],`3`],[[[2,1,3,1,3,1,1,2],[5,3]],`2`],[[[1,2,2,0,3,3,1,0,1,1],[5,5,3]],`2`],[[[1,2,1,2,1,2,2,1,2,2,3,0],[3,4]],`5`],[[[3,2,1,0,0,0,1,0,2,3,0,0,1,0],[4,3,2,2]],`1`],[[[1,0,0,2,1,3,0,1,2,1,2,0,1,0,0,0],[3,2,2,2]],`1`],[[[1,0,0,2,3,0,3,2,2,1,3,0,0,2,3,2,2,0],[2,5]],`1`]],seed:882,speed:`20004`},answers:{java:`import java.util.*;

class Solution {
    static int countTune(int[] song, int[] tune) {
        int m = tune.length - 1;
        int[] steps = new int[m];
        for (int i = 0; i < m; i++) steps[i] = tune[i + 1] - tune[i];
        int[] table = new int[m];
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && steps[i] != steps[k]) k = table[k - 1];
            if (steps[i] == steps[k]) k++;
            table[i] = k;
        }
        int count = 0;
        k = 0;
        for (int i = 0; i + 1 < song.length; i++) {
            int step = song[i + 1] - song[i];
            while (k > 0 && (k == m || step != steps[k])) k = table[k - 1];
            if (step == steps[k]) k++;
            if (k == m) count++;
        }
        return count;
    }
}
`,pseudo:`function countTune(song, tune)
    m = length(tune) - 1
    steps = new array of m times 0
    for i from 0 to m - 1
        steps[i] = tune[i + 1] - tune[i]
    table = new array of m times 0
    k = 0
    for i from 1 to m - 1
        while k > 0 and steps[i] != steps[k]
            k = table[k - 1]
        if steps[i] == steps[k]
            k = k + 1
        table[i] = k
    count = 0
    k = 0
    for i from 0 to length(song) - 2
        step = song[i + 1] - song[i]
        while k > 0 and (k == m or step != steps[k])
            k = table[k - 1]
        if step == steps[k]
            k = k + 1
        if k == m
            count = count + 1
    return count`,python:`from prelude import *


def count_tune(song, tune):
    m = len(tune) - 1
    steps = [0] * m
    for i in range(m):
        steps[i] = tune[i + 1] - tune[i]
    table = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and steps[i] != steps[k]:
            k = table[k - 1]
        if steps[i] == steps[k]:
            k += 1
        table[i] = k
    count = 0
    k = 0
    for i in range(len(song) - 1):
        step = song[i + 1] - song[i]
        while k > 0 and (k == m or step != steps[k]):
            k = table[k - 1]
        if step == steps[k]:
            k += 1
        if k == m:
            count += 1
    return count
`,cpp:`int countTune(vector<int>& song, vector<int>& tune) {
    int m = (int) tune.size() - 1;
    vector<int> steps(m);
    for (int i = 0; i < m; i++) steps[i] = tune[i + 1] - tune[i];
    vector<int> table(m);
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && steps[i] != steps[k]) k = table[k - 1];
        if (steps[i] == steps[k]) k++;
        table[i] = k;
    }
    int count = 0;
    k = 0;
    for (int i = 0; i + 1 < (int) song.size(); i++) {
        int step = song[i + 1] - song[i];
        while (k > 0 && (k == m || step != steps[k])) k = table[k - 1];
        if (step == steps[k]) k++;
        if (k == m) count++;
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int CountTune(int[] song, int[] tune) {
        int m = tune.Length - 1;
        int[] steps = new int[m];
        for (int i = 0; i < m; i++) steps[i] = tune[i + 1] - tune[i];
        int[] table = new int[m];
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && steps[i] != steps[k]) k = table[k - 1];
            if (steps[i] == steps[k]) k++;
            table[i] = k;
        }
        int count = 0;
        k = 0;
        for (int i = 0; i + 1 < song.Length; i++) {
            int step = song[i + 1] - song[i];
            while (k > 0 && (k == m || step != steps[k])) k = table[k - 1];
            if (step == steps[k]) k++;
            if (k == m) count++;
        }
        return count;
    }
}
`,c:`int countTune(int* song, int songSize, int* tune, int tuneSize) {
    int m = tuneSize - 1;
    int* steps = calloc(m, sizeof(int));
    for (int i = 0; i < m; i++) steps[i] = tune[i + 1] - tune[i];
    int* table = calloc(m, sizeof(int));
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && steps[i] != steps[k]) k = table[k - 1];
        if (steps[i] == steps[k]) k++;
        table[i] = k;
    }
    int count = 0;
    k = 0;
    for (int i = 0; i + 1 < songSize; i++) {
        int step = song[i + 1] - song[i];
        while (k > 0 && (k == m || step != steps[k])) k = table[k - 1];
        if (step == steps[k]) k++;
        if (k == m) count++;
    }
    return count;
}
`}},n1883:{question:'You want to print a ribbon on which people can read both texts, `a` and `b`. The two texts may share letters. For example, on "seaside" you can read "sea" and also "aside".\nReturn the number of letters on the shortest ribbon that contains both texts.',limits:`- Both texts have 1 to 100,000 small letters`,note:`The ribbon is "seaside", with 7 letters. In the second example, "xyz" contains the "y" already.`,hints:[`There are three cases: a comes first, b comes first, or one text is inside the other one.`,`If a comes first, you want the longest ending of a that is a beginning of b.`,`Search for b in a with KMP. After the last letter of a, the number of matching letters is exactly what you need.`],solution:`There are only three cases. One text is inside the other, or a stands first, or b stands first. Look at the case that a stands first. We want the longest ending of a that is also a beginning of b, because these letters are printed only once. KMP gives this for free: search for b in a. While we walk through a, the variable k is the length of the longest beginning of b that ends here. If k reaches the whole length of b, then b is inside a, and the ribbon is just a. If not, the value of k after the last letter is the overlap, and the length is a + b - k. Do the same with the two texts changed, and take the smaller result. Time O(a + b), memory O(a + b).`,tests:{sig:`int shortestRibbon(String a, String b)`,tests:[[[`aside`,`sea`],`7`],[[`xyz`,`y`],`3`],[[`bbacb`,`a`],`5`],[[`cbab`,`baa`],`6`],[[`a`,`abb`],`3`],[[`c`,`babba`],`6`],[[`a`,`abbb`],`4`],[[`baaca`,`bbaa`],`6`],[[`baababbab`,`ab`],`9`],[[`baaab`,`abab`],`7`],[[`a`,`aba`],`3`]],seed:883,speed:`50001`},answers:{java:`import java.util.*;

class Solution {
    static int shortestRibbon(String a, String b) {
        return Math.min(join(a, b), join(b, a));
    }
    static int join(String first, String second) {
        int m = second.length();
        int[] table = new int[m];
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && second.charAt(i) != second.charAt(k)) k = table[k - 1];
            if (second.charAt(i) == second.charAt(k)) k++;
            table[i] = k;
        }
        k = 0;
        for (int i = 0; i < first.length(); i++) {
            while (k > 0 && first.charAt(i) != second.charAt(k)) k = table[k - 1];
            if (first.charAt(i) == second.charAt(k)) k++;
            if (k == m) return first.length();
        }
        return first.length() + m - k;
    }
}
`,pseudo:`function shortestRibbon(a, b)
    return min(join(a, b), join(b, a))

function join(first, second)
    m = length(second)
    table = new array of m times 0
    k = 0
    for i from 1 to m - 1
        while k > 0 and second[i] != second[k]
            k = table[k - 1]
        if second[i] == second[k]
            k = k + 1
        table[i] = k
    k = 0
    for i from 0 to length(first) - 1
        while k > 0 and first[i] != second[k]
            k = table[k - 1]
        if first[i] == second[k]
            k = k + 1
        if k == m
            return length(first)
    return length(first) + m - k`,python:`from prelude import *


def shortest_ribbon(a, b):
    return min(join(a, b), join(b, a))


def join(first, second):
    m = len(second)
    table = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and second[i] != second[k]:
            k = table[k - 1]
        if second[i] == second[k]:
            k += 1
        table[i] = k
    k = 0
    for i in range(len(first)):
        while k > 0 and first[i] != second[k]:
            k = table[k - 1]
        if first[i] == second[k]:
            k += 1
        if k == m:
            return len(first)
    return len(first) + m - k
`,cpp:`int join(const string& first, const string& second) {
    int m = (int) second.size();
    vector<int> table(m);
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && second[i] != second[k]) k = table[k - 1];
        if (second[i] == second[k]) k++;
        table[i] = k;
    }
    k = 0;
    for (int i = 0; i < (int) first.size(); i++) {
        while (k > 0 && first[i] != second[k]) k = table[k - 1];
        if (first[i] == second[k]) k++;
        if (k == m) return (int) first.size();
    }
    return (int) first.size() + m - k;
}

int shortestRibbon(string a, string b) {
    return min(join(a, b), join(b, a));
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ShortestRibbon(string a, string b) {
        return Math.Min(Join(a, b), Join(b, a));
    }

    static int Join(string first, string second) {
        int m = second.Length;
        int[] table = new int[m];
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && second[i] != second[k]) k = table[k - 1];
            if (second[i] == second[k]) k++;
            table[i] = k;
        }
        k = 0;
        for (int i = 0; i < first.Length; i++) {
            while (k > 0 && first[i] != second[k]) k = table[k - 1];
            if (first[i] == second[k]) k++;
            if (k == m) return first.Length;
        }
        return first.Length + m - k;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int join(char* first, char* second) {
    int m = (int) strlen(second);
    int* table = calloc(m, sizeof(int));
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && second[i] != second[k]) k = table[k - 1];
        if (second[i] == second[k]) k++;
        table[i] = k;
    }
    k = 0;
    for (int i = 0; i < (int) strlen(first); i++) {
        while (k > 0 && first[i] != second[k]) k = table[k - 1];
        if (first[i] == second[k]) k++;
        if (k == m) return (int) strlen(first);
    }
    return (int) strlen(first) + m - k;
}

int shortestRibbon(char* a, char* b) {
    return min(join(a, b), join(b, a));
}
`}},n1884:{question:"Two robots wrote down their moves. Each move is one letter: U (up), D (down), L (left) or R (right). You look at pieces of exactly `k` moves in a row.\nReturn how many **different** pieces of k moves were made by both robots.",limits:`- Each robot made 1 to 100,000 moves
- 1 <= k <= 10`,note:`The first robot made UU, UR, RD and DR. The second one made LU, UU, UR, RU and UR again. Both made UU and UR. In the second example, there is no piece of 3 moves.`,hints:[`You could cut out each piece and put it into a set. But then you copy k letters each time.`,`There are only four letters. So a piece is like a number with k digits, and each digit is 0 to 3.`,`When the piece moves by one: take the number times 4, add the new digit, and throw away the oldest digit.`],solution:`Give each letter a digit: U is 0, D is 1, L is 2, and R is 3. Then a piece of k moves is a number with k digits, where each digit has 4 values. There are only 4ᵏ such numbers, at most about a million. When the piece moves on by one letter, we don’t read it again: number × 4 + new digit, and then the rest after dividing by 4ᵏ throws away the oldest digit. This is a rolling hash without any collisions, because different pieces always have different numbers. Go through the first text and mark each number. Go through the second text: if the number has the first mark, count it, and give it a second mark, so that it counts only once. Time O(a + b + 4ᵏ), memory O(4ᵏ).`,tests:{sig:`int samePieces(String first, String second, int k)`,tests:[[[`UURDR`,`LUURUR`,2],`2`],[[`UU`,`UU`,3],`0`],[[`DDU`,`UL`,2],`0`],[[`RDUDL`,`URRD`,1],`3`],[[`LDLDDUU`,`DULULL`,2],`1`],[[`RRRUUURU`,`URURUUU`,3],`3`],[[`RUUDURDULL`,`RULLDDLUD`,2],`4`],[[`ULDUUUDLDLUU`,`LULDLUDULUU`,1],`3`],[[`UURUUURUUURRRR`,`RRRURUURRRURU`,2],`4`],[[`LLDLLDLULRRDDLUD`,`RLLRRURRRDULDUU`,1],`4`],[[`RUULRRUDUDLLDULRRD`,`DRRDRUDLDLDLRUUDL`,1],`4`]],seed:884,speed:`18738`},answers:{java:`import java.util.*;

class Solution {
    static int samePieces(String first, String second, int k) {
        int size = 1;
        for (int i = 0; i < k; i++) size *= 4;
        int[] mark = new int[size];
        int code = 0;
        for (int i = 0; i < first.length(); i++) {
            code = (code * 4 + digit(first.charAt(i))) % size;
            if (i >= k - 1) mark[code] = 1;
        }
        int count = 0;
        code = 0;
        for (int i = 0; i < second.length(); i++) {
            code = (code * 4 + digit(second.charAt(i))) % size;
            if (i >= k - 1 && mark[code] == 1) {
                mark[code] = 2;
                count++;
            }
        }
        return count;
    }
    static int digit(char move) {
        if (move == 'U') return 0;
        if (move == 'D') return 1;
        if (move == 'L') return 2;
        return 3;
    }
}
`,pseudo:`function samePieces(first, second, k)
    size = 1
    repeat k times
        size = size * 4
    mark = new array of size times 0
    code = 0
    for i from 0 to length(first) - 1
        code = (code * 4 + digit(first[i])) % size
        if i >= k - 1
            mark[code] = 1
    count = 0
    code = 0
    for i from 0 to length(second) - 1
        code = (code * 4 + digit(second[i])) % size
        if i >= k - 1 and mark[code] == 1
            mark[code] = 2
            count = count + 1
    return count

function digit(move)
    if move == 'U'
        return 0
    if move == 'D'
        return 1
    if move == 'L'
        return 2
    return 3`,python:`from prelude import *


def same_pieces(first, second, k):
    size = 1
    for _ in range(k):
        size *= 4
    mark = [0] * size
    code = 0
    for i in range(len(first)):
        code = (code * 4 + digit(first[i])) % size
        if i >= k - 1:
            mark[code] = 1
    count = 0
    code = 0
    for i in range(len(second)):
        code = (code * 4 + digit(second[i])) % size
        if i >= k - 1 and mark[code] == 1:
            mark[code] = 2
            count += 1
    return count


def digit(move):
    if move == "U":
        return 0
    if move == "D":
        return 1
    if move == "L":
        return 2
    return 3
`,cpp:`int digit(char move) {
    if (move == 'U') return 0;
    if (move == 'D') return 1;
    if (move == 'L') return 2;
    return 3;
}

int samePieces(string first, string second, int k) {
    int size = 1;
    for (int i = 0; i < k; i++) size *= 4;
    vector<int> mark(size);
    int code = 0;
    for (int i = 0; i < (int) first.size(); i++) {
        code = (code * 4 + digit(first[i])) % size;
        if (i >= k - 1) mark[code] = 1;
    }
    int count = 0;
    code = 0;
    for (int i = 0; i < (int) second.size(); i++) {
        code = (code * 4 + digit(second[i])) % size;
        if (i >= k - 1 && mark[code] == 1) {
            mark[code] = 2;
            count++;
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SamePieces(string first, string second, int k) {
        int size = 1;
        for (int i = 0; i < k; i++) size *= 4;
        int[] mark = new int[size];
        int code = 0;
        for (int i = 0; i < first.Length; i++) {
            code = (code * 4 + Digit(first[i])) % size;
            if (i >= k - 1) mark[code] = 1;
        }
        int count = 0;
        code = 0;
        for (int i = 0; i < second.Length; i++) {
            code = (code * 4 + Digit(second[i])) % size;
            if (i >= k - 1 && mark[code] == 1) {
                mark[code] = 2;
                count++;
            }
        }
        return count;
    }

    static int Digit(char move) {
        if (move == 'U') return 0;
        if (move == 'D') return 1;
        if (move == 'L') return 2;
        return 3;
    }
}
`,c:`static int digit(char move) {
    if (move == 'U') return 0;
    if (move == 'D') return 1;
    if (move == 'L') return 2;
    return 3;
}

int samePieces(char* first, char* second, int k) {
    int size = 1;
    for (int i = 0; i < k; i++) size *= 4;
    int* mark = calloc(size, sizeof(int));
    int code = 0;
    for (int i = 0; i < (int) strlen(first); i++) {
        code = (code * 4 + digit(first[i])) % size;
        if (i >= k - 1) mark[code] = 1;
    }
    int count = 0;
    code = 0;
    for (int i = 0; i < (int) strlen(second); i++) {
        code = (code * 4 + digit(second[i])) % size;
        if (i >= k - 1 && mark[code] == 1) {
            mark[code] = 2;
            count++;
        }
    }
    return count;
}
`}}};export{e as default};