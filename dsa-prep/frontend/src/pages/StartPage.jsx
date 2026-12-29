import { dayLink, todayOf } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';
import Banner from '../components/Banner.jsx';
import Growth from '../components/Growth.jsx';
import Quiz from '../components/Quiz.jsx';
import ReportMistake from '../components/ReportMistake.jsx';
import Steps from '../components/Steps.jsx';
import { Code } from '../components/Text.jsx';
import Visual from '../components/Visual.jsx';
import Words from '../components/Words.jsx';

const Picture = ({ children }) => <div className="picture"><p>{children}</p></div>;

const SIGNS = [
  ['a = 5', 'Put 5 into the box a. One = means "becomes".'],
  ['a == 5', 'A question: is a equal to 5? != asks: is it different?'],
  ['length(a)', 'How many items the array or text a has. For lists, sets and maps we write size(a).'],
  ['for i from 0 to 3', 'Do the steps below with i = 0, 1, 2 and 3. The last number is included.'],
  ['a[2 to 5]', 'The part from position 2 to position 5. Both ends are included.'],
  ['none', 'Nothing. Other names for it are null, nil or None.'],
  ['new map', 'An empty hash map. In the same way: new list, new set, new stack, new queue.'],
  ['count[x] or 0', 'What the map has stored for x, or 0 if x is not in it.'],
  ['new min-heap', 'A heap with the smallest item on top. A max-heap has the largest on top.'],
  ['floor(7 / 2)', 'Divide and round down, so this is 3.'],
  ['7 % 2', 'What is left after dividing, so this is 1.'],
  ["c - 'a'", 'The place of the letter c in the alphabet: 0 for a, 1 for b, up to 25 for z.'],
  ['infinity', 'Larger than every number. In real code, use a very large number.'],
  ['2^n', '2 times 2 times 2, n times.'],
  ['a AND b, a OR b, a XOR b', 'Work on the single bits of two numbers. The lesson on bits explains them.'],
  ['bit i of x', 'Is the bit at place i of x a 1 or a 0? In "x with bit i on", that bit is 1.'],
];

const PAGES = [
  ['What is DSA?', (
    <>
      <h3>Two ideas, no magic</h3>
      <Picture>You have 500 books in a pile on the floor, and a friend wants one of them. You may have to look at all 500. If the books stand on a shelf in order, you find it in seconds. You did not get faster. You only stored the books in a better way.</Picture>
      <p><b>A data structure is a way to store things</b>, such as the pile or the shelf. <b>An algorithm is a list of steps</b> to get something done, like a recipe. DSA means data structures and algorithms: how to store things well, and which steps to take.</p>
      <p>Interviewers ask about it because they want to see how you think. You don&apos;t need to be good at maths. You need a small number of ideas, about 24 of them, and you learn them here one by one.</p>
      <Quiz turn={1} quiz={{ ask: 'What is an algorithm?', options: ['A list of steps that solves a task', 'A programming language', 'A very fast computer'], why: 'A recipe for a cake is an algorithm too.' }} />
    </>
  )],
  ['Boxes and lists', (
    <>
      <h3>Where a program keeps things</h3>
      <Picture>A variable is a box with a name on it. You can look into it, or put something else in. An array is a row of such boxes, like letterboxes in a house. They have numbers, so you can go straight to any of them.</Picture>
      <Visual frames={[
        { say: 'Here is an array with four numbers. The small number under each box is its position. Counting starts at 0.', rows: [['ages', '12^0 7^1 30^2 9^3']] },
        { say: 'ages[2] means: the box at position 2. The computer goes there in one step, even if there are a million boxes.', rows: [['ages', '12^0 7^1 *30^2 9^3']] },
        { say: 'ages[1] = 8 puts a new number in the box at position 1. The 7 is gone.', rows: [['ages', '12^0 *8^1 30^2 9^3']] },
      ]} />
      <Code code={'// one box\nage = 12\n\n// a row of four boxes\nages = [12, 7, 30, 9]\n\n// change the second box\nages[1] = 8'} />
      <Quiz turn={2} quiz={{ ask: 'An array has 4 boxes. What is the position of the last one?', options: ['3', '4', '1'], why: 'Counting starts at 0, so the positions are 0, 1, 2 and 3. Position 4 does not exist, and using it is a very common mistake.' }} />
    </>
  )],
  ['Loops and choices', (
    <>
      <h3>Doing something again and again</h3>
      <Picture>You look for the oldest person in a queue. You go from one person to the next. You remember only the highest age so far. When somebody is older, you remember the new age.</Picture>
      <p>&quot;Go from one to the next&quot; is a <b>loop</b>. &quot;When somebody is older&quot; is a <b>choice</b>, written with <code>if</code>.</p>
      <Visual frames={[
        { say: 'Start with the first person: 12 is the highest so far.', rows: [['ages', '*12 7 30 9'], ['vars', 'highest=12']] },
        { say: '7 is not higher than 12. Nothing changes.', rows: [['ages', '~12 *7 30 9'], ['vars', 'highest=12']] },
        { say: '30 is higher than 12. Remember 30.', rows: [['ages', '~12 ~7 *30 9'], ['vars', 'highest=30']] },
        { say: '9 is not higher. Everybody was asked, so the answer is 30.', rows: [['ages', '~12 ~7 ~30 *9'], ['vars', 'highest=30']] },
      ]} />
      <Code code={'highest = ages[0]\n// go from one to the next\nfor i from 1 to length(ages) - 1\n    // is this one older? then remember it\n    if ages[i] > highest\n        highest = ages[i]'} />
    </>
  )],
  ['Functions', (
    <>
      <h3>Give a list of steps a name</h3>
      <Picture>A coffee machine: you put in beans and water, press a button, and get coffee. You don&apos;t need to know what happens inside. A function is such a machine. It gets something, works, and gives something back.</Picture>
      <Code code={'function twice(x)\n    return x + x\n\nresult = twice(5)   // 10'} />
      <h3>A function may call itself</h3>
      <p>You stand in a queue and want to know your place. You ask the person before you. They don&apos;t know either, so they ask the person before them. The first one says &quot;1&quot;. Now each one adds 1 and passes the answer back. This is called <b>recursion</b>.</p>
      <Visual frames={[
        { say: 'You are the fourth, but you don\'t know that yet. You ask the person before you.', rows: [['queue', 'Ann Ben Cem *You^asks']] },
        { say: 'Cem asks Ben, and Ben asks Ann.', rows: [['queue', 'Ann *Ben^asks *Cem^asks *You^waits']] },
        { say: 'Ann has nobody before her. She knows her place: 1. This is where the asking stops.', rows: [['queue', '*Ann^1 Ben^waits Cem^waits You^waits']] },
        { say: 'Ben adds 1 and says 2. Cem says 3. You are number 4.', rows: [['queue', '~Ann^1 ~Ben^2 ~Cem^3 *You^4']] },
      ]} />
      <Quiz turn={0} quiz={{ ask: 'What happens if nobody is the first, so that the asking never stops?', options: ['The program stops with an error', 'The answer is 0', 'It becomes faster'], why: 'Each open question needs a little memory. When it is full, the program crashes. This is called a stack overflow. So every recursion needs a smallest case that answers at once.' }} />
    </>
  )],
  ['How to read our code', (
    <>
      <h3>One way of writing, for every language</h3>
      <p>The lessons use <b>pseudocode</b>. It is not a real language. It shows the steps in nearly plain English, so you can turn them into Java, Python, C#, C, C++ or any other language. Lines that are moved to the right belong to the line above them.</p>
      <Code code={'function countBig(numbers, limit)\n    count = 0\n    for each x in numbers   // this is a note for you\n        if x > limit\n            count = count + 1\n    return count'} />
      <dl className="lines signs">
        {SIGNS.map(([sign, meaning]) => <div key={sign}><dt><code>{sign}</code></dt><dd>{meaning}</dd></div>)}
      </dl>
      <p>You don&apos;t have to learn this list. Come back when you see something new.</p>
      <h3>From these steps to your language</h3>
      <p>Two things differ between languages, and both can surprise you:</p>
      <ul>
        <li><b>The size of numbers.</b> In Java, C#, C and C++, a normal whole number ends at about 2 billion. When a sum can be larger, use a 64-bit number, such as <code>long</code>. Python has no limit.</li>
        <li><b>Dividing whole numbers.</b> In Java, C#, C and C++, 7 / 2 gives 3. In Python it gives 3.5, and you write 7 // 2 to get 3.</li>
      </ul>
      <p>For the new questions and the contests, you can see our answer in Java, Python, C#, C and C++.</p>
      <Quiz turn={0} quiz={{ ask: 'What does countBig([5, 1, 9], 4) return?', options: ['2', '3', '14'], why: '5 and 9 are larger than 4, so the counter goes up twice.' }} />
    </>
  )],
  ['Counting steps', (
    <>
      <h3>Fast means: few steps</h3>
      <p>Seconds are a bad measure, because every computer is different. So we count the steps. And we ask: <b>what happens when there are more items?</b></p>
      <Picture>There are n guests at a party. You greet each guest once: that is n greetings. If all guests shake hands with each other, it is much more. With 10 guests there are 45 handshakes. With 1,000 guests there are almost 500,000.</Picture>
      <Code code={'// n steps\nfor each guest in guests\n    greet(guest)\n\n// n times n steps\nfor each a in guests\n    for each b in guests\n        shakeHands(a, b)'} />
      <p>One loop over all items takes n steps. A loop inside a loop takes n × n. If there are ten times more items, the first takes 10 times longer, and the second takes 100 times longer.</p>
      <Quiz turn={2} quiz={{ ask: 'A program with a loop in a loop takes 1 second for 1,000 items. How long does it take for 10,000?', options: ['About 100 seconds', 'About 10 seconds', '1 second'], why: 'Ten times more items means 10 × 10 = 100 times more steps.' }} />
    </>
  )],
  ['Time: Big-O', (
    <>
      <h3>What does O(n) mean?</h3>
      <p>It is a short way to say how the work grows. You read it &quot;O of n&quot;. The n is the number of items. Small details are left out: 2n + 5 steps are also called O(n), because only the way it grows is important.</p>
      <dl className="kinds">
        <div><dt>O(1): always the same</dt><dd>Opening the letterbox with number 7. It does not matter how many there are.</dd></div>
        <div><dt>O(log n): halve it each time</dt><dd>Finding a word in a dictionary by opening it in the middle. A million words need about 20 steps.</dd></div>
        <div><dt>O(n): look at each one</dt><dd>Reading a guest list from top to bottom.</dd></div>
        <div><dt>O(n log n): good sorting</dt><dd>Sorting a pile of exams with friends who each take half. A bit more than n.</dd></div>
        <div><dt>O(n²): each one with each one</dt><dd>All guests shake hands with all others.</dd></div>
        <div><dt>O(2ⁿ): double for each new item</dt><dd>Every possible way to pack a suitcase. This is hopeless for more than about 30 items.</dd></div>
      </dl>
      <h3>See the difference</h3>
      <Growth columns={[['Each with each', 'n2'], ['Look at each once', 'n'], ['Halve it each time', 'log']]} />
      <Quiz turn={1} quiz={{ ask: 'You go through a list once, and then a second time. What is it?', options: ['O(n)', 'O(n²)', 'O(1)'], why: 'Two walks one after the other are 2n steps, and that still grows like n. It would be O(n²) only if you did a whole walk for each item.' }} />
    </>
  )],
  ['Space', (
    <>
      <h3>How much extra memory do you need?</h3>
      <Picture>You cook. Time is how long it takes. Space is how much of the kitchen table you need. With a larger table you can prepare more, and often you are faster.</Picture>
      <p>Space is counted like time. We ask how much <b>extra</b> memory the program needs when there are more items. The input itself is not counted.</p>
      <dl className="kinds">
        <div><dt>O(1): a few boxes</dt><dd>Remembering only the highest age. It is one box, for 10 people or for a million.</dd></div>
        <div><dt>O(n): a box for each item</dt><dd>Writing down every name that you have seen.</dd></div>
      </dl>
      <p>Many good ideas <b>pay with memory to save time</b>. You write something down so that you don&apos;t have to look for it again. In an interview, always say both: the time and the space.</p>
      <Quiz turn={2} quiz={{ ask: 'You copy an array of n numbers and then sort the copy. How much extra space is that?', options: ['O(n)', 'O(1)', 'O(n²)'], why: 'The copy has one box for each number.' }} />
    </>
  )],
  ['Ways to store things', (
    <>
      <h3>The tools you will meet</h3>
      <dl className="kinds">
        <div><dt>Array: a row of letterboxes</dt><dd>You get any position at once. Putting something in the middle is slow, because the rest must move.</dd></div>
        <div><dt>Hash set and hash map: a cloakroom</dt><dd>You give a name or a number and get your coat at once. It answers &quot;have I seen this?&quot; and &quot;what belongs to this?&quot;.</dd></div>
        <div><dt>Stack: a pile of plates</dt><dd>You take the one that you put down last.</dd></div>
        <div><dt>Queue: people at a checkout</dt><dd>The one who came first goes first.</dd></div>
        <div><dt>Linked list: a treasure hunt</dt><dd>Each note tells you where the next one is.</dd></div>
        <div><dt>Heap: a hospital waiting room</dt><dd>The most urgent one is always next.</dd></div>
        <div><dt>Tree: a family tree</dt><dd>One at the top, and each one can have children.</dd></div>
        <div><dt>Graph: a map of cities and roads</dt><dd>Everything can be connected with everything.</dd></div>
      </dl>
      <p>You don&apos;t have to learn this list now. Each one has its own days in the plan.</p>
      <Quiz turn={0} quiz={{ ask: 'A web browser has a back button. What stores the pages?', options: ['A stack', 'A queue', 'A heap'], why: 'You go back to the page that you visited last, like the top plate of a pile.' }} />
    </>
  )],
  ['How to solve a problem', (
    <>
      <h3>Six steps for every problem</h3>
      <ol className="whys">
        <li><b>Say the question in your own words.</b><p>If you can&apos;t, read it again. Half of all mistakes start here.</p></li>
        <li><b>Do a small example by hand.</b><p>Watch what your eyes and hands do. That is often the algorithm.</p></li>
        <li><b>Find a slow way that works.</b><p>A slow and correct answer is better than none, and it shows what must become faster.</p></li>
        <li><b>Ask: what do I do twice?</b><p>Most of the 24 ideas are a way to stop repeating work.</p></li>
        <li><b>Write the code.</b><p>Only now. It is much easier when you know the steps.</p></li>
        <li><b>Test it with strange inputs.</b><p>Nothing at all, only one item, all items equal, and a very large input.</p></li>
      </ol>
      <Words words={[
        ['Input and output', 'What the program gets, and what it gives back.'],
        ['Edge case', 'A strange but allowed input, such as an empty list.'],
        ['Brute force', 'The slow way that simply tries everything.'],
        ['Subarray', 'A part of an array without gaps, such as positions 2 to 5.'],
        ['Pattern', 'An idea that solves many problems that look different.'],
      ]} />
      <p>If you get stuck, that is normal. Try for 20 minutes, then open a hint. You learn most when you try first.</p>
    </>
  )],
];

/** The first steps for someone who has never heard of data structures and algorithms. */
export default function StartPage({ page }) {
  const progress = useProgress();
  const at = Math.min(PAGES.length, Math.max(1, page || 1)) - 1;
  return (
    <>
      <Banner tone="sun" art="bricks" title="Start here"><p>New to all of this, or is it a long time ago? These ten short pages explain everything that the lessons need. They take about 30 minutes.</p></Banner>
      <main className="band"><div className="in"><div className="concept">
        <Steps
          label="Pages of the introduction" at={at} pages={PAGES.map(([title], i) => ({ title, href: `#/start/${i + 1}` }))}
          after={<a className="btn go" href={dayLink(progress, todayOf(progress), 'concept')}>Go to today&apos;s lesson</a>}
        >
          <article className="card reading" key={at}>{PAGES[at][1]}</article>
        </Steps>
        <ReportMistake key={at} target={`start/${at + 1}`} />
      </div></div></main>
    </>
  );
}
