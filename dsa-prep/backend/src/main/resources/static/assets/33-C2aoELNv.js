var e={n1331:{question:"A show wants to invite the best `k` people of a test. But that would be unfair if somebody else has just as many points as the last person who is invited. So everybody with the same number of points is invited too.\nReturn how many people are invited. Try to do it without sorting all points.",limits:`- 1 to 100,000 people, points from 0 to 1,000,000
- k from 1 to the number of people`,note:`The best two have 90 and 80 points. But three people have 80 points. So 4 people are invited.`,hints:[`How many points does the person at place k have?`,`You don’t need the order of all others. Quickselect finds this one number.`,`When you know this number, one more walk is enough.`],solution:`Find the kth largest number of points with quickselect. In a sorted list it would stand at position n - k. Then walk over all people and count everybody who has at least so many points. Quickselect needs O(n) on average, and counting needs O(n). Memory O(1). In your own code, choose the pivot at random.`,tests:{sig:`int invited(int[] points, int k)`,tests:[[[[70,90,80,80,60,80],2],`4`],[[[5,5,5],1],`3`],[[[2],1],`1`],[[[4,4,2],2],`2`],[[[1,0,3,4,4],1],`2`],[[[2,4,1,1,4,4],2],`3`],[[[2,4,4,4,0,4,0,3],7],`8`],[[[4,2,0,4,3,0,4,3,2,2],7],`8`],[[[1,1,3,0,1,1,0,1,2,4,4,1],1],`2`],[[[4,4,0,2,4,4,0,2,2,0,1,1,0,3],4],`4`],[[[2,1,1,1,1,3,3,0,4,1,4,0,1,4,0,4],6],`6`]],seed:331,speed:`33386`},answers:{java:`import java.util.*;

class Solution {
    static int invited(int[] points, int k) {
        int limit = pick(points, points.length - k);
        int count = 0;
        for (int p : points) {
            if (p >= limit) count++;
        }
        return count;
    }

    static int pick(int[] a, int k) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo < hi) {
            int pivot = a[lo + (hi - lo) / 2];
            int lt = lo;
            int i = lo;
            int gt = hi;
            while (i <= gt) {
                int x = a[i];
                if (x < pivot) {
                    a[i] = a[lt];
                    a[lt] = x;
                    lt++;
                    i++;
                } else if (x > pivot) {
                    a[i] = a[gt];
                    a[gt] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) hi = lt - 1;
            else if (k > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
}
`,pseudo:`function invited(points, k)
    limit = pick(points, length(points) - k)
    count = 0
    for each p in points
        if p >= limit
            count = count + 1
    return count

function pick(a, k)
    lo = 0
    hi = length(a) - 1
    while lo < hi
        pivot = a[lo + floor((hi - lo) / 2)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt
            x = a[i]
            if x < pivot
                a[i] = a[lt]
                a[lt] = x
                lt = lt + 1
                i = i + 1
            else if x > pivot
                a[i] = a[gt]
                a[gt] = x
                gt = gt - 1
            else
                i = i + 1
        if k < lt
            hi = lt - 1
        else if k > gt
            lo = gt + 1
        else
            return pivot
    return a[lo]`,python:`from prelude import *


def invited(points, k):
    limit = pick(points, len(points) - k)
    count = 0
    for p in points:
        if p >= limit:
            count += 1
    return count


def pick(a, k):
    lo = 0
    hi = len(a) - 1
    while lo < hi:
        pivot = a[lo + ((hi - lo) // 2)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt:
            x = a[i]
            if x < pivot:
                a[i] = a[lt]
                a[lt] = x
                lt += 1
                i += 1
            elif x > pivot:
                a[i] = a[gt]
                a[gt] = x
                gt -= 1
            else:
                i += 1
        if k < lt:
            hi = lt - 1
        elif k > gt:
            lo = gt + 1
        else:
            return pivot
    return a[lo]
`,cpp:`int pick(vector<int>& a, int k) {
    int lo = 0;
    int hi = (int) a.size() - 1;
    while (lo < hi) {
        int pivot = a[lo + (hi - lo) / 2];
        int lt = lo;
        int i = lo;
        int gt = hi;
        while (i <= gt) {
            int x = a[i];
            if (x < pivot) {
                a[i] = a[lt];
                a[lt] = x;
                lt++;
                i++;
            } else if (x > pivot) {
                a[i] = a[gt];
                a[gt] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

int invited(vector<int>& points, int k) {
    int limit = pick(points, (int) points.size() - k);
    int count = 0;
    for (int p : points) {
        if (p >= limit) count++;
    }
    return count;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int Invited(int[] points, int k) {
        int limit = Pick(points, points.Length - k);
        int count = 0;
        foreach (int p in points) {
            if (p >= limit) count++;
        }
        return count;
    }

    static int Pick(int[] a, int k) {
        int lo = 0;
        int hi = a.Length - 1;
        while (lo < hi) {
            int pivot = a[lo + (hi - lo) / 2];
            int lt = lo;
            int i = lo;
            int gt = hi;
            while (i <= gt) {
                int x = a[i];
                if (x < pivot) {
                    a[i] = a[lt];
                    a[lt] = x;
                    lt++;
                    i++;
                } else if (x > pivot) {
                    a[i] = a[gt];
                    a[gt] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) hi = lt - 1;
            else if (k > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
}
`,c:`static int pick(int* a, int aSize, int k) {
    int lo = 0;
    int hi = aSize - 1;
    while (lo < hi) {
        int pivot = a[lo + (hi - lo) / 2];
        int lt = lo;
        int i = lo;
        int gt = hi;
        while (i <= gt) {
            int x = a[i];
            if (x < pivot) {
                a[i] = a[lt];
                a[lt] = x;
                lt++;
                i++;
            } else if (x > pivot) {
                a[i] = a[gt];
                a[gt] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

int invited(int* points, int pointsSize, int k) {
    int limit = pick(points, pointsSize, pointsSize - k);
    int count = 0;
    for (int i = 0; i < pointsSize; i++) {
        int p = points[i];
        if (p >= limit) count++;
    }
    return count;
}
`}},n1332:{question:"`k` guests leave a hotel at the same time, and each one needs their own taxi. Taxi i is busy for `busy[i]` more minutes, and then it needs `drive[i]` minutes to get to the hotel.\nReturn the smallest number of minutes after which all guests have a taxi at the hotel.",limits:`- 1 to 100,000 taxis, all minutes from 0 to 1,000,000
- k from 1 to the number of taxis`,note:`The taxis arrive after 9, 6, 10 and 22 minutes. The first two are there after 6 and 9 minutes, so the answer is 9.`,hints:[`When does each taxi arrive? Turn the two lists into one.`,`The k fastest taxis are enough. Which one of them decides?`,`You look for the kth smallest number. You don’t need the order of the others.`],solution:`Taxi i arrives after busy[i] + drive[i] minutes. The guests take the k taxis that arrive first, and the last of these decides. So the answer is the kth smallest sum. It would stand at position k - 1 of the sorted list, and quickselect finds it in O(n) on average. Memory O(n) for the sums.`,tests:{sig:`int allPickedUp(int[] busy, int[] drive, int k)`,tests:[[[[5,0,9,2],[4,6,1,20],2],`9`],[[[3],[0],1],`3`],[[[2],[0],1],`2`],[[[0,3,3],[0,3,1],3],`6`],[[[0,1,4,3,3],[0,3,3,0,0],5],`7`],[[[1,4,3,3,5,3],[0,0,4,0,4,5],4],`7`],[[[0,1,2,1,3,2,3,5],[3,1,2,1,1,1,4,5],6],`4`],[[[5,8,3,4,3,4,5,2,5,6],[4,7,0,3,8,8,0,2,0,5],1],`3`],[[[4,0,2,8,5,10,5,9,9,1,8,9],[8,0,9,1,0,1,2,10,10,3,3,0],7],`11`],[[[10,9,12,0,6,8,4,1,9,1,3,1,2,12],[12,2,8,10,5,6,9,7,4,5,10,12,2,6],9],`13`],[[[10,7,4,1,14,14,2,12,1,2,0,14,13,8,12,15],[15,2,4,9,11,14,5,12,9,2,15,15,7,2,5,8],12],`24`]],seed:332,speed:`941825`},answers:{java:`import java.util.*;

class Solution {
    static int allPickedUp(int[] busy, int[] drive, int k) {
        int[] arrive = new int[busy.length];
        for (int i = 0; i < busy.length; i++) arrive[i] = busy[i] + drive[i];
        return pick(arrive, k - 1);
    }

    static int pick(int[] a, int k) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo < hi) {
            int pivot = a[lo + (hi - lo) / 2];
            int lt = lo;
            int i = lo;
            int gt = hi;
            while (i <= gt) {
                int x = a[i];
                if (x < pivot) {
                    a[i] = a[lt];
                    a[lt] = x;
                    lt++;
                    i++;
                } else if (x > pivot) {
                    a[i] = a[gt];
                    a[gt] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) hi = lt - 1;
            else if (k > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
}
`,pseudo:`function allPickedUp(busy, drive, k)
    arrive = new array of length(busy) times 0
    for i from 0 to length(busy) - 1
        arrive[i] = busy[i] + drive[i]
    return pick(arrive, k - 1)

function pick(a, k)
    lo = 0
    hi = length(a) - 1
    while lo < hi
        pivot = a[lo + floor((hi - lo) / 2)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt
            x = a[i]
            if x < pivot
                a[i] = a[lt]
                a[lt] = x
                lt = lt + 1
                i = i + 1
            else if x > pivot
                a[i] = a[gt]
                a[gt] = x
                gt = gt - 1
            else
                i = i + 1
        if k < lt
            hi = lt - 1
        else if k > gt
            lo = gt + 1
        else
            return pivot
    return a[lo]`,python:`from prelude import *


def all_picked_up(busy, drive, k):
    arrive = [0] * len(busy)
    for i in range(len(busy)):
        arrive[i] = busy[i] + drive[i]
    return pick(arrive, k - 1)


def pick(a, k):
    lo = 0
    hi = len(a) - 1
    while lo < hi:
        pivot = a[lo + ((hi - lo) // 2)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt:
            x = a[i]
            if x < pivot:
                a[i] = a[lt]
                a[lt] = x
                lt += 1
                i += 1
            elif x > pivot:
                a[i] = a[gt]
                a[gt] = x
                gt -= 1
            else:
                i += 1
        if k < lt:
            hi = lt - 1
        elif k > gt:
            lo = gt + 1
        else:
            return pivot
    return a[lo]
`,cpp:`int pick(vector<int>& a, int k) {
    int lo = 0;
    int hi = (int) a.size() - 1;
    while (lo < hi) {
        int pivot = a[lo + (hi - lo) / 2];
        int lt = lo;
        int i = lo;
        int gt = hi;
        while (i <= gt) {
            int x = a[i];
            if (x < pivot) {
                a[i] = a[lt];
                a[lt] = x;
                lt++;
                i++;
            } else if (x > pivot) {
                a[i] = a[gt];
                a[gt] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

int allPickedUp(vector<int>& busy, vector<int>& drive, int k) {
    vector<int> arrive((int) busy.size());
    for (int i = 0; i < (int) busy.size(); i++) arrive[i] = busy[i] + drive[i];
    return pick(arrive, k - 1);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int AllPickedUp(int[] busy, int[] drive, int k) {
        int[] arrive = new int[busy.Length];
        for (int i = 0; i < busy.Length; i++) arrive[i] = busy[i] + drive[i];
        return Pick(arrive, k - 1);
    }

    static int Pick(int[] a, int k) {
        int lo = 0;
        int hi = a.Length - 1;
        while (lo < hi) {
            int pivot = a[lo + (hi - lo) / 2];
            int lt = lo;
            int i = lo;
            int gt = hi;
            while (i <= gt) {
                int x = a[i];
                if (x < pivot) {
                    a[i] = a[lt];
                    a[lt] = x;
                    lt++;
                    i++;
                } else if (x > pivot) {
                    a[i] = a[gt];
                    a[gt] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) hi = lt - 1;
            else if (k > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
}
`,c:`static int pick(int* a, int aSize, int k) {
    int lo = 0;
    int hi = aSize - 1;
    while (lo < hi) {
        int pivot = a[lo + (hi - lo) / 2];
        int lt = lo;
        int i = lo;
        int gt = hi;
        while (i <= gt) {
            int x = a[i];
            if (x < pivot) {
                a[i] = a[lt];
                a[lt] = x;
                lt++;
                i++;
            } else if (x > pivot) {
                a[i] = a[gt];
                a[gt] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

int allPickedUp(int* busy, int busySize, int* drive, int driveSize, int k) {
    int* arrive = calloc(busySize, sizeof(int));
    for (int i = 0; i < busySize; i++) arrive[i] = busy[i] + drive[i];
    return pick(arrive, busySize, k - 1);
}
`}},n1333:{question:"Many judges give points to a singer. To be fair, the `cut` lowest and the `cut` highest numbers don’t count.\nReturn the sum of all other points. If several judges gave the same points, it doesn’t matter which of them are left out.\nTry to do it without sorting all points.",limits:`- 1 to 100,000 judges, points from 0 to 1,000,000
- 2 × cut is smaller than the number of judges`,note:`The 2 and the 9 don’t count. 6 + 7 + 7 = 20.`,hints:[`Which number is the first one that counts, if the list were sorted? And which is the last one?`,`With these two borders, you can add up everything that lies between them. But be careful with equal numbers.`,`Take the sum of all numbers strictly between the borders. How many numbers have the value of a border and still count?`],solution:`Find the number a that would stand at position cut in the sorted list, and the number b at position n - 1 - cut. Bring each number into the borders: a number below a counts as a, and a number above b counts as b. The sum of these numbers is exactly the sum of the ones that count, plus cut times a, plus cut times b. So subtract cut × (a + b). This also handles equal numbers. Two times quickselect and one walk: O(n) on average, memory O(1).`,tests:{sig:`long fairSum(int[] points, int cut)`,tests:[[[[6,9,2,7,7],1],`20`],[[[4],0],`4`],[[[7],0],`7`],[[[9,0,0],0],`9`],[[[7,0,0,9,9],1],`16`],[[[1,9,0,2,3,1],1],`7`],[[[6,3,7,5,6,5,8,1],3],`11`],[[[5,3,2,1,3,7,6,5,3,8],3],`16`],[[[5,1,5,2,5,3,1,6,5,8,4,6],2],`35`],[[[0,4,6,6,1,4,4,2,9,5,1,1,4,5],1],`43`],[[[8,2,1,9,8,4,8,0,0,6,7,9,2,4,9,8],2],`67`]],seed:333,speed:`29914979067`},answers:{java:`import java.util.*;

class Solution {
    static long fairSum(int[] points, int cut) {
        int a = pick(points, cut);
        int b = pick(points, points.length - 1 - cut);
        long sum = 0;
        for (int p : points) {
            if (p < a) sum += a;
            else if (p > b) sum += b;
            else sum += p;
        }
        return sum - (long) cut * (a + b);
    }

    static int pick(int[] a, int k) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo < hi) {
            int pivot = a[lo + (hi - lo) / 2];
            int lt = lo;
            int i = lo;
            int gt = hi;
            while (i <= gt) {
                int x = a[i];
                if (x < pivot) {
                    a[i] = a[lt];
                    a[lt] = x;
                    lt++;
                    i++;
                } else if (x > pivot) {
                    a[i] = a[gt];
                    a[gt] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) hi = lt - 1;
            else if (k > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
}
`,pseudo:`function fairSum(points, cut)
    a = pick(points, cut)
    b = pick(points, length(points) - 1 - cut)
    sum = 0
    for each p in points
        if p < a
            sum = sum + a
        else if p > b
            sum = sum + b
        else
            sum = sum + p
    return sum - cut * (a + b)

function pick(a, k)
    lo = 0
    hi = length(a) - 1
    while lo < hi
        pivot = a[lo + floor((hi - lo) / 2)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt
            x = a[i]
            if x < pivot
                a[i] = a[lt]
                a[lt] = x
                lt = lt + 1
                i = i + 1
            else if x > pivot
                a[i] = a[gt]
                a[gt] = x
                gt = gt - 1
            else
                i = i + 1
        if k < lt
            hi = lt - 1
        else if k > gt
            lo = gt + 1
        else
            return pivot
    return a[lo]`,python:`from prelude import *


def fair_sum(points, cut):
    a = pick(points, cut)
    b = pick(points, len(points) - 1 - cut)
    total = 0
    for p in points:
        if p < a:
            total += a
        elif p > b:
            total += b
        else:
            total += p
    return total - cut * (a + b)


def pick(a, k):
    lo = 0
    hi = len(a) - 1
    while lo < hi:
        pivot = a[lo + ((hi - lo) // 2)]
        lt = lo
        i = lo
        gt = hi
        while i <= gt:
            x = a[i]
            if x < pivot:
                a[i] = a[lt]
                a[lt] = x
                lt += 1
                i += 1
            elif x > pivot:
                a[i] = a[gt]
                a[gt] = x
                gt -= 1
            else:
                i += 1
        if k < lt:
            hi = lt - 1
        elif k > gt:
            lo = gt + 1
        else:
            return pivot
    return a[lo]
`,cpp:`int pick(vector<int>& a, int k) {
    int lo = 0;
    int hi = (int) a.size() - 1;
    while (lo < hi) {
        int pivot = a[lo + (hi - lo) / 2];
        int lt = lo;
        int i = lo;
        int gt = hi;
        while (i <= gt) {
            int x = a[i];
            if (x < pivot) {
                a[i] = a[lt];
                a[lt] = x;
                lt++;
                i++;
            } else if (x > pivot) {
                a[i] = a[gt];
                a[gt] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

long long fairSum(vector<int>& points, int cut) {
    int a = pick(points, cut);
    int b = pick(points, (int) points.size() - 1 - cut);
    long long sum = 0;
    for (int p : points) {
        if (p < a) sum += a;
        else if (p > b) sum += b;
        else sum += p;
    }
    return sum - (long long) cut * (a + b);
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static long FairSum(int[] points, int cut) {
        int a = Pick(points, cut);
        int b = Pick(points, points.Length - 1 - cut);
        long sum = 0;
        foreach (int p in points) {
            if (p < a) sum += a;
            else if (p > b) sum += b;
            else sum += p;
        }
        return sum - (long) cut * (a + b);
    }

    static int Pick(int[] a, int k) {
        int lo = 0;
        int hi = a.Length - 1;
        while (lo < hi) {
            int pivot = a[lo + (hi - lo) / 2];
            int lt = lo;
            int i = lo;
            int gt = hi;
            while (i <= gt) {
                int x = a[i];
                if (x < pivot) {
                    a[i] = a[lt];
                    a[lt] = x;
                    lt++;
                    i++;
                } else if (x > pivot) {
                    a[i] = a[gt];
                    a[gt] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) hi = lt - 1;
            else if (k > gt) lo = gt + 1;
            else return pivot;
        }
        return a[lo];
    }
}
`,c:`static int pick(int* a, int aSize, int k) {
    int lo = 0;
    int hi = aSize - 1;
    while (lo < hi) {
        int pivot = a[lo + (hi - lo) / 2];
        int lt = lo;
        int i = lo;
        int gt = hi;
        while (i <= gt) {
            int x = a[i];
            if (x < pivot) {
                a[i] = a[lt];
                a[lt] = x;
                lt++;
                i++;
            } else if (x > pivot) {
                a[i] = a[gt];
                a[gt] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
    return a[lo];
}

long long fairSum(int* points, int pointsSize, int cut) {
    int a = pick(points, pointsSize, cut);
    int b = pick(points, pointsSize, pointsSize - 1 - cut);
    long long sum = 0;
    for (int i = 0; i < pointsSize; i++) {
        int p = points[i];
        if (p < a) sum += a;
        else if (p > b) sum += b;
        else sum += p;
    }
    return sum - (long long) cut * (a + b);
}
`}},n1334:{question:"A farmer has bags of flour, and `kilos[i]` is the weight of bag i. A bakery needs at least `need` kilos.\nReturn the smallest number of bags that is enough, or -1 if all bags together are not enough.\nSorting is allowed, but can you do it in O(n) on average?",limits:`- 1 to 100,000 bags with 1 to 10,000 kilos
- need from 1 to 1,000,000,000`,note:`The heaviest bags have 8 and 8 kilos. That is 16, which is not enough. With the bag of 5 kilos it is 21. So 3 bags are needed.`,hints:[`Which bags should the farmer take first?`,`Choose a pivot, and put all heavier bags on one side. How heavy are they together?`,`If the heavier bags are enough alone, look only at them. If not, take all of them, and look at the rest with a smaller need.`],solution:`The heaviest bags come first. With sorting it is easy: O(n log n). Now the faster way. Choose a pivot, and split the bags into heavier, equal and lighter ones. Add up the heavier ones. If they are enough, the answer is inside this zone, so go on there. If not, take all of them. Then try the equal ones: if they are enough, a division tells how many you need. If not, take them all too, and go on with the lighter ones. In each round only one zone is left, so it is O(n) on average, as in quickselect. Memory O(1).`,tests:{sig:`int fewestBags(int[] kilos, int need)`,tests:[[[[3,8,5,2,8],18],`3`],[[[1,2],4],`-1`],[[[2],5],`-1`],[[[5,3,9],3],`1`],[[[5,1,2,2,1],17],`-1`],[[[7,9,7,8,1,5],24],`3`],[[[1,7,8,1,1,6,9,4],9],`1`],[[[4,2,4,4,5,3,7,4,1,2],18],`4`],[[[1,1,9,9,7,4,4,7,8,4,8,9],6],`1`],[[[1,4,8,4,7,5,1,6,7,7,9,4,7,1],13],`2`],[[[7,8,4,3,1,4,4,2,2,9,7,8,9,8,9,5],55],`7`]],seed:334,speed:`36812`},answers:{java:`import java.util.*;

class Solution {
    static int fewestBags(int[] kilos, int need) {
        int lo = 0;
        int hi = kilos.length - 1;
        int bags = 0;
        while (lo <= hi) {
            int pivot = kilos[lo + (hi - lo) / 2];
            int gt = lo;
            int i = lo;
            int lt = hi;
            long heavy = 0;
            while (i <= lt) {
                int x = kilos[i];
                if (x > pivot) {
                    kilos[i] = kilos[gt];
                    kilos[gt] = x;
                    heavy += x;
                    gt++;
                    i++;
                } else if (x < pivot) {
                    kilos[i] = kilos[lt];
                    kilos[lt] = x;
                    lt--;
                } else {
                    i++;
                }
            }
            long same = (long) pivot * (lt - gt + 1);
            if (heavy >= need) {
                hi = gt - 1;
            } else if (heavy + same >= need) {
                int rest = need - (int) heavy;
                return bags + gt - lo + (rest + pivot - 1) / pivot;
            } else {
                need -= (int) (heavy + same);
                bags += lt - lo + 1;
                lo = lt + 1;
            }
        }
        return -1;
    }
}
`,pseudo:`function fewestBags(kilos, need)
    lo = 0
    hi = length(kilos) - 1
    bags = 0
    while lo <= hi
        pivot = kilos[lo + floor((hi - lo) / 2)]
        gt = lo
        i = lo
        lt = hi
        heavy = 0
        while i <= lt
            x = kilos[i]
            if x > pivot
                kilos[i] = kilos[gt]
                kilos[gt] = x
                heavy = heavy + x
                gt = gt + 1
                i = i + 1
            else if x < pivot
                kilos[i] = kilos[lt]
                kilos[lt] = x
                lt = lt - 1
            else
                i = i + 1
        same = pivot * (lt - gt + 1)
        if heavy >= need
            hi = gt - 1
        else if heavy + same >= need
            rest = need - heavy
            return bags + gt - lo + floor((rest + pivot - 1) / pivot)
        else
            need = need - (heavy + same)
            bags = bags + lt - lo + 1
            lo = lt + 1
    return -1`,python:`from prelude import *


def fewest_bags(kilos, need):
    lo = 0
    hi = len(kilos) - 1
    bags = 0
    while lo <= hi:
        pivot = kilos[lo + ((hi - lo) // 2)]
        gt = lo
        i = lo
        lt = hi
        heavy = 0
        while i <= lt:
            x = kilos[i]
            if x > pivot:
                kilos[i] = kilos[gt]
                kilos[gt] = x
                heavy += x
                gt += 1
                i += 1
            elif x < pivot:
                kilos[i] = kilos[lt]
                kilos[lt] = x
                lt -= 1
            else:
                i += 1
        same = pivot * (lt - gt + 1)
        if heavy >= need:
            hi = gt - 1
        elif heavy + same >= need:
            rest = need - heavy
            return bags + gt - lo + ((rest + pivot - 1) // pivot)
        else:
            need -= (heavy + same)
            bags += lt - lo + 1
            lo = lt + 1
    return -1
`,cpp:`int fewestBags(vector<int>& kilos, int need) {
    int lo = 0;
    int hi = (int) kilos.size() - 1;
    int bags = 0;
    while (lo <= hi) {
        int pivot = kilos[lo + (hi - lo) / 2];
        int gt = lo;
        int i = lo;
        int lt = hi;
        long long heavy = 0;
        while (i <= lt) {
            int x = kilos[i];
            if (x > pivot) {
                kilos[i] = kilos[gt];
                kilos[gt] = x;
                heavy += x;
                gt++;
                i++;
            } else if (x < pivot) {
                kilos[i] = kilos[lt];
                kilos[lt] = x;
                lt--;
            } else {
                i++;
            }
        }
        long long same = (long long) pivot * (lt - gt + 1);
        if (heavy >= need) {
            hi = gt - 1;
        } else if (heavy + same >= need) {
            int rest = need - (int) heavy;
            return bags + gt - lo + (rest + pivot - 1) / pivot;
        } else {
            need -= (int) (heavy + same);
            bags += lt - lo + 1;
            lo = lt + 1;
        }
    }
    return -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int FewestBags(int[] kilos, int need) {
        int lo = 0;
        int hi = kilos.Length - 1;
        int bags = 0;
        while (lo <= hi) {
            int pivot = kilos[lo + (hi - lo) / 2];
            int gt = lo;
            int i = lo;
            int lt = hi;
            long heavy = 0;
            while (i <= lt) {
                int x = kilos[i];
                if (x > pivot) {
                    kilos[i] = kilos[gt];
                    kilos[gt] = x;
                    heavy += x;
                    gt++;
                    i++;
                } else if (x < pivot) {
                    kilos[i] = kilos[lt];
                    kilos[lt] = x;
                    lt--;
                } else {
                    i++;
                }
            }
            long same = (long) pivot * (lt - gt + 1);
            if (heavy >= need) {
                hi = gt - 1;
            } else if (heavy + same >= need) {
                int rest = need - (int) heavy;
                return bags + gt - lo + (rest + pivot - 1) / pivot;
            } else {
                need -= (int) (heavy + same);
                bags += lt - lo + 1;
                lo = lt + 1;
            }
        }
        return -1;
    }
}
`,c:`int fewestBags(int* kilos, int kilosSize, int need) {
    int lo = 0;
    int hi = kilosSize - 1;
    int bags = 0;
    while (lo <= hi) {
        int pivot = kilos[lo + (hi - lo) / 2];
        int gt = lo;
        int i = lo;
        int lt = hi;
        long long heavy = 0;
        while (i <= lt) {
            int x = kilos[i];
            if (x > pivot) {
                kilos[i] = kilos[gt];
                kilos[gt] = x;
                heavy += x;
                gt++;
                i++;
            } else if (x < pivot) {
                kilos[i] = kilos[lt];
                kilos[lt] = x;
                lt--;
            } else {
                i++;
            }
        }
        long long same = (long long) pivot * (lt - gt + 1);
        if (heavy >= need) {
            hi = gt - 1;
        } else if (heavy + same >= need) {
            int rest = need - (int) heavy;
            return bags + gt - lo + (rest + pivot - 1) / pivot;
        } else {
            need -= (int) (heavy + same);
            bags += lt - lo + 1;
            lo = lt + 1;
        }
    }
    return -1;
}
`}}};export{e as default};