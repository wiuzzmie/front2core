# Fact check: "Business logic" (Week 7, Lesson 3)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-07/business-logic/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: Client-side form validation | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation |
| B | OWASP: Input Validation Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Client-side validation is easy to bypass; always validate on the server | A: "client-side validation is too easy to bypass… perform validation… on the server-side as well" | ✅ |
| Validation covers meaning (semantics) and values from drop-downs, not only format | B: "Validate both syntax… and semantics"; "including values submitted from drop-down menus" | ✅ |
| Never trust prices sent from the browser | Follows from A (any request data can be forged) | ✅ Derived |
| Business vs presentation vs technical logic; duplicate rules drift; config-driven thresholds | General software design practice | ℹ️ Generalisation |

## Illustrative content

All Book Shop rules, the free-delivery bug, the returns exercise.

## Outcome

One change while writing: the OWASP reference description was rewritten to match what the page says (it does not discuss client-side validation directly).
