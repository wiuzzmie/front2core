# Fact check: "How system components communicate" (Week 2, Lesson 2)

- **Checked:** 2026-12-08
- **Method:** sources were read **before** writing; each claim in the draft was then compared
  against them.
- **Lesson files:** `src/content/lessons/week-02/how-components-communicate/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: Client-server overview | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview |
| B | MDN: Overview of HTTP | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview |
| C | MDN: Using the Fetch API | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch |
| D | MDN: How the web works | https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works |
| E | MDN: 502 Bad Gateway / 504 Gateway Timeout (read, not cited) | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/502 |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| HTTP is client–server; requests are started by the client, usually the browser; never the server | B: "requests are initiated by the recipient, usually the Web browser"; "It is never the server (though some mechanisms have been added…)" | ✅ |
| Steps of a dynamic request (browser → web server → web application → database → response → browser) | A: "Anatomy of a dynamic request", steps 1–6 | ✅ Adapted to the Book Shop |
| Web server passes dynamic requests to the web application | A: "The Web Server detects that the request is 'dynamic' and forwards it to the Web Application" | ✅ |
| Response includes a status code such as 200 or 404 | A: "200 OK for success, 404 Not Found…" | ✅ |
| Back-end may do non-database work, e.g. sending emails | A: "Doing other work… sending an email to users" | ✅ |
| Server can return JSON instead of HTML; JS front-ends fetch data and update the page | A: "Returning something other than HTML… data (JSON, XML, etc.)" | ✅ |
| fetch rejects on network errors but not on HTTP error statuses like 404; check `response.ok` | C: "will reject on some errors, such as a network error… if the server responds with an error like 404, then fetch() fulfills" | ✅ |
| Proxies between browser and server (caching, load balancing) | B: "Proxies… caching… load balancing" | ✅ |
| Client/server are roles; back-end is a client when calling other services | Follows from B's definition of client (the side sending requests) | ✅ Inferred |
| Network tab shows browser traffic only; DB traffic is in server logs | General practice | ℹ️ Generalisation |

## Corrections made before publishing

1. The exercise first said `POST /api/orders` returned **502** after the payment provider timed out.
   MDN (E) defines 502 and 504 as responses from a **gateway or proxy**. An application server
   reporting its own upstream timeout is more simply described as a **500** with a log message, so the
   scenario was changed to `500` + log line "Timed out waiting for payment provider".

## Illustrative content (invented, labelled in the lesson)

The "Add to cart" message sequence, the database outage scenario and the four customer reports.

## Outcome

1 correction (above).
