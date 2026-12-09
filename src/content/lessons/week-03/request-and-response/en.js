// Week 3 · Lesson 3: Request and Response  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-03-request-and-response.md

export default {
  id: 'request-and-response',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Take an HTTP request and response apart, line by line. Then find every part in your fetch code and in the browser’s Network tab.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'HTTP has two kinds of **messages**: a **request**, sent by the client to ask the server to do something, and a **response**, the server’s answer. Both have the same four-part structure:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**A start line**: one line that says what this message is.',
          '**Headers**: extra information about the message, one per line, written as `Name: value`.',
          '**An empty line**: marks the end of the headers.',
          '**A body** (optional): the actual data, such as JSON.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Here is a real-looking pair from the Book Shop: adding book 42 to the cart.',
      },
      {
        type: 'code',
        language: 'http',
        caption: 'The request (illustrative)',
        code: `POST /api/cart/items HTTP/1.1
Host: bookshop.example
Content-Type: application/json
Content-Length: 26

{"bookId":42,"quantity":1}`,
      },
      {
        type: 'code',
        language: 'http',
        caption: 'The response (illustrative)',
        code: `HTTP/1.1 201 Created
Content-Type: application/json

{"items":[{"bookId":42,"quantity":1}],"total":"39.90"}`,
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Most "the API is broken" bugs are really a mismatch in one of these parts. Being able to read both messages lets you:',
      },
      {
        type: 'list',
        items: [
          '**Prove what was sent.** "My code sends `quantity` as the string `"1"`" is a fact you can check in the request body.',
          '**Prove what came back.** The status code and body show exactly how the server answered.',
          '**Report bugs precisely.** A bug report with the method, URL, status code and response body can often be fixed without a meeting.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'The request, part by part',
      },
      {
        type: 'table',
        headers: ['Part', 'In the example', 'Meaning'],
        rows: [
          ['**Method**', '`POST`', 'What the client wants to do. GET asks for data; POST sends data'],
          ['**Request target**', '`/api/cart/items`', 'Which resource. It can include a query string, such as `?page=2`'],
          ['**Protocol version**', '`HTTP/1.1`', 'Which version of HTTP the message uses'],
          ['**Headers**', '`Host`, `Content-Type`, `Content-Length`', 'Which site, what format the body is in, and how big it is'],
          ['**Body**', '`{"bookId":42,"quantity":1}`', 'The data being sent'],
        ],
      },
      {
        type: 'heading',
        text: 'The response, part by part',
      },
      {
        type: 'table',
        headers: ['Part', 'In the example', 'Meaning'],
        rows: [
          ['**Protocol version**', '`HTTP/1.1`', 'Which version of HTTP'],
          ['**Status code**', '`201`', 'The outcome as a number: here, "created successfully"'],
          ['**Reason phrase**', '`Created`', 'A short, human-readable description. Optional and purely informational'],
          ['**Headers**', '`Content-Type`', 'Information about the response, such as the format of the body'],
          ['**Body**', '`{"items":[…],"total":"39.90"}`', 'The data sent back'],
        ],
      },
      {
        type: 'paragraph',
        text: 'You rarely write these messages by hand. Your `fetch` call describes the request, and the browser builds the message. Every option maps to a part:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('/api/cart/items', {     // request target
  method: 'POST',                                         // method
  headers: { 'Content-Type': 'application/json' },        // headers
  body: JSON.stringify({ bookId: 42, quantity: 1 }),      // body
});

response.status;                       // 201          ← status code
response.headers.get('Content-Type');  // "application/json"  ← a header
const cart = await response.json();    // the body, parsed from JSON`,
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'HTTP/2 and beyond',
        text: 'Newer versions of HTTP send messages in a binary format instead of plain text, so they are harder to read raw. But the meaning is the same: method, target, headers, status code, body. DevTools shows them in the same readable way.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'In practice you read requests and responses in the browser’s DevTools **Network** panel. Click a request, and Chrome shows several tabs:',
      },
      {
        type: 'table',
        headers: ['Tab', 'What it shows'],
        rows: [
          ['**Headers**', 'The URL, method and status code (under General), plus the request and response headers'],
          ['**Payload**', 'What was sent: query string parameters and form or JSON data'],
          ['**Preview**', 'The response body, formatted to be easy to read'],
          ['**Response**', 'The raw response body, exactly as received'],
          ['**Timing**', 'How long each phase of the request took'],
        ],
      },
      {
        type: 'list',
        items: [
          '**Filter by Fetch/XHR** to hide images, CSS and scripts and see only API calls.',
          '**Turn on "Preserve log"** to keep requests when the page reloads or navigates, which is useful when a form submit reloads the page.',
          '**Copy the details into bug reports**: method, URL, status code, and the relevant part of the request and response bodies.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'Invented, but a very typical debugging session.',
      },
      {
        type: 'paragraph',
        text: 'A tester reports: "Add to cart doesn’t work." You open DevTools, click the button, and find the request in the Network panel:',
      },
      {
        type: 'list',
        items: [
          '**Headers tab:** `POST /api/cart/items`, status `400 Bad Request`.',
          '**Payload tab:** `{"bookId":"42","qty":1}`',
          '**Response tab:** `{"error":"quantity is required"}`',
        ],
      },
      {
        type: 'paragraph',
        text: 'The response body tells you exactly what the server expected: a field called `quantity`, but the front-end sent `qty`. The payload also shows `bookId` as a string, `"42"`, which may be the next problem. The bug is in the **request the front-end built**, and you found it in two minutes without touching the back-end.',
      },
      {
        type: 'paragraph',
        text: 'Compare that with the original report. "Add to cart doesn’t work" could mean anything. "`POST /api/cart/items` returns 400, `quantity is required`, because we send `qty`" is already the fix.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Read this request and response from the Book Shop:',
      },
      {
        type: 'code',
        language: 'http',
        code: `GET /api/books?author=S.%20Lim&page=1 HTTP/1.1
Host: bookshop.example
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60

{"books":[{"id":42,"title":"Learning the Web","price":"39.90"}],"page":1,"totalPages":1}`,
      },
    ],
    tasks: [
      'What is the method, and what is the request target? Which part of the target is the query string?',
      'Does this request have a body? Why does that make sense?',
      'Was the request successful? How do you know?',
      'In which DevTools tabs would you find: (a) the status code, (b) `author=S. Lim`, (c) the list of books?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Method `GET`. Target `/api/books?author=S.%20Lim&page=1`. The query string is everything after `?`: `author=S.%20Lim&page=1`. `%20` is how a space is written in a URL.',
          'No body. A GET request asks for data; the details of what to get are in the URL instead.',
          'Yes: the status code is `200`, which means success. The body contains the matching books.',
          '(a) **Headers** (under General). (b) **Payload** (query string parameters, shown decoded). (c) **Preview** or **Response**.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which list contains the parts of an HTTP request, in order?',
      options: [
        'Body, headers, start line.',
        'Start line (method, target, version), headers, empty line, optional body.',
        'Status code, headers, body.',
        'URL, cookies, JavaScript.',
      ],
      correctIndex: 1,
      explanation:
        'A request starts with a request line (method, target and HTTP version), followed by headers, an empty line, and optionally a body.',
    },
    {
      id: 'q2',
      question: 'In `HTTP/1.1 404 Not Found`, which part tells your code the outcome?',
      options: [
        '`HTTP/1.1`',
        'The status code `404`.',
        'The reason phrase `Not Found`, which code should compare.',
        'None of it; you must read the body.',
      ],
      correctIndex: 1,
      explanation:
        'The status code is the machine-readable outcome. The reason phrase is optional, purely informational text, so code should rely on the number (for example `response.status`).',
    },
    {
      id: 'q3',
      question: 'You want to see the exact JSON your front-end sent in a POST request. Which DevTools tab do you open?',
      options: ['Timing', 'Payload', 'Preview', 'Console'],
      correctIndex: 1,
      explanation:
        'The Payload tab shows what the request sent: query string parameters and form or JSON body data. Preview and Response show what came back.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'HTTP messages',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages',
      description: 'The structure of requests and responses, part by part.',
    },
    {
      title: 'Network features reference',
      source: 'Chrome for Developers',
      url: 'https://developer.chrome.com/docs/devtools/network/reference',
      description: 'The Headers, Payload, Preview, Response and Timing tabs, filters and Preserve log.',
    },
    {
      title: 'Inspect network activity',
      source: 'Chrome for Developers',
      url: 'https://developer.chrome.com/docs/devtools/network',
      description: 'A hands-on tutorial for the Network panel.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'Setting the method, headers and body of a request, and reading the response.',
    },
  ],
};
