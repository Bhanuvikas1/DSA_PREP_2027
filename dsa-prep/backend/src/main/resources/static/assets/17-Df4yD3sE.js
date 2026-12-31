var e={n1171:{question:"In a canteen, the clean trays stand in one pile. `event[i]` tells what happens at moment i. If it is larger than 0, somebody puts a tray with this weight **on top**. If it is 0, a guest takes the top tray. If the pile is empty, the guest goes away without a tray.\nReturn the total weight of all trays that guests took.",limits:`- 1 to 100,000 events, weights from 1 to 1,000,000,000`,note:`The first guest takes the 3, the second one the 4, and the third one the 5. The last guest finds no tray. 3 + 4 + 5 = 12.`,hints:[`Which tray does a guest get: the oldest or the newest?`,`The newest one that is still there. Which data structure gives you this in one step?`,`Before you take a tray, check that the pile is not empty.`],solution:`Use a stack. A number larger than 0 is pushed. For a 0, pop the top tray and add its weight, but only if the stack is not empty. The sum can be large, so use a 64-bit number. Time O(n), memory O(n).`,tests:{sig:`long weightTaken(int[] event)`,tests:[[[[5,3,0,4,0,0,0]],`12`],[[[7,2]],`0`],[[[1]],`0`],[[[0,2,2]],`0`],[[[2,4,0,0,2]],`6`],[[[5,0,0,0,3,5]],`5`],[[[0,0,4,2,4,6,3,1]],`0`],[[[0,3,4,0,0,2,6,3,4,0]],`11`],[[[2,1,2,1,0,0,0,0,0,0,0,0]],`6`],[[[4,9,6,0,9,6,6,0,0,0,5,1,0,4]],`28`],[[[4,4,4,10,9,13,0,0,0,1,0,11,2,10,0,9]],`43`]],seed:171,speed:`20078555223412`},answers:{java:`import java.util.*;

class Solution {
    static long weightTaken(int[] event) {
        Deque<Integer> pile = new ArrayDeque<>();
        long total = 0;
        for (int e : event) {
            if (e > 0) pile.push(e);
            else if (!pile.isEmpty()) total += pile.pop();
        }
        return total;
    }
}
`,pseudo:`function weightTaken(event)
    pile = new stack
    total = 0
    for each e in event
        if e > 0
            pile.push(e)
        else if pile is not empty
            total = total + pile.pop()
    return total`,python:`from prelude import *


def weight_taken(event):
    pile = []
    total = 0
    for e in event:
        if e > 0:
            pile.append(e)
        elif pile:
            total += pile.pop()
    return total
`,cpp:`long long weightTaken(vector<int>& event) {
    stack<int> pile;
    long long total = 0;
    for (int e : event) {
        if (e > 0) pile.push(e);
        else if (!pile.empty()) {
            total += pile.top();
            pile.pop();
        }
    }
    return total;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WeightTaken(int[] event_) {
        Stack<int> pile = new Stack<int>();
        long total = 0;
        foreach (int e in event_) {
            if (e > 0) pile.Push(e);
            else if (pile.Count > 0) total += pile.Pop();
        }
        return total;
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

long long weightTaken(int* event, int eventSize) {
    List pile = {0};
    long long total = 0;
    for (int i = 0; i < eventSize; i++) {
        int e = event[i];
        if (e > 0) list_add(&pile, e);
        else if (pile.last > 0) total += pile.data[--pile.last];
    }
    return total;
}
`}},n1172:{question:"A guard walks through a museum with rooms inside rooms. A small letter means that the guard goes into the room with this letter, for example `a`. The capital letter, `A`, means that the guard leaves it. The guard can only leave the room that they entered **last** and have not left yet.\nReturn the position of the first letter that is wrong. If no letter is wrong, return -1. It is fine if the guard is still inside some rooms at the end.",limits:`- 1 to 100,000 letters from a to z and from A to Z`,note:`The guard goes into a, then b, and leaves b. Then they go into c. Now they can only leave c, but the text says A. This is position 4.`,hints:[`Which room can the guard leave at each moment?`,`Keep the open rooms in a stack. The top is the only room that can be left.`,`There are two kinds of mistakes: the wrong letter, or no open room at all.`],solution:`Walk through the text with a stack of open rooms. Push each small letter. For a capital letter, the stack must not be empty, and its top must be the same letter. If not, return this position. If the walk ends without a mistake, return -1. Time O(n), memory O(n).`,tests:{sig:`int firstMistake(String walk)`,tests:[[[`abBcA`],`4`],[[`aAb`],`-1`],[[`bbB`],`-1`],[[`cCcCc`],`-1`],[[`bBbBcCc`],`-1`],[[`acccCaAc`],`-1`],[[`bacCcCaAab`],`-1`],[[`aAcAaAbAaAbb`],`3`],[[`bBcCcaACcCabcA`],`13`],[[`caAcCCabaccCAacA`],`12`],[[`cAaAabaAbBBaAaccab`],`1`]],seed:172,speed:`99999`},answers:{java:`import java.util.*;

class Solution {
    static int firstMistake(String walk) {
        int[] open = new int[walk.length()];
        int count = 0;
        for (int i = 0; i < walk.length(); i++) {
            char c = walk.charAt(i);
            if (c >= 'a') {
                open[count] = c - 'a';
                count++;
            } else {
                if (count == 0 || open[count - 1] != c - 'A') return i;
                count--;
            }
        }
        return -1;
    }
}
`,pseudo:`function firstMistake(walk)
    open = new array of length(walk) times 0
    count = 0
    for i from 0 to length(walk) - 1
        c = walk[i]
        if c >= 'a'
            open[count] = c - 'a'
            count = count + 1
        else
            if count == 0 or open[count - 1] != c - 'A'
                return i
            count = count - 1
    return -1`,python:`from prelude import *


def first_mistake(walk):
    open_ = [0] * len(walk)
    count = 0
    for i in range(len(walk)):
        c = walk[i]
        if c >= "a":
            open_[count] = ord(c) - ord("a")
            count += 1
        else:
            if count == 0 or open_[count - 1] != ord(c) - ord("A"):
                return i
            count -= 1
    return -1
`,cpp:`int firstMistake(string walk) {
    vector<int> open((int) walk.size());
    int count = 0;
    for (int i = 0; i < (int) walk.size(); i++) {
        char c = walk[i];
        if (c >= 'a') {
            open[count] = c - 'a';
            count++;
        } else {
            if (count == 0 || open[count - 1] != c - 'A') return i;
            count--;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstMistake(string walk) {
        int[] open = new int[walk.Length];
        int count = 0;
        for (int i = 0; i < walk.Length; i++) {
            char c = walk[i];
            if (c >= 'a') {
                open[count] = c - 'a';
                count++;
            } else {
                if (count == 0 || open[count - 1] != c - 'A') return i;
                count--;
            }
        }
        return -1;
    }
}
`,c:`int firstMistake(char* walk) {
    int* open = calloc((int) strlen(walk), sizeof(int));
    int count = 0;
    for (int i = 0; i < (int) strlen(walk); i++) {
        char c = walk[i];
        if (c >= 'a') {
            open[count] = c - 'a';
            count++;
        } else {
            if (count == 0 || open[count - 1] != c - 'A') return i;
            count--;
        }
    }
    return -1;
}
`}},n1173:{question:`A worker has one pile of boxes. If \`event[i]\` is larger than 0, a box with this weight is put on top. If it is 0, the top box is taken away. The pile is never empty when a box is taken away.
After **each** event, the worker writes down the difference between the heaviest and the lightest box on the pile. For an empty pile that is 0.
Return the list of these numbers.`,limits:`- 1 to 100,000 events, weights from 1 to 1,000,000,000`,note:`After 4: 0. After 9: 9 - 4 = 5. After 2: 9 - 2 = 7. Now the 2 goes away: 5 again. The 9 goes away: 0. After 6: 6 - 4 = 2.`,hints:[`Looking through the whole pile after each event is too slow.`,`When a box goes away, the pile is exactly as it was before this box came.`,`So write three things on each box: its weight, and the heaviest and the lightest weight from the bottom up to this box.`],solution:`Save the maximum and the minimum together with each box: the maximum of the pile up to this box, and the minimum. A new box compares only with the values on the old top. When a box is taken away, the old top still has the right values, because nothing below it has changed. So each answer takes one step. Time O(n), memory O(n).`,tests:{sig:`int[] differences(int[] event)`,tests:[[[[4,9,2,0,0,6]],`[0,5,7,5,0,2]`],[[[3,0]],`[0,0]`],[[[2]],`[0]`],[[[2,3,0]],`[0,1,0]`],[[[4,3,0,0,4]],`[0,1,0,0,0]`],[[[4,0,4,3,4,1]],`[0,0,0,1,1,3]`],[[[6,4,2,4,1,2,4,2]],`[0,2,4,4,5,5,5,5]`],[[[8,3,0,0,7,4,7,1,6,1]],`[0,5,0,0,0,3,3,6,6,6]`],[[[2,0,4,0,1,1,4,4,0,8,8,0]],`[0,0,0,0,0,0,3,3,3,7,7,7]`],[[[5,3,6,3,0,0,5,6,5,4,3,4,0,0]],`[0,2,3,3,3,2,2,3,3,3,3,3,3,3]`],[[[12,6,0,5,8,0,0,0,12,9,1,0,5,0,8,8]],`[0,6,0,7,7,7,0,0,0,3,11,3,7,3,4,4]`]],seed:173,speed:`#999993:27e2f986`},answers:{java:`import java.util.*;

class Solution {
    static int[] differences(int[] event) {
        int n = event.length;
        int[] heavy = new int[n];
        int[] light = new int[n];
        int[] result = new int[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (event[i] == 0) {
                count--;
            } else {
                heavy[count] = event[i];
                light[count] = event[i];
                if (count > 0) {
                    heavy[count] = Math.max(event[i], heavy[count - 1]);
                    light[count] = Math.min(event[i], light[count - 1]);
                }
                count++;
            }
            if (count > 0) result[i] = heavy[count - 1] - light[count - 1];
        }
        return result;
    }
}
`,pseudo:`function differences(event)
    n = length(event)
    heavy = new array of n times 0
    light = new array of n times 0
    result = new array of n times 0
    count = 0
    for i from 0 to n - 1
        if event[i] == 0
            count = count - 1
        else
            heavy[count] = event[i]
            light[count] = event[i]
            if count > 0
                heavy[count] = max(event[i], heavy[count - 1])
                light[count] = min(event[i], light[count - 1])
            count = count + 1
        if count > 0
            result[i] = heavy[count - 1] - light[count - 1]
    return result`,python:`from prelude import *


def differences(event):
    n = len(event)
    heavy = [0] * n
    light = [0] * n
    result = [0] * n
    count = 0
    for i in range(n):
        if event[i] == 0:
            count -= 1
        else:
            heavy[count] = event[i]
            light[count] = event[i]
            if count > 0:
                heavy[count] = max(event[i], heavy[count - 1])
                light[count] = min(event[i], light[count - 1])
            count += 1
        if count > 0:
            result[i] = heavy[count - 1] - light[count - 1]
    return result
`,cpp:`vector<int> differences(vector<int>& event) {
    int n = (int) event.size();
    vector<int> heavy(n);
    vector<int> light(n);
    vector<int> result(n);
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (event[i] == 0) {
            count--;
        } else {
            heavy[count] = event[i];
            light[count] = event[i];
            if (count > 0) {
                heavy[count] = max(event[i], heavy[count - 1]);
                light[count] = min(event[i], light[count - 1]);
            }
            count++;
        }
        if (count > 0) result[i] = heavy[count - 1] - light[count - 1];
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] Differences(int[] event_) {
        int n = event_.Length;
        int[] heavy = new int[n];
        int[] light = new int[n];
        int[] result = new int[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (event_[i] == 0) {
                count--;
            } else {
                heavy[count] = event_[i];
                light[count] = event_[i];
                if (count > 0) {
                    heavy[count] = Math.Max(event_[i], heavy[count - 1]);
                    light[count] = Math.Min(event_[i], light[count - 1]);
                }
                count++;
            }
            if (count > 0) result[i] = heavy[count - 1] - light[count - 1];
        }
        return result;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int* differences(int* event, int eventSize, int* returnSize) {
    int n = eventSize;
    int* heavy = calloc(n, sizeof(int));
    int* light = calloc(n, sizeof(int));
    int* result = calloc(n, sizeof(int));
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (event[i] == 0) {
            count--;
        } else {
            heavy[count] = event[i];
            light[count] = event[i];
            if (count > 0) {
                heavy[count] = max(event[i], heavy[count - 1]);
                light[count] = min(event[i], light[count - 1]);
            }
            count++;
        }
        if (count > 0) result[i] = heavy[count - 1] - light[count - 1];
    }
    *returnSize = n;
    return result;
}
`}},n1174:{question:"A gift is written as a text. A digit from 1 to 9 is a thing with this value. `(` opens a box and `)` closes it. Boxes can be inside boxes.\nIn **each** box sits a thief. When the box is closed, the thief steals the thing with the smallest value that lies directly in this box. An inner box counts as one thing, and its value is what is left in it. An empty box has the value 0.\nReturn the value of everything that is left. Things outside all boxes are safe.",limits:`- 1 to 100,000 characters
- each box that is opened is closed later`,note:`In the inner box, the 4 is stolen, and 8 is left. The outer box then has 5, 2 and 8. The 2 is stolen, and 13 is left. With the 3 outside, that is 16.`,hints:[`Which box must be finished first: the outer one or the inner one?`,`The box that was opened last. So the open boxes form a stack.`,`What must you know about an open box to answer in one step when it is closed? The sum of its things, and the smallest one.`],solution:`Keep two numbers for each open box: the sum of its things, and its smallest thing. A digit is added to the top box. When a box is closed, its value is the sum minus the smallest thing, or 0 if it is empty. Take it from the stack, and add this value as one thing to the box below. The place outside all boxes is the bottom of the stack, and nothing is stolen there. Time O(n), memory O(n).`,tests:{sig:`int valueLeft(String gift)`,tests:[[[`3(52(48))`],`16`],[[`(7)(12)`],`2`],[[`494()`],`17`],[[`((2844))`],`0`],[[`849323()`],`29`],[[`68(5)4312`],`24`],[[`91((()9)1())`],`20`],[[`6519474496292`],`68`],[[`9((7(1))2)97952`],`48`],[[`38(8142()2(()))87`],`43`],[[`17()6(4(58(((9842(()))))))`],`27`]],seed:174,speed:`39220`},answers:{java:`import java.util.*;

class Solution {
    static int valueLeft(String gift) {
        int n = gift.length();
        int[] sum = new int[n + 1];
        int[] least = new int[n + 1];
        int depth = 0;
        least[0] = 1000000000;
        for (int i = 0; i < n; i++) {
            char c = gift.charAt(i);
            if (c == '(') {
                depth++;
                sum[depth] = 0;
                least[depth] = 1000000000;
            } else {
                int value = c - '0';
                if (c == ')') {
                    value = 0;
                    if (least[depth] < 1000000000) value = sum[depth] - least[depth];
                    depth--;
                }
                sum[depth] += value;
                least[depth] = Math.min(least[depth], value);
            }
        }
        return sum[0];
    }
}
`,pseudo:`function valueLeft(gift)
    n = length(gift)
    sum = new array of n + 1 times 0
    least = new array of n + 1 times 0
    depth = 0
    least[0] = 1000000000
    for i from 0 to n - 1
        c = gift[i]
        if c == '('
            depth = depth + 1
            sum[depth] = 0
            least[depth] = 1000000000
        else
            value = c - '0'
            if c == ')'
                value = 0
                if least[depth] < 1000000000
                    value = sum[depth] - least[depth]
                depth = depth - 1
            sum[depth] = sum[depth] + value
            least[depth] = min(least[depth], value)
    return sum[0]`,python:`from prelude import *


def value_left(gift):
    n = len(gift)
    total = [0] * (n + 1)
    least = [0] * (n + 1)
    depth = 0
    least[0] = 1000000000
    for i in range(n):
        c = gift[i]
        if c == "(":
            depth += 1
            total[depth] = 0
            least[depth] = 1000000000
        else:
            value = ord(c) - ord("0")
            if c == ")":
                value = 0
                if least[depth] < 1000000000:
                    value = total[depth] - least[depth]
                depth -= 1
            total[depth] += value
            least[depth] = min(least[depth], value)
    return total[0]
`,cpp:`int valueLeft(string gift) {
    int n = (int) gift.size();
    vector<int> sum(n + 1);
    vector<int> least(n + 1);
    int depth = 0;
    least[0] = 1000000000;
    for (int i = 0; i < n; i++) {
        char c = gift[i];
        if (c == '(') {
            depth++;
            sum[depth] = 0;
            least[depth] = 1000000000;
        } else {
            int value = c - '0';
            if (c == ')') {
                value = 0;
                if (least[depth] < 1000000000) value = sum[depth] - least[depth];
                depth--;
            }
            sum[depth] += value;
            least[depth] = min(least[depth], value);
        }
    }
    return sum[0];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int ValueLeft(string gift) {
        int n = gift.Length;
        int[] sum = new int[n + 1];
        int[] least = new int[n + 1];
        int depth = 0;
        least[0] = 1000000000;
        for (int i = 0; i < n; i++) {
            char c = gift[i];
            if (c == '(') {
                depth++;
                sum[depth] = 0;
                least[depth] = 1000000000;
            } else {
                int value = c - '0';
                if (c == ')') {
                    value = 0;
                    if (least[depth] < 1000000000) value = sum[depth] - least[depth];
                    depth--;
                }
                sum[depth] += value;
                least[depth] = Math.Min(least[depth], value);
            }
        }
        return sum[0];
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int valueLeft(char* gift) {
    int n = (int) strlen(gift);
    int* sum = calloc(n + 1, sizeof(int));
    int* least = calloc(n + 1, sizeof(int));
    int depth = 0;
    least[0] = 1000000000;
    for (int i = 0; i < n; i++) {
        char c = gift[i];
        if (c == '(') {
            depth++;
            sum[depth] = 0;
            least[depth] = 1000000000;
        } else {
            int value = c - '0';
            if (c == ')') {
                value = 0;
                if (least[depth] < 1000000000) value = sum[depth] - least[depth];
                depth--;
            }
            sum[depth] += value;
            least[depth] = min(least[depth], value);
        }
    }
    return sum[0];
}
`}}};export{e as default};