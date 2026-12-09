// Week 8 · Lesson 3: Communicating with users and team members
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-08-communicating-with-users-and-team.md

export default {
  id: 'communicating-with-users-and-team',
  estimatedMinutes: 12,
  summary:
    'Clarifying questions that prevent rework, updates people can act on, and feedback that is kind and clear.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A system-aware developer talks to many people: users, product owners, designers, back-end developers, support. Good communication here is not about sounding clever. It is about **removing ambiguity** so everyone builds the same thing.',
      },
      {
        type: 'table',
        headers: ['Situation', 'Goal'],
        rows: [
          ['Unclear ticket', 'Ask a clarifying question before building'],
          ['Working on something', 'Give updates people can act on'],
          ['Blocked', 'Ask for help early, with context'],
          ['Reviewing others’ work', 'Be kind, explain why'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'A five-minute question at the start can save days of rework at the end. And as you work across front-end, back-end and data, more of your work depends on other people. Clear messages make you the developer people want on their project.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Clarifying questions: offer options',
      },
      {
        type: 'paragraph',
        text: 'Open questions ("How should this work?") are hard to answer. Questions with **concrete options** are easy:',
      },
      {
        type: 'code',
        language: 'text',
        code: `✗ "How should the discount work?"

✓ "For SAVE10 with free delivery over RM 100: should the RM 100 be
   checked (a) before the discount or (b) after it? I'd suggest (b),
   because that's what the customer actually pays."`,
      },
      {
        type: 'heading',
        text: 'Updates: status, next, blockers',
      },
      {
        type: 'code',
        language: 'text',
        code: `Wishlist: save + list are working on staging.
Next: remove button, then empty state (expect Thursday).
Blocked: need the API to return "inWishlist" on GET /api/books/:id. Asked in #backend.`,
      },
      {
        type: 'heading',
        text: 'Feedback: be kind, explain why',
      },
      {
        type: 'paragraph',
        text: 'Google’s code review guide sums it up: **be kind, explain your reasoning**, and comment on the code, not the person. "This will run the query once per book; could we fetch them in one call?" beats "This is slow."',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Match the audience',
        text: 'To a back-end developer: "`POST /api/orders` → 500 since 14:05." To a product owner: "Some customers can’t check out since 2 pm; the back-end team is on it." Same fact, different words.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Write decisions where they last.** A decision in a chat thread disappears; add it to the ticket.',
          '**Ask in public channels** when the answer could help others, rather than in private messages.',
          '**Time-box being stuck.** A common habit: try for a set time (say 30–60 minutes), then ask with what you have tried.',
          '**Say "I don’t know, I’ll find out".** It builds more trust than a confident guess.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'Two Book Shop messages, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: '**Before:** "Hey, the API is broken, can you check?" The back-end developer has to ask five questions before starting.',
      },
      {
        type: 'paragraph',
        text: '**After:** "On staging, `PATCH /api/cart/items/3` with `{ "quantity": 2 }` returns `500` (request ID `abc-123`). It worked yesterday. `GET` on the same item works. Could you look at the logs? I’m continuing on the wishlist meanwhile." They can start immediately.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Ticket: "Add a newsletter signup to the footer." Nothing else is written.',
      },
    ],
    tasks: [
      'Write two clarifying questions with concrete options.',
      'You are blocked because the signup endpoint does not exist yet. Write a short update.',
      'A teammate’s code saves the email without checking it. Write a kind review comment.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'For example: "After signing up, should we show (a) a thank-you message or (b) send a confirmation email first?" "Is it (a) for everyone or (b) only logged-out visitors?"',
          '"Newsletter form UI done with fake submit. Blocked: need POST /api/newsletter (asked in #backend). Next: form errors and success state."',
          '"The email is saved without validation, so typos like \'ali@gmail\' get stored. Could we check the format here and return a 400? Happy to pair on it."',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which clarifying question is easiest to answer?',
      options: [
        '"How should this feature work?"',
        '"Any thoughts?"',
        '"Should the total include delivery (a) or not (b)? I suggest (a)."',
        '"What do you want?"',
      ],
      correctIndex: 2,
      explanation: 'Concrete options plus a suggestion make a quick decision possible.',
    },
    {
      id: 'q2',
      question: 'What makes a good status update?',
      options: [
        'A long story of everything you tried.',
        'What is done, what is next, and what blocks you.',
        'Only "working on it".',
        'Technical details for every reader.',
      ],
      correctIndex: 1,
      explanation: 'It lets others act: unblock you, plan, or relax.',
    },
    {
      id: 'q3',
      question: 'Which review comment follows "be kind, explain why"?',
      options: [
        '"This is wrong."',
        '"Why would you do this?"',
        '"This runs a query per book, which gets slow with many books. Could we load them in one call?"',
        '"Rewrite it."',
      ],
      correctIndex: 2,
      explanation: 'It is about the code, gives the reason, and suggests a direction.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'How to write code review comments',
      source: 'Google Engineering Practices',
      url: 'https://google.github.io/eng-practices/review/reviewer/comments.html',
      description: 'Be kind, explain your reasoning, comment on the code not the developer.',
    },
  ],
};
