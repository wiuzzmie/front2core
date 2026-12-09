// Week 12 · Lesson 3: Final system understanding assessment
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-12-final-system-assessment.md
// This lesson reuses facts already checked in Weeks 1–11; it adds no new claims.

export default {
  id: 'final-system-assessment',
  estimatedMinutes: 25,
  summary:
    'One realistic Book Shop incident, traced through every layer. Use everything from the 12 weeks, then check yourself with 8 questions.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'This final lesson is an **assessment**: a chance to see how much you can now reason about a whole system. There is no new theory. Instead, you will follow one incident from the first report to the final write-up, using a skill from every phase.',
      },
      {
        type: 'table',
        headers: ['Phase', 'Skill you will use'],
        rows: [
          ['1. How systems work', 'Name the components and how they connect'],
          ['2. API & server', 'Read requests, responses and status codes'],
          ['3. Data flow', 'Follow data into the database and back'],
          ['4. Requirements', 'Recognise the business rule involved'],
          ['5. Deployment', 'Check environments, config and logs'],
          ['6. Communication', 'Find the root cause and explain it'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'The goal of Front2Core was never to turn you into a back-end developer. It was to make you a developer who **understands the whole system**: who can follow a problem across the boundary, talk to every role, and leave things better documented than they found them. This is where you check that.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Read the incident below one stage at a time. **Before reading each "What happened", pause and write down what you would do.** Then compare.',
      },
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'The incident (illustrative)',
        text: 'Friday 3 pm (UTC+8). Support: "Several customers say their discount code is accepted, but they are charged the full price."',
      },
      {
        type: 'heading',
        text: 'Stage 1: Triage and reproduce',
      },
      {
        type: 'paragraph',
        text: '**What happened:** You check impact first: about 1 in 10 orders since 1 pm used a code. Customers are overcharged, so this is serious but not an outage. You reproduce on staging with code `SAVE10`: the cart shows RM 90, but the order confirmation says RM 100.',
      },
      {
        type: 'heading',
        text: 'Stage 2: The boundary (Network tab)',
      },
      {
        type: 'code',
        language: 'http',
        code: `POST /api/orders
Content-Type: application/json

{ "items": [{ "bookId": 42, "quantity": 2 }], "discountCode": "save10" }

→ 201 Created
{ "id": 1042, "total": "100.00", "discount": "0.00" }`,
      },
      {
        type: 'paragraph',
        text: '**What happened:** The request carries the code, and the API created the order without a discount. The code is lower-case: `save10`. The cart’s own check, `POST /api/discounts/check`, sent `SAVE10`.',
      },
      {
        type: 'heading',
        text: 'Stage 3: What touched it last?',
      },
      {
        type: 'paragraph',
        text: '**What happened:** At 12:50 the front-end released a new checkout form. Its discount input lower-cases the text before sending, "to make it consistent". The back-end compares codes case-sensitively in `SELECT … FROM discount_codes WHERE code = $1`, and stores them in upper case.',
      },
      {
        type: 'heading',
        text: 'Stage 4: Root cause and fix',
      },
      {
        type: 'list',
        items: [
          '**Immediate fix:** roll back the checkout form (13 minutes). Support refunds the affected customers.',
          '**Root causes:** (1) the API silently ignores an unknown code on `POST /api/orders` instead of rejecting it, so the mismatch was invisible; (2) the rule "codes are case-insensitive" was never written down, so the two sides assumed differently.',
          '**Action items:** API returns `422` for an invalid code at order time (back-end); compare codes case-insensitively (back-end); document the rule in the API contract (product owner + back-end); add a test for the full checkout with a code (front-end).',
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'Look back at what you used: triage (Week 11), the Network tab (Weeks 3–4), status codes and silent failures (Week 4), SQL comparison (Week 5), tracing across layers (Week 6), an undocumented business rule (Week 7), releases and rollback (Week 9), root cause analysis (Week 11) and clear action items (Week 12). Real incidents look exactly like this: no single layer is "the bug"; the problem lives **between** them.',
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'paragraph',
        text: 'Here is the incident explained to three audiences, the final skill of the course:',
      },
      {
        type: 'table',
        headers: ['Audience', 'Message'],
        rows: [
          ['Back-end team', '"Since 12:50, checkout sends discount codes lower-cased; `POST /api/orders` ignores unknown codes and returns 201 with `discount: 0.00`. Rolled back at 15:13. Proposal: 422 on invalid code + case-insensitive match."'],
          ['Product owner', '"Between 1 pm and 3 pm, about 40 customers were charged without their discount. It’s fixed, refunds are going out, and we’re adding checks so a code can’t be silently ignored again."'],
          ['Customers', '"Your discount wasn’t applied to your order due to an error on our side. We’ve refunded the difference. Sorry for the trouble."'],
        ],
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Your final task is a written trace of a feature you know well: **"A customer adds a book to the cart"** in the Book Shop (or the same action in a real project you work on).',
      },
    ],
    tasks: [
      'Draw or list every component involved, from the button to the database and back.',
      'Write the HTTP request and a realistic successful response (method, path, headers, body, status).',
      'Write the SQL the back-end probably runs, and which tables it touches.',
      'Name one business rule involved, and where it should be enforced.',
      'Describe one way this could fail in production, how you would investigate it, and the two-sentence update you would send the product owner.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Button → React state → `fetch` → (DNS, HTTPS) → API server → auth check → validation → database → response → state update → re-render.',
          '`POST /api/cart/items`, `Content-Type: application/json`, a session cookie or `Authorization` header, body `{ "bookId": 42, "quantity": 1 }` → `201 Created` with the cart item.',
          'A `SELECT` on `books` to check stock and price, then an `INSERT` (or `UPDATE` of quantity) on `cart_items`.',
          'For example "at most 5 copies per book" or "cannot add out-of-stock books". Enforced on the server; the front-end only helps.',
          'For example: requests return 500 after a release. Triage (roll back?), Network tab, server logs by request ID, what changed, root cause. Update: "Adding to cart is failing for some customers since 4 pm; we’re rolling back now and expect it fixed within 15 minutes."',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'In the incident, which layer contained "the bug"?',
      options: [
        'Only the front-end.',
        'Only the back-end.',
        'Only the database.',
        'The problem lived between layers: a changed request met an API that silently ignored bad input, with an undocumented rule.',
      ],
      correctIndex: 3,
      explanation: 'Each side was reasonable on its own; the failure was in the contract between them.',
    },
    {
      id: 'q2',
      question: 'Why was `201 Created` with `discount: 0.00` a problem in itself?',
      options: [
        '201 is the wrong code for creating orders.',
        'It reported success while silently ignoring part of the request, so nobody noticed.',
        'The body should be empty.',
        'It is not a problem.',
      ],
      correctIndex: 1,
      explanation: 'Silent failures hide bugs. A clear error (such as 422) would have shown up immediately in testing.',
    },
    {
      id: 'q3',
      question: 'What was the right first action once impact was clear?',
      options: [
        'Rewrite the discount system.',
        'Roll back the release that changed the checkout form.',
        'Delete the discount codes.',
        'Wait until Monday.',
      ],
      correctIndex: 1,
      explanation: 'Limit the damage first; fix causes once customers are protected.',
    },
    {
      id: 'q4',
      question: '`WHERE code = \'save10\'` finds no row when the stored code is `SAVE10`. Why?',
      options: [
        'The query has a syntax error.',
        'The comparison is case-sensitive, so the strings are different.',
        'The table is empty.',
        'SQL does not support text.',
      ],
      correctIndex: 1,
      explanation: 'In PostgreSQL (which the Book Shop uses), a plain `=` on text is case-sensitive. Case-insensitive matching needs something extra, such as `lower()` on both sides. Some other databases behave differently, which is one more reason to write the rule down.',
    },
    {
      id: 'q5',
      question: 'Which is a root cause rather than a symptom?',
      options: [
        '"Customers were charged full price."',
        '"The order total was 100.00."',
        '"The rule that codes are case-insensitive was never documented, so each side assumed differently."',
        '"Support received complaints."',
      ],
      correctIndex: 2,
      explanation: 'It explains why the mismatch could happen, and fixing it prevents similar ones.',
    },
    {
      id: 'q6',
      question: 'Where should the rule "a discount code must be valid to apply" be enforced?',
      options: [
        'Only in the front-end form.',
        'On the server, with the front-end giving early feedback.',
        'Only in the database.',
        'Nowhere; trust the user.',
      ],
      correctIndex: 1,
      explanation: 'The server is the only place a rule cannot be bypassed.',
    },
    {
      id: 'q7',
      question: 'The logs are in UTC and the problem started at 1 pm in Malaysia (UTC+8). Which log time do you start from?',
      options: ['13:00', '05:00', '21:00', '01:00'],
      correctIndex: 1,
      explanation: '13:00 at UTC+8 is 05:00 UTC.',
    },
    {
      id: 'q8',
      question: 'Which message is best for the product owner?',
      options: [
        '"POST /api/orders returned 201 with discount 0.00 because of a case-sensitive WHERE clause."',
        '"Some customers weren’t given their discount between 1 and 3 pm. It’s fixed, refunds are going out, and we’re adding checks to prevent it."',
        '"There was a bug."',
        '"The front-end team broke checkout."',
      ],
      correctIndex: 1,
      explanation: 'It gives impact, status and next steps, without jargon or blame.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Effective Troubleshooting',
      source: 'Google SRE Book',
      url: 'https://sre.google/sre-book/effective-troubleshooting/',
      description: 'A deeper read on the investigation process used in this assessment.',
    },
    {
      title: 'HTTP response status codes',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      description: 'Revisit 201, 409 and 422.',
    },
    {
      title: 'Postmortem Culture: Learning from Failure',
      source: 'Google SRE Book',
      url: 'https://sre.google/sre-book/postmortem-culture/',
      description: 'How teams write up incidents like this one.',
    },
    {
      title: 'citext: case-insensitive text',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/citext.html',
      description: 'Why plain text comparison in PostgreSQL is case-sensitive, and the usual workarounds.',
    },
  ],
};
