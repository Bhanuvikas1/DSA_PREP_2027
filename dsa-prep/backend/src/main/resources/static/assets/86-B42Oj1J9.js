var e={n1861:{question:`At a fair, n visitors wrote a number from 1 to n on a card. Some numbers were written several times, so other numbers are missing.
Return the length of the longest row of numbers side by side that are all missing. If no number is missing, return 0. You may change the list. Use only a few extra variables.`,limits:`- 1 to 100,000 cards, 1 <= cards[i] <= n`,note:`There are 7 cards. The numbers 2, 3, 5 and 6 are missing. The longest rows are 2, 3 and 5, 6, so the answer is 2.`,hints:[`With a set of all numbers it is easy. But where can you write "seen" without extra memory?`,`The numbers go from 1 to n, and the list has n places. So each number has its own place.`,`Mark the place of each number: make the value there negative. Then the places with a positive value belong to missing numbers.`],solution:`Each number x from 1 to n has its own place x - 1 in the list. Go through the list. For each card, take the value without its sign, and make the value at its place negative. That means "this number was seen". Then go through the list again. A positive value at place i says that i + 1 is missing. Count how many missing numbers stand side by side, and remember the longest row. Time O(n), and only O(1) extra memory, because the marks are in the list itself.`,tests:{sig:`int longestGap(int[] cards)`,tests:[[[[4,1,4,1,7,4,1]],`2`],[[[2,1]],`0`],[[[1,1]],`1`],[[[1,1,3,4]],`1`],[[[3,5,5,4,4,3]],`2`],[[[2,7,3,1,3,7,3]],`3`],[[[9,3,7,1,3,9,4,8,2]],`2`],[[[9,1,8,6,2,9,9,11,4,2,1]],`1`],[[[6,4,6,12,6,5,13,7,8,3,7,5,8]],`3`],[[[6,12,6,2,3,11,8,7,6,2,10,15,10,11,9]],`2`],[[[9,1,1,13,8,14,5,7,11,11,6,7,10,10,11,5,8]],`3`]],seed:861,speed:`11`},answers:{java:`import java.util.*;

class Solution {
    static int longestGap(int[] cards) {
        for (int i = 0; i < cards.length; i++) {
            int home = Math.abs(cards[i]) - 1;
            if (cards[home] > 0) cards[home] = -cards[home];
        }
        int longest = 0, row = 0;
        for (int i = 0; i < cards.length; i++) {
            if (cards[i] > 0) row++;
            else row = 0;
            longest = Math.max(longest, row);
        }
        return longest;
    }
}
`,pseudo:`function longestGap(cards)
    for i from 0 to length(cards) - 1
        home = abs(cards[i]) - 1
        if cards[home] > 0
            cards[home] = -cards[home]
    longest = 0
    row = 0
    for i from 0 to length(cards) - 1
        if cards[i] > 0
            row = row + 1
        else
            row = 0
        longest = max(longest, row)
    return longest`,python:`from prelude import *


def longest_gap(cards):
    for i in range(len(cards)):
        home = abs(cards[i]) - 1
        if cards[home] > 0:
            cards[home] = -cards[home]
    longest = 0
    row = 0
    for i in range(len(cards)):
        if cards[i] > 0:
            row += 1
        else:
            row = 0
        longest = max(longest, row)
    return longest
`,cpp:`int longestGap(vector<int>& cards) {
    for (int i = 0; i < (int) cards.size(); i++) {
        int home = abs(cards[i]) - 1;
        if (cards[home] > 0) cards[home] = -cards[home];
    }
    int longest = 0, row = 0;
    for (int i = 0; i < (int) cards.size(); i++) {
        if (cards[i] > 0) row++;
        else row = 0;
        longest = max(longest, row);
    }
    return longest;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int LongestGap(int[] cards) {
        for (int i = 0; i < cards.Length; i++) {
            int home = Math.Abs(cards[i]) - 1;
            if (cards[home] > 0) cards[home] = -cards[home];
        }
        int longest = 0, row = 0;
        for (int i = 0; i < cards.Length; i++) {
            if (cards[i] > 0) row++;
            else row = 0;
            longest = Math.Max(longest, row);
        }
        return longest;
    }
}
`,c:`static long long max(long long a, long long b) { return a > b ? a : b; }

int longestGap(int* cards, int cardsSize) {
    for (int i = 0; i < cardsSize; i++) {
        int home = abs(cards[i]) - 1;
        if (cards[home] > 0) cards[home] = -cards[home];
    }
    int longest = 0, row = 0;
    for (int i = 0; i < cardsSize; i++) {
        if (cards[i] > 0) row++;
        else row = 0;
        longest = max(longest, row);
    }
    return longest;
}
`}},n1862:{question:"In a club with n members, everybody votes for one member. The members have the numbers 1 to n. The list `votes` has all n votes.\nReturn the member with the most votes. If several members have the most votes, return the one with the smallest number. You may change the list, but use only a few extra variables.",limits:`- 1 to 40,000 votes, 1 <= votes[i] <= n`,note:`The members 3 and 5 have two votes each. The smaller number is 3.`,hints:[`A minus sign can only say "seen" or "not seen". Here you need a counter.`,`One number can carry two messages, as in 3 weeks and 4 days = 25 days. How do you get both back?`,`For each vote for x, add n + 1 at the place of x. The old value is the rest after dividing by n + 1, and the counter is the whole part.`],solution:`We put two messages into one number. Take m = n + 1, which is larger than each vote. For a vote for member x, add m to the value at place x - 1. The old vote at this place is not lost: it is the rest after dividing by m. The number of votes is the whole part of the division. So first go through all votes, always read value % m, and add m at the right place. Then find the largest value / m. With "larger", and not "larger or equal", the smallest member stays. The largest value is about n × n, and for 40,000 this fits into a normal number. Time O(n), extra memory O(1).`,tests:{sig:`int winner(int[] votes)`,tests:[[[[2,5,3,5,3]],`3`],[[[1]],`1`],[[[2,1]],`1`],[[[3,1,4,1]],`1`],[[[3,1,5,4,1,5]],`1`],[[[4,4,4,5,6,2,1]],`4`],[[[4,4,5,2,3,1,5,4,4]],`4`],[[[2,2,1,3,2,1,1,2,2,3,1]],`2`],[[[7,3,4,1,4,7,1,2,3,1,3,2,6]],`1`],[[[5,5,2,3,6,3,1,4,6,4,1,2,2,5,3]],`2`],[[[2,4,2,5,2,5,4,1,5,4,2,3,5,5,5,5,1]],`5`]],seed:862,speed:`4186`},answers:{java:`import java.util.*;

class Solution {
    static int winner(int[] votes) {
        int n = votes.length, m = n + 1;
        for (int i = 0; i < n; i++) {
            int home = votes[i] % m - 1;
            votes[home] += m;
        }
        int best = 0;
        for (int i = 1; i < n; i++) {
            if (votes[i] / m > votes[best] / m) best = i;
        }
        return best + 1;
    }
}
`,pseudo:`function winner(votes)
    n = length(votes)
    m = n + 1
    for i from 0 to n - 1
        home = votes[i] % m - 1
        votes[home] = votes[home] + m
    best = 0
    for i from 1 to n - 1
        if floor(votes[i] / m) > floor(votes[best] / m)
            best = i
    return best + 1`,python:`from prelude import *


def winner(votes):
    n = len(votes)
    m = n + 1
    for i in range(n):
        home = votes[i] % m - 1
        votes[home] += m
    best = 0
    for i in range(1, n):
        if (votes[i] // m) > (votes[best] // m):
            best = i
    return best + 1
`,cpp:`int winner(vector<int>& votes) {
    int n = (int) votes.size(), m = n + 1;
    for (int i = 0; i < n; i++) {
        int home = votes[i] % m - 1;
        votes[home] += m;
    }
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (votes[i] / m > votes[best] / m) best = i;
    }
    return best + 1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Winner(int[] votes) {
        int n = votes.Length, m = n + 1;
        for (int i = 0; i < n; i++) {
            int home = votes[i] % m - 1;
            votes[home] += m;
        }
        int best = 0;
        for (int i = 1; i < n; i++) {
            if (votes[i] / m > votes[best] / m) best = i;
        }
        return best + 1;
    }
}
`,c:`int winner(int* votes, int votesSize) {
    int n = votesSize, m = n + 1;
    for (int i = 0; i < n; i++) {
        int home = votes[i] % m - 1;
        votes[home] += m;
    }
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (votes[i] / m > votes[best] / m) best = i;
    }
    return best + 1;
}
`}},n1863:{question:"Children sit in a room, and they have the numbers 0, 1, 2 and so on. Child 0 has a book. Each child always gives the book to the same other child: child i gives it to child `next[i]`. This goes on for ever.\nReturn the first child who gets the book for the second time. Child 0 has it at the beginning, and this counts as the first time. You must not change the list, and use only a few extra variables.",limits:`- 2 to 100,000 children
- 0 <= next[i] < number of children, and next[i] is never i`,note:`The book goes 0, 2, 4, 1, 2. So child 2 gets it again first. Child 3 never gets it.`,hints:[`The list is a road map: from each place, exactly one arrow leads away. How does the way of the book look?`,`After some steps, it goes in a circle for ever. The answer is the place where the circle begins.`,`Let one finger walk one step at a time, and another finger two steps. They meet inside the circle. What happens if you then begin again at 0?`],solution:`Read the list as a map of arrows: from i to next[i]. The book walks along the arrows. There are only n children, so at some time it comes to a child for the second time, and from there it goes in a circle. We look for the entrance of this circle. Use two fingers. The slow one takes one step, and the fast one takes two steps, until they meet inside the circle. Then put one finger back to child 0. Now both take one step at a time. They meet exactly at the entrance. The reason: when they met, the fast finger had walked one or more full circles more than the slow one. So the way from 0 to the entrance is as long as the way from the meeting point to the entrance, apart from full circles. Time O(n), memory O(1).`,tests:{sig:`int firstAgain(int[] next)`,tests:[[[[2,2,4,0,1]],`2`],[[[1,0]],`0`],[[[2,2,1]],`2`],[[[2,2,4,1,0]],`0`],[[[1,4,1,6,2,4,4]],`1`],[[[3,5,7,0,5,3,4,6]],`0`],[[[5,9,8,4,1,9,9,5,7,3]],`9`],[[[7,4,8,1,6,4,8,5,4,6,8,7]],`4`],[[[5,2,13,7,9,10,0,10,2,11,0,7,5,11]],`0`],[[[4,5,10,2,11,15,10,4,10,3,1,4,11,10,15,5]],`4`],[[[13,0,4,0,15,12,2,5,12,14,12,16,15,11,6,16,15,12]],`16`]],seed:863,speed:`44360`},answers:{java:`import java.util.*;

class Solution {
    static int firstAgain(int[] next) {
        int slow = next[0];
        int fast = next[next[0]];
        while (slow != fast) {
            slow = next[slow];
            fast = next[next[fast]];
        }
        slow = 0;
        while (slow != fast) {
            slow = next[slow];
            fast = next[fast];
        }
        return slow;
    }
}
`,pseudo:`function firstAgain(next)
    slow = next[0]
    fast = next[next[0]]
    while slow != fast
        slow = next[slow]
        fast = next[next[fast]]
    slow = 0
    while slow != fast
        slow = next[slow]
        fast = next[fast]
    return slow`,python:`from prelude import *


def first_again(next_):
    slow = next_[0]
    fast = next_[next_[0]]
    while slow != fast:
        slow = next_[slow]
        fast = next_[next_[fast]]
    slow = 0
    while slow != fast:
        slow = next_[slow]
        fast = next_[fast]
    return slow
`,cpp:`int firstAgain(vector<int>& next) {
    int slow = next[0];
    int fast = next[next[0]];
    while (slow != fast) {
        slow = next[slow];
        fast = next[next[fast]];
    }
    slow = 0;
    while (slow != fast) {
        slow = next[slow];
        fast = next[fast];
    }
    return slow;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FirstAgain(int[] next) {
        int slow = next[0];
        int fast = next[next[0]];
        while (slow != fast) {
            slow = next[slow];
            fast = next[next[fast]];
        }
        slow = 0;
        while (slow != fast) {
            slow = next[slow];
            fast = next[fast];
        }
        return slow;
    }
}
`,c:`int firstAgain(int* next, int nextSize) {
    int slow = next[0];
    int fast = next[next[0]];
    while (slow != fast) {
        slow = next[slow];
        fast = next[next[fast]];
    }
    slow = 0;
    while (slow != fast) {
        slow = next[slow];
        fast = next[fast];
    }
    return slow;
}
`}},n1864:{question:"In a theatre, n people sit on n seats. On seat i sits the person `person[i]`, but person x belongs on seat x. Every number from 0 to n - 1 comes exactly once.\nIn one swap, two people change their seats. There is only time for at most `k` swaps. Return the largest number of people who can sit on their right seat after that.",limits:`- 1 to 100,000 people
- 0 <= k <= 100,000`,note:`One swap brings 0 and 1 to their seats. With the second swap, one more person gets to the right seat. That makes 3.`,hints:[`Follow the arrows: from seat i to the seat where person[i] belongs. You always come back to the start. So the people form circles.`,`In a circle of 4 people, each swap can bring one person home. What is special about the last swap?`,`The last swap of a circle brings two people home. So finish as many circles as possible. Which circles do you take first?`],solution:`From seat i, go to the seat where its person belongs, and so on. This way comes back to seat i, so the people form circles. A person who sits right is a circle of length 1. In a circle of length L, L - 1 swaps bring all L people home: each swap brings one person home, and the last one brings two. So each swap gives 1, and each finished circle gives 1 more. To finish as many circles as possible, take the short ones first. If the swaps are not enough for the next circle, each swap that is left still gives 1. We can find the circles by marking the visited seats in the list itself. We don’t need to sort: count how many circles have each length. Time O(n), memory O(n) for the counters.`,tests:{sig:`int rightSeats(int[] person, int k)`,tests:[[[[1,0,3,4,2],2],`3`],[[[0,1],5],`2`],[[[2,1,3,0],2],`4`],[[[4,2,3,5,0,1],4],`6`],[[[1,0,3,5,4,2],2],`4`],[[[2,5,3,1,4,0],3],`4`],[[[4,1,2,3,0],0],`3`],[[[2,1,0],2],`3`],[[[2,3,1,0],3],`4`],[[[1,0,2,5,4,3],3],`6`],[[[3,0,2,1],1],`2`]],seed:864,speed:`26109`},answers:{java:`import java.util.*;

class Solution {
    static int rightSeats(int[] person, int k) {
        int n = person.length, rest = k;
        int[] count = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int length = 0, seat = i;
            while (person[seat] >= 0) {
                int go = person[seat];
                person[seat] = -1;
                seat = go;
                length++;
            }
            count[length]++;
        }
        int right = count[1];
        for (int length = 2; length <= n; length++) {
            int done = Math.min(count[length], rest / (length - 1));
            right += done * length;
            rest -= done * (length - 1);
            if (done < count[length]) return right + rest;
        }
        return right;
    }
}
`,pseudo:`function rightSeats(person, k)
    n = length(person)
    rest = k
    count = new array of n + 1 times 0
    for i from 0 to n - 1
        length = 0
        seat = i
        while person[seat] >= 0
            go = person[seat]
            person[seat] = -1
            seat = go
            length = length + 1
        count[length] = count[length] + 1
    right = count[1]
    for length from 2 to n
        done = min(count[length], floor(rest / (length - 1)))
        right = right + done * length
        rest = rest - done * (length - 1)
        if done < count[length]
            return right + rest
    return right`,python:`from prelude import *


def right_seats(person, k):
    n = len(person)
    rest = k
    count = [0] * (n + 1)
    for i in range(n):
        length = 0
        seat = i
        while person[seat] >= 0:
            go = person[seat]
            person[seat] = -1
            seat = go
            length += 1
        count[length] += 1
    right = count[1]
    for length in range(2, n + 1):
        done = min(count[length], (rest // (length - 1)))
        right += done * length
        rest -= done * (length - 1)
        if done < count[length]:
            return right + rest
    return right
`,cpp:`int rightSeats(vector<int>& person, int k) {
    int n = (int) person.size(), rest = k;
    vector<int> count(n + 1);
    for (int i = 0; i < n; i++) {
        int length = 0, seat = i;
        while (person[seat] >= 0) {
            int go = person[seat];
            person[seat] = -1;
            seat = go;
            length++;
        }
        count[length]++;
    }
    int right = count[1];
    for (int length = 2; length <= n; length++) {
        int done = min(count[length], rest / (length - 1));
        right += done * length;
        rest -= done * (length - 1);
        if (done < count[length]) return right + rest;
    }
    return right;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int RightSeats(int[] person, int k) {
        int n = person.Length, rest = k;
        int[] count = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int length = 0, seat = i;
            while (person[seat] >= 0) {
                int go = person[seat];
                person[seat] = -1;
                seat = go;
                length++;
            }
            count[length]++;
        }
        int right = count[1];
        for (int length = 2; length <= n; length++) {
            int done = Math.Min(count[length], rest / (length - 1));
            right += done * length;
            rest -= done * (length - 1);
            if (done < count[length]) return right + rest;
        }
        return right;
    }
}
`,c:`static long long min(long long a, long long b) { return a < b ? a : b; }

int rightSeats(int* person, int personSize, int k) {
    int n = personSize, rest = k;
    int* count = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        int length = 0, seat = i;
        while (person[seat] >= 0) {
            int go = person[seat];
            person[seat] = -1;
            seat = go;
            length++;
        }
        count[length]++;
    }
    int right = count[1];
    for (int length = 2; length <= n; length++) {
        int done = min(count[length], rest / (length - 1));
        right += done * length;
        rest -= done * (length - 1);
        if (done < count[length]) return right + rest;
    }
    return right;
}
`}}};export{e as default};