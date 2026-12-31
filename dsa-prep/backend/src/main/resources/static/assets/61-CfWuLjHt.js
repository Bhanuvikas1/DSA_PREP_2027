var e={n1611:{question:"There are `n` tasks, numbered from 0. Each `needs[i]` = [a, b] says that task b must be finished before task a can start. The list `done` holds all tasks that are finished already.\nReturn all tasks that you can start right now, from the smallest number to the largest. A finished task is not started again.",limits:`- 1 <= n <= 50,000, 0 to 100,000 different needs
- all numbers in done are different`,note:`Task 1 only needs task 0, and that is done. Task 4 needs nothing. Task 2 waits for 1, and task 3 still waits for 4.`,hints:[`For each task, one number is interesting: how many tasks is it still waiting for?`,`Go through all needs. If b is not done yet, a waits for one more.`,`A task can start if this number is 0 and the task is not done.`],solution:`You don’t need to know who waits for whom. For each task, count only how many of its needs are still open. First mark all tasks that are done. Then go through the needs: if b is not done, the counter of a goes up by 1. At the end, go through the tasks from the smallest to the largest, and take each one with the counter 0 that is not done yet. This counter is the heart of the topological order: there it goes down step by step. Time O(n + needs), memory O(n).`,tests:{sig:`List<Integer> canStart(int n, int[][] needs, int[] done)`,tests:[[[5,[[1,0],[2,1],[3,0],[3,4]],[0]],`[1,4]`],[[2,[[0,1],[1,0]],[]],`[]`],[[2,[[1,0],[0,1]],[]],`[]`],[[4,[[2,0],[1,0],[0,2],[3,0]],[]],`[]`],[[6,[[4,3],[4,5],[4,2],[0,3],[1,0]],[3,1,0]],`[2,5]`],[[7,[[2,3],[2,6],[6,2],[3,6],[4,3],[5,2],[0,4]],[1,5]],`[]`],[[9,[[4,1],[2,5],[2,0],[3,0],[7,8],[7,4],[7,1],[3,8],[1,8]],[6,0]],`[5,8]`],[[11,[[5,9],[8,2],[8,6],[2,3],[1,2],[10,1],[8,5],[0,4],[9,10]],[10]],`[3,4,6,7,9]`],[[12,[[1,8],[10,1],[3,0],[7,0],[6,1],[1,9],[10,5],[9,0],[1,11],[3,9],[2,3],[10,6]],[6,3,8,10,1]],`[0,2,4,5,11]`],[[12,[[9,4],[3,0],[3,11],[5,4],[5,8],[0,10],[10,3],[9,11],[1,6],[8,4],[10,7]],[1,7,4,6]],`[2,8,11]`],[[12,[[3,1],[11,0],[7,5],[11,7],[11,3],[4,9],[7,0],[0,5],[2,3],[11,5],[5,8],[8,10]],[9,8,3,6]],`[1,2,4,5,10]`]],seed:611,speed:`#58553:afbe8458`},answers:{java:`import java.util.*;

class Solution {
    static List<Integer> canStart(int n, int[][] needs, int[] done) {
        boolean[] finished = new boolean[n];
        int[] open = new int[n];
        for (int t : done) finished[t] = true;
        for (int[] p : needs) {
            if (!finished[p[1]]) open[p[0]]++;
        }
        List<Integer> result = new ArrayList<>();
        for (int t = 0; t < n; t++) {
            if (open[t] == 0 && !finished[t]) result.add(t);
        }
        return result;
    }
}
`,pseudo:`function canStart(n, needs, done)
    finished = new array of n times false
    open = new array of n times 0
    for each t in done
        finished[t] = true
    for each p in needs
        if not finished[p[1]]
            open[p[0]] = open[p[0]] + 1
    result = new list
    for t from 0 to n - 1
        if open[t] == 0 and not finished[t]
            result.add(t)
    return result`,python:`from prelude import *


def can_start(n, needs, done):
    finished = [False] * n
    open_ = [0] * n
    for t in done:
        finished[t] = True
    for p in needs:
        if not finished[p[1]]:
            open_[p[0]] += 1
    result = []
    for t in range(n):
        if open_[t] == 0 and not finished[t]:
            result.append(t)
    return result
`,cpp:`vector<int> canStart(int n, vector<vector<int>>& needs, vector<int>& done) {
    vector<bool> finished(n);
    vector<int> open(n);
    for (int t : done) finished[t] = true;
    for (auto& p : needs) {
        if (!finished[p[1]]) open[p[0]]++;
    }
    vector<int> result;
    for (int t = 0; t < n; t++) {
        if (open[t] == 0 && !finished[t]) result.push_back(t);
    }
    return result;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static List<int> CanStart(int n, int[][] needs, int[] done) {
        bool[] finished = new bool[n];
        int[] open = new int[n];
        foreach (int t in done) finished[t] = true;
        foreach (int[] p in needs) {
            if (!finished[p[1]]) open[p[0]]++;
        }
        List<int> result = new List<int>();
        for (int t = 0; t < n; t++) {
            if (open[t] == 0 && !finished[t]) result.Add(t);
        }
        return result;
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

int* canStart(int n, int** needs, int needsSize, int* needsColSize, int* done, int doneSize, int* returnSize) {
    bool* finished = calloc(n, sizeof(bool));
    int* open = calloc(n, sizeof(int));
    for (int i = 0; i < doneSize; i++) {
        int t = done[i];
        finished[t] = true;
    }
    for (int i = 0; i < needsSize; i++) {
        int* p = needs[i];
        if (!finished[p[1]]) open[p[0]]++;
    }
    List result = {0};
    for (int t = 0; t < n; t++) {
        if (open[t] == 0 && !finished[t]) list_add(&result, t);
    }
    *returnSize = result.last;
    return result.data;
}
`}},n1612:{question:"To build a house, there are `n` jobs, numbered from 0. Each job takes exactly one day. `needs[i]` = [a, b] says that job a can start only on a day after job b. There are enough workers, so any number of jobs can be done on the same day.\nReturn the smallest number of days for all jobs, or -1 if the jobs wait for each other in a circle.",limits:`- 1 <= n <= 50,000, 0 to 100,000 different needs`,note:`Day 1: jobs 0 and 5. Day 2: jobs 1 and 3. Day 3: job 2. Day 4: job 4, because it needs both 3 and 2.`,hints:[`Which jobs can you do on the first day?`,`After this day, which jobs become free? They are done on the next day.`,`Count the jobs that you do. If some are left and none is free, they wait in a circle.`],solution:`For each job, count how many needs are open, and keep a list of jobs that wait for it. All jobs with 0 open needs are done on day 1. When a job is done, the counter of each job that waits for it goes down by 1. If a counter comes to 0, this job is free on the next day. So go through the queue day by day: remember how many jobs are in it at the start of the day. At the end, compare the number of jobs that you did with n. If some are missing, they are in a circle or behind one, so return -1. Time O(n + needs), and the same memory.`,tests:{sig:`int daysToBuild(int n, int[][] needs)`,tests:[[[6,[[1,0],[2,1],[3,0],[4,3],[4,2]]],`4`],[[3,[[0,1],[1,2],[2,0]]],`-1`],[[2,[[0,1],[1,0]]],`-1`],[[4,[[2,3],[2,0],[2,1]]],`2`],[[6,[[1,4],[2,0],[3,1],[2,4],[3,4],[2,3],[2,1]]],`4`],[[7,[[2,5],[2,1],[0,6],[3,6],[4,3],[5,1],[4,1]]],`3`],[[9,[[5,4],[0,6],[1,6],[7,3],[7,0],[1,5],[2,7],[7,6],[2,5]]],`4`],[[11,[[7,6],[0,6],[9,3],[6,1],[3,9],[9,4],[2,3],[3,4],[6,10],[4,1],[9,2],[3,7]]],`-1`],[[12,[[9,2],[11,3],[5,1],[5,2],[8,7],[9,8],[0,8],[11,10],[4,7],[9,6],[9,3]]],`3`],[[12,[[7,3],[2,11],[8,9],[5,3],[10,7],[5,11],[9,11],[2,0],[3,2],[3,9],[3,5],[5,0]]],`-1`],[[12,[[1,2],[9,7],[7,3],[9,8],[4,3],[1,8],[8,0],[11,0],[4,2],[5,8],[5,11],[4,11],[1,11],[4,1]]],`4`]],seed:612,speed:`15`},answers:{java:`import java.util.*;

class Solution {
    static int daysToBuild(int n, int[][] needs) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        int[] open = new int[n];
        for (int[] p : needs) {
            next.get(p[1]).add(p[0]);
            open[p[0]]++;
        }
        int[] queue = new int[n];
        int size = 0, head = 0, days = 0;
        for (int i = 0; i < n; i++) {
            if (open[i] == 0) queue[size++] = i;
        }
        while (head < size) {
            int end = size;
            days++;
            while (head < end) {
                int job = queue[head++];
                for (int later : next.get(job)) {
                    open[later]--;
                    if (open[later] == 0) queue[size++] = later;
                }
            }
        }
        return size == n ? days : -1;
    }
}
`,pseudo:`function daysToBuild(n, needs)
    next = new list
    repeat n times
        next.add(new list)
    open = new array of n times 0
    for each p in needs
        next[p[1]].add(p[0])
        open[p[0]] = open[p[0]] + 1
    queue = new array of n times 0
    size = 0
    head = 0
    days = 0
    for i from 0 to n - 1
        if open[i] == 0
            queue[size] = i
            size = size + 1
    while head < size
        end = size
        days = days + 1
        while head < end
            job = queue[head]
            head = head + 1
            for each later in next[job]
                open[later] = open[later] - 1
                if open[later] == 0
                    queue[size] = later
                    size = size + 1
    return days if size == n else -1`,python:`from prelude import *


def days_to_build(n, needs):
    next_ = [[] for _ in range(n)]
    open_ = [0] * n
    for p in needs:
        next_[p[1]].append(p[0])
        open_[p[0]] += 1
    queue = [0] * n
    size = 0
    head = 0
    days = 0
    for i in range(n):
        if open_[i] == 0:
            queue[size] = i
            size += 1
    while head < size:
        end = size
        days += 1
        while head < end:
            job = queue[head]
            head += 1
            for later in next_[job]:
                open_[later] -= 1
                if open_[later] == 0:
                    queue[size] = later
                    size += 1
    return days if size == n else -1
`,cpp:`int daysToBuild(int n, vector<vector<int>>& needs) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    vector<int> open(n);
    for (auto& p : needs) {
        next[p[1]].push_back(p[0]);
        open[p[0]]++;
    }
    vector<int> queue(n);
    int size = 0, head = 0, days = 0;
    for (int i = 0; i < n; i++) {
        if (open[i] == 0) queue[size++] = i;
    }
    while (head < size) {
        int end = size;
        days++;
        while (head < end) {
            int job = queue[head++];
            for (int later : next[job]) {
                open[later]--;
                if (open[later] == 0) queue[size++] = later;
            }
        }
    }
    return size == n ? days : -1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int DaysToBuild(int n, int[][] needs) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        int[] open = new int[n];
        foreach (int[] p in needs) {
            next[p[1]].Add(p[0]);
            open[p[0]]++;
        }
        int[] queue = new int[n];
        int size = 0, head = 0, days = 0;
        for (int i = 0; i < n; i++) {
            if (open[i] == 0) queue[size++] = i;
        }
        while (head < size) {
            int end = size;
            days++;
            while (head < end) {
                int job = queue[head++];
                foreach (int later in next[job]) {
                    open[later]--;
                    if (open[later] == 0) queue[size++] = later;
                }
            }
        }
        return size == n ? days : -1;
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

int daysToBuild(int n, int** needs, int needsSize, int* needsColSize) {
    List* next = calloc(n, sizeof(List));
    int* open = calloc(n, sizeof(int));
    for (int j = 0; j < needsSize; j++) {
        int* p = needs[j];
        list_add(&next[p[1]], p[0]);
        open[p[0]]++;
    }
    int* queue = calloc(n, sizeof(int));
    int size = 0, head = 0, days = 0;
    for (int i = 0; i < n; i++) {
        if (open[i] == 0) queue[size++] = i;
    }
    while (head < size) {
        int end = size;
        days++;
        while (head < end) {
            int job = queue[head++];
            for (int j = 0; j < next[job].last; j++) {
                int later = next[job].data[j];
                open[later]--;
                if (open[later] == 0) queue[size++] = later;
            }
        }
    }
    return size == n ? days : -1;
}
`}},n1613:{question:"You found an old recipe with `n` steps, numbered from 0, but the pages are mixed. From the text you know some rules: `rules[i]` = [a, b] says that step a comes before step b.\nReturn 0 if no order follows all rules, 1 if there is exactly one such order, and 2 if there are two or more.",limits:`- 1 <= n <= 50,000, 0 to 100,000 different rules`,note:`The only order is 2, 0, 3, 1. In the second example, 0 is first, but then 1 and 2 can be in any order, so the answer is 2.`,hints:[`Build the order step by step. When do you have a choice?`,`If two steps are free at the same moment, both of them can come next. So there are at least two orders.`,`But don’t return 2 too early. A circle later on would still make the answer 0.`],solution:`Count for each step how many steps must come before it. All steps with 0 are free. Take one free step after the other. If more than one step is free at the same moment, you have a choice, so there is more than one order. Remember this, but don’t stop: later there can still be a circle, and then there is no order at all. When a step is taken, the counters of the steps behind it go down. At the end: if not all steps were taken, return 0. If there was ever a choice, return 2. If not, return 1. Time O(n + rules), and the same memory.`,tests:{sig:`int howManyOrders(int n, int[][] rules)`,tests:[[[4,[[2,0],[0,3],[3,1],[2,1]]],`1`],[[3,[[0,1],[0,2]]],`2`],[[3,[[1,2],[1,0]]],`2`],[[5,[[4,0],[1,3],[3,1],[2,1],[3,4]]],`0`],[[2,[[0,1]]],`1`],[[3,[[1,0],[2,0],[1,2]]],`1`],[[5,[[3,0],[0,1],[0,4],[3,1],[4,2],[3,4],[1,2],[4,1]]],`1`],[[2,[[1,0]]],`1`],[[4,[[1,2],[1,3]]],`2`],[[6,[[2,3],[0,3],[1,5],[1,2],[3,5],[1,3]]],`2`],[[3,[[2,1],[0,2]]],`1`]],seed:613,speed:`1`},answers:{java:`import java.util.*;

class Solution {
    static int howManyOrders(int n, int[][] rules) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        int[] open = new int[n];
        for (int[] rule : rules) {
            next.get(rule[0]).add(rule[1]);
            open[rule[1]]++;
        }
        int[] queue = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            if (open[i] == 0) queue[size++] = i;
        }
        boolean choice = false;
        int head = 0;
        while (head < size) {
            if (size - head > 1) choice = true;
            int step = queue[head++];
            for (int later : next.get(step)) {
                open[later]--;
                if (open[later] == 0) queue[size++] = later;
            }
        }
        if (size < n) return 0;
        return choice ? 2 : 1;
    }
}
`,pseudo:`function howManyOrders(n, rules)
    next = new list
    repeat n times
        next.add(new list)
    open = new array of n times 0
    for each rule in rules
        next[rule[0]].add(rule[1])
        open[rule[1]] = open[rule[1]] + 1
    queue = new array of n times 0
    size = 0
    for i from 0 to n - 1
        if open[i] == 0
            queue[size] = i
            size = size + 1
    choice = false
    head = 0
    while head < size
        if size - head > 1
            choice = true
        step = queue[head]
        head = head + 1
        for each later in next[step]
            open[later] = open[later] - 1
            if open[later] == 0
                queue[size] = later
                size = size + 1
    if size < n
        return 0
    return 2 if choice else 1`,python:`from prelude import *


def how_many_orders(n, rules):
    next_ = [[] for _ in range(n)]
    open_ = [0] * n
    for rule in rules:
        next_[rule[0]].append(rule[1])
        open_[rule[1]] += 1
    queue = [0] * n
    size = 0
    for i in range(n):
        if open_[i] == 0:
            queue[size] = i
            size += 1
    choice = False
    head = 0
    while head < size:
        if size - head > 1:
            choice = True
        step = queue[head]
        head += 1
        for later in next_[step]:
            open_[later] -= 1
            if open_[later] == 0:
                queue[size] = later
                size += 1
    if size < n:
        return 0
    return 2 if choice else 1
`,cpp:`int howManyOrders(int n, vector<vector<int>>& rules) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    vector<int> open(n);
    for (auto& rule : rules) {
        next[rule[0]].push_back(rule[1]);
        open[rule[1]]++;
    }
    vector<int> queue(n);
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (open[i] == 0) queue[size++] = i;
    }
    bool choice = false;
    int head = 0;
    while (head < size) {
        if (size - head > 1) choice = true;
        int step = queue[head++];
        for (int later : next[step]) {
            open[later]--;
            if (open[later] == 0) queue[size++] = later;
        }
    }
    if (size < n) return 0;
    return choice ? 2 : 1;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int HowManyOrders(int n, int[][] rules) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        int[] open = new int[n];
        foreach (int[] rule in rules) {
            next[rule[0]].Add(rule[1]);
            open[rule[1]]++;
        }
        int[] queue = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            if (open[i] == 0) queue[size++] = i;
        }
        bool choice = false;
        int head = 0;
        while (head < size) {
            if (size - head > 1) choice = true;
            int step = queue[head++];
            foreach (int later in next[step]) {
                open[later]--;
                if (open[later] == 0) queue[size++] = later;
            }
        }
        if (size < n) return 0;
        return choice ? 2 : 1;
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

int howManyOrders(int n, int** rules, int rulesSize, int* rulesColSize) {
    List* next = calloc(n, sizeof(List));
    int* open = calloc(n, sizeof(int));
    for (int j = 0; j < rulesSize; j++) {
        int* rule = rules[j];
        list_add(&next[rule[0]], rule[1]);
        open[rule[1]]++;
    }
    int* queue = calloc(n, sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (open[i] == 0) queue[size++] = i;
    }
    bool choice = false;
    int head = 0;
    while (head < size) {
        if (size - head > 1) choice = true;
        int step = queue[head++];
        for (int j = 0; j < next[step].last; j++) {
            int later = next[step].data[j];
            open[later]--;
            if (open[later] == 0) queue[size++] = later;
        }
    }
    if (size < n) return 0;
    return choice ? 2 : 1;
}
`}},n1614:{question:"In an office, some forms can only be signed after others. There are `n` forms, numbered from 0, and `needs[i]` = [a, b] says that form b must be signed before form a. Some forms wait for each other in a circle, so they can never be signed. Forms that wait for such a form can never be signed either.\nReturn how many forms can never be signed.",limits:`- 1 <= n <= 50,000, 0 to 100,000 different needs`,note:`Forms 1 and 2 wait for each other. Form 0 waits for 1, and form 3 waits for 2. So these four are never signed. Forms 5 and 4 are fine.`,hints:[`Don’t look for the circles. Look for the forms that can be signed.`,`Sign all forms that need nothing. Which ones can be signed after that?`,`If nothing more can be signed, all forms that are left wait for ever.`],solution:`Finding all circles, and everything that hangs behind them, is difficult. The opposite is easy: find all forms that can be signed. Count for each form how many needs are open. Sign all forms with 0. After each signature, the counters of the forms that wait for it go down by 1, and new forms may come to 0. If the queue is empty, nothing more can happen. All forms that were never in the queue wait for ever. So the answer is n minus the number of signed forms. Time O(n + needs), and the same memory.`,tests:{sig:`int neverSigned(int n, int[][] needs)`,tests:[[[6,[[0,1],[1,2],[2,1],[3,2],[4,5]]],`4`],[[2,[[0,1]]],`0`],[[2,[[1,0]]],`0`],[[4,[[1,3],[3,0],[1,0]]],`0`],[[6,[[4,2],[0,4],[3,0],[0,3],[3,1],[5,3]]],`3`],[[7,[[0,1],[5,0],[1,4],[5,4],[3,0],[6,4],[3,1]]],`0`],[[9,[[6,0],[4,6],[5,2],[8,4],[1,0],[2,1],[8,5],[3,0],[6,3]]],`0`],[[11,[[1,0],[6,9],[1,10],[8,3],[9,6],[9,4],[7,5],[9,7],[10,5],[4,1]]],`2`],[[12,[[11,8],[9,4],[8,10],[8,4],[9,1],[5,8],[11,9],[4,2],[10,2],[6,4],[6,8],[8,7]]],`0`],[[12,[[7,10],[8,0],[7,3],[5,3],[7,6],[10,2],[9,0],[5,2],[11,1],[5,0]]],`0`],[[12,[[8,0],[10,4],[10,5],[6,5],[4,1],[9,4],[10,9],[9,1],[8,3],[3,7],[7,6]]],`0`]],seed:614,speed:`46`},answers:{java:`import java.util.*;

class Solution {
    static int neverSigned(int n, int[][] needs) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < n; i++) next.add(new ArrayList<>());
        int[] open = new int[n];
        for (int[] p : needs) {
            next.get(p[1]).add(p[0]);
            open[p[0]]++;
        }
        int[] queue = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            if (open[i] == 0) queue[size++] = i;
        }
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            for (int later : next.get(now)) {
                open[later]--;
                if (open[later] == 0) queue[size++] = later;
            }
        }
        return n - size;
    }
}
`,pseudo:`function neverSigned(n, needs)
    next = new list
    repeat n times
        next.add(new list)
    open = new array of n times 0
    for each p in needs
        next[p[1]].add(p[0])
        open[p[0]] = open[p[0]] + 1
    queue = new array of n times 0
    size = 0
    for i from 0 to n - 1
        if open[i] == 0
            queue[size] = i
            size = size + 1
    head = 0
    while head < size
        now = queue[head]
        head = head + 1
        for each later in next[now]
            open[later] = open[later] - 1
            if open[later] == 0
                queue[size] = later
                size = size + 1
    return n - size`,python:`from prelude import *


def never_signed(n, needs):
    next_ = [[] for _ in range(n)]
    open_ = [0] * n
    for p in needs:
        next_[p[1]].append(p[0])
        open_[p[0]] += 1
    queue = [0] * n
    size = 0
    for i in range(n):
        if open_[i] == 0:
            queue[size] = i
            size += 1
    head = 0
    while head < size:
        now = queue[head]
        head += 1
        for later in next_[now]:
            open_[later] -= 1
            if open_[later] == 0:
                queue[size] = later
                size += 1
    return n - size
`,cpp:`int neverSigned(int n, vector<vector<int>>& needs) {
    vector<vector<int>> next;
    for (int i = 0; i < n; i++) next.push_back({});
    vector<int> open(n);
    for (auto& p : needs) {
        next[p[1]].push_back(p[0]);
        open[p[0]]++;
    }
    vector<int> queue(n);
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (open[i] == 0) queue[size++] = i;
    }
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int later : next[now]) {
            open[later]--;
            if (open[later] == 0) queue[size++] = later;
        }
    }
    return n - size;
}
`,csharp:`using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public static int NeverSigned(int n, int[][] needs) {
        List<List<int>> next = new List<List<int>>();
        for (int i = 0; i < n; i++) next.Add(new List<int>());
        int[] open = new int[n];
        foreach (int[] p in needs) {
            next[p[1]].Add(p[0]);
            open[p[0]]++;
        }
        int[] queue = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            if (open[i] == 0) queue[size++] = i;
        }
        int head = 0;
        while (head < size) {
            int now = queue[head++];
            foreach (int later in next[now]) {
                open[later]--;
                if (open[later] == 0) queue[size++] = later;
            }
        }
        return n - size;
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

int neverSigned(int n, int** needs, int needsSize, int* needsColSize) {
    List* next = calloc(n, sizeof(List));
    int* open = calloc(n, sizeof(int));
    for (int j = 0; j < needsSize; j++) {
        int* p = needs[j];
        list_add(&next[p[1]], p[0]);
        open[p[0]]++;
    }
    int* queue = calloc(n, sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (open[i] == 0) queue[size++] = i;
    }
    int head = 0;
    while (head < size) {
        int now = queue[head++];
        for (int j = 0; j < next[now].last; j++) {
            int later = next[now].data[j];
            open[later]--;
            if (open[later] == 0) queue[size++] = later;
        }
    }
    return n - size;
}
`}}};export{e as default};