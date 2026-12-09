// Week 2 · Lesson 2: How system components communicate  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-02-how-components-communicate.md

export default {
  id: 'how-components-communicate',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Follow one click from the browser to the database and back. Learn which part talks to which, who starts each conversation, and what can go wrong at every step.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A web application is a set of separate parts that **send messages to each other**. Each part only does its own job, and relies on the others for the rest. In the Book Shop, the main connections are:',
      },
      {
        type: 'table',
        headers: ['From → To', 'How they talk', 'Example message'],
        rows: [
          ['**Browser → Back-end**', 'HTTP requests and responses, usually with JSON data', '`GET /api/books/42`'],
          ['**Back-end → Database**', 'Queries, usually in SQL, over a database connection', '`SELECT … FROM books WHERE id = 42`'],
          ['**Back-end → External service**', 'HTTP requests to the other company’s API', '"Charge RM39.90 to this card", "Send this email"'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Every connection follows the same pattern: one side sends a **request**, the other side sends back a **response**. In HTTP, the conversation is always started by the **client**, usually the browser. The server answers; it does not start a conversation on its own.',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Client and server are roles',
        text: 'The back-end is a server when the browser calls it, but it is a **client** when it calls the database or the payment provider. "Client" simply means "the side that asks".',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'When something breaks, the error you see in the browser is often caused **further down the chain**. A "Something went wrong" message on the checkout page might come from the payment provider, two steps away from your code. Knowing the chain lets you:',
      },
      {
        type: 'list',
        items: [
          '**Find the failing link**, instead of guessing.',
          '**Explain a problem clearly**: "the back-end returns 500 when it calls the payment API" is far more useful than "checkout is broken".',
          '**Understand speed**: the time a request takes includes every step behind it, not just your component.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'MDN describes the steps of a "dynamic request", one where the server builds the answer using data. Adapted to the Book Shop, viewing book 42 looks like this:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Browser sends a request', detail: 'The React app calls fetch(\'/api/books/42\'). The browser sends an HTTP GET request' },
          { label: 'Web server receives it', detail: 'It sees that /api/... is a dynamic request and passes it to the web application (the back-end code)' },
          { label: 'Back-end works out what is needed', detail: 'From the URL it knows the user wants book 42' },
          { label: 'Back-end asks the database', detail: 'It runs a query and waits for the rows' },
          { label: 'Back-end builds the response', detail: 'It turns the data into JSON and adds a status code, such as 200 (success) or 404 (not found)' },
          { label: 'Browser receives the response', detail: 'The fetch promise resolves, React updates its state, and the page re-renders' },
        ],
        caption: 'One request, passing through four parts and back.',
      },
      {
        type: 'paragraph',
        text: 'On the front-end, that whole journey is a few lines of code. Each line maps to a part of the flow:',
      },
      {
        type: 'code',
        language: 'js',
        code: `try {
  const response = await fetch('/api/books/42'); // step 1, then wait for 2–5

  if (!response.ok) {
    // The back-end answered, but with an error status (e.g. 404 or 500)
    throw new Error(\`Server answered with \${response.status}\`);
  }

  const book = await response.json();             // step 6: read the JSON data
  setBook(book);
} catch (error) {
  // Either the request never got an answer (network problem),
  // or we threw above because of an error status.
  setError(error.message);
}`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Two different kinds of failure',
        text: 'MDN explains that `fetch()` rejects on errors such as a **network error**, but **not** when the server answers with an error status like 404. In that case the promise still resolves, and you must check `response.ok` yourself.',
      },
      {
        type: 'paragraph',
        text: 'The back-end can also do work that is not about the database at all, for example sending an order confirmation email. And it does not have to return HTML: modern front-ends usually receive **JSON data** and build the page themselves.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**There are often more parts in between.** Between the browser and the server there may be other machines, called **proxies**, such as caches or load balancers. You usually do not see them, but they can affect what you receive.',
          '**Each link has its own failure.** The browser can be offline. The back-end can crash. The database can be slow or unreachable. An external service can time out. Each shows up differently in the browser.',
          '**Teams agree on contracts.** The front-end and back-end agree on the URL, the request data and the response shape for each endpoint. If either side changes it without telling the other, the connection breaks.',
          '**The Network tab shows only the first link.** DevTools shows what the browser sent and received. What happened between the back-end and the database is in the **server logs**, which you will learn to read in Phase 5.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'Invented details, but a realistic chain of events.',
      },
      {
        type: 'paragraph',
        text: 'A customer clicks **"Add to cart"** on book 42. Here is every message that is sent:',
      },
      {
        type: 'code',
        language: 'text',
        code: `Browser  ──POST /api/cart/items {"bookId":42,"quantity":1}──▶  Back-end
Back-end ──SELECT stock FROM books WHERE id = 42──────────────▶  Database
Database ──stock = 3─────────────────────────────────────────▶  Back-end
Back-end ──INSERT INTO cart_items …──────────────────────────▶  Database
Database ──OK────────────────────────────────────────────────▶  Back-end
Back-end ──201 Created {"items":[…],"total":"39.90"}─────────▶  Browser`,
      },
      {
        type: 'paragraph',
        text: 'Now imagine the database is unreachable. The back-end cannot run its query, so it answers the browser with **`500 Internal Server Error`**. In the browser, `fetch` still resolves (the back-end did answer), `response.ok` is `false`, and your code shows an error message.',
      },
      {
        type: 'paragraph',
        text: 'From the front-end, "the database is down" and "the back-end has a bug" can both look like the same 500. That is exactly why knowing the chain matters: you know the problem is **behind** the back-end, and you know who to ask.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Customers report four different problems with the Book Shop:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'On the train, the catalogue shows "Failed to fetch". The Network tab shows no response at all.',
          'Book 9999 shows "Book not found".',
          'Checkout shows "Something went wrong". The Network tab shows `POST /api/orders` returned `500` after 30 seconds. The back-end log says: "Timed out waiting for payment provider".',
          'The catalogue takes 8 seconds to load. The Network tab shows `GET /api/books` took 7.9 seconds, and the back-end log shows its database query took 7.7 seconds.',
        ],
      },
    ],
    tasks: [
      'For each problem, which link in the chain is most likely failing: browser ↔ back-end, back-end ↔ database, or back-end ↔ external service? Or is nothing broken?',
      'For problem 1, would the `catch` block or the `!response.ok` branch in the code above handle it?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Browser ↔ back-end.** No response at all suggests the request never reached the server, here probably because of a poor mobile connection.',
          '**Nothing is broken.** The back-end answered correctly: there is no book 9999, so a 404 is the right response.',
          '**Back-end ↔ external service.** The back-end was waiting for the payment provider and finally gave up. The browser only sees the back-end’s error.',
          '**Back-end ↔ database.** Almost all of the 7.9 seconds were spent waiting for the query. The front-end is not the slow part.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Task 2:** the `catch` block. No response arrived, so `fetch` rejected with a network error. `response.ok` is only checked when a response exists.',
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'In HTTP, who starts the conversation?',
      options: [
        'The server, whenever it has new data.',
        'The client, usually the browser, by sending a request.',
        'The database.',
        'Either side, at random.',
      ],
      correctIndex: 1,
      explanation:
        'HTTP is a client–server protocol: requests are started by the client, usually the browser. The server only answers requests.',
    },
    {
      id: 'q2',
      question: 'The back-end calls the payment provider’s API. In that conversation, what is the back-end?',
      options: [
        'The client, because it is the side making the request.',
        'Always a server, because it is the back-end.',
        'A database.',
        'A proxy.',
      ],
      correctIndex: 0,
      explanation:
        '"Client" and "server" are roles in one conversation. The back-end is a server for the browser, and a client when it calls another service.',
    },
    {
      id: 'q3',
      question: '`fetch(\'/api/orders\')` returns a response with status 500. What happens in your code?',
      options: [
        'The promise rejects, so the `catch` block runs immediately.',
        'The promise resolves with a Response whose `ok` is `false`, so you must check it yourself.',
        'The browser automatically retries until it succeeds.',
        'Nothing: `fetch` hides server errors.',
      ],
      correctIndex: 1,
      explanation:
        '`fetch` only rejects on problems such as a network error. A 500 is still an answer from the server, so the promise resolves and `response.ok` is `false`.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Client-server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'The step-by-step "anatomy of a dynamic request" this lesson’s flow is based on.',
    },
    {
      title: 'Overview of HTTP',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      description: 'HTTP as a client–server protocol, and the proxies that can sit in between.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'Making requests with fetch, checking response.ok, and handling errors.',
    },
    {
      title: 'How the web works',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      description: 'Clients, servers and the parts in between, at a high level.',
    },
  ],
};
