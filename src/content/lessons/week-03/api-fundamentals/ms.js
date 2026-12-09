// Week 3 · Lesson 2: Asas API  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'api-fundamentals',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Fahami apa itu API, apa itu endpoint, dan cara membaca dokumentasi API, supaya "panggil je API tu" tidak lagi menjadi misteri.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**API** (Application Programming Interface) ialah set feature dan peraturan yang membolehkan **satu perisian menggunakan perisian lain**, tanpa manusia perlu klik apa-apa. MDN menyifatkannya sebagai **kontrak** antara aplikasi yang menyediakan API dan perisian yang menggunakannya.',
      },
      {
        type: 'paragraph',
        text: 'Anda sudah menggunakan API setiap hari. Dalam pembangunan web, perkataan ini merangkumi tiga perkara yang berkaitan:',
      },
      {
        type: 'table',
        headers: ['Jenis', 'Di mana ia berada', 'Contoh'],
        rows: [
          ['**Browser API**', 'Terbina dalam browser, digunakan dari JavaScript', '`fetch`, `localStorage`, DOM (`document.querySelector`)'],
          ['**API pihak ketiga**', 'Dikendalikan oleh syarikat lain, dicapai melalui rangkaian', 'Peta, pembayaran, penghantaran email'],
          ['**API back-end anda**', 'Dikendalikan oleh pasukan anda, dicapai melalui HTTP', '`/api/books` milik Book Shop'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Dalam kursus ini, "API" biasanya merujuk kepada dua yang terakhir: **web API** yang dipanggil oleh program melalui HTTP. Setiap alamat yang boleh dipanggil ialah **endpoint**, yang ditentukan oleh **HTTP method** dan **path**:',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Endpoint API Book Shop (ilustrasi)',
        code: `GET   /api/books          Senarai semua buku
GET   /api/books/:id      Dapatkan satu buku
POST  /api/cart/items     Tambah buku ke dalam cart
POST  /api/orders         Buat pesanan
GET   /api/orders         Senarai pesanan saya`,
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Apa maksud ":id"?',
        text: '`:id` (atau `{id}` dalam sesetengah dokumentasi) ialah **path parameter**: tempat letak yang anda gantikan dengan nilai sebenar. `GET /api/books/:id` menjadi `GET /api/books/42` apabila anda mahukan buku 42.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Sebagai developer front-end, API ialah **sempadan antara kerja anda dan back-end**. Hampir setiap tugasan berkaitan data menyentuhnya:',
      },
      {
        type: 'list',
        items: [
          '**Anda membina berdasarkannya.** Component anda hanya betul setakat mana anda faham apa yang diterima dan dipulangkan oleh setiap endpoint.',
          '**Anda merundingkannya.** Apabila sesuatu skrin memerlukan data baharu, anda berbincang dengan pasukan back-end tentang rupa endpoint itu.',
          '**Anda debug merentasinya.** Apabila sesuatu rosak, soalan pertama ialah: adakah front-end menghantar request yang salah, atau API menghantar response yang salah?',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Web API ialah set endpoint pada sebuah server. Memanggil satu endpoint hanyalah HTTP request biasa. API memutuskan apa yang perlu dibuat berdasarkan method dan path, kemudian menjawab dengan response, biasanya data **JSON**:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('/api/books/42');   // method GET (lalai), path /api/books/42
const book = await response.json();

console.log(book);
// { "id": 42, "title": "Learning the Web", "author": "S. Lim",
//   "price": "39.90", "stock": 3 }`,
      },
      {
        type: 'paragraph',
        text: 'Oleh kerana API ialah kontrak, kedua-dua pihak mesti bersetuju dengannya. **Dokumentasi API** ialah tempat kontrak itu ditulis. Dokumentasi yang baik, seperti milik GitHub, menerangkan untuk setiap endpoint:',
      },
      {
        type: 'list',
        items: [
          '**Method dan path**, seperti `GET /api/books/:id`.',
          '**Parameter**: path parameter, query parameter (`?page=2`), dan data body untuk method seperti POST.',
          '**Header dan pengesahan (authentication)**: contohnya, sama ada anda mesti menghantar token untuk membuktikan siapa anda.',
          '**Response**: status code yang mungkin dipulangkan, dan contoh setiap body response.',
        ],
      },
      {
        type: 'heading',
        text: 'Bagaimana dengan "REST"?',
      },
      {
        type: 'paragraph',
        text: 'Anda akan selalu dengar "REST API" atau "RESTful API". REST ialah set peraturan seni bina, berasaskan **resource** (seperti buku atau pesanan) yang dipindahkan menggunakan HTTP standard. MDN menyatakan bahawa banyak HTTP API dipanggil RESTful walaupun tidak mengikut setiap peraturan, dan pemula boleh menganggap "REST API" sebagai **servis HTTP yang boleh dipanggil dengan alat web standard**. Itu sudah memadai buat masa ini.',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Kontrak didahulukan.** Pasukan selalunya bersetuju tentang endpoint dan bentuk response sebelum membina, supaya front-end dan back-end boleh bekerja serentak. Front-end mungkin menggunakan data palsu dalam bentuk yang dipersetujui sehingga API sebenar siap.',
          '**Dokumentasi boleh ketinggalan zaman.** Apabila dokumentasi dan response sebenar tidak sepadan, percayalah apa yang anda nampak dalam tab Network, dan beritahu pasukan supaya dokumentasi dapat dibetulkan.',
          '**Banyak endpoint memerlukan pengesahan.** Request mesti membawa bukti siapa yang memanggil, seperti token. GitHub mengingatkan developer supaya menjaga access token seperti password.',
          '**API pihak ketiga ada peraturan sendiri.** Contohnya, API GitHub mewajibkan header `User-Agent` dan menolak request tanpanya. Sentiasa baca dokumentasi penyedia sebelum memanggilnya.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Dokumentasi ilustrasi',
        text: 'Beginilah cara pasukan Book Shop mungkin mendokumentasikan satu endpoint.',
      },
      {
        type: 'code',
        language: 'text',
        code: `GET /api/books/:id
Returns one book.

Path parameters
  id        number   required   The book's id

Responses
  200 OK          { "id": 42, "title": "…", "author": "…",
                    "price": "39.90", "stock": 3 }
  404 Not Found   { "error": "Book not found" }`,
      },
      {
        type: 'paragraph',
        text: 'Dengan membaca ini, anda sudah tahu cara membina page butiran buku: panggil endpoint dengan id buku, paparkan data jika 200, dan paparkan mesej "tidak dijumpai" yang mesra jika 404. Anda juga tahu harga datang sebagai **string** (`"39.90"`), bukan nombor, yang penting jika anda mahu membuat pengiraan dengannya.',
      },
      {
        type: 'paragraph',
        text: 'Sekarang katakan seorang designer meminta **penerbit** dipaparkan di page itu. Dokumentasi tidak menunjukkan field `publisher`. Sebelum menulis sebarang code, langkah yang betul ialah bertanya kepada pasukan back-end: "Boleh tak `GET /api/books/:id` pulangkan publisher juga?" API ialah kontrak; mengubahnya memerlukan perbincangan.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Anda sedang membina page "Sejarah pesanan" Book Shop. Dokumentasi API menyatakan:',
      },
      {
        type: 'code',
        language: 'text',
        code: `GET /api/orders
Returns the orders of the logged-in customer, newest first.
Requires authentication.

Query parameters
  page      number   optional   Page number, starting at 1 (default 1)

Responses
  200 OK            { "orders": [ { "id": 1001, "date": "2026-11-30",
                                    "total": "84.40", "status": "shipped" } ],
                      "page": 1, "totalPages": 3 }
  401 Unauthorized  { "error": "Login required" }`,
      },
    ],
    tasks: [
      'Tulis URL yang anda akan panggil untuk mendapatkan page kedua senarai pesanan.',
      'Apa yang patut dipaparkan di page jika response ialah 401?',
      'Page itu perlu menunjukkan berapa buah buku dalam setiap pesanan. Bolehkah anda membinanya daripada endpoint ini? Apa yang anda akan buat?',
      'Adakah `fetch` browser API atau web API? Dan `/api/orders`?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '`/api/orders?page=2`. Nombor page ialah **query parameter**, ditambah selepas `?`.',
          '401 bermaksud pelanggan belum log masuk (atau login mereka sudah tamat). Paparkan mesej dan pautan untuk log masuk, bukannya error umum.',
          '**Tidak.** Setiap pesanan hanya ada id, tarikh, jumlah dan status. Jangan meneka. Tanya pasukan back-end sama ada endpoint ini boleh memasukkan bilangan item, atau sama ada endpoint lain menyediakannya.',
          '`fetch` ialah **browser API**: terbina dalam browser. `/api/orders` ialah endpoint **web API** Book Shop, yang berjalan di server. Anda menggunakan yang pertama untuk memanggil yang kedua.',
        ],
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Penerangan manakah yang paling tepat tentang API?',
      options: [
        'Database yang menyimpan data aplikasi.',
        'Kontrak yang membolehkan satu perisian menggunakan feature perisian lain.',
        'Reka bentuk visual sesebuah web page.',
        'Library JavaScript seperti React.',
      ],
      correctIndex: 1,
      explanation:
        'API ialah set feature dan peraturan yang membolehkan perisian berinteraksi dengan perisian lain. Ia berfungsi seperti kontrak antara penyedia dan pengguna API itu.',
    },
    {
      id: 'q2',
      question: 'Apakah yang menentukan sesuatu endpoint web API?',
      options: [
        'Nama domain sahaja.',
        'HTTP method dan path, seperti `GET /api/books/:id`.',
        'Nama component React yang memanggilnya.',
        'Table database yang dibacanya.',
      ],
      correctIndex: 1,
      explanation:
        'Setiap endpoint ada method dan path. `GET /api/books` dan `POST /api/books` ialah endpoint yang berbeza, walaupun path-nya sama.',
    },
    {
      id: 'q3',
      question: 'Dokumentasi API menyatakan sesuatu field bernama `authorName`, tetapi tab Network menunjukkan response mengandungi `author`. Apa yang patut anda buat?',
      options: [
        'Guna `authorName`, kerana dokumentasi sentiasa betul.',
        'Bina berdasarkan apa yang sebenarnya dipulangkan oleh API, dan beritahu pasukan bahawa dokumentasi sudah lapuk.',
        'Tukar nama field dalam database sendiri.',
        'Abaikan field itu.',
      ],
      correctIndex: 1,
      explanation:
        'Response sebenar ialah apa yang code anda akan terima. Dokumentasi boleh tersasar daripada realiti, jadi laporkan perbezaan itu supaya ia dibetulkan, dan sahkan yang mana satu sebenarnya dimaksudkan.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  references: [
    {
      title: 'API (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/API',
      description: 'Definisi ringkas API sebagai kontrak antara perisian.',
    },
    {
      title: 'Introduction to web APIs',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction',
      description: 'Browser API dan API pihak ketiga, dan kaitannya dengan JavaScript.',
    },
    {
      title: 'REST (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
      description: 'Apa maksud REST, dan kenapa banyak "REST API" tidak mengikut setiap peraturan.',
    },
    {
      title: 'Getting started with the REST API',
      source: 'GitHub Docs',
      url: 'https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api',
      description: 'Contoh sebenar dokumentasi API: method, path, path parameter, header dan pengesahan.',
    },
  ],
};
