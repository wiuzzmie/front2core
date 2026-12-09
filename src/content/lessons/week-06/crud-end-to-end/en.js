// Week 6 · Lesson 1: CRUD operations end to end
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-06-crud-end-to-end.md

export default {
  id: 'crud-end-to-end',
  estimatedMinutes: 12,
  summary:
    'Create, Read, Update, Delete: the same four actions seen in the UI, the HTTP request, the SQL and the response.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**CRUD** stands for **Create, Read, Update, Delete**: the four basic things you can do with stored data. Almost every feature is built from them. The useful part is that each one appears in **every layer** of the system, with a different name:',
      },
      {
        type: 'table',
        headers: ['CRUD', 'UI action', 'HTTP', 'SQL', 'Typical success'],
        rows: [
          ['**Create**', '"Add to cart"', '`POST`', '`INSERT`', '`201 Created`'],
          ['**Read**', 'Open the cart', '`GET`', '`SELECT`', '`200 OK`'],
          ['**Update**', 'Change quantity', '`PATCH` / `PUT`', '`UPDATE`', '`200 OK`'],
          ['**Delete**', '"Remove"', '`DELETE`', '`DELETE`', '`204 No Content`'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'This table is a **translation key**. When a designer says "users can edit their address", you can immediately picture a form, a `PATCH` request, an `UPDATE` statement and a success response, and ask the right questions about each one. It turns a feature request into concrete work for every layer.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Follow one Update, "change a cart item quantity", through every layer:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'UI', detail: 'User picks 2 in the quantity box' },
          { label: 'Request', detail: 'PATCH /api/cart/items/3  { "quantity": 2 }' },
          { label: 'Back-end', detail: 'Checks login, validates quantity > 0, checks stock' },
          { label: 'Database', detail: 'UPDATE cart_items SET quantity = 2 WHERE id = 3' },
          { label: 'Response', detail: '200 OK  { "id": 3, "quantity": 2, "subtotal": "79.80" }' },
          { label: 'UI', detail: 'Shows the new quantity and subtotal' },
        ],
      },
      {
        type: 'heading',
        text: 'Keeping the screen in sync after a change',
      },
      {
        type: 'paragraph',
        text: 'After a Create, Update or Delete, the data on screen is out of date. There are three common ways to fix that:',
      },
      {
        type: 'list',
        items: [
          '**Use the response.** The API returns the updated item; put it into state. Simple and accurate.',
          '**Read again.** After the change, send a fresh `GET`. One extra request, but always correct.',
          '**Optimistic update.** Change the screen immediately, then undo it if the request fails. Feels fastest, but you must handle the failure case.',
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Not everything maps one-to-one.** "Place order" is one `POST`, but the back-end may `INSERT` an order, `INSERT` several items and `UPDATE` stock, all at once.',
          '**"Delete" is often an update.** Many systems hide records (`UPDATE … SET deleted_at = now()`) instead of deleting them, to keep history.',
          '**Every write can fail.** Design the UI for the failure case of each Create, Update and Delete, not just the happy path.',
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
        text: 'A customer removes a book from the cart. It disappears, but the **total** at the bottom does not change until they reload. The Network tab shows `DELETE /api/cart/items/3 → 204`, so the server did its job.',
      },
      {
        type: 'paragraph',
        text: 'The bug is in the "keep the screen in sync" step. The component removed the item from its list, but the total comes from a separate cart summary that was never refreshed. A `204` has no body, so the front-end must either recalculate the total or read the cart again.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop is adding **wishlists**: customers can save books, view their list, and remove books from it.',
      },
    ],
    tasks: [
      'List the CRUD operations this feature needs.',
      'For each one, write the HTTP method and a sensible path.',
      'For each one, write the SQL statement type.',
      'Which operation is missing from the feature description, and would you ask about it?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Create (save a book), Read (view the list), Delete (remove a book).',
          '`POST /api/wishlist/items`, `GET /api/wishlist/items`, `DELETE /api/wishlist/items/:bookId`.',
          '`INSERT`, `SELECT`, `DELETE`.',
          '**Update**. Maybe there is nothing to update, or maybe users want to add a note or reorder the list. Asking now avoids rework later.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which HTTP method and SQL statement usually go with "Create"?',
      options: ['GET and SELECT', 'POST and INSERT', 'PATCH and UPDATE', 'DELETE and DELETE'],
      correctIndex: 1,
      explanation: 'Creating something new is usually a `POST` request that runs an `INSERT`.',
    },
    {
      id: 'q2',
      question: 'A `DELETE` returns `204 No Content`. What does that mean for the front-end?',
      options: [
        'The delete failed.',
        'It worked, but there is no response body, so the UI must update itself.',
        'The server is down.',
        'The front-end must retry.',
      ],
      correctIndex: 1,
      explanation: '`204` is success with no body. Any totals or counts on screen must be updated by the front-end.',
    },
    {
      id: 'q3',
      question: 'What is an optimistic update?',
      options: [
        'Updating the database without checking anything.',
        'Changing the screen before the server confirms, and undoing it if the request fails.',
        'Sending the same request twice to be sure.',
        'Only updating when the user reloads.',
      ],
      correctIndex: 1,
      explanation: 'It makes the UI feel instant, but it needs a plan for when the request fails.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'CRUD (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/CRUD',
      description: 'The four basic functions of persistent storage.',
    },
    {
      title: 'HTTP request methods',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
      description: 'Revisit from Week 4: which method matches which action.',
    },
    {
      title: 'Updates',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-update.html',
      description: 'The UPDATE statement.',
    },
  ],
};
