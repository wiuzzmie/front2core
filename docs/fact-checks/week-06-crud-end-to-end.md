# Fact check: "CRUD operations end to end" (Week 6, Lesson 1)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-06/crud-end-to-end/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN Glossary: CRUD | https://developer.mozilla.org/en-US/docs/Glossary/CRUD |
| B | MDN: HTTP request methods | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods |
| C | MDN: HTTP response status codes | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status |
| D | PostgreSQL: Updates | https://www.postgresql.org/docs/current/tutorial-update.html |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| CRUD = Create, Read, Update, Delete, the basic functions of persistent storage | A | ✅ |
| Mapping to POST/GET/PATCH-PUT/DELETE and INSERT/SELECT/UPDATE/DELETE | B, D; Week 4–5 lessons | ✅ Presented as typical |
| 201 after create, 204 has no body | C | ✅ |
| Three ways to sync UI after a change (use response, re-read, optimistic update) | General front-end practice | ℹ️ Generalisation |
| Soft delete (`deleted_at`) is common | General practice | ℹ️ Presented as "many systems" |

## Illustrative content

The cart quantity flow, the stale-total bug, the wishlist exercise.

## Outcome

No corrections needed.
