# Fact check: "What is a software system?" (Week 1, Lesson 1)

- **Checked:** 2026-12-08
- **Method:** each source page was downloaded and read; every factual claim in the
  lesson was compared against it. Invented examples were confirmed to be labelled.
- **Lesson files:** `src/content/lessons/week-01/what-is-a-software-system/en.js` (original) and `ms.js` (Bahasa Melayu translation)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: How the web works | https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works |
| B | MDN: Client-server overview | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview |
| C | MDN: Introduction to the server side | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction |
| D | MDN: Fetch API | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API |
| E | MDN: Using the Fetch API | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch |
| F | MDN: Client-side form validation | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation |
| G | MDN Glossary: Database | https://developer.mozilla.org/en-US/docs/Glossary/Database |
| H | Chrome DevTools: Inspect network activity | https://developer.chrome.com/docs/devtools/network |
| I | Firebase: Get started with Cloud Firestore Security Rules | https://firebase.google.com/docs/firestore/security/get-started |

## Claims

| Claim in lesson | Source | Verdict | Action |
|---|---|---|---|
| Every web application has server code and a database behind the page | C: static sites return "the same hard-coded content" with no database | ⚠️ Too absolute | Changed to "In most web applications, behind that page…" (follow-up review, same day) |
| Front-end (client-side) code runs in the browser | C: "it is run inside a web browser" | ✅ Supported | none |
| Back-end receives requests, validates data, uses the database, controls access | C: server-side code handles "validating submitted data and requests, using databases…"; "restrict access to authorized users" | ✅ Supported | none |
| Database "stores data permanently" | G: "a storage system that collects organized data, making it easier to search, structure, and extend" | ⚠️ Imprecise ("permanently") | Reworded: "stores organised data so it is kept after the page is closed and can be searched and updated" |
| Servers can use outside services (e.g. email) | C: notifications "via email, SMS… or other communications services" | ✅ Supported | none |
| Browser sends an HTTP(S) request; server processes it, may read/write a database, returns a response; server can return JSON | A, B, C: request/response flow; C: server can "return data (JSON, XML, etc.)" | ✅ Supported | none |
| "The front-end **never** talks to the database directly" | I: Firestore Security Rules let apps work "without having to… write server-side authentication and authorization code" (front-end accesses the database through SDKs) | ❌ Too absolute | Changed to "does not" for the Book Shop / most web apps; added a note on the Firebase-style exception |
| Browser checks can be bypassed, so rules must be enforced outside the browser | F: "client-side validation is too easy to bypass, so malicious users can still easily send bad data through to your server"; B: URL parameters "can be changed by users and then resubmitted" | ✅ Supported | Added F as a reference |
| `fetch` with `method`, `headers: {'Content-Type': 'application/json'}`, `body: JSON.stringify(...)` | E: identical pattern | ✅ Supported | none |
| Check `response.ok`; `response.json()` is asynchronous | E: "fetch() will reject the promise on some errors, but not if the server responds with an error status like 404"; "json() is asynchronous" | ✅ Supported | none |
| Original code example ignored network failures | D: `fetch` returns a Promise; E: rejects "on some errors" | ⚠️ Incomplete example | Added `try/catch` and a paragraph explaining the two failure paths |
| DevTools Network tab "shows every request" | H: "DevTools only logs network activity while it's open" | ⚠️ Missing nuance | Tip now says to open DevTools first, then reload or repeat the action |
| Exercise: "one check removes about half of the causes" | (no source: rhetorical estimate) | ⚠️ Unsupported number | Reworded: "splits the possible causes into two groups" |
| Team roles (front-end, back-end, DevOps, QA…) | General industry practice, not from a single source | ℹ️ Generalisation | Already hedged in the lesson: "the split varies a lot between companies" |

## Illustrative content (invented, labelled in the lesson)

- The Book Shop app, the book "The Quiet Server", the out-of-stock and order-history scenarios
- `/api/cart/items`, `showError`, `updateCartCount`

## Outcome

The core concepts were accurate. **6 corrections** were made (2 too-absolute claims, 1 incomplete
code example, 3 imprecise or unsupported details), and **3 references** were added (F, H, I), with E
replacing D as the more specific fetch reference.

## Bahasa Melayu translation (`ms.js`)

- Translated from the corrected English version, so it contains the same claims, no new ones.
- Structure verified by `npm run check:content`: same sections and block types, same checkpoint
  ids and correct answers, same reference URLs in the same order.
- Reference titles stay in English because they are the real titles of the linked (English) pages.
