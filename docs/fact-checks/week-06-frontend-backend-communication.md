# Fact check: "How Front-End communicates with Back-End" (Week 6, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-06/frontend-backend-communication/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: Using the Fetch API | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch |
| B | MDN: Same-origin policy | https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy |
| C | MDN: CORS | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS |
| D | MDN: Using HTTP cookies | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies |
| E | Vite: Server options | https://vite.dev/config/server-options |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Credentials (cookies) are sent only to same-origin by default; `include` sends them cross-origin | A: "By default, credentials are only included in same-origin requests… include: always include credentials, even cross-origin" | ✅ |
| Server must allow cross-origin credentials | C: `Access-Control-Allow-Credentials` | ✅ |
| Origin = protocol + host + port | B: "the protocol, port (if specified), and host are the same" | ✅ |
| fetch follows the same-origin policy unless CORS headers allow it | C | ✅ |
| CORS failure details are hidden from JavaScript; see the console | C: "specifics about the error are not available to JavaScript" | ✅ |
| Session cookie set after sign-in and sent back automatically | D: sign-in example with session ID cookie | ✅ |
| Vite `server.proxy` forwards matching paths to a target | E | ✅ |
| Cookie vs token "typical for" row; apiClient modules; data-fetching libraries | General practice | ℹ️ Presented as typical |

## Illustrative content

The React snippet, the production CORS bug, the "My orders" exercise.

## Outcome

One change while writing: an exact Chrome console message was replaced with a description, because it was not taken from a source.
