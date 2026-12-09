// Week 8 · Lesson 2: Understanding workflows
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-08-understanding-workflows.md

export default {
  id: 'understanding-workflows',
  estimatedMinutes: 13,
  summary:
    'Model a business process as states and transitions, then hunt for the edge cases between them.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **workflow** is the path a thing takes through a business process. In software, it is usually stored as a **status** column and drawn as a **state diagram**: a set of **states** and the **transitions** allowed between them.',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Book Shop order workflow (illustrative)',
        code: `pending ──pay──▶ paid ──pack──▶ packed ──ship──▶ shipped ──deliver──▶ delivered
   │              │                 │
   └─cancel─▶ cancelled ◀─cancel────┘
                                  (cannot cancel after shipped)`,
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**The UI depends on the state.** Which buttons to show ("Cancel", "Track parcel") is decided by the order’s status.',
          '**Most business bugs are at the edges.** What if payment fails? If the customer cancels while it is being packed? A diagram makes these questions visible.',
          '**It is a shared language.** Product owners, support and developers can all point at the same diagram.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Three questions for every state',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**How do we get here?** Which action, by whom?',
          '**Where can we go next?** And where must we never go?',
          '**What if nothing happens?** A `pending` order that is never paid: does it expire?',
        ],
      },
      {
        type: 'heading',
        text: 'The back-end guards the transitions',
      },
      {
        type: 'paragraph',
        text: 'The server should check the current state before changing it. A request to cancel a `shipped` order must be refused (for example with `409 Conflict`), even if a stale page still shows the "Cancel" button.',
      },
      {
        type: 'heading',
        text: 'Drawing it',
      },
      {
        type: 'paragraph',
        text: 'Pen and paper is fine. Text-based tools such as Mermaid let you keep the diagram in the repository next to the code:',
      },
      {
        type: 'code',
        language: 'text',
        code: `stateDiagram-v2
  [*] --> pending
  pending --> paid: pay
  pending --> cancelled: cancel
  paid --> packed: pack
  paid --> cancelled: cancel
  packed --> shipped: ship
  shipped --> delivered: deliver
  delivered --> [*]`,
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Workflows involve people outside the app.** "Packed" might be set by a warehouse worker on a tablet; "delivered" by a courier’s system calling your API.',
          '**Failures are states too.** `payment_failed` or `refund_pending` are often forgotten until production.',
          '**Changing a workflow needs a data plan.** Adding a `packed` state means deciding what existing `paid` orders become.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop incident, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'A customer opened "My orders" in the morning, when the order was `paid`. At noon the warehouse shipped it. In the afternoon the customer clicked "Cancel" on the still-open page.',
      },
      {
        type: 'paragraph',
        text: 'Because the back-end checked the current state, it answered `409` with "This order has already shipped." The front-end showed the message and refreshed the order. No refund was issued for a parcel already on its way. **The UI showed what was possible; the server decided what was allowed.**',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Design the workflow for **book returns**: a customer requests a return, the shop approves or rejects it, the customer sends the book, the shop receives it and refunds.',
      },
    ],
    tasks: [
      'List the states.',
      'List the transitions, and who triggers each.',
      'Find two edge cases.',
      'Which buttons does the customer see in each state?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`requested`, `approved`, `rejected`, `received`, `refunded`.',
          'requested → approved / rejected (shop); approved → received (shop, when the parcel arrives); received → refunded (shop or payment system).',
          'The customer never sends the book (does `approved` expire?). The book arrives damaged (a partial refund state?).',
          '`requested`: "Cancel request". `approved`: return instructions. `rejected`: the reason. `received` / `refunded`: status only.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What does a state diagram show?',
      options: [
        'The database tables.',
        'The states something can be in and the allowed transitions between them.',
        'The page layout.',
        'The server hardware.',
      ],
      correctIndex: 1,
      explanation: 'States and transitions make the workflow and its edge cases visible.',
    },
    {
      id: 'q2',
      question: 'A stale page lets a user click "Cancel" on a shipped order. What should happen?',
      options: [
        'The order is cancelled.',
        'The server checks the current state and refuses, for example with 409.',
        'The browser crashes.',
        'Nothing; the request is ignored silently.',
      ],
      correctIndex: 1,
      explanation: 'The server is the guard of transitions. The front-end should then show the message and refresh.',
    },
    {
      id: 'q3',
      question: 'Which question helps find a missing state?',
      options: [
        '"What colour is this button?"',
        '"What happens if nothing happens? Does it expire?"',
        '"Which font do we use?"',
        '"How many developers are on the team?"',
      ],
      correctIndex: 1,
      explanation: 'Timeouts and failures are often the forgotten states.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'State diagrams',
      source: 'Mermaid',
      url: 'https://mermaid.js.org/syntax/stateDiagram.html',
      description: 'Drawing state diagrams as text.',
    },
    {
      title: 'HTTP response status codes: 409 Conflict',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      description: 'The status for a request that conflicts with the current state.',
    },
  ],
};
