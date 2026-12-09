# Fact check: "Database fundamentals" (Week 5, Lesson 1)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-05/database-fundamentals/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | PostgreSQL: Constraints | https://www.postgresql.org/docs/current/ddl-constraints.html |
| B | PostgreSQL: Numeric types | https://www.postgresql.org/docs/current/datatype-numeric.html |
| C | PostgreSQL: Creating a new table | https://www.postgresql.org/docs/current/tutorial-table.html |
| D | PostgreSQL: Comparison functions | https://www.postgresql.org/docs/current/functions-comparison.html |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Primary key = unique identifier; values must be unique and not null | A: "requires that the values be both unique and not null" | ✅ |
| NOT NULL, UNIQUE and CHECK constraints and what they do | A: sections 5.5.1–5.5.3 | ✅ |
| NULL means unknown / no value, not 0 or "" | D: "The null value represents an unknown value" | ✅ |
| `numeric` recommended for money; `real`/`double precision` are inexact | B: "especially recommended for storing monetary amounts"; "variable-precision, inexact" | ✅ |
| `0.1 + 0.2` = `0.30000000000000004` in JavaScript | Run in Node | ✅ Tested |
| An insert breaking a CHECK is rejected | A; tested in SQLite | ✅ (exact PostgreSQL error text not quoted, because it could not be run locally) |
| Adding NOT NULL columns to big tables needs a migration plan; validate in both front-end and DB | General practice | ℹ️ Generalisation |

## Illustrative content

The `books`/`customers` tables, the ISBN 409 bug.

## Outcome

One change while writing: an invented PostgreSQL error message was replaced with a plain description, because it could not be verified.
