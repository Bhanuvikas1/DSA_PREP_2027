var e={n1721:{question:"In a small country, there are only the coins in the list `coins`, and everybody has as many of each as they like. The machine in the station gives no money back. So a price is good only if you can pay it exactly.\nReturn how many of the prices 1, 2, 3 and so on up to `top` are good.",limits:`- 1 to 100 different coins, 1 <= coins[i] <= 10,000
- 1 <= top <= 50,000`,note:`The good prices are 4, 7, 8, 11, 12, 14 and 15. For example, 15 is 4 + 4 + 7.`,hints:[`Take a good price. What is left if you take away the last coin?`,`Again a good price, or 0. So go from small prices to large ones.`,`Make a list with true or false for each price. A price is good if "price minus one of the coins" is good. The price 0 is good.`],solution:`Each good price ends with some last coin. Without this coin, the rest is a good price too, or 0. So make a list good, with good[0] = true. Go through the prices from 1 to top. For each price, try each coin: if the price minus the coin is good, this price is good too, and you can stop trying. Count the good ones. With c coins, the time is O(top × c), and the memory is O(top).`,tests:{sig:`int goodPrices(int[] coins, int top)`,tests:[[[[4,7],15],`7`],[[[3],2],`0`],[[[5,6,2],10],`8`],[[[9],16],`1`],[[[6],18],`3`],[[[5,3],24],`20`],[[[7,9,3],10],`5`],[[[9,3],13],`4`],[[[7,4,3],25],`22`],[[[6,5,9],24],`17`],[[[3,8,9],22],`15`]],seed:721,speed:`45236`},answers:{java:`import java.util.*;

class Solution {
    static int goodPrices(int[] coins, int top) {
        boolean[] good = new boolean[top + 1];
        good[0] = true;
        int count = 0;
        for (int price = 1; price <= top; price++) {
            for (int coin : coins) {
                if (coin <= price && good[price - coin]) {
                    good[price] = true;
                    count++;
                    break;
                }
            }
        }
        return count;
    }
}
`,pseudo:`function goodPrices(coins, top)
    good = new array of top + 1 times false
    good[0] = true
    count = 0
    for price from 1 to top
        for each coin in coins
            if coin <= price and good[price - coin]
                good[price] = true
                count = count + 1
                break
    return count`,python:`from prelude import *


def good_prices(coins, top):
    good = [False] * (top + 1)
    good[0] = True
    count = 0
    for price in range(1, top + 1):
        for coin in coins:
            if coin <= price and good[price - coin]:
                good[price] = True
                count += 1
                break
    return count
`,cpp:`int goodPrices(vector<int>& coins, int top) {
    vector<bool> good(top + 1);
    good[0] = true;
    int count = 0;
    for (int price = 1; price <= top; price++) {
        for (int coin : coins) {
            if (coin <= price && good[price - coin]) {
                good[price] = true;
                count++;
                break;
            }
        }
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int GoodPrices(int[] coins, int top) {
        bool[] good = new bool[top + 1];
        good[0] = true;
        int count = 0;
        for (int price = 1; price <= top; price++) {
            foreach (int coin in coins) {
                if (coin <= price && good[price - coin]) {
                    good[price] = true;
                    count++;
                    break;
                }
            }
        }
        return count;
    }
}
`,c:`int goodPrices(int* coins, int coinsSize, int top) {
    bool* good = calloc(top + 1, sizeof(bool));
    good[0] = true;
    int count = 0;
    for (int price = 1; price <= top; price++) {
        for (int i = 0; i < coinsSize; i++) {
            int coin = coins[i];
            if (coin <= price && good[price - coin]) {
                good[price] = true;
                count++;
                break;
            }
        }
    }
    return count;
}
`}},n1722:{question:"A baker needs at least `eggs` eggs. The shop sells boxes: a box of kind i holds `size[i]` eggs and costs `price[i]`. The baker can buy as many boxes of each kind as they like, and it doesn’t matter if some eggs are left over.\nReturn the lowest price.",limits:`- 1 to 100 kinds of boxes, 1 <= size[i] <= 1,000, 1 <= price[i] <= 1,000
- 1 <= eggs <= 20,000`,note:`Four boxes of 6 hold 24 eggs and cost 20. Two boxes of 6 and one of 10 hold 22 eggs and cost 18. That is the lowest price.`,hints:[`Think of the last box that you buy. How many eggs do you still need without it?`,`If a box holds more eggs than you need, 0 eggs are left to buy, and not a number below 0.`,`Let best(x) be the lowest price for at least x eggs. Try each box as the last one.`],solution:`Let best(x) be the lowest price for at least x eggs, with best(0) = 0. One of the boxes is the last one. If it holds s eggs, the other boxes must hold at least x - s eggs. If this is below 0, nothing more is needed, so use 0. So best(x) is the smallest value of price[i] + best(max(0, x - size[i])) over all kinds of boxes. Go from x = 1 up to the number of eggs. With k kinds, the time is O(eggs × k), and the memory is O(eggs).`,tests:{sig:`int lowestPrice(int[] size, int[] price, int eggs)`,tests:[[[[6,10,4],[5,8,4],21],`18`],[[[12],[9],5],`9`],[[[7,3],[4,4],14],`8`],[[[9,7,2],[10,6,5],2],`5`],[[[1],[1],22],`22`],[[[7,1,1,7],[1,4,1,7],10],`2`],[[[4,6,7,2],[2,9,4,1],8],`4`],[[[1],[1],7],`7`],[[[4,4,7,3],[6,1,7,5],11],`3`],[[[7,3],[6,5],22],`23`],[[[4,8,4],[4,10,3],12],`9`]],seed:722,speed:`2223`},answers:{java:`import java.util.*;

class Solution {
    static int lowestPrice(int[] size, int[] price, int eggs) {
        int[] best = new int[eggs + 1];
        for (int x = 1; x <= eggs; x++) {
            best[x] = 1000000000;
            for (int i = 0; i < size.length; i++) {
                int rest = Math.max(0, x - size[i]);
                best[x] = Math.min(best[x], best[rest] + price[i]);
            }
        }
        return best[eggs];
    }
}
`,pseudo:`function lowestPrice(size, price, eggs)
    best = new array of eggs + 1 times 0
    for x from 1 to eggs
        best[x] = 1000000000
        for i from 0 to length(size) - 1
            rest = max(0, x - size[i])
            best[x] = min(best[x], best[rest] + price[i])
    return best[eggs]`,python:`from prelude import *


def lowest_price(size, price, eggs):
    best = [0] * (eggs + 1)
    for x in range(1, eggs + 1):
        best[x] = 1000000000
        for i in range(len(size)):
            rest = max(0, x - size[i])
            best[x] = min(best[x], best[rest] + price[i])
    return best[eggs]
`,cpp:`int lowestPrice(vector<int>& size, vector<int>& price, int eggs) {
    vector<int> best(eggs + 1);
    for (int x = 1; x <= eggs; x++) {
        best[x] = 1000000000;
        for (int i = 0; i < (int) size.size(); i++) {
            int rest = max(0, x - size[i]);
            best[x] = min(best[x], best[rest] + price[i]);
        }
    }
    return best[eggs];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LowestPrice(int[] size, int[] price, int eggs) {
        int[] best = new int[eggs + 1];
        for (int x = 1; x <= eggs; x++) {
            best[x] = 1000000000;
            for (int i = 0; i < size.Length; i++) {
                int rest = Math.Max(0, x - size[i]);
                best[x] = Math.Min(best[x], best[rest] + price[i]);
            }
        }
        return best[eggs];
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

static long long min(long long a, long long b) { return a < b ? a : b; }

int lowestPrice(int* size, int sizeSize, int* price, int priceSize, int eggs) {
    int* best = calloc(eggs + 1, sizeof(int));
    for (int x = 1; x <= eggs; x++) {
        best[x] = 1000000000;
        for (int i = 0; i < sizeSize; i++) {
            int rest = max(0, x - size[i]);
            best[x] = min(best[x], best[rest] + price[i]);
        }
    }
    return best[eggs];
}
`}},n1723:{question:"In an old telegram, all spaces are missing. You want to cut `text` into words, so that each piece stands in the list `words`. You can use a word several times. Every word costs money, so you want as few words as possible.\nReturn the smallest number of words, or -1 if the text can’t be cut in this way.",limits:`- text has 1 to 5,000 small letters
- 1 to 100 different words with 1 to 20 small letters`,note:`sun + flower + pot has three words, and sunflow + er + pot has three too. But sun + flowerpot has only two.`,hints:[`Look at the end of the text. Which word can be the last one?`,`If a word is at the end, a shorter text is left. That is the same question again.`,`Let best(i) be the smallest number of words for the first i letters. For each i, try all words that end there.`],solution:`Let best(i) be the smallest number of words for the first i letters, with best(0) = 0. For each i, try each word: does the text have this word directly before place i? If yes, the letters before it need best(i - length) words, so this way needs one more. Take the smallest one. If no word fits, best(i) stays "not possible". With n letters, w words and at most L letters in a word, the time is O(n × w × L), and the memory is O(n).`,tests:{sig:`int fewestWords(String text, String[] words)`,tests:[[[`sunflowerpot`,[`sun`,`flower`,`pot`,`sunflow`,`er`,`flowerpot`]],`2`],[[`abcd`,[`ab`,`cde`]],`-1`],[[`baabbabbaba`,[`baa`,`bba`,`aa`]],`-1`],[[`aaaaa`,[`b`,`aa`,`aaa`]],`2`],[[`aabbabbab`,[`ab`,`aab`,`bab`,`aa`]],`3`],[[`babaaabaaaa`,[`aa`,`ba`,`aaa`,`b`,`bb`]],`5`],[[`abaaba`,[`bab`,`bbb`,`aba`,`aa`]],`2`],[[`abaabaabbababb`,[`abb`,`aba`]],`-1`],[[`ab`,[`a`,`bb`,`b`]],`2`],[[`bababab`,[`ab`,`aaa`,`bab`]],`3`],[[`bbbbabbbbbb`,[`bba`,`bb`,`b`]],`5`]],seed:723,speed:`581`},answers:{java:`import java.util.*;

class Solution {
    static int fewestWords(String text, String[] words) {
        int n = text.length(), none = 1000000;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = none;
            for (String word : words) {
                if (endsAt(text, word, i)) {
                    best[i] = Math.min(best[i], best[i - word.length()] + 1);
                }
            }
        }
        return best[n] >= none ? -1 : best[n];
    }

    static boolean endsAt(String text, String word, int end) {
        int start = end - word.length();
        if (start < 0) return false;
        for (int k = 0; k < word.length(); k++) {
            if (text.charAt(start + k) != word.charAt(k)) return false;
        }
        return true;
    }
}
`,pseudo:`function fewestWords(text, words)
    n = length(text)
    none = 1000000
    best = new array of n + 1 times 0
    for i from 1 to n
        best[i] = none
        for each word in words
            if endsAt(text, word, i)
                best[i] = min(best[i], best[i - length(word)] + 1)
    return -1 if best[n] >= none else best[n]

function endsAt(text, word, end)
    start = end - length(word)
    if start < 0
        return false
    for k from 0 to length(word) - 1
        if text[start + k] != word[k]
            return false
    return true`,python:`from prelude import *


def fewest_words(text, words):
    n = len(text)
    None_ = 1000000
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        best[i] = None_
        for word in words:
            if ends_at(text, word, i):
                best[i] = min(best[i], best[i - len(word)] + 1)
    return -1 if best[n] >= None_ else best[n]


def ends_at(text, word, end):
    start = end - len(word)
    if start < 0:
        return False
    for k in range(len(word)):
        if text[start + k] != word[k]:
            return False
    return True
`,cpp:`bool endsAt(const string& text, const string& word, int end) {
    int start = end - (int) word.size();
    if (start < 0) return false;
    for (int k = 0; k < (int) word.size(); k++) {
        if (text[start + k] != word[k]) return false;
    }
    return true;
}

int fewestWords(string text, vector<string>& words) {
    int n = (int) text.size(), none = 1000000;
    vector<int> best(n + 1);
    for (int i = 1; i <= n; i++) {
        best[i] = none;
        for (const string& word : words) {
            if (endsAt(text, word, i)) {
                best[i] = min(best[i], best[i - (int) word.size()] + 1);
            }
        }
    }
    return best[n] >= none ? -1 : best[n];
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestWords(string text, string[] words) {
        int n = text.Length, none = 1000000;
        int[] best = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            best[i] = none;
            foreach (string word in words) {
                if (EndsAt(text, word, i)) {
                    best[i] = Math.Min(best[i], best[i - word.Length] + 1);
                }
            }
        }
        return best[n] >= none ? -1 : best[n];
    }

    static bool EndsAt(string text, string word, int end) {
        int start = end - word.Length;
        if (start < 0) return false;
        for (int k = 0; k < word.Length; k++) {
            if (text[start + k] != word[k]) return false;
        }
        return true;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

static bool endsAt(char* text, char* word, int end) {
    int start = end - (int) strlen(word);
    if (start < 0) return false;
    for (int k = 0; k < (int) strlen(word); k++) {
        if (text[start + k] != word[k]) return false;
    }
    return true;
}

int fewestWords(char* text, char** words, int wordsSize) {
    int n = (int) strlen(text), none = 1000000;
    int* best = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        best[i] = none;
        for (int j = 0; j < wordsSize; j++) {
            char* word = words[j];
            if (endsAt(text, word, i)) {
                best[i] = min(best[i], best[i - (int) strlen(word)] + 1);
            }
        }
    }
    return best[n] >= none ? -1 : best[n];
}
`}},n1724:{question:"You want to pay exactly `amount` in a shop. You and the shop both have as many coins of each kind in `coins` as they like. You can give too much, and then the shop gives you the difference back, also in coins.\nReturn the smallest number of coins that change hands: your coins and the coins that you get back together. If the amount can’t be paid in any way, return -1.",limits:`- 1 to 20 different coins, 1 <= coins[i] <= 50
- 1 <= amount <= 5,000`,note:`Give a 20, and get two times 1 back. That makes 3 coins. Without change, 5 + 5 + 5 + 1 + 1 + 1 needs 6 coins. In the second example, all sums are even, so 7 is not possible.`,hints:[`If you know how much you give, what does the shop give back?`,`Two questions of the same kind: the fewest coins for the sum that you give, and the fewest coins for the change.`,`Compute the fewest coins for each sum once. Then try each possible change. More change than largest coin times largest coin is never useful.`],solution:`Let least(x) be the smallest number of coins with the exact sum x. Compute it for all sums from small to large: try each coin as the last one. Then try each change c: you give amount + c, and the shop gives c back. This needs least(amount + c) + least(c) coins. Take the smallest one, and leave out sums that are not possible. How large can c be? The shop never needs as many coins as the value of your largest coin, because some of them together could be left out on both sides. So c up to 50 × 50 is enough. With k coins, the time is O((amount + 2,500) × k), and the memory is O(amount + 2,500).`,tests:{sig:`int fewestCoins(int[] coins, int amount)`,tests:[[[[1,5,20],18],`3`],[[[4,6],7],`-1`],[[[7,11,10],25],`3`],[[[6],6],`1`],[[[13,3],20],`4`],[[[12,9],19],`-1`],[[[8],9],`-1`],[[[8],27],`-1`],[[[5,4],28],`6`],[[[13,7],13],`1`],[[[14,4,11],29],`3`]],seed:724,speed:`109`},answers:{java:`import java.util.*;

class Solution {
    static int fewestCoins(int[] coins, int amount) {
        int change = 2500, none = 1000000;
        int[] least = new int[amount + change + 1];
        for (int x = 1; x <= amount + change; x++) {
            least[x] = none;
            for (int coin : coins) {
                if (coin <= x) least[x] = Math.min(least[x], least[x - coin] + 1);
            }
        }
        int best = none;
        for (int c = 0; c <= change; c++) best = Math.min(best, least[amount + c] + least[c]);
        return best >= none ? -1 : best;
    }
}
`,pseudo:`function fewestCoins(coins, amount)
    change = 2500
    none = 1000000
    least = new array of amount + change + 1 times 0
    for x from 1 to amount + change
        least[x] = none
        for each coin in coins
            if coin <= x
                least[x] = min(least[x], least[x - coin] + 1)
    best = none
    for c from 0 to change
        best = min(best, least[amount + c] + least[c])
    return -1 if best >= none else best`,python:`from prelude import *


def fewest_coins(coins, amount):
    change = 2500
    None_ = 1000000
    least = [0] * (amount + change + 1)
    for x in range(1, amount + change + 1):
        least[x] = None_
        for coin in coins:
            if coin <= x:
                least[x] = min(least[x], least[x - coin] + 1)
    best = None_
    for c in range(change + 1):
        best = min(best, least[amount + c] + least[c])
    return -1 if best >= None_ else best
`,cpp:`int fewestCoins(vector<int>& coins, int amount) {
    int change = 2500, none = 1000000;
    vector<int> least(amount + change + 1);
    for (int x = 1; x <= amount + change; x++) {
        least[x] = none;
        for (int coin : coins) {
            if (coin <= x) least[x] = min(least[x], least[x - coin] + 1);
        }
    }
    int best = none;
    for (int c = 0; c <= change; c++) best = min(best, least[amount + c] + least[c]);
    return best >= none ? -1 : best;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestCoins(int[] coins, int amount) {
        int change = 2500, none = 1000000;
        int[] least = new int[amount + change + 1];
        for (int x = 1; x <= amount + change; x++) {
            least[x] = none;
            foreach (int coin in coins) {
                if (coin <= x) least[x] = Math.Min(least[x], least[x - coin] + 1);
            }
        }
        int best = none;
        for (int c = 0; c <= change; c++) best = Math.Min(best, least[amount + c] + least[c]);
        return best >= none ? -1 : best;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int fewestCoins(int* coins, int coinsSize, int amount) {
    int change = 2500, none = 1000000;
    int* least = calloc(amount + change + 1, sizeof(int));
    for (int x = 1; x <= amount + change; x++) {
        least[x] = none;
        for (int i = 0; i < coinsSize; i++) {
            int coin = coins[i];
            if (coin <= x) least[x] = min(least[x], least[x - coin] + 1);
        }
    }
    int best = none;
    for (int c = 0; c <= change; c++) best = min(best, least[amount + c] + least[c]);
    return best >= none ? -1 : best;
}
`}}};export{e as default};