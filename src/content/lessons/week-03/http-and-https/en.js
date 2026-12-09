// Week 3 · Lesson 1: HTTP and HTTPS  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js
// Fact check: docs/fact-checks/week-03-http-and-https.md

export default {
  id: 'http-and-https',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Learn the protocol behind every request your front-end makes, what the "S" in HTTPS adds, and why a page served over HTTPS cannot load data from plain HTTP.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**HTTP** (HyperText Transfer Protocol) is the set of rules browsers and servers use to talk to each other. MDN calls it "the foundation of any data exchange on the Web". Every page, image, script and API call your app loads travels as HTTP messages: the client sends a **request**, the server sends back a **response**.',
      },
      {
        type: 'paragraph',
        text: '**HTTPS** (HTTP Secure) is the same protocol, sent through an **encrypted** connection. The encryption is provided by **TLS** (Transport Layer Security), the successor to the older SSL.',
      },
      {
        type: 'table',
        headers: ['', 'HTTP', 'HTTPS'],
        rows: [
          ['**Address starts with**', '`http://`', '`https://`'],
          ['**Default port**', '80', '443'],
          ['**Can others on the network read it?**', 'Yes: the messages travel unencrypted', 'No: TLS encrypts the communication'],
          ['**Can others change it on the way?**', 'Yes', 'No: TLS detects tampering'],
          ['**Proves the server’s identity?**', 'No', 'Yes: the server must present a valid certificate'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Same messages, protected tunnel',
        text: 'HTTPS does not change what a request or response looks like. A `GET /api/books/42` is identical in both. HTTPS changes **how it travels**: inside an encrypted connection that only the browser and the real server can read.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**Privacy.** On plain HTTP, anyone on the path, such as a café Wi-Fi network, could read what a user sends and receives, including passwords and personal data.',
          '**Integrity.** On plain HTTP, someone in the middle could change the page, for example injecting ads or malicious scripts. HTTPS prevents that.',
          '**Browser features need it.** Many powerful web APIs only work in a **secure context**: a page loaded over HTTPS, or from your own machine (`localhost`).',
          '**Your requests can be blocked.** A page loaded over HTTPS that tries to fetch data over plain HTTP may be blocked by the browser. This is a real bug you will meet.',
        ],
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Between the browser and the server, messages pass through many machines you do not control: the Wi-Fi router, the internet provider, and more. Here is what each protocol looks like to someone watching along that path:',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'What an observer on the network could see (simplified)',
        code: `HTTP  (readable by anyone on the path)
  POST /login
  {"email":"aina@example.com","password":"secret123"}

HTTPS (encrypted with TLS)
  ▒▒▓▒░▓▓▒░▒▓▓▒▒░░▓▒▓▒▒░▓▒░░▒▓▓▒▒▓░▒▓▒▓▓▒░▒▒▓▒░▓▓▒░▓`,
      },
      {
        type: 'paragraph',
        text: 'To set up an HTTPS connection, the browser and server first agree on encryption, and the server proves who it is:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Connect', detail: 'The browser connects to the server, by default on port 443' },
          { label: 'Certificate', detail: 'The server presents its digital certificate, which confirms its identity' },
          { label: 'Check', detail: 'The browser checks the certificate. If it is invalid, the browser shows a security warning instead of the page' },
          { label: 'Encrypt', detail: 'Both sides set up encryption keys. From now on, every HTTP message is encrypted' },
          { label: 'Talk HTTP', detail: 'Normal HTTP requests and responses flow inside the encrypted connection' },
        ],
        caption: 'A simplified view of how an HTTPS connection starts.',
      },
      {
        type: 'heading',
        text: 'HTTP has no memory',
      },
      {
        type: 'paragraph',
        text: 'HTTP is **stateless**: each request stands alone, and the server does not automatically remember the previous one. That would make a shopping cart impossible, so the web adds **cookies**: small pieces of data the server asks the browser to send back with later requests. This is how a server knows "this is the same customer as before". You will see cookies again when we look at headers.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**HTTPS everywhere.** Production websites and APIs should use HTTPS, even if they do not handle sensitive data. Every unprotected request can reveal something about users.',
          '**Certificates are part of the setup.** The team, or the hosting platform, must install a valid certificate and renew it before it expires. An expired certificate makes browsers show a full-page warning.',
          '**`localhost` counts as secure.** During development you usually use plain `http://localhost:5173`, yet secure-context features still work, because browsers treat local addresses as secure. This is why some bugs only appear after deployment.',
          '**Mixed content is blocked.** On an HTTPS page, browsers block insecure requests for scripts and data, and try to upgrade images, audio and video to HTTPS.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'Invented details; the browser behaviour is real.',
      },
      {
        type: 'paragraph',
        text: 'The Book Shop front-end is deployed at `https://bookshop.example`. The catalogue code calls the API like this:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('http://api.bookshop.example/api/books');
//                            ^^^^ plain HTTP`,
      },
      {
        type: 'paragraph',
        text: 'The catalogue is empty. The browser console shows a **Mixed Content** error saying the request was blocked, and the request has no response in the Network tab. Because the request never completes, `fetch` rejects and the `catch` block runs.',
      },
      {
        type: 'paragraph',
        text: 'The fix is to call the API over HTTPS: `https://api.bookshop.example/api/books`. The API server must of course support HTTPS, with a valid certificate. The lesson: **an HTTPS page can only safely talk to HTTPS services.**',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'A customer uses the free Wi-Fi in a café. Consider these four situations:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'They log in to a shop at `http://cheap-books.example/login`.',
          'They log in to the Book Shop at `https://bookshop.example/login`.',
          'They visit `https://old-shop.example` and the browser shows a full-page warning: "Your connection is not private".',
          'They browse `http://recipes.example`, which has no login and no forms.',
        ],
      },
    ],
    tasks: [
      'For each situation: what could someone else on the café network see or change?',
      'In situation 3, what is the browser trying to protect the customer from?',
      'Is situation 4 safe because there is nothing secret on the site? Explain.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Unsafe.** The email and password travel unencrypted, so anyone watching the network could read them, or even change the page.',
          '**Protected.** The messages are encrypted with TLS. Others can see that a connection exists, but not the password or the data.',
          '**The certificate check failed.** The certificate may be expired, or the server may not be who it claims to be. The browser stops before sending anything, so the customer is not tricked into talking to an impostor.',
          '**Not really.** The content can still be read, which reveals what the user is reading, and it can be **changed**: an attacker could inject ads or a script. This is why every site should use HTTPS.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What does HTTPS add to HTTP?',
      options: [
        'Faster page loading.',
        'Encryption and server identity checks, using TLS.',
        'A different request format.',
        'Automatic login for users.',
      ],
      correctIndex: 1,
      explanation:
        'HTTPS is HTTP sent through a TLS connection. TLS encrypts the communication, detects tampering, and requires the server to present a valid certificate. The HTTP messages themselves are the same.',
    },
    {
      id: 'q2',
      question: 'Your app works on `http://localhost:5173`, but after deploying to `https://…` a `fetch` to an `http://` API fails. What is the most likely cause?',
      options: [
        'The API is down.',
        'The browser blocks insecure (HTTP) requests from a secure (HTTPS) page: mixed content.',
        '`fetch` does not work in production.',
        'Port 5173 is closed in production.',
      ],
      correctIndex: 1,
      explanation:
        'An HTTPS page that requests data over plain HTTP is loading mixed content, and browsers block that kind of request. Use HTTPS for the API too.',
    },
    {
      id: 'q3',
      question: 'HTTP is "stateless". What does that mean?',
      options: [
        'HTTP cannot send any data.',
        'Each request stands alone; the server does not automatically remember previous requests.',
        'The server never stores anything in a database.',
        'HTTP only works without a login.',
      ],
      correctIndex: 1,
      explanation:
        'There is no built-in link between two requests. Mechanisms such as cookies are added on top so the server can recognise the same user across requests.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'Overview of HTTP',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      description: 'What HTTP is, how clients and servers use it, and why it is stateless.',
    },
    {
      title: 'HTTPS (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/HTTPS',
      description: 'A short definition of HTTPS.',
    },
    {
      title: 'Transport Layer Security (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/TLS',
      description: 'What TLS does, and why servers need a valid certificate.',
    },
    {
      title: 'Mixed content',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content',
      description: 'Why browsers block or upgrade HTTP requests from HTTPS pages.',
    },
    {
      title: 'Secure contexts',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts',
      description: 'Which features require HTTPS, and why localhost counts as secure.',
    },
    {
      title: 'Why HTTPS matters',
      source: 'web.dev',
      url: 'https://web.dev/articles/why-https-matters',
      description: 'Why every site needs HTTPS, even without sensitive data. (Published 2015, still relevant.)',
    },
  ],
};
