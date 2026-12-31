var e={n1181:{question:"`price[i]` is the price of a phone on day i. Every day, one new person comes to the shop and sees the price. Each person wants to pay less than on the day when they came. So they wait for the first later day with a lower price, and buy the phone on that day.\nIf the price never gets lower, they pay the price of the day when they came. Return the money that all people pay together.",limits:`- 1 to 100,000 days, prices from 1 to 10^9`,note:`The people of day 0 and day 1 both buy for 7. The people of the days 2, 3 and 4 buy for 3. The last person pays 3. Together that is 7 + 7 + 3 + 3 + 3 + 3 = 26.`,hints:[`Who is waiting, and for what?`,`When a low price comes, who can buy now? Look at the person who came last first.`,`Take people off the stack while their price is higher than the price of today. All of them pay the price of today.`],solution:`Let the people wait in a stack. On each day, everyone whose price is higher than the price of today buys now, so take them off and add the price of today for each. Then the new person starts to wait. At the end, the people who are left pay their own price. Each person joins once and leaves once, so the time is O(n). The memory is O(n). The sum needs a 64-bit number.`,tests:{sig:`long moneyPaid(int[] price)`,tests:[[[[9,12,7,7,10,3]],`26`],[[[1,2,3]],`6`],[[[2]],`2`],[[[1,1,3]],`5`],[[[4,2,4,2,4]],`12`],[[[2,1,1,3,3,4]],`13`],[[[6,5,4,5,1,2,5,3]],`20`],[[[3,1,3,8,7,8,7,6,3,8]],`45`],[[[8,4,1,9,10,8,9,8,8,8,8,3]],`48`],[[[7,3,5,7,6,12,9,11,6,8,2,6,11,3]],`51`],[[[9,14,9,13,9,10,7,6,3,15,10,5,15,1,4,11]],`89`]],seed:181,speed:`25074011397198`},answers:{java:`import java.util.*;

class Solution {
    static long moneyPaid(int[] price) {
        Deque<Integer> waiting = new ArrayDeque<>();
        long paid = 0;
        for (int today : price) {
            while (!waiting.isEmpty() && waiting.peek() > today) {
                waiting.pop();
                paid += today;
            }
            waiting.push(today);
        }
        while (!waiting.isEmpty()) paid += waiting.pop();
        return paid;
    }
}
`,pseudo:`function moneyPaid(price)
    waiting = new stack
    paid = 0
    for each today in price
        while waiting is not empty and waiting.top() > today
            waiting.pop()
            paid = paid + today
        waiting.push(today)
    while waiting is not empty
        paid = paid + waiting.pop()
    return paid`,python:`from prelude import *


def money_paid(price):
    waiting = []
    paid = 0
    for today in price:
        while waiting and waiting[-1] > today:
            waiting.pop()
            paid += today
        waiting.append(today)
    while waiting:
        paid += waiting.pop()
    return paid
`,cpp:`long long moneyPaid(vector<int>& price) {
    stack<int> waiting;
    long long paid = 0;
    for (int today : price) {
        while (!waiting.empty() && waiting.top() > today) {
            waiting.pop();
            paid += today;
        }
        waiting.push(today);
    }
    while (!waiting.empty()) {
        paid += waiting.top();
        waiting.pop();
    }
    return paid;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long MoneyPaid(int[] price) {
        Stack<int> waiting = new Stack<int>();
        long paid = 0;
        foreach (int today in price) {
            while (waiting.Count > 0 && waiting.Peek() > today) {
                waiting.Pop();
                paid += today;
            }
            waiting.Push(today);
        }
        while (waiting.Count > 0) paid += waiting.Pop();
        return paid;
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

long long moneyPaid(int* price, int priceSize) {
    List waiting = {0};
    long long paid = 0;
    for (int i = 0; i < priceSize; i++) {
        int today = price[i];
        while (waiting.last > 0 && waiting.data[waiting.last - 1] > today) {
            waiting.last--;
            paid += today;
        }
        list_add(&waiting, today);
    }
    while (waiting.last > 0) paid += waiting.data[--waiting.last];
    return paid;
}
`}},n1182:{question:'People stand in a row and look to the right. Each person shouts "Hello!" to the first person on their right who is taller than they are. But a voice only reaches `d` places far.\n`height[i]` is the height of person i. Return how many people are heard by the person they shout to. Somebody who has no taller person on their right doesn’t shout.',limits:`- 1 to 100,000 people, heights from 1 to 10^9, d from 1 to 100,000`,note:`Person 1 is heard by person 2, one place away. Person 2 is heard by person 4, two places away. Person 3 is heard by person 4. Person 0 shouts to person 4, but four places are too far.`,hints:[`First forget the voice. How do you find the first taller person for everyone?`,`You need the distance, so store places in the stack, and not heights.`,`When a person leaves the stack, check the distance.`],solution:`Everybody waits in a stack until a taller person comes. When person i comes, take off everyone who is smaller. For each person j that leaves, the distance is i - j. Count j if the distance is at most d. People who are left at the end have nobody to shout to. Time O(n), because each person joins and leaves once. Memory O(n).`,tests:{sig:`int heard(int[] height, int d)`,tests:[[[[5,3,4,2,6],2],`3`],[[[9,8,7],3],`0`],[[[3],3],`0`],[[[2,1,1],4],`0`],[[[2,2,2,4,2],2],`2`],[[[4,2,3,5,3,5],4],`4`],[[[4,6,2,1,2,3,1,6],1],`4`],[[[8,4,7,7,2,2,2,3,2,1],2],`3`],[[[2,1,3,7,4,2,1,7,7,6,6,3],4],`6`],[[[4,10,12,11,3,1,1,10,11,8,12,11,1,2],4],`9`],[[[6,7,4,5,3,4,10,6,9,2,5,5,7,10,1,15],2],`11`]],seed:182,speed:`66662`},answers:{java:`import java.util.*;

class Solution {
    static int heard(int[] height, int d) {
        Deque<Integer> waiting = new ArrayDeque<>();
        int count = 0;
        for (int i = 0; i < height.length; i++) {
            while (!waiting.isEmpty() && height[waiting.peek()] < height[i]) {
                int j = waiting.pop();
                if (i - j <= d) count++;
            }
            waiting.push(i);
        }
        return count;
    }
}
`,pseudo:`function heard(height, d)
    waiting = new stack
    count = 0
    for i from 0 to length(height) - 1
        while waiting is not empty and height[waiting.top()] < height[i]
            j = waiting.pop()
            if i - j <= d
                count = count + 1
        waiting.push(i)
    return count`,python:`from prelude import *


def heard(height, d):
    waiting = []
    count = 0
    for i in range(len(height)):
        while waiting and height[waiting[-1]] < height[i]:
            j = waiting.pop()
            if i - j <= d:
                count += 1
        waiting.append(i)
    return count
`,cpp:`int heard(vector<int>& height, int d) {
    stack<int> waiting;
    int count = 0;
    for (int i = 0; i < (int) height.size(); i++) {
        while (!waiting.empty() && height[waiting.top()] < height[i]) {
            int j = waiting.top();
            waiting.pop();
            if (i - j <= d) count++;
        }
        waiting.push(i);
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Heard(int[] height, int d) {
        Stack<int> waiting = new Stack<int>();
        int count = 0;
        for (int i = 0; i < height.Length; i++) {
            while (waiting.Count > 0 && height[waiting.Peek()] < height[i]) {
                int j = waiting.Pop();
                if (i - j <= d) count++;
            }
            waiting.Push(i);
        }
        return count;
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

int heard(int* height, int heightSize, int d) {
    List waiting = {0};
    int count = 0;
    for (int i = 0; i < heightSize; i++) {
        while (waiting.last > 0 && height[waiting.data[waiting.last - 1]] < height[i]) {
            int j = waiting.data[--waiting.last];
            if (i - j <= d) count++;
        }
        list_add(&waiting, i);
    }
    return count;
}
`}},n1183:{question:`In a strange company, people sit in one long row. \`rank[i]\` is the rank of person i. The boss of a person is the first one on their right with a higher rank.
Everybody wants a holiday. For that, you need a stamp from your boss, from the boss of your boss, and so on, until somebody has no boss. A boss with rank r takes r coins for a stamp.
Return a list with the number of coins that each person pays.`,limits:`- 1 to 100,000 people, ranks from 1 to 10^9`,note:`The boss of the person with rank 2 is 4, and the boss of 4 is 6. So this person pays 4 + 6 = 10. The person with rank 1 has the same bosses. 4 and 3 pay only 6. The last two have no boss and pay nothing.`,hints:[`Find the boss of everyone. This is the question of the lesson, but do you need the rank or the place of the boss?`,`Your boss needs almost the same stamps as you. What is the difference?`,`coins[i] = rank of the boss + coins of the boss. So the boss must be finished before you. From which side do you go through the row?`],solution:`The coins of a person are the rank of their boss plus the coins that the boss pays. So work from right to left, because the boss is always on the right and is finished first. Keep a stack of places. For person i, take off everybody whose rank is not higher, because they can’t be the boss of i or of anyone further left. The person on top is now the boss. Each place joins once and leaves at most once, so the time is O(n), and the memory is O(n). The sums need 64-bit numbers.`,tests:{sig:`long[] coins(int[] rank)`,tests:[[[[2,1,4,3,6,5]],`[10,10,6,6,0,0]`],[[[3,3]],`[0,0]`],[[[1]],`[0]`],[[[1,2,1]],`[2,0,0]`],[[[3,1,4,3,1]],`[4,4,0,0,0]`],[[[1,1,2,3,5,4]],`[10,10,8,5,0,0]`],[[[2,3,2,2,6,2,5,6]],`[9,6,6,6,0,11,6,0]`],[[[6,5,5,3,2,4,3,4,2,8]],`[8,8,8,12,12,8,12,8,8,0]`],[[[2,1,2,1,10,8,10,2,5,5,10,2]],`[10,12,10,10,0,10,0,15,10,10,0,0]`],[[[11,8,5,4,5,3,9,12,7,4,9,5,1,6]],`[12,21,21,26,21,21,12,0,9,9,0,6,6,0]`],[[[15,5,9,6,8,2,9,11,4,5,3,15,2,6,8,13]],`[0,35,26,43,35,35,26,15,20,15,15,0,27,21,13,0]`]],seed:183,speed:`#1140574:ac8eb23f`},answers:{java:`import java.util.*;

class Solution {
    static long[] coins(int[] rank) {
        int n = rank.length;
        long[] pays = new long[n];
        Deque<Integer> bosses = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!bosses.isEmpty() && rank[bosses.peek()] <= rank[i]) {
                bosses.pop();
            }
            if (!bosses.isEmpty()) {
                int boss = bosses.peek();
                pays[i] = rank[boss] + pays[boss];
            }
            bosses.push(i);
        }
        return pays;
    }
}
`,pseudo:`function coins(rank)
    n = length(rank)
    pays = new array of n times 0
    bosses = new stack
    for i from n - 1 down to 0
        while bosses is not empty and rank[bosses.top()] <= rank[i]
            bosses.pop()
        if bosses is not empty
            boss = bosses.top()
            pays[i] = rank[boss] + pays[boss]
        bosses.push(i)
    return pays`,python:`from prelude import *


def coins(rank):
    n = len(rank)
    pays = [0] * n
    bosses = []
    for i in range(n - 1, -1, -1):
        while bosses and rank[bosses[-1]] <= rank[i]:
            bosses.pop()
        if bosses:
            boss = bosses[-1]
            pays[i] = rank[boss] + pays[boss]
        bosses.append(i)
    return pays
`,cpp:`vector<long long> coins(vector<int>& rank) {
    int n = (int) rank.size();
    vector<long long> pays(n);
    stack<int> bosses;
    for (int i = n - 1; i >= 0; i--) {
        while (!bosses.empty() && rank[bosses.top()] <= rank[i]) {
            bosses.pop();
        }
        if (!bosses.empty()) {
            int boss = bosses.top();
            pays[i] = rank[boss] + pays[boss];
        }
        bosses.push(i);
    }
    return pays;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long[] Coins(int[] rank) {
        int n = rank.Length;
        long[] pays = new long[n];
        Stack<int> bosses = new Stack<int>();
        for (int i = n - 1; i >= 0; i--) {
            while (bosses.Count > 0 && rank[bosses.Peek()] <= rank[i]) {
                bosses.Pop();
            }
            if (bosses.Count > 0) {
                int boss = bosses.Peek();
                pays[i] = rank[boss] + pays[boss];
            }
            bosses.Push(i);
        }
        return pays;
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

long long* coins(int* rank, int rankSize, int* returnSize) {
    int n = rankSize;
    long long* pays = calloc(n, sizeof(long long));
    List bosses = {0};
    for (int i = n - 1; i >= 0; i--) {
        while (bosses.last > 0 && rank[bosses.data[bosses.last - 1]] <= rank[i]) {
            bosses.last--;
        }
        if (bosses.last > 0) {
            int boss = bosses.data[bosses.last - 1];
            pays[i] = rank[boss] + pays[boss];
        }
        list_add(&bosses, i);
    }
    *returnSize = n;
    return pays;
}
`}},n1184:{question:`Snowballs roll down a hill, one after the other, and stop in a row at the bottom. \`size[i]\` is the size of snowball i.
When a snowball arrives, it looks at the last snowball in the row. If that one is not larger than itself, it eats it: the new size is the sum of both. Then it looks at the next one in the row, and goes on eating with its new size. It stops when the last snowball in the row is larger, or when the row is empty. Then it joins the end of the row.
Return the sizes in the row at the end, from the first to the last.`,limits:`- 1 to 100,000 snowballs, sizes from 1 to 10,000`,note:`9, 4 and 2 stay in the row. Then 3 eats 2 and becomes 5. It eats 4 and becomes 9. It eats the other 9 and becomes 18. The 1 joins. Then 5 eats 1 and becomes 6. The 18 is larger, so the row is 18, 6.`,hints:[`At which end of the row does everything happen? Which tool fits?`,`A snowball can eat several others. So you need while, and not if.`,`The size changes while it eats. Use the new size for the next comparison.`],solution:`The row is a stack, because snowballs only join and disappear at its end. For each new snowball, take off the last one while it is not larger, and add its size. Then put the new snowball on the stack. The sizes in the row always go down, so this is a monotonic stack. Each snowball joins once and is eaten at most once. So the time is O(n), and the memory is O(n).`,tests:{sig:`int[] rowAtTheEnd(int[] size)`,tests:[[[[9,4,2,3,1,5]],`[18,6]`],[[[5,4,3]],`[5,4,3]`],[[[1]],`[1]`],[[[10,8,2]],`[10,8,2]`],[[[14,9,4,4,1]],`[14,9,8,1]`],[[[14,15,8,5,5,2]],`[29,18,2]`],[[[19,18,13,12,14,6,5,1]],`[76,6,5,1]`],[[[29,27,28,28,25,22,21,16,13,5]],`[84,28,25,22,21,16,13,5]`],[[[37,31,21,17,17,16,10,10,6,6,4,1]],`[123,36,12,4,1]`],[[[45,42,41,32,22,17,16,15,2,2,1,1,2,1]],`[45,42,41,32,22,17,16,15,8,1]`],[[[54,53,48,42,40,38,33,29,27,20,20,18,19,15,14,12]],`[404,37,15,14,12]`]],seed:184,speed:`#73:716fd338`},answers:{java:`import java.util.*;

class Solution {
    static int[] rowAtTheEnd(int[] size) {
        int[] row = new int[size.length];
        int count = 0;
        for (int ball : size) {
            int now = ball;
            while (count > 0 && row[count - 1] <= now) {
                now += row[count - 1];
                count--;
            }
            row[count] = now;
            count++;
        }
        return Arrays.copyOf(row, count);
    }
}
`,pseudo:`function rowAtTheEnd(size)
    row = new array of length(size) times 0
    count = 0
    for each ball in size
        now = ball
        while count > 0 and row[count - 1] <= now
            now = now + row[count - 1]
            count = count - 1
        row[count] = now
        count = count + 1
    return the first count of row`,python:`from prelude import *


def row_at_the_end(size):
    row = [0] * len(size)
    count = 0
    for ball in size:
        now = ball
        while count > 0 and row[count - 1] <= now:
            now += row[count - 1]
            count -= 1
        row[count] = now
        count += 1
    return row[:count]
`,cpp:`vector<int> rowAtTheEnd(vector<int>& size) {
    vector<int> row((int) size.size());
    int count = 0;
    for (int ball : size) {
        int now = ball;
        while (count > 0 && row[count - 1] <= now) {
            now += row[count - 1];
            count--;
        }
        row[count] = now;
        count++;
    }
    return vector<int>(row.begin(), row.begin() + count);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] RowAtTheEnd(int[] size) {
        int[] row = new int[size.Length];
        int count = 0;
        foreach (int ball in size) {
            int now = ball;
            while (count > 0 && row[count - 1] <= now) {
                now += row[count - 1];
                count--;
            }
            row[count] = now;
            count++;
        }
        return row.Take(count).ToArray();
    }
}
`,c:`int* rowAtTheEnd(int* size, int sizeSize, int* returnSize) {
    int* row = calloc(sizeSize, sizeof(int));
    int count = 0;
    for (int i = 0; i < sizeSize; i++) {
        int ball = size[i];
        int now = ball;
        while (count > 0 && row[count - 1] <= now) {
            now += row[count - 1];
            count--;
        }
        row[count] = now;
        count++;
    }
    *returnSize = count;
    return row;
}
`}}};export{e as default};