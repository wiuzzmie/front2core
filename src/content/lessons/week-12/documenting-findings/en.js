// Week 12 · Lesson 2: Documenting technical findings
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-12-documenting-findings.md

export default {
  id: 'documenting-findings',
  estimatedMinutes: 12,
  summary:
    'Write it down so others can act: bug reports, investigation notes and decision records that still make sense in six months.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Documenting findings** means turning what you discovered into a written record someone else can use without asking you. Three kinds you will write most often:',
      },
      {
        type: 'table',
        headers: ['Document', 'Answers', 'Lives in'],
        rows: [
          ['**Bug report**', 'What is wrong, and how to see it', 'Issue tracker'],
          ['**Investigation notes / postmortem**', 'What happened, why, and what we will change', 'Ticket, wiki or incident tool'],
          ['**Decision record**', 'What we chose, the options and why', 'Repository or wiki'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'An investigation that lives only in your head disappears when you change tasks, go on leave or forget. A written finding can be picked up by anyone, searched later, and used to stop the same problem happening again. It also makes your work visible.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'A bug report that gets fixed',
      },
      {
        type: 'code',
        language: 'text',
        code: `Title: Cart total not updated after removing an item (staging)

Steps to reproduce
1. Log in as test customer 7, add 2 books to the cart.
2. Open /cart and click "Remove" on the first book.

Expected: total drops by the removed book's price.
Actual:   item disappears; total unchanged until page reload.

Evidence
- DELETE /api/cart/items/3 → 204 (no body)
- GET /api/cart/summary is not called after the delete
- Chrome 131, macOS; also seen on Firefox

Notes (guess): CartSummary keeps its own state and is not refreshed.`,
      },
      {
        type: 'list',
        items: [
          '**One bug per report.** Two problems in one ticket means one gets forgotten.',
          '**A title that describes the problem**, not "Cart bug".',
          '**Steps, expected, actual, environment, evidence.** GitHub’s example issue template uses almost exactly these headings.',
        ],
      },
      {
        type: 'heading',
        text: 'Investigation notes',
      },
      {
        type: 'paragraph',
        text: 'Summary (2–3 sentences) → impact → timeline → root causes → action items with owners. This is the shape of a postmortem, and it works for small investigations too.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Write for the reader in six months',
        text: 'They will not remember the Slack thread. Link to tickets, include exact error messages and request IDs, and say what is still unknown.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Issue templates** (for example on GitHub) prompt for steps, expected and actual, so reports arrive complete.',
          '**Screenshots and recordings help**, but paste text too: error messages in images cannot be searched.',
          '**Remove secrets and personal data** before pasting logs or requests into a ticket (Week 10).',
          '**Update the record** when you learn more. A finding that turned out wrong should say so.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A short Book Shop decision record, invented for this lesson.',
      },
      {
        type: 'code',
        language: 'text',
        code: `Decision: The API calculates the cart total; the front-end only displays it.
Date: 2026-12-09

Context: Front-end and back-end calculated free delivery differently
(before vs after discount), and customers saw different totals.

Options: (a) both calculate, (b) front-end only, (c) API only.
Chosen: (c). One source of truth for business rules.
Cost: an extra request after cart changes; needs a loading state.`,
      },
      {
        type: 'paragraph',
        text: 'Six months later, a new developer asks "why don’t we just calculate the total in React? It would be faster." The record answers in 30 seconds, and if the situation has changed, it shows exactly what to reconsider.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Turn this chat message into a proper bug report: "hey the wishlist heart doesnt work sometimes?? i clicked it and nothing. using my phone. maybe api down"',
      },
    ],
    tasks: [
      'Write a clear title.',
      'List what is missing that you would need to find out.',
      'Which part of the message is a guess, and how would you label it?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'For example: "Wishlist heart does not respond on mobile (some books)".',
          'Which books and pages, which phone and browser, logged in or not, the exact steps, what the Network tab shows for the `POST` (status, body), and when it happened.',
          '"maybe api down" is a guess. Put it under "Notes (guess)" and check it: did the request return 5xx, or was it never sent?',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which title is best for a bug report?',
      options: [
        '"Bug"',
        '"Cart broken!!!"',
        '"Cart total not updated after removing an item"',
        '"Please fix ASAP"',
      ],
      correctIndex: 2,
      explanation: 'It describes the problem precisely and can be found by searching.',
    },
    {
      id: 'q2',
      question: 'You found two different bugs while testing. What do you do?',
      options: [
        'Put both in one report.',
        'Write one report per bug.',
        'Report only the bigger one.',
        'Mention them in chat only.',
      ],
      correctIndex: 1,
      explanation: 'One bug per report means each can be tracked and fixed separately.',
    },
    {
      id: 'q3',
      question: 'What is a decision record for?',
      options: [
        'Tracking hours worked.',
        'Recording what was chosen, the options and why, for future readers.',
        'Listing bugs.',
        'Replacing tests.',
      ],
      correctIndex: 1,
      explanation: 'It preserves the reasoning, so future changes are made with full context.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Bug writing guidelines',
      source: 'Mozilla',
      url: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
      description: 'One bug per report, steps to reproduce, expected and actual results.',
    },
    {
      title: 'Syntax for issue forms',
      source: 'GitHub Docs',
      url: 'https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms',
      description: 'An example bug template: current behaviour, expected behaviour, steps to reproduce, environment.',
    },
    {
      title: 'Architectural Decision Records',
      source: 'adr.github.io',
      url: 'https://adr.github.io/',
      description: 'Recording design decisions and the reasons behind them.',
    },
  ],
};
