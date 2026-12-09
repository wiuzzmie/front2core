// Week 9 · Lesson 2: Domain and DNS
// See ../../../README.md for the lesson format.
// Fact check: docs/fact-checks/week-09-domains-and-dns.md

export default {
  id: 'domains-and-dns',
  estimatedMinutes: 12,
  summary:
    'How bookshop.example becomes an IP address: domains, DNS records, caching, and why DNS changes are not instant.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Computers on the internet find each other by **IP address**, such as `192.0.2.44`. People prefer names like `bookshop.example`. **DNS** (Domain Name System) is the system that translates names into the addresses behind them.',
      },
      {
        type: 'list',
        items: [
          'A **domain name** is rented (registered) through a **registrar**, for one or more years at a time, and renewed. You never own it outright.',
          '**DNS records** say where each name points. You manage them at your DNS provider.',
        ],
      },
      {
        type: 'table',
        headers: ['Record', 'Points a name to…', 'Example'],
        rows: [
          ['`A`', 'An IPv4 address', '`bookshop.example → 192.0.2.44`'],
          ['`AAAA`', 'An IPv6 address', '`bookshop.example → 2001:db8::44`'],
          ['`CNAME`', 'Another name', '`www.bookshop.example → bookshop.example`'],
          ['`MX`', 'The mail servers for the domain', 'Where email to `@bookshop.example` goes'],
          ['`TXT`', 'Text, often for verification', 'Proving to a service that you own the domain'],
        ],
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'When you launch a site or move it to a new host, you (or someone) will change DNS. And when "the site is down for some people but not others", DNS is a common suspect. Knowing the basics lets you follow those conversations and avoid panic.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'flow',
        caption: 'Simplified: what happens when you type a domain',
        steps: [
          { label: 'Browser', detail: 'Do I already know this name? (cache)' },
          { label: 'Computer / router', detail: 'Do we know it? (cache)' },
          { label: 'DNS resolver', detail: 'Asks the DNS servers responsible for the domain' },
          { label: 'Answer', detail: 'bookshop.example = 192.0.2.44' },
          { label: 'HTTP request', detail: 'Browser connects to 192.0.2.44' },
        ],
      },
      {
        type: 'heading',
        text: 'Caching and TTL',
      },
      {
        type: 'paragraph',
        text: 'DNS answers are **cached** along the way so lookups are fast. Each record has a **TTL** (time to live) in seconds: how long others may cache it. If a record has a TTL of 3600 and you change it, some users may still get the old address for up to an hour.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Planning a move',
        text: 'Before switching a site to a new host, teams often **lower the TTL** a day ahead, so the switch spreads quickly, then raise it again afterwards.',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Subdomains split a system.** `bookshop.example` for the front-end, `api.bookshop.example` for the API, `admin.bookshop.example` for staff. Remember: each subdomain is a different origin (Week 6, CORS).',
          '**Hosts tell you which record to add.** A static host might say "add a CNAME to `xyz.host.example`". Copy it exactly.',
          '**HTTPS certificates are tied to names.** After pointing a domain at a new host, the host must issue a certificate for that name before HTTPS works.',
          '**Expired domains take sites down.** Turn on auto-renew, and make sure the renewal email goes to an address someone reads.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'A Book Shop migration, invented for this lesson.',
      },
      {
        type: 'paragraph',
        text: 'The Book Shop moves to a new host at 10:00 by changing the `A` record. At 10:20, half the team sees the new site and half see the old one. The record’s TTL was 3600 (one hour).',
      },
      {
        type: 'paragraph',
        text: 'Nothing is broken: caches are expiring at different times. The old host should keep running until everyone has moved over. The lesson for next time is to lower the TTL in advance.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'The Book Shop wants: the site at `bookshop.example` and `www.bookshop.example`, the API at `api.bookshop.example`, and email at `@bookshop.example`.',
      },
    ],
    tasks: [
      'Which record type for `bookshop.example` pointing to the server IP `192.0.2.44`?',
      'Which record type for `www` pointing to `bookshop.example`?',
      'Which record type for email?',
      'After adding `api.bookshop.example`, the front-end’s API calls fail with a CORS error. Why?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`A` (and `AAAA` if there is an IPv6 address).',
          '`CNAME`.',
          '`MX`, pointing to the mail provider’s servers.',
          '`api.bookshop.example` is a different origin from `bookshop.example`, so the API must allow it with CORS headers.',
        ],
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'What does DNS do?',
      options: [
        'Encrypts traffic.',
        'Translates domain names into the addresses (such as IP addresses) behind them.',
        'Stores the website’s files.',
        'Runs the back-end.',
      ],
      correctIndex: 1,
      explanation: 'Its main job is turning human-friendly names into addresses computers use.',
    },
    {
      id: 'q2',
      question: 'Which record points one name at another name?',
      options: ['A', 'MX', 'CNAME', 'TXT'],
      correctIndex: 2,
      explanation: 'A `CNAME` maps a name to another domain or subdomain.',
    },
    {
      id: 'q3',
      question: 'You changed a DNS record, but some users still reach the old server. Why?',
      options: [
        'DNS changes never work.',
        'Their cached answer has not expired yet (TTL).',
        'Their browser is broken.',
        'The database is wrong.',
      ],
      correctIndex: 1,
      explanation: 'Resolvers and computers cache DNS answers for up to the record’s TTL.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'What is a domain name?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name',
      description: 'Domains, registrars, and how a DNS request works.',
    },
    {
      title: 'DNS (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/DNS',
      description: 'A short definition of the Domain Name System.',
    },
    {
      title: 'Supported DNS record types',
      source: 'AWS Route 53 Documentation',
      url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html',
      description: 'A, AAAA, CNAME, MX, TXT and others explained.',
    },
    {
      title: 'TTL (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/TTL',
      description: 'How long a DNS answer may be cached.',
    },
  ],
};
