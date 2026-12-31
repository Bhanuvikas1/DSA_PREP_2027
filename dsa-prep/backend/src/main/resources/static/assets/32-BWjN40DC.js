var e={n1321:{question:"You walk down into a valley and up again on the other side, and you write down all heights. So the numbers in `h` first never go up, and then they never go down. One of the two parts can be missing.\nReturn all heights in sorted order, from the smallest to the largest. Do it in O(n), without a sort function.",limits:`- 1 to 100,000 heights from 0 to 1,000,000`,note:`The way down is 9 6 2, and the way up is 3 7 8. Together in order: 2 3 6 7 8 9.`,hints:[`Where is the largest number? There are only two places where it can be.`,`Look at both ends, and always take the larger one. This is merging, but from the outside.`,`Fill the answer from the back to the front.`],solution:`The list is made of two sorted parts: one is sorted backwards. The largest number that is left always stands at one of the two ends. So compare both ends, take the larger one, and write it to the last free place of the answer. Then move this end one step inside. This is the merge step of merge sort, only from the outside to the inside. Time O(n), memory O(n) for the answer.`,tests:{sig:`int[] sortValley(int[] h)`,tests:[[[[9,6,2,3,7,8]],`[2,3,6,7,8,9]`],[[[5,4,4]],`[4,4,5]`],[[[2]],`[2]`],[[[3,0,2]],`[0,2,3]`],[[[1,2,2,2,4]],`[1,2,2,2,4]`],[[[3,3,0,4,5,5]],`[0,3,3,4,5,5]`],[[[5,4,0,1,2,3,5,6]],`[0,1,2,3,4,5,5,6]`],[[[6,1,3,3,4,5,5,6,6,8]],`[1,3,3,4,5,5,6,6,6,8]`],[[[2,0,3,3,4,5,7,8,8,9,10,10]],`[0,2,3,3,4,5,7,8,8,9,10,10]`],[[[1,0,0,1,1,2,3,4,5,5,7,9,12,12]],`[0,0,1,1,1,2,3,4,5,5,7,9,12,12]`],[[[12,3,6,6,8,8,8,8,8,12,12,12,13,13,14,15]],`[3,6,6,8,8,8,8,8,12,12,12,12,13,13,14,15]`]],seed:321,speed:`#688887:46329b63`},answers:{java:`import java.util.*;

class Solution {
    static int[] sortValley(int[] h) {
        int[] answer = new int[h.length];
        int l = 0;
        int r = h.length - 1;
        for (int k = h.length - 1; k >= 0; k--) {
            if (h[l] > h[r]) {
                answer[k] = h[l];
                l++;
            } else {
                answer[k] = h[r];
                r--;
            }
        }
        return answer;
    }
}
`,pseudo:`function sortValley(h)
    answer = new array of length(h) times 0
    l = 0
    r = length(h) - 1
    for k from length(h) - 1 down to 0
        if h[l] > h[r]
            answer[k] = h[l]
            l = l + 1
        else
            answer[k] = h[r]
            r = r - 1
    return answer`,python:`from prelude import *


def sort_valley(h):
    answer = [0] * len(h)
    l = 0
    r = len(h) - 1
    for k in range(len(h) - 1, -1, -1):
        if h[l] > h[r]:
            answer[k] = h[l]
            l += 1
        else:
            answer[k] = h[r]
            r -= 1
    return answer
`,cpp:`vector<int> sortValley(vector<int>& h) {
    vector<int> answer((int) h.size());
    int l = 0;
    int r = (int) h.size() - 1;
    for (int k = (int) h.size() - 1; k >= 0; k--) {
        if (h[l] > h[r]) {
            answer[k] = h[l];
            l++;
        } else {
            answer[k] = h[r];
            r--;
        }
    }
    return answer;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int[] SortValley(int[] h) {
        int[] answer = new int[h.Length];
        int l = 0;
        int r = h.Length - 1;
        for (int k = h.Length - 1; k >= 0; k--) {
            if (h[l] > h[r]) {
                answer[k] = h[l];
                l++;
            } else {
                answer[k] = h[r];
                r--;
            }
        }
        return answer;
    }
}
`,c:`int* sortValley(int* h, int hSize, int* returnSize) {
    int* answer = calloc(hSize, sizeof(int));
    int l = 0;
    int r = hSize - 1;
    for (int k = hSize - 1; k >= 0; k--) {
        if (h[l] > h[r]) {
            answer[k] = h[l];
            l++;
        } else {
            answer[k] = h[r];
            r--;
        }
    }
    *returnSize = hSize;
    return answer;
}
`}},n1322:{question:`Lottery tickets hang in a linked list. Sort them by their **last digit** only, from 0 to 9. Tickets with the same last digit must keep their old order.
Return the first node. Change only the arrows.`,limits:`- 1 to 50,000 nodes, values from 0 to 1,000,000`,note:`The last digits are 2, 7, 0, 2, 7, 5. In order: 30, then 42 and 12, then 25, then 17 and 7. 42 stays before 12, because it was before it.`,hints:[`Which sorting method works well for a linked list, where you can’t jump to a position?`,`Cut the list in the middle, sort both halves, and merge them.`,`When two last digits are equal, which half must go first, so that the old order stays?`],solution:`Use merge sort. Find the middle with a slow and a fast pointer, cut there, and sort both halves in the same way. When you merge, compare only the last digits. If they are equal, take the ticket from the left half, because it was in front before. This keeps the old order, and such a sort is called stable. Time O(n log n), memory O(log n) for the calls. Another good way: ten small lists, one for each digit, and then connect them. That is even O(n).`,tests:{sig:`ListNode byLastDigit(ListNode head)`,tests:[[[[42,17,30,12,7,25]],`[30,42,12,25,17,7]`],[[[11,1,21]],`[11,1,21]`],[[[39]],`[39]`],[[[1,26,28]],`[1,26,28]`],[[[34,29,16,31,24]],`[31,34,24,16,29]`],[[[13,15,3,12,10,29]],`[10,12,13,3,15,29]`],[[[2,19,30,17,20,6,8,36]],`[30,20,2,6,36,17,8,19]`],[[[20,6,31,1,40,13,6,35,33,31]],`[20,40,31,1,31,13,33,35,6,6]`],[[[5,4,27,2,29,28,12,30,15,31,25,20]],`[30,20,31,2,12,4,5,15,25,27,28,29]`],[[[9,40,17,38,30,2,3,39,34,16,36,33,21,0]],`[40,30,0,21,2,3,33,34,16,36,17,38,9,39]`],[[[2,30,19,13,36,39,31,26,14,2,3,20,19,22,26,24]],`[30,20,31,2,2,22,13,3,14,24,36,26,26,19,39,19]`]],seed:322,speed:`#344256:838d54e`},answers:{java:`import java.util.*;

class Solution {
    static ListNode byLastDigit(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head;
        ListNode fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode half = slow.next;
        slow.next = null;
        ListNode a = byLastDigit(head);
        ListNode b = byLastDigit(half);
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        while (a != null && b != null) {
            if (a.val % 10 <= b.val % 10) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        if (a != null) tail.next = a;
        else tail.next = b;
        return dummy.next;
    }
}
`,pseudo:`function byLastDigit(head)
    if head is none or head.next is none
        return head
    slow = head
    fast = head.next
    while fast is not none and fast.next is not none
        slow = slow.next
        fast = fast.next.next
    half = slow.next
    slow.next = none
    a = byLastDigit(head)
    b = byLastDigit(half)
    dummy = new ListNode(0)
    tail = dummy
    while a is not none and b is not none
        if a.val % 10 <= b.val % 10
            tail.next = a
            a = a.next
        else
            tail.next = b
            b = b.next
        tail = tail.next
    if a is not none
        tail.next = a
    else
        tail.next = b
    return dummy.next`,python:`from prelude import *


def by_last_digit(head):
    if head is None or head.next is None:
        return head
    slow = head
    fast = head.next
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    half = slow.next
    slow.next = None
    a = by_last_digit(head)
    b = by_last_digit(half)
    dummy = ListNode(0)
    tail = dummy
    while a is not None and b is not None:
        if a.val % 10 <= b.val % 10:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    if a is not None:
        tail.next = a
    else:
        tail.next = b
    return dummy.next
`,cpp:`ListNode* byLastDigit(ListNode* head) {
    if (head == nullptr || head->next == nullptr) return head;
    ListNode* slow = head;
    ListNode* fast = head->next;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* half = slow->next;
    slow->next = nullptr;
    ListNode* a = byLastDigit(head);
    ListNode* b = byLastDigit(half);
    ListNode* dummy = new ListNode(0);
    ListNode* tail = dummy;
    while (a != nullptr && b != nullptr) {
        if (a->val % 10 <= b->val % 10) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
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
    public static ListNode ByLastDigit(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head;
        ListNode fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode half = slow.next;
        slow.next = null;
        ListNode a = ByLastDigit(head);
        ListNode b = ByLastDigit(half);
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        while (a != null && b != null) {
            if (a.val % 10 <= b.val % 10) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        if (a != null) tail.next = a;
        else tail.next = b;
        return dummy.next;
    }
}
`,c:`struct ListNode* byLastDigit(struct ListNode* head) {
    if (head == NULL || head->next == NULL) return head;
    struct ListNode* slow = head;
    struct ListNode* fast = head->next;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    struct ListNode* half = slow->next;
    slow->next = NULL;
    struct ListNode* a = byLastDigit(head);
    struct ListNode* b = byLastDigit(half);
    struct ListNode* dummy = calloc(1, sizeof(struct ListNode));
    struct ListNode* tail = dummy;
    while (a != NULL && b != NULL) {
        if (a->val % 10 <= b->val % 10) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    if (a != NULL) tail->next = a;
    else tail->next = b;
    return dummy->next;
}
`}},n1323:{question:"`price[i]` is the price of a phone on day i. A pair of days i < j is a big drop if the price on day j is lower than the price on day i by **more than** `k`.\nReturn the number of big drops.",limits:`- 1 to 100,000 days, prices from 0 to 1,000,000, k from 0 to 1,000,000`,note:`The pairs are 9 and 4, 9 and 1, 9 and 3, 4 and 1, 7 and 1, 7 and 3. The pair 9 and 7 doesn’t count: 2 is not more than 2. So there are 6.`,hints:[`Testing all pairs is too slow. How does merge sort count pairs between a left and a right part?`,`If both halves are sorted, the days inside them don’t matter any more. All left days come before all right days.`,`For each left price, count the right prices that are smaller than price - k. When the left price grows, can this number get smaller?`],solution:`Sort with merge sort, and count before each merge. All days of the left half come before all days of the right half. Both halves are sorted. Walk over the left prices from small to large. A second pointer j counts how many right prices are smaller than price - k. j only moves to the right, so counting costs O(n) for each level. Add up all counts. Then merge. Time O(n log n), memory O(n). The answer can be very large, so use a 64-bit number.`,tests:{sig:`long bigDrops(int[] price, int k)`,tests:[[[[9,4,7,1,3],2],`6`],[[[5,5,5],0],`0`],[[[2],1],`0`],[[[2,0,3],0],`1`],[[[3,2,0,2,0],3],`0`],[[[2,1,2,3,5,4],1],`0`],[[[6,4,5,6,6,4,5,6],3],`0`],[[[3,2,5,8,3,8,3,4,4,7],1],`9`],[[[10,7,4,0,1,10,4,0,3,2,4,5],1],`31`],[[[1,3,2,5,4,7,8,3,1,7,3,1,10,2],1],`27`],[[[8,10,4,11,4,12,7,13,4,15,11,13,7,2,5,9],2],`44`]],seed:323,speed:`2497734507`},answers:{java:`import java.util.*;

class Solution {
    static long bigDrops(int[] price, int k) {
        int[] tmp = new int[price.length];
        return sort(price, tmp, 0, price.length, k);
    }

    static long sort(int[] a, int[] tmp, int lo, int hi, int k) {
        if (hi - lo < 2) return 0;
        int mid = lo + (hi - lo) / 2;
        long count = sort(a, tmp, lo, mid, k) + sort(a, tmp, mid, hi, k);
        int j = mid;
        for (int i = lo; i < mid; i++) {
            while (j < hi && a[j] < a[i] - k) j++;
            count += j - mid;
        }
        int l = lo;
        int r = mid;
        for (int p = lo; p < hi; p++) {
            if (r == hi || l < mid && a[l] <= a[r]) {
                tmp[p] = a[l];
                l++;
            } else {
                tmp[p] = a[r];
                r++;
            }
        }
        for (int p = lo; p < hi; p++) a[p] = tmp[p];
        return count;
    }
}
`,pseudo:`function bigDrops(price, k)
    tmp = new array of length(price) times 0
    return sort(price, tmp, 0, length(price), k)

function sort(a, tmp, lo, hi, k)
    if hi - lo < 2
        return 0
    mid = lo + floor((hi - lo) / 2)
    count = sort(a, tmp, lo, mid, k) + sort(a, tmp, mid, hi, k)
    j = mid
    for i from lo to mid - 1
        while j < hi and a[j] < a[i] - k
            j = j + 1
        count = count + j - mid
    l = lo
    r = mid
    for p from lo to hi - 1
        if r == hi or l < mid and a[l] <= a[r]
            tmp[p] = a[l]
            l = l + 1
        else
            tmp[p] = a[r]
            r = r + 1
    for p from lo to hi - 1
        a[p] = tmp[p]
    return count`,python:`from prelude import *


def big_drops(price, k):
    tmp = [0] * len(price)
    return sort(price, tmp, 0, len(price), k)


def sort(a, tmp, lo, hi, k):
    if hi - lo < 2:
        return 0
    mid = lo + ((hi - lo) // 2)
    count = sort(a, tmp, lo, mid, k) + sort(a, tmp, mid, hi, k)
    j = mid
    for i in range(lo, mid):
        while j < hi and a[j] < a[i] - k:
            j += 1
        count += j - mid
    l = lo
    r = mid
    for p in range(lo, hi):
        if r == hi or l < mid and a[l] <= a[r]:
            tmp[p] = a[l]
            l += 1
        else:
            tmp[p] = a[r]
            r += 1
    for p in range(lo, hi):
        a[p] = tmp[p]
    return count
`,cpp:`long long sort(vector<int>& a, vector<int>& tmp, int lo, int hi, int k) {
    if (hi - lo < 2) return 0;
    int mid = lo + (hi - lo) / 2;
    long long count = sort(a, tmp, lo, mid, k) + sort(a, tmp, mid, hi, k);
    int j = mid;
    for (int i = lo; i < mid; i++) {
        while (j < hi && a[j] < a[i] - k) j++;
        count += j - mid;
    }
    int l = lo;
    int r = mid;
    for (int p = lo; p < hi; p++) {
        if (r == hi || l < mid && a[l] <= a[r]) {
            tmp[p] = a[l];
            l++;
        } else {
            tmp[p] = a[r];
            r++;
        }
    }
    for (int p = lo; p < hi; p++) a[p] = tmp[p];
    return count;
}

long long bigDrops(vector<int>& price, int k) {
    vector<int> tmp((int) price.size());
    return sort(price, tmp, 0, (int) price.size(), k);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long BigDrops(int[] price, int k) {
        int[] tmp = new int[price.Length];
        return Sort(price, tmp, 0, price.Length, k);
    }

    static long Sort(int[] a, int[] tmp, int lo, int hi, int k) {
        if (hi - lo < 2) return 0;
        int mid = lo + (hi - lo) / 2;
        long count = Sort(a, tmp, lo, mid, k) + Sort(a, tmp, mid, hi, k);
        int j = mid;
        for (int i = lo; i < mid; i++) {
            while (j < hi && a[j] < a[i] - k) j++;
            count += j - mid;
        }
        int l = lo;
        int r = mid;
        for (int p = lo; p < hi; p++) {
            if (r == hi || l < mid && a[l] <= a[r]) {
                tmp[p] = a[l];
                l++;
            } else {
                tmp[p] = a[r];
                r++;
            }
        }
        for (int p = lo; p < hi; p++) a[p] = tmp[p];
        return count;
    }
}
`,c:`static long long sort(int* a, int aSize, int* tmp, int lo, int hi, int k) {
    if (hi - lo < 2) return 0;
    int mid = lo + (hi - lo) / 2;
    long long count = sort(a, aSize, tmp, lo, mid, k) + sort(a, aSize, tmp, mid, hi, k);
    int j = mid;
    for (int i = lo; i < mid; i++) {
        while (j < hi && a[j] < a[i] - k) j++;
        count += j - mid;
    }
    int l = lo;
    int r = mid;
    for (int p = lo; p < hi; p++) {
        if (r == hi || l < mid && a[l] <= a[r]) {
            tmp[p] = a[l];
            l++;
        } else {
            tmp[p] = a[r];
            r++;
        }
    }
    for (int p = lo; p < hi; p++) a[p] = tmp[p];
    return count;
}

long long bigDrops(int* price, int priceSize, int k) {
    int* tmp = calloc(priceSize, sizeof(int));
    return sort(price, priceSize, tmp, 0, priceSize, k);
}
`}},n1324:{question:"`price[i]` is the price of a picture in year i. If you buy it in year i and sell it in a later year j for more money, your profit is price[j] - price[i].\nLook at **all** pairs i < j with a profit above 0. Return the sum of all these profits.",limits:`- 1 to 100,000 years, prices from 0 to 1,000,000`,note:`The pairs with a profit are 3 and 4 (1), 1 and 4 (3), and 1 and 2 (1). The sum is 5.`,hints:[`Think of merge sort. For one price of the right half, which prices of the left half give a profit?`,`If the left half is sorted, these are the first few prices. You need two things about them: how many there are, and their sum.`,`If c left prices with the sum s are smaller than x, then x adds c × x - s.`],solution:`Use merge sort. When you merge two sorted halves, all years of the left half come before the years of the right half. Keep the number and the sum of the left prices that were taken already. When a right price x is taken, exactly these left prices are smaller or equal. So all profits that end with x are count × x - sum. An equal price adds 0, so it doesn’t matter. Then go on merging. Time O(n log n), memory O(n). The sum can be about 10^15, so use 64-bit numbers.`,tests:{sig:`long allProfits(int[] price)`,tests:[[[[3,1,4,2]],`5`],[[[5,4,3]],`0`],[[[3]],`0`],[[[0,3,1]],`4`],[[[3,1,2,3,4]],`11`],[[[0,5,0,3,1,0]],`13`],[[[0,3,3,0,6,6,1,6]],`67`],[[[1,7,7,5,5,3,2,5,6,1]],`47`],[[[7,0,10,5,5,5,10,5,4,0,9,2]],`110`],[[[4,10,9,6,8,3,3,8,12,7,10,9,6,1]],`156`],[[[12,4,11,8,14,7,3,3,1,8,12,13,7,3,0,3]],`193`]],seed:324,speed:`830591033116658`},answers:{java:`import java.util.*;

class Solution {
    static long allProfits(int[] price) {
        int[] tmp = new int[price.length];
        return sort(price, tmp, 0, price.length);
    }

    static long sort(int[] a, int[] tmp, int lo, int hi) {
        if (hi - lo < 2) return 0;
        int mid = lo + (hi - lo) / 2;
        long total = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi);
        int l = lo;
        int r = mid;
        long sum = 0;
        for (int p = lo; p < hi; p++) {
            if (r == hi || l < mid && a[l] <= a[r]) {
                sum += a[l];
                tmp[p] = a[l];
                l++;
            } else {
                total += (long) (l - lo) * a[r] - sum;
                tmp[p] = a[r];
                r++;
            }
        }
        for (int p = lo; p < hi; p++) a[p] = tmp[p];
        return total;
    }
}
`,pseudo:`function allProfits(price)
    tmp = new array of length(price) times 0
    return sort(price, tmp, 0, length(price))

function sort(a, tmp, lo, hi)
    if hi - lo < 2
        return 0
    mid = lo + floor((hi - lo) / 2)
    total = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi)
    l = lo
    r = mid
    sum = 0
    for p from lo to hi - 1
        if r == hi or l < mid and a[l] <= a[r]
            sum = sum + a[l]
            tmp[p] = a[l]
            l = l + 1
        else
            total = total + (l - lo) * a[r] - sum
            tmp[p] = a[r]
            r = r + 1
    for p from lo to hi - 1
        a[p] = tmp[p]
    return total`,python:`from prelude import *


def all_profits(price):
    tmp = [0] * len(price)
    return sort(price, tmp, 0, len(price))


def sort(a, tmp, lo, hi):
    if hi - lo < 2:
        return 0
    mid = lo + ((hi - lo) // 2)
    total = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi)
    l = lo
    r = mid
    sum_ = 0
    for p in range(lo, hi):
        if r == hi or l < mid and a[l] <= a[r]:
            sum_ += a[l]
            tmp[p] = a[l]
            l += 1
        else:
            total += (l - lo) * a[r] - sum_
            tmp[p] = a[r]
            r += 1
    for p in range(lo, hi):
        a[p] = tmp[p]
    return total
`,cpp:`long long sort(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    if (hi - lo < 2) return 0;
    int mid = lo + (hi - lo) / 2;
    long long total = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi);
    int l = lo;
    int r = mid;
    long long sum = 0;
    for (int p = lo; p < hi; p++) {
        if (r == hi || l < mid && a[l] <= a[r]) {
            sum += a[l];
            tmp[p] = a[l];
            l++;
        } else {
            total += (long long) (l - lo) * a[r] - sum;
            tmp[p] = a[r];
            r++;
        }
    }
    for (int p = lo; p < hi; p++) a[p] = tmp[p];
    return total;
}

long long allProfits(vector<int>& price) {
    vector<int> tmp((int) price.size());
    return sort(price, tmp, 0, (int) price.size());
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long AllProfits(int[] price) {
        int[] tmp = new int[price.Length];
        return Sort(price, tmp, 0, price.Length);
    }

    static long Sort(int[] a, int[] tmp, int lo, int hi) {
        if (hi - lo < 2) return 0;
        int mid = lo + (hi - lo) / 2;
        long total = Sort(a, tmp, lo, mid) + Sort(a, tmp, mid, hi);
        int l = lo;
        int r = mid;
        long sum = 0;
        for (int p = lo; p < hi; p++) {
            if (r == hi || l < mid && a[l] <= a[r]) {
                sum += a[l];
                tmp[p] = a[l];
                l++;
            } else {
                total += (long) (l - lo) * a[r] - sum;
                tmp[p] = a[r];
                r++;
            }
        }
        for (int p = lo; p < hi; p++) a[p] = tmp[p];
        return total;
    }
}
`,c:`static long long sort(int* a, int aSize, int* tmp, int lo, int hi) {
    if (hi - lo < 2) return 0;
    int mid = lo + (hi - lo) / 2;
    long long total = sort(a, aSize, tmp, lo, mid) + sort(a, aSize, tmp, mid, hi);
    int l = lo;
    int r = mid;
    long long sum = 0;
    for (int p = lo; p < hi; p++) {
        if (r == hi || l < mid && a[l] <= a[r]) {
            sum += a[l];
            tmp[p] = a[l];
            l++;
        } else {
            total += (long long) (l - lo) * a[r] - sum;
            tmp[p] = a[r];
            r++;
        }
    }
    for (int p = lo; p < hi; p++) a[p] = tmp[p];
    return total;
}

long long allProfits(int* price, int priceSize) {
    int* tmp = calloc(priceSize, sizeof(int));
    return sort(price, priceSize, tmp, 0, priceSize);
}
`}}};export{e as default};