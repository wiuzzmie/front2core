# Fact check: "API fundamentals" (Week 3, Lesson 2)

- **Checked:** 2026-12-09 (sources re-read before this doc was written)
- **Lesson files:** `src/content/lessons/week-03/api-fundamentals/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN Glossary: API | https://developer.mozilla.org/en-US/docs/Glossary/API |
| B | MDN: Introduction to web APIs | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction |
| C | MDN Glossary: REST | https://developer.mozilla.org/en-US/docs/Glossary/REST |
| D | GitHub Docs: Getting started with the REST API | https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| An API lets software use other software; MDN calls it a contract | A: "a simple contract (the interface) between the application offering it and other items" | ✅ |
| Browser APIs are built in; third-party APIs are fetched from the web | B: "Third-party APIs are not built into the browser by default" | ✅ |
| Many HTTP APIs are called RESTful without following every rule | C: "HTTP APIs in general are sometimes colloquially referred to as RESTful APIs" | ✅ |
| Endpoints are described with method + path; path parameters like `{id}` | D: shows method, path and path parameters | ✅ |
| Tokens go in the `Authorization` header and must be kept secret | D: "Authorization: Bearer YOUR-TOKEN"; treat tokens like passwords | ✅ |
| GitHub's API requires a `User-Agent` header | D: requests without it are rejected | ✅ (checked when the lesson was written) |
| The contract is often agreed first; docs can be out of date | General practice | ℹ️ Generalisation |

## Illustrative content (invented, labelled in the lesson)

The Book Shop endpoints, the documentation for `GET /api/books/:id` and `GET /api/orders`, prices.

## Outcome

No corrections needed.
