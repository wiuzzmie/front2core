# Fact check: "What is a server?" (Week 1, Lesson 3)

- **Checked:** 2026-12-08
- **Method:** sources were read **before** writing; each claim in the draft was then compared
  against them.
- **Lesson files:** `src/content/lessons/week-01/what-is-a-server/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: What is a web server? | https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server |
| B | MDN Glossary: Server | https://developer.mozilla.org/en-US/docs/Glossary/Server |
| C | Node.js: Introduction to Node.js | https://nodejs.org/learn/getting-started/introduction-to-nodejs |
| D | Node.js: Anatomy of an HTTP Transaction | https://nodejs.org/learn/http/anatomy-of-an-http-transaction |
| E | MDN Glossary: Port | https://developer.mozilla.org/en-US/docs/Glossary/Port |
| F | MDN: How do you set up a local testing server? | https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server |
| G | Vite: Getting Started | https://vite.dev/guide/ |

Checked and **not used**: MDN Glossary "Localhost" (404). The old Node.js URL
`/en/learn/modules/anatomy-of-an-http-transaction` (404); the guide now lives at D.

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| A server offers a service to clients; "server" can mean hardware, software or both | A: "can refer to hardware or software, or both"; B: "software or hardware offering a service to a user, usually referred to as client" | ✅ |
| Hardware server: networked computer, usually powerful, in a data centre | B: "a shared computer on a network, usually powerful and housed in a data center" | ✅ |
| Software servers usually run on hardware servers | B: "A software server (often running on a hardware server)" | ✅ |
| A web server contains at minimum an HTTP server that understands URLs and HTTP | A: "At a minimum, this is an HTTP server… software that understands URLs… and HTTP" | ✅ |
| `npm run dev` starts Vite's dev server, serving the app at `http://localhost:5173` | G: "during development Vite is a server"; "index.html will be served on http://localhost:5173"; this project's `dev` script runs `vite` | ✅ |
| 404 means the server answered but found nothing at that URL | A: if the server doesn't find the document "it returns a 404 response" | ✅ |
| Request = method + URL (+ headers, body); response = status code, headers, content | D: method, URL, headers, request body; C: `statusCode`, `setHeader`, `end` | ✅ |
| One server handles many clients | C: "handle thousands of concurrent connections with a single server" | ✅ |
| Hello World server code | C: official example (ESM version), unchanged except added comments | ✅ |
| The request handler is called for every request | D: "called once for every HTTP request… so it's called the request handler" | ✅ |
| `127.0.0.1` / `localhost` = your own computer | F: an address starting with `localhost:` or `http://127.0.0.1` means "the loaded file is on your local hard drive" | ✅ |
| A port is a numbered communication endpoint; HTTP default 80, HTTPS 443 | E: "a port is a communication endpoint. Ports are designated by numbers… HTTP is 80… HTTPS is 443" | ✅ |
| Several servers on one machine, each on its own port | E (ports as endpoints) + F (examples of servers on ports 9999 and 3000) | ✅ Inferred from sources |
| Static server sends files as-is; dynamic = static + application server + usually a database | A: "sends its hosted files as-is"; "a static web server plus extra software, most commonly an application server and a database" | ✅ |
| Most developers use a server framework; few build servers from scratch | A: "you will probably want to use a server framework"; "Only a relatively small number of developers should need to develop a server completely from scratch" | ✅ |
| Servers run on hosting that stays connected to the internet | A: dedicated web server "is always connected to the Internet"; "finding a good hosting provider" | ✅ |
| Several servers per app; dev + local back-end side by side | General practice, presented as typical | ℹ️ Generalisation |

## Illustrative content (invented, labelled in the lesson)

The Book Shop routes (`/logo.png`, `/api/books/42`, `/api/books/9999`), the `localhost` production bug
scenario, and the "server is down" message.

## Outcome

No corrections needed after the check. BM translation made from the English; structure verified by
`npm run check:content`.
