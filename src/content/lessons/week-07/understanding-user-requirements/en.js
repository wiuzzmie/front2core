// Week 7 · Lesson 1: Understanding user requirements
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-07-understanding-user-requirements.md

export default {
  id: 'understanding-user-requirements',
  estimatedMinutes: 12,
  summary:
    'What users ask for is often a solution. Learn to find the need underneath, using user stories and a few good questions.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **requirement** describes what a system must do, or how well, to be useful. The hard part is that people usually describe a **solution** ("add an export button"), not the **need** behind it ("I need to send last month’s sales to the accountant").',
      },
      {
        type: 'table',
        headers: ['What they ask for', 'What they may actually need'],
        rows: [
          ['"Add a CSV export to the orders page"', 'Send monthly sales to the accountant'],
          ['"Make the search faster"', 'Find a specific order by phone number'],
          ['"Add a red banner on top"', 'Customers keep missing the delivery cut-off time'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Many teams capture needs as **user stories**, a short sentence in this shape:',
      },
      {
        type: 'code',
        language: 'text',
        code: `As a [type of user], I want [goal], so that [reason].

As a shop admin, I want to see last month's sales total,
so that I can send it to the accountant.`,
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Building exactly what was asked, but not what was needed, is the most expensive kind of bug: the code works, and nobody uses it. A developer who asks "what problem does this solve?" before coding saves the team from rework, and often finds a simpler solution.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'A user story is not the whole requirement. A popular way to describe it is the **3 C’s**:',
      },
      {
        type: 'list',
        items: [
          '**Card**: the short written story.',
          '**Conversation**: the discussions that fill in the details.',
          '**Confirmation**: the acceptance criteria that say when it is done.',
        ],
      },
      {
        type: 'heading',
        text: 'Questions that uncover the need',
      },
      {
        type: 'list',
        items: [
          '**Who** will use this, and how often?',
          '**What are they doing today** instead? (Usually a spreadsheet or a WhatsApp message.)',
          '**Why** now? What happens if we do not build it?',
          '**How will we know** it worked?',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Ask "why" without sounding like you are refusing',
        text: '"Help me understand what you’ll do with the export, so I build the right thing" invites the real story. "Why do you need that?" can sound like a challenge.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Stories live in a tracker** (Jira, Linear, GitHub Issues). Read the whole ticket and its comments, not just the title.',
          '**Requirements come from many people**: users, product owners, support staff, legal. They sometimes conflict. That is for the product owner to decide, not the developer alone.',
          '**Requirements change.** Building in small steps and showing progress early catches misunderstandings before they are expensive.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop conversation, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Admin: "Can you add a CSV export of all orders?" Instead of starting, you ask what they do with it. Answer: every month they open it in Excel, filter last month, and add up the totals for the accountant.',
      },
      {
        type: 'paragraph',
        text: 'The need is a **monthly sales total**, not a raw export. A small "Sales by month" table on the admin page solves it with less work and fewer mistakes. You might still add the export later, but now you know which problem comes first.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'A support staff member says: "Please add a button that lets me log in as any customer."',
      },
    ],
    tasks: [
      'Rewrite the request as a user story with a guessed reason.',
      'Write three questions you would ask before building anything.',
      'Why is this particular request risky to build exactly as asked?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'For example: "As a support agent, I want to see what a customer sees, so that I can help them fix problems with their order."',
          'What problem are you solving when you log in as them? What do you need to see or change? How often does this happen?',
          'Logging in as customers is a big security and privacy risk. The real need (seeing a customer’s orders, perhaps) may be met with a safer read-only view. A decision like this needs the product owner and probably security.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'A user asks for "a dark mode toggle on the checkout page". What is the best first step?',
      options: [
        'Build it exactly as described.',
        'Refuse, because it is not important.',
        'Ask what problem it solves for them.',
        'Build dark mode for the whole site.',
      ],
      correctIndex: 2,
      explanation: 'Understanding the need first avoids building the wrong thing, and sometimes reveals a simpler solution.',
    },
    {
      id: 'q2',
      question: 'In the 3 C’s, what is "Confirmation"?',
      options: [
        'The manager’s approval.',
        'The acceptance criteria that define when the story is complete.',
        'A confirmation email.',
        'The code review.',
      ],
      correctIndex: 1,
      explanation: 'Card is the story, Conversation fills in details, and Confirmation is the acceptance criteria.',
    },
    {
      id: 'q3',
      question: 'Which part of "As a shop admin, I want a sales total, so that I can send it to the accountant" tells you the need?',
      options: ['"As a shop admin"', '"I want a sales total"', '"so that I can send it to the accountant"', 'None of it'],
      correctIndex: 2,
      explanation: 'The "so that" part explains why. It is what lets you judge whether a different solution would work better.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'User stories with examples and a template',
      source: 'Atlassian',
      url: 'https://www.atlassian.com/agile/project-management/user-stories',
      description: 'The "As a…, I want…, so that…" template and the 3 C’s.',
    },
    {
      title: 'User stories (Glossary)',
      source: 'Agile Alliance',
      url: 'https://agilealliance.org/glossary/user-stories/',
      description: 'Where user stories come from, and common pitfalls.',
    },
  ],
};
