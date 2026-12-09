# Fact check: "HTTP and HTTPS" (Week 3, Lesson 1)

- **Checked:** 2026-12-09 (sources re-read before this doc was written)
- **Lesson files:** `src/content/lessons/week-03/http-and-https/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: Overview of HTTP | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview |
| B | MDN Glossary: HTTPS | https://developer.mozilla.org/en-US/docs/Glossary/HTTPS |
| C | MDN Glossary: TLS | https://developer.mozilla.org/en-US/docs/Glossary/TLS |
| D | MDN: Mixed content | https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content |
| E | MDN: Secure contexts | https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts |
| F | web.dev: Why HTTPS matters | https://web.dev/articles/why-https-matters |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| HTTP is "the foundation of any data exchange on the Web" | A: same words | ✅ |
| HTTPS is HTTP over an encrypted connection, using TLS | B: "encrypted version of the HTTP protocol. It uses TLS to encrypt all communication" | ✅ |
| TLS is the successor to SSL | C: "TLS, formerly known as Secure Sockets Layer (SSL)" | ✅ |
| HTTP is stateless; cookies add sessions (shopping cart) | A: "HTTP is stateless… HTTP cookies allow the use of stateful sessions" (uses the shopping basket example) | ✅ |
| Browsers block insecure (HTTP) requests from an HTTPS page | D: browsers "block insecure requests for all other resource types"; content is "loaded via a secure channel or blocked" | ✅ |
| `http://localhost` counts as a secure context | E: table lists `http://localhost` as secure | ✅ |
| Many powerful web APIs only work in a secure context | E: secure context definition; F: features such as getUserMedia and service workers require HTTPS | ✅ |
| A blocked request makes `fetch` reject, so `catch` runs | MDN Using Fetch: fetch rejects on network-level errors | ✅ |

## Illustrative content (invented, labelled in the lesson)

The Book Shop catalogue bug, `api.bookshop.example`, the request/response examples.

## Outcome

No corrections needed.
