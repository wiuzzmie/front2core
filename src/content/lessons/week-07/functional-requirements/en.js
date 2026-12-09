// Week 7 · Lesson 2: Functional requirements
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-07-functional-requirements.md

export default {
  id: 'functional-requirements',
  estimatedMinutes: 13,
  summary:
    'Turn a vague story into clear, testable statements: functional vs non-functional requirements and acceptance criteria with Given–When–Then.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **functional requirement** says **what the system does**: "The customer can apply one discount code per order." A **non-functional requirement** says **how well** it does it: speed, security, accessibility, availability.',
      },
      {
        type: 'table',
        headers: ['Functional (what)', 'Non-functional (how well)'],
        rows: [
          ['Customers can search books by title or author', 'Search results appear within 1 second'],
          ['Admins can mark an order as shipped', 'Only admins can change order status'],
          ['The cart shows the total including tax', 'The cart works with a keyboard and screen reader'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Each requirement should come with **acceptance criteria**: concrete conditions that must be true for the work to count as done.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: '"Add discount codes" can mean ten different features. Clear requirements are how the designer, developers, tester and product owner agree on **one** of them before any code is written. They also become your test cases.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Given – When – Then',
      },
      {
        type: 'paragraph',
        text: 'A popular template for acceptance criteria describes **context, action and expected result**:',
      },
      {
        type: 'code',
        language: 'text',
        code: `Given my cart total is RM 100
  And I have the code SAVE10 (10% off, minimum RM 50)
When I apply the code
Then the total shows RM 90
  And the code appears under "Discounts"

Given my cart total is RM 40
When I apply the code SAVE10
Then I see "This code needs a minimum spend of RM 50"
  And the total stays RM 40`,
      },
      {
        type: 'heading',
        text: 'What makes a requirement good',
      },
      {
        type: 'list',
        items: [
          '**Testable**: someone can check it with a yes/no. "Fast" is not testable; "under 1 second" is.',
          '**Unambiguous**: "users" or "admins"? "Total" before or after delivery fee?',
          '**Covers the unhappy paths**: expired codes, wrong codes, two codes at once.',
          '**Says what, not how**: "show the discount" rather than "add a `div` with class `discount`".',
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Tickets usually have an "Acceptance criteria" section.** If it is missing or vague, asking for it is part of your job, not a delay.',
          '**Given–When–Then can become automated tests.** Tools such as Cucumber run scenarios written in this style.',
          '**A "Definition of Done"** is the team’s shared checklist that applies to every story: tested, reviewed, accessible, and so on.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop ticket, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Ticket: "Show stock on the book page." Before starting, you write the criteria and send them to the product owner:',
      },
      {
        type: 'list',
        items: [
          'Given stock is 0, the page shows "Out of stock" and the "Add to cart" button is disabled.',
          'Given stock is 1–5, the page shows "Only N left".',
          'Given stock is more than 5, the page shows "In stock" (no number).',
        ],
      },
      {
        type: 'paragraph',
        text: 'The product owner replies: "Good, but out-of-stock books should offer \'Notify me\'." That changed the feature **before** coding, which is the cheapest moment to change anything.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Story: "As a customer, I want to cancel an order, so that I am not charged for something I no longer want."',
      },
    ],
    tasks: [
      'Write two functional requirements for this story.',
      'Write one non-functional requirement.',
      'Write one happy-path and one unhappy-path Given–When–Then.',
      'What question would you ask the product owner?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'For example: "Customers can cancel an order that has not shipped." "A cancelled order shows status Cancelled and the refund amount."',
          'For example: "Only the customer who placed the order can cancel it."',
          'Given an order with status "paid", when I cancel it, then its status becomes "cancelled". Given an order with status "shipped", when I try to cancel, then I see "Shipped orders cannot be cancelled".',
          'Can an order be cancelled once it is packed? How is the refund made, and how long does it take?',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which is a non-functional requirement?',
      options: [
        'Customers can add books to a wishlist.',
        'The checkout page loads in under 2 seconds on 4G.',
        'Admins can mark orders as shipped.',
        'Customers can cancel unshipped orders.',
      ],
      correctIndex: 1,
      explanation: 'It describes how well the system performs, not what it does.',
    },
    {
      id: 'q2',
      question: 'What does the "Given" part of Given–When–Then describe?',
      options: ['The action', 'The starting context', 'The expected result', 'The developer'],
      correctIndex: 1,
      explanation: 'Given = context, When = action, Then = observable result.',
    },
    {
      id: 'q3',
      question: 'Which acceptance criterion is testable?',
      options: [
        'The search should be fast.',
        'The search should be user-friendly.',
        'Searching "web" returns every book with "web" in the title or author.',
        'The search should work well.',
      ],
      correctIndex: 2,
      explanation: 'Someone can check it with a clear yes or no.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Given – When – Then (Glossary)',
      source: 'Agile Alliance',
      url: 'https://agilealliance.org/glossary/given-when-then/',
      description: 'The template for acceptance tests.',
    },
    {
      title: 'GivenWhenThen',
      source: 'Martin Fowler',
      url: 'https://martinfowler.com/bliki/GivenWhenThen.html',
      description: 'Where the style comes from, with an example.',
    },
    {
      title: 'Gherkin reference',
      source: 'Cucumber',
      url: 'https://cucumber.io/docs/gherkin/reference/',
      description: 'How Given–When–Then scenarios become automated tests.',
    },
    {
      title: 'Definition of Done (Glossary)',
      source: 'Agile Alliance',
      url: 'https://agilealliance.org/glossary/definition-of-done/',
      description: 'A team’s shared checklist for "done".',
    },
  ],
};
