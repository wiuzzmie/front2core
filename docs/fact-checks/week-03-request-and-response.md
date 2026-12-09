# Fact check: "Request and Response" (Week 3, Lesson 3)

- **Checked:** 2026-12-09 (sources re-read before this doc was written)
- **Lesson files:** `src/content/lessons/week-03/request-and-response/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: HTTP messages | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages |
| B | Chrome DevTools: Network features reference | https://developer.chrome.com/docs/devtools/network/reference |
| C | Chrome DevTools: Inspect network activity | https://developer.chrome.com/docs/devtools/network |
| D | MDN: Using the Fetch API | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Requests and responses share a structure: start-line, headers, empty line, optional body | A: "A start-line… An optional set of HTTP headers… An empty line… An optional body" | ✅ |
| DevTools shows Headers, Payload, Preview, Response and Timing for a request | B: Payload tab ("query string parameters and form data"), Preview tab, timing | ✅ |
| `fetch` does not reject on 404/500; check `response.ok` | D: "will reject the promise on some errors, but not if the server responds with an error status like 404" | ✅ |
| `Content-Length: 26` for the example body | Body `{"bookId":42,"quantity":1}` measured with `Buffer.byteLength` in Node = 26 bytes | ✅ (corrected from 27 while writing) |

## Illustrative content (invented, labelled in the lesson)

The cart request/response, the `qty` vs `quantity` bug, all header values.

## Outcome

One correction made while writing: `Content-Length` 27 → 26.
