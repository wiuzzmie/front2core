// Week 3 · Lesson 2: API fundamentals  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-03-api-fundamentals.md

export default {
  id: 'api-fundamentals',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Understand what an API is, what an endpoint is, and how to read API documentation, so that "just call the API" stops being a mystery.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'An **API** (Application Programming Interface) is a set of features and rules that lets **one piece of software use another**, without a human clicking anything. MDN describes it as a **contract** between the application offering the API and the software that uses it.',
      },
      {
        type: 'paragraph',
        text: 'You already use APIs every day. In web development the word covers three related things:',
      },
      {
        type: 'table',
        headers: ['Kind', 'Where it lives', 'Examples'],
        rows: [
          ['**Browser APIs**', 'Built into the browser, used from JavaScript', '`fetch`, `localStorage`, the DOM (`document.querySelector`)'],
          ['**Third-party APIs**', 'Run by another company, reached over the network', 'Maps, payments, email sending'],
          ['**Your back-end’s API**', 'Run by your team, reached over HTTP', 'The Book Shop’s `/api/books`'],
        ],
      },
      {
        type: 'paragraph',
        text: 'In this course, "the API" usually means the last two: a **web API** that a program calls over HTTP. Each address you can call is an **endpoint**, defined by an **HTTP method** and a **path**:',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'The Book Shop API endpoints (illustrative)',
        code: `GET   /api/books          List all books
GET   /api/books/:id      Get one book
POST  /api/cart/items     Add a book to the cart
POST  /api/orders         Place an order
GET   /api/orders         List my orders`,
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'What does ":id" mean?',
        text: '`:id` (or `{id}` in some documentation) is a **path parameter**: a placeholder you replace with a real value. `GET /api/books/:id` becomes `GET /api/books/42` when you want book 42.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'As a front-end developer, the API is **the boundary between your work and the back-end**. Almost every data-related task touches it:',
      },
      {
        type: 'list',
        items: [
          '**You build against it.** Your components are only as correct as your understanding of what each endpoint accepts and returns.',
          '**You negotiate it.** When a screen needs new data, you discuss with the back-end team what the endpoint should look like.',
          '**You debug across it.** When something breaks, the first question is: did the front-end send the wrong request, or did the API send the wrong response?',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'A web API is a set of endpoints on a server. Calling one is an ordinary HTTP request. The API decides what to do based on the method and path, then answers with a response, usually **JSON** data:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('/api/books/42');   // method GET (default), path /api/books/42
const book = await response.json();

console.log(book);
// { "id": 42, "title": "Learning the Web", "author": "S. Lim",
//   "price": "39.90", "stock": 3 }`,
      },
      {
        type: 'paragraph',
        text: 'Because an API is a contract, both sides must agree on it. **API documentation** is where the contract is written down. Good documentation, such as GitHub’s, describes for every endpoint:',
      },
      {
        type: 'list',
        items: [
          '**The method and path**, such as `GET /api/books/:id`.',
          '**Parameters**: path parameters, query parameters (`?page=2`), and body data for methods like POST.',
          '**Headers and authentication**: for example, whether you must send a token to prove who you are.',
          '**Responses**: the status codes it can return, and an example of each response body.',
        ],
      },
      {
        type: 'heading',
        text: 'What about "REST"?',
      },
      {
        type: 'paragraph',
        text: 'You will often hear "REST API" or "RESTful API". REST is a set of architecture rules, built around **resources** (such as books or orders) that are transferred using standard HTTP. MDN notes that many HTTP APIs are called RESTful without following every rule, and that beginners can treat "REST API" as **an HTTP service you can call with standard web tools**. That is enough for now.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**The contract comes first.** Teams often agree on the endpoints and response shapes before building, so front-end and back-end can work at the same time. The front-end may use fake data in the agreed shape until the real API is ready.',
          '**Docs can be out of date.** When the documentation and the real response disagree, trust what you see in the Network tab, and tell the team so the docs can be fixed.',
          '**Many endpoints need authentication.** The request must carry proof of who is calling, such as a token. GitHub warns developers to treat access tokens like passwords.',
          '**Third-party APIs have their own rules.** For example, GitHub’s API requires a `User-Agent` header and rejects requests without one. Always read the provider’s documentation before calling it.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative documentation',
        text: 'This is how the Book Shop team might document one endpoint.',
      },
      {
        type: 'code',
        language: 'text',
        code: `GET /api/books/:id
Returns one book.

Path parameters
  id        number   required   The book's id

Responses
  200 OK          { "id": 42, "title": "…", "author": "…",
                    "price": "39.90", "stock": 3 }
  404 Not Found   { "error": "Book not found" }`,
      },
      {
        type: 'paragraph',
        text: 'Reading this, you already know how to build the book details page: call the endpoint with the book’s id, show the data on 200, and show a friendly "not found" message on 404. You also know the price comes as a **string** (`"39.90"`), not a number, which matters if you want to calculate with it.',
      },
      {
        type: 'paragraph',
        text: 'Now suppose a designer asks to show the **publisher** on the page. The documentation shows no `publisher` field. Before writing any code, the right move is to ask the back-end team: "Can `GET /api/books/:id` also return the publisher?" The API is a contract; changing it is a conversation.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'You are building the Book Shop "Order history" page. The API documentation says:',
      },
      {
        type: 'code',
        language: 'text',
        code: `GET /api/orders
Returns the orders of the logged-in customer, newest first.
Requires authentication.

Query parameters
  page      number   optional   Page number, starting at 1 (default 1)

Responses
  200 OK            { "orders": [ { "id": 1001, "date": "2026-11-30",
                                    "total": "84.40", "status": "shipped" } ],
                      "page": 1, "totalPages": 3 }
  401 Unauthorized  { "error": "Login required" }`,
      },
    ],
    tasks: [
      'Write the URL you would call to get the second page of orders.',
      'What should the page show if the response is 401?',
      'The page needs to show how many books were in each order. Can you build that from this endpoint? What would you do?',
      'Is `fetch` a browser API or a web API? And `/api/orders`?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`/api/orders?page=2`. The page number is a **query parameter**, added after `?`.',
          'A 401 means the customer is not logged in (or their login expired). Show a message and a link to log in, rather than a generic error.',
          '**No.** Each order only has id, date, total and status. Do not guess. Ask the back-end team whether the endpoint can include the number of items, or whether another endpoint provides it.',
          '`fetch` is a **browser API**: built into the browser. `/api/orders` is an endpoint of the Book Shop’s **web API**, running on the server. You use the first to call the second.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which description of an API is best?',
      options: [
        'A database that stores the application’s data.',
        'A contract that lets one piece of software use the features of another.',
        'The visual design of a web page.',
        'A JavaScript library such as React.',
      ],
      correctIndex: 1,
      explanation:
        'An API is a set of features and rules that lets software interact with other software. It works like a contract between the provider and the user of the API.',
    },
    {
      id: 'q2',
      question: 'What defines a web API endpoint?',
      options: [
        'Only the domain name.',
        'An HTTP method and a path, such as `GET /api/books/:id`.',
        'The name of the React component that calls it.',
        'The database table it reads from.',
      ],
      correctIndex: 1,
      explanation:
        'Each endpoint has a method and a path. `GET /api/books` and `POST /api/books` are different endpoints, even though the path is the same.',
    },
    {
      id: 'q3',
      question: 'The API documentation says a field is called `authorName`, but the Network tab shows the response contains `author`. What should you do?',
      options: [
        'Use `authorName`, because the documentation is always right.',
        'Build against what the API actually returns, and tell the team the documentation is out of date.',
        'Rename the field in the database yourself.',
        'Ignore the field.',
      ],
      correctIndex: 1,
      explanation:
        'The real response is what your code will receive. Documentation can drift from reality, so report the difference so it can be fixed, and confirm which one is intended.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'API (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/API',
      description: 'A short definition of an API as a contract between pieces of software.',
    },
    {
      title: 'Introduction to web APIs',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction',
      description: 'Browser APIs and third-party APIs, and how they relate to JavaScript.',
    },
    {
      title: 'REST (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
      description: 'What REST means, and why many "REST APIs" do not follow every rule.',
    },
    {
      title: 'Getting started with the REST API',
      source: 'GitHub Docs',
      url: 'https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api',
      description: 'A real example of API documentation: methods, paths, path parameters, headers and authentication.',
    },
  ],
};
