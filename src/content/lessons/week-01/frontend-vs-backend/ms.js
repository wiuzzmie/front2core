// Week 1 · Lesson 2: Front-End vs Back-End  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'frontend-vs-backend',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Fahami perbezaan sebenar antara front-end dan back-end: bukan bahasa pengaturcaraan atau framework, tetapi di mana code berjalan, siapa yang mengawal environment itu, dan apa tanggungjawab setiap bahagian.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'Setiap aplikasi web terbahagi kepada dua bahagian. **Front-end** ialah code yang berjalan pada peranti pengguna, di dalam browser. **Back-end** ialah code yang berjalan pada **server** yang dikawal oleh pasukan anda. MDN memanggilnya **client-side code** dan **server-side code**. Anda akan mendengar keempat-empat istilah ini di tempat kerja, dan semuanya merujuk kepada pembahagian yang sama.',
      },
      {
        type: 'paragraph',
        text: 'Cara paling berguna untuk membezakannya ialah dengan bertanya satu soalan: **di mana code ini berjalan?** Jadual di bawah membandingkan kedua-dua bahagian.',
      },
      {
        type: 'table',
        headers: ['', 'Front-end (client-side)', 'Back-end (server-side)'],
        rows: [
          ['**Di mana ia berjalan**', 'Dalam browser pengguna, pada telefon atau komputer mereka', 'Pada server, biasanya sebuah komputer di pusat data (data centre)'],
          ['**Siapa mengawal environment**', 'Pengguna: anda tidak boleh memilih browser, peranti atau rangkaian mereka', 'Pasukan anda: anda memilih mesin, bahasa pengaturcaraan dan versinya'],
          ['**Tugas utama**', 'Memaparkan antara muka dan bertindak balas kepada pengguna: susun atur, interaksi, maklum balas pantas', 'Menentukan data apa yang dihantar, mengesahkan request, menyimpan dan membaca data, mengawal akses'],
          ['**Boleh mengakses**', 'Page (`document`, `window`) dan feature browser seperti `fetch`. Akses yang sangat terhad kepada fail dalam peranti', 'Sistem operasi server, fail, database dan kunci rahsia (secret keys)'],
          ['**Bahasa yang biasa digunakan**', 'HTML, CSS, JavaScript (selalunya dengan React)', 'Banyak pilihan, contohnya PHP, Python, Ruby, C# atau JavaScript (Node.js)'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Bahasa sama, tempat berbeza',
        text: 'JavaScript boleh berjalan di kedua-dua bahagian. Node.js menjalankan JavaScript di luar browser, iaitu di server. Bahasanya sama, tetapi environmentnya berbeza: di server tiada `document` atau `window`, dan di browser tiada akses terus kepada fail-fail server.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Mengetahui code itu milik bahagian mana membantu anda membuat tiga keputusan harian:',
      },
      {
        type: 'list',
        items: [
          '**Di mana meletakkan logic.** Apa-apa yang mesti dipercayai (harga, kebenaran akses, had stok) perlu berada di back-end, kerana code front-end boleh diperiksa dan dipintas.',
          '**Di mana mencari bug.** Jika data dalam response server sudah salah, membetulkan component React tidak akan membantu.',
          '**Dengan siapa perlu berbincang.** "API memulangkan jumlah yang salah" yang jelas menjimatkan masa berbanding "page checkout salah".',
        ],
      },
      {
        type: 'paragraph',
        text: 'Ia juga melindungi anda daripada satu kesilapan biasa pemula: **menyembunyikan data tidak sama dengan melindunginya**. Jika server menghantar sesuatu nilai ke browser, pengguna boleh melihatnya dalam DevTools, walaupun component anda tidak pernah memaparkannya di skrin.',
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Kedua-dua bahagian tidak pernah berkongsi variable atau memori. Ia adalah program berasingan pada mesin berasingan, dan hanya berkomunikasi dengan menghantar **request** dan **response** melalui rangkaian. Begini cara Book Shop memaparkan page butiran sebuah buku:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Front-end', detail: 'Memaparkan "Loading…" dan meminta buku itu: GET /api/books/42' },
          { label: 'Back-end', detail: 'Menerima request dan menyemak sama ada buku 42 wujud' },
          { label: 'Back-end', detail: 'Membaca buku itu dari database dan memilih medan (field) mana yang hendak dihantar' },
          { label: 'Back-end', detail: 'Menghantar response: buku itu dalam bentuk JSON, atau error jika tidak dijumpai' },
          { label: 'Front-end', detail: 'Memaparkan tajuk, harga dan stok, atau mesej error' },
        ],
        caption: 'Setiap bahagian membuat kerjanya sendiri. Satu-satunya yang dihantar antara mereka ialah request dan response.',
      },
      {
        type: 'paragraph',
        text: 'Lihat langkah 3: back-end **memilih medan mana yang hendak dihantar**. Katakan table `books` juga menyimpan `supplierPrice`, iaitu harga yang kedai bayar kepada pembekal. Itu data dalaman perniagaan. Back-end mesti mengecualikannya daripada response. Jika ia dimasukkan, mana-mana pelanggan boleh membacanya dalam tab Network, tidak kira apa yang dipaparkan oleh code React anda.',
      },
      {
        type: 'code',
        language: 'json',
        caption: 'Apa yang back-end hantar untuk buku 42. Medan dalaman seperti supplierPrice sengaja tidak dimasukkan.',
        code: `{
  "id": 42,
  "title": "The Quiet Server",
  "price": 39.9,
  "stock": 3
}`,
      },
      {
        type: 'callout',
        variant: 'illustrative',
        text: 'Alamat `/api/books/42`, medan `supplierPrice` dan JSON di atas direka untuk Book Shop. Prinsipnya pula benar: server yang menentukan maklumat apa yang browser terima.',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'Dalam projek sebenar, sempadan antara front-end dan back-end biasanya ialah sebuah **API**: senarai request yang dipersetujui yang boleh dibuat oleh front-end, dan response yang akan diterimanya. Anda akan mempelajari API dengan lebih mendalam dalam Fasa 2. Buat masa ini, perhatikan bagaimana sempadan ini membentuk kerja harian:',
      },
      {
        type: 'list',
        items: [
          '**Merancang feature:** pasukan bersetuju apa yang API akan hantar sebelum kedua-dua pihak mula membina, supaya mereka boleh bekerja serentak.',
          '**Validation berlaku dua kali:** front-end menyemak borang untuk maklum balas pantas, dan back-end menyemak data yang sama sekali lagi, kerana request boleh dihantar tanpa menggunakan borang.',
          '**Laporan bug menyebut bahagian:** "Response untuk buku 42 ada `stock: 0`" menunjuk ke back-end; "response betul tetapi page menunjukkan 0" menunjuk ke front-end.',
          '**Full-stack developer** bekerja di kedua-dua bahagian, tetapi mereka tetap berfikir dalam dua environment yang berasingan.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Sempadannya ialah di mana code berjalan, bukan alatnya',
        text: 'Sesetengah setup React moden menjalankan sebahagian code React anda di server. Dokumentasi React sendiri menerangkan **Server Components**, yang di-render dalam environment yang berasingan daripada browser. Jadi "React = front-end" tidak selalunya benar. Bertanya "di mana code ini berjalan?" tetap memberi jawapan yang betul.',
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario rekaan',
        text: 'Tugasan ini direka untuk menunjukkan bagaimana satu feature terbahagi kepada kedua-dua bahagian.',
      },
      {
        type: 'paragraph',
        text: 'Tiket anda berbunyi: **"Paparkan \'Only X left!\' di page buku apabila stok kurang daripada 5."** Nampak seperti perubahan front-end yang kecil. Developer yang sedar akan sistem akan memecahkannya dahulu:',
      },
      {
        type: 'table',
        headers: ['Kerja front-end', 'Soalan untuk back-end'],
        rows: [
          ['Paparkan mesej apabila `stock < 5`', 'Adakah response API memang mengandungi `stock`?'],
          ['Reka bentuk badge dan di mana ia dipaparkan', 'Adakah `stock` sentiasa terkini, atau salinan yang dikemas kini sekali sehari?'],
          ['Kendalikan `stock: 0` secara berbeza ("Out of stock")', 'Siapa yang menentukan nombor 5? Adakah ia peraturan perniagaan yang tetap, atau tetapan yang staf boleh ubah?'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Jika API tidak menghantar `stock`, "perubahan front-end yang kecil" itu memerlukan kerja back-end juga. Bertanya soalan-soalan ini **sebelum** anda bermula mengelakkan anda menyedarinya di pertengahan jalan.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Pasukan Book Shop sedang merancang page checkout. Berikut ialah lapan tanggungjawab. Tentukan setiap satu milik bahagian mana: **front-end**, **back-end**, atau **kedua-duanya**.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Paparkan spinner semasa pesanan sedang dihantar',
          'Semak sama ada kod kupon sah',
          'Kira jumlah amaun yang akan dicaj',
          'Pastikan page checkout boleh digunakan dengan baik di telefon',
          'Hantar e-mel pengesahan pesanan',
          'Semak sama ada medan e-mel kelihatan seperti alamat e-mel',
          'Ingat buku apa yang ada dalam cart antara lawatan',
          'Tentukan pesanan mana yang pelanggan dibenarkan untuk melihat',
        ],
      },
    ],
    tasks: [
      'Labelkan setiap tanggungjawab sebagai front-end, back-end atau kedua-duanya.',
      'Untuk setiap satu yang anda labelkan "kedua-duanya", terangkan apa yang dilakukan oleh setiap bahagian.',
      'Satu item tiada satu jawapan yang betul. Item yang mana, dan soalan apa yang anda akan tanya kepada pasukan?',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Front-end.** Ia semata-mata tentang apa yang pengguna lihat semasa menunggu.',
          '**Back-end** (front-end boleh memaparkan hasilnya). Kod yang sah dan peraturannya berada di server, dan semakan dalam browser boleh dipintas.',
          '**Back-end.** Front-end boleh **memaparkan** jumlah, tetapi amaun yang sebenarnya dicaj mesti dikira oleh server.',
          '**Front-end.** Susun atur dan responsiveness ialah soal paparan.',
          '**Back-end.** Server yang menghantarnya, selalunya melalui perkhidmatan e-mel luar, selepas pesanan disimpan.',
          '**Kedua-duanya.** Front-end menyemak format untuk maklum balas pantas; back-end menyemak sekali lagi kerana request boleh melangkau borang.',
          '**Bergantung.** Lihat di bawah.',
          '**Back-end.** Kawalan akses mesti dikuatkuasakan di server. Menyembunyikan pesanan di UI tidak mencukupi.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Item yang tiada satu jawapan ialah nombor 7.** Cart boleh disimpan dalam browser (contohnya dalam `localStorage`) atau di server dalam database. Pilihan yang betul bergantung pada satu keperluan: **adakah cart perlu mengikut pelanggan ke peranti lain?** Jika ya, ia mesti berada di back-end. Ini soalan untuk product owner, bukan sekadar pilihan teknikal.',
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question:
        'Response API untuk sebuah buku mengandungi `supplierPrice`, tetapi component React anda tidak pernah memaparkannya. Adakah harga dalaman itu dilindungi?',
      options: [
        'Ya, kerana ia tidak dipaparkan di skrin.',
        'Ya, kerana JavaScript di production telah di-minify.',
        'Tidak. Sesiapa pun boleh membaca response itu dalam DevTools, jadi back-end tidak patut menghantarnya.',
        'Tidak, tetapi menyembunyikannya dengan CSS akan menyelesaikannya.',
      ],
      correctIndex: 2,
      explanation:
        'Semua yang dihantar oleh server sampai ke browser pengguna dan boleh dibaca dalam tab Network. Tidak memaparkan sesuatu nilai, minify code atau menyembunyikannya dengan CSS tidak membuangnya daripada response. Hanya back-end yang boleh melindungi data, iaitu dengan tidak menghantarnya.',
    },
    {
      id: 'q2',
      question: 'Kenyataan mana tentang JavaScript di front-end dan back-end yang benar?',
      options: [
        'JavaScript hanya boleh berjalan dalam browser.',
        'Node.js menjalankan JavaScript di luar browser, tetapi objek seperti `document` dan `window` tidak wujud di sana.',
        'JavaScript di back-end boleh mengubah page pengguna secara terus melalui DOM.',
        'Back-end mesti ditulis dalam JavaScript jika front-end menggunakan React.',
      ],
      correctIndex: 1,
      explanation:
        'Node.js menjalankan JavaScript di server, di mana objek browser seperti `document` dan `window` tidak wujud. Back-end hanya boleh mempengaruhi page dengan menghantar response; ia tidak boleh menyentuh DOM. Dan back-end boleh ditulis dalam mana-mana bahasa server, tidak kira apa yang digunakan oleh front-end.',
    },
    {
      id: 'q3',
      question:
        'Borang checkout sudah menyemak bahawa kuantiti adalah antara 1 dan 10. Patutkah back-end menyemaknya sekali lagi?',
      options: [
        'Tidak, menyemak dua kali ialah kerja yang sia-sia.',
        'Ya, kerana request boleh dihantar ke server tanpa menggunakan borang.',
        'Hanya apabila pengguna belum log masuk.',
        'Hanya dalam environment production.',
      ],
      correctIndex: 1,
      explanation:
        'Semakan di front-end adalah untuk kemudahan pengguna. Semakan di back-end adalah untuk ketepatan dan keselamatan, kerana sesiapa pun boleh menghantar request secara terus, contohnya dari DevTools atau sebuah skrip, dan melangkau borang sepenuhnya.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  // Titles are the real page titles (English). Descriptions are translated.
  references: [
    {
      title: 'What is JavaScript?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript',
      description: 'Lihat bahagian "Server-side versus client-side code" untuk definisi MDN tentang kedua-dua bahagian.',
    },
    {
      title: 'Introduction to the server side',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction',
      description: 'Bagaimana code client-side dan server-side berbeza dari segi tujuan, bahasa dan environment.',
    },
    {
      title: 'Differences between Node.js and the Browser',
      source: 'Node.js',
      url: 'https://nodejs.org/learn/getting-started/differences-between-nodejs-and-the-browser',
      description: 'JavaScript yang sama, environment berbeza: apa yang wujud dalam browser tetapi tiada dalam Node.js, dan sebaliknya.',
    },
    {
      title: 'Client-side form validation',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
      description: 'Kenapa validation dalam browser mesti diulang di server.',
    },
    {
      title: 'Server Components',
      source: 'React',
      url: 'https://react.dev/reference/rsc/server-components',
      description: 'Pilihan: bagaimana sesetengah component React di-render di luar browser.',
    },
  ],
};
