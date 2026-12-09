// Week 3 · Lesson 3: Request dan Response  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'request-and-response',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Leraikan HTTP request dan response, baris demi baris. Kemudian cari setiap bahagiannya dalam code fetch anda dan dalam tab Network browser.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'HTTP ada dua jenis **mesej**: **request**, dihantar oleh client untuk meminta server melakukan sesuatu, dan **response**, jawapan daripada server. Kedua-duanya mempunyai struktur empat bahagian yang sama:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Baris permulaan (start line)**: satu baris yang menyatakan apa mesej ini.',
          '**Header**: maklumat tambahan tentang mesej, satu setiap baris, ditulis sebagai `Name: value`.',
          '**Baris kosong**: menandakan header sudah tamat.',
          '**Body** (pilihan): data sebenar, seperti JSON.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Berikut ialah sepasang mesej daripada Book Shop: menambah buku 42 ke dalam cart.',
      },
      {
        type: 'code',
        language: 'http',
        caption: 'Request (ilustrasi)',
        code: `POST /api/cart/items HTTP/1.1
Host: bookshop.example
Content-Type: application/json
Content-Length: 26

{"bookId":42,"quantity":1}`,
      },
      {
        type: 'code',
        language: 'http',
        caption: 'Response (ilustrasi)',
        code: `HTTP/1.1 201 Created
Content-Type: application/json

{"items":[{"bookId":42,"quantity":1}],"total":"39.90"}`,
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Kebanyakan bug "API rosak" sebenarnya ialah ketidakpadanan pada salah satu bahagian ini. Kebolehan membaca kedua-dua mesej membolehkan anda:',
      },
      {
        type: 'list',
        items: [
          '**Membuktikan apa yang dihantar.** "Code saya hantar `quantity` sebagai string `"1"`" ialah fakta yang boleh disemak dalam body request.',
          '**Membuktikan apa yang dipulangkan.** Status code dan body menunjukkan dengan tepat bagaimana server menjawab.',
          '**Melaporkan bug dengan tepat.** Laporan bug yang ada method, URL, status code dan body response selalunya boleh dibaiki tanpa perlu mesyuarat.',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'heading',
        text: 'Request, bahagian demi bahagian',
      },
      {
        type: 'table',
        headers: ['Bahagian', 'Dalam contoh', 'Maksud'],
        rows: [
          ['**Method**', '`POST`', 'Apa yang client mahu lakukan. GET meminta data; POST menghantar data'],
          ['**Request target**', '`/api/cart/items`', 'Resource yang mana. Ia boleh mengandungi query string, seperti `?page=2`'],
          ['**Versi protokol**', '`HTTP/1.1`', 'Versi HTTP yang digunakan oleh mesej itu'],
          ['**Header**', '`Host`, `Content-Type`, `Content-Length`', 'Laman mana, format body, dan saiznya'],
          ['**Body**', '`{"bookId":42,"quantity":1}`', 'Data yang dihantar'],
        ],
      },
      {
        type: 'heading',
        text: 'Response, bahagian demi bahagian',
      },
      {
        type: 'table',
        headers: ['Bahagian', 'Dalam contoh', 'Maksud'],
        rows: [
          ['**Versi protokol**', '`HTTP/1.1`', 'Versi HTTP'],
          ['**Status code**', '`201`', 'Keputusan dalam bentuk nombor: di sini, "berjaya dicipta"'],
          ['**Reason phrase**', '`Created`', 'Penerangan ringkas untuk manusia. Pilihan dan hanya sebagai maklumat'],
          ['**Header**', '`Content-Type`', 'Maklumat tentang response, seperti format body'],
          ['**Body**', '`{"items":[…],"total":"39.90"}`', 'Data yang dihantar semula'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Anda jarang menulis mesej ini dengan tangan. Panggilan `fetch` anda menerangkan request, dan browser yang membina mesejnya. Setiap pilihan sepadan dengan satu bahagian:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('/api/cart/items', {     // request target
  method: 'POST',                                         // method
  headers: { 'Content-Type': 'application/json' },        // header
  body: JSON.stringify({ bookId: 42, quantity: 1 }),      // body
});

response.status;                       // 201          ← status code
response.headers.get('Content-Type');  // "application/json"  ← satu header
const cart = await response.json();    // body, di-parse daripada JSON`,
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'HTTP/2 dan seterusnya',
        text: 'Versi HTTP yang lebih baharu menghantar mesej dalam format binari dan bukan teks biasa, jadi ia lebih sukar dibaca secara mentah. Tetapi maksudnya tetap sama: method, target, header, status code, body. DevTools memaparkannya dengan cara yang sama mudah dibaca.',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'Dalam praktik, anda membaca request dan response dalam panel **Network** DevTools browser. Klik pada satu request, dan Chrome memaparkan beberapa tab:',
      },
      {
        type: 'table',
        headers: ['Tab', 'Apa yang ditunjukkan'],
        rows: [
          ['**Headers**', 'URL, method dan status code (di bawah General), serta header request dan response'],
          ['**Payload**', 'Apa yang dihantar: query string parameter dan data borang atau JSON'],
          ['**Preview**', 'Body response, diformat supaya mudah dibaca'],
          ['**Response**', 'Body response mentah, tepat seperti yang diterima'],
          ['**Timing**', 'Berapa lama setiap fasa request mengambil masa'],
        ],
      },
      {
        type: 'list',
        items: [
          '**Tapis dengan Fetch/XHR** untuk menyembunyikan imej, CSS dan script, dan hanya melihat panggilan API.',
          '**Hidupkan "Preserve log"** untuk mengekalkan request apabila page dimuat semula atau bertukar, berguna apabila submit borang memuat semula page.',
          '**Salin butiran ke dalam laporan bug**: method, URL, status code, dan bahagian berkaitan daripada body request dan response.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario ilustrasi',
        text: 'Rekaan, tetapi sesi debugging yang sangat biasa.',
      },
      {
        type: 'paragraph',
        text: 'Seorang tester melaporkan: "Add to cart tak jalan." Anda buka DevTools, klik butang itu, dan cari request tersebut dalam panel Network:',
      },
      {
        type: 'list',
        items: [
          '**Tab Headers:** `POST /api/cart/items`, status `400 Bad Request`.',
          '**Tab Payload:** `{"bookId":"42","qty":1}`',
          '**Tab Response:** `{"error":"quantity is required"}`',
        ],
      },
      {
        type: 'paragraph',
        text: 'Body response memberitahu dengan tepat apa yang server jangkakan: field bernama `quantity`, tetapi front-end menghantar `qty`. Payload juga menunjukkan `bookId` sebagai string, `"42"`, yang mungkin menjadi masalah seterusnya. Bug itu berada dalam **request yang dibina oleh front-end**, dan anda menjumpainya dalam dua minit tanpa menyentuh back-end.',
      },
      {
        type: 'paragraph',
        text: 'Bandingkan dengan laporan asal. "Add to cart tak jalan" boleh bermaksud apa sahaja. "`POST /api/cart/items` pulangkan 400, `quantity is required`, sebab kita hantar `qty`" sudah pun menjadi penyelesaiannya.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Baca request dan response daripada Book Shop ini:',
      },
      {
        type: 'code',
        language: 'http',
        code: `GET /api/books?author=S.%20Lim&page=1 HTTP/1.1
Host: bookshop.example
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60

{"books":[{"id":42,"title":"Learning the Web","price":"39.90"}],"page":1,"totalPages":1}`,
      },
    ],
    tasks: [
      'Apakah method-nya, dan apakah request target-nya? Bahagian mana dalam target itu ialah query string?',
      'Adakah request ini ada body? Kenapa itu masuk akal?',
      'Adakah request itu berjaya? Bagaimana anda tahu?',
      'Dalam tab DevTools mana anda akan jumpa: (a) status code, (b) `author=S. Lim`, (c) senarai buku?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Method `GET`. Target `/api/books?author=S.%20Lim&page=1`. Query string ialah semua selepas `?`: `author=S.%20Lim&page=1`. `%20` ialah cara ruang kosong ditulis dalam URL.',
          'Tiada body. GET request meminta data; butiran tentang apa yang diminta berada dalam URL.',
          'Ya: status code ialah `200`, yang bermaksud berjaya. Body mengandungi buku yang sepadan.',
          '(a) **Headers** (di bawah General). (b) **Payload** (query string parameter, dipaparkan dalam bentuk decoded). (c) **Preview** atau **Response**.',
        ],
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Senarai manakah yang mengandungi bahagian HTTP request, mengikut turutan?',
      options: [
        'Body, header, start line.',
        'Start line (method, target, versi), header, baris kosong, body (pilihan).',
        'Status code, header, body.',
        'URL, cookie, JavaScript.',
      ],
      correctIndex: 1,
      explanation:
        'Request bermula dengan request line (method, target dan versi HTTP), diikuti header, baris kosong, dan body jika ada.',
    },
    {
      id: 'q2',
      question: 'Dalam `HTTP/1.1 404 Not Found`, bahagian mana yang memberitahu code anda tentang keputusannya?',
      options: [
        '`HTTP/1.1`',
        'Status code `404`.',
        'Reason phrase `Not Found`, yang patut dibandingkan oleh code.',
        'Tiada; anda mesti membaca body.',
      ],
      correctIndex: 1,
      explanation:
        'Status code ialah keputusan yang boleh dibaca oleh mesin. Reason phrase ialah teks pilihan yang hanya sebagai maklumat, jadi code patut bergantung pada nombor itu (contohnya `response.status`).',
    },
    {
      id: 'q3',
      question: 'Anda mahu melihat JSON tepat yang dihantar oleh front-end dalam POST request. Tab DevTools mana yang anda buka?',
      options: ['Timing', 'Payload', 'Preview', 'Console'],
      correctIndex: 1,
      explanation:
        'Tab Payload menunjukkan apa yang dihantar oleh request: query string parameter dan data body borang atau JSON. Preview dan Response menunjukkan apa yang dipulangkan.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  references: [
    {
      title: 'HTTP messages',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages',
      description: 'Struktur request dan response, bahagian demi bahagian.',
    },
    {
      title: 'Network features reference',
      source: 'Chrome for Developers',
      url: 'https://developer.chrome.com/docs/devtools/network/reference',
      description: 'Tab Headers, Payload, Preview, Response dan Timing, penapis dan Preserve log.',
    },
    {
      title: 'Inspect network activity',
      source: 'Chrome for Developers',
      url: 'https://developer.chrome.com/docs/devtools/network',
      description: 'Tutorial praktikal untuk panel Network.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'Menetapkan method, header dan body sesuatu request, dan membaca response.',
    },
  ],
};
