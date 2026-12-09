// Week 2 · Lesson 2: Bagaimana komponen sistem berkomunikasi  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'how-components-communicate',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Ikuti satu klik dari browser ke database dan kembali semula. Ketahui bahagian mana bercakap dengan bahagian mana, siapa yang memulakan setiap perbualan, dan apa yang boleh rosak pada setiap langkah.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Aplikasi web ialah sekumpulan bahagian berasingan yang **saling menghantar mesej**. Setiap bahagian hanya membuat tugasnya sendiri, dan bergantung pada bahagian lain untuk selebihnya. Dalam Book Shop, sambungan utamanya ialah:',
      },
      {
        type: 'table',
        headers: ['Dari → Ke', 'Cara berkomunikasi', 'Contoh mesej'],
        rows: [
          ['**Browser → Back-end**', 'HTTP request dan response, biasanya dengan data JSON', '`GET /api/books/42`'],
          ['**Back-end → Database**', 'Query, biasanya dalam SQL, melalui sambungan database', '`SELECT … FROM books WHERE id = 42`'],
          ['**Back-end → Servis luar**', 'HTTP request ke API syarikat lain', '"Caj RM39.90 pada kad ini", "Hantar email ini"'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Setiap sambungan mengikut corak yang sama: satu pihak menghantar **request**, pihak satu lagi menghantar semula **response**. Dalam HTTP, perbualan sentiasa dimulakan oleh **client**, biasanya browser. Server menjawab; ia tidak memulakan perbualan dengan sendirinya.',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Client dan server ialah peranan',
        text: 'Back-end ialah server apabila browser memanggilnya, tetapi ia menjadi **client** apabila ia memanggil database atau penyedia pembayaran. "Client" hanya bermaksud "pihak yang bertanya".',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Apabila sesuatu rosak, error yang anda nampak di browser selalunya berpunca **lebih jauh dalam rantaian**. Mesej "Something went wrong" di page checkout mungkin datang daripada penyedia pembayaran, dua langkah jauh dari code anda. Memahami rantaian ini membolehkan anda:',
      },
      {
        type: 'list',
        items: [
          '**Mencari sambungan yang gagal**, bukannya meneka.',
          '**Menerangkan masalah dengan jelas**: "back-end pulangkan 500 bila ia panggil API pembayaran" jauh lebih berguna daripada "checkout rosak".',
          '**Memahami kelajuan**: masa yang diambil oleh sesuatu request termasuk setiap langkah di belakangnya, bukan component anda sahaja.',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'MDN menerangkan langkah-langkah "dynamic request", iaitu request di mana server membina jawapan menggunakan data. Apabila disesuaikan dengan Book Shop, melihat buku 42 berlaku seperti ini:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Browser menghantar request', detail: 'App React memanggil fetch(\'/api/books/42\'). Browser menghantar HTTP GET request' },
          { label: 'Web server menerimanya', detail: 'Ia nampak /api/... ialah dynamic request dan menghantarnya kepada web application (code back-end)' },
          { label: 'Back-end menentukan apa yang diperlukan', detail: 'Daripada URL, ia tahu pengguna mahukan buku 42' },
          { label: 'Back-end bertanya kepada database', detail: 'Ia menjalankan query dan menunggu row' },
          { label: 'Back-end membina response', detail: 'Ia menukar data menjadi JSON dan menambah status code, seperti 200 (berjaya) atau 404 (tidak dijumpai)' },
          { label: 'Browser menerima response', detail: 'Promise fetch selesai (resolve), React mengemas kini state, dan page di-render semula' },
        ],
        caption: 'Satu request, melalui empat bahagian dan kembali semula.',
      },
      {
        type: 'paragraph',
        text: 'Di front-end, keseluruhan perjalanan itu hanya beberapa baris code. Setiap baris sepadan dengan satu bahagian aliran:',
      },
      {
        type: 'code',
        language: 'js',
        code: `try {
  const response = await fetch('/api/books/42'); // langkah 1, kemudian tunggu 2–5

  if (!response.ok) {
    // Back-end menjawab, tetapi dengan status error (cth. 404 atau 500)
    throw new Error(\`Server answered with \${response.status}\`);
  }

  const book = await response.json();             // langkah 6: baca data JSON
  setBook(book);
} catch (error) {
  // Sama ada request tidak pernah dapat jawapan (masalah rangkaian),
  // atau kita throw di atas kerana status error.
  setError(error.message);
}`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Dua jenis kegagalan yang berbeza',
        text: 'MDN menerangkan bahawa `fetch()` akan reject apabila berlaku error seperti **network error**, tetapi **tidak** apabila server menjawab dengan status error seperti 404. Dalam keadaan itu promise tetap resolve, dan anda mesti menyemak `response.ok` sendiri.',
      },
      {
        type: 'paragraph',
        text: 'Back-end juga boleh membuat kerja yang langsung tiada kaitan dengan database, contohnya menghantar email pengesahan pesanan. Dan ia tidak semestinya memulangkan HTML: front-end moden biasanya menerima **data JSON** dan membina page sendiri.',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Selalunya ada lebih banyak bahagian di tengah.** Antara browser dan server mungkin ada mesin lain, dipanggil **proxy**, seperti cache atau load balancer. Anda biasanya tidak nampak mereka, tetapi mereka boleh mempengaruhi apa yang anda terima.',
          '**Setiap sambungan ada jenis kegagalannya sendiri.** Browser boleh offline. Back-end boleh crash. Database boleh perlahan atau tidak dapat dihubungi. Servis luar boleh timeout. Setiap satu kelihatan berbeza di browser.',
          '**Pasukan bersetuju tentang kontrak.** Front-end dan back-end bersetuju tentang URL, data request dan bentuk response untuk setiap endpoint. Jika satu pihak mengubahnya tanpa memberitahu pihak lain, sambungan itu rosak.',
          '**Tab Network hanya menunjukkan sambungan pertama.** DevTools menunjukkan apa yang dihantar dan diterima oleh browser. Apa yang berlaku antara back-end dan database ada dalam **log server**, yang akan anda belajar baca dalam Fasa 5.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario ilustrasi',
        text: 'Butiran rekaan, tetapi rangkaian kejadian yang realistik.',
      },
      {
        type: 'paragraph',
        text: 'Seorang pelanggan klik **"Add to cart"** pada buku 42. Inilah setiap mesej yang dihantar:',
      },
      {
        type: 'code',
        language: 'text',
        code: `Browser  ──POST /api/cart/items {"bookId":42,"quantity":1}──▶  Back-end
Back-end ──SELECT stock FROM books WHERE id = 42──────────────▶  Database
Database ──stock = 3─────────────────────────────────────────▶  Back-end
Back-end ──INSERT INTO cart_items …──────────────────────────▶  Database
Database ──OK────────────────────────────────────────────────▶  Back-end
Back-end ──201 Created {"items":[…],"total":"39.90"}─────────▶  Browser`,
      },
      {
        type: 'paragraph',
        text: 'Sekarang bayangkan database tidak dapat dihubungi. Back-end tidak dapat menjalankan query, jadi ia menjawab browser dengan **`500 Internal Server Error`**. Di browser, `fetch` tetap resolve (back-end memang menjawab), `response.ok` ialah `false`, dan code anda memaparkan mesej error.',
      },
      {
        type: 'paragraph',
        text: 'Dari sudut front-end, "database down" dan "back-end ada bug" boleh kelihatan seperti 500 yang sama. Itulah sebabnya memahami rantaian ini penting: anda tahu masalahnya berada **di belakang** back-end, dan anda tahu siapa yang patut ditanya.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Pelanggan melaporkan empat masalah berbeza dengan Book Shop:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Dalam tren, katalog memaparkan "Failed to fetch". Tab Network tidak menunjukkan sebarang response.',
          'Buku 9999 memaparkan "Book not found".',
          'Checkout memaparkan "Something went wrong". Tab Network menunjukkan `POST /api/orders` memulangkan `500` selepas 30 saat. Log back-end berbunyi: "Timed out waiting for payment provider".',
          'Katalog mengambil masa 8 saat untuk dimuatkan. Tab Network menunjukkan `GET /api/books` mengambil 7.9 saat, dan log back-end menunjukkan query database mengambil 7.7 saat.',
        ],
      },
    ],
    tasks: [
      'Untuk setiap masalah, sambungan mana dalam rantaian yang paling mungkin gagal: browser ↔ back-end, back-end ↔ database, atau back-end ↔ servis luar? Atau tiada apa yang rosak?',
      'Untuk masalah 1, adakah blok `catch` atau cabang `!response.ok` dalam code di atas yang akan mengendalikannya?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Browser ↔ back-end.** Tiada response langsung menunjukkan request tidak sampai ke server, di sini mungkin kerana sambungan mobile yang lemah.',
          '**Tiada apa yang rosak.** Back-end menjawab dengan betul: buku 9999 tidak wujud, jadi 404 ialah response yang tepat.',
          '**Back-end ↔ servis luar.** Back-end menunggu penyedia pembayaran dan akhirnya berputus asa. Browser hanya nampak error daripada back-end.',
          '**Back-end ↔ database.** Hampir kesemua 7.9 saat dihabiskan menunggu query. Front-end bukan bahagian yang perlahan.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Tugasan 2:** blok `catch`. Tiada response yang sampai, jadi `fetch` reject dengan network error. `response.ok` hanya disemak apabila response wujud.',
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Dalam HTTP, siapa yang memulakan perbualan?',
      options: [
        'Server, setiap kali ia ada data baharu.',
        'Client, biasanya browser, dengan menghantar request.',
        'Database.',
        'Mana-mana pihak, secara rawak.',
      ],
      correctIndex: 1,
      explanation:
        'HTTP ialah protokol client–server: request dimulakan oleh client, biasanya browser. Server hanya menjawab request.',
    },
    {
      id: 'q2',
      question: 'Back-end memanggil API penyedia pembayaran. Dalam perbualan itu, apakah peranan back-end?',
      options: [
        'Client, kerana ia pihak yang membuat request.',
        'Sentiasa server, kerana ia back-end.',
        'Database.',
        'Proxy.',
      ],
      correctIndex: 0,
      explanation:
        '"Client" dan "server" ialah peranan dalam satu perbualan. Back-end ialah server bagi browser, dan client apabila ia memanggil servis lain.',
    },
    {
      id: 'q3',
      question: '`fetch(\'/api/orders\')` memulangkan response dengan status 500. Apa yang berlaku dalam code anda?',
      options: [
        'Promise reject, jadi blok `catch` terus berjalan.',
        'Promise resolve dengan Response yang `ok`-nya `false`, jadi anda mesti menyemaknya sendiri.',
        'Browser akan cuba semula secara automatik sehingga berjaya.',
        'Tiada apa-apa: `fetch` menyembunyikan error server.',
      ],
      correctIndex: 1,
      explanation:
        '`fetch` hanya reject apabila berlaku masalah seperti network error. 500 tetap satu jawapan daripada server, jadi promise resolve dan `response.ok` ialah `false`.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  references: [
    {
      title: 'Client-server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'Langkah demi langkah "anatomy of a dynamic request" yang menjadi asas aliran dalam lesson ini.',
    },
    {
      title: 'Overview of HTTP',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      description: 'HTTP sebagai protokol client–server, dan proxy yang boleh berada di tengah-tengah.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'Membuat request dengan fetch, menyemak response.ok, dan mengendalikan error.',
    },
    {
      title: 'How the web works',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      description: 'Client, server dan bahagian di antaranya, secara umum.',
    },
  ],
};
