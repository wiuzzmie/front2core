# Fact check: "Server logs" (Week 10, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-10/reading-server-logs/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Twelve-Factor: Logs | https://12factor.net/logs |
| B | OWASP: Logging Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html |
| C | MDN: console | https://developer.mozilla.org/en-US/docs/Web/API/console |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Logs are time-ordered event streams; apps write to stdout and the platform collects them | A | ✅ |
| Logs should record when, where, who and what | B: "must record 'when, where, who and what' for each event" | ✅ |
| Do not log passwords, access tokens, session IDs, sensitive personal data | B: "should usually not be recorded directly in the logs" list | ✅ |
| `console.error` logs at the error level | C | ✅ |
| Level names DEBUG/INFO/WARN/ERROR; request IDs; structured JSON logs; error-tracking tools | Common logging practice | ℹ️ Generalisation |
| 14:00 at UTC+8 = 06:00 UTC | Arithmetic | ✅ |

## Illustrative content

All log lines, the payment-provider outage, the exercise lines.

## Outcome

One change while writing: a PostgreSQL error message in the exercise was replaced with an app-style message, because the exact database text could not be verified locally.
