# Fact check: "Environment variables" (Week 10, Lesson 1)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-10/environment-variables/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Vite: Env variables and modes | https://vite.dev/guide/env-and-mode |
| B | Twelve-Factor: Config | https://12factor.net/config |
| C | GitHub Docs: Secret scanning | https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| Only `VITE_`-prefixed variables are exposed to client code via `import.meta.env` | A: "Variables prefixed with VITE_ will be exposed in client-side source code" | ✅ |
| `VITE_*` must not contain secrets such as API keys; values are bundled at build time | A: "VITE_* variables should not contain sensitive information such as API keys… bundled into your source code at build time" | ✅ |
| `import.meta.env` values are statically replaced at build time, so changing them needs a rebuild | A: "statically replaced at build time" | ✅ |
| `.env.local` is ignored by git | A: ".env.local # loaded in all cases, ignored by git"; this repo's `.gitignore` lists `.env.local` | ✅ |
| Strict separation of config from code; the open-source litmus test | B | ✅ |
| Secret scanning searches the whole Git history | C: "scans your entire Git history on all branches" | ✅ |
| Node.js reads env vars via `process.env` | Checked in Node (`typeof process.env.PATH` → string) | ✅ Tested |
| Rotate leaked keys; fail fast on missing variables | General security practice | ℹ️ Generalisation |

## Illustrative content

The `.env` values (`sk_test_123` is fake), the `undefined` API URL bug.

## Outcome

No corrections needed.
