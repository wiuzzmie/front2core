// Week 9 · Lesson 1: Hosting and deployment
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-09-hosting-and-deployment.md

export default {
  id: 'hosting-and-deployment',
  estimatedMinutes: 13,
  summary:
    'What happens between "it works on my machine" and "it works for users": building, hosting static and dynamic parts, and releasing safely.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'list',
        items: [
          '**Hosting** is where your software runs for users: a server (or service) that is always on and reachable from the internet.',
          '**Deployment** is the process of getting a new version of your code onto that hosting.',
        ],
      },
      {
        type: 'paragraph',
        text: 'A typical web app has two parts, and they are often hosted differently:',
      },
      {
        type: 'table',
        headers: ['Part', 'What is deployed', 'Hosted on'],
        rows: [
          ['**Front-end** (React + Vite)', 'Static files: HTML, JS, CSS, images (the `dist` folder)', 'A static host or CDN'],
          ['**Back-end** (API)', 'A program that must keep running', 'A server, container or serverless platform'],
          ['**Database**', 'Usually not "deployed": it keeps running and is changed by migrations', 'A managed database service or server'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Many bugs only appear after deployment: a blank page on refresh, a wrong API URL, a missing environment variable. Knowing what deployment actually does to your code lets you recognise these quickly, instead of saying "but it works locally".',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'flow',
        caption: 'A typical front-end deployment pipeline',
        steps: [
          { label: 'Push', detail: 'Code merged to main' },
          { label: 'Build', detail: 'npm run build → dist/' },
          { label: 'Test', detail: 'Lint, tests (CI)' },
          { label: 'Release', detail: 'Upload dist/ as a new version' },
          { label: 'Serve', detail: 'Host sends files to browsers' },
        ],
      },
      {
        type: 'paragraph',
        text: 'With Vite, `npm run build` puts the output in `dist`, and `npm run preview` lets you test that build locally before deploying. The build is what users get, not your dev server.',
      },
      {
        type: 'heading',
        text: 'Static vs dynamic hosting',
      },
      {
        type: 'paragraph',
        text: 'A **static** web server sends its files as they are. A **dynamic** one runs extra software (your back-end) that builds a response for each request. A React front-end is static once built; the API is dynamic.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The single-page app refresh problem',
        text: 'React Router handles `/lessons/http-methods` in the browser, but there is **no such file** on the static host. Refreshing that URL gives a `404` unless the host is told to serve `index.html` for unknown paths (a "rewrite" or "SPA fallback"). Vite’s deployment guide shows this rewrite for some hosts.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**CI/CD** (continuous integration / deployment) runs the build and tests automatically on every push, and often deploys when `main` changes.',
          '**Each release has an ID** (a version or timestamp). If a release is bad, teams **roll back** to the previous one instead of fixing forward in a panic.',
          '**Preview deployments**: many hosts build every pull request to its own URL, so reviewers can click through the change.',
          '**Cache matters.** Built files have hashed names so browsers can cache them; `index.html` usually must not be cached for long, or users keep the old version.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop launch, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'The new Book Shop front-end is deployed. The home page works. A customer shares a link to `/books/42`; their friend opens it and sees the host’s "404 Not Found" page.',
      },
      {
        type: 'paragraph',
        text: 'The home page works because `/` maps to `index.html`. `/books/42` has no file, and the host was not configured to fall back to `index.html`. Adding the rewrite fixes it. Locally, Vite’s dev server does this automatically, which is why nobody noticed.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'You deploy a new version and users report the site is blank. The console shows `404` errors for `/assets/index-a1b2c3.js`.',
      },
    ],
    tasks: [
      'Which part of the deployment probably went wrong?',
      'What is the fastest way to help users right now?',
      'How could you have caught this before release?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`index.html` points at JS files that are not on the host: the upload was incomplete, or the site is served under a different path than the build expected (Vite’s `base` setting).',
          'Roll back to the previous release, then investigate calmly.',
          'Run `npm run build` and `npm run preview` locally, and use a preview deployment before releasing to production.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What does `npm run build` produce for a Vite React app?',
      options: [
        'A running server',
        'Static files in `dist` that can be uploaded to a host',
        'A database',
        'A Docker container',
      ],
      correctIndex: 1,
      explanation: 'The build output is static HTML, JS and CSS in the `dist` folder by default.',
    },
    {
      id: 'q2',
      question: 'Refreshing `/books/42` on the deployed site gives 404, but `/` works. Most likely cause?',
      options: [
        'The API is down.',
        'The host has no rewrite to serve `index.html` for app routes.',
        'The database is empty.',
        'The domain expired.',
      ],
      correctIndex: 1,
      explanation: 'Client-side routes are not files. The host must fall back to `index.html`.',
    },
    {
      id: 'q3',
      question: 'A release is broken in production. What is usually the safest first step?',
      options: [
        'Fix it directly on the server.',
        'Roll back to the previous release.',
        'Delete the database.',
        'Wait for users to stop complaining.',
      ],
      correctIndex: 1,
      explanation: 'Rolling back restores a known good version quickly; then you investigate.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Deploying a static site',
      source: 'Vite',
      url: 'https://vite.dev/guide/static-deploy',
      description: 'npm run build, npm run preview, and host-specific setup.',
    },
    {
      title: 'What is a web server?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server',
      description: 'Static vs dynamic web servers.',
    },
    {
      title: 'Build, release, run',
      source: 'The Twelve-Factor App',
      url: 'https://12factor.net/build-release-run',
      description: 'Separate build and run stages, release IDs and rollbacks.',
    },
    {
      title: 'CDN (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/CDN',
      description: 'What a content delivery network is.',
    },
  ],
};
