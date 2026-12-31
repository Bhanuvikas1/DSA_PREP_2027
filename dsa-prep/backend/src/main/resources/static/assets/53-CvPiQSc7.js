var e={n1531:{question:"You look for a present in a small shop. Thing i costs `price[i]`, and each thing is there only once. You can buy any number of things, also none, as long as they cost at most `budget` together.\nReturn in how many ways you can choose. Two things with the same price are still different things.",limits:`- 1 to 18 things, 1 <= price[i] <= 1,000
- 0 <= budget <= 20,000`,note:`Nothing, 3, 5, 4, 3 + 5 and 3 + 4 are possible. 5 + 4 and all three are too much. So there are 6 ways.`,hints:[`For each thing there are only two possibilities. Which ones?`,`Write a function that looks at thing i and knows how much money is left.`,`The answer for thing i is: the ways without it, plus the ways with it, if there is enough money.`],solution:`For each thing there is one question: take it or leave it? Write a function with two values: which thing is next, and how much money is left. If no thing is left, you have found one way, so return 1. If not, count the ways without this thing. If the money is enough, add the ways with it, and there you have less money. If the money is not enough, this branch is never opened, which saves a lot of work. Time O(2ⁿ), memory O(n) for the calls that are open at the same time.`,tests:{sig:`int waysToBuy(int[] price, int budget)`,tests:[[[[3,5,4],8],`6`],[[[6],2],`1`],[[[2],5],`2`],[[[1,1,3],8],`8`],[[[4,1,2,2,1],11],`32`],[[[1,5,5,3,3,5],6],`13`],[[[4,5,2,1,4,2,2,2],9],`96`],[[[5,5,1,3,4,5,7,1,8,8],15],`180`],[[[2,10,9,5,7,5,4,4,9,7,3,9],29],`1075`],[[[9,6,10,7,5,10,1,2,7,8,2,5],30],`1319`],[[[3,15,14,9,8,2,2,3,11,6,4,11],19],`208`]],seed:531,speed:`174824`},answers:{java:`import java.util.*;

class Solution {
    static int waysToBuy(int[] price, int budget) {
        return ways(price, 0, budget);
    }
    static int ways(int[] price, int i, int left) {
        if (i == price.length) return 1;
        int total = ways(price, i + 1, left);
        if (price[i] <= left) total += ways(price, i + 1, left - price[i]);
        return total;
    }
}
`,pseudo:`function waysToBuy(price, budget)
    return ways(price, 0, budget)

function ways(price, i, left)
    if i == length(price)
        return 1
    total = ways(price, i + 1, left)
    if price[i] <= left
        total = total + ways(price, i + 1, left - price[i])
    return total`,python:`from prelude import *


def ways_to_buy(price, budget):
    return ways(price, 0, budget)


def ways(price, i, left):
    if i == len(price):
        return 1
    total = ways(price, i + 1, left)
    if price[i] <= left:
        total += ways(price, i + 1, left - price[i])
    return total
`,cpp:`int ways(vector<int>& price, int i, int left) {
    if (i == (int) price.size()) return 1;
    int total = ways(price, i + 1, left);
    if (price[i] <= left) total += ways(price, i + 1, left - price[i]);
    return total;
}

int waysToBuy(vector<int>& price, int budget) {
    return ways(price, 0, budget);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToBuy(int[] price, int budget) {
        return Ways(price, 0, budget);
    }

    static int Ways(int[] price, int i, int left) {
        if (i == price.Length) return 1;
        int total = Ways(price, i + 1, left);
        if (price[i] <= left) total += Ways(price, i + 1, left - price[i]);
        return total;
    }
}
`,c:`static int ways(int* price, int priceSize, int i, int left) {
    if (i == priceSize) return 1;
    int total = ways(price, priceSize, i + 1, left);
    if (price[i] <= left) total += ways(price, priceSize, i + 1, left - price[i]);
    return total;
}

int waysToBuy(int* price, int priceSize, int budget) {
    return ways(price, priceSize, 0, budget);
}
`}},n1532:{question:"A cyclist goes along a road with many hills. Hill i has `metres[i]` metres to climb. For each hill, the cyclist decides: climb it, or take the flat road around it. After a hill that was climbed, the very next hill is never climbed, because the legs need a rest.\nReturn in how many ways the cyclist can climb exactly `goal` metres.",limits:`- 1 to 24 hills, 1 <= metres[i] <= 1,000
- 1 <= goal <= 12,000`,note:`Two ways climb 7 metres: 3 + 4 on the hills 0 and 2, and 4 + 3 on the hills 2 and 4. The sum 3 + 1 + 3 is 7 too, but hill 4 comes directly after hill 3.`,hints:[`It is the question "take it or leave it?" again. What is different after you take one?`,`If you take hill i, the next question is about hill i + 2.`,`If more metres are climbed than the goal, you can stop at once. Be careful at the end of the list: i can be one too large.`],solution:`Write a function that looks at hill i and knows how many metres are still missing. If nothing is missing, one way is found: all other hills are left out. If there are no hills any more, this was no way. If not, count the ways without this hill, and go on with hill i + 1. If the hill is not too high, add the ways with it, and go on with hill i + 2. So the rule about the rest is not checked, it is built into the step. There are far fewer than 2ⁿ ways, about 1.6ⁿ. Memory O(n) for the open calls.`,tests:{sig:`int waysToClimb(int[] metres, int goal)`,tests:[[[[3,2,4,1,3],7],`2`],[[[5,5],10],`0`],[[[2],8],`0`],[[[3,3,3],12],`0`],[[[3,2,1,4,3],9],`0`],[[[2,5,2,5,2,1],3],`2`],[[[2,6,2,5,4,2,6,2],5],`1`],[[[3,4,4,1,5,2,5,5,3,1],11],`10`],[[[1,1,3,3,4,5,6,4,3,3,2,3],7],`28`],[[[5,5,1,3,6,6,3,1,3,3,1,5,3,5],7],`28`],[[[6,4,5,4,1,6,6,4,4,6,6,1,3,5,1,4],12],`83`]],seed:532,speed:`1633`},answers:{java:`import java.util.*;

class Solution {
    static int waysToClimb(int[] metres, int goal) {
        return ways(metres, 0, goal);
    }
    static int ways(int[] metres, int i, int left) {
        if (left == 0) return 1;
        if (i >= metres.length) return 0;
        int total = ways(metres, i + 1, left);
        if (metres[i] <= left) total += ways(metres, i + 2, left - metres[i]);
        return total;
    }
}
`,pseudo:`function waysToClimb(metres, goal)
    return ways(metres, 0, goal)

function ways(metres, i, left)
    if left == 0
        return 1
    if i >= length(metres)
        return 0
    total = ways(metres, i + 1, left)
    if metres[i] <= left
        total = total + ways(metres, i + 2, left - metres[i])
    return total`,python:`from prelude import *


def ways_to_climb(metres, goal):
    return ways(metres, 0, goal)


def ways(metres, i, left):
    if left == 0:
        return 1
    if i >= len(metres):
        return 0
    total = ways(metres, i + 1, left)
    if metres[i] <= left:
        total += ways(metres, i + 2, left - metres[i])
    return total
`,cpp:`int ways(vector<int>& metres, int i, int left) {
    if (left == 0) return 1;
    if (i >= (int) metres.size()) return 0;
    int total = ways(metres, i + 1, left);
    if (metres[i] <= left) total += ways(metres, i + 2, left - metres[i]);
    return total;
}

int waysToClimb(vector<int>& metres, int goal) {
    return ways(metres, 0, goal);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int WaysToClimb(int[] metres, int goal) {
        return Ways(metres, 0, goal);
    }

    static int Ways(int[] metres, int i, int left) {
        if (left == 0) return 1;
        if (i >= metres.Length) return 0;
        int total = Ways(metres, i + 1, left);
        if (metres[i] <= left) total += Ways(metres, i + 2, left - metres[i]);
        return total;
    }
}
`,c:`static int ways(int* metres, int metresSize, int i, int left) {
    if (left == 0) return 1;
    if (i >= metresSize) return 0;
    int total = ways(metres, metresSize, i + 1, left);
    if (metres[i] <= left) total += ways(metres, metresSize, i + 2, left - metres[i]);
    return total;
}

int waysToClimb(int* metres, int metresSize, int goal) {
    return ways(metres, metresSize, 0, goal);
}
`}},n1533:{question:"A ship needs a crew. Each letter from `a` to `z` stands for one skill. `people[i]` is a word with all the skills of person i, and `need` is a word with all the skills that the ship needs.\nReturn the smallest number of people who have all needed skills together, or -1 if this is not possible.",limits:`- 1 to 16 people, each has 1 to 10 different skills
- need has 1 to 26 different letters`,note:`The third and the first person, or the third and the fourth, have all four skills together. One person alone does not.`,hints:[`For each person: take them or leave them? With 16 people, there are 65,536 crews.`,`Remember which skills the crew has so far. When do you know that you are done?`,`A set of letters fits into one number: one bit for each letter. Then two sets are put together with "or".`],solution:`For each person, there are two possibilities: take them or leave them. The function knows which person is next and which skills the crew has. If all needed skills are there, no more people are needed, so return 0. If there are no people left, this crew is not possible, so return a very large number. If not, take the smaller one of two answers: without this person, or 1 plus the answer with this person. The skills are stored as bits of one number, so putting two sets together is one step. Always taking the person with the most new skills is faster, but it can be wrong. Time O(2ⁿ), memory O(n).`,tests:{sig:`int smallestCrew(String[] people, String need)`,tests:[[[[`ab`,`c`,`bcd`,`ad`],`abcd`],`2`],[[[`xy`],`xz`],`-1`],[[[`d`],`cf`],`-1`],[[[`edf`,`dg`,`fb`],`eb`],`2`],[[[`d`,`af`,`db`,`b`,`ef`],`afdbc`],`-1`],[[[`f`,`fga`,`agb`,`c`,`c`,`dcg`],`fcea`],`-1`],[[[`d`,`dea`,`bg`,`ba`,`de`,`af`,`f`,`bgd`],`bagedf`],`3`],[[[`gb`,`cd`,`g`,`f`,`a`,`cb`,`ecb`,`g`,`agd`,`dgb`],`gefdb`],`3`],[[[`e`,`bf`,`cf`,`db`,`ebd`,`gc`,`gca`,`f`,`be`,`fd`],`bgead`],`2`],[[[`f`,`cbf`,`ga`,`bda`,`dc`,`gde`,`e`,`f`,`bc`,`bag`],`cfebda`],`3`],[[[`cgb`,`bc`,`cf`,`eb`,`gcd`,`dca`,`a`,`d`,`ab`,`cfg`],`cafeb`],`3`]],seed:533,speed:`6`},answers:{java:`import java.util.*;

class Solution {
    static int smallestCrew(String[] people, String need) {
        int n = people.length;
        int[] skills = new int[n];
        for (int i = 0; i < n; i++) skills[i] = bits(people[i]);
        int goal = bits(need);
        int best = fewest(skills, 0, 0, goal);
        return best > n ? -1 : best;
    }
    static int bits(String word) {
        int all = 0;
        for (int i = 0; i < word.length(); i++) {
            int skill = 1 << (word.charAt(i) - 'a');
            all = all | skill;
        }
        return all;
    }
    static int fewest(int[] skills, int i, int have, int goal) {
        if ((have & goal) == goal) return 0;
        if (i == skills.length) return 100;
        int skip = fewest(skills, i + 1, have, goal);
        int take = 1 + fewest(skills, i + 1, have | skills[i], goal);
        return Math.min(skip, take);
    }
}
`,pseudo:`function smallestCrew(people, need)
    n = length(people)
    skills = new array of n times 0
    for i from 0 to n - 1
        skills[i] = bits(people[i])
    goal = bits(need)
    best = fewest(skills, 0, 0, goal)
    return -1 if best > n else best

function bits(word)
    all = 0
    for i from 0 to length(word) - 1
        skill = 2^(word[i] - 'a')
        all = all OR skill
    return all

function fewest(skills, i, have, goal)
    if (have AND goal) == goal
        return 0
    if i == length(skills)
        return 100
    skip = fewest(skills, i + 1, have, goal)
    take = 1 + fewest(skills, i + 1, have OR skills[i], goal)
    return min(skip, take)`,python:`from prelude import *


def smallest_crew(people, need):
    n = len(people)
    skills = [0] * n
    for i in range(n):
        skills[i] = bits(people[i])
    goal = bits(need)
    best = fewest(skills, 0, 0, goal)
    return -1 if best > n else best


def bits(word):
    all_ = 0
    for i in range(len(word)):
        skill = 2**(ord(word[i]) - ord("a"))
        all_ = all_ | skill
    return all_


def fewest(skills, i, have, goal):
    if (have & goal) == goal:
        return 0
    if i == len(skills):
        return 100
    skip = fewest(skills, i + 1, have, goal)
    take = 1 + fewest(skills, i + 1, have | skills[i], goal)
    return min(skip, take)
`,cpp:`int bits(const string& word) {
    int all = 0;
    for (int i = 0; i < (int) word.size(); i++) {
        int skill = 1 << (word[i] - 'a');
        all = all | skill;
    }
    return all;
}

int fewest(vector<int>& skills, int i, int have, int goal) {
    if ((have & goal) == goal) return 0;
    if (i == (int) skills.size()) return 100;
    int skip = fewest(skills, i + 1, have, goal);
    int take = 1 + fewest(skills, i + 1, have | skills[i], goal);
    return min(skip, take);
}

int smallestCrew(vector<string>& people, string need) {
    int n = (int) people.size();
    vector<int> skills(n);
    for (int i = 0; i < n; i++) skills[i] = bits(people[i]);
    int goal = bits(need);
    int best = fewest(skills, 0, 0, goal);
    return best > n ? -1 : best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int SmallestCrew(string[] people, string need) {
        int n = people.Length;
        int[] skills = new int[n];
        for (int i = 0; i < n; i++) skills[i] = Bits(people[i]);
        int goal = Bits(need);
        int best = Fewest(skills, 0, 0, goal);
        return best > n ? -1 : best;
    }

    static int Bits(string word) {
        int all = 0;
        for (int i = 0; i < word.Length; i++) {
            int skill = 1 << (word[i] - 'a');
            all = all | skill;
        }
        return all;
    }

    static int Fewest(int[] skills, int i, int have, int goal) {
        if ((have & goal) == goal) return 0;
        if (i == skills.Length) return 100;
        int skip = Fewest(skills, i + 1, have, goal);
        int take = 1 + Fewest(skills, i + 1, have | skills[i], goal);
        return Math.Min(skip, take);
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static int bits(char* word) {
    int all = 0;
    for (int i = 0; i < (int) strlen(word); i++) {
        int skill = 1 << (word[i] - 'a');
        all = all | skill;
    }
    return all;
}

static int fewest(int* skills, int skillsSize, int i, int have, int goal) {
    if ((have & goal) == goal) return 0;
    if (i == skillsSize) return 100;
    int skip = fewest(skills, skillsSize, i + 1, have, goal);
    int take = 1 + fewest(skills, skillsSize, i + 1, have | skills[i], goal);
    return min(skip, take);
}

int smallestCrew(char** people, int peopleSize, char* need) {
    int n = peopleSize;
    int* skills = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) skills[i] = bits(people[i]);
    int goal = bits(need);
    int best = fewest(skills, n, 0, 0, goal);
    return best > n ? -1 : best;
}
`}},n1534:{question:"A long number is written on a wall, given as the text `digits`. You can cross out some digits, but at least one must stay. The digits that stay move together and keep their order. Zeros at the front don’t count, so 007 is 7.\nReturn the largest number that you can get and that can be divided by `k` without a rest. If there is none, return -1.",limits:`- 1 to 16 digits, 1 <= k <= 1,000,000`,note:`Cross out the 3 and the 1, and 56 is left. That is 7 times 8. No larger number works: 5316, 536, 531, 516 and 316 all have a rest.`,hints:[`For each digit: does it stay, or do you cross it out?`,`Build the number on the way: if a digit stays, the new number is the old one times 10, plus the digit.`,`At the end, check two things: did at least one digit stay, and is the rest 0?`],solution:`For each digit there are two possibilities: it stays, or it is crossed out. The function knows which digit is next, the number that was built so far, and how many digits stayed. If a digit stays, the number becomes number * 10 + digit. When all digits are decided, check if at least one stayed and if the number can be divided by k. If yes, return the number, and if not, return -1. Each call returns the larger one of its two branches. The number can have 16 digits, so it needs a long. Time O(2ⁿ), memory O(n).`,tests:{sig:`long largestLeft(String digits, int k)`,tests:[[[`5316`,7],`56`],[[`77`,2],`-1`],[[`6`,9],`-1`],[[`086`,10],`0`],[[`35467`,10],`-1`],[[`717811`,13],`7111`],[[`28358339`,15],`2835`],[[`78499549`,7],`7899549`],[[`94450368`,37],`944536`],[[`89055898`,39],`95589`],[[`38170223`,28],`812`]],seed:534,speed:`52353672393`},answers:{java:`import java.util.*;

class Solution {
    static long largestLeft(String digits, int k) {
        return best(digits, 0, 0, 0, k);
    }
    static long best(String digits, int i, long number, int kept, int k) {
        if (i == digits.length()) return kept > 0 && number % k == 0 ? number : -1;
        long skip = best(digits, i + 1, number, kept, k);
        long take = best(digits, i + 1, number * 10 + (digits.charAt(i) - '0'), kept + 1, k);
        return Math.max(skip, take);
    }
}
`,pseudo:`function largestLeft(digits, k)
    return best(digits, 0, 0, 0, k)

function best(digits, i, number, kept, k)
    if i == length(digits)
        return number if kept > 0 and number % k == 0 else -1
    skip = best(digits, i + 1, number, kept, k)
    take = best(digits, i + 1, number * 10 + digits[i] - '0', kept + 1, k)
    return max(skip, take)`,python:`from prelude import *


def largest_left(digits, k):
    return best(digits, 0, 0, 0, k)


def best(digits, i, number, kept, k):
    if i == len(digits):
        return number if kept > 0 and number % k == 0 else -1
    skip = best(digits, i + 1, number, kept, k)
    take = best(digits, i + 1, number * 10 + ord(digits[i]) - ord("0"), kept + 1, k)
    return max(skip, take)
`,cpp:`long long best(const string& digits, int i, long long number, int kept, int k) {
    if (i == (int) digits.size()) return kept > 0 && number % k == 0 ? number : -1;
    long long skip = best(digits, i + 1, number, kept, k);
    long long take = best(digits, i + 1, number * 10 + (digits[i] - '0'), kept + 1, k);
    return max(skip, take);
}

long long largestLeft(string digits, int k) {
    return best(digits, 0, 0, 0, k);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long LargestLeft(string digits, int k) {
        return Best(digits, 0, 0, 0, k);
    }

    static long Best(string digits, int i, long number, int kept, int k) {
        if (i == digits.Length) return kept > 0 && number % k == 0 ? number : -1;
        long skip = Best(digits, i + 1, number, kept, k);
        long take = Best(digits, i + 1, number * 10 + (digits[i] - '0'), kept + 1, k);
        return Math.Max(skip, take);
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long best(char* digits, int i, long long number, int kept, int k) {
    if (i == (int) strlen(digits)) return kept > 0 && number % k == 0 ? number : -1;
    long long skip = best(digits, i + 1, number, kept, k);
    long long take = best(digits, i + 1, number * 10 + (digits[i] - '0'), kept + 1, k);
    return max(skip, take);
}

long long largestLeft(char* digits, int k) {
    return best(digits, 0, 0, 0, k);
}
`}}};export{e as default};