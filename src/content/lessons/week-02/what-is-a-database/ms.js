// Week 2 · Lesson 1: Apa itu database?  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'what-is-a-database',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Ketahui di mana aplikasi menyimpan datanya, kenapa ia memerlukan database dan bukan sekadar variable atau fail, dan bagaimana database berbeza daripada storan browser yang anda sudah biasa guna.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Database** ialah sistem storan yang menyimpan data secara tersusun, supaya data mudah dicari, distrukturkan dan dikembangkan. Dalam aplikasi web, di sinilah maklumat penting disimpan: buku, pelanggan, pesanan, jumlah stok.',
      },
      {
        type: 'paragraph',
        text: 'Kebanyakan database dalam pembangunan web adalah jenis **relational**: data disimpan dalam **table**, dan anda menggunakannya melalui bahasa yang dipanggil **SQL**. Table ialah koleksi **row** yang bernama. Setiap row dalam table mempunyai **column** bernama yang sama, dan setiap column menyimpan satu jenis data, seperti teks atau nombor.',
      },
      {
        type: 'code',
        language: 'text',
        caption: 'Table "books" Book Shop (data ilustrasi)',
        code: `books
┌────┬──────────────────────┬─────────────┬───────┬───────┐
│ id │ title                │ author      │ price │ stock │
├────┼──────────────────────┼─────────────┼───────┼───────┤
│ 41 │ Clean Code Basics    │ A. Rahman   │ 45.00 │    12 │
│ 42 │ Learning the Web     │ S. Lim      │ 39.90 │     3 │
│ 43 │ Data for Beginners   │ M. Kumar    │ 52.50 │     0 │
└────┴──────────────────────┴─────────────┴───────┴───────┘`,
      },
      {
        type: 'paragraph',
        text: 'Tidak semua database menggunakan table. Database **NoSQL** menyusun data dengan cara lain. Beberapa contoh yang terkenal:',
      },
      {
        type: 'table',
        headers: ['Jenis', 'Cara data disusun', 'Contoh'],
        rows: [
          ['**Relational (SQL)**', 'Table yang terdiri daripada row dan column', 'PostgreSQL, MySQL, MariaDB, SQL Server, SQLite'],
          ['**NoSQL**', 'Struktur lain, seperti dokumen atau pasangan key–value', 'MongoDB, Cassandra, Redis'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Dalam kursus ini',
        text: 'Book Shop menggunakan database relational. Fasa 3 akan membincangkan table, hubungan (relationship) dan SQL dengan terperinci. Lesson ini tentang gambaran besar: untuk apa database wujud.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Hampir setiap skrin yang anda bina memaparkan data yang datang dari database, melalui back-end. Memahami peranan database membantu anda:',
      },
      {
        type: 'list',
        items: [
          '**Faham di mana "kebenaran" berada.** Harga yang dipaparkan dalam component React anda hanyalah salinan. Harga sebenar ialah yang ada dalam database.',
          '**Tahu kenapa sesetengah data tidak boleh kekal di browser sahaja.** Data yang dikongsi ramai pengguna, seperti jumlah stok, mesti disimpan di satu tempat pusat.',
          '**Berbincang dengan developer back-end.** Soalan seperti "table mana yang simpan data ni?" atau "field ni disimpan, atau dikira?" membantu anda dapat jawapan lebih cepat.',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Dalam aplikasi web yang biasa, browser **tidak pernah bercakap terus dengan database**. Back-end berada di tengah-tengah:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Browser', detail: 'Meminta data daripada back-end, contohnya GET /api/books/42' },
          { label: 'Back-end', detail: 'Menyemak request, kemudian bertanya kepada database dalam SQL' },
          { label: 'Database', detail: 'Mencari row yang sepadan dan memulangkannya kepada back-end' },
          { label: 'Back-end', detail: 'Menukar row itu menjadi response, biasanya JSON, dan menghantarnya ke browser' },
        ],
        caption: 'Database menjawab back-end, bukan browser.',
      },
      {
        type: 'paragraph',
        text: 'Soalan yang ditanya oleh back-end dipanggil **query**. Beginilah rupanya. Anda belum perlu belajar SQL; perhatikan sahaja bahawa ia dibaca hampir seperti bahasa Inggeris:',
      },
      {
        type: 'code',
        language: 'sql',
        caption: 'Query yang mungkin dijalankan oleh back-end Book Shop (ilustrasi)',
        code: `SELECT title, price, stock
FROM books
WHERE id = 42;`,
      },
      {
        type: 'paragraph',
        text: 'Database biasanya ialah program tersendiri, iaitu **database server**, yang berjalan berasingan daripada back-end. PostgreSQL dan MySQL berfungsi dengan cara ini. Sesetengah database pula, seperti SQLite, hanyalah satu fail yang dibuka terus oleh aplikasi. Dokumentasi SQLite sendiri menyatakan ia sesuai untuk kebanyakan website yang trafiknya rendah hingga sederhana.',
      },
      {
        type: 'heading',
        text: 'Browser juga ada storan',
      },
      {
        type: 'paragraph',
        text: 'Browser juga boleh menyimpan data pada peranti pengguna, menggunakan `localStorage` (pasangan nama–nilai yang ringkas) atau **IndexedDB** (database penuh di dalam browser). Ini dipanggil **client-side storage**. Ia berguna, tetapi ia perkara yang berbeza:',
      },
      {
        type: 'table',
        headers: ['', 'Database di server', 'Client-side storage'],
        rows: [
          ['**Di mana**', 'Di server, diurus oleh back-end', 'Pada peranti seorang pengguna, dalam satu browser'],
          ['**Siapa boleh lihat data**', 'Semua pengguna, melalui back-end (dengan peraturan kebenaran)', 'Hanya browser itu pada peranti itu'],
          ['**Sesuai untuk**', 'Buku, stok, pesanan, akaun: data penting yang dikongsi', 'Pilihan peribadi seperti bahasa atau tema, salinan offline'],
          ['**Contoh Book Shop**', 'Buku 42 ada 3 naskhah dalam stok', 'Pelanggan ini memilih Bahasa Melayu'],
        ],
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'list',
        items: [
          '**Satu database, banyak skrin.** Katalog, cart, checkout dan page admin semuanya membaca dan menulis ke database yang sama. Apabila staf menukar harga di page admin, pelanggan nampak harga baharu kerana kedua-dua page bertanya kepada sumber yang sama.',
          '**Database berbeza untuk tugas berbeza.** Sesebuah projek mungkin menggunakan database relational untuk pesanan dan key–value store seperti Redis untuk data sementara yang perlu laju. Sebagai developer front-end, anda biasanya hanya nampak API, bukan database di belakangnya.',
          '**Data hidup lebih lama daripada code.** Code diganti setiap kali release, tetapi data dalam database mesti kekal selepas setiap deployment. Sebab itulah perubahan pada table dirancang dengan teliti, dan database di-backup.',
          '**Client-side storage ada had.** MDN menyatakan bahawa browser mengehadkan jumlah data yang boleh disimpan oleh sesebuah site, dan had sebenar berbeza mengikut browser dan tetapan pengguna.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario ilustrasi',
        text: 'Situasi rekaan, berdasarkan kesilapan yang biasa berlaku.',
      },
      {
        type: 'paragraph',
        text: 'Untuk menjadikan katalog Book Shop lebih laju, seorang developer menyimpan senarai buku dalam `localStorage` kali pertama ia dimuatkan, dan membacanya dari situ pada setiap lawatan seterusnya:',
      },
      {
        type: 'code',
        language: 'js',
        code: `// ❌ Salinan yang disimpan digunakan selama-lamanya
const saved = localStorage.getItem('books');
const books = saved
  ? JSON.parse(saved)
  : await fetch('/api/books').then((res) => res.json());

localStorage.setItem('books', JSON.stringify(books));`,
      },
      {
        type: 'paragraph',
        text: 'Seminggu kemudian, staf menaikkan harga buku 42 daripada RM39.90 kepada RM44.90 dan 3 naskhah terakhir habis dijual. Pelanggan yang kembali masih nampak **RM39.90 dan "3 dalam stok"**, kerana browser mereka memaparkan salinan lama. Apabila mereka cuba membuat pesanan, back-end menyemak database sebenar dan menolak pesanan itu.',
      },
      {
        type: 'paragraph',
        text: 'Pengajarannya: **database ialah sumber kebenaran (source of truth); apa-apa yang ada di browser hanyalah salinan yang boleh menjadi lapuk.** Menyimpan salinan untuk kelajuan tidak salah, tetapi mesti ada cara untuk mengemas kininya, dan keputusan penting seperti harga dan stok mesti sentiasa disemak di back-end.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Book Shop perlu menyimpan data berikut:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Harga setiap buku',
          'Berapa naskhah setiap buku yang ada dalam stok',
          'Bahasa pilihan pelanggan (English atau Bahasa Melayu)',
          'Pesanan lepas seorang pelanggan',
          'Sama ada pelanggan telah menutup banner "Penghantaran percuma minggu ini!"',
          'Alamat email pelanggan',
        ],
      },
    ],
    tasks: [
      'Untuk setiap item, tentukan: database di server, client-side storage, atau kedua-duanya?',
      'Untuk satu item yang anda letak dalam database, terangkan apa yang akan jadi jika ia disimpan di browser sahaja.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Database.** Setiap pelanggan mesti nampak harga yang sama, dan staf perlu menukarnya di satu tempat sahaja.',
          '**Database.** Stok dikongsi: apabila seorang pelanggan membeli naskhah terakhir, semua orang lain mesti nampak perubahan itu.',
          '**Client-side storage memadai**, kerana ia pilihan peribadi. Jika pelanggan ada akaun, pasukan mungkin juga menyimpannya dalam database supaya ia ikut pelanggan ke peranti lain.',
          '**Database.** Pesanan ialah rekod perniagaan. Ia mesti kekal walaupun pelanggan mengosongkan browser atau menukar telefon.',
          '**Client-side storage.** Ia hanya melibatkan browser ini, dan tiada kerugian jika ia hilang.',
          '**Database**, dan dilindungi. Data peribadi mesti disimpan dengan selamat di server dan hanya dipaparkan kepada orang yang dibenarkan.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Contoh jawapan untuk tugasan 2:** jika stok hanya disimpan dalam setiap browser, dua pelanggan boleh "membeli" naskhah terakhir yang sama, kerana tiada browser yang tahu apa yang dibuat oleh browser lain.',
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Dalam aplikasi web yang biasa, bagaimana front-end mendapatkan data daripada database?',
      options: [
        'Ia bersambung terus ke database dari browser.',
        'Ia menghantar request kepada back-end, yang membuat query ke database dan menghantar semula hasilnya.',
        'Database menghantar kemas kini ke browser dengan sendirinya.',
        'Ia membaca fail database dari hard drive server.',
      ],
      correctIndex: 1,
      explanation:
        'Back-end berada di antara browser dan database. Ia menyemak request, menjalankan query, dan menghantar semula hanya data yang pengguna dibenarkan lihat.',
    },
    {
      id: 'q2',
      question: 'Kenapa jumlah buku dalam stok patut disimpan dalam database di server, bukan dalam `localStorage`?',
      options: [
        '`localStorage` tidak boleh menyimpan nombor.',
        'Stok dikongsi oleh semua pelanggan, tetapi `localStorage` hanya wujud dalam browser seorang pengguna.',
        'Database sentiasa lebih laju daripada `localStorage`.',
        '`localStorage` dipadam setiap kali page dimuat semula.',
      ],
      correctIndex: 1,
      explanation:
        'Stok ialah data yang dikongsi: setiap pelanggan mesti nampak nombor yang sama, dan setiap pembelian mesti mengemas kininya untuk semua orang. Data dalam `localStorage` hanya kelihatan kepada satu browser pada satu peranti.',
    },
    {
      id: 'q3',
      question: 'Kenyataan manakah yang betul tentang database relational?',
      options: [
        'Ia menyimpan data dalam table, di mana setiap row mempunyai column bernama yang sama.',
        'Ia hanya boleh digunakan oleh aplikasi Java.',
        'Ia menyimpan setiap rekod sebagai fail HTML yang berasingan.',
        'Ia berjalan di dalam browser pengguna.',
      ],
      correctIndex: 0,
      explanation:
        'Database relational menyimpan data dalam table. Setiap table ialah koleksi row yang bernama, dan setiap row mempunyai set column bernama yang sama, setiap satu dengan jenis data tertentu.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  references: [
    {
      title: 'Database (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Database',
      description: 'Definisi ringkas, dengan contoh database relational dan NoSQL.',
    },
    {
      title: 'Concepts (Tutorial, chapter 2.2)',
      source: 'PostgreSQL',
      url: 'https://www.postgresql.org/docs/current/tutorial-concepts.html',
      description: 'Table, row dan column, diterangkan oleh dokumentasi PostgreSQL.',
    },
    {
      title: 'Client-side storage',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Client-side_storage',
      description: 'Cara browser menyimpan data dengan Web Storage dan IndexedDB, dan bandingannya dengan storan di server.',
    },
    {
      title: 'Appropriate Uses For SQLite',
      source: 'SQLite',
      url: 'https://www.sqlite.org/whentouse.html',
      description: 'Beza database berasaskan fail seperti SQLite dengan database client/server seperti PostgreSQL.',
    },
    {
      title: 'Client-server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'Bagaimana website dinamik menggunakan database untuk membina response.',
    },
  ],
};
