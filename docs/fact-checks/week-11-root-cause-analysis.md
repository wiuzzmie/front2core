# Fact check: "Root cause analysis" (Week 11, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-11/root-cause-analysis/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Atlassian Team Playbook: 5 Whys | https://www.atlassian.com/team-playbook/plays/5-whys |
| B | Google SRE Book: Postmortem Culture | https://sre.google/sre-book/postmortem-culture/ |
| C | Atlassian: Incident postmortems | https://www.atlassian.com/incident-management/postmortem |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| 5 Whys: one problem statement, ask "why" five times to find the root cause | A: "Select one problem statement. Ask 'why' five times to determine the root cause." | ✅ |
| Blameless = focus on contributing causes, assume good intentions | B: "must focus on identifying the contributing causes… assumes that everyone involved… had good intentions" | ✅ |
| Postmortems are learning, not punishment | B: "Writing a postmortem is not punishment" | ✅ |
| A postmortem includes timeline, root cause, impact, action items | C: "timeline, root cause, impact, metrics, and action items" | ✅ |
| Symptom / immediate cause / root cause distinction; owned action items | General practice | ℹ️ Generalisation |
| `parseFloat(null)` is NaN | Tested in Week 10 | ✅ |

## Illustrative content

The NaN chain, the double-order incident, the blank-page exercise.

## Outcome

No corrections needed.
