// Week 9 · Lesson 3: Development, staging and production
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-09-environments.md

export default {
  id: 'environments',
  estimatedMinutes: 12,
  summary:
    'Why the same code runs in several places, what makes each environment different, and how to keep them close enough to trust.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'An **environment** is one complete, running copy of the system: front-end, back-end, database and settings. Most teams have at least three:',
      },
      {
        type: 'table',
        headers: ['Environment', 'Who uses it', 'Data', 'Purpose'],
        rows: [
          ['**Development**', 'You, on your machine', 'Fake / sample', 'Build and try things freely'],
          ['**Staging**', 'The team, testers, product owner', 'Realistic but not real customers', 'Final check, as close to production as possible'],
          ['**Production**', 'Real users', 'Real', 'The live system. Mistakes here cost money and trust'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Separate environments let you make mistakes where they are cheap. But each difference between them is a place for "works on staging, broken in production" bugs to hide. Knowing which environment you are in, and how it differs, is a basic safety skill.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'The **code is the same**; the **configuration is different**. Each environment gets its own settings: API URL, database connection, payment keys, feature flags.',
      },
      {
        type: 'code',
        language: 'text',
        code: `                 Development              Staging                        Production
API URL          http://localhost:3000    https://api.staging.bookshop…   https://api.bookshop.example
Database         local, sample data       copy with fake customers        real customers
Payments         test mode                test mode                       LIVE`,
      },
      {
        type: 'heading',
        text: 'Keep them similar',
      },
      {
        type: 'paragraph',
        text: 'The Twelve-Factor App recommends keeping development, staging and production **as similar as possible**, and names three gaps to shrink: **time** (code waits weeks before release), **personnel** (different people write and deploy it) and **tools** (e.g. SQLite locally but PostgreSQL in production).',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Know where you are',
        text: 'Before running a script, deleting data or testing a payment, check which environment you are connected to. Many teams colour the admin UI differently per environment (e.g. a red bar on production) for exactly this reason.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Code moves one way**: dev → staging → production, through the same pipeline each time.',
          '**Data does not move freely.** Copying production data to staging can expose customer information; many teams anonymise it first or use generated data.',
          '**Feature flags** let the same code show a feature on staging (or to some users) and hide it in production until it is ready.',
          '**Bugs need an environment label.** "Broken on staging" and "broken in production" are very different levels of urgency.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop release, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Search works on development and staging, but in production it is slow and sometimes times out. Production has **80,000 books**; staging has **200**. The query that searched every title was fine on small data.',
      },
      {
        type: 'paragraph',
        text: 'The bug was hiding in a **data gap** between environments. The fix is in the back-end (an index on the searched column), and the lasting lesson for the team is to test performance with realistic amounts of data on staging.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'For each situation, which environment should you use?',
      },
    ],
    tasks: [
      'Trying a new layout for the book page.',
      'The product owner wants to click through the new checkout before launch.',
      'Testing what happens when a real card payment fails.',
      'A customer reports a bug, and you want to reproduce it.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Development.',
          'Staging.',
          'Staging with the payment provider’s **test mode** and test cards. Never with real cards in production.',
          'Start in development or staging with similar data. Look at production only to read logs or data, carefully and with permission.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What usually differs between staging and production?',
      options: [
        'The code',
        'The configuration and the data',
        'The programming language',
        'Nothing at all',
      ],
      correctIndex: 1,
      explanation: 'The same code runs everywhere; settings and data change per environment.',
    },
    {
      id: 'q2',
      question: 'What is staging mainly for?',
      options: [
        'Real customers',
        'A final check in an environment as close to production as possible',
        'Writing code',
        'Storing backups',
      ],
      correctIndex: 1,
      explanation: 'It is the dress rehearsal before production.',
    },
    {
      id: 'q3',
      question: 'Developers use SQLite locally but PostgreSQL in production. Which Twelve-Factor gap is this?',
      options: ['Time gap', 'Personnel gap', 'Tools gap', 'No gap'],
      correctIndex: 2,
      explanation: 'Different tools in different environments can hide bugs until production.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Dev/prod parity',
      source: 'The Twelve-Factor App',
      url: 'https://12factor.net/dev-prod-parity',
      description: 'The time, personnel and tools gaps.',
    },
    {
      title: 'Env variables and modes',
      source: 'Vite',
      url: 'https://vite.dev/guide/env-and-mode',
      description: 'How Vite loads different settings per mode.',
    },
  ],
};
