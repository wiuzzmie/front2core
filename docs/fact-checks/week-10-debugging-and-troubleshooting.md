# Fact check: "Debugging and troubleshooting" (Week 10, Lesson 3)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-10/debugging-and-troubleshooting/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Chrome DevTools: Debug JavaScript | https://developer.chrome.com/docs/devtools/javascript |
| B | Git: git-bisect | https://git-scm.com/docs/git-bisect |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| A breakpoint pauses code and lets you examine all values at that moment; often faster than console.log | A: "breakpoints can get it done faster. A breakpoint lets you pause your code… and examine all values" | ✅ |
| `git bisect` uses binary search to find the commit that introduced a bug | B: "Use binary search to find the commit that introduced a bug" | ✅ |
| `Number(null)` is 0, `parseFloat(null)` is NaN | Run in Node | ✅ Tested |
| Reproduce → evidence → hypothesis → test one change → fix and confirm | General debugging method | ℹ️ Method |

## Illustrative content

The NaN price bug, the empty order history exercise.

## Outcome

No corrections needed. The example deliberately shows a wrong hypothesis being rejected.
