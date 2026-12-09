// Week 10 · Lesson 3: Debugging and troubleshooting
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-10-debugging-and-troubleshooting.md

export default {
  id: 'debugging-and-troubleshooting',
  estimatedMinutes: 13,
  summary:
    'Replace guessing with a loop: reproduce, gather evidence, form one hypothesis, test it, fix, and confirm.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Debugging** is finding and fixing the cause of a problem in code. **Troubleshooting** is the wider version across a whole system: code, configuration, network, data, other services. Both work best as a **process**, not as a series of random changes.',
      },
      {
        type: 'flow',
        caption: 'The debugging loop',
        steps: [
          { label: 'Reproduce', detail: 'Make it happen on purpose' },
          { label: 'Evidence', detail: 'Network, console, logs, data' },
          { label: 'Hypothesis', detail: 'One specific guess' },
          { label: 'Test', detail: 'Change one thing' },
          { label: 'Fix & confirm', detail: 'Bug gone, nothing else broken' },
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Random changes sometimes make the symptom disappear without fixing the cause, so the bug comes back later, often worse. A process gets you to the real cause faster, and leaves a trail you can explain to others.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Reproduce.** Find exact steps, the environment, the user, the data. A bug you cannot reproduce is a bug you cannot confirm fixed.',
          '**Gather evidence before touching code.** Network tab, console errors, server logs, the database row. Write down what you see.',
          '**Form one hypothesis** that explains **all** the evidence: "The cart total is stale because the summary is not refetched after DELETE."',
          '**Test it with one change.** If you change three things and it works, you do not know which one mattered.',
          '**Fix and confirm.** The original steps no longer fail, and related features still work. Add a test if you can.',
        ],
      },
      {
        type: 'heading',
        text: 'Tools: console.log and breakpoints',
      },
      {
        type: 'paragraph',
        text: '`console.log` works, but a **breakpoint** is often faster: it pauses your code at a line so you can see every variable at that moment, then step forward line by line. In Chrome DevTools, open **Sources**, click a line number, and trigger the action.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Narrow it down by halves',
        text: 'If a bug appeared "sometime this week", check a version from the middle of the week. Broken? It started earlier. Fine? Later. Each check halves the search. `git bisect` automates this for commits.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Ask "what changed?"** A release, a config change, a data import, a third-party outage. Most new bugs follow a change.',
          '**Explain the problem out loud** (to a teammate, or even a rubber duck). Saying each step often reveals the wrong assumption.',
          '**Keep a log of what you tried.** It stops you repeating checks, and makes asking for help much easier.',
          '**Know when to escalate.** After a time-box, share your evidence and hypothesis with someone who knows the area.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop bug, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: '"Some customers see prices as **NaN**." **Reproduce:** only on books with a sale price. **Evidence:** the API returns `"salePrice": null` for those books when the sale has ended, and the Network tab shows the field is a string when set (`"29.90"`).',
      },
      {
        type: 'paragraph',
        text: '**Hypothesis:** the component does `Number(salePrice) * quantity`… but `Number(null)` is `0`, not NaN. That does not explain NaN, so the hypothesis is **wrong**. A breakpoint shows the real code is `parseFloat(salePrice)`, and `parseFloat(null)` is `NaN`. **Fix:** fall back to the normal price when `salePrice` is null. **Confirm:** books with and without sales display correctly.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Bug report: "The order history page is empty for me, but my friend sees her orders."',
      },
    ],
    tasks: [
      'What would you ask the reporter to help reproduce it?',
      'List the evidence you would gather, in order.',
      'Write two different hypotheses, and how you would test each one.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Which account? Which browser and device? Since when? Do you have any orders at all? A screenshot?',
          'Network tab for `GET /api/orders` (status and body), console errors, then server logs for that user, then the database.',
          '(a) The API returns an empty list for that user: the back-end query filters them out. Test: call the endpoint as that user. (b) The API returns orders but the page crashes on one of them, for example one with a missing field. Test: look at the response body and the console.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What is the first step when you receive a bug report?',
      options: [
        'Change the code that looks suspicious.',
        'Reproduce the problem.',
        'Restart the server.',
        'Close the ticket.',
      ],
      correctIndex: 1,
      explanation: 'You need to see it happen, both to understand it and to confirm your fix later.',
    },
    {
      id: 'q2',
      question: 'Why change only one thing at a time when testing a hypothesis?',
      options: [
        'It is faster to type.',
        'So you know which change made the difference.',
        'Because Git only allows one change.',
        'There is no reason.',
      ],
      correctIndex: 1,
      explanation: 'Multiple changes make the result impossible to interpret.',
    },
    {
      id: 'q3',
      question: 'What does a breakpoint let you do?',
      options: [
        'Stop the server.',
        'Pause the code at a line and inspect all values at that moment.',
        'Delete a line of code.',
        'Make the code run faster.',
      ],
      correctIndex: 1,
      explanation: 'It shows the program’s state without adding console.log statements.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Debug JavaScript',
      source: 'Chrome DevTools',
      url: 'https://developer.chrome.com/docs/devtools/javascript',
      description: 'Breakpoints, stepping through code, and why they beat console.log.',
    },
    {
      title: 'git bisect',
      source: 'Git Documentation',
      url: 'https://git-scm.com/docs/git-bisect',
      description: 'Find the commit that introduced a bug by binary search.',
    },
  ],
};
