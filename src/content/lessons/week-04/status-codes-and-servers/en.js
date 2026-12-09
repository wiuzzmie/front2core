// Week 4 · Lesson 3: Status codes and basic server concepts
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-04-status-codes-and-servers.md

export default {
  id: 'status-codes-and-servers',
  estimatedMinutes: 14,
  summary:
    'Read a status code like a clue: what the first digit tells you, the dozen codes you will meet most, and which part of the server sent them.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Every HTTP response starts with a **status code**: a three-digit number that says how the request went. The **first digit** is the most important part:',
      },
      {
        type: 'table',
        headers: ['Range', 'Meaning', 'Who should act?'],
        rows: [
          ['**1xx**', 'Informational', 'Rarely seen in front-end work'],
          ['**2xx**', 'Success', 'Nobody, it worked'],
          ['**3xx**', 'Redirection: look elsewhere', 'Usually the browser, automatically'],
          ['**4xx**', 'Client error: the request has a problem', 'Usually the **front-end** or the user'],
          ['**5xx**', 'Server error: the server failed', 'Usually the **back-end**'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'The status code is the **fastest way to know where a bug lives**. A `400` says "look at what you sent". A `500` says "look at the server logs". Choosing the right place to look first saves the whole team time, and lets your UI show the right message to the user.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Inside the server: where each code comes from',
      },
      {
        type: 'paragraph',
        text: 'When a request reaches the back-end, it passes through a few steps. Each step can stop it and answer with its own code:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Routing', detail: 'Is there an endpoint for this method + path? No → 404 or 405' },
          { label: 'Authentication', detail: 'Who is calling? Unknown → 401. Not allowed → 403' },
          { label: 'Validation', detail: 'Is the data correct? No → 400 or 422' },
          { label: 'Business logic + database', detail: 'Do the work. Conflict (e.g. out of stock) → 409. Crash → 500' },
          { label: 'Response', detail: 'Success → 200, 201 or 204' },
        ],
      },
      {
        type: 'heading',
        text: 'The codes you will meet most',
      },
      {
        type: 'table',
        headers: ['Code', 'Meaning'],
        rows: [
          ['`200 OK`', 'Success'],
          ['`201 Created`', 'Success, and something new was created (typical after `POST`)'],
          ['`204 No Content`', 'Success, with no body (common after `DELETE`)'],
          ['`304 Not Modified`', 'Use your cached copy'],
          ['`400 Bad Request`', 'The request is malformed or invalid'],
          ['`401 Unauthorized`', 'Actually means **unauthenticated**: log in first'],
          ['`403 Forbidden`', 'Logged in, but not allowed'],
          ['`404 Not Found`', 'No such resource (or no such endpoint)'],
          ['`409 Conflict`', 'Clashes with the current state of the server'],
          ['`429 Too Many Requests`', 'Rate limited: slow down'],
          ['`500 Internal Server Error`', 'The server hit something it could not handle'],
          ['`502` / `503` / `504`', 'A gateway got a bad answer / the server is not ready / a gateway timed out'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '`fetch` does not throw on 404 or 500',
        text: '`fetch` only rejects on problems like a network failure. A `404` or `500` is still a "successful" response to `fetch`. Check `response.ok` (true for 200–299) yourself.',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('/api/books/42');
if (!response.ok) {
  throw new Error(\`Request failed: \${response.status}\`);
}
const book = await response.json();`,
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Different codes, different UI.** `401` → send to login. `403` → "You do not have access". `404` → "Not found". `5xx` → "Something went wrong, try again".',
          '**Read the body too.** Many APIs return an error message in JSON, such as `{ "error": "Out of stock" }`. It is often more useful than the code alone.',
          '**Not every API is consistent.** Some return `200` with an error in the body, or use `400` where `422` would fit. Follow the API’s documentation, and point out inconsistencies.',
          '**In a bug report, always include the method, URL and status code.** "POST /api/orders → 409" is a far better report than "checkout is broken".',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'Three Book Shop bug reports, invented for this lesson.',
      },
      {
        type: 'table',
        headers: ['Network tab shows', 'Most likely cause', 'Who looks first'],
        rows: [
          ['`POST /api/orders` → `400`, body `{"error":"quantity must be a number"}`', 'The front-end sent `"2"` (a string)', 'Front-end'],
          ['`GET /api/orders` → `401`', 'The login token expired or was not sent', 'Front-end (check the `Authorization` header)'],
          ['`POST /api/orders` → `500`', 'The server crashed while handling it', 'Back-end (server logs)'],
        ],
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'For each situation, which status code would you expect from a well-designed Book Shop API?',
      },
    ],
    tasks: [
      'A logged-in customer places an order successfully.',
      'A customer opens `/api/orders/1005`, which belongs to someone else.',
      'A customer adds a book to the cart, but the last copy was just sold.',
      'The database is down.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`201 Created`: a new order was created. Some APIs simply return `200`, which is also acceptable.',
          '`403 Forbidden`, or `404 Not Found` if the API prefers not to reveal that the order exists.',
          '`409 Conflict`: the request is valid, but it clashes with the current stock. Some APIs use `400` or `422` here. Check their docs.',
          'A `5xx`, such as `500` or `503`. It is not the customer’s fault, so it should not be `4xx`.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'A request returns `500`. Where should you look first?',
      options: [
        'The front-end form validation',
        'The server logs',
        'The CSS',
        'The browser cache',
      ],
      correctIndex: 1,
      explanation: '`5xx` means the server failed while handling the request, so the server logs usually explain why.',
    },
    {
      id: 'q2',
      question: 'What does `401` really mean?',
      options: [
        'Logged in but not allowed',
        'Not authenticated: the server does not know who you are',
        'The resource does not exist',
        'The server crashed',
      ],
      correctIndex: 1,
      explanation:
        'Despite its name "Unauthorized", `401` means unauthenticated. "Logged in but not allowed" is `403`.',
    },
    {
      id: 'q3',
      question: '`fetch(\'/api/books/999\')` gets a `404`. What happens?',
      options: [
        'The promise rejects and goes to `catch`.',
        'The promise resolves; `response.ok` is `false`.',
        'The browser shows an error page.',
        'The request is retried automatically.',
      ],
      correctIndex: 1,
      explanation: '`fetch` only rejects on network-level problems. You must check `response.ok` or `response.status` yourself.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'HTTP response status codes',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      description: 'Every status code with a short explanation.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'Why fetch does not reject on 404, and how to check response.ok.',
    },
    {
      title: 'Response: ok property',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Response/ok',
      description: 'true when the status is in the range 200–299.',
    },
  ],
};
