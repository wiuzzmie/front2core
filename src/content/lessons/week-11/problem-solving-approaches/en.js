// Week 11 · Lesson 3: Problem-solving approaches
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-11-problem-solving-approaches.md

export default {
  id: 'problem-solving-approaches',
  estimatedMinutes: 12,
  summary:
    'A small toolbox of approaches, and how to pick the one that fits: understand first, simplify, compare, split, and weigh trade-offs.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Not every problem is a bug. Some are "how should we build this?", "which option is better?" or "why is this slow?". Experienced developers do not have one method for all of them; they have a **toolbox** and choose:',
      },
      {
        type: 'table',
        headers: ['Approach', 'Use when'],
        rows: [
          ['**Restate the problem**', 'The request is vague or you are not sure what "done" means'],
          ['**Simplify / reproduce minimally**', 'A bug is tangled in a big feature'],
          ['**Work backwards from the goal**', 'You know the result you want but not the steps'],
          ['**Divide and conquer**', 'The problem is too big to hold in your head'],
          ['**Compare a working and a broken case**', 'It works in one place but not another'],
          ['**List options and trade-offs**', 'There is more than one reasonable solution'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Using the wrong approach wastes time: stepping through code with breakpoints won’t help with a vague requirement, and a long design discussion won’t help with a typo. Recognising **what kind of problem** you have is the first skill.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Compare working vs broken',
      },
      {
        type: 'paragraph',
        text: '"Works on staging, not production." "Works for user A, not B." List every difference (data, config, browser, version) and test them one by one. The bug lives in one of the differences.',
      },
      {
        type: 'heading',
        text: 'Minimal reproduction',
      },
      {
        type: 'paragraph',
        text: 'Remove everything not needed to show the problem: other components, styling, extra data. Often the bug becomes obvious while you simplify. If not, the small version is exactly what to share when asking for help.',
      },
      {
        type: 'heading',
        text: 'Options and trade-offs',
      },
      {
        type: 'paragraph',
        text: 'For design problems, write at least two options with their costs. Example: "Where should the cart total be calculated?"',
      },
      {
        type: 'table',
        headers: ['Option', 'Pros', 'Cons'],
        rows: [
          ['Front-end calculates', 'Instant updates, no extra request', 'Duplicates business rules (Week 7); can disagree with the server'],
          ['API returns the total', 'One source of truth', 'A request after every change; needs a loading state'],
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Write the decision down',
        text: 'Some teams keep short **architecture decision records**: the decision, the options considered and why. Months later, they answer "why on earth did we do it this way?"',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Time-box exploration.** "I’ll spend two hours trying option A, then decide." This keeps research from swallowing the week.',
          '**Prototype the risky part first.** If one piece might be impossible (a payment integration, a slow query), try that before building the easy parts.',
          '**Prefer the simplest thing that meets the requirement.** It is easier to add complexity later than to remove it.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop problem, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Problem: "The search page feels slow." First, **restate**: slow to load, slow to type, or slow to show results? Measuring shows results take 2 s after each keystroke.',
      },
      {
        type: 'paragraph',
        text: '**Divide:** the Network tab shows a request on **every keystroke**, each taking 300 ms, and they pile up. **Options:** (a) wait until typing pauses before searching ("debounce"), (b) a faster search on the back-end, (c) both. **Trade-off:** (a) is a small front-end change that fixes most of the feeling today; (b) needs back-end work. Decision: do (a) now, raise (b) with the team.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Pick an approach for each problem, and say why.',
      },
    ],
    tasks: [
      'Images load on the Book Shop for everyone except one customer.',
      'A ticket says "Make the admin dashboard better."',
      'The checkout page has a bug, but it is 900 lines long and you cannot see where.',
      'The team must choose between storing cart contents in localStorage or on the server.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Compare working vs broken: what is different for that customer? Browser, extensions (an ad blocker?), network, account.',
          'Restate the problem: ask what "better" means and for whom. Faster? Different information? Fewer clicks?',
          'Minimal reproduction / divide and conquer: remove sections until the bug disappears, or reproduce it in a small component.',
          'List options and trade-offs: localStorage is simple and works offline, but the cart doesn’t follow the user across devices; the server version does, but needs login or a cart ID.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'A feature works on staging but not in production. Which approach fits best?',
      options: [
        'Rewrite the feature.',
        'Compare the two environments and test each difference.',
        'Add more console.log everywhere.',
        'Wait and see.',
      ],
      correctIndex: 1,
      explanation: 'The cause is in one of the differences: data, config, versions.',
    },
    {
      id: 'q2',
      question: 'Why build a minimal reproduction?',
      options: [
        'To make the code shorter forever.',
        'The bug often becomes obvious while simplifying, and it is the best thing to share when asking for help.',
        'Because big code cannot have bugs.',
        'To avoid testing.',
      ],
      correctIndex: 1,
      explanation: 'Removing noise isolates the cause.',
    },
    {
      id: 'q3',
      question: 'What is the purpose of writing down options and trade-offs?',
      options: [
        'To delay the decision.',
        'To make a reasoned choice others can understand and revisit later.',
        'To show you know many technologies.',
        'It has no purpose.',
      ],
      correctIndex: 1,
      explanation: 'It makes the reasoning visible, and future readers know why.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Effective Troubleshooting',
      source: 'Google SRE Book',
      url: 'https://sre.google/sre-book/effective-troubleshooting/',
      description: 'Simplify and reduce, bisection, and asking what the system is doing.',
    },
    {
      title: 'Architectural Decision Records',
      source: 'adr.github.io',
      url: 'https://adr.github.io/',
      description: 'Recording design decisions and the reasons behind them.',
    },
  ],
};
