// Week 11 · Lesson 2: Root cause analysis
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-11-root-cause-analysis.md

export default {
  id: 'root-cause-analysis',
  estimatedMinutes: 12,
  summary:
    'Separate the symptom from the cause, dig with "5 Whys", and fix things so the same problem cannot happen again, without blaming anyone.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'table',
        headers: ['', 'Meaning', 'Example'],
        rows: [
          ['**Symptom**', 'What people notice', '"The book page shows NaN"'],
          ['**Immediate cause**', 'What directly produced it', '`parseFloat(null)` returns `NaN`'],
          ['**Root cause**', 'Why that was possible in the first place', 'The API contract never said `salePrice` can be `null`, so no one handled it'],
        ],
      },
      {
        type: 'paragraph',
        text: '**Root cause analysis** is the habit of not stopping at the symptom or the immediate cause, but asking what allowed the problem to happen, so that you can prevent a whole family of similar bugs.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Fixing only the symptom means fixing it again next month, in a different component. Fixing the root cause (a documented contract, a shared helper, a test) protects every future feature. It is the difference between a developer who fixes bugs and one who makes the system better.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'The 5 Whys',
      },
      {
        type: 'paragraph',
        text: 'Start with one clear problem statement and ask "why?" repeatedly, usually about five times, until you reach something you can change in the process or system:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Why did customers see NaN? → The price code got `null`.',
          'Why did it get `null`? → The API returns `salePrice: null` when a sale ends.',
          'Why didn’t the front-end handle it? → The developer didn’t know it could be null.',
          'Why not? → The API documentation shows `salePrice` only as a string.',
          'Why? → There is no shared, checked API contract; docs are written by hand. **← root cause**',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Look for causes, plural',
        text: 'Real incidents usually have several **contributing causes**. Five Whys is a starting point, not a rule that there is exactly one answer.',
      },
      {
        type: 'heading',
        text: 'Blameless',
      },
      {
        type: 'paragraph',
        text: 'Good root cause analysis is **blameless**: it assumes everyone did the right thing with the information they had, and asks what in the system let the mistake through. "Ali forgot to handle null" is not a root cause. "Nothing told Ali it could be null" is.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Postmortems** (incident reviews) write this up after significant problems: summary, impact, timeline, root causes and action items.',
          '**Action items must be concrete and owned**: "Add `salePrice: null` to the API docs (owner: back-end, by Friday)", not "be more careful".',
          '**Fix the symptom now, the cause next.** Shipping a quick fix for users is fine, as long as the root-cause work is tracked and not forgotten.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop incident, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Symptom: a customer was charged twice (Week 4’s double-click). Immediate cause: two `POST /api/orders` requests. A symptom-level fix disables the button. Asking further:',
      },
      {
        type: 'list',
        items: [
          'Why could two requests create two orders? → The back-end treats every POST as new.',
          'Why? → Orders have no way to recognise a repeated request.',
          'Root cause: the order API is not protected against retries, so **any** client (mobile app, slow network, retry library) can cause duplicates.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Action items: keep the button fix (front-end), and add duplicate protection to the order API (back-end). The second one also protects the mobile app nobody had considered.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Incident: the production site showed a blank page for 40 minutes after a release. The cause was a missing `VITE_API_URL` on the host (Week 10).',
      },
    ],
    tasks: [
      'Separate the symptom, the immediate cause and a possible root cause.',
      'Do a short 5 Whys, starting from "the variable was missing".',
      'Write two concrete action items.',
      'Rewrite this blaming sentence blamelessly: "Sara forgot to add the variable."',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Symptom: blank page. Immediate cause: `VITE_API_URL` undefined in the build. Root cause: nothing checks required variables before a release.',
          'Why missing? Added locally, not on the host. Why not noticed? The build succeeded anyway. Why? Nothing checks required variables. Why? It was never part of the release checklist.',
          'Make the build fail if required variables are missing (owner: front-end). Add environment variables to the release checklist and `.env.example` (owner: tech lead).',
          '"The release process had no step to confirm new environment variables were set on the host."',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which is a root cause rather than a symptom?',
      options: [
        '"The page is blank."',
        '"Users can’t check out."',
        '"No step in the release process checks required environment variables."',
        '"The console shows an error."',
      ],
      correctIndex: 2,
      explanation: 'It explains why the problem was possible, and fixing it prevents repeats.',
    },
    {
      id: 'q2',
      question: 'What does "blameless" mean in a postmortem?',
      options: [
        'Nobody is responsible for fixing anything.',
        'It focuses on what in the system allowed the problem, assuming people acted with good intentions.',
        'The incident is not written down.',
        'Only managers attend.',
      ],
      correctIndex: 1,
      explanation: 'Blame makes people hide problems; blameless reviews make them visible and fixable.',
    },
    {
      id: 'q3',
      question: 'Which action item is best?',
      options: [
        '"Be more careful."',
        '"Don’t make mistakes in releases."',
        '"Add a build check that fails if VITE_API_URL is missing (owner: front-end, by Friday)."',
        '"Think about it."',
      ],
      correctIndex: 2,
      explanation: 'It is specific, testable and has an owner.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: '5 Whys Analysis',
      source: 'Atlassian Team Playbook',
      url: 'https://www.atlassian.com/team-playbook/plays/5-whys',
      description: 'How to run a 5 Whys session with a team.',
    },
    {
      title: 'Postmortem Culture: Learning from Failure',
      source: 'Google SRE Book',
      url: 'https://sre.google/sre-book/postmortem-culture/',
      description: 'Blameless postmortems and why they matter.',
    },
    {
      title: 'Incident postmortems',
      source: 'Atlassian',
      url: 'https://www.atlassian.com/incident-management/postmortem',
      description: 'What a postmortem report contains.',
    },
  ],
};
