// The scientist of each month. Every date and fact was checked against the pages in `sources`. No React in here.
import { dayLink } from './plan.js';

const wiki = (page) => `https://en.wikipedia.org/wiki/${page}`;
const award = (page) => `https://amturing.acm.org/award_winners/${page}.cfm`;
const history = (name) => `https://mathshistory.st-andrews.ac.uk/Biographies/${name}/`;

/**
 * January comes first. `known` completes "Known for …". `short` is for Home, `story` for the page of the scientist.
 * `idea` explains one of their ideas to a beginner. `day` is the lesson that uses it, or null for Start here.
 */
export const SCIENTISTS = [
  {
    id: 'knuth', name: 'Donald Knuth', born: '10 January 1938', place: 'Milwaukee, USA', known: 'the science of measuring algorithms',
    short: 'He showed the world how to measure an algorithm instead of guessing how fast it is. When you say \u201cthis is O(n)\u201d in an interview, you use his way of thinking.',
    story: [
      'In the 1960s, many people wrote programs, but few could say exactly how good a program was. Donald Knuth counted the steps with mathematics. This became a field of its own, the analysis of algorithms, and he calls it his proudest achievement.',
      'In 1968 he published the first volume of The Art of Computer Programming, a famous series of books about algorithms. He received the Turing Award, the highest prize in computing, in 1974.',
      'He also cares about beauty. In 1977 he began to write TeX, a program that prints mathematics beautifully. Scientists still use it today.',
    ],
    idea: { title: 'Never read the same letter twice', text: 'You look for a word in a long text. The first four letters match, and the fifth does not. A slow search goes back and starts again. A clever search remembers what it has already seen and only moves forward. James Morris and Knuth found this idea separately, and published it with Vaughan Pratt in 1977. It is called KMP, after their three names.' },
    day: 88, sources: [['ACM Turing Award', award('knuth_1013846')], ['Knuth–Morris–Pratt algorithm', wiki('Knuth%E2%80%93Morris%E2%80%93Pratt_algorithm')]],
  },
  {
    id: 'wirth', name: 'Niklaus Wirth', born: '15 February 1934', place: 'Winterthur, Switzerland', known: 'making programming simple and clear',
    short: 'He wrote a book with a title that says it all: Algorithms + Data Structures = Programs. Generations of students learned to program with his language, Pascal.',
    story: [
      'Many programming languages were big and complicated. Niklaus Wirth wanted one that is small, clear and good for teaching. In 1970 he published Pascal, and it became a standard language for learning to program.',
      'In the middle of the 1970s he wrote Algorithms + Data Structures = Programs. The title is still the best short description of what you practise here: choose the right structure, and the algorithm becomes simple.',
      'He received the Turing Award, the highest prize in computing, in 1984. He also liked to warn that software gets slower faster than computers get faster.',
    ],
    idea: { title: 'Cut a big task into small ones', text: 'You plan a birthday party. That is too big to start with. So you split it: guests, food, music. Then you split food again: cake, drinks, plates. In the end, each piece is so small that you can simply do it. In 1971 Wirth described this way of writing programs, step by step from the top. Try it in an interview: say the big steps first, and fill in the details later.' },
    day: 32, sources: [['Wikipedia', wiki('Niklaus_Wirth')]],
  },
  {
    id: 'lovasz', name: 'L\u00e1szl\u00f3 Lov\u00e1sz', born: '9 March 1948', place: 'Budapest, Hungary', known: 'finding order in networks and numbers',
    short: 'He built bridges between pure mathematics and computers. An algorithm that he created with two colleagues can break secret codes.',
    story: [
      'L\u00e1szl\u00f3 Lov\u00e1sz studies things that you can count and connect: points, lines and networks. He solved famous puzzles about them that others had left open.',
      'In 1982 he published an algorithm with Arjen and Hendrik Lenstra. It is called LLL, after their three names. Experts used it to break several secret codes, and it also helps to design safer ones.',
      'In 2021 he received the Abel Prize, one of the greatest prizes in mathematics. He shared it with Avi Wigderson.',
    ],
    idea: { title: 'Find the shortest steps', text: 'Imagine a floor full of dots in a regular pattern. Someone tells you two long, almost parallel steps that reach every dot. You could walk with them, but it is awkward. LLL finds short steps that reach exactly the same dots, almost at right angles to each other. With short steps, many hard questions about numbers become easy.' },
    day: 87, sources: [['MacTutor, University of St Andrews', history('Lovasz')], ['Abel Prize 2021', 'https://abelprize.no/sites/default/files/2021-04/citation_english.pdf']],
  },
  {
    id: 'tarjan', name: 'Robert Tarjan', born: '30 April 1948', place: 'Pomona, USA', known: 'fast algorithms for graphs',
    short: 'He showed that one careful walk through a network can answer very hard questions about it. Many graph problems in interviews go back to his ideas.',
    story: [
      'A road map, a group of friends and the links between web pages are all graphs: points with connections. Robert Tarjan found out how to explore them with very little work.',
      'In 1972 he published an algorithm that finds all strongly connected parts of a graph in one single walk. Such a part is a group of points in which everyone can reach everyone else.',
      'He also proved how fast union-find really is, and helped to invent splay trees and Fibonacci heaps. In 1986 he received the Turing Award together with John Hopcroft, who has his own month in October.',
    ],
    idea: { title: 'Walk deep, and remember when you came', text: 'You explore a cave. At each fork you take one way and follow it to the end before you go back. You also write a number at every place: first, second, third. When a path leads back to a small number, you have found a circle. These numbers are all you need to find the weak links of a network.' },
    day: 93, sources: [['Wikipedia', wiki('Robert_Tarjan')], ['Strongly connected components', wiki('Strongly_connected_component')]],
  },
  {
    id: 'dijkstra', name: 'Edsger Dijkstra', born: '11 May 1930', place: 'Rotterdam, Netherlands', known: 'the shortest path',
    short: 'He invented the most famous shortest path algorithm in about twenty minutes, while he was drinking coffee in a caf\u00e9.',
    story: [
      'In 1956, a new computer called ARMAC was going to be shown to the public. Edsger Dijkstra wanted a question that everybody understands: what is the shortest way from Rotterdam to Groningen?',
      'He sat on the terrace of a caf\u00e9 with his fianc\u00e9e Ria and found the answer in his head. \u201cIt was a twenty-minute invention,\u201d he said later. He published it only in 1959.',
      'He also taught programmers to write clear, well structured code, and received the Turing Award in 1972.',
    ],
    idea: { title: 'Always continue from the nearest place', text: 'Pour water on a map at your home town, and let it flow along all roads at the same speed. The first moment the water reaches a town, it came along the shortest way. The algorithm does the same: it always continues from the nearest place that it has not finished yet.' },
    day: 66, sources: [['ACM Turing Award', award('dijkstra_1053701').replace('.cfm', '')], ['CWI Amsterdam', 'https://www.cwi.nl/about/history/e-w-dijkstra-brilliant-colourful-and-opinionated']],
  },
  {
    id: 'turing', name: 'Alan Turing', born: '23 June 1912', place: 'London, England', known: 'the idea of the computer',
    short: 'He described the computer on paper before anybody had built one. He also proved that some questions can never be answered by any program.',
    story: [
      'In 1936, Alan Turing asked: what can be calculated by following simple rules? To answer it, he imagined a machine that reads and writes one symbol at a time on a long tape. We call it the Turing machine.',
      'With it he proved something surprising. There are questions about programs that no program can ever answer.',
      'In the Second World War he worked at Bletchley Park in England and helped to break the secret Enigma messages of Germany. The highest prize in computing, the Turing Award, has his name.',
    ],
    idea: { title: 'Small rules can do everything', text: 'Think of a traffic light. It has a few states, and a rule for what comes next. A Turing machine is the same with a tape added: it looks at one symbol, writes one symbol, moves one step, and changes its state. Many interview problems get easy when you ask: which states are there, and what comes after each?' },
    day: 79, sources: [['MacTutor, University of St Andrews', history('Turing')]],
  },
  {
    id: 'hartmanis', name: 'Juris Hartmanis', born: '5 July 1928', place: 'Riga, Latvia', known: 'sorting problems by how hard they are',
    short: 'He asked a new question: how much time does a problem need, however clever you are? This is why we can compare algorithms with Big-O.',
    story: [
      'Before the 1960s, people mostly asked whether a computer can solve a problem at all. Juris Hartmanis and Richard Stearns asked how much time it needs.',
      'In 1965 they published a paper that gave this question an exact meaning. They showed that problems fall into classes: with more time, a computer can solve more problems.',
      'This was the start of a whole field, computational complexity. The two received the Turing Award for it in 1993.',
    ],
    idea: { title: 'Ask how the work grows', text: 'You greet every guest at a party. Twice as many guests means twice the work. Now every guest shakes hands with every other guest. Twice as many guests means four times the work! For ten people there is hardly a difference. For a million people, one way takes a moment and the other takes years. So look at the growth, not at the seconds.' },
    day: 1, sources: [['ACM Turing Award', award('hartmanis_1059260')]],
  },
  {
    id: 'allen', name: 'Frances Allen', born: '4 August 1932', place: 'Peru, New York, USA', known: 'making programs faster without changing them',
    short: 'She taught computers to improve our code by themselves. In 2006 she became the first woman to receive the Turing Award.',
    story: [
      'Frances Allen was a mathematics teacher in the small town where she was born. In 1957 she joined IBM.',
      'There she worked on compilers, the programs that translate your code for the machine. She found out how a compiler can also make the code faster. In 1966 she described how to draw a program as a graph: the steps are points, and the jumps between them are lines.',
      'With John Cocke she collected the best tricks in a famous catalogue in 1972. In 2006 she received the Turing Award, the first woman in the forty years of the prize.',
    ],
    idea: { title: 'Do not repeat work that never changes', text: 'You write one hundred letters and look up today\u2019s date before each one. The date is always the same, so look it up once, before you start. A good compiler finds such work inside a loop and moves it out. You can do the same in an interview: ask what your loop calculates again and again, and calculate it only once.' },
    day: 4, sources: [['Wikipedia', wiki('Frances_Allen')]],
  },
  {
    id: 'rabin', name: 'Michael Rabin', born: '1 September 1931', place: 'Breslau, today Wroc\u0142aw, Poland', known: 'using chance to solve problems',
    short: 'He showed that rolling dice can make a computer faster. With a little luck, a hard question gets a quick answer that is almost certainly right.',
    story: [
      'We expect computers to be exact. Michael Rabin asked: what if we let them guess? He became a pioneer of algorithms that use random numbers.',
      'With Gary Miller he gave his name to a test for prime numbers. Each round can be wrong with a small chance. After many rounds, a mistake is almost impossible.',
      'He received the Turing Award in 1976, together with Dana Scott. In 1987 he and Richard Karp published a clever way to search in texts, the Rabin\u2013Karp algorithm.',
    ],
    idea: { title: 'Compare fingerprints, not whole texts', text: 'You look for one page in a thick book. Reading every page is slow. So you give each page a short number, its fingerprint, and compare only the numbers. Different numbers mean different pages, for sure. When the numbers are equal, you look closely. Moving one letter further changes the number with almost no work.' },
    day: 88, sources: [['ACM Turing Award', 'https://amturing.acm.org/award_recipient/rabin_9681074'], ['Wikipedia', wiki('Michael_O._Rabin')]],
  },
  {
    id: 'hopcroft', name: 'John Hopcroft', born: '7 October 1939', place: 'Seattle, USA', known: 'designing algorithms, and teaching them',
    short: 'He helped to turn algorithm design into something that anybody can learn. Students all over the world have studied with his books.',
    story: [
      'When John Hopcroft started, there were very few books about algorithms. He wrote some of the most important ones with Alfred Aho and Jeffrey Ullman, such as The Design and Analysis of Computer Algorithms in 1974.',
      'He also found new algorithms. The Hopcroft\u2013Karp algorithm finds the best way to make pairs, for example of people and jobs.',
      'In 1986 he received the Turing Award together with Robert Tarjan, for the design and analysis of algorithms and data structures.',
    ],
    idea: { title: 'Make as many pairs as possible', text: 'Four people want four jobs, but each person can do only some of them. If you give out jobs one by one, somebody may get nothing. The trick is to change earlier choices: Ann moves to another job, so that Ben can take hers. You search through the network of people and jobs for such a chain of changes.' },
    day: 58, sources: [['Wikipedia', wiki('John_Hopcroft')], ['ACM awards', 'https://awards.acm.org/award_winners/hopcroft_1053917']],
  },
  {
    id: 'liskov', name: 'Barbara Liskov', born: '7 November 1939', place: 'Los Angeles, USA', known: 'clean code that you can trust',
    short: 'She taught us to hide the details. You can use a list, a map or a stack without knowing how it works inside, and this is thanks to ideas like hers.',
    story: [
      'In 1968, Barbara Liskov became one of the first women in the USA with a doctorate in computer science. Her work was about chess endgames.',
      'At MIT she led the team that created CLU, a programming language in which data and the operations on it belong together. Languages such as Java and C# are built on these ideas.',
      'She received the Turing Award for 2008. You may know her name from the L in SOLID, the Liskov substitution principle, which she developed with Jeannette Wing.',
    ],
    idea: { title: 'Show the buttons, hide the machine', text: 'You can drive a car without knowing its engine. The wheel and the pedals are enough. If someone puts in a better engine, you drive as before. Good code is the same: others see a few clear operations, such as get and put, and you can improve the inside at any time.' },
    day: 31, sources: [['ACM Turing Award', award('liskov_1108679')], ['ACM awards', 'https://awards.acm.org/award-recipients/liskov_1108679']],
  },
  {
    id: 'lovelace', name: 'Ada Lovelace', born: '10 December 1815', place: 'London, England', known: 'the first published computer program',
    short: 'She wrote a program in 1843, about a hundred years before the first modern computers. Many people call her the first programmer.',
    story: [
      'In the 1830s, Charles Babbage planned a huge calculating machine, the Analytical Engine. It existed only on paper. Ada Lovelace understood better than almost anybody what it could do.',
      'In 1843 she translated an article about it, and added her own notes. The notes became longer than the article. In the last one, Note G, she described step by step how the machine could calculate Bernoulli numbers, a famous row of numbers in mathematics.',
      'This is often called the first computer program. Historians still discuss how much of it was her work and how much was Babbage\u2019s, because he gave her the formulas and had written smaller examples before. He told himself how she found a serious mistake of his. Even the first program needed a code review!',
    ],
    idea: { title: 'A program is a list of clear steps', text: 'Imagine that you explain a recipe to someone who has never cooked and never asks. You must say every step, in the right order, and what to repeat. This is what she did for a machine that nobody had built. It is also the first thing to do in an interview: say the steps before you write the code.' },
    day: null, sources: [['Note G', wiki('Note_G')], ['MacTutor, University of St Andrews', 'https://mathshistory.st-andrews.ac.uk/SH/lovelace_sh.pdf']],
  },
].map((s, i) => ({ ...s, number: i + 1, month: new Date(2027, i, 1).toLocaleDateString('en-GB', { month: 'long' }) }));

export const scientistOf = (date = new Date()) => SCIENTISTS[date.getMonth()];
export const scientistLink = (s) => `#/scientists/${s.id}`;
/** Where the idea comes back in the lessons. */
export const lessonLink = (progress, s) => (s.day ? dayLink(progress, s.day) : '#/start');
