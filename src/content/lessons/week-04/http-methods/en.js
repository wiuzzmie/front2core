// Week 4 · Lesson 1: HTTP methods
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-04-http-methods.md

export default {
  id: 'http-methods',
  estimatedMinutes: 12,
  summary:
    'GET, POST, PUT, PATCH and DELETE: what each one asks the server to do, and why picking the right one matters.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Every HTTP request starts with a **method**: a word that tells the server **what you want to do** with the resource at that path. People also call them **HTTP verbs**.',
      },
      {
        type: 'table',
        headers: ['Method', 'Asks the server to…', 'Book Shop example'],
        rows: [
          ['`GET`', 'Send back the resource. Read only.', '`GET /api/books/42`'],
          ['`POST`', 'Accept this data, often creating something new', '`POST /api/orders`'],
          ['`PUT`', 'Replace the whole resource with this data', '`PUT /api/users/7/address`'],
          ['`PATCH`', 'Change only part of the resource', '`PATCH /api/cart/items/3` with `{ "quantity": 2 }`'],
          ['`DELETE`', 'Delete the resource', '`DELETE /api/cart/items/3`'],
        ],
      },
      {
        type: 'paragraph',
        text: 'The same path can do different things with different methods. `GET /api/orders` lists orders; `POST /api/orders` places a new one.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**API docs are written in methods.** "`PATCH /api/cart/items/:id`" tells you the method to put in your `fetch` call.',
          '**The wrong method usually fails.** Sending `GET` where the server expects `POST` often returns `404` or `405 Method Not Allowed`.',
          '**Methods tell you what is safe to repeat.** That matters for retries, double-clicks and browser behaviour.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'In `fetch`, the method is an option. If you leave it out, the method is `GET`:',
      },
      {
        type: 'code',
        language: 'js',
        code: `fetch('/api/books/42');                       // GET

fetch('/api/cart/items/3', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ quantity: 2 }),
});`,
      },
      {
        type: 'heading',
        text: 'Two words worth knowing: safe and idempotent',
      },
      {
        type: 'list',
        items: [
          '**Safe** means read only: the client is not asking the server to change anything. `GET`, `HEAD` and `OPTIONS` are safe.',
          '**Idempotent** means sending the same request once or ten times has the **same intended effect**. All safe methods are idempotent, and so are `PUT` and `DELETE`. `POST` and `PATCH` are **not guaranteed** to be.',
        ],
      },
      {
        type: 'table',
        headers: ['', 'Safe', 'Idempotent'],
        rows: [
          ['`GET`', 'Yes', 'Yes'],
          ['`PUT`', 'No', 'Yes'],
          ['`DELETE`', 'No', 'Yes'],
          ['`POST`', 'No', 'No'],
          ['`PATCH`', 'No', 'No (not guaranteed)'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'These are promises, not guarantees',
        text: 'The HTTP specification describes what each method should mean, but the **server code** must follow it. Nothing stops a badly built API from changing data on a `GET`. That is a bug in the API.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Never change data on GET.** Browsers and crawlers assume `GET` is safe and may call it without the user meaning to, for example when pre-fetching links.',
          '**Retrying is safer for idempotent methods.** If a `DELETE` times out, sending it again is fine. If a `POST /api/orders` times out, sending it again might create **two orders**.',
          '**Guard against double submits.** Disabling the "Place order" button while the `POST` is in progress is a common front-end defence.',
          '**HTML forms only send GET and POST.** For `PUT`, `PATCH` or `DELETE` you use JavaScript (`fetch`).',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop bug report, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: '"A customer was charged twice." In the Network tab you find **two** `POST /api/orders` requests, 300 ms apart. The customer double-clicked "Place order", and because `POST` is not idempotent, the server created two orders.',
      },
      {
        type: 'paragraph',
        text: 'The front-end fix: disable the button as soon as it is clicked, and enable it again only if the request fails. The back-end team may also add their own protection, because the front-end cannot catch every case.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Pick the method for each Book Shop action:',
      },
    ],
    tasks: [
      'Show the list of books.',
      'Remove a book from the cart.',
      'Change the quantity of a cart item from 1 to 3.',
      'Submit a new review for a book.',
      'A `GET /api/cart/clear` endpoint empties the cart. What is wrong with it?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`GET /api/books`.',
          '`DELETE /api/cart/items/:id`.',
          '`PATCH /api/cart/items/:id` with `{ "quantity": 3 }`, because only one field changes.',
          '`POST /api/books/:id/reviews`. It creates something new.',
          'It changes data using `GET`. A browser pre-fetch or a crawler could empty someone’s cart. It should be `DELETE /api/cart/items` or `POST /api/cart/clear`.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What method does `fetch(url)` use when you do not set one?',
      options: ['POST', 'GET', 'PUT', 'It throws an error'],
      correctIndex: 1,
      explanation: '`GET` is the default method for `fetch`.',
    },
    {
      id: 'q2',
      question: 'Which method is **not** guaranteed to be idempotent?',
      options: ['GET', 'PUT', 'DELETE', 'POST'],
      correctIndex: 3,
      explanation:
        'Sending the same `POST` twice may create two things, such as two orders. `GET`, `PUT` and `DELETE` are idempotent.',
    },
    {
      id: 'q3',
      question: 'You want to change only a user’s phone number, not the rest of their profile. Which method fits best?',
      options: ['PUT', 'PATCH', 'GET', 'DELETE'],
      correctIndex: 1,
      explanation:
        '`PATCH` applies a partial change. `PUT` replaces the whole resource, so you would have to send every field.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'HTTP request methods',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
      description: 'Every method, plus the safe / idempotent / cacheable table.',
    },
    {
      title: 'Safe (HTTP Methods)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Safe/HTTP',
      description: 'What "safe" means and why GET must not change data.',
    },
    {
      title: 'Idempotent',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
      description: 'What "idempotent" means and why it matters for retries.',
    },
    {
      title: 'PATCH request method',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH',
      description: 'How PATCH differs from PUT.',
    },
  ],
};
