// Week 6 · Lesson 3: Tracing data through a system
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-06-tracing-data-flow.md

export default {
  id: 'tracing-data-flow',
  estimatedMinutes: 13,
  summary:
    'Follow one piece of data from click to database and back, and use the "where did it go wrong?" checkpoints to find bugs fast.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Tracing** means following one piece of data through every layer and checking it at each **checkpoint**. Instead of asking "why is it broken?", you ask "at which step did the data stop being right?"',
      },
      {
        type: 'flow',
        caption: 'The checkpoints for one user action',
        steps: [
          { label: 'UI state', detail: 'React DevTools / console' },
          { label: 'Request', detail: 'Network tab: Payload' },
          { label: 'Back-end', detail: 'Server logs' },
          { label: 'Database', detail: 'Query the row' },
          { label: 'Response', detail: 'Network tab: Response' },
          { label: 'Screen', detail: 'What the user sees' },
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Without tracing, debugging is guessing: change something, reload, hope. With tracing, each checkpoint cuts the search area in half. If the request payload is already wrong, the back-end and database are not the problem, and you saved yourself (and the back-end team) an hour.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Pick **one concrete value** and follow it. Ask the same question at each checkpoint: "Is the value correct **here**?"',
      },
      {
        type: 'table',
        headers: ['Checkpoint', 'Where to look', 'If it is wrong here…'],
        rows: [
          ['Request', 'Network tab → Payload / Headers', 'Front-end built the wrong request'],
          ['Response status', 'Network tab → status column', '4xx: request problem. 5xx: server problem'],
          ['Server logs', 'Back-end logs for that request', 'Back-end logic or a downstream service failed'],
          ['Database', 'Query the row the action changed', 'Saved wrong, or not saved at all'],
          ['Response body', 'Network tab → Response / Preview', 'Back-end returned the wrong data'],
          ['Screen', 'Compare with the response body', 'Front-end displayed it wrongly (mapping, formatting, stale state)'],
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Start where you can see',
        text: 'As a front-end developer, the Network tab is your best first checkpoint. It sits exactly on the boundary: it shows what you sent and what came back, so it tells you which side to look at next.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Request IDs connect the layers.** Many systems give each request an ID (often in a response header) that also appears in the server logs. Sharing it lets the back-end team find your exact request.',
          '**Write down each checkpoint’s result.** "Payload correct, response 200, DB row has old value" is a trace another developer can act on immediately.',
          '**You may not have access to every layer.** That is normal. Trace as far as you can, then hand over with evidence.',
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
        text: '"I changed my delivery address, but my order shipped to the old one." Trace the value **"12 Jalan Baru"**:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Request:** `PATCH /api/users/7/address` with `"12 Jalan Baru"`. ✅',
          '**Response:** `200`, body shows the new address. ✅',
          '**Database:** `users.address` has the new value. ✅',
          '**Order:** the order was placed **before** the change, and `orders` stores its own copy of the address. ❌ That copy still has the old one.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Nothing is "broken": the order kept the address it was placed with, as designed (Week 5: some data is copied on purpose). The real question is a **business rule**: should an address change update unshipped orders? That goes to the product owner, which is exactly where Phase 4 begins.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Bug report: "After I leave a 5-star review, the book page still shows the old average rating."',
      },
    ],
    tasks: [
      'Which value would you trace?',
      'List the checkpoints in order, and what you would check at each.',
      'Suppose the `POST` returns `201` and the database has the review, but `GET /api/books/42` still returns the old average. Which layer do you suspect?',
      'Suppose `GET /api/books/42` returns the **new** average, but the screen shows the old one. Which layer now?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'The rating (5) and the book’s average rating.',
          'Request payload (rating = 5?), response status (201?), database (review row exists?), the book’s `GET` response (new average?), the screen (shows it?).',
          'The back-end: it may calculate the average from a stored value that is not updated, or serve a cached response.',
          'The front-end: it is probably showing stale state and did not re-read the book after posting the review.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'The request payload in the Network tab already has the wrong value. Where is the bug?',
      options: ['The database', 'The back-end', 'The front-end, before the request was sent', 'The network'],
      correctIndex: 2,
      explanation: 'If the data is wrong when it leaves the browser, the later layers are not the cause.',
    },
    {
      id: 'q2',
      question: 'Why is the Network tab the best first checkpoint for a front-end developer?',
      options: [
        'It shows the database tables.',
        'It sits on the boundary and shows exactly what was sent and received.',
        'It fixes bugs automatically.',
        'It shows the server’s code.',
      ],
      correctIndex: 1,
      explanation: 'It tells you which side of the boundary to investigate next.',
    },
    {
      id: 'q3',
      question: 'Which is the most useful handover to the back-end team?',
      options: [
        '"Reviews are broken."',
        '"POST /api/books/42/reviews → 201, review row saved, but GET /api/books/42 still returns the old average."',
        '"Can you check the server?"',
        '"It works on my machine."',
      ],
      correctIndex: 1,
      explanation: 'It lists the checkpoints that passed and the exact one that failed.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Inspect network activity',
      source: 'Chrome DevTools',
      url: 'https://developer.chrome.com/docs/devtools/network',
      description: 'A tutorial on the Network panel.',
    },
    {
      title: 'Network features reference',
      source: 'Chrome DevTools',
      url: 'https://developer.chrome.com/docs/devtools/network/reference',
      description: 'Payload, Preview, Response and Timing tabs.',
    },
    {
      title: 'Client-Server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'The step-by-step anatomy of a dynamic request.',
    },
  ],
};
