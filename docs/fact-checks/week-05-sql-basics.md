# Fact check: "SQL basics" (Week 5, Lesson 3)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-05/sql-basics/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | PostgreSQL: Querying a table | https://www.postgresql.org/docs/current/tutorial-select.html |
| B | PostgreSQL: Joins between tables | https://www.postgresql.org/docs/current/tutorial-join.html |
| C | PostgreSQL: Aggregate functions | https://www.postgresql.org/docs/current/tutorial-agg.html |
| D | PostgreSQL: Updates / Deletions | https://www.postgresql.org/docs/current/tutorial-update.html, https://www.postgresql.org/docs/current/tutorial-delete.html |
| E | PostgreSQL: Concepts | https://www.postgresql.org/docs/current/tutorial-concepts.html |
| F | PostgreSQL: Comparison functions | https://www.postgresql.org/docs/current/functions-comparison.html |
| G | OWASP: SQL Injection Prevention Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| SELECT / WHERE / ORDER BY syntax | A | ✅ |
| SQL does not guarantee row order without ORDER BY | E: "SQL does not guarantee the order of the rows within the table in any way" | ✅ |
| Inner join keeps matches only; LEFT JOIN keeps all left rows with NULLs | B | ✅ |
| count / GROUP BY | C | ✅ |
| `DELETE` without WHERE removes all rows, no confirmation | D: "DELETE will remove all rows… The system will not request confirmation" | ✅ |
| `= NULL` never matches; use IS NULL | F: "Do not write expression = NULL because NULL is not 'equal to' NULL"; tested in SQLite (0 rows) | ✅ |
| Parameterized queries prevent SQL injection | G | ✅ |
| Example query results (S. Lim books, LEFT JOIN count shows every book) | Run in SQLite with the lesson's sample data | ✅ Tested |
| SELECT/INSERT/UPDATE/DELETE "usually behind" GET/POST/PUT-PATCH/DELETE; ORMs log SQL | General practice | ℹ️ Presented as "usually" |

## Illustrative content

All data, the "Sales by book" bug (120 vs 135 books).

## Outcome

No corrections needed.
