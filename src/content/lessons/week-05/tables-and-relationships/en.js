// Week 5 · Lesson 2: Tables and relationships
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-05-tables-and-relationships.md

export default {
  id: 'tables-and-relationships',
  estimatedMinutes: 13,
  summary:
    'How tables point at each other with foreign keys: one-to-many, many-to-many, and why data is not copied everywhere.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Real data is connected: a customer **has** orders, an order **contains** books. Instead of putting everything in one giant table, a relational database keeps each kind of thing in its own table and links them with **foreign keys**.',
      },
      {
        type: 'paragraph',
        text: 'A **foreign key** is a column whose value must match the primary key of a row in another table. `orders.customer_id = 7` means "this order belongs to customer 7".',
      },
      {
        type: 'flow',
        caption: 'The Book Shop tables (illustrative)',
        steps: [
          { label: 'customers', detail: 'id, name, email' },
          { label: 'orders', detail: 'id, customer_id → customers' },
          { label: 'order_items', detail: 'order_id → orders, book_id → books, quantity' },
          { label: 'books', detail: 'id, title, price' },
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**API responses are often several tables joined together.** An "order details" response combines `orders`, `order_items` and `books`. Knowing that helps you ask for the right data.',
          '**Relationships explain IDs everywhere.** Fields like `customerId` and `bookId` in JSON are foreign keys.',
          '**They explain some errors.** "Cannot delete this book, it is in existing orders" is a foreign key protecting the data.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Three kinds of relationship',
      },
      {
        type: 'table',
        headers: ['Kind', 'Book Shop example', 'How it is stored'],
        rows: [
          ['**One-to-many**', 'One customer, many orders', 'A `customer_id` column in `orders`'],
          ['**Many-to-many**', 'An order has many books; a book is in many orders', 'A **join table** `order_items` with two foreign keys'],
          ['**One-to-one**', 'A customer and their settings', 'A foreign key that is also unique (less common)'],
        ],
      },
      {
        type: 'code',
        language: 'sql',
        code: `CREATE TABLE orders (
  id           integer PRIMARY KEY,
  customer_id  integer NOT NULL REFERENCES customers (id),
  created_at   timestamp NOT NULL
);

CREATE TABLE order_items (
  order_id  integer REFERENCES orders (id) ON DELETE CASCADE,
  book_id   integer REFERENCES books (id) ON DELETE RESTRICT,
  quantity  integer NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, book_id)
);`,
      },
      {
        type: 'paragraph',
        text: '`REFERENCES` creates the foreign key. The database now keeps **referential integrity**: you cannot create an order for customer 999 if there is no customer 999.',
      },
      {
        type: 'list',
        items: [
          '`ON DELETE CASCADE`: deleting an order also deletes its items.',
          '`ON DELETE RESTRICT`: a book that appears in an order cannot be deleted.',
        ],
      },
      {
        type: 'heading',
        text: 'Store each fact once',
      },
      {
        type: 'paragraph',
        text: 'Notice that `orders` stores `customer_id`, not the customer’s name and email. If the customer changes their email, it changes in **one** row, and every order shows the new one. Copying data into many places leads to copies that disagree.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Sometimes copying is deliberate.** An order usually stores the **price paid** (`order_items.unit_price`), because the book’s price may change later but the receipt must not. Knowing **why** data is copied is part of reading a schema.',
          '**Schema diagrams** (ER diagrams) draw tables as boxes and foreign keys as lines. Look for the lines first: they tell you how data flows between features.',
          '**Many "simple" UI changes touch relationships.** "Let a book have several authors" turns one `author` column into an `authors` table plus a join table, and changes the API shape.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop question, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Product owner: "Why can’t the admin delete an old book?" The API answers `409` with `"Book is referenced by existing orders"`.',
      },
      {
        type: 'paragraph',
        text: 'This is `ON DELETE RESTRICT` at work: deleting the book would leave old orders pointing at nothing. The usual solution is not to delete it but to **hide** it, with a column such as `is_active`, so the catalogue skips it while old orders still show it.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop adds **reviews**: a customer can write a review of a book, with a rating from 1 to 5 and some text.',
      },
    ],
    tasks: [
      'Which tables does a review relate to? What kind of relationships are these?',
      'List the columns of a `reviews` table, including foreign keys.',
      'The rule is "one review per customer per book". How could the database enforce it?',
      'What should happen to a customer’s reviews if their account is deleted? There is no single right answer: say what you would ask the team.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`customers` and `books`. Each is one-to-many: a customer writes many reviews; a book has many reviews.',
          '`id`, `customer_id` (→ customers), `book_id` (→ books), `rating`, `text`, `created_at`.',
          'A `UNIQUE (customer_id, book_id)` constraint. A `CHECK (rating BETWEEN 1 AND 5)` would protect the rating too.',
          'Options: delete them (`CASCADE`), keep them as "Deleted user", or block the deletion. It is a business and privacy decision, so ask the product owner rather than choosing alone.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What is a foreign key?',
      options: [
        'A key used to encrypt the table.',
        'A column whose values must match a row in another table.',
        'The primary key of a table in another database.',
        'A column that must be unique.',
      ],
      correctIndex: 1,
      explanation: 'A foreign key links to another table’s row, and the database keeps that link valid (referential integrity).',
    },
    {
      id: 'q2',
      question: 'How is a many-to-many relationship (orders ↔ books) usually stored?',
      options: [
        'A list of book titles in one text column of `orders`.',
        'A join table with a foreign key to each side.',
        'By copying the order into the `books` table.',
        'It cannot be stored in a relational database.',
      ],
      correctIndex: 1,
      explanation: '`order_items` holds `order_id` and `book_id`, one row per book in an order.',
    },
    {
      id: 'q3',
      question: 'Why does `orders` store `customer_id` instead of the customer’s email?',
      options: [
        'Emails are too long.',
        'So the email is stored once; changing it updates every order automatically.',
        'Because emails cannot be stored in databases.',
        'To make the table harder to read.',
      ],
      correctIndex: 1,
      explanation: 'Storing each fact once avoids copies that drift apart.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Foreign keys (tutorial)',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-fk.html',
      description: 'A short introduction to referential integrity.',
    },
    {
      title: 'Constraints: foreign keys',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
      description: 'REFERENCES, ON DELETE CASCADE / RESTRICT, and the order_items example this lesson is based on.',
    },
  ],
};
