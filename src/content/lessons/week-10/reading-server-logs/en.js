// Week 10 · Lesson 2: Server logs
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-10-reading-server-logs.md

export default {
  id: 'reading-server-logs',
  estimatedMinutes: 13,
  summary:
    'Logs are the server’s diary. Learn to read a log line, filter thousands down to the one that matters, and know what must never be logged.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **log** is a time-ordered record of events written by a running program. The browser console is the front-end’s log; **server logs** are the back-end’s. When something breaks on the server, the logs are usually where the evidence is.',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Book Shop API log lines (illustrative)',
        code: `2026-12-09T14:05:12.031Z INFO  req=7f3a POST /api/orders user=7 status=201 duration=184ms
2026-12-09T14:05:13.442Z WARN  req=7f3b POST /api/cart/items user=12 status=409 msg="Out of stock" bookId=42
2026-12-09T14:05:15.910Z ERROR req=7f3c POST /api/orders user=31 status=500
  msg="Timed out waiting for payment provider" after=10000ms`,
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'A `500` in the Network tab tells you **that** the server failed. The log tells you **why**. Even if you never fix back-end code, being able to find and read the right log line lets you hand over a precise bug, or discover the problem is actually in what the front-end sent.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Anatomy of a log line',
      },
      {
        type: 'table',
        headers: ['Part', 'Example', 'Answers'],
        rows: [
          ['Timestamp', '`2026-12-09T14:05:15.910Z`', 'When (often in UTC, note the `Z`)'],
          ['Level', '`ERROR`', 'How serious'],
          ['Request ID', '`req=7f3c`', 'Which request, so you can find all its lines'],
          ['Context', '`POST /api/orders user=31`', 'Where and who'],
          ['Message', '`Timed out waiting for payment provider`', 'What happened'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Common levels, from least to most serious: `DEBUG`, `INFO`, `WARN`, `ERROR`. Production usually hides `DEBUG` to reduce noise.',
      },
      {
        type: 'heading',
        text: 'Finding the right line',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Narrow the time**: when did the user see the problem? Remember time zones.',
          '**Filter by level**: start with `ERROR`.',
          '**Filter by context**: endpoint, user ID, or best of all the **request ID**.',
          '**Read around it**: the lines just before an error often show the cause.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'What must never be logged',
        text: 'OWASP lists things that should not be written to logs directly, including **passwords, access tokens, session IDs** and sensitive personal data. Logs are read by many people and kept for a long time.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Logs are collected centrally.** Apps write to standard output; the platform gathers logs from every server into one searchable tool.',
          '**Structured logs** (often JSON) make filtering easier: `status=500 AND path=/api/orders`.',
          '**Good logs answer when, where, who and what** for each event.',
          '**Front-end errors can be logged too.** Error-tracking tools collect browser errors with the page, browser and steps that led to them.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop investigation, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Customers report checkout failures "around 2 pm" (Malaysia time, UTC+8). You look at logs from **06:00 UTC** onwards, filter `ERROR` and `/api/orders`, and find 37 lines like the third one above, all "Timed out waiting for payment provider", starting at 06:02.',
      },
      {
        type: 'paragraph',
        text: 'Now the report is precise: "Since 06:02 UTC, `POST /api/orders` returns 500 because the payment provider times out after 10 s. Example request: `req=7f3c`." The team checks the provider’s status page and finds an outage.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Read these lines:',
      },
      {
        type: 'code',
        language: 'text',
        code: `09:15:01 INFO  req=a1 GET /api/books status=200 duration=45ms
09:15:02 INFO  req=a2 POST /api/login user=ali@example.com password=hunter2 status=200
09:15:04 ERROR req=a3 GET /api/books/abc status=500 msg="Database error: book id must be an integer, got 'abc'"`,
      },
    ],
    tasks: [
      'Which request failed, and what was the cause?',
      'Is the `500` the right status for that problem? What would be better?',
      'What is seriously wrong with line 2?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`req=a3`: the URL had `abc` where a numeric book ID was expected, and the database rejected it.',
          'Not really. The client sent a bad ID, so a `400` (or `404`) is more accurate. The back-end should validate the ID before querying.',
          'It logs a **password**. That must be removed immediately, and existing logs cleaned. The user’s password may need to be reset.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What is the most precise way to find all log lines for one failing request?',
      options: ['The timestamp', 'The request ID', 'The log level', 'The server name'],
      correctIndex: 1,
      explanation: 'A request ID ties together every line written for that one request.',
    },
    {
      id: 'q2',
      question: 'Which of these should never be written to logs?',
      options: ['The endpoint path', 'The status code', 'An access token', 'The duration'],
      correctIndex: 2,
      explanation: 'Tokens, passwords and session IDs give access to accounts if logs leak.',
    },
    {
      id: 'q3',
      question: 'A user says "it failed at 2 pm" (UTC+8). Logs are in UTC. Which time do you search?',
      options: ['14:00', '06:00', '22:00', '02:00'],
      correctIndex: 1,
      explanation: '14:00 at UTC+8 is 06:00 UTC.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Logs',
      source: 'The Twelve-Factor App',
      url: 'https://12factor.net/logs',
      description: 'Treat logs as event streams written to standard output.',
    },
    {
      title: 'Logging Cheat Sheet',
      source: 'OWASP',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      description: 'What to log (when, where, who, what) and what never to log.',
    },
    {
      title: 'console',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/console',
      description: 'The browser’s own log, with levels such as console.error.',
    },
  ],
};
