// Week 5 · Lesson 3: SQL basics
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-05-sql-basics.md

export default {
  id: 'sql-basics',
  estimatedMinutes: 15,
  summary:
    'Read the SQL behind your API: SELECT with WHERE, ORDER BY and JOIN, counting with GROUP BY, and the three statements that change data.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**SQL** (Structured Query Language) is how the back-end talks to a relational database. You do not need to write it every day, but being able to **read** it lets you understand what an endpoint really does, and spot why data looks wrong.',
      },
      {
        type: 'table',
        headers: ['Statement', 'Does', 'Usually behind'],
        rows: [
          ['`SELECT`', 'Reads rows', '`GET`'],
          ['`INSERT`', 'Adds rows', '`POST`'],
          ['`UPDATE`', 'Changes rows', '`PUT` / `PATCH`'],
          ['`DELETE`', 'Removes rows', '`DELETE`'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Many "front-end" bugs are really query questions. Why is the list in the wrong order? (No `ORDER BY`.) Why does a book with no orders disappear from the report? (An inner `JOIN`.) Why are only 20 items returned? (A `LIMIT`.) Reading the query answers these in seconds.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Reading: SELECT … FROM … WHERE … ORDER BY',
      },
      {
        type: 'code',
        language: 'sql',
        code: `SELECT title, price          -- which columns
FROM books                   -- which table
WHERE author = 'S. Lim'      -- which rows
ORDER BY price DESC;         -- in what order

--  title             | price
--  Data First        | 52.50
--  Learning the Web  | 39.90`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'No ORDER BY, no guaranteed order',
        text: 'Rows have no fixed order unless you ask for one. A list that "used to be sorted" can change order without `ORDER BY`.',
      },
      {
        type: 'heading',
        text: 'Combining tables: JOIN',
      },
      {
        type: 'code',
        language: 'sql',
        code: `SELECT orders.id, customers.name
FROM orders
JOIN customers ON customers.id = orders.customer_id;`,
      },
      {
        type: 'paragraph',
        text: 'A plain `JOIN` (inner join) keeps only rows that match on both sides. A `LEFT JOIN` keeps **every** row from the left table, filling the missing side with `NULL`. That difference decides whether "books never ordered" appear in a report.',
      },
      {
        type: 'heading',
        text: 'Counting: GROUP BY',
      },
      {
        type: 'code',
        language: 'sql',
        code: `SELECT books.title, count(order_items.order_id) AS times_ordered
FROM books
LEFT JOIN order_items ON order_items.book_id = books.id
GROUP BY books.id, books.title;`,
      },
      {
        type: 'heading',
        text: 'Changing data',
      },
      {
        type: 'code',
        language: 'sql',
        code: `INSERT INTO orders (customer_id, created_at) VALUES (7, now());
UPDATE books SET stock = stock - 1 WHERE id = 42;
DELETE FROM order_items WHERE order_id = 1001 AND book_id = 43;`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Always check the WHERE',
        text: '`DELETE FROM books;` with no `WHERE` deletes **every** row, and the database does not ask for confirmation. The same goes for `UPDATE`.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Values are passed as parameters, never glued into the SQL string.** Building SQL from user input with string concatenation allows **SQL injection**. The safe way is parameterized queries, such as `WHERE id = $1`.',
          '**Many teams use an ORM** (a library that writes SQL for you). The SQL still runs underneath, and most ORMs can log it, which is useful when debugging.',
          '**Test with `= NULL` and you get nothing.** Use `IS NULL`: `NULL` is not "equal" to anything, not even another `NULL`.',
          '**Ask before running SQL on production.** Reading in a shared tool is usually fine; changing data is a team decision.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop report bug, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'The admin "Sales by book" page lists 120 books, but the shop sells 135. The endpoint’s query is:',
      },
      {
        type: 'code',
        language: 'sql',
        code: `SELECT books.title, count(*) AS times_ordered
FROM books
JOIN order_items ON order_items.book_id = books.id
GROUP BY books.id, books.title;`,
      },
      {
        type: 'paragraph',
        text: 'The inner `JOIN` drops the 15 books that have **never been ordered**. Changing it to `LEFT JOIN`, and counting `order_items.order_id` instead of `*`, shows them with `0`. A front-end developer who can read this can write a precise bug report instead of "the page is missing books".',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Use the Book Shop tables: `books (id, title, author, price, stock)`, `orders (id, customer_id, created_at)`, `customers (id, name, email)`.',
      },
    ],
    tasks: [
      'Write a query for books that are out of stock.',
      'Write a query for the 5 cheapest books, cheapest first.',
      'What does `UPDATE books SET price = 0;` do? What is missing?',
      'A back-end teammate builds SQL like `"SELECT * FROM books WHERE title = \'" + search + "\'"`. What do you tell them?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`SELECT * FROM books WHERE stock = 0;`',
          '`SELECT title, price FROM books ORDER BY price ASC LIMIT 5;`',
          'It sets the price of **every** book to 0. It is missing a `WHERE`, such as `WHERE id = 42`.',
          'It is open to SQL injection: a search containing a quote could change the query. Use a parameterized query instead.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which SQL statement usually sits behind a `GET` endpoint?',
      options: ['INSERT', 'SELECT', 'UPDATE', 'DELETE'],
      correctIndex: 1,
      explanation: 'A `GET` reads data, and `SELECT` is the statement that reads rows.',
    },
    {
      id: 'q2',
      question: 'A report should include customers with **zero** orders. Which join?',
      options: ['JOIN (inner)', 'LEFT JOIN from customers to orders', 'No join is possible', 'GROUP BY alone'],
      correctIndex: 1,
      explanation: 'A `LEFT JOIN` keeps every customer, even those with no matching orders.',
    },
    {
      id: 'q3',
      question: 'How should a back-end safely use user input in a query?',
      options: [
        'Join it into the SQL string with `+`.',
        'Pass it as a parameter in a parameterized query.',
        'Remove all spaces first.',
        'Convert it to upper case.',
      ],
      correctIndex: 1,
      explanation: 'Parameterized queries keep data separate from the SQL code, which prevents SQL injection.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Querying a table',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-select.html',
      description: 'SELECT, WHERE and ORDER BY.',
    },
    {
      title: 'Joins between tables',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-join.html',
      description: 'Inner joins and left outer joins.',
    },
    {
      title: 'Aggregate functions',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-agg.html',
      description: 'count, sum, avg and GROUP BY.',
    },
    {
      title: 'Deletions',
      source: 'PostgreSQL Documentation',
      url: 'https://www.postgresql.org/docs/current/tutorial-delete.html',
      description: 'Why DELETE without WHERE empties the table.',
    },
    {
      title: 'SQL Injection Prevention Cheat Sheet',
      source: 'OWASP',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
      description: 'Why parameterized queries are the main defence.',
    },
  ],
};
