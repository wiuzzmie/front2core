// Week 11 · Lesson 1: Technical investigation
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-11-technical-investigation.md

export default {
  id: 'technical-investigation',
  estimatedMinutes: 13,
  summary:
    'Investigate a problem across the whole system the way experienced engineers do: triage first, then examine, diagnose and test.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **technical investigation** is a structured search for what is happening in a system and why. Week 10’s debugging loop works inside your code; an investigation applies the same thinking to **the whole system**: front-end, API, database, hosting, other services.',
      },
      {
        type: 'paragraph',
        text: 'Google’s Site Reliability Engineering book describes troubleshooting as repeatedly **forming hypotheses and testing them**, in steps like these:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Report', detail: 'Something is wrong' },
          { label: 'Triage', detail: 'How bad? Limit the damage' },
          { label: 'Examine', detail: 'Logs, metrics, requests' },
          { label: 'Diagnose', detail: 'Hypotheses about the cause' },
          { label: 'Test / treat', detail: 'Prove it, then fix' },
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'This whole course has been building toward this. Knowing how the layers fit together (Phase 1), how they talk (Phase 2), where data lives (Phase 3), what the business needs (Phase 4) and how it runs in production (Phase 5) is exactly what lets you investigate a problem that crosses layers, instead of saying "not my part".',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Triage before root cause',
      },
      {
        type: 'paragraph',
        text: 'In a serious outage, the SRE book advises **ignoring the instinct** to hunt for the root cause first. First make the system work as well as possible, for example by rolling back or turning off a feature. Then investigate.',
      },
      {
        type: 'heading',
        text: 'Questions that move an investigation forward',
      },
      {
        type: 'list',
        items: [
          '**What touched it last?** Systems tend to keep working until something changes: a release, a config change, a new kind of traffic. Recent changes are a productive place to start.',
          '**What is it actually doing?** A broken system is often still doing **something**. Ask what, where and why.',
          '**Which half is broken?** Split the system (front-end vs API, API vs database) and check the boundary between them. Repeat. The SRE book calls this **bisection**.',
          '**Who is affected?** All users or some? One browser, one region, one type of account? The pattern is a clue.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Common traps',
        text: 'The SRE book lists pitfalls such as looking at irrelevant symptoms, latching on to the cause of a **past** problem because "it happened before", and chasing correlations that are really coincidences.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Keep an investigation log**: time, what you checked, what you found. In a long incident it stops the team repeating work.',
          '**Negative results are useful.** "It is not the database: queries are fast" removes a whole branch of the search. Write them down.',
          '**Investigate in a safe place** when possible: reproduce on staging, or read production data without changing it.',
          '**One person coordinates** in larger incidents, so ten people do not all test the same idea.',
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
        type: 'list',
        ordered: true,
        items: [
          '**Report** (10:40): "Book pages are very slow."',
          '**Triage:** pages load in 8 s instead of 1 s; checkout still works. Serious but not an outage. No rollback yet.',
          '**What touched it last?** A release at 10:15 added "Customers also bought".',
          '**Bisection:** the Network tab shows the HTML and JS are fast; `GET /api/books/:id` takes 7.5 s. So: the API, not the front-end.',
          '**Diagnose:** server logs show a new query on `order_items` taking 7 s per request.',
          '**Treat:** turn off the new section with its feature flag (pages fast again), then the back-end team adds an index before re-enabling it.',
        ],
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Report: "Since this morning, customers on iPhones can’t log in. Android and desktop are fine."',
      },
    ],
    tasks: [
      'How serious is this? What would you do first?',
      'What does the "only iPhones" pattern suggest?',
      'Ask "what touched it last?": what kinds of change would you look for?',
      'Name one way to split the problem in half.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Serious: a whole group cannot log in. If a release this morning is the likely cause, consider rolling it back while investigating.',
          'Something specific to Safari / iOS: a browser feature, cookie behaviour, or a JavaScript feature that browser handles differently.',
          'Front-end releases, login/cookie settings on the API, a change to the domain or HTTPS setup, or an iOS update.',
          'Check the Network tab in Safari: does the login request reach the API, and what comes back? That separates front-end from back-end.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'During a major outage, what should come first?',
      options: [
        'Finding the root cause.',
        'Making the system work as well as possible (e.g. rolling back).',
        'Writing the postmortem.',
        'Refactoring the code.',
      ],
      correctIndex: 1,
      explanation: 'Limit the damage first; investigate the cause once users are protected.',
    },
    {
      id: 'q2',
      question: 'Why is "what touched it last?" a good question?',
      options: [
        'Because the newest developer is usually to blame.',
        'Because systems tend to keep working until something changes.',
        'Because old code never has bugs.',
        'It is not a good question.',
      ],
      correctIndex: 1,
      explanation: 'Releases, config changes and new traffic patterns are the usual triggers.',
    },
    {
      id: 'q3',
      question: 'What does bisection mean in an investigation?',
      options: [
        'Deleting half of the code.',
        'Splitting the system in two and checking which half misbehaves, then repeating.',
        'Asking two people.',
        'Running the test twice.',
      ],
      correctIndex: 1,
      explanation: 'Each check halves the search space.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Effective Troubleshooting',
      source: 'Google SRE Book',
      url: 'https://sre.google/sre-book/effective-troubleshooting/',
      description: 'Triage, examine, diagnose, test; common pitfalls; "what touched it last".',
    },
  ],
};
