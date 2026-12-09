# Fact check: "Front-End vs Back-End" (Week 1, Lesson 2)

- **Checked:** 2026-12-08
- **Method:** sources were read **before** writing; each claim in the draft was then compared
  against them. Two claims were corrected before the BM translation was made.
- **Lesson files:** `src/content/lessons/week-01/frontend-vs-backend/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: What is JavaScript? (section "Server-side versus client-side code") | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript |
| B | MDN: Introduction to the server side | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction |
| C | Node.js: Differences between Node.js and the Browser | https://nodejs.org/learn/getting-started/differences-between-nodejs-and-the-browser |
| D | Node.js: Introduction to Node.js | https://nodejs.org/learn/getting-started/introduction-to-nodejs |
| E | MDN: Client-side form validation | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation |
| F | MDN Glossary: Server | https://developer.mozilla.org/en-US/docs/Glossary/Server |
| G | React: Server Components | https://react.dev/reference/rsc/server-components |
| H | Chrome DevTools: Inspect network activity | https://developer.chrome.com/docs/devtools/network |

Checked and **not used** because they do not exist: MDN Glossary "Front-end" and "Back-end" (both 404).

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Front-end = client-side code, runs in the user's browser; back-end = server-side code, runs on the server | A: client-side code "is run on the user's computer… by the browser"; server-side code "is run on the server" | ✅ |
| You cannot choose the user's browser | B: "Web developers can't control what browser every user might be using"; C: same point | ✅ |
| The team chooses the server language and version | B: "the developer can choose what programming language (and specific version)"; C: "in Node.js you control the environment" | ✅ |
| Front-end: layout, interaction, form feedback; back-end: decides what to send, validates, uses databases, controls access | B: client code "improving the appearance and behavior… form validation"; server code "validating submitted data… using databases… sending the correct data"; "restrict access to authorized users" | ✅ |
| Browser code has very limited file access; server code has full OS access | B: client code "has little or no access to the underlying operating system (including limited access to the file system)"; server code "has full access to the server operating system" | ✅ |
| Server languages: PHP, Python, Ruby, C#, JavaScript (Node.js) | A, B list exactly these | ✅ (draft also said "Java", not in the sources, so it was **removed**) |
| Servers are usually computers in a data centre | F: "usually powerful and housed in a data center" | ✅ (draft said "data centre or cloud"; "cloud" not in the source, so it was **removed**) |
| Node.js runs JavaScript outside the browser; no `document` / `window` there; browser has no filesystem access like Node | C: "You don't have the document, window…"; "in the browser, we don't have… filesystem access"; D: runs V8 "outside of the browser" | ✅ |
| Server responses can be read in DevTools, so hiding a field in the UI does not protect it | H: Network panel shows requests and responses; B: server serves "only the information that a user is permitted to see" | ✅ |
| Validation must be repeated on the server because requests can skip the form | E: client-side validation "is too easy to bypass" | ✅ |
| Some React components render outside the browser (Server Components) | G: "render ahead of time… in an environment separate from your client app" | ✅ |
| Teams agree an API, full-stack developers, bug reports naming a side | General industry practice, presented as typical, not universal | ℹ️ Generalisation |

## Illustrative content (invented, labelled in the lesson)

`/api/books/42`, the `supplierPrice` field, the example JSON, the "Only X left!" ticket, the checkout responsibilities exercise.

## Outcome

2 corrections before publishing (an unsupported language in a list, and "cloud"). BM translation made
from the corrected English; structure verified by `npm run check:content`.
