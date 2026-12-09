// Week 1 · Lesson 3: What is a server?  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-01-what-is-a-server.md

export default {
  id: 'what-is-a-server',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Learn what people mean by "the server": a machine, a program, or both. Then see how a server program waits for requests and answers them, using a real Node.js example and the dev server you already run every day.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **server** is something that offers a service to other programs, called **clients**. Your browser is a client. MDN points out that the word can mean two different things, and often both at once:',
      },
      {
        type: 'table',
        headers: ['Meaning', 'What it is', 'Example'],
        rows: [
          ['**Hardware server**', 'A computer connected to a network, usually powerful and kept in a data centre', 'The machine the Book Shop is hosted on'],
          ['**Software server**', 'A program that waits for requests from clients and answers them', 'The Book Shop’s back-end program, or a web server program that sends files'],
        ],
      },
      {
        type: 'paragraph',
        text: 'A software server usually runs on a hardware server. When a colleague says "the server", it could mean the machine, the program, or the whole back-end. If it matters, ask which one.',
      },
      {
        type: 'paragraph',
        text: 'For websites, the program is a **web server**. At minimum it contains an **HTTP server**: software that understands URLs and HTTP, the protocol your browser uses to request pages and data.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'You already run a server',
        text: 'When you run `npm run dev` in a Vite project, Vite starts a **dev server** on your own computer and serves your app at `http://localhost:5173`. Your browser is the client; Vite is the server. The same idea, much smaller.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Almost every line of front-end code that loads data ends in a request to a server. Understanding what happens on the other side helps you:',
      },
      {
        type: 'list',
        items: [
          '**Read errors correctly.** A `404 Not Found` means the server answered but found nothing at that URL. That is very different from "the server is down", where no answer arrives at all.',
          '**Ask precise questions.** "Is the API server running in staging?" is clearer than "the server is broken".',
          '**Avoid "works on my machine" bugs.** Your local server and the real one are different programs on different machines, with different data and settings.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'A server program follows the same basic loop, whatever language it is written in:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Start and listen', detail: 'The program starts and waits on a port, a numbered "door" on the machine' },
          { label: 'Receive a request', detail: 'A client sends a request: a method (such as GET) and a URL, plus headers and sometimes a body' },
          { label: 'Decide', detail: 'The program looks at the method and URL and decides what to do: send a file, read data, or refuse' },
          { label: 'Respond', detail: 'It sends back a response: a status code (such as 200 or 404), headers and content' },
          { label: 'Wait again', detail: 'It goes back to waiting. One server answers many clients' },
        ],
        caption: 'The request–response loop that every web server runs.',
      },
      {
        type: 'paragraph',
        text: 'Here is a complete server written with Node.js. It is the "Hello World" example from the official Node.js documentation:',
      },
      {
        type: 'code',
        language: 'js',
        caption: 'server.mjs: a real, minimal HTTP server (from the Node.js docs). Run it with: node server.mjs',
        code: `import { createServer } from 'node:http';

const hostname = '127.0.0.1';
const port = 3000;

// This function runs once for EVERY request the server receives.
const server = createServer((req, res) => {
  res.statusCode = 200;                          // 200 = success
  res.setHeader('Content-Type', 'text/plain');   // tell the client what we are sending
  res.end('Hello World');                        // send the content and finish
});

// Start listening for requests on 127.0.0.1, port 3000
server.listen(port, hostname, () => {
  console.log(\`Server running at http://\${hostname}:\${port}/\`);
});`,
      },
      {
        type: 'list',
        items: [
          '`createServer` creates the server. The function you pass in is the **request handler**: Node.js calls it for every request.',
          '`req` (the request) holds what the client asked for, such as `req.method` and `req.url`.',
          '`res` (the response) is how the server answers: a status code, headers, then the content.',
          '`listen` starts the server on a port. `127.0.0.1` is the address of **your own computer**, also known as `localhost`.',
        ],
      },
      {
        type: 'paragraph',
        text: 'A **port** is a numbered communication endpoint on a machine. One computer can run several servers at once, each listening on its own port: your Vite dev server on 5173 and this Node.js server on 3000. By default, websites use port **80** for HTTP and **443** for HTTPS, which is why you rarely see a port number in real web addresses.',
      },
      {
        type: 'heading',
        text: 'Static and dynamic servers',
      },
      {
        type: 'table',
        headers: ['', 'Static', 'Dynamic'],
        rows: [
          ['**What it sends**', 'Stored files, exactly as they are', 'Content built for each request'],
          ['**Made of**', 'A computer + an HTTP server', 'A static setup + an **application server**, usually with a **database**'],
          ['**Book Shop example**', 'The logo image, CSS and JavaScript files', 'Book 42’s details, read from the database'],
        ],
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'In real projects, you will rarely write a server from scratch like the example above. Teams usually build on a **server framework**, which handles common tasks such as routing requests to the right code. MDN notes that only a small number of developers need to build a server completely from scratch.',
      },
      {
        type: 'list',
        items: [
          '**Servers run on hosting.** The program runs on machines provided by a hosting provider that stay connected to the internet. You will cover hosting and deployment in Phase 5.',
          '**One app often has several servers.** The Book Shop might have a static server for its front-end files and a separate API server for data.',
          '**Your laptop runs servers too.** In development you often run the front-end dev server and a local back-end server side by side, on different ports.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'This situation is invented, but it is a very common real-world mistake.',
      },
      {
        type: 'paragraph',
        text: 'A developer builds the Book Shop catalogue. On their laptop everything works. After release, customers see an empty catalogue and an error. The front-end code contains:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('http://localhost:3000/api/books');`,
      },
      {
        type: 'paragraph',
        text: '`localhost` always means **"this computer"**. On the developer’s laptop, an API server really was running on port 3000, so it worked. On a customer’s phone, `localhost` means **the customer’s phone**, where no Book Shop server is running, so the request fails.',
      },
      {
        type: 'paragraph',
        text: 'The fix is to use the real API address in production. Projects usually do this with a setting that differs between environments, which you will learn about in Phase 5. The lesson for now: **a URL points to a specific server, and "localhost" is a different machine for every user.**',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop server receives these four requests:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '`GET /logo.png`: the logo image file, which is stored on the server',
          '`GET /api/books/42`: book 42 exists in the database',
          '`GET /api/books/9999`: there is no book 9999',
          'A colleague messages you: "The server is down!"',
        ],
      },
    ],
    tasks: [
      'For requests 1–3: is this static or dynamic content, and roughly what will the server send back?',
      'For message 4: write two questions that would help you understand what is actually happening.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Static.** The server finds the stored file and sends it as it is, with a success status (200).',
          '**Dynamic.** The application reads book 42 from the database and sends it, usually as JSON, with a success status (200).',
          '**Dynamic, but nothing found.** The server still answers, with `404 Not Found`. The server is working; the book simply does not exist.',
        ],
      },
      {
        type: 'paragraph',
        text: '**For message 4**, good questions include: **Which server?** (the website, the API, the database?) **In which environment?** (your laptop, staging, production?) **What exactly did you see?** (no response at all, a 404, a 500 error?) **Since when, and for everyone or only some users?** "Down" often turns out to be something narrower.',
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'A colleague says "the server". What could they mean?',
      options: [
        'Only a physical computer in a data centre.',
        'Only a program that answers requests.',
        'A machine, a program that answers requests, or both together.',
        'The database.',
      ],
      correctIndex: 2,
      explanation:
        '"Server" can mean the hardware, the software, or both. Software servers usually run on hardware servers. A database is a different part of the system, although it may run on a server too.',
    },
    {
      id: 'q2',
      question: 'The front-end calls `fetch(\'/api/books/9999\')` and gets `404 Not Found`. What does this tell you?',
      options: [
        'The server is down.',
        'The server answered, but there is nothing at that URL.',
        'The user’s internet connection failed.',
        'The front-end code has a syntax error.',
      ],
      correctIndex: 1,
      explanation:
        'A 404 is an answer from the server, so the server is running and reachable. It means the requested resource was not found. If the server were down or the connection failed, no response would arrive at all.',
    },
    {
      id: 'q3',
      question:
        'Your front-end calls `http://localhost:3000/api/books`. It works on your laptop but fails for real users. Why?',
      options: [
        'Port 3000 is blocked on the internet.',
        '`localhost` means the user’s own device, where no Book Shop API server is running.',
        'Users need to log in first.',
        'The browser does not support `fetch`.',
      ],
      correctIndex: 1,
      explanation:
        '`localhost` (127.0.0.1) always refers to the computer the code is running on. In the browser, that is the user’s device. Your API server was running on your laptop, not on theirs.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'What is a web server?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server',
      description: 'Hardware vs software servers, how a web server answers requests, and static vs dynamic content.',
    },
    {
      title: 'Server (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Server',
      description: 'A short definition of hardware and software servers.',
    },
    {
      title: 'Introduction to Node.js',
      source: 'Node.js',
      url: 'https://nodejs.org/learn/getting-started/introduction-to-nodejs',
      description: 'The source of the Hello World server example, explained line by line.',
    },
    {
      title: 'Anatomy of an HTTP Transaction',
      source: 'Node.js',
      url: 'https://nodejs.org/learn/http/anatomy-of-an-http-transaction',
      description: 'A deeper look at how a Node.js server reads requests and writes responses.',
    },
    {
      title: 'Port (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Port',
      description: 'What a port is, and the default ports for HTTP (80) and HTTPS (443).',
    },
    {
      title: 'How do you set up a local testing server?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server',
      description: 'Running a server on your own computer, and what `localhost` / `127.0.0.1` addresses mean.',
    },
    {
      title: 'Getting Started',
      source: 'Vite',
      url: 'https://vite.dev/guide/',
      description: 'How Vite works as a dev server during development.',
    },
  ],
};
