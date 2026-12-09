// CURRICULUM: the map of the whole 12-week course
// ---------------------------------------------------------------
// Structure:  phases → weeks → lessons
//
// This file lists EVERY planned lesson (id + title), including ones whose
// content is not written yet. That way the roadmap can show the full
// journey from day one. Lesson content lives in ./lessons/.
//
// ⚠️  IDs are saved in learners' progress. Never change an existing id.
//     Titles can be edited freely.

export const phases = [
  // ───────────────────────────── PHASE 1 ─────────────────────────────
  {
    id: 'phase-1',
    number: 1,
    title: 'Understand How Systems Work',
    summary:
      'See the whole picture: what a software system is made of and how its parts depend on each other.',
    weeks: [
      {
        id: 'week-01',
        number: 1,
        title: 'Seeing the Whole System',
        summary: 'Step back from the UI and identify the main parts behind every web application.',
        objectives: [
          'Describe a software system as a set of connected parts, not just a user interface.',
          'Explain the different responsibilities of the front-end and the back-end.',
          'Explain what a server is and what it does when a request arrives.',
        ],
        lessons: [
          { id: 'what-is-a-software-system', title: 'What is a software system?' },
          { id: 'frontend-vs-backend', title: 'Front-End vs Back-End' },
          { id: 'what-is-a-server', title: 'What is a server?' },
        ],
        reflectionPrompts: [
          'Think of a feature you built recently. Which parts of the system did it depend on beyond your UI code?',
          'What was the most surprising idea this week, and why?',
        ],
      },
      {
        id: 'week-02',
        number: 2,
        title: 'Data, Communication & Architecture',
        summary:
          'Learn where data lives, how the parts of a system talk to each other, and how to read an architecture diagram.',
        objectives: [
          'Explain what a database is and why applications need one.',
          'Describe how the front-end, server and database communicate.',
          'Read a simple architecture diagram and explain the flow of a user action.',
        ],
        lessons: [
          { id: 'what-is-a-database', title: 'What is a database?' },
          { id: 'how-components-communicate', title: 'How system components communicate' },
          { id: 'reading-architecture-diagrams', title: 'Reading a basic architecture diagram' },
        ],
        reflectionPrompts: [
          'Draw the architecture of an application you work on, as best you can. Which parts are you unsure about?',
          'Which questions could you now ask your back-end colleagues that you could not ask before?',
        ],
      },
    ],
  },

  // ───────────────────────────── PHASE 2 ─────────────────────────────
  {
    id: 'phase-2',
    number: 2,
    title: 'API & Server',
    summary:
      'Understand the language the front-end and back-end use to talk: HTTP, APIs, requests and responses.',
    weeks: [
      {
        id: 'week-03',
        number: 3,
        title: 'How the Web Talks',
        summary: 'Learn the protocol behind every request your front-end makes.',
        objectives: [
          'Explain what HTTP and HTTPS are and why HTTPS matters.',
          'Explain what an API is and what an API endpoint is.',
          'Describe the parts of an HTTP request and response.',
        ],
        lessons: [
          { id: 'http-and-https', title: 'HTTP and HTTPS' },
          { id: 'api-fundamentals', title: 'API fundamentals' },
          { id: 'request-and-response', title: 'Request and Response' },
        ],
        reflectionPrompts: [
          'Open the Network tab on a site you use daily. What did you notice about the requests it makes?',
          'How would you now explain an API to a non-technical colleague?',
        ],
      },
      {
        id: 'week-04',
        number: 4,
        title: 'Speaking HTTP Fluently',
        summary: 'Read and reason about real API calls: methods, data formats, headers and status codes.',
        objectives: [
          'Choose the right HTTP method for an action and explain why.',
          'Read JSON, headers and parameters in a real request.',
          'Use status codes to decide where a problem is likely to be.',
        ],
        lessons: [
          { id: 'http-methods', title: 'HTTP methods' },
          { id: 'json-headers-parameters', title: 'JSON, headers and parameters' },
          { id: 'status-codes-and-servers', title: 'Status codes and basic server concepts' },
        ],
        reflectionPrompts: [
          'Think of an error you saw in a project. Which status code was it, and what did it tell you?',
          'Which part of HTTP still feels unclear to you?',
        ],
      },
    ],
  },

  // ───────────────────────────── PHASE 3 ─────────────────────────────
  {
    id: 'phase-3',
    number: 3,
    title: 'Database & System Flow',
    summary:
      'Understand how data is stored and related, and follow it all the way from a click to the database and back.',
    weeks: [
      {
        id: 'week-05',
        number: 5,
        title: 'Thinking in Data',
        summary: 'Learn how relational databases organise data and how to read basic SQL.',
        objectives: [
          'Explain tables, rows, columns and primary keys.',
          'Describe how tables relate to each other using foreign keys.',
          'Read and write simple SQL queries.',
        ],
        lessons: [
          { id: 'database-fundamentals', title: 'Database fundamentals' },
          { id: 'tables-and-relationships', title: 'Tables and relationships' },
          { id: 'sql-basics', title: 'SQL basics' },
        ],
        reflectionPrompts: [
          'Look at a screen you built. Which tables do you think its data comes from?',
          'How does thinking in tables change how you see front-end data?',
        ],
      },
      {
        id: 'week-06',
        number: 6,
        title: 'Following the Data',
        summary: 'Trace data through every layer of the system, from the click to the database and back.',
        objectives: [
          'Map CRUD operations to HTTP methods and SQL statements.',
          'Explain how the front-end and back-end exchange data step by step.',
          'Trace one user action through the entire system.',
        ],
        lessons: [
          { id: 'crud-end-to-end', title: 'CRUD operations end to end' },
          { id: 'frontend-backend-communication', title: 'How Front-End communicates with Back-End' },
          { id: 'tracing-data-flow', title: 'Tracing data through a system' },
        ],
        reflectionPrompts: [
          'Trace one feature in your own project from click to database. Where did you get stuck?',
          'How has your view of "front-end work" changed after Phase 3?',
        ],
      },
    ],
  },

  // ───────────────────────────── PHASE 4 ─────────────────────────────
  {
    id: 'phase-4',
    number: 4,
    title: 'User Requirements & Business Flow',
    summary: 'Understand why systems are built the way they are: requirements, business rules and workflows.',
    weeks: [
      {
        id: 'week-07',
        number: 7,
        title: 'Understanding What Users Need',
        summary: 'Learn to read requirements and recognise the business logic hidden inside them.',
        objectives: [
          'Distinguish what users ask for from what they actually need.',
          'Write clear functional requirements.',
          'Identify business logic and decide where it should live.',
        ],
        lessons: [
          { id: 'understanding-user-requirements', title: 'Understanding user requirements' },
          { id: 'functional-requirements', title: 'Functional requirements' },
          { id: 'business-logic', title: 'Business logic' },
        ],
        reflectionPrompts: [
          'Recall a requirement that was misunderstood on a project. What caused the misunderstanding?',
          'Which business rules in your current project live in the front-end? Should they?',
        ],
      },
      {
        id: 'week-08',
        number: 8,
        title: 'From Requirement to Feature',
        summary: 'Turn requirements into system behaviour, and communicate clearly while doing it.',
        objectives: [
          'Break a requirement down into front-end, back-end and data changes.',
          'Map a business workflow including its edge cases.',
          'Ask clarifying questions that prevent rework.',
        ],
        lessons: [
          { id: 'requirement-to-feature', title: 'Translating requirements into system functionality' },
          { id: 'understanding-workflows', title: 'Understanding workflows' },
          { id: 'communicating-with-users-and-team', title: 'Communicating with users and team members' },
        ],
        reflectionPrompts: [
          'Pick an upcoming task. What clarifying questions would you ask before starting?',
          'Which conversation this week would you handle differently now?',
        ],
      },
    ],
  },

  // ───────────────────────────── PHASE 5 ─────────────────────────────
  {
    id: 'phase-5',
    number: 5,
    title: 'Deployment & Troubleshooting',
    summary:
      'Understand how software gets online, how environments differ, and how to investigate when something breaks.',
    weeks: [
      {
        id: 'week-09',
        number: 9,
        title: 'Getting Software Online',
        summary: 'Learn what happens between "it works on my machine" and "it works for users".',
        objectives: [
          'Explain what hosting and deployment are.',
          'Describe how a domain name leads a browser to a server.',
          'Explain why development, staging and production environments exist.',
        ],
        lessons: [
          { id: 'hosting-and-deployment', title: 'Hosting and deployment' },
          { id: 'domains-and-dns', title: 'Domain and DNS' },
          { id: 'environments', title: 'Development, staging and production' },
        ],
        reflectionPrompts: [
          'How does code in your current project get from your laptop to users?',
          'Which part of deployment would you like to understand better?',
        ],
      },
      {
        id: 'week-10',
        number: 10,
        title: 'When Things Break',
        summary: 'Learn the tools and habits for investigating problems across the system.',
        objectives: [
          'Explain what environment variables are and why secrets do not belong in code.',
          'Read server logs to find evidence of a problem.',
          'Follow a structured debugging process instead of guessing.',
        ],
        lessons: [
          { id: 'environment-variables', title: 'Environment variables' },
          { id: 'reading-server-logs', title: 'Server logs' },
          { id: 'debugging-and-troubleshooting', title: 'Debugging and troubleshooting' },
        ],
        reflectionPrompts: [
          'Recall the last bug you fixed. How would you investigate it differently now?',
          'Which troubleshooting habit will you practise next week?',
        ],
      },
    ],
  },

  // ───────────────────────────── PHASE 6 ─────────────────────────────
  {
    id: 'phase-6',
    number: 6,
    title: 'Technical Communication & Problem Solving',
    summary: 'Bring it all together: investigate problems methodically and communicate findings clearly.',
    weeks: [
      {
        id: 'week-11',
        number: 11,
        title: 'Investigating Like an Engineer',
        summary: 'Move from fixing symptoms to finding and explaining root causes.',
        objectives: [
          'Run a structured technical investigation.',
          'Separate symptoms from root causes.',
          'Choose a problem-solving approach that fits the problem.',
        ],
        lessons: [
          { id: 'technical-investigation', title: 'Technical investigation' },
          { id: 'root-cause-analysis', title: 'Root cause analysis' },
          { id: 'problem-solving-approaches', title: 'Problem-solving approaches' },
        ],
        reflectionPrompts: [
          'Think of a recurring problem in a project. What might its root cause be?',
          'Which investigation step do you tend to skip?',
        ],
      },
      {
        id: 'week-12',
        number: 12,
        title: 'Communicating & Final Assessment',
        summary:
          'Explain technical issues clearly, document what you find, and test your whole-system understanding.',
        objectives: [
          'Explain a technical issue clearly to technical and non-technical audiences.',
          'Ask precise technical questions and document findings so others can act on them.',
          'Demonstrate end-to-end system understanding in a final assessment.',
        ],
        lessons: [
          { id: 'explaining-technical-issues', title: 'Explaining issues and asking better questions' },
          { id: 'documenting-findings', title: 'Documenting technical findings' },
          { id: 'final-system-assessment', title: 'Final system understanding assessment' },
        ],
        reflectionPrompts: [
          'Compare how you see a software system now with how you saw it in Week 1.',
          'What will you keep learning next, and why?',
        ],
      },
    ],
  },
];
