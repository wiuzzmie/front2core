// Week 2 · Lesson 1: What is a database?  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-02-what-is-a-database.md

export default {
  id: 'what-is-a-database',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Find out where an application keeps its data, why it needs a database instead of variables or files, and how a database is different from the browser storage you already use.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **database** is a storage system that keeps organised data, so that it is easy to search, structure and extend. In a web application, it is the place where the important information lives: books, customers, orders, stock levels.',
      },
      {
        type: 'paragraph',
        text: 'Most databases used in web development are **relational**: they store data in **tables**, and you work with them using a language called **SQL**. A table is a named collection of **rows**. Every row in a table has the same named **columns**, and each column holds one type of data, such as text or a number.',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'The Book Shop "books" table (illustrative data)',
        code: `books
┌────┬──────────────────────┬─────────────┬───────┬───────┐
│ id │ title                │ author      │ price │ stock │
├────┼──────────────────────┼─────────────┼───────┼───────┤
│ 41 │ Clean Code Basics    │ A. Rahman   │ 45.00 │    12 │
│ 42 │ Learning the Web     │ S. Lim      │ 39.90 │     3 │
│ 43 │ Data for Beginners   │ M. Kumar    │ 52.50 │     0 │
└────┴──────────────────────┴─────────────┴───────┴───────┘`,
      },
      {
        type: 'paragraph',
        text: 'Not every database uses tables. **NoSQL** databases organise data in other ways. Some well-known examples:',
      },
      {
        type: 'table',
        headers: ['Kind', 'How data is organised', 'Examples'],
        rows: [
          ['**Relational (SQL)**', 'Tables of rows and columns', 'PostgreSQL, MySQL, MariaDB, SQL Server, SQLite'],
          ['**NoSQL**', 'Other structures, such as documents or key–value pairs', 'MongoDB, Cassandra, Redis'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'In this course',
        text: 'The Book Shop uses a relational database. Phase 3 covers tables, relationships and SQL in detail. This lesson is about the big picture: what a database is for.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Nearly every screen you build shows data that came from a database, through the back-end. Knowing what the database does helps you:',
      },
      {
        type: 'list',
        items: [
          '**Understand where "the truth" is.** The price shown in your React component is a copy. The real price is the one in the database.',
          '**Know why some data cannot stay in the browser.** Data that many users share, like stock levels, must live in one central place.',
          '**Talk to back-end developers.** Questions like "which table holds this?" or "is this field saved, or calculated?" get you faster answers.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'In a typical web application, the browser **never talks to the database directly**. The back-end sits in between:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Browser', detail: 'Asks the back-end for data, for example GET /api/books/42' },
          { label: 'Back-end', detail: 'Checks the request, then asks the database a question in SQL' },
          { label: 'Database', detail: 'Finds the matching rows and returns them to the back-end' },
          { label: 'Back-end', detail: 'Turns the rows into a response, usually JSON, and sends it to the browser' },
        ],
        caption: 'The database answers the back-end, not the browser.',
      },
      {
        type: 'paragraph',
        text: 'The question the back-end asks is called a **query**. Here is what one looks like. You do not need to learn SQL yet; just notice that it reads almost like English:',
      },
      {
        type: 'code',
        language: 'sql',
        caption: 'A query the Book Shop back-end might run (illustrative)',
        code: `SELECT title, price, stock
FROM books
WHERE id = 42;`,
      },
      {
        type: 'paragraph',
        text: 'A database is usually its own program, a **database server**, running separately from the back-end. PostgreSQL and MySQL work this way. Some databases, like SQLite, are instead a single file that the application opens directly. SQLite’s own documentation says it works well for most low- to medium-traffic websites.',
      },
      {
        type: 'heading',
        text: 'The browser has storage too',
      },
      {
        type: 'paragraph',
        text: 'Browsers can also store data on the user’s device, using `localStorage` (simple name–value pairs) or **IndexedDB** (a full database inside the browser). This is called **client-side storage**. It is useful, but it is a different thing:',
      },
      {
        type: 'table',
        headers: ['', 'Server-side database', 'Client-side storage'],
        rows: [
          ['**Where**', 'On a server, managed by the back-end', 'On one user’s device, in one browser'],
          ['**Who can see the data**', 'Every user, through the back-end (with permission rules)', 'Only that browser on that device'],
          ['**Good for**', 'Books, stock, orders, accounts: shared, important data', 'Preferences such as language or theme, offline copies'],
          ['**Book Shop example**', 'Book 42 has 3 copies in stock', 'This customer prefers Bahasa Melayu'],
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**One database, many screens.** The catalogue, the cart, checkout and the admin page all read from and write to the same database. When staff change a price on the admin page, customers see the new price because both pages ask the same source.',
          '**Different databases for different jobs.** A project may use a relational database for orders and a key–value store such as Redis for fast, temporary data. As a front-end developer, you usually only see the API, not which database is behind it.',
          '**Data outlives code.** Code is replaced with every release, but the data in the database must survive every deployment. That is why changes to tables are planned carefully, and why the database is backed up.',
          '**Client-side storage has limits.** MDN notes that browsers limit how much data a site can store, and the exact limit varies by browser and user settings.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'An invented situation, based on a common mistake.',
      },
      {
        type: 'paragraph',
        text: 'To make the Book Shop catalogue load faster, a developer saves the list of books in `localStorage` the first time it loads, and reads it from there on every later visit:',
      },
      {
        type: 'code',
        language: 'js',
        code: `// ❌ The saved copy is used forever
const saved = localStorage.getItem('books');
const books = saved
  ? JSON.parse(saved)
  : await fetch('/api/books').then((res) => res.json());

localStorage.setItem('books', JSON.stringify(books));`,
      },
      {
        type: 'paragraph',
        text: 'A week later, staff raise the price of book 42 from RM39.90 to RM44.90 and the last 3 copies sell out. Returning customers still see **RM39.90 and "3 in stock"**, because their browser shows its old copy. When they try to order, the back-end checks the real database and rejects the order.',
      },
      {
        type: 'paragraph',
        text: 'The lesson: **the database is the source of truth; anything in the browser is a copy that can go out of date.** Saving copies is fine for speed, but there must be a way to refresh them, and important decisions such as price and stock must always be checked on the back-end.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop needs to store the following data:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'The price of every book',
          'How many copies of each book are in stock',
          'A customer’s chosen language (English or Bahasa Melayu)',
          'A customer’s past orders',
          'Whether a customer has closed the "Free delivery this week!" banner',
          'Customers’ email addresses',
        ],
      },
    ],
    tasks: [
      'For each item, decide: server-side database, client-side storage, or both?',
      'For one item you placed in the database, explain what would go wrong if it were stored only in the browser.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Database.** Every customer must see the same price, and staff need to change it in one place.',
          '**Database.** Stock is shared: when one customer buys the last copy, everyone else must see that.',
          '**Client-side storage is fine**, because it is a personal preference. If customers have accounts, the team might also save it in the database so it follows them to other devices.',
          '**Database.** Orders are business records. They must survive if the customer clears their browser or changes phone.',
          '**Client-side storage.** It only affects this browser, and losing it does no harm.',
          '**Database**, and protected. Personal data must be stored securely on the server and only shown to people who are allowed to see it.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Example answer for task 2:** if stock were stored only in each browser, two customers could both "buy" the last copy, because neither browser knows what the other did.',
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'In a typical web application, how does the front-end get data from the database?',
      options: [
        'It connects to the database directly from the browser.',
        'It sends a request to the back-end, which queries the database and sends back the result.',
        'The database sends updates to the browser on its own.',
        'It reads the database file from the server’s hard drive.',
      ],
      correctIndex: 1,
      explanation:
        'The back-end sits between the browser and the database. It checks the request, runs a query, and sends back only the data the user is allowed to see.',
    },
    {
      id: 'q2',
      question: 'Why should the number of books in stock be stored in a server-side database, not in `localStorage`?',
      options: [
        '`localStorage` cannot store numbers.',
        'Stock is shared by all customers, but `localStorage` exists only in one user’s browser.',
        'Databases are always faster than `localStorage`.',
        '`localStorage` is deleted every time the page reloads.',
      ],
      correctIndex: 1,
      explanation:
        'Stock is shared data: every customer must see the same number, and every purchase must update it for everyone. Data in `localStorage` is only visible to that one browser on that one device.',
    },
    {
      id: 'q3',
      question: 'Which statement about relational databases is correct?',
      options: [
        'They store data in tables, where every row has the same named columns.',
        'They can only be used by Java applications.',
        'They store each record as a separate HTML file.',
        'They run inside the user’s browser.',
      ],
      correctIndex: 0,
      explanation:
        'A relational database stores data in tables. Each table is a named collection of rows, and every row has the same set of named columns, each with a specific data type.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Database (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Database',
      description: 'A short definition, with examples of relational and NoSQL databases.',
    },
    {
      title: 'Concepts (Tutorial, chapter 2.2)',
      source: 'PostgreSQL',
      url: 'https://www.postgresql.org/docs/current/tutorial-concepts.html',
      description: 'Tables, rows and columns, explained by the PostgreSQL documentation.',
    },
    {
      title: 'Client-side storage',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Client-side_storage',
      description: 'How browsers store data with Web Storage and IndexedDB, and how this compares with server-side storage.',
    },
    {
      title: 'Appropriate Uses For SQLite',
      source: 'SQLite',
      url: 'https://www.sqlite.org/whentouse.html',
      description: 'How a file-based database like SQLite differs from client/server databases such as PostgreSQL.',
    },
    {
      title: 'Client-server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'How a dynamic website uses a database to build its responses.',
    },
  ],
};
