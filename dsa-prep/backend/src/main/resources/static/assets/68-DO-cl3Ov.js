var e={n1681:{question:"A machine shows a number from 0 to 9999. It has two buttons:\n- The green one adds the largest digit of the number. So 253 becomes 258. If the result is larger than 9999, the button does nothing.\n- The red one takes away 1. At 0, it does nothing.\nReturn the fewest presses that make the number `b` out of the number `a`, or -1 if it is not possible.",limits:`- 0 <= a, b <= 9999`,note:`Green makes 26 out of 18. Red makes 25. Two times green gives 30 and then 33. That makes 4 presses. In the second example, 0 stays 0, because its largest digit is 0.`,hints:[`Think of a map: each number is a place, and each button is a way to another place.`,`You want the fewest steps, and each press counts as one. Which search finds this?`,`Use a queue and a list with the number of presses for each number. Each number is visited only once.`],solution:`Each number is a state, and each button leads to another state. All steps cost the same, so a search in rounds (BFS) finds the fewest presses. Start with a, and keep a list with the presses for each number, where -1 means "not reached". For each number from the queue, compute both next numbers. If one is new, it gets one press more and goes into the queue. There are only 10,000 numbers, so with N numbers the time and the memory are O(N).`,tests:{sig:`int fewestPresses(int a, int b)`,tests:[[[18,33],`4`],[[0,5],`-1`],[[55,26],`29`],[[35,12],`23`],[[31,11],`20`],[[56,33],`23`],[[31,29],`2`],[[54,45],`9`],[[17,34],`4`],[[8,22],`2`],[[28,47],`6`]],seed:681,speed:`1399`},answers:{java:`import java.util.*;

class Solution {
    static int fewestPresses(int a, int b) {
        int[] presses = new int[10000];
        Arrays.fill(presses, -1);
        int[] queue = new int[10000];
        int head = 0, size = 1;
        queue[0] = a;
        presses[a] = 0;
        while (head < size) {
            int now = queue[head++];
            if (now == b) return presses[now];
            int digit = 0;
            for (int x = now; x > 0; x /= 10) digit = Math.max(digit, x % 10);
            int green = now + digit, red = now - 1;
            if (green <= 9999 && presses[green] < 0) {
                presses[green] = presses[now] + 1;
                queue[size++] = green;
            }
            if (red >= 0 && presses[red] < 0) {
                presses[red] = presses[now] + 1;
                queue[size++] = red;
            }
        }
        return -1;
    }
}
`,pseudo:`function fewestPresses(a, b)
    presses = new array of 10000 times -1
    queue = new array of 10000 times 0
    head = 0
    size = 1
    queue[0] = a
    presses[a] = 0
    while head < size
        now = queue[head]
        head = head + 1
        if now == b
            return presses[now]
        digit = 0
        x = now
        while x > 0
            digit = max(digit, x % 10)
            x = floor(x / 10)
        green = now + digit
        red = now - 1
        if green <= 9999 and presses[green] < 0
            presses[green] = presses[now] + 1
            queue[size] = green
            size = size + 1
        if red >= 0 and presses[red] < 0
            presses[red] = presses[now] + 1
            queue[size] = red
            size = size + 1
    return -1`,python:`from prelude import *


def fewest_presses(a, b):
    presses = [-1] * 10000
    queue = [0] * 10000
    head = 0
    size = 1
    queue[0] = a
    presses[a] = 0
    while head < size:
        now = queue[head]
        head += 1
        if now == b:
            return presses[now]
        digit = 0
        x = now
        while x > 0:
            digit = max(digit, x % 10)
            x = x // 10
        green = now + digit
        red = now - 1
        if green <= 9999 and presses[green] < 0:
            presses[green] = presses[now] + 1
            queue[size] = green
            size += 1
        if red >= 0 and presses[red] < 0:
            presses[red] = presses[now] + 1
            queue[size] = red
            size += 1
    return -1
`,cpp:`int fewestPresses(int a, int b) {
    vector<int> presses(10000);
    fill(presses.begin(), presses.end(), -1);
    vector<int> queue(10000);
    int head = 0, size = 1;
    queue[0] = a;
    presses[a] = 0;
    while (head < size) {
        int now = queue[head++];
        if (now == b) return presses[now];
        int digit = 0;
        for (int x = now; x > 0; x /= 10) digit = max(digit, x % 10);
        int green = now + digit, red = now - 1;
        if (green <= 9999 && presses[green] < 0) {
            presses[green] = presses[now] + 1;
            queue[size++] = green;
        }
        if (red >= 0 && presses[red] < 0) {
            presses[red] = presses[now] + 1;
            queue[size++] = red;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestPresses(int a, int b) {
        int[] presses = new int[10000];
        for (int z = 0; z < presses.Length; z++) presses[z] = -1;
        int[] queue = new int[10000];
        int head = 0, size = 1;
        queue[0] = a;
        presses[a] = 0;
        while (head < size) {
            int now = queue[head++];
            if (now == b) return presses[now];
            int digit = 0;
            for (int x = now; x > 0; x /= 10) digit = Math.Max(digit, x % 10);
            int green = now + digit, red = now - 1;
            if (green <= 9999 && presses[green] < 0) {
                presses[green] = presses[now] + 1;
                queue[size++] = green;
            }
            if (red >= 0 && presses[red] < 0) {
                presses[red] = presses[now] + 1;
                queue[size++] = red;
            }
        }
        return -1;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int fewestPresses(int a, int b) {
    int* presses = calloc(10000, sizeof(int));
    for (int i = 0; i < 10000; i++) presses[i] = -1;
    int* queue = calloc(10000, sizeof(int));
    int head = 0, size = 1;
    queue[0] = a;
    presses[a] = 0;
    while (head < size) {
        int now = queue[head++];
        if (now == b) return presses[now];
        int digit = 0;
        for (int x = now; x > 0; x /= 10) digit = max(digit, x % 10);
        int green = now + digit, red = now - 1;
        if (green <= 9999 && presses[green] < 0) {
            presses[green] = presses[now] + 1;
            queue[size++] = green;
        }
        if (red >= 0 && presses[red] < 0) {
            presses[red] = presses[now] + 1;
            queue[size++] = red;
        }
    }
    return -1;
}
`}},n1682:{question:`A room has \`n\` lamps in a row, and all of them are off. On the wall are some switches. Each switch is a text with one letter for each lamp, and it tells you what happens to this lamp when you press the switch:
- "u": the lamp is on after that
- "d": the lamp is off after that
- "x": the lamp changes, from on to off or from off to on
- "s": the lamp stays as it is
Return the fewest presses until all lamps are on at the same time, or -1 if it is not possible. You can press a switch several times.`,limits:`- 1 <= n <= 12, 1 to 20 switches`,note:`Press the second switch: lamps 2 and 3 are on. Then the third one: lamp 1 is on too. In the second example, each switch turns one lamp off, so both are never on.`,hints:[`What describes the room completely? Which lamps are on, and nothing else.`,`With n lamps, there are only 2ⁿ such pictures. Each one can be a number, with one bit for each lamp.`,`Go from picture to picture with a search in rounds. Each switch is one step.`],solution:`The state of the room is the set of lamps that are on. Write it as a number: bit j is 1 if lamp j is on. Then all lamps off is 0, and all lamps on is 2ⁿ - 1. Search in rounds (BFS) from 0. For each state and each switch, build the next state lamp by lamp. If it is new, it gets one press more and goes into the queue. There are only 4,096 states for 12 lamps. With s switches, the time is O(2ⁿ × s × n), and the memory is O(2ⁿ).`,tests:{sig:`int fewestPresses(int n, String[] switches)`,tests:[[[3,[`uds`,`sux`,`xss`]],`2`],[[2,[`ud`,`du`]],`-1`],[[1,[`u`,`s`,`s`]],`1`],[[3,[`sxu`,`xxd`,`sxs`]],`3`],[[5,[`sxuds`,`usdxu`]],`-1`],[[3,[`sxu`,`ddx`]],`-1`],[[5,[`dsxxx`]],`-1`],[[1,[`x`,`d`]],`1`],[[1,[`x`,`x`,`d`,`s`,`u`]],`1`],[[3,[`ssu`,`ssu`,`sxx`]],`-1`],[[5,[`xxuss`]],`-1`]],seed:682,speed:`6`},answers:{java:`import java.util.*;

class Solution {
    static int fewestPresses(int n, String[] switches) {
        int states = 1 << n;
        int[] presses = new int[states];
        Arrays.fill(presses, -1);
        int[] queue = new int[states];
        int head = 0, size = 1;
        presses[0] = 0;
        while (head < size) {
            int now = queue[head++];
            if (now == states - 1) return presses[now];
            for (String s : switches) {
                int next = 0, bit = 1;
                for (int j = 0; j < n; j++) {
                    boolean on = now / bit % 2 == 1;
                    char c = s.charAt(j);
                    if (c == 'u' || (c == 'x' && !on) || (c == 's' && on)) next += bit;
                    bit *= 2;
                }
                if (presses[next] < 0) {
                    presses[next] = presses[now] + 1;
                    queue[size++] = next;
                }
            }
        }
        return -1;
    }
}
`,pseudo:`function fewestPresses(n, switches)
    states = 2^n
    presses = new array of states times -1
    queue = new array of states times 0
    head = 0
    size = 1
    presses[0] = 0
    while head < size
        now = queue[head]
        head = head + 1
        if now == states - 1
            return presses[now]
        for each s in switches
            next = 0
            bit = 1
            for j from 0 to n - 1
                on = floor(now / bit) % 2 == 1
                c = s[j]
                if c == 'u' or c == 'x' and not on or c == 's' and on
                    next = next + bit
                bit = bit * 2
            if presses[next] < 0
                presses[next] = presses[now] + 1
                queue[size] = next
                size = size + 1
    return -1`,python:`from prelude import *


def fewest_presses(n, switches):
    states = 2**n
    presses = [-1] * states
    queue = [0] * states
    head = 0
    size = 1
    presses[0] = 0
    while head < size:
        now = queue[head]
        head += 1
        if now == states - 1:
            return presses[now]
        for s in switches:
            next_ = 0
            bit = 1
            for j in range(n):
                on = (now // bit) % 2 == 1
                c = s[j]
                if c == "u" or c == "x" and not on or c == "s" and on:
                    next_ += bit
                bit *= 2
            if presses[next_] < 0:
                presses[next_] = presses[now] + 1
                queue[size] = next_
                size += 1
    return -1
`,cpp:`int fewestPresses(int n, vector<string>& switches) {
    int states = 1 << n;
    vector<int> presses(states);
    fill(presses.begin(), presses.end(), -1);
    vector<int> queue(states);
    int head = 0, size = 1;
    presses[0] = 0;
    while (head < size) {
        int now = queue[head++];
        if (now == states - 1) return presses[now];
        for (const string& s : switches) {
            int next = 0, bit = 1;
            for (int j = 0; j < n; j++) {
                bool on = now / bit % 2 == 1;
                char c = s[j];
                if (c == 'u' || (c == 'x' && !on) || (c == 's' && on)) next += bit;
                bit *= 2;
            }
            if (presses[next] < 0) {
                presses[next] = presses[now] + 1;
                queue[size++] = next;
            }
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestPresses(int n, string[] switches) {
        int states = 1 << n;
        int[] presses = new int[states];
        for (int z = 0; z < presses.Length; z++) presses[z] = -1;
        int[] queue = new int[states];
        int head = 0, size = 1;
        presses[0] = 0;
        while (head < size) {
            int now = queue[head++];
            if (now == states - 1) return presses[now];
            foreach (string s in switches) {
                int next = 0, bit = 1;
                for (int j = 0; j < n; j++) {
                    bool on = now / bit % 2 == 1;
                    char c = s[j];
                    if (c == 'u' || (c == 'x' && !on) || (c == 's' && on)) next += bit;
                    bit *= 2;
                }
                if (presses[next] < 0) {
                    presses[next] = presses[now] + 1;
                    queue[size++] = next;
                }
            }
        }
        return -1;
    }
}
`,c:`int fewestPresses(int n, char** switches, int switchesSize) {
    int states = 1 << n;
    int* presses = calloc(states, sizeof(int));
    for (int i = 0; i < states; i++) presses[i] = -1;
    int* queue = calloc(states, sizeof(int));
    int head = 0, size = 1;
    presses[0] = 0;
    while (head < size) {
        int now = queue[head++];
        if (now == states - 1) return presses[now];
        for (int i = 0; i < switchesSize; i++) {
            char* s = switches[i];
            int next = 0, bit = 1;
            for (int j = 0; j < n; j++) {
                bool on = now / bit % 2 == 1;
                char c = s[j];
                if (c == 'u' || (c == 'x' && !on) || (c == 's' && on)) next += bit;
                bit *= 2;
            }
            if (presses[next] < 0) {
                presses[next] = presses[now] + 1;
                queue[size++] = next;
            }
        }
    }
    return -1;
}
`}},n1683:{question:"You walk through a dark park, and only your phone gives light. The grid `park` has free fields (0), bushes (1) and fields with a charger (2). Each step up, down, left or right costs 1 percent of the battery. With 0 percent, you can’t make another step. When you come to a charger, the phone is full again. You can use a charger as often as you like.\nYou start in the upper left corner with a full battery of `full` percent. Return the fewest steps to the lower right corner, or -1 if you can’t get there. Arriving with 0 percent is fine. Both corners are free fields.",limits:`- 1 to 30 rows and columns, 1 <= full <= 50`,note:`Both ways have 5 steps. On the upper way, the battery is empty after 4 steps. On the lower way, there is a charger after the first step, and then 4 steps are left. That is just enough.`,hints:[`Is it enough to visit each field only once? No, because you could come back with a fuller battery.`,`What describes your situation completely? The field and the battery.`,`Search in rounds over these pairs. Each pair of field and battery is visited only once.`],solution:`The field alone is not enough, because it makes a difference how full the phone is. So a state is a pair: the field and the battery. Search in rounds (BFS) over these states. A step goes to a neighbour without a bush and makes the battery smaller by 1. On a charger it becomes full. From a state with an empty battery, no step is possible. The first time that you take the last field out of the queue, you have the fewest steps. With F fields, the time and the memory are O(F × full).`,tests:{sig:`int fewestSteps(int[][] park, int full)`,tests:[[[[[0,0,0,0],[2,1,1,0],[0,0,0,0]],4],`5`],[[[[0,0],[0,0]],1],`-1`],[[[[0,0,0,0]],2],`-1`],[[[[0,1,0,0],[0,0,0,2],[2,1,0,2],[0,0,0,0]],5],`6`],[[[[0,0,1,0],[2,0,0,1],[0,0,0,0]],2],`-1`],[[[[0,2,0],[0,2,1],[0,0,0]],4],`4`],[[[[0,0],[1,0],[2,1],[0,0]],1],`-1`],[[[[0,0],[0,0]],2],`2`],[[[[0,0]],2],`1`],[[[[0,2,0],[1,0,0],[1,2,0],[0,2,0]],3],`5`],[[[[0,1,0]],1],`-1`]],seed:683,speed:`58`},answers:{java:`import java.util.*;

class Solution {
    static int fewestSteps(int[][] park, int full) {
        int rows = park.length, cols = park[0].length, levels = full + 1;
        int[] dr = {1, -1, 0, 0};
        int[] dc = {0, 0, 1, -1};
        int[] steps = new int[rows * cols * levels];
        Arrays.fill(steps, -1);
        int[] queue = new int[rows * cols * levels];
        int head = 0, size = 1;
        queue[0] = full;
        steps[full] = 0;
        while (head < size) {
            int state = queue[head++];
            int cell = state / levels, battery = state % levels;
            int r = cell / cols, c = cell % cols;
            if (r == rows - 1 && c == cols - 1) return steps[state];
            if (battery == 0) continue;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (park[y][x] == 1) continue;
                int left = battery - 1;
                if (park[y][x] == 2) left = full;
                int next = (y * cols + x) * levels + left;
                if (steps[next] >= 0) continue;
                steps[next] = steps[state] + 1;
                queue[size++] = next;
            }
        }
        return -1;
    }
}
`,pseudo:`function fewestSteps(park, full)
    rows = length(park)
    cols = length(park[0])
    levels = full + 1
    dr = [1, -1, 0, 0]
    dc = [0, 0, 1, -1]
    steps = new array of rows * cols * levels times -1
    queue = new array of rows * cols * levels times 0
    head = 0
    size = 1
    queue[0] = full
    steps[full] = 0
    while head < size
        state = queue[head]
        head = head + 1
        cell = floor(state / levels)
        battery = state % levels
        r = floor(cell / cols)
        c = cell % cols
        if r == rows - 1 and c == cols - 1
            return steps[state]
        if battery == 0
            continue
        for d from 0 to 3
            y = r + dr[d]
            x = c + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols
                continue
            if park[y][x] == 1
                continue
            left = battery - 1
            if park[y][x] == 2
                left = full
            next = (y * cols + x) * levels + left
            if steps[next] >= 0
                continue
            steps[next] = steps[state] + 1
            queue[size] = next
            size = size + 1
    return -1`,python:`from prelude import *


def fewest_steps(park, full):
    rows = len(park)
    cols = len(park[0])
    levels = full + 1
    dr = [1, -1, 0, 0]
    dc = [0, 0, 1, -1]
    steps = [-1] * (rows * cols * levels)
    queue = [0] * (rows * cols * levels)
    head = 0
    size = 1
    queue[0] = full
    steps[full] = 0
    while head < size:
        state = queue[head]
        head += 1
        cell = state // levels
        battery = state % levels
        r = cell // cols
        c = cell % cols
        if r == rows - 1 and c == cols - 1:
            return steps[state]
        if battery == 0:
            continue
        for d in range(4):
            y = r + dr[d]
            x = c + dc[d]
            if y < 0 or x < 0 or y == rows or x == cols:
                continue
            if park[y][x] == 1:
                continue
            left = battery - 1
            if park[y][x] == 2:
                left = full
            next_ = (y * cols + x) * levels + left
            if steps[next_] >= 0:
                continue
            steps[next_] = steps[state] + 1
            queue[size] = next_
            size += 1
    return -1
`,cpp:`int fewestSteps(vector<vector<int>>& park, int full) {
    int rows = (int) park.size(), cols = (int) park[0].size(), levels = full + 1;
    vector<int> dr = {1, -1, 0, 0};
    vector<int> dc = {0, 0, 1, -1};
    vector<int> steps(rows * cols * levels);
    fill(steps.begin(), steps.end(), -1);
    vector<int> queue(rows * cols * levels);
    int head = 0, size = 1;
    queue[0] = full;
    steps[full] = 0;
    while (head < size) {
        int state = queue[head++];
        int cell = state / levels, battery = state % levels;
        int r = cell / cols, c = cell % cols;
        if (r == rows - 1 && c == cols - 1) return steps[state];
        if (battery == 0) continue;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (park[y][x] == 1) continue;
            int left = battery - 1;
            if (park[y][x] == 2) left = full;
            int next = (y * cols + x) * levels + left;
            if (steps[next] >= 0) continue;
            steps[next] = steps[state] + 1;
            queue[size++] = next;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestSteps(int[][] park, int full) {
        int rows = park.Length, cols = park[0].Length, levels = full + 1;
        int[] dr = {1, -1, 0, 0};
        int[] dc = {0, 0, 1, -1};
        int[] steps = new int[rows * cols * levels];
        for (int z = 0; z < steps.Length; z++) steps[z] = -1;
        int[] queue = new int[rows * cols * levels];
        int head = 0, size = 1;
        queue[0] = full;
        steps[full] = 0;
        while (head < size) {
            int state = queue[head++];
            int cell = state / levels, battery = state % levels;
            int r = cell / cols, c = cell % cols;
            if (r == rows - 1 && c == cols - 1) return steps[state];
            if (battery == 0) continue;
            for (int d = 0; d < 4; d++) {
                int y = r + dr[d], x = c + dc[d];
                if (y < 0 || x < 0 || y == rows || x == cols) continue;
                if (park[y][x] == 1) continue;
                int left = battery - 1;
                if (park[y][x] == 2) left = full;
                int next = (y * cols + x) * levels + left;
                if (steps[next] >= 0) continue;
                steps[next] = steps[state] + 1;
                queue[size++] = next;
            }
        }
        return -1;
    }
}
`,c:`int fewestSteps(int** park, int parkSize, int* parkColSize, int full) {
    int rows = parkSize, cols = parkColSize[0], levels = full + 1;
    int dr[] = {1, -1, 0, 0};
    int dc[] = {0, 0, 1, -1};
    int* steps = calloc(rows * cols * levels, sizeof(int));
    for (int i = 0; i < rows * cols * levels; i++) steps[i] = -1;
    int* queue = calloc(rows * cols * levels, sizeof(int));
    int head = 0, size = 1;
    queue[0] = full;
    steps[full] = 0;
    while (head < size) {
        int state = queue[head++];
        int cell = state / levels, battery = state % levels;
        int r = cell / cols, c = cell % cols;
        if (r == rows - 1 && c == cols - 1) return steps[state];
        if (battery == 0) continue;
        for (int d = 0; d < 4; d++) {
            int y = r + dr[d], x = c + dc[d];
            if (y < 0 || x < 0 || y == rows || x == cols) continue;
            if (park[y][x] == 1) continue;
            int left = battery - 1;
            if (park[y][x] == 2) left = full;
            int next = (y * cols + x) * levels + left;
            if (steps[next] >= 0) continue;
            steps[next] = steps[state] + 1;
            queue[size++] = next;
        }
    }
    return -1;
}
`}},n1684:{question:"A building has `n` rooms, and `doors[i]` = [x, y] connects two rooms. One robot is in room `a`, and another one is in room `b`. In each move, exactly one robot goes through one door into the next room. The two robots must never be in the same room.\nThe robots shall change places: the first one has to be in b, and the second one in a. Return the fewest moves, or -1 if it is not possible.",limits:`- 2 <= n <= 100, 0 to 300 doors, a and b are different`,note:`The second robot goes from 1 to 2. The first one goes from 0 to 1 and then to 3. Now the second one can go from 2 to 1 and to 0, and the first one goes back from 3 to 1. That makes 6 moves. In the second example, there is no place to get out of the way.`,hints:[`If you plan the way of each robot alone, they can run into each other. So think of both together.`,`A situation is a pair: the room of the first robot and the room of the second one. How many pairs are there?`,`Search in rounds over these pairs. In each move, only one of the two rooms changes, and both must be different.`],solution:`Look at both robots together: a state is the pair (room of the first one, room of the second one). There are only n × n such pairs. Search in rounds (BFS) from (a, b) to (b, a). From each pair, let the first robot go to each neighbour room, or the second one. Leave out all pairs with two equal rooms. The first time that you come to (b, a), you have the fewest moves. With m doors, there are O(n × m) steps between the pairs, so the time is O(n² + n × m), and the memory is O(n² + m).`,tests:{sig:`int fewestMoves(int n, int[][] doors, int a, int b)`,tests:[[[4,[[0,1],[1,2],[2,3],[1,3]],0,1],`6`],[[3,[[0,1],[1,2]],0,2],`-1`],[[3,[[0,1],[1,2],[2,0],[2,0]],1,0],`3`],[[5,[[0,1],[1,2],[2,3],[3,4],[2,0]],4,3],`10`],[[5,[[0,1],[1,2],[2,3],[3,4],[1,2],[2,4]],0,1],`10`],[[4,[[0,1],[1,2],[2,3],[2,1]],2,3],`-1`],[[2,[[0,1]],0,1],`-1`],[[6,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,1]],4,3],`5`],[[4,[[0,1],[1,2],[2,3],[2,1],[2,3]],0,3],`-1`],[[7,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]],6,4],`-1`],[[2,[[0,1],[0,1],[1,0]],0,1],`-1`]],seed:684,speed:`108`},answers:{java:`import java.util.*;

class Solution {
    static int fewestMoves(int n, int[][] doors, int a, int b) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        for (int[] d : doors) {
            next.get(d[0]).add(d[1]);
            next.get(d[1]).add(d[0]);
        }
        int[] moves = new int[n * n];
        Arrays.fill(moves, -1);
        int[] queue = new int[n * n];
        int head = 0, size = 1;
        queue[0] = a * n + b;
        moves[a * n + b] = 0;
        while (head < size) {
            int state = queue[head++];
            int first = state / n, second = state % n;
            if (first == b && second == a) return moves[state];
            for (int room : next.get(first)) {
                int after = room * n + second;
                if (room == second || moves[after] >= 0) continue;
                moves[after] = moves[state] + 1;
                queue[size++] = after;
            }
            for (int room : next.get(second)) {
                int after = first * n + room;
                if (room == first || moves[after] >= 0) continue;
                moves[after] = moves[state] + 1;
                queue[size++] = after;
            }
        }
        return -1;
    }
}
`,pseudo:`function fewestMoves(n, doors, a, b)
    next = new list
    repeat n times
        next.add(new list)
    for each d in doors
        next[d[0]].add(d[1])
        next[d[1]].add(d[0])
    moves = new array of n * n times -1
    queue = new array of n * n times 0
    head = 0
    size = 1
    queue[0] = a * n + b
    moves[a * n + b] = 0
    while head < size
        state = queue[head]
        head = head + 1
        first = floor(state / n)
        second = state % n
        if first == b and second == a
            return moves[state]
        for each room in next[first]
            after = room * n + second
            if room == second or moves[after] >= 0
                continue
            moves[after] = moves[state] + 1
            queue[size] = after
            size = size + 1
        for each room in next[second]
            after = first * n + room
            if room == first or moves[after] >= 0
                continue
            moves[after] = moves[state] + 1
            queue[size] = after
            size = size + 1
    return -1`,python:`from prelude import *


def fewest_moves(n, doors, a, b):
    next_ = [[] for _ in range(n)]
    for d in doors:
        next_[d[0]].append(d[1])
        next_[d[1]].append(d[0])
    moves = [-1] * (n * n)
    queue = [0] * (n * n)
    head = 0
    size = 1
    queue[0] = a * n + b
    moves[a * n + b] = 0
    while head < size:
        state = queue[head]
        head += 1
        first = state // n
        second = state % n
        if first == b and second == a:
            return moves[state]
        for room in next_[first]:
            after = room * n + second
            if room == second or moves[after] >= 0:
                continue
            moves[after] = moves[state] + 1
            queue[size] = after
            size += 1
        for room in next_[second]:
            after = first * n + room
            if room == first or moves[after] >= 0:
                continue
            moves[after] = moves[state] + 1
            queue[size] = after
            size += 1
    return -1
`,cpp:`int fewestMoves(int n, vector<vector<int>>& doors, int a, int b) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    for (auto& d : doors) {
        next[d[0]].push_back(d[1]);
        next[d[1]].push_back(d[0]);
    }
    vector<int> moves(n * n);
    fill(moves.begin(), moves.end(), -1);
    vector<int> queue(n * n);
    int head = 0, size = 1;
    queue[0] = a * n + b;
    moves[a * n + b] = 0;
    while (head < size) {
        int state = queue[head++];
        int first = state / n, second = state % n;
        if (first == b && second == a) return moves[state];
        for (int room : next[first]) {
            int after = room * n + second;
            if (room == second || moves[after] >= 0) continue;
            moves[after] = moves[state] + 1;
            queue[size++] = after;
        }
        for (int room : next[second]) {
            int after = first * n + room;
            if (room == first || moves[after] >= 0) continue;
            moves[after] = moves[state] + 1;
            queue[size++] = after;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestMoves(int n, int[][] doors, int a, int b) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        foreach (int[] d in doors) {
            next[d[0]].Add(d[1]);
            next[d[1]].Add(d[0]);
        }
        int[] moves = new int[n * n];
        for (int z = 0; z < moves.Length; z++) moves[z] = -1;
        int[] queue = new int[n * n];
        int head = 0, size = 1;
        queue[0] = a * n + b;
        moves[a * n + b] = 0;
        while (head < size) {
            int state = queue[head++];
            int first = state / n, second = state % n;
            if (first == b && second == a) return moves[state];
            foreach (int room in next[first]) {
                int after = room * n + second;
                if (room == second || moves[after] >= 0) continue;
                moves[after] = moves[state] + 1;
                queue[size++] = after;
            }
            foreach (int room in next[second]) {
                int after = first * n + room;
                if (room == first || moves[after] >= 0) continue;
                moves[after] = moves[state] + 1;
                queue[size++] = after;
            }
        }
        return -1;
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

int fewestMoves(int n, int** doors, int doorsSize, int* doorsColSize, int a, int b) {
    List* next = calloc(n, sizeof(List));
    for (int j = 0; j < doorsSize; j++) {
        int* d = doors[j];
        list_add(&next[d[0]], d[1]);
        list_add(&next[d[1]], d[0]);
    }
    int* moves = calloc(n * n, sizeof(int));
    for (int j = 0; j < n * n; j++) moves[j] = -1;
    int* queue = calloc(n * n, sizeof(int));
    int head = 0, size = 1;
    queue[0] = a * n + b;
    moves[a * n + b] = 0;
    while (head < size) {
        int state = queue[head++];
        int first = state / n, second = state % n;
        if (first == b && second == a) return moves[state];
        for (int j = 0; j < next[first].last; j++) {
            int room = next[first].data[j];
            int after = room * n + second;
            if (room == second || moves[after] >= 0) continue;
            moves[after] = moves[state] + 1;
            queue[size++] = after;
        }
        for (int j = 0; j < next[second].last; j++) {
            int room = next[second].data[j];
            int after = first * n + room;
            if (room == first || moves[after] >= 0) continue;
            moves[after] = moves[state] + 1;
            queue[size++] = after;
        }
    }
    return -1;
}
`}}};export{e as default};