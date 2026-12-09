// Week 8 · Lesson 1: Translating requirements into system functionality
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-08-requirement-to-feature.md

export default {
  id: 'requirement-to-feature',
  estimatedMinutes: 13,
  summary:
    'Break one requirement into front-end, API, back-end and database work, and slice it so something useful ships early.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A requirement describes behaviour. A **feature** is that behaviour built across the layers of the system. Translating one into the other means asking, for each layer: **what has to change here?**',
      },
      {
        type: 'table',
        headers: ['Layer', 'Question to ask'],
        rows: [
          ['**UI**', 'Which screens, states and messages are new or changed?'],
          ['**API**', 'Which endpoints are new or changed? What do they accept and return?'],
          ['**Back-end**', 'Which rules, permissions and calculations?'],
          ['**Database**', 'Which tables or columns are new? Is there existing data to migrate?'],
          ['**Other**', 'Emails, payments, admin tools, analytics?'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'A "small UI change" that needs a new table and a new endpoint is not small. Breaking a requirement down **before** estimating avoids surprises, shows who needs to be involved, and lets front-end and back-end agree on the API early so both can work at the same time.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Take the requirement **"Customers can save books to a wishlist."**',
      },
      {
        type: 'table',
        headers: ['Layer', 'Work'],
        rows: [
          ['Database', 'New `wishlist_items` table (`customer_id`, `book_id`, `created_at`), unique per customer and book'],
          ['API', '`GET`, `POST` and `DELETE` on `/api/wishlist/items`'],
          ['Back-end', 'Must be logged in; adding the same book twice does nothing'],
          ['UI', 'Heart button on book page (logged-out → login prompt), new "My wishlist" page with empty state'],
        ],
      },
      {
        type: 'heading',
        text: 'Slice it vertically',
      },
      {
        type: 'paragraph',
        text: 'Instead of building "all the database work", then "all the API", then "all the UI", build a **thin slice through every layer** that a user can already use, then add to it:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Save a book and see it on the wishlist page (all layers, minimal UI).',
          'Remove a book from the wishlist.',
          'Show a filled heart on books already in the wishlist.',
          'Email when a wishlist book goes on sale (maybe later).',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'A quick check: INVEST',
        text: 'A good story is **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall and **T**estable. If a slice fails "Valuable" (nobody can use it alone), it is probably a horizontal layer, not a vertical slice.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Agree on the API contract first.** Write the endpoint, request and example response in the ticket. The front-end can build against fake data in that shape.',
          '**List open questions explicitly** in the ticket instead of guessing. Guesses become bugs.',
          '**Look for existing pieces.** Maybe there is already a "favourites" table or a similar component you can reuse.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop estimate, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Request: "Show **\'Customers also bought\'** on each book page. Should be quick, it’s just a list." Breaking it down reveals the truth: the UI is quick, but the back-end must find other books in the same orders (a query across `order_items`), which may be slow on large data and need caching.',
      },
      {
        type: 'paragraph',
        text: 'You reply with a breakdown and a suggestion: "First slice: show **other books by the same author**, which uses data we already have. \'Customers also bought\' as a second step once the back-end has looked at the query." The product owner gets something useful this week, with no surprise.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Requirement: "Customers can rate a book from 1 to 5 stars, and the book page shows the average rating."',
      },
    ],
    tasks: [
      'List the work for each layer: database, API, back-end, UI.',
      'Propose a first vertical slice.',
      'Write two open questions for the product owner.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Database: `ratings` table, unique per customer and book. API: `POST /api/books/:id/ratings`, and `averageRating` in `GET /api/books/:id`. Back-end: must be logged in, value 1–5, calculate the average. UI: star picker, average display, logged-out state.',
          'Logged-in customers can rate, and the average appears on the book page. Leave "change my rating" for later.',
          'Can customers rate books they have not bought? Can they change their rating? What do we show when a book has no ratings?',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What is a vertical slice?',
      options: [
        'All the database work for a feature.',
        'A thin piece of the feature through every layer that a user can already use.',
        'The UI only, without an API.',
        'A part of the page layout.',
      ],
      correctIndex: 1,
      explanation: 'It delivers value early and proves that all layers work together.',
    },
    {
      id: 'q2',
      question: 'Why agree on the API contract early?',
      options: [
        'So the back-end can skip testing.',
        'So front-end and back-end can work in parallel against the same shape.',
        'Because APIs cannot change later.',
        'To avoid writing documentation.',
      ],
      correctIndex: 1,
      explanation: 'The front-end can use fake data in the agreed shape until the real endpoint is ready.',
    },
    {
      id: 'q3',
      question: 'In INVEST, what does the "V" stand for?',
      options: ['Visual', 'Valuable', 'Verified', 'Versioned'],
      correctIndex: 1,
      explanation: 'Each story should deliver value on its own.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'INVEST (Glossary)',
      source: 'Agile Alliance',
      url: 'https://agilealliance.org/glossary/invest/',
      description: 'The checklist for a good user story.',
    },
    {
      title: 'User stories with examples and a template',
      source: 'Atlassian',
      url: 'https://www.atlassian.com/agile/project-management/user-stories',
      description: 'Breaking down work into stories.',
    },
  ],
};
