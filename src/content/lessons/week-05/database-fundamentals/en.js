// Week 5 · Lesson 1: Database fundamentals
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-05-database-fundamentals.md

export default {
  id: 'database-fundamentals',
  estimatedMinutes: 12,
  summary:
    'Inside a table: data types, primary keys, NULL and the rules (constraints) that stop bad data getting in.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'In Week 2 you saw that a relational database stores data in **tables** of rows and columns. This lesson looks closer at what a table is made of. Here is the Book Shop’s `books` table definition:',
      },
      {
        type: 'code',
        language: 'sql',
        caption: 'Illustrative Book Shop table (PostgreSQL syntax)',
        code: `CREATE TABLE books (
  id        integer PRIMARY KEY,
  title     text NOT NULL,
  author    text NOT NULL,
  isbn      text UNIQUE,
  price     numeric(8, 2) NOT NULL CHECK (price >= 0),
  stock     integer NOT NULL DEFAULT 0
);`,
      },
      {
        type: 'table',
        headers: ['Idea', 'In the example', 'Meaning'],
        rows: [
          ['**Data type**', '`integer`, `text`, `numeric`', 'Every column holds one kind of value'],
          ['**Primary key**', '`id`', 'Uniquely identifies each row. Must be unique and not null'],
          ['**NULL**', '(any column without `NOT NULL`)', '"No value / unknown". Not the same as `0` or `""`'],
          ['**Constraints**', '`NOT NULL`, `UNIQUE`, `CHECK`', 'Rules the database enforces on every insert and update'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**The shape of your API data comes from here.** If `price` is `numeric`, that explains why the API sends `"39.90"` as a string: it keeps the exact value.',
          '**The `id` in your URLs is the primary key.** `/books/42` means "the row whose `id` is 42".',
          '**Constraint errors become API errors.** When an insert breaks a rule, the back-end usually turns that into a `400` or `409` for you to handle.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Primary keys',
      },
      {
        type: 'paragraph',
        text: 'A primary key identifies a row **for its whole life**. Titles can change and two books can share a title, so the key is usually a number or a generated ID with no other meaning. Most tables let the database generate it automatically.',
      },
      {
        type: 'heading',
        text: 'Constraints: the database’s last line of defence',
      },
      {
        type: 'paragraph',
        text: 'Your form validation can be skipped (someone can call the API directly). Constraints cannot: the database refuses any row that breaks them.',
      },
      {
        type: 'code',
        language: 'sql',
        code: `INSERT INTO books (id, title, author, price) VALUES (43, 'New Book', 'A. Tan', -5);
-- Rejected with an error: the CHECK (price >= 0) rule fails, so no row is saved`,
      },
      {
        type: 'heading',
        text: 'Choosing types',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Money needs an exact type',
        text: 'PostgreSQL recommends `numeric` for **monetary amounts**, because `real` and `double precision` are inexact. The same problem exists in JavaScript: `0.1 + 0.2` is `0.30000000000000004`. That is why prices often travel as strings or as whole cents.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**NULL needs handling in the UI.** If `isbn` can be NULL, the API may send `"isbn": null`. Your component must not crash or show "null".',
          '**Changing a table is a migration.** Adding a `NOT NULL` column to a table with a million rows needs a plan (a default value, or filling old rows first). This is why "just add a field" is sometimes not quick.',
          '**Validate in both places.** Front-end validation is for a good user experience; database constraints protect the data. Neither replaces the other.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop admin bug, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'An admin tries to add a book whose ISBN is already in the system. The admin page shows "Something went wrong". In the Network tab: `POST /api/books → 409`, body `{ "error": "A book with this ISBN already exists" }`.',
      },
      {
        type: 'paragraph',
        text: 'The `UNIQUE` constraint on `isbn` did its job, and the back-end turned it into a clear `409`. The bug is in the front-end: it ignored the error body. Showing the message from the response fixes it.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop wants a `customers` table with: an ID, name, email (must be unique), phone (optional) and date joined.',
      },
    ],
    tasks: [
      'Which column is the primary key?',
      'Which columns should be `NOT NULL`?',
      'Which column needs `UNIQUE`?',
      'A customer has no phone number. What value is stored, and what should the profile page show?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`id`. Not `email`: emails can change, and a primary key should not.',
          '`id`, `name`, `email` and the joined date. Only `phone` is optional.',
          '`email`, so two accounts cannot share one.',
          '`NULL`. The page should show something friendly like "Not provided", never the word "null".',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What must be true of a primary key?',
      options: [
        'It must be the first column.',
        'Its values must be unique and not null.',
        'It must be text.',
        'It must be the same as the title.',
      ],
      correctIndex: 1,
      explanation: 'A primary key uniquely identifies each row, so it must be unique and can never be NULL.',
    },
    {
      id: 'q2',
      question: 'What does `NULL` mean in a database?',
      options: ['Zero', 'An empty string', 'No value / unknown', 'An error'],
      correctIndex: 2,
      explanation: '`NULL` represents a missing or unknown value. It is different from `0` and from `""`.',
    },
    {
      id: 'q3',
      question: 'Why keep constraints in the database if the form already validates input?',
      options: [
        'Because forms are slow.',
        'Because requests can reach the back-end without going through the form, so the data still needs protecting.',
        'Because the database needs them to start.',
        'There is no reason; one is enough.',
      ],
      correctIndex: 1,
      explanation:
        'Anyone can call the API directly, and back-end code can have bugs. Constraints are the rules no request can skip.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Constraints',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
      description: 'Check, not-null, unique, primary key and foreign key constraints.',
    },
    {
      title: 'Numeric types',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/datatype-numeric.html',
      description: 'Why numeric is recommended for money.',
    },
    {
      title: 'Creating a new table',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-table.html',
      description: 'CREATE TABLE, column names and types.',
    },
  ],
};
