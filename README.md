# Front2Core

**From Front-End Dev to System-Aware Developer.**

Front2Core is a 12-week guided learning platform that helps Front-End Developers
understand how complete software systems work beyond the user interface: APIs,
servers, databases, business logic, deployment and troubleshooting.

The goal is not to become a Full-Stack Developer in 12 weeks. The goal is
**system awareness**: understanding how the parts fit together, investigating
issues confidently and communicating them clearly.

## Curriculum

| Phase | Weeks | Focus |
|---|---|---|
| 1 | 1–2 | Understand How Systems Work |
| 2 | 3–4 | API & Server |
| 3 | 5–6 | Database & System Flow |
| 4 | 7–8 | User Requirements & Business Flow |
| 5 | 9–10 | Deployment & Troubleshooting |
| 6 | 11–12 | Technical Communication & Problem Solving |

## Tech stack

- [React](https://react.dev/) for the UI
- [Vite](https://vite.dev/) for the dev server and build
- Plain CSS with design tokens (CSS variables) and CSS Modules
- No back-end yet: content ships with the app and progress is saved in `localStorage`
- Bilingual: English and Bahasa Melayu, switchable at any time (EN | BM in the top bar)

## Getting started

Requires Node.js 20+.

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
npm run build    # create a production build in dist/
npm run preview  # preview the production build locally
npm run lint     # check the code for common mistakes
npm run check:content  # check lessons follow the content rules
npm test         # run the unit tests (Vitest)
```

## Project structure

```
src/
├── main.jsx            # entry point: renders <App />
├── App.jsx             # router + progress provider + URL map
├── pages/              # one component per screen (Dashboard, Roadmap, Week, Lesson, Progress, 404)
├── components/
│   ├── layout/         # AppLayout, TopNav
│   ├── lesson/         # ContentBlocks, CodeBlock, InlineText, LessonList
│   ├── practice/       # Checkpoint, ScenarioExercise, ReflectionForm
│   └── ui/             # ProgressBar, StatusIcon
├── content/            # curriculum + lesson data (see content/README.md)
├── progress/           # learner progress: storage, context, useProgress hook
├── i18n/               # English / Bahasa Melayu: language switcher, UI text
├── utils/              # pure helper functions (+ tests)
└── styles/
    ├── tokens.css      # design tokens: colours, spacing, fonts
    └── global.css      # reset + base typography
```

## Development stages

- [x] **Stage 0**: Project setup
- [x] **Stage 1**: Content model and curriculum data
- [x] **Stage 2**: Layout and routing
- [x] **Stage 3**: Lesson page (vertical slice)
- [x] **Stage 4**: Learning progress
- [x] **Stage 5**: Exercises, checkpoints and reflections
- [ ] **Stage 6**: Phase 1 content
- [ ] **Stage 7**: Polish and deploy

## Content principles

Every lesson follows the same 8-part structure: *What is it? · Why it matters ·
How it works · In real projects · Example · Exercise · Checkpoint · References*.

Technical facts are backed by official documentation (MDN, react.dev, nodejs.org,
postgresql.org). Fictional scenarios are clearly labelled as illustrative examples.
