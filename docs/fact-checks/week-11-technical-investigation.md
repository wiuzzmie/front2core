# Fact check: "Technical investigation" (Week 11, Lesson 1)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-11/technical-investigation/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Google SRE Book: Effective Troubleshooting | https://sre.google/sre-book/effective-troubleshooting/ |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Troubleshooting = iteratively hypothesise causes and test them | A: "hypothetico-deductive method… iteratively hypothesize potential causes… and try to test those hypotheses" | ✅ |
| Steps: report, triage, examine, diagnose, test/treat | A: Figure 12-1 process; pitfalls "at the Triage, Examine, and Diagnose steps" | ✅ Simplified |
| In a major outage, ignore the instinct to find the root cause; make the system work first | A: "Your first response in a major outage may be to start troubleshooting… Ignore that instinct!" | ✅ |
| "What touched it last?": systems keep working until changed; recent changes are a good start | A: section "What touched it last" | ✅ |
| Ask what, where and why | A: section 'Ask "what," "where," and "why"' | ✅ |
| Bisection: split the system in half and check each side | A: "bisection, splits the system in half…" | ✅ |
| Pitfalls: irrelevant symptoms, latching on to past causes, spurious correlations | A: "Common Pitfalls" list | ✅ |
| Negative results are useful | A: "Negative Results Are Magic" | ✅ |
| Investigation logs, a coordinator in incidents | General incident practice | ℹ️ Generalisation |

## Illustrative content

The slow book pages investigation, the iPhone login exercise.

## Outcome

No corrections needed.
