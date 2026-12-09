# Fact check: "What is a database?" (Week 2, Lesson 1)

- **Checked:** 2026-12-08
- **Method:** sources were read **before** writing; each claim in the draft was then compared
  against them.
- **Lesson files:** `src/content/lessons/week-02/what-is-a-database/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN Glossary: Database | https://developer.mozilla.org/en-US/docs/Glossary/Database |
| B | PostgreSQL Tutorial 2.2: Concepts | https://www.postgresql.org/docs/current/tutorial-concepts.html |
| C | MDN: Client-side storage | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Client-side_storage |
| D | SQLite: Appropriate Uses For SQLite | https://www.sqlite.org/whentouse.html |
| E | MDN: Client-server overview | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview |
| F | MDN Glossary: SQL (read, not cited) | https://developer.mozilla.org/en-US/docs/Glossary/SQL |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| A database is a storage system for organised data, easy to search, structure and extend | A: "collects organized data, making it easier to search, structure, and extend" | ✅ |
| Most web databases are relational and use SQL; NoSQL organises data differently | A: "most databases use the relational database management system… and programming in SQL… NoSQL" | ✅ |
| A table is a named collection of rows; each row has the same named columns; each column has a data type | B: "Each table is a named collection of rows. Each row… has the same set of named columns, and each column is of a specific data type" | ✅ |
| Examples: MySQL, MariaDB, SQL Server (relational); MongoDB, Cassandra, Redis (NoSQL) | A lists exactly these | ✅ |
| PostgreSQL is relational | B: "PostgreSQL is a relational database management system" | ✅ |
| SQLite is relational / file-based, opened directly by the application | D: SQLite "competes with fopen()", "local data storage for individual applications"; `sqlite3_open()` attaches to the database file | ✅ |
| PostgreSQL / MySQL run as separate database servers | D: "client/server SQL database engines such as MySQL, Oracle, PostgreSQL" | ✅ |
| SQLite works well for most low- to medium-traffic websites | D: "works great as the database engine for most low to medium traffic websites" | ✅ |
| Browser storage: localStorage = simple name/value pairs; IndexedDB = full database in the browser | C: Web Storage "name and a corresponding value"; IndexedDB "a complete database system" | ✅ |
| Client-side storage is for preferences, offline copies; server stores the main data | C: "Most major modern websites are dynamic — they store data on the server using some kind of database"; client-side uses: preferences, offline | ✅ |
| Browsers limit how much a site can store; limits vary | C: "There are limits… the exact limit varies depending on the browser and possibly based on user settings" | ✅ |
| Databases make data efficient, extensible, modifiable, searchable | E: "stored efficiently in an easily extensible, modifiable, and searchable way" | ✅ |
| Browser never talks to the DB directly "in a typical web application" | E (anatomy of a dynamic request: browser → web server → web app → database); Lesson 1 already notes exceptions | ✅ Hedged with "typical" |
| Code is replaced every release, data must survive; tables changed carefully; DBs backed up | General practice | ℹ️ Generalisation |
| Teams may use Redis for fast, temporary data | General practice; A lists Redis as NoSQL | ℹ️ Presented as "may" |

## Illustrative content (invented, labelled in the lesson)

The `books` table data, the SQL query, the localStorage caching bug, the RM prices and stock numbers.

## Outcome

No corrections needed. Note: the SQLite claim was written as "most low- to medium-traffic websites",
not as a traffic number, to avoid over-precise claims.
