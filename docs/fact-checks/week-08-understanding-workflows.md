# Fact check: "Understanding workflows" (Week 8, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-08/understanding-workflows/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Mermaid: State diagrams | https://mermaid.js.org/syntax/stateDiagram.html |
| B | MDN: HTTP response status codes | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| State diagrams describe a system as a finite set of states and transitions | A: quoted definition | ✅ |
| Mermaid syntax `stateDiagram-v2`, `[*]`, `-->`, `state1 --> state2: label` | A: examples | ✅ |
| 409 Conflict for a request that conflicts with the server's current state | B | ✅ |
| Server guards transitions; failure states are often forgotten; workflow changes need data plans | General practice | ℹ️ Method |

## Illustrative content

The order and returns workflows, the stale-cancel incident.

## Outcome

No corrections needed.
