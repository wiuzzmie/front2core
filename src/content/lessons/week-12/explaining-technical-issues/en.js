// Week 12 · Lesson 1: Explaining issues and asking better questions
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-12-explaining-technical-issues.md

export default {
  id: 'explaining-technical-issues',
  estimatedMinutes: 12,
  summary:
    'Explain the same problem to a developer, a product owner and a customer, and ask technical questions that get fast, useful answers.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Explaining a technical issue means giving **this audience** what **they** need to understand it and act. The facts stay the same; the words, detail and focus change:',
      },
      {
        type: 'table',
        headers: ['Audience', 'Cares about', 'Book Shop checkout outage'],
        rows: [
          ['**Developer**', 'Exact evidence, where to look', '"`POST /api/orders` → 500 since 06:02 UTC; logs show payment provider timeouts after 10 s. Example `req=7f3c`."'],
          ['**Product owner**', 'Impact, timing, decisions', '"Checkout has failed for about 40% of customers since 2 pm. The payment provider is having an outage. Should we show a banner?"'],
          ['**Customer**', 'What it means for them, what to do', '"We’re having trouble taking payments right now. You haven’t been charged. Please try again in a little while."'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'A brilliant investigation is wasted if nobody understands the result. Clear explanations get decisions made faster, build trust with non-technical colleagues, and make you the person teams want in the room when something goes wrong.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Explaining: lead with the point',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**What is happening** and **who is affected**, in one sentence.',
          '**What is being done** (or what you need from them).',
          '**Details** for those who want them, after the summary.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Google’s technical writing course stresses **knowing your audience** and **short sentences: one idea per sentence**. Replace jargon with its effect: not "the CORS preflight fails" but "the browser blocks the site from reaching our API".',
      },
      {
        type: 'heading',
        text: 'Asking: make it easy to answer',
      },
      {
        type: 'code',
        language: 'text',
        code: `Goal:     I want the cart to update the total after removing an item.
Tried:    DELETE /api/cart/items/3 → 204, then re-render the list.
Expected: Total drops from RM 84.40 to RM 44.50.
Actual:   Total stays at RM 84.40 until reload.
Question: Is there an endpoint that returns the new total, or should
          the front-end recalculate it?`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Separate facts from guesses',
        text: 'Mozilla’s bug-writing guide says it plainly: clearly separate **observations** from **speculation**. "The response is 204" is a fact. "I think the cache is wrong" is a guess, so label it as one.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Incident updates follow a rhythm**: what we know, what we’re doing, when the next update is. Even "no news yet" is useful.',
          '**Ask the right person in the right place.** A shared channel for general questions; the code owner for a specific module.',
          '**Show you have tried.** Listing what you checked saves the helper from suggesting it again.',
          '**Close the loop.** When you find the answer, post it where you asked. The next person will search for it.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop explanation, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'The product owner asks why the "Customers also bought" section was switched off. **Too technical:** "The `order_items` join had no index, causing a sequential scan." **Better:** "The new section made book pages take 8 seconds to load, so we turned it off to keep the shop fast. The back-end team is making it faster; we expect to turn it back on Thursday."',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Facts: since this morning’s release, customers on iPhones cannot log in. The login cookie is being rejected by Safari. The team is rolling back now (about 15 minutes).',
      },
    ],
    tasks: [
      'Write a two-sentence update for the product owner.',
      'Write one sentence for customers (for a banner).',
      'Write a precise question to the back-end team about the cookie.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '"Since this morning’s release, customers on iPhones can’t log in; other devices are fine. We’re rolling back now and expect it fixed in about 15 minutes."',
          '"Some iPhone users can’t log in right now. We’re fixing it and expect it to be resolved shortly."',
          '"After today’s release, Safari rejects the `Set-Cookie` from `POST /api/login` (the cookie never appears in the Application tab). Did the cookie’s attributes change in this release?"',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What should come first in an explanation to a product owner?',
      options: [
        'The full technical timeline.',
        'What is happening, who is affected, and what is being done.',
        'The names of the database tables.',
        'An apology only.',
      ],
      correctIndex: 1,
      explanation: 'Lead with the point and the impact; details can follow.',
    },
    {
      id: 'q2',
      question: 'Which question is easiest to answer?',
      options: [
        '"Cart is broken, help?"',
        '"Anyone know about carts?"',
        '"After DELETE /api/cart/items/3 → 204, the total stays at RM 84.40. Is there an endpoint for the new total?"',
        '"Why doesn’t this work?"',
      ],
      correctIndex: 2,
      explanation: 'It shows what was tried, what was expected, what happened, and a specific question.',
    },
    {
      id: 'q3',
      question: 'Why separate facts from guesses in a bug report?',
      options: [
        'Guesses are not allowed.',
        'So readers know what is proven and do not chase a wrong theory as if it were fact.',
        'Facts are shorter.',
        'It is only a formatting rule.',
      ],
      correctIndex: 1,
      explanation: 'Mixing them sends investigations in the wrong direction.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Technical Writing One: Audience',
      source: 'Google for Developers',
      url: 'https://developers.google.com/tech-writing/one/audience',
      description: 'Defining your audience and what they need.',
    },
    {
      title: 'Technical Writing One: Short sentences',
      source: 'Google for Developers',
      url: 'https://developers.google.com/tech-writing/one/short-sentences',
      description: 'One idea per sentence.',
    },
    {
      title: 'Bug writing guidelines',
      source: 'Mozilla',
      url: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
      description: 'Steps to reproduce, expected vs actual, facts vs speculation.',
    },
  ],
};
