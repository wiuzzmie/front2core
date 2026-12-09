# Fact check: "JSON, headers and parameters" (Week 4, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-04/json-headers-parameters/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: Working with JSON | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON |
| B | MDN: HTTP headers | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers |
| C | MDN: What is a URL? | https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL |
| D | MDN: URLSearchParams | https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams |
| E | MDN: Content-Type | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type |
| F | MDN: Authorization | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization |
| G | GitHub Docs: Getting started with the REST API | https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| JSON is a text format based on JavaScript object syntax | A | ✅ |
| JSON needs double quotes, no trailing commas, no comments, no `undefined` | A: each rule stated | ✅ |
| `JSON.stringify` / `JSON.parse` convert between object and string | A | ✅ |
| Query parameters are `key=value` pairs after `?`, joined by `&`; each server has its own rules | C | ✅ |
| The part after `#` is never sent to the server | C: "never sent to the server with the request" | ✅ |
| Header names are case-insensitive; HTTP/2 shows them lowercase in DevTools | B | ✅ |
| Meanings of Content-Type, Accept, Authorization, Cookie/Set-Cookie, Cache-Control | B, E, F | ✅ |
| A strict server may reply 415 to the wrong Content-Type | E: "a 415 client error response may be returned" | ✅ |
| `Authorization: Bearer <token>` | G: `--header "Authorization: Bearer YOUR-TOKEN"` | ✅ |
| `URLSearchParams` output `genre=tech&q=web+%26+design` | Run in Node | ✅ Tested |
| `fetch` with a string body and no header sends `text/plain;charset=UTF-8` | Run in Node (`new Request(...).headers.get('content-type')`) | ✅ Tested |
| Tokens in URLs can leak through history and logs | General security practice | ℹ️ Generalisation |

## Illustrative content (invented, labelled in the lesson)

All requests, tokens (`abc123`, `x9y8z7`) and the cart bug.

## Outcome

No corrections needed.
