# Fact check: "Status codes and basic server concepts" (Week 4, Lesson 3)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-04/status-codes-and-servers/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: HTTP response status codes | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status |
| B | MDN: Using the Fetch API | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch |
| C | MDN: Response.ok | https://developer.mozilla.org/en-US/docs/Web/API/Response/ok |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Five classes: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error | A | ✅ |
| Meanings of 200, 201, 204, 304, 400, 401, 403, 404, 409, 429, 500, 502, 503, 504 | A: one-line definitions | ✅ |
| 201 is typical after POST | A: "typically the response sent after POST requests" | ✅ |
| 401 really means unauthenticated | A: "semantically this response means 'unauthenticated'" | ✅ |
| 404 may be used instead of 403 to hide that a resource exists | A: "instead of 403 Forbidden to hide the existence of a resource" | ✅ |
| `fetch` does not reject on 404/500 | B | ✅ |
| `response.ok` is true for 200–299 | C | ✅ |
| Server steps: routing → authentication → validation → logic/database → response, each with typical codes | General back-end practice | ℹ️ Simplified model, presented as typical |
| 204 is common after DELETE; APIs are not always consistent (200 with error body, 400 vs 422) | General practice | ℹ️ Hedged in the lesson |

## Illustrative content (invented, labelled in the lesson)

The three Book Shop bug reports and the exercise answers.

## Outcome

No corrections needed.
