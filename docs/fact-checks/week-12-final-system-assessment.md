# Fact check: "Final system understanding assessment" (Week 12, Lesson 3)

- **Checked:** 2026-12-09
- **Lesson file:** `src/content/lessons/week-12/final-system-assessment/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | PostgreSQL: citext | https://www.postgresql.org/docs/current/citext.html |
| — | All sources from Weeks 1–11 | see the other files in this folder |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| In PostgreSQL, plain text `=` is case-sensitive; case-insensitive matching usually uses `lower()` on both sides | A: "The standard approach to doing case-insensitive matches in PostgreSQL has been to use the lower function"; tested `'save10' = 'SAVE10'` in SQLite → 0 | ✅ |
| Some databases compare case-insensitively by default | General knowledge (e.g. common MySQL collations) | ℹ️ Hedged as "some other databases" |
| 13:00 UTC+8 = 05:00 UTC | Arithmetic | ✅ |
| Status codes 201 / 422, triage first, rollback, root cause, blameless updates | Weeks 4, 9, 11, 12 fact checks | ✅ Reused |

## Illustrative content

The entire discount-code incident, its numbers, times and messages.

## Outcome

One correction while writing: the case-sensitivity explanation was narrowed to PostgreSQL, because it is not true of every database.
