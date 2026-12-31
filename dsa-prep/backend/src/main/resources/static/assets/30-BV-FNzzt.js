var e={n1301:{question:`People stand in a linked list, and each value is a height. The photographer walks from the front to the back. Whoever is **smaller than the last person who stayed** must leave the line.
Return the line that is left.`,limits:`- 1 to 100,000 nodes, values from 1 to 1,000,000`,note:`4 stays. 2 is smaller than 4 and leaves. 6 stays. 5 leaves. 6 stays, because it is not smaller. 9 stays, and 1 leaves.`,hints:[`Who is the last person who stayed? Keep a pointer to this node.`,`To take a node out, the node before it must point to the one after it.`,`If a node leaves, do not move your pointer. The next one must be compared with the same person.`],solution:`Keep a pointer to the last node that stayed. Look at the node after it. If it is smaller, jump over it: last.next = last.next.next, and don’t move. If not, it stays, so move to it. The first person always stays, so you don’t need a helper node here. Time O(n), memory O(1).`,tests:{sig:`ListNode keepGrowing(ListNode head)`,tests:[[[[4,2,6,5,6,9,1]],`[4,6,6,9]`],[[[3,2,1]],`[3]`],[[[2]],`[2]`],[[[3,3,1]],`[3,3]`],[[[1,2,1,4,2]],`[1,2,4]`],[[[4,4,1,5,5,4]],`[4,4,5,5]`],[[[5,1,4,1,4,2,6,2]],`[5,6]`],[[[4,8,1,7,7,5,5,8,8,3]],`[4,8,8,8]`],[[[4,7,6,4,9,2,3,5,8,2,1,1]],`[4,7,9]`],[[[5,5,7,1,2,10,12,10,7,3,11,5,5,4]],`[5,5,7,10,12]`],[[[10,15,13,15,9,2,1,6,5,8,5,10,14,14,2,3]],`[10,15,15]`]],seed:301,speed:`[493794,793644,998477,999450,999994,999994]`},answers:{java:`import java.util.*;

class Solution {
    static ListNode keepGrowing(ListNode head) {
        ListNode last = head;
        while (last.next != null) {
            if (last.next.val < last.val) last.next = last.next.next;
            else last = last.next;
        }
        return head;
    }
}
`,pseudo:`function keepGrowing(head)
    last = head
    while last.next is not none
        if last.next.val < last.val
            last.next = last.next.next
        else
            last = last.next
    return head`,python:`from prelude import *


def keep_growing(head):
    last = head
    while last.next is not None:
        if last.next.val < last.val:
            last.next = last.next.next
        else:
            last = last.next
    return head
`,cpp:`ListNode* keepGrowing(ListNode* head) {
    ListNode* last = head;
    while (last->next != nullptr) {
        if (last->next->val < last->val) last->next = last->next->next;
        else last = last->next;
    }
    return head;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode KeepGrowing(ListNode head) {
        ListNode last = head;
        while (last.next != null) {
            if (last.next.val < last.val) last.next = last.next.next;
            else last = last.next;
        }
        return head;
    }
}
`,c:`struct ListNode* keepGrowing(struct ListNode* head) {
    struct ListNode* last = head;
    while (last->next != NULL) {
        if (last->next->val < last->val) last->next = last->next->next;
        else last = last->next;
    }
    return head;
}
`}},n1302:{question:"A teacher looks at a line of children, which is a linked list, and counts **from the end**. The child at place `k` from the end may go to the front. The last child has place 1.\nChange only the arrows, and return the new first node. Try to do it in one walk.",limits:`- 1 to 100,000 nodes, values from 0 to 1,000,000
- k from 1 to the number of nodes`,note:`The second from the end is 3. It goes to the front: 3 5 1 7 8. In the second example the 4 is in front already.`,hints:[`To take a node out, you need the node before it. What if it is the first node?`,`Put a helper node in front. Then every child has somebody before them.`,`Let one pointer go ahead by k + 1 steps, and then move both until the first one is past the end.`],solution:`Put a helper node in front of the list. Two pointers start there. The first one goes k + 1 steps ahead. Then both move until the first one is past the end. Now the second one stands directly before the child. Take the child out, and put it between the helper and the old first node. If the child was the first one already, the same steps give the same list. Time O(n), memory O(1).`,tests:{sig:`ListNode toFront(ListNode head, int k)`,tests:[[[[5,1,7,3,8],2],`[3,5,1,7,8]`],[[[4,6],2],`[4,6]`],[[[2],1],`[2]`],[[[2,1,3],1],`[3,2,1]`],[[[2,1,1,4,1],2],`[4,2,1,1,1]`],[[[1,2,4,3,0,0],6],`[1,2,4,3,0,0]`],[[[3,3,6,4,5,3,6,4],2],`[6,3,3,6,4,5,3,4]`],[[[6,5,6,3,7,5,8,5,0,4],3],`[5,6,5,6,3,7,5,8,0,4]`],[[[3,2,7,9,2,9,8,3,2,3,10,9],5],`[3,3,2,7,9,2,9,8,2,3,10,9]`],[[[9,1,1,10,7,8,6,2,11,1,5,10,6,2],6],`[11,9,1,1,10,7,8,6,2,1,5,10,6,2]`],[[[6,2,4,12,4,14,8,9,4,3,6,7,12,9,13,4],6],`[6,6,2,4,12,4,14,8,9,4,3,7,12,9,13,4]`]],seed:302,speed:`#688971:f1be5935`},answers:{java:`import java.util.*;

class Solution {
    static ListNode toFront(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode front = dummy;
        ListNode back = dummy;
        for (int i = 0; i <= k; i++) front = front.next;
        while (front != null) {
            front = front.next;
            back = back.next;
        }
        ListNode child = back.next;
        back.next = child.next;
        child.next = dummy.next;
        dummy.next = child;
        return dummy.next;
    }
}
`,pseudo:`function toFront(head, k)
    dummy = new ListNode(0)
    dummy.next = head
    front = dummy
    back = dummy
    repeat k + 1 times
        front = front.next
    while front is not none
        front = front.next
        back = back.next
    child = back.next
    back.next = child.next
    child.next = dummy.next
    dummy.next = child
    return dummy.next`,python:`from prelude import *


def to_front(head, k):
    dummy = ListNode(0)
    dummy.next = head
    front = dummy
    back = dummy
    for _ in range(k + 1):
        front = front.next
    while front is not None:
        front = front.next
        back = back.next
    child = back.next
    back.next = child.next
    child.next = dummy.next
    dummy.next = child
    return dummy.next
`,cpp:`ListNode* toFront(ListNode* head, int k) {
    ListNode* dummy = new ListNode(0);
    dummy->next = head;
    ListNode* front = dummy;
    ListNode* back = dummy;
    for (int i = 0; i <= k; i++) front = front->next;
    while (front != nullptr) {
        front = front->next;
        back = back->next;
    }
    ListNode* child = back->next;
    back->next = child->next;
    child->next = dummy->next;
    dummy->next = child;
    return dummy->next;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode ToFront(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode front = dummy;
        ListNode back = dummy;
        for (int i = 0; i <= k; i++) front = front.next;
        while (front != null) {
            front = front.next;
            back = back.next;
        }
        ListNode child = back.next;
        back.next = child.next;
        child.next = dummy.next;
        dummy.next = child;
        return dummy.next;
    }
}
`,c:`struct ListNode* toFront(struct ListNode* head, int k) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    dummy->next = head;
    struct ListNode* front = dummy;
    struct ListNode* back = dummy;
    for (int i = 0; i <= k; i++) front = front->next;
    while (front != NULL) {
        front = front->next;
        back = back->next;
    }
    struct ListNode* child = back->next;
    back->next = child->next;
    child->next = dummy->next;
    dummy->next = child;
    return dummy->next;
}
`}},n1303:{question:`A list holds the parts of a bus tour, and each value is a number of minutes. A driver may drive at most \`limit\` minutes without a break.
Go through the list from the front. If the next part would bring the driver above the limit, put a new node with the value 0 before this part. This is a break, and after it the driver begins again with 0 minutes.
Return the list with all breaks.`,limits:`- 1 to 100,000 nodes, minutes from 1 to 1,000
- limit from 1,000 to 10,000 in the large tests, and never smaller than the longest part`,note:`30 + 40 = 70. With the 50 it would be 120, so there is a break before it. 50 + 20 = 70, and with 60 it would be 130, so there is a second break.`,hints:[`How do you put a new node between two nodes? Which two arrows change?`,`You need the node before the current one. Which pointer should you keep?`,`First let the new node point to the next part. Only then let the old node point to the new one.`],solution:`Keep a pointer to the last part that was driven, and the minutes since the last break. Look at the next part. If the minutes together are above the limit, make a node with 0, let it point to the next part, let the last node point to it, and set the minutes to 0. Then drive the part. No part is longer than the limit, so there is never a break at the beginning. Time O(n), memory O(1) apart from the new nodes.`,tests:{sig:`ListNode addBreaks(ListNode head, int limit)`,tests:[[[[30,40,50,20,60],90],`[30,40,0,50,20,0,60]`],[[[10,10],20],`[10,10]`],[[[1],7],`[1]`],[[[1,1,3],7],`[1,1,3]`],[[[4,4,3,2,2],10],`[4,4,0,3,2,2]`],[[[4,3,3,1,5,5],14],`[4,3,3,1,0,5,5]`],[[[5,2,1,4,1,3,3,5],10],`[5,2,1,0,4,1,3,0,3,5]`],[[[7,7,3,3,4,1,1,6,4,5],11],`[7,0,7,3,0,3,4,1,1,0,6,4,0,5]`],[[[9,4,1,10,10,7,1,2,5,1,6,5],21],`[9,4,1,0,10,10,0,7,1,2,5,1,0,6,5]`],[[[1,6,4,3,10,3,1,1,12,2,2,10,4,5],15],`[1,6,4,3,0,10,3,1,1,0,12,2,0,2,10,0,4,5]`],[[[1,9,13,2,1,1,15,1,13,8,5,4,5,14,5,7],15],`[1,9,0,13,2,0,1,1,0,15,0,1,13,0,8,5,0,4,5,0,14,0,5,7]`]],seed:303,speed:`#435441:a8f0521b`},answers:{java:`import java.util.*;

class Solution {
    static ListNode addBreaks(ListNode head, int limit) {
        ListNode last = head;
        int driven = head.val;
        while (last.next != null) {
            ListNode part = last.next;
            if (driven + part.val > limit) {
                ListNode pause = new ListNode(0);
                pause.next = part;
                last.next = pause;
                driven = 0;
            }
            driven += part.val;
            last = part;
        }
        return head;
    }
}
`,pseudo:`function addBreaks(head, limit)
    last = head
    driven = head.val
    while last.next is not none
        part = last.next
        if driven + part.val > limit
            pause = new ListNode(0)
            pause.next = part
            last.next = pause
            driven = 0
        driven = driven + part.val
        last = part
    return head`,python:`from prelude import *


def add_breaks(head, limit):
    last = head
    driven = head.val
    while last.next is not None:
        part = last.next
        if driven + part.val > limit:
            pause = ListNode(0)
            pause.next = part
            last.next = pause
            driven = 0
        driven += part.val
        last = part
    return head
`,cpp:`ListNode* addBreaks(ListNode* head, int limit) {
    ListNode* last = head;
    int driven = head->val;
    while (last->next != nullptr) {
        ListNode* part = last->next;
        if (driven + part->val > limit) {
            ListNode* pause = new ListNode(0);
            pause->next = part;
            last->next = pause;
            driven = 0;
        }
        driven += part->val;
        last = part;
    }
    return head;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode AddBreaks(ListNode head, int limit) {
        ListNode last = head;
        int driven = head.val;
        while (last.next != null) {
            ListNode part = last.next;
            if (driven + part.val > limit) {
                ListNode pause = new ListNode(0);
                pause.next = part;
                last.next = pause;
                driven = 0;
            }
            driven += part.val;
            last = part;
        }
        return head;
    }
}
`,c:`struct ListNode* addBreaks(struct ListNode* head, int limit) {
    struct ListNode* last = head;
    int driven = head->val;
    while (last->next != NULL) {
        struct ListNode* part = last->next;
        if (driven + part->val > limit) {
            struct ListNode* pause = calloc(1, sizeof(struct ListNode));
            pause->next = part;
            last->next = pause;
            driven = 0;
        }
        driven += part->val;
        last = part;
    }
    return head;
}
`}},n1304:{question:"Two lanes of cars, `a` and `b`, become one lane. Each value is the time when a car arrived, and each lane is sorted.\nNormally, the car with the smaller time goes first. If both are equal, the car from lane a goes first. But to be fair, **not more than two cars in a row** may come from the same lane, as long as there is a car in the other lane.\nReturn the new lane.",limits:`- 0 to 50,000 nodes in each lane, at least one node in total, times from 0 to 1,000,000`,note:`1 and 2 come from lane a. Now lane b must get a turn, so 5 comes next. Then 3 and 4 follow, and 6 at the end.`,hints:[`Begin with the normal way to merge two sorted lists, with a helper node in front.`,`Which two things must you remember to follow the new rule?`,`Remember the last lane, and how many cars in a row came from it. When one lane is empty, add the rest of the other one.`],solution:`Merge as usual with a helper node and a pointer to the last car. Also keep a number: how many cars in a row came from the same lane, and from which one. A positive number stands for lane a, and a negative one for lane b. If it is 2, lane b must go. If it is -2, lane a must go. In all other cases the smaller time goes, and a wins if they are equal. When one lane is empty, add the rest of the other lane with one arrow. Time O(n + m), memory O(1).`,tests:{sig:`ListNode oneLane(ListNode a, ListNode b)`,tests:[[[[1,2,3,4],[5,6]],`[1,2,5,3,4,6]`],[[[7],[1,7,8]],`[1,7,7,8]`],[[[1],[0,2,3]],`[0,1,2,3]`],[[[2,2,3],[]],`[2,2,3]`],[[[0,1,2,3,3],[1,2,3,3,4,4]],`[0,1,1,2,2,3,3,3,3,4,4]`],[[[0,0,1,4,4,5],[4]],`[0,0,4,1,4,4,5]`],[[[1,1,2,3,3,4,4,6],[0,1,3,5,6]],`[0,1,1,1,2,3,3,3,4,5,4,6,6]`],[[[1,2,2,2,2,3,5,6,8,8],[1,3,5,5,6,7,8,8]],`[1,1,2,2,3,2,2,5,3,5,5,6,6,7,8,8,8,8]`],[[[0,0,1,2,2,3,3,6,7,7,8,10],[0,1,3,3,4,7]],`[0,0,0,1,1,2,2,3,3,3,3,4,6,7,7,7,8,10]`],[[[0,1,1,1,4,6,7,8,8,8,10,11,12,12],[1,3,4,5,6,7]],`[0,1,1,1,1,3,4,4,5,6,6,7,7,8,8,8,10,11,12,12]`],[[[2,2,4,5,8,8,10,10,11,11,12,12,14,14,15,15],[2,6,7,7,9,13,13,15]],`[2,2,2,4,5,6,7,8,7,8,9,10,10,13,11,11,13,12,12,15,14,14,15,15]`]],seed:304,speed:`#689084:cdb78006`},answers:{java:`import java.util.*;

class Solution {
    static ListNode oneLane(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        int row = 0;
        while (a != null && b != null) {
            boolean takeA = a.val <= b.val;
            if (row == 2) takeA = false;
            if (row == -2) takeA = true;
            if (takeA) {
                tail.next = a;
                a = a.next;
                if (row > 0) row++;
                else row = 1;
            } else {
                tail.next = b;
                b = b.next;
                if (row < 0) row--;
                else row = -1;
            }
            tail = tail.next;
        }
        if (a != null) tail.next = a;
        else tail.next = b;
        return dummy.next;
    }
}
`,pseudo:`function oneLane(a, b)
    dummy = new ListNode(0)
    tail = dummy
    row = 0
    while a is not none and b is not none
        takeA = a.val <= b.val
        if row == 2
            takeA = false
        if row == -2
            takeA = true
        if takeA
            tail.next = a
            a = a.next
            if row > 0
                row = row + 1
            else
                row = 1
        else
            tail.next = b
            b = b.next
            if row < 0
                row = row - 1
            else
                row = -1
        tail = tail.next
    if a is not none
        tail.next = a
    else
        tail.next = b
    return dummy.next`,python:`from prelude import *


def one_lane(a, b):
    dummy = ListNode(0)
    tail = dummy
    row = 0
    while a is not None and b is not None:
        take_a = a.val <= b.val
        if row == 2:
            take_a = False
        if row == -2:
            take_a = True
        if take_a:
            tail.next = a
            a = a.next
            if row > 0:
                row += 1
            else:
                row = 1
        else:
            tail.next = b
            b = b.next
            if row < 0:
                row -= 1
            else:
                row = -1
        tail = tail.next
    if a is not None:
        tail.next = a
    else:
        tail.next = b
    return dummy.next
`,cpp:`ListNode* oneLane(ListNode* a, ListNode* b) {
    ListNode* dummy = new ListNode(0);
    ListNode* tail = dummy;
    int row = 0;
    while (a != nullptr && b != nullptr) {
        bool takeA = a->val <= b->val;
        if (row == 2) takeA = false;
        if (row == -2) takeA = true;
        if (takeA) {
            tail->next = a;
            a = a->next;
            if (row > 0) row++;
            else row = 1;
        } else {
            tail->next = b;
            b = b->next;
            if (row < 0) row--;
            else row = -1;
        }
        tail = tail->next;
    }
    if (a != nullptr) tail->next = a;
    else tail->next = b;
    return dummy->next;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static ListNode OneLane(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        int row = 0;
        while (a != null && b != null) {
            bool takeA = a.val <= b.val;
            if (row == 2) takeA = false;
            if (row == -2) takeA = true;
            if (takeA) {
                tail.next = a;
                a = a.next;
                if (row > 0) row++;
                else row = 1;
            } else {
                tail.next = b;
                b = b.next;
                if (row < 0) row--;
                else row = -1;
            }
            tail = tail.next;
        }
        if (a != null) tail.next = a;
        else tail.next = b;
        return dummy.next;
    }
}
`,c:`struct ListNode* oneLane(struct ListNode* a, struct ListNode* b) {
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    struct ListNode* tail = dummy;
    int row = 0;
    while (a != NULL && b != NULL) {
        bool takeA = a->val <= b->val;
        if (row == 2) takeA = false;
        if (row == -2) takeA = true;
        if (takeA) {
            tail->next = a;
            a = a->next;
            if (row > 0) row++;
            else row = 1;
        } else {
            tail->next = b;
            b = b->next;
            if (row < 0) row--;
            else row = -1;
        }
        tail = tail->next;
    }
    if (a != NULL) tail->next = a;
    else tail->next = b;
    return dummy->next;
}
`}}};export{e as default};