# Fact check: "HTTP methods" (Week 4, Lesson 1)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-04/http-methods/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: HTTP request methods | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods |
| B | MDN Glossary: Safe (HTTP Methods) | https://developer.mozilla.org/en-US/docs/Glossary/Safe/HTTP |
| C | MDN Glossary: Idempotent | https://developer.mozilla.org/en-US/docs/Glossary/Idempotent |
| D | MDN: PUT | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PUT |
| E | MDN: PATCH | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH |
| F | MDN: HTTP response status codes | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Methods are sometimes called HTTP verbs | A: "sometimes referred to as HTTP verbs" | ✅ |
| GET reads, POST submits (often changing state), PUT replaces, PATCH partially modifies, DELETE deletes | A: one-line definitions of each | ✅ |
| GET, HEAD, OPTIONS are safe | B: same list | ✅ |
| Safe methods are idempotent; PUT and DELETE are idempotent; POST and PATCH are not guaranteed | B, C; A's table | ✅ |
| The server must implement these semantics; a GET that changes data is an API bug | B: "an application should not allow GET requests to alter its state"; C: "the spec does not mandate it" | ✅ |
| Browsers/crawlers rely on GET being safe (pre-fetching) | B: "pre-fetching without risk. Web crawlers also rely on calling safe methods" | ✅ |
| Retrying an idempotent request is safe | C: "A client can safely retry a request that uses an idempotent method" | ✅ |
| HTML forms cannot send PUT/PATCH | D, E: "Allowed in HTML forms: No" | ✅ |
| 405 Method Not Allowed exists | F | ✅ |
| `fetch` defaults to GET | Common knowledge; MDN Using Fetch examples | ✅ |

## Illustrative content (invented, labelled in the lesson)

The Book Shop endpoints, the double-charge bug report.

## Outcome

No corrections needed. The "two orders" retry example is a consequence of C's POST example ("adds several rows").
