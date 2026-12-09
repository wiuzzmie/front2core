// Week 4 · Lesson 2: JSON, headers and parameters
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-04-json-headers-parameters.md

export default {
  id: 'json-headers-parameters',
  estimatedMinutes: 14,
  summary:
    'The three places a request carries information: parameters in the URL, headers beside it, and JSON in the body.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A request can carry information in **three places**. Knowing which one to look at is half of reading any API call:',
      },
      {
        type: 'code',
        language: 'http',
        code: `PATCH /api/cart/items/3?notify=false HTTP/1.1      ← path parameter (3), query parameter (notify)
Host: bookshop.example
Content-Type: application/json                      ← headers
Authorization: Bearer abc123

{ "quantity": 2 }                                   ← body (JSON)`,
      },
      {
        type: 'table',
        headers: ['Place', 'What goes there', 'Example'],
        rows: [
          ['**Path parameter**', 'Which resource', '`/api/books/42`'],
          ['**Query parameters**', 'Options: filter, sort, page', '`?genre=tech&page=2`'],
          ['**Headers**', 'Information about the request', '`Content-Type`, `Authorization`'],
          ['**Body**', 'The data itself, usually JSON', '`{ "quantity": 2 }`'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Many "the API is broken" bugs are really **something in the wrong place**: the token missing from the headers, a filter sent in the body instead of the query, or JSON sent without saying it is JSON. When you can read all three places in the Network tab, these bugs take minutes, not hours.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Query parameters',
      },
      {
        type: 'paragraph',
        text: 'After `?`, a list of `key=value` pairs separated by `&`. Each server decides which keys it understands, so check the API docs. `URLSearchParams` builds them safely, including encoding spaces and symbols:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const params = new URLSearchParams({ genre: 'tech', q: 'web & design' });
fetch(\`/api/books?\${params}\`);
// → /api/books?genre=tech&q=web+%26+design`,
      },
      {
        type: 'heading',
        text: 'Headers',
      },
      {
        type: 'paragraph',
        text: 'Each header is a **name: value** pair. Names are case-insensitive, and DevTools shows them in lowercase for HTTP/2. The ones you will meet most:',
      },
      {
        type: 'table',
        headers: ['Header', 'Meaning'],
        rows: [
          ['`Content-Type`', 'The format of the body: `application/json` for JSON'],
          ['`Accept`', 'The formats the client can accept back'],
          ['`Authorization`', 'Credentials, often a token: `Bearer abc123`'],
          ['`Cookie` / `Set-Cookie`', 'Cookies sent by the browser / set by the server'],
          ['`Cache-Control`', 'Caching rules'],
        ],
      },
      {
        type: 'heading',
        text: 'JSON',
      },
      {
        type: 'paragraph',
        text: '**JSON** (JavaScript Object Notation) is a **text** format based on JavaScript object syntax. Because it is text, you convert in both directions: `JSON.stringify()` turns an object into a string to send; `response.json()` or `JSON.parse()` turns the received text back into an object.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'JSON is stricter than JavaScript',
        text: 'Keys and strings need **double quotes**. No trailing commas, no comments, and no `undefined`. A single stray comma makes the whole body invalid.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Forgetting `Content-Type`** is a classic bug. If you send JSON without `Content-Type: application/json`, a strict server may reject it (for example with `415`) or ignore the body.',
          '**Tokens go in headers, not URLs.** URLs end up in browser history and server logs. Treat tokens like passwords.',
          '**Teams wrap `fetch`** in one helper that adds common headers (token, `Content-Type`) so nobody forgets them.',
          '**The part after `#` is never sent to the server.** `/books#reviews` and `/books` are the same request.',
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
        text: 'Changing a cart quantity does nothing. The Network tab shows the request:',
      },
      {
        type: 'code',
        language: 'http',
        code: `PATCH /api/cart/items/3
Content-Type: text/plain;charset=UTF-8

{"quantity":2}`,
      },
      {
        type: 'paragraph',
        text: 'The body looks right, but `Content-Type` says **plain text**. That is what `fetch` sets when the body is a string and you set no header. The server did not read it as JSON. The fix is one line: add `headers: { \'Content-Type\': \'application/json\' }`.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Read this request and answer the questions:',
      },
      {
        type: 'code',
        language: 'http',
        code: `GET /api/books?author=S.%20Lim&sort=price&page=2 HTTP/1.1
Accept: application/json
Authorization: Bearer x9y8z7`,
      },
    ],
    tasks: [
      'List the query parameters and their values.',
      'Why is there no body?',
      'What does `%20` mean?',
      'A teammate suggests putting the token in the URL as `?token=x9y8z7`. What do you say?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`author` = `S. Lim`, `sort` = `price`, `page` = `2`.',
          'It is a `GET`. A GET only reads data, and its options go in the query parameters, so it has no body.',
          'An encoded space. URLs cannot contain raw spaces, so they are encoded (`%20` or `+` in query strings).',
          'No. URLs are saved in browser history and server logs, so the token could leak. Keep it in the `Authorization` header.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Where should a "page 2, sorted by price" option usually go in a GET request?',
      options: ['The body', 'Query parameters', 'The `Content-Type` header', 'After `#` in the URL'],
      correctIndex: 1,
      explanation: 'Filters, sorting and paging are options for a GET, so they go in the query: `?sort=price&page=2`.',
    },
    {
      id: 'q2',
      question: 'Which of these is valid JSON?',
      options: [
        "`{ 'title': 'Web' }`",
        '`{ "title": "Web", }`',
        '`{ "title": "Web" }`',
        '`{ title: "Web" }`',
      ],
      correctIndex: 2,
      explanation: 'JSON needs double quotes on keys and strings, and does not allow trailing commas.',
    },
    {
      id: 'q3',
      question: 'Which header tells the server that the body is JSON?',
      options: ['`Accept`', '`Authorization`', '`Content-Type: application/json`', '`Cache-Control`'],
      correctIndex: 2,
      explanation: '`Content-Type` describes the body being sent. `Accept` describes what the client wants back.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Working with JSON',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON',
      description: 'JSON syntax rules, JSON.parse and JSON.stringify.',
    },
    {
      title: 'HTTP headers',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers',
      description: 'The full list of headers, grouped by purpose.',
    },
    {
      title: 'What is a URL?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
      description: 'Path, parameters and the anchor (#), which is never sent to the server.',
    },
    {
      title: 'URLSearchParams',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams',
      description: 'Building and reading query strings in JavaScript.',
    },
  ],
};
