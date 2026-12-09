// Week 1 · Lesson 2: Front-End vs Back-End  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-01-frontend-vs-backend.md

export default {
  id: 'frontend-vs-backend',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Understand the real difference between front-end and back-end: not the language or the framework, but where the code runs, who controls that environment, and what each side is responsible for.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Every web application is split into two sides. The **front-end** is the code that runs on the user’s device, inside the browser. The **back-end** is the code that runs on a **server** your team controls. MDN calls them **client-side code** and **server-side code**. You will hear all four terms at work, and they mean the same split.',
      },
      {
        type: 'paragraph',
        text: 'The most useful way to tell them apart is to ask one question: **where does this code run?** The table below compares the two sides.',
      },
      {
        type: 'table',
        headers: ['', 'Front-end (client-side)', 'Back-end (server-side)'],
        rows: [
          ['**Where it runs**', 'In the user’s browser, on their phone or computer', 'On a server, usually a computer in a data centre'],
          ['**Who controls the environment**', 'The user: you cannot choose their browser, device or network', 'Your team: you choose the machine, the language and its version'],
          ['**Main job**', 'Show the interface and respond to the user: layout, interaction, quick feedback', 'Decide what data to send, validate requests, store and read data, control access'],
          ['**Can access**', 'The page (`document`, `window`) and browser features such as `fetch`. Very limited access to the device’s files', 'The server’s operating system, files, databases and secret keys'],
          ['**Typical languages**', 'HTML, CSS, JavaScript (often with React)', 'Many choices, for example PHP, Python, Ruby, C# or JavaScript (Node.js)'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Same language, different place',
        text: 'JavaScript can run on both sides. Node.js runs JavaScript outside the browser, on a server. The language is the same, but the environment is not: on the server there is no `document` or `window`, and in the browser there is no direct access to the server’s files.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Knowing which side code belongs to helps you make three everyday decisions:',
      },
      {
        type: 'list',
        items: [
          '**Where to put logic.** Anything that must be trusted (prices, permissions, stock limits) belongs on the back-end, because front-end code can be inspected and bypassed.',
          '**Where to look for a bug.** If the data in the server’s response is already wrong, fixing the React component will not help.',
          '**Who to talk to.** A clear "the API returns the wrong total" saves time compared with "the checkout page is wrong".',
        ],
      },
      {
        type: 'paragraph',
        text: 'It also protects you from a common beginner mistake: **hiding data is not the same as protecting it**. If the server sends a value to the browser, the user can see it in DevTools, even if your component never shows it on screen.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'The two sides never share variables or memory. They are separate programs on separate machines, and they only communicate by sending **requests** and **responses** over the network. Here is how the Book Shop shows one book’s details page:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Front-end', detail: 'Shows "Loading…" and requests the book: GET /api/books/42' },
          { label: 'Back-end', detail: 'Receives the request and checks that book 42 exists' },
          { label: 'Back-end', detail: 'Reads the book from the database and chooses which fields to send' },
          { label: 'Back-end', detail: 'Sends a response: the book as JSON, or an error if it was not found' },
          { label: 'Front-end', detail: 'Shows the title, price and stock, or an error message' },
        ],
        caption: 'Each side does its own job. The only thing passed between them is the request and the response.',
      },
      {
        type: 'paragraph',
        text: 'Look at step 3: the back-end **chooses which fields to send**. Suppose the `books` table also stores `supplierPrice`, the price the shop pays its supplier. That is internal business data. The back-end must leave it out of the response. If it were included, any customer could read it in the Network tab, whatever your React code displays.',
      },
      {
        type: 'code',
        language: 'json',
        caption: 'What the back-end sends for book 42. Internal fields like supplierPrice are deliberately left out.',
        code: `{
  "id": 42,
  "title": "The Quiet Server",
  "price": 39.9,
  "stock": 3
}`,
      },
      {
        type: 'callout',
        variant: 'illustrative',
        text: 'The `/api/books/42` address, the `supplierPrice` field and the JSON above are invented for the Book Shop. The principle is real: the server decides what information the browser receives.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'In real projects, the boundary between front-end and back-end is usually an **API**: an agreed list of requests the front-end can make and the responses it will get back. You will study APIs properly in Phase 2. For now, notice how the boundary shapes daily work:',
      },
      {
        type: 'list',
        items: [
          '**Planning a feature:** the team agrees what the API will send before both sides start building, so they can work in parallel.',
          '**Validation happens twice:** the front-end checks a form for quick feedback, and the back-end checks the same data again, because requests can be sent without using the form.',
          '**Bug reports name a side:** "The response for book 42 has `stock: 0`" points to the back-end; "the response is correct but the page shows 0" points to the front-end.',
          '**Full-stack developers** work on both sides, but they still think in two separate environments.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'The line is about where code runs, not the tool',
        text: 'Some modern React setups run part of your React code on a server. React’s own documentation describes **Server Components**, which render in an environment separate from the browser. So "React = front-end" is not always true. Asking "where does this code run?" still gives the right answer.',
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'This task is invented to show how one feature splits across both sides.',
      },
      {
        type: 'paragraph',
        text: 'Your ticket says: **"Show \'Only X left!\' on the book page when stock is below 5."** It looks like a small front-end change. A system-aware developer splits it first:',
      },
      {
        type: 'table',
        headers: ['Front-end work', 'Back-end questions'],
        rows: [
          ['Show the message when `stock < 5`', 'Does the API response include `stock` at all?'],
          ['Design the badge and where it appears', 'Is `stock` up to date, or a copy refreshed once a day?'],
          ['Handle `stock: 0` differently ("Out of stock")', 'Who decides the number 5? Is it a fixed business rule or a setting staff can change?'],
        ],
      },
      {
        type: 'paragraph',
        text: 'If the API does not send `stock`, the "small front-end change" needs back-end work too. Asking these questions **before** you start avoids discovering it halfway through.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop team is planning the checkout page. Here are eight responsibilities. Decide which side each one belongs to: **front-end**, **back-end**, or **both**.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Show a spinner while the order is being submitted',
          'Check that a coupon code is valid',
          'Calculate the total amount that will be charged',
          'Make the checkout page usable on a phone',
          'Send the order confirmation email',
          'Check that the email field looks like an email address',
          'Remember which books are in the cart between visits',
          'Decide which orders a customer is allowed to see',
        ],
      },
    ],
    tasks: [
      'Label each responsibility front-end, back-end or both.',
      'For each one you labelled "both", explain what each side does.',
      'One item has no single correct answer. Which one, and what question would you ask the team?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Front-end.** It is purely about what the user sees while waiting.',
          '**Back-end** (the front-end may show the result). Valid codes and their rules live on the server, and a check in the browser could be bypassed.',
          '**Back-end.** The front-end can **display** a total, but the amount actually charged must be calculated by the server.',
          '**Front-end.** Layout and responsiveness are presentation.',
          '**Back-end.** The server sends it, often through an external email service, after the order is saved.',
          '**Both.** The front-end checks the format for quick feedback; the back-end checks again because requests can skip the form.',
          '**It depends.** See below.',
          '**Back-end.** Access control must be enforced on the server. Hiding orders in the UI is not enough.',
        ],
      },
      {
        type: 'paragraph',
        text: '**The item with no single answer is 7.** A cart can be stored in the browser (for example in `localStorage`) or on the server in the database. The right choice depends on a requirement: **should the cart follow the customer to another device?** If yes, it must live on the back-end. This is a question for the product owner, not only a technical choice.',
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question:
        'The API response for a book includes `supplierPrice`, but your React component never displays it. Is that internal price protected?',
      options: [
        'Yes, because it is not shown on the screen.',
        'Yes, because production JavaScript is minified.',
        'No. Anyone can read the response in DevTools, so the back-end must not send it.',
        'No, but hiding it with CSS would fix it.',
      ],
      correctIndex: 2,
      explanation:
        'Everything the server sends reaches the user’s browser and can be read in the Network tab. Not displaying a value, minifying code or hiding it with CSS does not remove it from the response. Only the back-end can protect data, by not sending it.',
    },
    {
      id: 'q2',
      question: 'Which statement about JavaScript on the front-end and back-end is true?',
      options: [
        'JavaScript can only run in a browser.',
        'Node.js runs JavaScript outside the browser, but objects like `document` and `window` do not exist there.',
        'Back-end JavaScript can change the user’s page directly through the DOM.',
        'A back-end must be written in JavaScript if the front-end uses React.',
      ],
      correctIndex: 1,
      explanation:
        'Node.js runs JavaScript on a server, where browser objects like `document` and `window` do not exist. The back-end can only affect the page by sending a response; it cannot touch the DOM. And the back-end can be written in any server language, whatever the front-end uses.',
    },
    {
      id: 'q3',
      question:
        'The checkout form already checks that the quantity is between 1 and 10. Should the back-end check it again?',
      options: [
        'No, checking twice is wasted work.',
        'Yes, because a request can be sent to the server without using the form.',
        'Only when the user is not logged in.',
        'Only in the production environment.',
      ],
      correctIndex: 1,
      explanation:
        'The front-end check is for the user’s convenience. The back-end check is for correctness and security, because anyone can send a request directly, for example from DevTools or a script, and skip the form entirely.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'What is JavaScript?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript',
      description: 'See the section "Server-side versus client-side code" for MDN’s definition of the two sides.',
    },
    {
      title: 'Introduction to the server side',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction',
      description: 'How client-side and server-side code differ in purpose, language and environment.',
    },
    {
      title: 'Differences between Node.js and the Browser',
      source: 'Node.js',
      url: 'https://nodejs.org/learn/getting-started/differences-between-nodejs-and-the-browser',
      description: 'Same JavaScript, different environment: what exists in the browser but not in Node.js, and the other way round.',
    },
    {
      title: 'Client-side form validation',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
      description: 'Why validation in the browser must be repeated on the server.',
    },
    {
      title: 'Server Components',
      source: 'React',
      url: 'https://react.dev/reference/rsc/server-components',
      description: 'Optional: how some React components render outside the browser.',
    },
  ],
};
