// Week 6 · Lesson 2: How Front-End communicates with Back-End
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-06-frontend-backend-communication.md

export default {
  id: 'frontend-backend-communication',
  estimatedMinutes: 14,
  summary:
    'The practical side of talking to an API: loading and error states, how the server knows who you are, and why CORS errors happen.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'You know the pieces: HTTP, methods, JSON, status codes. This lesson is about how a real front-end puts them together. Every API call in a UI has **three things to get right**:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**The states**: what the user sees while waiting, on success and on failure.',
          '**Identity**: how the server knows which user is calling (cookies or tokens).',
          '**Origin rules**: whether the browser allows the call at all (same-origin policy and CORS).',
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Most front-end bugs around APIs are not about the happy path. They are a spinner that never stops, an error that shows nothing, a user who is "logged out" for no reason, or a red **CORS** error in the console. Each comes from one of the three areas above.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: '1. Loading, error and success',
      },
      {
        type: 'code',
        language: 'jsx',
        code: `const [status, setStatus] = useState('loading');   // 'loading' | 'error' | 'success'
const [books, setBooks] = useState([]);

useEffect(() => {
  fetch('/api/books')
    .then((response) => {
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
      return response.json();
    })
    .then((data) => { setBooks(data); setStatus('success'); })
    .catch(() => setStatus('error'));
}, []);`,
      },
      {
        type: 'paragraph',
        text: 'Every call needs all three states designed, including the empty case (success, but zero books).',
      },
      {
        type: 'heading',
        text: '2. Who is calling? Cookies or tokens',
      },
      {
        type: 'table',
        headers: ['', 'Session cookie', 'Token in a header'],
        rows: [
          ['How it is sent', 'The browser attaches the cookie automatically', 'Your code adds `Authorization: Bearer …`'],
          ['Set by', 'The server, with `Set-Cookie` after login', 'Your code stores the token after login'],
          ['Typical for', 'Websites on the same site as their API', 'Mobile apps, third-party APIs'],
        ],
      },
      {
        type: 'paragraph',
        text: 'With `fetch`, cookies are sent by default only to the **same origin**. Sending them to another origin needs `credentials: \'include\'`, and the server must allow it.',
      },
      {
        type: 'heading',
        text: '3. Same-origin policy and CORS',
      },
      {
        type: 'paragraph',
        text: 'An **origin** is the protocol + host + port: `https://bookshop.example` and `https://api.bookshop.example` are **different** origins. By default, browser code may only read responses from its own origin. **CORS** lets a server say "I allow this other origin" using response headers such as `Access-Control-Allow-Origin`.',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'CORS is fixed on the server',
        text: 'A CORS error means the **server** did not send the right headers for your origin. The front-end cannot fix it by changing `fetch`. For security, JavaScript only learns "it failed"; the details are in the browser console.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Dev proxies avoid CORS locally.** Vite’s `server.proxy` can forward `/api` requests from `localhost:5173` to the back-end, so the browser sees one origin.',
          '**Teams centralise API code.** One `apiClient` module handles the base URL, headers, `response.ok` checks and error messages, instead of repeating it in every component.',
          '**Libraries help with states and caching.** Many teams use a data-fetching library for loading/error states, caching and refetching, but it is still `fetch` underneath.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop deployment bug, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'Locally everything works. After deploying, the site at `https://bookshop.example` calls `https://api.bookshop.example/api/books` and the console shows a CORS error: the response has no `Access-Control-Allow-Origin` header for this site.',
      },
      {
        type: 'paragraph',
        text: 'Locally, Vite’s proxy made front-end and API look like **one origin**, so CORS never applied. In production they are two origins. The fix is on the API: allow `https://bookshop.example` in its CORS settings. The front-end developer’s job is to recognise this quickly and give the back-end team the exact origin and error.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'You are building the "My orders" page, which calls `GET /api/orders`.',
      },
    ],
    tasks: [
      'List every state the page needs to design.',
      'The API returns `401`. Which state is this, and what should the user see?',
      'Are `http://localhost:5173` and `http://localhost:3000` the same origin?',
      'The console says a request was blocked by CORS. Whose change fixes it?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Loading, error, success with orders, and success with **zero** orders (an empty state).',
          'An error, but a special one: the user is not logged in. Show a login prompt, not "Something went wrong".',
          'No. The port is different, so they are different origins.',
          'The server’s. It must send CORS headers allowing your origin. Locally, a dev proxy is another option.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What makes two URLs the same origin?',
      options: [
        'The same path',
        'The same protocol, host and port',
        'The same page title',
        'The same IP address only',
      ],
      correctIndex: 1,
      explanation: 'An origin is the scheme/host/port tuple. Changing any one makes it a different origin.',
    },
    {
      id: 'q2',
      question: 'By default, when does `fetch` send cookies?',
      options: [
        'Never',
        'Only for same-origin requests',
        'To every server',
        'Only for POST requests',
      ],
      correctIndex: 1,
      explanation: 'The default `credentials` value is `same-origin`. Use `include` for cross-origin, and the server must allow it.',
    },
    {
      id: 'q3',
      question: 'Why can’t JavaScript show the exact reason for a CORS failure?',
      options: [
        'Because CORS errors are always network failures.',
        'For security, the browser only tells the code that an error happened; details are in the console.',
        'Because `fetch` does not support errors.',
        'Because the server sends no response at all.',
      ],
      correctIndex: 1,
      explanation: 'MDN notes that CORS failure details are deliberately hidden from JavaScript. Check the console.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Using the Fetch API: including credentials',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'The credentials option and its same-origin default.',
    },
    {
      title: 'Same-origin policy',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy',
      description: 'What an origin is.',
    },
    {
      title: 'Cross-Origin Resource Sharing (CORS)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS',
      description: 'How servers allow other origins, preflight requests, and why errors are hidden from JavaScript.',
    },
    {
      title: 'Using HTTP cookies',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
      description: 'How a session cookie keeps a user signed in.',
    },
    {
      title: 'server.proxy',
      source: 'Vite',
      url: 'https://vite.dev/config/server-options',
      description: 'Forwarding API requests from the dev server.',
    },
  ],
};
