// Week 7 · Lesson 3: Business logic
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-07-business-logic.md

export default {
  id: 'business-logic',
  estimatedMinutes: 13,
  summary:
    'The rules that make a system "this business": how to spot them inside requirements, and why they must be enforced on the server.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Business logic** is the set of rules that comes from **how the business works**, not from technology. It answers questions like "who may do this?", "how much does it cost?" and "what happens next?"',
      },
      {
        type: 'table',
        headers: ['Business rule (Book Shop)', 'Kind'],
        rows: [
          ['Delivery is free for orders of RM 100 or more', 'Calculation'],
          ['A customer can buy at most 5 copies of one book', 'Limit'],
          ['Orders can be cancelled until they are shipped', 'State / workflow'],
          ['Only admins can change prices', 'Permission'],
          ['Members get 5% off, but not on sale items', 'Calculation with exception'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Compare with **presentation logic** (show a badge when stock < 5) and **technical logic** (retry a failed request). Business rules are the ones the product owner cares about.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Business rules are where money and trust are. If the free delivery rule is wrong, the shop loses money or customers are overcharged. They also hide inside requirements: "free delivery over RM 100" raises questions like "before or after the discount?" that must be answered before coding.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Where should a rule live?',
      },
      {
        type: 'paragraph',
        text: 'The key principle: **the server enforces, the front-end helps.** Anything in the browser can be bypassed, since anyone can call the API directly with their own request. MDN puts it plainly: client-side validation is too easy to bypass, so always validate on the server too.',
      },
      {
        type: 'table',
        headers: ['Layer', 'Its job for "max 5 copies"'],
        rows: [
          ['Front-end', 'Limit the quantity picker to 5 and explain why. Good user experience'],
          ['Back-end', 'Reject quantity 6 with a clear `400`/`422` error. The real rule'],
          ['Database', 'Optionally a `CHECK` constraint as a last safety net'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Never trust prices from the browser',
        text: 'If the front-end sends `{ "bookId": 42, "price": 1 }` and the server uses that price, anyone can buy books for RM 1. The server must look up prices itself.',
      },
      {
        type: 'heading',
        text: 'Spotting hidden rules',
      },
      {
        type: 'list',
        items: [
          'Words like **only, must, never, at most, until, unless, except** usually signal a rule.',
          'Numbers (RM 100, 5 copies, 14 days) are rules, and each one has an edge case: exactly 100? 99.99?',
          'Ask about each rule: **when does it apply, to whom, and what happens when it is broken?**',
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Duplicate rules drift.** If the free delivery threshold is hard-coded in both front-end and back-end, one day they disagree. Prefer the front-end to display what the API calculates (or read the threshold from the API).',
          '**Rules change more often than code structure.** Thresholds and prices often live in config or the database so they can change without a release.',
          '**Write the rule down.** A rule that only lives in someone’s head becomes a bug when they go on leave.',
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
        text: 'A customer complains: the cart said "Free delivery!" but the order charged RM 8. The cart total was RM 105, with a RM 10 discount code.',
      },
      {
        type: 'paragraph',
        text: 'The front-end checked the threshold **before** the discount (105 ≥ 100); the back-end checked **after** (95 < 100). Both followed "free delivery over RM 100", which never said which total. The fix has two parts: the product owner decides the rule, and the front-end stops calculating it and shows the value from the API.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'New requirement: "Members can return books within 14 days for a full refund, except for discounted books."',
      },
    ],
    tasks: [
      'List the business rules in this sentence.',
      'Write three questions about edge cases.',
      'Where should each rule be enforced?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Only members can return. The limit is 14 days. The refund is full. Discounted books cannot be returned.',
          '14 days from order or from delivery? Does "discounted" include discount codes, or only sale prices? What about an order with both kinds of book?',
          'On the server (who can return, the 14 days, the refund amount). The front-end can hide the "Return" button when it does not apply, but only as a convenience.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which of these is business logic?',
      options: [
        'Retry a request after a timeout.',
        'Show a spinner while loading.',
        'Orders over RM 100 get free delivery.',
        'Use flexbox for the cart layout.',
      ],
      correctIndex: 2,
      explanation: 'It comes from how the business works, not from technology.',
    },
    {
      id: 'q2',
      question: 'Why must business rules be enforced on the server?',
      options: [
        'Servers are faster.',
        'Anything in the browser can be bypassed by calling the API directly.',
        'The front-end cannot do calculations.',
        'It makes the code shorter.',
      ],
      correctIndex: 1,
      explanation: 'Front-end checks improve the experience, but only the server can make a rule that nobody can skip.',
    },
    {
      id: 'q3',
      question: 'The free delivery threshold is hard-coded in both front-end and back-end. What is the risk?',
      options: [
        'None.',
        'The two copies can drift apart and disagree.',
        'The page will load slowly.',
        'The database will reject orders.',
      ],
      correctIndex: 1,
      explanation: 'Duplicate rules drift. Prefer one source of truth, usually the back-end.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Client-side form validation',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
      description: 'Why client-side validation is not a security measure and the server must validate too.',
    },
    {
      title: 'Input Validation Cheat Sheet',
      source: 'OWASP',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
      description: 'Validate both format and meaning, such as an end date after a start date, including values from drop-down menus.',
    },
  ],
};
