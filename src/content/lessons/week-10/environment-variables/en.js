// Week 10 · Lesson 1: Environment variables
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-10-environment-variables.md

export default {
  id: 'environment-variables',
  estimatedMinutes: 12,
  summary:
    'How one codebase gets different settings in each environment, and why secrets never belong in code, or in a front-end bundle.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'An **environment variable** is a named setting given to a program from **outside** its code, by the environment it runs in. It is how the same code knows to use the test database locally and the real one in production.',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'A .env file (illustrative values)',
        code: `DATABASE_URL=postgres://localhost:5432/bookshop_dev
PAYMENT_SECRET_KEY=sk_test_123
VITE_API_URL=http://localhost:3000`,
      },
      {
        type: 'paragraph',
        text: 'The back-end reads them at run time (in Node.js, through `process.env`). The Twelve-Factor App calls this **strict separation of config from code**.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**One build, many environments.** No code change is needed to point at a different API or database.',
          '**Secrets stay out of the repository.** Twelve-Factor’s test: could you make the code open source right now without leaking any credentials?',
          '**Missing variables are a top deployment bug.** "Works locally, crashes in production" is often a variable set on your machine but not on the server.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'In a Vite front-end',
      },
      {
        type: 'paragraph',
        text: 'Vite loads `.env` files and exposes **only variables starting with `VITE_`** to your code, through `import.meta.env`:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const apiUrl = import.meta.env.VITE_API_URL;
fetch(\`\${apiUrl}/api/books\`);`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Front-end variables are public',
        text: 'Vite **replaces** `import.meta.env.VITE_…` with the actual value at build time. The value ends up inside the JavaScript sent to every visitor. Vite’s docs say it directly: `VITE_*` variables should not contain sensitive information such as API keys. Secrets belong on the back-end.',
      },
      {
        type: 'heading',
        text: 'Which files to commit',
      },
      {
        type: 'table',
        headers: ['File', 'Commit?', 'Use'],
        rows: [
          ['`.env.example`', 'Yes', 'Lists variable names with fake values, so others know what to set'],
          ['`.env`', 'Only if it has no secrets', 'Shared, non-secret defaults'],
          ['`.env.local`', 'Never', 'Your own values and secrets. Vite expects it to be git-ignored'],
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Hosts have a settings page for variables.** In production, values are set in the hosting dashboard or a secrets manager, not in files.',
          '**A leaked secret must be rotated.** Deleting it in a new commit is not enough: it stays in Git history. Tools like GitHub secret scanning search the whole history for exposed keys. Revoke the key and create a new one.',
          '**Fail fast.** Good back-ends check required variables at start-up and refuse to start with a clear message, rather than crashing later.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop deployment bug, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'After deploying, every API call goes to `https://bookshop.example/undefined/api/books`. In the build, `import.meta.env.VITE_API_URL` was `undefined`.',
      },
      {
        type: 'paragraph',
        text: 'The variable was in the developer’s `.env.local`, which is never committed, and nobody added it to the host’s settings. Because Vite inserts the value **at build time**, the fix is to add the variable on the host and **rebuild**, not just restart.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Decide where each value belongs.',
      },
    ],
    tasks: [
      'The public URL of the Book Shop API.',
      'The secret key for the payment provider.',
      'The database password.',
      'A teammate committed `PAYMENT_SECRET_KEY` to the repository yesterday and deleted it today. Is it safe now?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'A front-end variable such as `VITE_API_URL`. It is not secret: anyone can see the API URL in the Network tab anyway.',
          'A back-end environment variable only. Never with the `VITE_` prefix.',
          'A back-end environment variable, set on the host or in a secrets manager.',
          'No. It is still in Git history and may already be copied. Revoke the key at the provider, create a new one, and store it as a back-end variable.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'In Vite, which variable is available as `import.meta.env` in your front-end code?',
      options: ['`API_URL`', '`VITE_API_URL`', '`DB_PASSWORD`', 'All of them'],
      correctIndex: 1,
      explanation: 'Only variables prefixed with `VITE_` are exposed to client code.',
    },
    {
      id: 'q2',
      question: 'Why must API keys not go in `VITE_` variables?',
      options: [
        'They make the build slower.',
        'The values are built into the JavaScript that every visitor downloads.',
        'Vite deletes them.',
        'They only work in development.',
      ],
      correctIndex: 1,
      explanation: 'Anything in the front-end bundle is public.',
    },
    {
      id: 'q3',
      question: 'You changed `VITE_API_URL` on the host. Why does the site still use the old URL?',
      options: [
        'DNS is caching it.',
        'Vite replaced the value at build time; you need to rebuild.',
        'The browser blocked it.',
        'Environment variables cannot change.',
      ],
      correctIndex: 1,
      explanation: 'Front-end variables are baked in during the build.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Env variables and modes',
      source: 'Vite',
      url: 'https://vite.dev/guide/env-and-mode',
      description: 'The VITE_ prefix, .env files, and why VITE_ variables must not hold secrets.',
    },
    {
      title: 'Config',
      source: 'The Twelve-Factor App',
      url: 'https://12factor.net/config',
      description: 'Store config in the environment, separate from code.',
    },
    {
      title: 'Secret scanning',
      source: 'GitHub Docs',
      url: 'https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning',
      description: 'Why leaked keys stay in Git history and how GitHub detects them.',
    },
  ],
};
