// Week 2 · Lesson 3: Reading a basic architecture diagram  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-02-reading-architecture-diagrams.md

export default {
  id: 'reading-architecture-diagrams',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Learn to read the boxes-and-arrows diagrams teams use to describe a system. Use the C4 model’s ideas to find the parts, follow a user action through them, and spot what a diagram is not telling you.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'An **architecture diagram** is a picture of a software system: its main parts, the people and other systems around it, and how they connect. It is the map you were drawing in your head during the last two lessons, put on paper.',
      },
      {
        type: 'paragraph',
        text: 'There is no single official notation, but a widely used approach is the **C4 model**, created by Simon Brown. It describes a system at different "zoom levels". The two you will meet most often are:',
      },
      {
        type: 'table',
        headers: ['Diagram', 'Shows', 'Audience'],
        rows: [
          ['**System context**', 'Your system as one box, with its users and the other systems it depends on', 'Everyone, technical or not'],
          ['**Container**', 'Inside your system: the applications and data stores, and how they talk to each other', 'Developers, architects, operations and support staff'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '"Container" does not mean Docker',
        text: 'In C4, a **container** is something that must be running for the system to work: an application or a data store. A React single-page app, a Node.js API and a PostgreSQL database are all containers. The name has nothing to do with Docker containers.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Diagrams are how teams explain systems quickly: in onboarding, design reviews, incident discussions and documentation. Being able to read one lets you:',
      },
      {
        type: 'list',
        items: [
          '**Get up to speed on a new project** in minutes instead of days.',
          '**See where your work fits.** Your React app is one box; the diagram shows everything it depends on.',
          '**Ask better questions.** A diagram often reveals what nobody has written down, such as which service sends emails.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Here is a container diagram of the Book Shop, drawn as text. Each box shows a **name**, its **type and technology**, and a short **description**. Each arrow has a **label** saying what it does and how:',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Container diagram for the Book Shop (illustrative)',
        code: `                 [Person] Customer
                         │
                         │ Browses books and places orders (HTTPS)
                         ▼
┌──────────────────────── Book Shop (system boundary) ───────────────────────┐
│                                                                            │
│  ┌──────────────────────────┐        ┌────────────────────────────────┐   │
│  │ Web App                  │ ─────▶ │ API Application                │   │
│  │ [Container: React SPA]   │ Calls  │ [Container: Node.js]           │   │
│  │ Shows the catalogue,     │ JSON/  │ Handles books, carts, orders   │   │
│  │ cart and checkout        │ HTTPS  │ and business rules             │   │
│  └──────────────────────────┘        └───────────────┬────────────────┘   │
│                                                      │ Reads and writes   │
│                                                      │ (SQL)              │
│                                                      ▼                    │
│                                      ┌────────────────────────────────┐   │
│                                      │ Database                       │   │
│                                      │ [Container: PostgreSQL]        │   │
│                                      │ Books, customers, orders       │   │
│                                      └────────────────────────────────┘   │
└──────────────────────────────────────────────────┬─────────────┬──────────┘
                     Charges cards (JSON/HTTPS)    │             │  Sends emails (JSON/HTTPS)
                                                   ▼             ▼
                              [Software System]           [Software System]
                              Payment Provider            Email Service`,
      },
      {
        type: 'paragraph',
        text: 'Read any diagram in this order:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Title and key.** What does the diagram show, and what do the shapes, colours and line styles mean? C4 recommends every diagram has both.',
          '**People.** Who uses the system? Here: customers.',
          '**The boundary.** What is inside "our" system, and what belongs to someone else? The payment provider and email service are outside: another company runs them.',
          '**The boxes.** For each one: what is it, what technology, what is its job?',
          '**The arrows.** Follow one user action from start to finish, reading each label.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Arrows point one way',
        text: 'C4 recommends that every arrow is one-directional and labelled with its purpose, ideally with something more specific than "Uses". An arrow usually shows **who calls whom**: the API calls the database, not the other way round. The response travels back along the same line without its own arrow.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Real diagrams are often incomplete.** They are drawn by people, at one point in time. A missing key, unlabelled arrows or old boxes are common. Treat a diagram as a starting point and confirm with the team.',
          '**Different diagrams for different questions.** A container diagram says little about **deployment**: servers, load balancers, copies of the database. C4 suggests separate deployment diagrams for that, one per environment.',
          '**Diagrams for flows.** To explain one feature step by step, teams draw a **sequence** or **dynamic** diagram with numbered steps, like the "Add to cart" example in the previous lesson.',
          '**Drawing is a skill too.** When you join a project with no diagram, sketching one yourself and asking "is this right?" is one of the fastest ways to learn the system.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative walkthrough',
        text: 'Using the Book Shop diagram above.',
      },
      {
        type: 'paragraph',
        text: 'Your task: explain what happens when a customer **places an order**. Following the arrows:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Customer → Web App.** The customer clicks "Place order" in the React app.',
          '**Web App → API Application** (JSON/HTTPS). The app sends the order to the API.',
          '**API Application → Database** (SQL). The API checks stock and prices.',
          '**API Application → Payment Provider** (JSON/HTTPS). The API asks the provider to charge the card.',
          '**API Application → Database** (SQL). If payment succeeds, the API saves the order.',
          '**API Application → Email Service** (JSON/HTTPS). The API asks the service to send a confirmation email.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Notice that the diagram shows **which connections exist**, but not the **order** of the steps. Steps 3–6 come from knowledge of the business rules ("an order is only confirmed after payment succeeds"), not from the picture. That is a good question to confirm with the team.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'A colleague sends you this diagram of a different project, a food delivery app:',
      },
      {
        type: 'code',
        language: 'text',
        code: `[Mobile App] ───▶ [Backend] ───▶ [DB]
                      │
                      └──────▶ [Maps]

[Admin Website] ───▶ [Backend]`,
      },
    ],
    tasks: [
      'List what this diagram does tell you.',
      'List at least four things it does not tell you, which you would ask about.',
      'Which part do you think is run by another company? How sure can you be from this diagram?',
    ],
    guidance: [
      {
        type: 'paragraph',
        text: '**What it tells you:** there is a mobile app and an admin website; both call a single back-end; the back-end uses a database and something called "Maps".',
      },
      {
        type: 'paragraph',
        text: '**Good questions to ask**, using the C4 checklist:',
      },
      {
        type: 'list',
        items: [
          'There is no title or key. What do the boxes and arrows mean?',
          'What technology is each part? (React Native? Node.js? PostgreSQL?)',
          'What does each arrow do, and over what protocol? None are labelled.',
          'Who uses each app? There are no people on the diagram.',
          'Where is the system boundary? What does this team own?',
          'How are payments handled? Is something missing?',
        ],
      },
      {
        type: 'paragraph',
        text: '**"Maps"** is probably an external service, such as a third-party maps API, but the diagram does not say. Without a boundary or a label, you cannot be sure. Ask.',
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'In the C4 model, what is a "container"?',
      options: [
        'A Docker container.',
        'An application or data store that must be running for the system to work, such as a React app or a database.',
        'A `<div>` that wraps other components.',
        'A physical server in a data centre.',
      ],
      correctIndex: 1,
      explanation:
        'C4 uses "container" for any application or data store in the system, regardless of how it is deployed. The name is unrelated to Docker.',
    },
    {
      id: 'q2',
      question: 'An arrow goes from "API Application" to "Database", labelled "Reads and writes (SQL)". What does it tell you?',
      options: [
        'The database sends data to the API whenever it changes.',
        'The API calls the database using SQL, to read and write data.',
        'The two are on the same physical server.',
        'The database is outside the system.',
      ],
      correctIndex: 1,
      explanation:
        'Arrows usually show who calls whom, and the label says what and how. The API starts the conversation; the database answers.',
    },
    {
      id: 'q3',
      question: 'Which question can a container diagram usually NOT answer?',
      options: [
        'Which applications and data stores make up the system?',
        'Which technologies are used?',
        'How many servers run the API in production, and behind which load balancer?',
        'Which parts talk to each other?',
      ],
      correctIndex: 2,
      explanation:
        'Container diagrams leave out deployment details such as servers and load balancers, because those differ between environments. C4 suggests separate deployment diagrams for that.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'The C4 model for visualising software architecture',
      source: 'C4 model',
      url: 'https://c4model.com/',
      description: 'The official site by Simon Brown: the zoom levels and supporting diagrams.',
    },
    {
      title: 'Container diagram',
      source: 'C4 model',
      url: 'https://c4model.com/diagrams/container',
      description: 'What a container diagram shows, who it is for, and what it leaves out.',
    },
    {
      title: 'Container (abstraction)',
      source: 'C4 model',
      url: 'https://c4model.com/abstractions/container',
      description: 'What counts as a container, and why it is not the same as a Docker container.',
    },
    {
      title: 'Notation',
      source: 'C4 model',
      url: 'https://c4model.com/diagrams/notation',
      description: 'Recommendations for titles, keys, element types and labelled arrows.',
    },
    {
      title: 'System context diagram',
      source: 'C4 model',
      url: 'https://c4model.com/diagrams/system-context',
      description: 'The zoomed-out view: your system, its users and the systems around it.',
    },
  ],
};
