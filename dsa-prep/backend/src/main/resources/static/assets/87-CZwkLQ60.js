var e={n1871:{question:"You have several kinds of sweets, and `sweets[i]` is the number of pieces of kind i. You want to fill bags for a party. All bags must have exactly the same content, and nothing may be left over.\nReturn how many different numbers of bags are possible.",limits:`- 1 to 100,000 kinds, 1 <= sweets[i] <= 1,000,000,000`,note:`You can fill 1, 2, 3 or 6 bags. With 6 bags, each one has 2, 3 and 5 pieces. In the second example, only one big bag is possible.`,hints:[`When is it possible to fill b bags with 12 pieces of one kind?`,`b must divide every number in the list. What is the largest number that does this?`,`Every other possible number divides this largest one. So count its divisors, and go only up to the square root.`],solution:`With b bags, each kind must be divisible by b. So we look for all common divisors of the list. The largest one is the gcd. All other common divisors are exactly the divisors of the gcd. So first find the gcd of the whole list: begin with the first number, and take the gcd with each next one. Then count the divisors of the gcd. They come in pairs: if d divides g, then g / d divides it too. So we go only up to the square root. If both partners are equal, we count only one. Time O(n + log V + √V) for values up to V, and memory O(1).`,tests:{sig:`int waysToPack(int[] sweets)`,tests:[[[[12,18,30]],`4`],[[[7,5]],`1`],[[[6]],`4`],[[[20,16,24,24]],`3`],[[[80,32,80,96]],`5`],[[[12,24,30,18,6]],`4`],[[[64,32,64,32]],`6`],[[[48,80]],`5`],[[[16,64]],`5`],[[[24,72,12,12,48]],`6`],[[[12]],`6`]],seed:871,speed:`16`},answers:{java:`import java.util.*;

class Solution {
    static int waysToPack(int[] sweets) {
        int g = 0;
        for (int s : sweets) g = gcd(g, s);
        int ways = 0, d = 1;
        while (d <= g / d) {
            if (g % d == 0) {
                ways++;
                if (d != g / d) ways++;
            }
            d++;
        }
        return ways;
    }
    static int gcd(int a, int b) {
        while (b != 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
}
`,pseudo:`function waysToPack(sweets)
    g = 0
    for each s in sweets
        g = gcd(g, s)
    ways = 0
    d = 1
    while d <= floor(g / d)
        if g % d == 0
            ways = ways + 1
            if d != floor(g / d)
                ways = ways + 1
        d = d + 1
    return ways

function gcd(a, b)
    while b != 0
        rest = a % b
        a = b
        b = rest
    return a`,python:`from prelude import *


def ways_to_pack(sweets):
    g = 0
    for s in sweets:
        g = gcd(g, s)
    ways = 0
    d = 1
    while d <= (g // d):
        if g % d == 0:
            ways += 1
            if d != (g // d):
                ways += 1
        d += 1
    return ways


def gcd(a, b):
    while b != 0:
        rest = a % b
        a = b
        b = rest
    return a
`,cpp:`int gcd(int a, int b) {
    while (b != 0) {
        int rest = a % b;
        a = b;
        b = rest;
    }
    return a;
}

int waysToPack(vector<int>& sweets) {
    int g = 0;
    for (int s : sweets) g = gcd(g, s);
    int ways = 0, d = 1;
    while (d <= g / d) {
        if (g % d == 0) {
            ways++;
            if (d != g / d) ways++;
        }
        d++;
    }
    return ways;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToPack(int[] sweets) {
        int g = 0;
        foreach (int s in sweets) g = Gcd(g, s);
        int ways = 0, d = 1;
        while (d <= g / d) {
            if (g % d == 0) {
                ways++;
                if (d != g / d) ways++;
            }
            d++;
        }
        return ways;
    }

    static int Gcd(int a, int b) {
        while (b != 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
}
`,c:`static int gcd(int a, int b) {
    while (b != 0) {
        int rest = a % b;
        a = b;
        b = rest;
    }
    return a;
}

int waysToPack(int* sweets, int sweetsSize) {
    int g = 0;
    for (int i = 0; i < sweetsSize; i++) {
        int s = sweets[i];
        g = gcd(g, s);
    }
    int ways = 0, d = 1;
    while (d <= g / d) {
        if (g % d == 0) {
            ways++;
            if (d != g / d) ways++;
        }
        d++;
    }
    return ways;
}
`}},n1872:{question:"A machine shows the number `x`. Every minute, it multiplies its number by `a` and then adds `b`. If the result is 1,000,007 or more, it shows only the rest after dividing by 1,000,007.\nReturn the number that it shows after `n` minutes.",limits:`- 0 <= x, a, b < 1,000,007
- 0 <= n <= 1,000,000,000`,note:`1 becomes 2 × 1 + 3 = 5, then 13, then 29.`,hints:[`A billion single steps are too many. How does fast power avoid this?`,`Do two minutes at once: a × (a × x + b) + b. This is again "multiply by something, then add something".`,`So you can double the step: 1, 2, 4, 8 minutes and so on. Use only the steps that you need for n.`],solution:`One minute is the rule "times a, plus b". Two minutes are a × (a × x + b) + b = a² × x + (a × b + b). So two minutes are a rule of the same kind, with the new numbers a² and a × b + b. In this way, we double the step again and again: 1, 2, 4, 8 minutes. As with fast power, we look at n in bits. If a bit is 1, we put this step behind the result so far. All steps are the same rule, repeated, so their order is not important. After each multiplication, take the rest. Use long numbers, because a product can have 12 digits. Time O(log n), memory O(1).`,tests:{sig:`int afterMinutes(int x, int a, int b, int n)`,tests:[[[1,2,3,3],`29`],[[5,1,1,0],`5`],[[0,5,8,1],`8`],[[5,0,5,5],`5`],[[1,3,9,9],`108252`],[[4,9,0,18],`626515`],[[0,1,0,18],`0`],[[0,0,1,24],`1`],[[7,9,6,33],`839559`],[[4,3,8,7],`17492`],[[0,7,2,6],`39216`]],seed:872,speed:`34305`},answers:{java:`import java.util.*;

class Solution {
    static int afterMinutes(int x, int a, int b, int n) {
        long mod = 1000007, value = x, times = a, plus = b;
        int rest = n;
        while (rest > 0) {
            if (rest % 2 == 1) value = (value * times + plus) % mod;
            plus = (times * plus + plus) % mod;
            times = times * times % mod;
            rest = rest / 2;
        }
        return (int) value;
    }
}
`,pseudo:`function afterMinutes(x, a, b, n)
    mod = 1000007
    value = x
    times = a
    plus = b
    rest = n
    while rest > 0
        if rest % 2 == 1
            value = (value * times + plus) % mod
        plus = (times * plus + plus) % mod
        times = times * times % mod
        rest = floor(rest / 2)
    return value`,python:`from prelude import *


def after_minutes(x, a, b, n):
    mod = 1000007
    value = x
    times = a
    plus = b
    rest = n
    while rest > 0:
        if rest % 2 == 1:
            value = (value * times + plus) % mod
        plus = (times * plus + plus) % mod
        times = times * times % mod
        rest = rest // 2
    return value
`,cpp:`int afterMinutes(int x, int a, int b, int n) {
    long long mod = 1000007, value = x, times = a, plus = b;
    int rest = n;
    while (rest > 0) {
        if (rest % 2 == 1) value = (value * times + plus) % mod;
        plus = (times * plus + plus) % mod;
        times = times * times % mod;
        rest = rest / 2;
    }
    return (int) value;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int AfterMinutes(int x, int a, int b, int n) {
        long mod = 1000007, value = x, times = a, plus = b;
        int rest = n;
        while (rest > 0) {
            if (rest % 2 == 1) value = (value * times + plus) % mod;
            plus = (times * plus + plus) % mod;
            times = times * times % mod;
            rest = rest / 2;
        }
        return (int) value;
    }
}
`,c:`int afterMinutes(int x, int a, int b, int n) {
    long long mod = 1000007, value = x, times = a, plus = b;
    int rest = n;
    while (rest > 0) {
        if (rest % 2 == 1) value = (value * times + plus) % mod;
        plus = (times * plus + plus) % mod;
        times = times * times % mod;
        rest = rest / 2;
    }
    return (int) value;
}
`}},n1873:{question:"In a long hall are lamps with the numbers 1 to `n`. All lamps are off. Then helpers come, and each one has a different prime number. For each prime number p up to n, there is one helper. The helper with number p presses the button of the lamps p, 2p, 3p and so on. Each press turns a lamp on or off.\nReturn the number of lamps that are on at the end.",limits:`- 1 <= n <= 1,000,000`,note:`Lamp 6 is pressed by 2 and by 3, so it is off again. Lamp 10 is pressed by 2 and by 5. Lamp 1 is never pressed. The other 7 lamps are on.`,hints:[`You could look for the prime factors of each lamp. But there is a way without dividing.`,`The helpers do exactly what a sieve does: go to p, 2p, 3p and so on.`,`How do you know that a number p is prime? No smaller helper has pressed its lamp.`],solution:`This is the sieve for prime numbers, told as a story. Keep a counter for each lamp: how often was it pressed? Go through the numbers from 2 to n. If the counter of p is still 0, no smaller prime number divides p, so p is a prime number. Then its helper presses all lamps p, 2p, 3p and so on. At the end, count the lamps with an odd counter. The steps are n/2 + n/3 + n/5 and so on. This sum grows very slowly: O(n log log n). For a million, it is about 3 million steps. The memory is O(n).`,tests:{sig:`int lampsOn(int n)`,tests:[[[10],`7`],[[1],`0`],[[6],`4`],[[14],`9`],[[21],`12`],[[25],`14`],[[34],`19`],[[43],`23`],[[50],`25`],[[58],`26`],[[67],`32`]],seed:873,speed:`500954`},answers:{java:`import java.util.*;

class Solution {
    static int lampsOn(int n) {
        int[] presses = new int[n + 1];
        int lit = 0;
        for (int p = 2; p <= n; p++) {
            if (presses[p] == 0) {
                for (int lamp = p; lamp <= n; lamp += p) presses[lamp]++;
            }
            if (presses[p] % 2 == 1) lit++;
        }
        return lit;
    }
}
`,pseudo:`function lampsOn(n)
    presses = new array of n + 1 times 0
    lit = 0
    for p from 2 to n
        if presses[p] == 0
            lamp = p
            while lamp <= n
                presses[lamp] = presses[lamp] + 1
                lamp = lamp + p
        if presses[p] % 2 == 1
            lit = lit + 1
    return lit`,python:`from prelude import *


def lamps_on(n):
    presses = [0] * (n + 1)
    lit = 0
    for p in range(2, n + 1):
        if presses[p] == 0:
            lamp = p
            while lamp <= n:
                presses[lamp] += 1
                lamp += p
        if presses[p] % 2 == 1:
            lit += 1
    return lit
`,cpp:`int lampsOn(int n) {
    vector<int> presses(n + 1);
    int lit = 0;
    for (int p = 2; p <= n; p++) {
        if (presses[p] == 0) {
            for (int lamp = p; lamp <= n; lamp += p) presses[lamp]++;
        }
        if (presses[p] % 2 == 1) lit++;
    }
    return lit;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LampsOn(int n) {
        int[] presses = new int[n + 1];
        int lit = 0;
        for (int p = 2; p <= n; p++) {
            if (presses[p] == 0) {
                for (int lamp = p; lamp <= n; lamp += p) presses[lamp]++;
            }
            if (presses[p] % 2 == 1) lit++;
        }
        return lit;
    }
}
`,c:`int lampsOn(int n) {
    int* presses = calloc(n + 1, sizeof(int));
    int lit = 0;
    for (int p = 2; p <= n; p++) {
        if (presses[p] == 0) {
            for (int lamp = p; lamp <= n; lamp += p) presses[lamp]++;
        }
        if (presses[p] % 2 == 1) lit++;
    }
    return lit;
}
`}},n1874:{question:"In a tower hang several bells. Bell i rings every `every[i]` seconds. At second 0, they all ring together. The people want to hear all bells together again as early as possible. For this, they may take away exactly one bell.\nReturn the first second after 0 in which all the other bells ring together, if you take away the best bell.",limits:`- 2 to 100,000 bells, 1 <= every[i] <= 1,000,000
- With all bells, the first common second is less than 1,000,000,000,000,000`,note:`Without the bell with 9, the bells with 4 and 6 ring together at second 12. Without the 4 it is 18, and without the 6 it is 36.`,hints:[`When do two bells ring together? At the smallest common multiple: a / gcd(a, b) × b.`,`For each bell, you need the common multiple of all others. Computing it new each time is too slow.`,`The others are the bells on the left and the bells on the right. Prepare the common multiple from the left and from the right, as with prefix sums.`],solution:`Bells with the times a and b ring together at their least common multiple, the lcm. It is a / gcd(a, b) × b. Divide first, and then multiply, so that the numbers stay small. If we take away bell i, we need the lcm of all bells on its left and all bells on its right. So we prepare a list: after[i] is the lcm of the bells from i to the end. Then we go from left to right and keep the lcm of all bells before i. For each i, the answer is the lcm of these two numbers. Remember the smallest one. The numbers are large, so use long. Time O(n log V) for values up to V, and memory O(n).`,tests:{sig:`long withoutOneBell(int[] every)`,tests:[[[[4,6,9]],`12`],[[[5,5]],`5`],[[[3,16]],`3`],[[[14,20,2,15,6]],`60`],[[[2,6,1]],`2`],[[[20,5,4]],`20`],[[[18,11]],`11`],[[[10,13,4,12,13]],`156`],[[[11,20,17,5]],`220`],[[[1,4]],`1`],[[[3,3,1]],`3`]],seed:874,speed:`367567200`},answers:{java:`import java.util.*;

class Solution {
    static long withoutOneBell(int[] every) {
        int n = every.length;
        long[] after = new long[n + 1];
        after[n] = 1;
        for (int i = n - 1; i >= 0; i--) after[i] = lcm(after[i + 1], every[i]);
        long before = 1, best = after[0];
        for (int i = 0; i < n; i++) {
            long others = lcm(before, after[i + 1]);
            best = Math.min(best, others);
            before = lcm(before, every[i]);
        }
        return best;
    }
    static long lcm(long a, long b) {
        long x = a, y = b;
        while (y != 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        return a / x * b;
    }
}
`,pseudo:`function withoutOneBell(every)
    n = length(every)
    after = new array of n + 1 times 0
    after[n] = 1
    for i from n - 1 down to 0
        after[i] = lcm(after[i + 1], every[i])
    before = 1
    best = after[0]
    for i from 0 to n - 1
        others = lcm(before, after[i + 1])
        best = min(best, others)
        before = lcm(before, every[i])
    return best

function lcm(a, b)
    x = a
    y = b
    while y != 0
        rest = x % y
        x = y
        y = rest
    return floor(a / x) * b`,python:`from prelude import *


def without_one_bell(every):
    n = len(every)
    after = [0] * (n + 1)
    after[n] = 1
    for i in range(n - 1, -1, -1):
        after[i] = lcm(after[i + 1], every[i])
    before = 1
    best = after[0]
    for i in range(n):
        others = lcm(before, after[i + 1])
        best = min(best, others)
        before = lcm(before, every[i])
    return best


def lcm(a, b):
    x = a
    y = b
    while y != 0:
        rest = x % y
        x = y
        y = rest
    return (a // x) * b
`,cpp:`long long lcm(long long a, long long b) {
    long long x = a, y = b;
    while (y != 0) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    return a / x * b;
}

long long withoutOneBell(vector<int>& every) {
    int n = (int) every.size();
    vector<long long> after(n + 1);
    after[n] = 1;
    for (int i = n - 1; i >= 0; i--) after[i] = lcm(after[i + 1], every[i]);
    long long before = 1, best = after[0];
    for (int i = 0; i < n; i++) {
        long long others = lcm(before, after[i + 1]);
        best = min(best, others);
        before = lcm(before, every[i]);
    }
    return best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long WithoutOneBell(int[] every) {
        int n = every.Length;
        long[] after = new long[n + 1];
        after[n] = 1;
        for (int i = n - 1; i >= 0; i--) after[i] = Lcm(after[i + 1], every[i]);
        long before = 1, best = after[0];
        for (int i = 0; i < n; i++) {
            long others = Lcm(before, after[i + 1]);
            best = Math.Min(best, others);
            before = Lcm(before, every[i]);
        }
        return best;
    }

    static long Lcm(long a, long b) {
        long x = a, y = b;
        while (y != 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        return a / x * b;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static long long lcm(long long a, long long b) {
    long long x = a, y = b;
    while (y != 0) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    return a / x * b;
}

long long withoutOneBell(int* every, int everySize) {
    int n = everySize;
    long long* after = calloc(n + 1, sizeof(long long));
    after[n] = 1;
    for (int i = n - 1; i >= 0; i--) after[i] = lcm(after[i + 1], every[i]);
    long long before = 1, best = after[0];
    for (int i = 0; i < n; i++) {
        long long others = lcm(before, after[i + 1]);
        best = min(best, others);
        before = lcm(before, every[i]);
    }
    return best;
}
`}}};export{e as default};