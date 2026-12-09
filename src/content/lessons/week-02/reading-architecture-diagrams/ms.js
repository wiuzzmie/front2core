// Week 2 · Lesson 3: Membaca rajah seni bina asas  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'reading-architecture-diagrams',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Belajar membaca rajah kotak-dan-anak-panah yang digunakan pasukan untuk menerangkan sesebuah sistem. Gunakan idea C4 model untuk mengenal pasti bahagian-bahagiannya, mengikut satu tindakan pengguna melaluinya, dan mengesan apa yang tidak diberitahu oleh rajah itu.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Rajah seni bina** (architecture diagram) ialah gambar sesebuah sistem perisian: bahagian utamanya, orang dan sistem lain di sekelilingnya, dan cara semuanya bersambung. Ia peta yang anda bayangkan dalam kepala sepanjang dua lesson lepas, dilukis di atas kertas.',
      },
      {
        type: 'paragraph',
        text: 'Tiada satu notasi rasmi, tetapi pendekatan yang banyak digunakan ialah **C4 model**, dicipta oleh Simon Brown. Ia menerangkan sistem pada "tahap zoom" yang berbeza. Dua yang paling kerap anda jumpa ialah:',
      },
      {
        type: 'table',
        headers: ['Rajah', 'Menunjukkan', 'Pembaca'],
        rows: [
          ['**System context**', 'Sistem anda sebagai satu kotak, bersama penggunanya dan sistem lain yang ia bergantung', 'Semua orang, teknikal atau tidak'],
          ['**Container**', 'Bahagian dalam sistem anda: aplikasi dan storan data, dan cara ia berkomunikasi', 'Developer, arkitek, staf operasi dan sokongan'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '"Container" bukan bermaksud Docker',
        text: 'Dalam C4, **container** ialah sesuatu yang mesti berjalan supaya sistem berfungsi: sebuah aplikasi atau storan data. App React (single-page app), API Node.js dan database PostgreSQL semuanya container. Nama itu tiada kaitan dengan Docker container.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Rajah ialah cara pasukan menerangkan sistem dengan cepat: semasa onboarding, semakan reka bentuk, perbincangan insiden dan dokumentasi. Kebolehan membacanya membolehkan anda:',
      },
      {
        type: 'list',
        items: [
          '**Memahami projek baharu dengan cepat**, dalam beberapa minit dan bukannya beberapa hari.',
          '**Nampak di mana kerja anda berada.** App React anda hanyalah satu kotak; rajah itu menunjukkan semua yang ia bergantung.',
          '**Bertanya soalan yang lebih baik.** Rajah selalunya mendedahkan perkara yang belum ditulis sesiapa, seperti servis mana yang menghantar email.',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Berikut ialah container diagram bagi Book Shop, dilukis sebagai teks. Setiap kotak menunjukkan **nama**, **jenis dan teknologi**, dan **penerangan** ringkas. Setiap anak panah ada **label** yang menyatakan apa yang ia buat dan bagaimana:',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Container diagram bagi Book Shop (ilustrasi)',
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
        text: 'Baca mana-mana rajah mengikut turutan ini:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Tajuk dan petunjuk (key).** Apa yang ditunjukkan oleh rajah ini, dan apa maksud bentuk, warna dan gaya garisan? C4 mengesyorkan setiap rajah ada kedua-duanya.',
          '**Orang.** Siapa yang menggunakan sistem ini? Di sini: pelanggan.',
          '**Sempadan (boundary).** Apa yang berada di dalam sistem "kita", dan apa milik pihak lain? Penyedia pembayaran dan servis email berada di luar: syarikat lain yang mengendalikannya.',
          '**Kotak.** Untuk setiap satu: apa ia, teknologi apa, apa tugasnya?',
          '**Anak panah.** Ikut satu tindakan pengguna dari mula hingga akhir, sambil membaca setiap label.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Anak panah menghala satu arah',
        text: 'C4 mengesyorkan setiap anak panah menghala satu arah dan dilabel dengan tujuannya, sebaik-baiknya dengan perkataan yang lebih spesifik daripada "Uses". Anak panah biasanya menunjukkan **siapa memanggil siapa**: API memanggil database, bukan sebaliknya. Response kembali melalui garisan yang sama tanpa anak panah sendiri.',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Rajah sebenar selalunya tidak lengkap.** Ia dilukis oleh manusia, pada satu masa tertentu. Tiada petunjuk, anak panah tanpa label atau kotak yang sudah lapuk ialah perkara biasa. Anggap rajah sebagai titik permulaan dan sahkan dengan pasukan.',
          '**Rajah berbeza untuk soalan berbeza.** Container diagram tidak banyak menceritakan tentang **deployment**: server, load balancer, salinan database. C4 mencadangkan deployment diagram yang berasingan untuk itu, satu bagi setiap environment.',
          '**Rajah untuk aliran.** Untuk menerangkan satu feature langkah demi langkah, pasukan melukis **sequence** atau **dynamic** diagram dengan langkah bernombor, seperti contoh "Add to cart" dalam lesson sebelum ini.',
          '**Melukis juga satu kemahiran.** Apabila anda menyertai projek yang tiada rajah, melakar sendiri dan bertanya "betul tak ni?" ialah salah satu cara paling cepat untuk memahami sistem itu.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Panduan ilustrasi',
        text: 'Menggunakan rajah Book Shop di atas.',
      },
      {
        type: 'paragraph',
        text: 'Tugasan anda: terangkan apa yang berlaku apabila pelanggan **membuat pesanan**. Mengikut anak panah:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Customer → Web App.** Pelanggan klik "Place order" dalam app React.',
          '**Web App → API Application** (JSON/HTTPS). App menghantar pesanan kepada API.',
          '**API Application → Database** (SQL). API menyemak stok dan harga.',
          '**API Application → Payment Provider** (JSON/HTTPS). API meminta penyedia mengecaj kad.',
          '**API Application → Database** (SQL). Jika pembayaran berjaya, API menyimpan pesanan.',
          '**API Application → Email Service** (JSON/HTTPS). API meminta servis itu menghantar email pengesahan.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Perhatikan bahawa rajah menunjukkan **sambungan mana yang wujud**, tetapi bukan **turutan** langkah-langkahnya. Langkah 3–6 datang daripada pengetahuan tentang peraturan perniagaan ("pesanan hanya disahkan selepas pembayaran berjaya"), bukan daripada gambar. Itu soalan yang baik untuk disahkan dengan pasukan.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Seorang rakan sekerja menghantar rajah projek lain kepada anda, iaitu app penghantaran makanan:',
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
      'Senaraikan apa yang rajah ini beritahu anda.',
      'Senaraikan sekurang-kurangnya empat perkara yang tidak diberitahu, yang anda akan tanya.',
      'Bahagian mana yang anda rasa dikendalikan oleh syarikat lain? Sejauh mana anda boleh pasti daripada rajah ini?',
    ],
    guidance: [
      {
        type: 'paragraph',
        text: '**Apa yang ia beritahu:** ada mobile app dan website admin; kedua-duanya memanggil satu back-end; back-end menggunakan database dan sesuatu yang dipanggil "Maps".',
      },
      {
        type: 'paragraph',
        text: '**Soalan yang baik untuk ditanya**, menggunakan senarai semak C4:',
      },
      {
        type: 'list',
        items: [
          'Tiada tajuk atau petunjuk. Apa maksud kotak dan anak panah?',
          'Apa teknologi setiap bahagian? (React Native? Node.js? PostgreSQL?)',
          'Apa yang dibuat oleh setiap anak panah, dan melalui protokol apa? Tiada satu pun yang dilabel.',
          'Siapa yang menggunakan setiap app? Tiada orang dalam rajah.',
          'Di mana sempadan sistem? Apa yang dimiliki oleh pasukan ini?',
          'Bagaimana pembayaran dikendalikan? Adakah sesuatu tertinggal?',
        ],
      },
      {
        type: 'paragraph',
        text: '**"Maps"** mungkin servis luar, seperti API peta pihak ketiga, tetapi rajah itu tidak menyatakannya. Tanpa sempadan atau label, anda tidak boleh pasti. Tanya.',
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Dalam C4 model, apakah "container"?',
      options: [
        'Docker container.',
        'Aplikasi atau storan data yang mesti berjalan supaya sistem berfungsi, seperti app React atau database.',
        '`<div>` yang membungkus component lain.',
        'Server fizikal di pusat data.',
      ],
      correctIndex: 1,
      explanation:
        'C4 menggunakan "container" untuk mana-mana aplikasi atau storan data dalam sistem, tanpa mengira cara ia di-deploy. Nama itu tiada kaitan dengan Docker.',
    },
    {
      id: 'q2',
      question: 'Satu anak panah dari "API Application" ke "Database", berlabel "Reads and writes (SQL)". Apa yang ia beritahu anda?',
      options: [
        'Database menghantar data kepada API setiap kali ia berubah.',
        'API memanggil database menggunakan SQL, untuk membaca dan menulis data.',
        'Kedua-duanya berada pada server fizikal yang sama.',
        'Database berada di luar sistem.',
      ],
      correctIndex: 1,
      explanation:
        'Anak panah biasanya menunjukkan siapa memanggil siapa, dan label menyatakan apa dan bagaimana. API memulakan perbualan; database menjawab.',
    },
    {
      id: 'q3',
      question: 'Soalan manakah yang biasanya TIDAK dapat dijawab oleh container diagram?',
      options: [
        'Aplikasi dan storan data apa yang membentuk sistem ini?',
        'Teknologi apa yang digunakan?',
        'Berapa banyak server yang menjalankan API di production, dan di belakang load balancer mana?',
        'Bahagian mana yang berkomunikasi antara satu sama lain?',
      ],
      correctIndex: 2,
      explanation:
        'Container diagram tidak memasukkan butiran deployment seperti server dan load balancer, kerana ia berbeza antara environment. C4 mencadangkan deployment diagram yang berasingan untuk itu.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  references: [
    {
      title: 'The C4 model for visualising software architecture',
      source: 'C4 model',
      url: 'https://c4model.com/',
      description: 'Laman rasmi oleh Simon Brown: tahap zoom dan rajah-rajah sokongan.',
    },
    {
      title: 'Container diagram',
      source: 'C4 model',
      url: 'https://c4model.com/diagrams/container',
      description: 'Apa yang ditunjukkan oleh container diagram, untuk siapa, dan apa yang ditinggalkan.',
    },
    {
      title: 'Container (abstraction)',
      source: 'C4 model',
      url: 'https://c4model.com/abstractions/container',
      description: 'Apa yang dikira sebagai container, dan kenapa ia tidak sama dengan Docker container.',
    },
    {
      title: 'Notation',
      source: 'C4 model',
      url: 'https://c4model.com/diagrams/notation',
      description: 'Cadangan untuk tajuk, petunjuk, jenis elemen dan anak panah berlabel.',
    },
    {
      title: 'System context diagram',
      source: 'C4 model',
      url: 'https://c4model.com/diagrams/system-context',
      description: 'Paparan zoom-out: sistem anda, penggunanya dan sistem di sekelilingnya.',
    },
  ],
};
