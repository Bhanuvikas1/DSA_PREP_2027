var e={n1291:{question:`A hike is a linked list, and each node is one village. You want to rest after one third of the way.
If there are n villages, the rest stop is the village at position n / 3, rounded down. Positions begin with 0. Return the value of this village.
Try to do it in **one** walk, without counting the villages first.`,limits:`- 1 to 100,000 nodes, values from 0 to 1,000,000`,note:`There are 7 villages, and 7 / 3 is 2 (rounded down). At position 2 stands the 15.`,hints:[`How do you find the middle of a list in one walk?`,`For the middle, one runner is two times as fast. How fast must they be for one third?`,`Before the fast one takes three steps, check that all three nodes exist.`],solution:`Two people walk along the list. The slow one takes 1 step while the fast one takes 3 steps. When the fast one can’t take 3 more steps, the slow one has made n / 3 steps, rounded down. Before each round, check that three more nodes are there: fast, fast.next and fast.next.next. Time O(n), memory O(1).`,tests:{sig:`int restStop(ListNode head)`,tests:[[[[4,8,15,16,23,42,7]],`15`],[[[9,5]],`9`],[[[2]],`2`],[[[2,1,2]],`1`],[[[1,3,1,3,0]],`3`],[[[2,0,2,4,4,4]],`2`],[[[3,5,6,3,6,3,5,6]],`6`],[[[5,1,7,6,5,0,3,6,2,2]],`6`],[[[2,6,1,10,10,6,0,10,1,5,2,7]],`10`],[[[2,12,9,6,0,6,9,4,11,3,8,7,2,8]],`0`],[[[3,11,6,4,7,1,1,10,12,10,0,12,12,8,7,0]],`1`]],seed:291,speed:`774335`},answers:{java:`import java.util.*;

class Solution {
    static int restStop(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next.next;
        }
        return slow.val;
    }
}
`,pseudo:`function restStop(head)
    slow = head
    fast = head
    while fast is not none and fast.next is not none and fast.next.next is not none
        slow = slow.next
        fast = fast.next.next.next
    return slow.val`,python:`from prelude import *


def rest_stop(head):
    slow = head
    fast = head
    while fast is not None and fast.next is not None and fast.next.next is not None:
        slow = slow.next
        fast = fast.next.next.next
    return slow.val
`,cpp:`int restStop(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr && fast->next->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next->next;
    }
    return slow->val;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int RestStop(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next.next;
        }
        return slow.val;
    }
}
`,c:`int restStop(struct ListNode* head) {
    struct ListNode* slow = head;
    struct ListNode* fast = head;
    while (fast != NULL && fast->next != NULL && fast->next->next != NULL) {
        slow = slow->next;
        fast = fast->next->next->next;
    }
    return slow->val;
}
`}},n1292:{question:`A bus line is a linked list. The value of a stop is the number of minutes from this stop to the next one. The value of the last stop is always 0.
Change the list: each stop should show how many minutes it takes from there **to the last stop**. Return the list.
Use only O(1) extra memory.`,limits:`- 1 to 100,000 nodes, minutes from 1 to 1,000 (the last value is 0)`,note:`From the first stop it takes 3 + 5 + 2 = 10 minutes. From the second one it takes 7, and from the third one 2.`,hints:[`It would be easy if you could walk from the last stop to the first one.`,`You can’t walk back in this list. But you can turn all arrows around.`,`Turn the list around, walk and add up, and then turn it around again.`],solution:`Turn the list around. Now the last stop is the first node. Walk along the list and keep the sum of all minutes so far. Each stop gets this sum, together with its own minutes. Then turn the list around a second time, so that the order is right again. That is three walks: time O(n), memory O(1).`,tests:{sig:`ListNode minutesLeft(ListNode head)`,tests:[[[[3,5,2,0]],`[10,7,2,0]`],[[[0]],`[0]`],[[[2,0]],`[2,0]`],[[[1,3,2,0]],`[6,5,2,0]`],[[[3,4,4,3,1,0]],`[15,12,8,4,1,0]`],[[[1,2,1,2,4,1,0]],`[11,10,8,7,5,1,0]`],[[[4,5,6,4,5,6,6,2,0]],`[38,34,29,23,19,14,8,2,0]`],[[[1,4,1,6,7,5,6,6,6,1,0]],`[43,42,38,37,31,24,19,13,7,1,0]`],[[[3,10,10,2,3,4,10,9,3,6,10,2,0]],`[72,69,59,49,47,44,40,30,21,18,12,2,0]`],[[[11,5,12,8,5,8,2,7,4,1,4,12,2,12,0]],`[93,82,77,65,57,52,44,42,35,31,30,26,14,12,0]`],[[[10,12,4,10,7,7,10,13,13,4,15,2,13,4,12,5,0]],`[141,131,119,115,105,98,91,81,68,55,51,36,34,21,17,5,0]`]],seed:292,speed:`#877801:b9cbb81a`},answers:{java:`import java.util.*;

class Solution {
    static ListNode minutesLeft(ListNode head) {
        ListNode last = turn(head);
        int sum = 0;
        ListNode cur = last;
        while (cur != null) {
            sum += cur.val;
            cur.val = sum;
            cur = cur.next;
        }
        return turn(last);
    }

    static ListNode turn(ListNode head) {
        ListNode prev = null;
        ListNode cur = head;
        while (cur != null) {
            ListNode next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }
}
`,pseudo:`function minutesLeft(head)
    last = turn(head)
    sum = 0
    cur = last
    while cur is not none
        sum = sum + cur.val
        cur.val = sum
        cur = cur.next
    return turn(last)

function turn(head)
    prev = none
    cur = head
    while cur is not none
        next = cur.next
        cur.next = prev
        prev = cur
        cur = next
    return prev`,python:`from prelude import *


def minutes_left(head):
    last = turn(head)
    total = 0
    cur = last
    while cur is not None:
        total += cur.val
        cur.val = total
        cur = cur.next
    return turn(last)


def turn(head):
    prev = None
    cur = head
    while cur is not None:
        next_ = cur.next
        cur.next = prev
        prev = cur
        cur = next_
    return prev
`,cpp:`ListNode* turn(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* cur = head;
    while (cur != nullptr) {
        ListNode* next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}

ListNode* minutesLeft(ListNode* head) {
    ListNode* last = turn(head);
    int sum = 0;
    ListNode* cur = last;
    while (cur != nullptr) {
        sum += cur->val;
        cur->val = sum;
        cur = cur->next;
    }
    return turn(last);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode MinutesLeft(ListNode head) {
        ListNode last = Turn(head);
        int sum = 0;
        ListNode cur = last;
        while (cur != null) {
            sum += cur.val;
            cur.val = sum;
            cur = cur.next;
        }
        return Turn(last);
    }

    static ListNode Turn(ListNode head) {
        ListNode prev = null;
        ListNode cur = head;
        while (cur != null) {
            ListNode next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }
}
`,c:`static struct ListNode* turn(struct ListNode* head) {
    struct ListNode* prev = NULL;
    struct ListNode* cur = head;
    while (cur != NULL) {
        struct ListNode* next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}

struct ListNode* minutesLeft(struct ListNode* head) {
    struct ListNode* last = turn(head);
    int sum = 0;
    struct ListNode* cur = last;
    while (cur != NULL) {
        sum += cur->val;
        cur->val = sum;
        cur = cur->next;
    }
    return turn(last);
}
`}},n1293:{question:`Two groups stand in one line, which is a linked list. The first half and the second half should change their places. Inside each half, the order stays the same.
If the number of people is odd, the person in the middle stays in the middle.
Change only the arrows, and return the new first node.`,limits:`- 1 to 100,000 nodes, values from 0 to 1,000,000`,note:`The middle is 3. The half 4 5 goes to the front, and the half 1 2 goes to the back: 4 5 3 1 2.`,hints:[`First find the middle with a slow and a fast runner. You also need the node before the middle.`,`When the fast runner stops, how do you see if the number of nodes is odd or even?`,`Write down all arrows that must change: the end of the first half, the end of the second half, and the middle node if there is one.`],solution:`Find the middle with slow and fast, and remember the node before slow. That is the end of the first half, so its arrow must point to nothing. If fast ran past the end, the number is even: the second half begins at slow, and its last node now points to the old first node. If fast stands on the last node, the number is odd: the second half begins after slow, its last node points to slow, and slow points to the old first node. Time O(n), memory O(1).`,tests:{sig:`ListNode swapHalves(ListNode head)`,tests:[[[[1,2,3,4,5]],`[4,5,3,1,2]`],[[[6,7,8,9]],`[8,9,6,7]`],[[[1]],`[1]`],[[[1,0,2]],`[2,0,1]`],[[[2,2,4,1,4]],`[1,4,4,2,2]`],[[[4,0,4,2,4,3]],`[2,4,3,4,0,4]`],[[[6,0,5,2,4,0,6,1]],`[4,0,6,1,6,0,5,2]`],[[[0,0,7,6,8,0,5,5,2,7]],`[0,5,5,2,7,0,0,7,6,8]`],[[[9,1,0,1,8,9,6,2,3,8,8,8]],`[6,2,3,8,8,8,9,1,0,1,8,9]`],[[[6,5,12,2,8,0,8,3,6,9,0,4,9,1]],`[3,6,9,0,4,9,1,6,5,12,2,8,0,8]`],[[[3,6,13,11,1,15,3,14,8,1,6,10,13,5,11,2]],`[8,1,6,10,13,5,11,2,3,6,13,11,1,15,3,14]`]],seed:293,speed:`#688823:1a5bdc42`},answers:{java:`import java.util.*;

class Solution {
    static ListNode swapHalves(ListNode head) {
        ListNode before = null;
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            before = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        if (before == null) return head;
        before.next = null;
        ListNode second = slow;
        if (fast != null) {
            second = slow.next;
            slow.next = head;
            head = slow;
        }
        ListNode tail = second;
        while (tail.next != null) tail = tail.next;
        tail.next = head;
        return second;
    }
}
`,pseudo:`function swapHalves(head)
    before = none
    slow = head
    fast = head
    while fast is not none and fast.next is not none
        before = slow
        slow = slow.next
        fast = fast.next.next
    if before is none
        return head
    before.next = none
    second = slow
    if fast is not none
        second = slow.next
        slow.next = head
        head = slow
    tail = second
    while tail.next is not none
        tail = tail.next
    tail.next = head
    return second`,python:`from prelude import *


def swap_halves(head):
    before = None
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        before = slow
        slow = slow.next
        fast = fast.next.next
    if before is None:
        return head
    before.next = None
    second = slow
    if fast is not None:
        second = slow.next
        slow.next = head
        head = slow
    tail = second
    while tail.next is not None:
        tail = tail.next
    tail.next = head
    return second
`,cpp:`ListNode* swapHalves(ListNode* head) {
    ListNode* before = nullptr;
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        before = slow;
        slow = slow->next;
        fast = fast->next->next;
    }
    if (before == nullptr) return head;
    before->next = nullptr;
    ListNode* second = slow;
    if (fast != nullptr) {
        second = slow->next;
        slow->next = head;
        head = slow;
    }
    ListNode* tail = second;
    while (tail->next != nullptr) tail = tail->next;
    tail->next = head;
    return second;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode SwapHalves(ListNode head) {
        ListNode before = null;
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            before = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        if (before == null) return head;
        before.next = null;
        ListNode second = slow;
        if (fast != null) {
            second = slow.next;
            slow.next = head;
            head = slow;
        }
        ListNode tail = second;
        while (tail.next != null) tail = tail.next;
        tail.next = head;
        return second;
    }
}
`,c:`struct ListNode* swapHalves(struct ListNode* head) {
    struct ListNode* before = NULL;
    struct ListNode* slow = head;
    struct ListNode* fast = head;
    while (fast != NULL && fast->next != NULL) {
        before = slow;
        slow = slow->next;
        fast = fast->next->next;
    }
    if (before == NULL) return head;
    before->next = NULL;
    struct ListNode* second = slow;
    if (fast != NULL) {
        second = slow->next;
        slow->next = head;
        head = slow;
    }
    struct ListNode* tail = second;
    while (tail->next != NULL) tail = tail->next;
    tail->next = head;
    return second;
}
`}},n1294:{question:`A museum has many rooms, numbered from 0. In each room there is one sign: \`sign[i]\` is the room where you go after room i. You begin in room 0 and always follow the signs.
Sooner or later you walk in a circle. Return two numbers: how many rooms you visit **before** the circle, and how many rooms are **in** the circle.
Try to do it with O(1) extra memory.`,limits:`- 1 to 100,000 rooms, sign[i] is a room number (it can be room i itself)`,note:`In the first museum you visit 0, 2, 4, 3, 1, and then room 0 again. All 5 rooms are in the circle. In the second one, you visit 0 once, and then 3, 5, 3, 5, and so on. That is 1 room before the circle and 2 in it.`,hints:[`The signs are like the arrows of a linked list. How do you find out that a list has a circle?`,`When the slow and the fast walker meet, they are both in the circle. How can you count its rooms from there?`,`Let one walker go ahead by exactly as many rooms as the circle has. Then let both walk at the same speed. Where do they meet?`],solution:`A slow walker takes 1 step and a fast one takes 2, until they are in the same room. This room is in the circle. Walk once around from there and count: this is the size of the circle. Now start again in room 0 with two walkers, and let the first one go ahead by the size of the circle. Then both walk at the same speed. They meet at the first room of the circle, because there the first walker is exactly one round ahead. The number of steps is the number of rooms before the circle. Time O(n), memory O(1).`,tests:{sig:`int[] museumWalk(int[] sign)`,tests:[[[[2,0,4,1,3,1]],`[0,5]`],[[[3,1,4,5,2,3]],`[1,2]`],[[[0]],`[0,1]`],[[[1,2,0]],`[0,3]`],[[[1,1,2,4,2]],`[1,1]`],[[[3,5,4,2,2,5]],`[2,2]`],[[[4,0,7,6,2,1,3,5]],`[0,6]`],[[[1,3,9,8,2,4,7,3,5,6]],`[2,8]`],[[[2,8,3,2,10,4,1,5,2,6,9,7]],`[1,2]`],[[[7,8,13,1,10,12,9,6,6,11,2,5,3,4]],`[2,8]`],[[[2,14,6,15,0,8,9,3,4,10,7,5,13,14,11,1]],`[0,14]`]],seed:294,speed:`[17698,82302]`},answers:{java:`import java.util.*;

class Solution {
    static int[] museumWalk(int[] sign) {
        int slow = sign[0];
        int fast = sign[sign[0]];
        while (slow != fast) {
            slow = sign[slow];
            fast = sign[sign[fast]];
        }
        int size = 1;
        int room = sign[slow];
        while (room != slow) {
            room = sign[room];
            size++;
        }
        int ahead = 0;
        for (int i = 0; i < size; i++) ahead = sign[ahead];
        int behind = 0;
        int before = 0;
        while (ahead != behind) {
            ahead = sign[ahead];
            behind = sign[behind];
            before++;
        }
        return new int[]{before, size};
    }
}
`,pseudo:`function museumWalk(sign)
    slow = sign[0]
    fast = sign[sign[0]]
    while slow != fast
        slow = sign[slow]
        fast = sign[sign[fast]]
    size = 1
    room = sign[slow]
    while room != slow
        room = sign[room]
        size = size + 1
    ahead = 0
    repeat size times
        ahead = sign[ahead]
    behind = 0
    before = 0
    while ahead != behind
        ahead = sign[ahead]
        behind = sign[behind]
        before = before + 1
    return [before, size]`,python:`from prelude import *


def museum_walk(sign):
    slow = sign[0]
    fast = sign[sign[0]]
    while slow != fast:
        slow = sign[slow]
        fast = sign[sign[fast]]
    size = 1
    room = sign[slow]
    while room != slow:
        room = sign[room]
        size += 1
    ahead = 0
    for _ in range(size):
        ahead = sign[ahead]
    behind = 0
    before = 0
    while ahead != behind:
        ahead = sign[ahead]
        behind = sign[behind]
        before += 1
    return [before, size]
`,cpp:`vector<int> museumWalk(vector<int>& sign) {
    int slow = sign[0];
    int fast = sign[sign[0]];
    while (slow != fast) {
        slow = sign[slow];
        fast = sign[sign[fast]];
    }
    int size = 1;
    int room = sign[slow];
    while (room != slow) {
        room = sign[room];
        size++;
    }
    int ahead = 0;
    for (int i = 0; i < size; i++) ahead = sign[ahead];
    int behind = 0;
    int before = 0;
    while (ahead != behind) {
        ahead = sign[ahead];
        behind = sign[behind];
        before++;
    }
    return {before, size};
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] MuseumWalk(int[] sign) {
        int slow = sign[0];
        int fast = sign[sign[0]];
        while (slow != fast) {
            slow = sign[slow];
            fast = sign[sign[fast]];
        }
        int size = 1;
        int room = sign[slow];
        while (room != slow) {
            room = sign[room];
            size++;
        }
        int ahead = 0;
        for (int i = 0; i < size; i++) ahead = sign[ahead];
        int behind = 0;
        int before = 0;
        while (ahead != behind) {
            ahead = sign[ahead];
            behind = sign[behind];
            before++;
        }
        return new int[] {before, size};
    }
}
`,c:`int* museumWalk(int* sign, int signSize, int* returnSize) {
    int slow = sign[0];
    int fast = sign[sign[0]];
    while (slow != fast) {
        slow = sign[slow];
        fast = sign[sign[fast]];
    }
    int size = 1;
    int room = sign[slow];
    while (room != slow) {
        room = sign[room];
        size++;
    }
    int ahead = 0;
    for (int i = 0; i < size; i++) ahead = sign[ahead];
    int behind = 0;
    int before = 0;
    while (ahead != behind) {
        ahead = sign[ahead];
        behind = sign[behind];
        before++;
    }
    int* pair = malloc(2 * sizeof(int));
    pair[0] = before;
    pair[1] = size;
    *returnSize = 2;
    return pair;
}
`}}};export{e as default};