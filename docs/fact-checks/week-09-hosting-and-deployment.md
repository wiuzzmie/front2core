# Fact check: "Hosting and deployment" (Week 9, Lesson 1)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-09/hosting-and-deployment/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | Vite: Deploying a static site | https://vite.dev/guide/static-deploy |
| B | Vite: Shared options (`appType`) | https://vite.dev/config/shared-options |
| C | Vite: Building for production | https://vite.dev/guide/build |
| D | MDN: What is a web server? | https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server |
| E | Twelve-Factor: Build, release, run | https://12factor.net/build-release-run |
| F | MDN Glossary: CDN | https://developer.mozilla.org/en-US/docs/Glossary/CDN |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| `npm run build` outputs to `dist` by default; `npm run preview` tests the build locally (not a production server) | A | ✅ |
| Static server sends files as-is; dynamic adds software that builds responses | D | ✅ |
| Hosts need a rewrite to `index.html` for SPA routes | A: Firebase example rewrites `**` → `/index.html` | ✅ |
| Vite's dev server already does SPA fallback | B: `appType: 'spa'` (default) "use SPA fallback" | ✅ |
| Releases have unique IDs; rollback to a previous release | E: "Every release should always have a unique release ID… roll back" | ✅ |
| Built assets have hashed names | C: "generated hashed assets (JS, CSS…)" | ✅ |
| CDN = servers in many locations serving copies close to users | F | ✅ |
| CI/CD, preview deployments, index.html cache rules | General practice | ℹ️ Generalisation |
| `/lessons/http-methods` is a client-side route | This app's `src/App.jsx` (`lessons/:lessonId`) | ✅ |

## Illustrative content

The Book Shop launch 404, the blank-page exercise.

## Outcome

No corrections needed.
