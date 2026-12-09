# Content guide

This folder holds **all learning content** for Front2Core. It contains data, not
UI code: you can write or edit a lesson without knowing React.

```
content/
├── curriculum.js     # the map: 6 phases → 12 weeks → lesson IDs and titles
├── caseStudy.js      # the fictional "Book Shop" app used across all lessons
├── index.js          # helper functions the UI uses to read content
├── validateContent.js# checks the content follows the rules below
└── lessons/
    ├── index.js      # registry: lists every lesson that exists
    └── week-01/
        └── what-is-a-software-system/
            ├── en.js # English (the original, required)
            └── ms.js # Bahasa Melayu (translation, optional)
```

Run `npm run check:content` after editing content. It reports missing sections,
broken references and duplicate IDs.

---

## How the pieces connect

1. `curriculum.js` lists **every planned lesson** (id and title), even lessons
   that are not written yet. That lets the roadmap show the full 12 weeks from day one.
2. A lesson's **content** lives in its own folder under `lessons/week-XX/`,
   with one file per language.
3. `lessons/index.js` **registers** each lesson (both language files). A lesson listed in the
   curriculum but not registered is shown as "Coming soon".

## Golden rule: IDs never change

Lesson, week and phase `id`s are saved in learners' progress data. Renaming an ID
after release would silently erase that learner's progress for the lesson.
Change the `title` freely, **never the `id`**.

---

## Two languages (English + Bahasa Melayu)

- Curriculum text is written as `{ en: '…', ms: '…' }` (lists: `{ en: [...], ms: [...] }`).
- Each lesson has `en.js` (written first, fact-checked) and `ms.js` (translated from it).
- **The structure must be identical** in both files: same sections, same block types in the
  same order, same number of list items, same checkpoint `id`s and `correctIndex`, same
  reference URLs. Progress is saved by question id and answer position, so a mismatch would
  mark a learner's answer wrong in one language. `npm run check:content` enforces this.
- If `ms.js` does not exist yet, the app shows the English version with a notice.

**Bahasa Melayu style**

- Address the learner as **"anda"**. Friendly, clear, not overly formal.
- Keep common technical terms in English (API, server, database, request, response,
  front-end, component, deploy…). That is what learners see at work and in documentation.
  When a Malay term helps, give it once: "sistem perisian (software system)".
- Code stays the same; translate only code **comments** and user-facing messages.
- Reference titles stay in English (they are the real page titles); translate descriptions.

## Lesson file shape

Every lesson follows the same 8-part structure:

| # | Field | Purpose |
|---|---|---|
| 1 | `sections.whatIsIt` | Plain-language definition |
| 2 | `sections.whyItMatters` | Why a front-end developer should care |
| 3 | `sections.howItWorks` | The mechanism, step by step |
| 4 | `sections.inRealProjects` | How it shows up in real teams and codebases |
| 5 | `sections.example` | A concrete, worked example |
| 6 | `exercise` | A scenario the learner works through |
| 7 | `checkpoint` | Questions that test understanding, not memorisation |
| 8 | `references` | Official documentation links (verified) |

```js
export default {
  id: 'what-is-a-server',      // must match the id in curriculum.js
  status: 'draft',             // 'draft' | 'published'
  estimatedMinutes: 20,
  summary: 'One sentence describing what the learner will understand.',

  sections: {
    whatIsIt: [ /* blocks */ ],
    whyItMatters: [ /* blocks */ ],
    howItWorks: [ /* blocks */ ],
    inRealProjects: [ /* blocks */ ],
    example: [ /* blocks */ ],
  },

  exercise: {
    scenario: [ /* blocks */ ],
    tasks: ['Question or task 1', 'Question or task 2'],
    guidance: [ /* blocks, revealed after the learner has tried */ ],
  },

  checkpoint: [
    {
      id: 'q1',                       // unique within this lesson
      question: '…',
      options: ['…', '…', '…', '…'],
      correctIndex: 1,                // position in options, starting at 0
      explanation: 'Why the answer is right, and why the others are not.',
    },
  ],

  references: [
    { title: '…', source: 'MDN', url: 'https://…', description: '…' },
  ],
};
```

## Content blocks

Sections are **arrays of blocks**. Each block has a `type`:

| type | Fields | Use for |
|---|---|---|
| `paragraph` | `text` | Normal text |
| `heading` | `text` | A small sub-heading inside a section |
| `list` | `items`, `ordered?` | Bullet or numbered lists |
| `table` | `headers`, `rows` | Comparisons |
| `code` | `language`, `code`, `caption?` | Code samples |
| `flow` | `steps: [{ label, detail? }]`, `caption?` | Simple left-to-right system flow diagrams |
| `callout` | `variant`, `title?`, `text` | Highlighted notes (see below) |

Callout variants:

- `note`: extra context
- `tip`: practical advice
- `warning`: common mistakes
- `illustrative`: **marks invented examples** so learners can tell them apart from verified facts

**Inline formatting** inside any `text`, list item or table cell:
`**bold**` and `` `code` ``. Nothing else, which keeps content simple and safe.

---

## Writing standards

- Write for a junior front-end developer. Define each new term the first time it appears.
- Prefer one concrete example over three abstract sentences.
- Connect to what front-end developers already know (React, `fetch`, DevTools).
- Use the **Book Shop** case study (`caseStudy.js`) for examples so the lessons
  build one connected picture.
- Never invent technical facts or links. Every reference URL must be opened and
  checked before it is added.
- **Fact-check every lesson** before it is published: read the sources, compare each
  claim, and record the result in `docs/fact-checks/<week>-<lesson-id>.md`
  (see the Week 1 example for the format).
- Label invented scenarios, URLs and code with an `illustrative` callout.
- Checkpoint questions should require *reasoning*, and every explanation should
  say why the wrong options are wrong.
