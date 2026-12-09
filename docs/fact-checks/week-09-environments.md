# Fact check: "Development, staging and production" (Week 9, Lesson 3)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-09/environments/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Twelve-Factor: Dev/prod parity | https://12factor.net/dev-prod-parity |
| B | Twelve-Factor: Config | https://12factor.net/config |
| C | Vite: Env variables and modes | https://vite.dev/guide/env-and-mode |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Keep development, staging and production as similar as possible | A: section title | ✅ |
| Three gaps: time, personnel, tools | A | ✅ |
| Tools gap example (SQLite locally vs a different production DB) | A uses SQLite vs MySQL; lesson uses PostgreSQL | ✅ Same idea |
| Same code, different config per deploy | B: "Config varies substantially across deploys, code does not" | ✅ |
| Vite loads different settings per mode | C: `.env.[mode]` files | ✅ |
| Environment colours, anonymised data, feature flags | General practice | ℹ️ Presented as "many teams" |

## Illustrative content

The environment comparison table, the slow production search.

## Outcome

No corrections needed.
