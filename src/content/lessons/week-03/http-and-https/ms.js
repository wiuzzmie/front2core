// Week 3 · Lesson 1: HTTP dan HTTPS  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'http-and-https',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Pelajari protokol di sebalik setiap request yang dibuat oleh front-end anda, apa yang ditambah oleh huruf "S" dalam HTTPS, dan kenapa page yang dihantar melalui HTTPS tidak boleh memuatkan data daripada HTTP biasa.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**HTTP** (HyperText Transfer Protocol) ialah set peraturan yang digunakan oleh browser dan server untuk berkomunikasi. MDN menyifatkannya sebagai "asas kepada setiap pertukaran data di Web". Setiap page, imej, script dan panggilan API yang dimuatkan oleh app anda bergerak sebagai mesej HTTP: client menghantar **request**, server menghantar semula **response**.',
      },
      {
        type: 'paragraph',
        text: '**HTTPS** (HTTP Secure) ialah protokol yang sama, tetapi dihantar melalui sambungan yang **disulitkan** (encrypted). Penyulitan itu disediakan oleh **TLS** (Transport Layer Security), pengganti kepada SSL yang lebih lama.',
      },
      {
        type: 'table',
        headers: ['', 'HTTP', 'HTTPS'],
        rows: [
          ['**Alamat bermula dengan**', '`http://`', '`https://`'],
          ['**Port lalai**', '80', '443'],
          ['**Boleh dibaca orang lain dalam rangkaian?**', 'Ya: mesej bergerak tanpa disulitkan', 'Tidak: TLS menyulitkan komunikasi'],
          ['**Boleh diubah orang lain semasa dalam perjalanan?**', 'Ya', 'Tidak: TLS mengesan sebarang pengubahan'],
          ['**Membuktikan identiti server?**', 'Tidak', 'Ya: server mesti menunjukkan sijil (certificate) yang sah'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Mesej sama, terowong dilindungi',
        text: 'HTTPS tidak mengubah rupa request atau response. `GET /api/books/42` adalah sama dalam kedua-duanya. HTTPS mengubah **cara ia bergerak**: di dalam sambungan bersulit yang hanya boleh dibaca oleh browser dan server sebenar.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'list',
        items: [
          '**Privasi.** Dengan HTTP biasa, sesiapa sahaja di sepanjang laluan, seperti rangkaian Wi-Fi kafe, boleh membaca apa yang dihantar dan diterima oleh pengguna, termasuk password dan data peribadi.',
          '**Integriti.** Dengan HTTP biasa, seseorang di tengah-tengah boleh mengubah page, contohnya menyuntik iklan atau script berbahaya. HTTPS menghalang perkara ini.',
          '**Feature browser memerlukannya.** Banyak web API yang berkuasa hanya berfungsi dalam **secure context**: page yang dimuatkan melalui HTTPS, atau dari mesin anda sendiri (`localhost`).',
          '**Request anda boleh disekat.** Page HTTPS yang cuba mengambil data melalui HTTP biasa mungkin disekat oleh browser. Ini bug sebenar yang anda akan jumpa.',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Antara browser dan server, mesej melalui banyak mesin yang anda tidak kawal: router Wi-Fi, penyedia internet, dan banyak lagi. Beginilah rupa setiap protokol pada pandangan seseorang yang memerhati di sepanjang laluan itu:',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Apa yang boleh dilihat oleh pemerhati dalam rangkaian (dipermudahkan)',
        code: `HTTP  (boleh dibaca sesiapa di sepanjang laluan)
  POST /login
  {"email":"aina@example.com","password":"secret123"}

HTTPS (disulitkan dengan TLS)
  ▒▒▓▒░▓▓▒░▒▓▓▒▒░░▓▒▓▒▒░▓▒░░▒▓▓▒▒▓░▒▓▒▓▓▒░▒▒▓▒░▓▓▒░▓`,
      },
      {
        type: 'paragraph',
        text: 'Untuk membina sambungan HTTPS, browser dan server terlebih dahulu bersetuju tentang penyulitan, dan server membuktikan siapa dirinya:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Sambung', detail: 'Browser bersambung ke server, secara lalai pada port 443' },
          { label: 'Sijil', detail: 'Server menunjukkan sijil digitalnya, yang mengesahkan identitinya' },
          { label: 'Semak', detail: 'Browser menyemak sijil itu. Jika tidak sah, browser memaparkan amaran keselamatan dan bukan page' },
          { label: 'Sulitkan', detail: 'Kedua-dua pihak menyediakan kunci penyulitan. Mulai saat ini, setiap mesej HTTP disulitkan' },
          { label: 'Berbual HTTP', detail: 'Request dan response HTTP biasa mengalir di dalam sambungan bersulit itu' },
        ],
        caption: 'Gambaran ringkas bagaimana sambungan HTTPS bermula.',
      },
      {
        type: 'heading',
        text: 'HTTP tidak ada ingatan',
      },
      {
        type: 'paragraph',
        text: 'HTTP bersifat **stateless**: setiap request berdiri sendiri, dan server tidak mengingati request sebelumnya secara automatik. Ini akan menjadikan cart mustahil, jadi web menambah **cookie**: cebisan kecil data yang server minta browser hantar semula bersama request seterusnya. Beginilah server tahu "ini pelanggan yang sama seperti tadi". Anda akan jumpa cookie lagi apabila kita melihat header.',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**HTTPS di mana-mana.** Website dan API di production patut menggunakan HTTPS, walaupun ia tidak mengendalikan data sensitif. Setiap request yang tidak dilindungi boleh mendedahkan sesuatu tentang pengguna.',
          '**Sijil ialah sebahagian daripada setup.** Pasukan, atau platform hosting, mesti memasang sijil yang sah dan memperbaharuinya sebelum tamat tempoh. Sijil yang tamat tempoh menyebabkan browser memaparkan amaran satu page penuh.',
          '**`localhost` dikira selamat.** Semasa pembangunan anda biasanya menggunakan `http://localhost:5173` biasa, namun feature secure context tetap berfungsi, kerana browser menganggap alamat tempatan sebagai selamat. Sebab itulah sesetengah bug hanya muncul selepas deployment.',
          '**Mixed content disekat.** Pada page HTTPS, browser menyekat request tidak selamat untuk script dan data, dan cuba menaik taraf imej, audio dan video kepada HTTPS.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario ilustrasi',
        text: 'Butiran rekaan; tingkah laku browser adalah benar.',
      },
      {
        type: 'paragraph',
        text: 'Front-end Book Shop di-deploy di `https://bookshop.example`. Code katalog memanggil API seperti ini:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('http://api.bookshop.example/api/books');
//                            ^^^^ HTTP biasa`,
      },
      {
        type: 'paragraph',
        text: 'Katalog kosong. Console browser memaparkan error **Mixed Content** yang menyatakan request itu disekat, dan request tersebut tiada response dalam tab Network. Oleh kerana request tidak pernah selesai, `fetch` reject dan blok `catch` berjalan.',
      },
      {
        type: 'paragraph',
        text: 'Penyelesaiannya ialah memanggil API melalui HTTPS: `https://api.bookshop.example/api/books`. Server API tentunya mesti menyokong HTTPS, dengan sijil yang sah. Pengajarannya: **page HTTPS hanya boleh berkomunikasi dengan selamat bersama servis HTTPS.**',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Seorang pelanggan menggunakan Wi-Fi percuma di sebuah kafe. Pertimbangkan empat situasi ini:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Mereka log masuk ke sebuah kedai di `http://cheap-books.example/login`.',
          'Mereka log masuk ke Book Shop di `https://bookshop.example/login`.',
          'Mereka melawat `https://old-shop.example` dan browser memaparkan amaran satu page penuh: "Your connection is not private".',
          'Mereka melayari `http://recipes.example`, yang tiada login dan tiada borang.',
        ],
      },
    ],
    tasks: [
      'Untuk setiap situasi: apa yang boleh dilihat atau diubah oleh orang lain dalam rangkaian kafe itu?',
      'Dalam situasi 3, apa yang cuba dielakkan oleh browser daripada berlaku kepada pelanggan?',
      'Adakah situasi 4 selamat kerana tiada rahsia di laman itu? Terangkan.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Tidak selamat.** Email dan password bergerak tanpa disulitkan, jadi sesiapa yang memerhati rangkaian boleh membacanya, malah mengubah page itu.',
          '**Dilindungi.** Mesej disulitkan dengan TLS. Orang lain boleh nampak bahawa sambungan wujud, tetapi bukan password atau datanya.',
          '**Semakan sijil gagal.** Sijil mungkin sudah tamat tempoh, atau server itu mungkin bukan seperti yang didakwanya. Browser berhenti sebelum menghantar apa-apa, supaya pelanggan tidak tertipu berkomunikasi dengan penyamar.',
          '**Tidak juga.** Kandungan masih boleh dibaca, yang mendedahkan apa yang pengguna baca, dan ia boleh **diubah**: penyerang boleh menyuntik iklan atau script. Sebab itulah setiap laman patut menggunakan HTTPS.',
        ],
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Apa yang ditambah oleh HTTPS kepada HTTP?',
      options: [
        'Page dimuatkan dengan lebih laju.',
        'Penyulitan dan semakan identiti server, menggunakan TLS.',
        'Format request yang berbeza.',
        'Login automatik untuk pengguna.',
      ],
      correctIndex: 1,
      explanation:
        'HTTPS ialah HTTP yang dihantar melalui sambungan TLS. TLS menyulitkan komunikasi, mengesan pengubahan, dan mewajibkan server menunjukkan sijil yang sah. Mesej HTTP itu sendiri tetap sama.',
    },
    {
      id: 'q2',
      question: 'App anda berfungsi di `http://localhost:5173`, tetapi selepas di-deploy ke `https://…`, `fetch` ke API `http://` gagal. Apakah punca yang paling mungkin?',
      options: [
        'API sedang down.',
        'Browser menyekat request tidak selamat (HTTP) daripada page selamat (HTTPS): mixed content.',
        '`fetch` tidak berfungsi di production.',
        'Port 5173 ditutup di production.',
      ],
      correctIndex: 1,
      explanation:
        'Page HTTPS yang meminta data melalui HTTP biasa sedang memuatkan mixed content, dan browser menyekat request jenis itu. Gunakan HTTPS untuk API juga.',
    },
    {
      id: 'q3',
      question: 'HTTP bersifat "stateless". Apakah maksudnya?',
      options: [
        'HTTP tidak boleh menghantar sebarang data.',
        'Setiap request berdiri sendiri; server tidak mengingati request sebelumnya secara automatik.',
        'Server tidak pernah menyimpan apa-apa dalam database.',
        'HTTP hanya berfungsi tanpa login.',
      ],
      correctIndex: 1,
      explanation:
        'Tiada hubungan terbina antara dua request. Mekanisme seperti cookie ditambah di atasnya supaya server boleh mengenali pengguna yang sama merentasi request.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  references: [
    {
      title: 'Overview of HTTP',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      description: 'Apa itu HTTP, bagaimana client dan server menggunakannya, dan kenapa ia stateless.',
    },
    {
      title: 'HTTPS (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/HTTPS',
      description: 'Definisi ringkas HTTPS.',
    },
    {
      title: 'Transport Layer Security (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/TLS',
      description: 'Apa yang dibuat oleh TLS, dan kenapa server memerlukan sijil yang sah.',
    },
    {
      title: 'Mixed content',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content',
      description: 'Kenapa browser menyekat atau menaik taraf request HTTP daripada page HTTPS.',
    },
    {
      title: 'Secure contexts',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts',
      description: 'Feature mana yang memerlukan HTTPS, dan kenapa localhost dikira selamat.',
    },
    {
      title: 'Why HTTPS matters',
      source: 'web.dev',
      url: 'https://web.dev/articles/why-https-matters',
      description: 'Kenapa setiap laman memerlukan HTTPS, walaupun tanpa data sensitif. (Diterbitkan 2015, masih relevan.)',
    },
  ],
};
