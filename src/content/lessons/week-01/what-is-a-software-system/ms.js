// Week 1 · Lesson 1: Apa itu sistem perisian?  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js
// (same sections, block types, checkpoint ids and answers, reference URLs).
// `npm run check:content` verifies this.

export default {
  id: 'what-is-a-software-system',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'Lihat aplikasi web sebagai sekumpulan bahagian yang bersambung (front-end, back-end, database, perkhidmatan luar dan infrastruktur), bukan sekadar skrin yang anda bina.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Sistem perisian** (software system) ialah sekumpulan bahagian yang bekerjasama untuk melakukan kerja yang berguna bagi manusia. Page yang anda bina dengan React ialah satu bahagian yang penting, tetapi ia bukan keseluruhan sistem. Dalam kebanyakan aplikasi web, di sebalik page itu ada code yang berjalan di server, tempat data disimpan, dan sambungan antara semuanya.',
      },
      {
        type: 'paragraph',
        text: 'Kebanyakan aplikasi web yang anda akan bangunkan terdiri daripada bahagian teras yang sama. Sepanjang kursus ini, kita akan menggunakan satu aplikasi rekaan, iaitu **Book Shop**: sebuah kedai buku online di mana pelanggan boleh melihat buku, memasukkannya ke dalam cart dan membuat pesanan.',
      },
      {
        type: 'table',
        headers: ['Bahagian', 'Apa yang ia lakukan', 'Dalam Book Shop'],
        rows: [
          ['**Front-end** (client)', 'Apa yang pengguna lihat dan gunakan. Berjalan dalam browser.', 'Page katalog, butang "Add to cart", borang checkout'],
          ['**Back-end** (server)', 'Menerima request, menguatkuasakan peraturan dan menyelaraskan kerja.', 'Semak stok, kira jumlah pesanan, cipta pesanan'],
          ['**Database**', 'Menyimpan data yang tersusun supaya ia kekal selepas page ditutup, dan boleh dicari serta dikemas kini.', 'Buku, pelanggan, pesanan'],
          ['**Perkhidmatan luar** (external services)', 'Kerja khusus yang dikendalikan oleh penyedia lain.', 'Penyedia pembayaran, perkhidmatan e-mel untuk pengesahan pesanan'],
          ['**Infrastruktur**', 'Mesin, rangkaian dan konfigurasi tempat semuanya berjalan.', 'Penyedia hosting, nama domain, tetapan environment'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        text: 'Anda akan mempelajari setiap bahagian dengan lebih mendalam dalam minggu-minggu akan datang. Buat masa ini, matlamatnya hanyalah untuk melihat bahawa bahagian-bahagian ini wujud dan ia **saling bergantung**.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Sebagai front-end developer, anda melihat sistem melalui satu tingkap sahaja: antara muka pengguna (UI). Apabila sesuatu tidak kena, **simptomnya** biasanya muncul di UI, walaupun **puncanya** berada di tempat lain sama sekali.',
      },
      {
        type: 'paragraph',
        text: 'Contohnya, laporan bug yang berbunyi "butang Place order tak buat apa-apa". Puncanya mungkin:',
      },
      {
        type: 'list',
        items: [
          'error JavaScript dalam browser (front-end)',
          'server menolak request, contohnya kerana pengguna belum log masuk (back-end)',
          'database mengambil masa terlalu lama untuk memberi respons (database)',
          'penyedia pembayaran tidak dapat diakses buat sementara waktu (perkhidmatan luar)',
          'tetapan yang berbeza di production berbanding di laptop anda (infrastruktur)',
        ],
      },
      {
        type: 'paragraph',
        text: 'Developer yang memahami keseluruhan sistem boleh mengecilkan skop **di mana** masalah berada, bertanya **soalan yang betul** kepada **orang yang betul**, dan membina feature yang sesuai dengan cara bahagian lain sistem berfungsi.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Kesedaran sistem (system awareness)',
        text: 'Kesedaran sistem tidak bermaksud mengetahui segala-galanya. Ia bermaksud tahu **bahagian mana yang perlu dilihat** dan **soalan apa yang perlu ditanya**.',
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Sesebuah sistem berfungsi dengan menghantar maklumat antara bahagian-bahagiannya. Setiap bahagian ada tanggungjawab yang jelas, dan bahagian-bahagian itu berkomunikasi dengan cara yang telah dipersetujui. Anda akan mempelajari "bahasa" tersebut nanti: HTTP dan API dalam Fasa 2, dan SQL dalam Fasa 3.',
      },
      {
        type: 'paragraph',
        text: 'Mari kita ikuti satu tindakan dalam Book Shop: pelanggan klik **Add to cart**.',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Browser', detail: 'React mengendalikan klik dan menghantar request' },
          { label: 'Rangkaian', detail: 'Request bergerak melalui internet (HTTPS)' },
          { label: 'Server', detail: 'Menyemak buku itu wujud dan ada stok' },
          { label: 'Database', detail: 'Menyimpan item dalam cart pelanggan' },
          { label: 'Server', detail: 'Menghantar response bersama cart yang dikemas kini' },
          { label: 'Browser', detail: 'Mengemas kini bilangan item cart di skrin' },
        ],
        caption: 'Satu klik, enam langkah: satu perjalanan pergi-balik yang lengkap melalui sistem.',
      },
      {
        type: 'paragraph',
        text: 'Perhatikan bahawa front-end **tidak berhubung terus dengan database**. Ia bertanya kepada server, dan server yang menentukan apa yang berlaku. Ini disengajakan. Code front-end berjalan pada peranti pengguna sendiri, di mana semakan boleh dipintas dengan mudah: seseorang boleh mengubah code atau menghantar request tanpa menggunakan page anda langsung. Oleh itu, peraturan yang mesti sentiasa dikuatkuasakan, seperti harga, had stok dan siapa boleh melihat data apa, perlu diletakkan **di luar browser**, biasanya di server.',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Pengecualian yang mungkin anda jumpa',
        text: 'Sesetengah platform (Firebase ialah contoh yang terkenal) membenarkan code front-end membaca dan menulis ke database secara terus. Dalam keadaan itu, peraturan dikuatkuasakan oleh **security rules pada perkhidmatan database**, bukan oleh code server. Prinsipnya tetap sama: jangan sekali-kali bergantung pada browser sahaja untuk melindungi data.',
      },
      {
        type: 'paragraph',
        text: 'Dari sudut front-end, request dalam langkah 1 selalunya kelihatan seperti code di bawah. Mungkin anda pernah menulis sesuatu yang serupa:',
      },
      {
        type: 'code',
        language: 'js',
        caption: 'Code front-end yang menghantar request "Add to cart"',
        code: `async function addToCart(bookId) {
  try {
    // 1. Minta server tambah buku ke dalam cart
    const response = await fetch('/api/cart/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, quantity: 1 }),
    });

    // 2. Server dah jawab, tapi mungkin menolak (cth. stok habis)
    if (!response.ok) {
      showError('Maaf, buku ini tidak dapat ditambah ke dalam cart anda.');
      return;
    }

    // 3. Guna jawapan server untuk kemas kini skrin
    const cart = await response.json();
    updateCartCount(cart.totalItems);
  } catch {
    // 4. Request tak dapat jawapan langsung (cth. pengguna offline)
    showError('Tidak dapat menghubungi kedai. Sila semak sambungan anda.');
  }
}`,
      },
      {
        type: 'paragraph',
        text: 'Segala yang berlaku selepas `fetch(...)` menghantar request dan sebelum response kembali berlaku **di luar** code front-end anda, dalam bahagian sistem yang tidak dapat anda lihat dari browser. Kursus ini bertujuan menjadikan bahagian-bahagian itu kelihatan.',
      },
      {
        type: 'paragraph',
        text: 'Perhatikan juga bahawa code ini mengendalikan **dua jenis kegagalan yang berbeza**. `fetch` tidak menganggap status error dari server (seperti 404) sebagai kegagalan. Server tetap memberi jawapan, jadi kita sendiri yang perlu menyemak `response.ok`. `fetch` memang gagal (reject) untuk masalah lain, seperti rangkaian terputus, sebab itulah ada `catch`. Dua laluan kegagalan, kerana dua bahagian sistem yang berbeza boleh gagal.',
      },
      {
        type: 'callout',
        variant: 'illustrative',
        text: 'Alamat `/api/cart/items` serta function `showError` dan `updateCartCount` direka untuk contoh ini. Projek sebenar memilih URL dan struktur code mereka sendiri. `fetch` pula ialah feature browser yang sebenar (lihat Rujukan).',
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'Dalam pasukan sebenar, bahagian sistem yang berbeza selalunya dipegang oleh orang yang berbeza. Pembahagian tanggungjawab biasanya seperti di bawah, walaupun ia sangat berbeza antara satu syarikat dengan syarikat lain:',
      },
      {
        type: 'list',
        items: [
          '**Front-end developer** membina UI dan memanggil API back-end.',
          '**Back-end developer** membina API tersebut dan melaksanakan peraturan perniagaan (business rules).',
          '**Back-end developer atau pakar database** mereka bentuk cara data disimpan.',
          '**Jurutera DevOps atau platform** menguruskan hosting, deployment dan infrastruktur.',
          '**Product manager dan QA** menentukan apa yang sistem patut lakukan dan menyemak bahawa ia berfungsi.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Memahami keseluruhan sistem menjadikan kerja harian lebih lancar:',
      },
      {
        type: 'list',
        items: [
          '**Membina borang:** anda semak data apa yang API perlukan sebelum mereka bentuk medan-medannya.',
          '**Melaporkan bug:** anda tulis "Checkout memulangkan error apabila cart ada lebih daripada 10 item" dan bukannya "checkout rosak".',
          '**Berbincang tentang feature:** anda bertanya di mana sesuatu peraturan patut dikuatkuasakan, bukan hanya bagaimana rupanya.',
          '**Pada hari release:** anda tahu bahawa production boleh dikonfigurasikan secara berbeza daripada laptop anda.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario rekaan',
        text: 'Situasi ini direka untuk menunjukkan satu cara berfikir. Ia bukan insiden sebenar.',
      },
      {
        type: 'paragraph',
        text: 'Staf kedai menambah stok buku “The Quiet Server”, tetapi seorang pelanggan melaporkan bahawa website masih menunjukkan **"Out of stock"**.',
      },
      {
        type: 'paragraph',
        text: 'Pandangan yang hanya fokus pada UI berkata: "Label ni salah, jadi saya betulkan component." Pandangan yang sedar akan sistem akan bertanya dahulu **dari mana nilai itu datang**, dan menyemak setiap bahagian satu per satu:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Front-end:** Adakah page menunjukkan data terkini dari server, atau salinan lama? Semak request dalam tab Network di DevTools browser.',
          '**Back-end:** Apa sebenarnya yang dinyatakan dalam response server: `stock: 0` atau `stock: 12`?',
          '**Database:** Adakah nombor stok yang baru benar-benar disimpan?',
          '**Proses:** Adakah staf menyimpan kemas kini itu di page admin, atau hanya menulisnya dalam spreadsheet berasingan?',
        ],
      },
      {
        type: 'paragraph',
        text: 'Setiap semakan menyingkirkan beberapa kemungkinan punca. Jika response server sudah menyatakan `stock: 0`, mengubah component React hanya akan **menyembunyikan** masalah sebenar dan bukannya membetulkannya. Page itu akan menunjukkan "In stock" untuk buku yang sistem masih anggap tiada stok.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Panel **Network** dalam DevTools browser menyenaraikan request yang dibuat oleh page dan response yang diterimanya. Ia hanya merekod semasa DevTools dibuka, jadi buka DevTools dahulu, kemudian reload page atau ulang tindakan tersebut. Ia salah satu alat paling berguna untuk melihat lebih jauh daripada front-end, dan anda akan banyak menggunakannya dalam Fasa 2.',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Beberapa pelanggan Book Shop melaporkan bahawa page **Order history** mereka kosong, walaupun mereka pernah membuat pesanan. Pelanggan lain dapat melihat pesanan mereka seperti biasa.',
      },
    ],
    tasks: [
      'Senaraikan setiap bahagian sistem yang terlibat dalam memaparkan page Order history.',
      'Untuk setiap bahagian, tulis satu soalan yang anda akan tanya untuk menyemak sama ada masalah berada di situ.',
      'Semakan mana yang anda akan buat dahulu, dan kenapa?',
    ],
    guidance: [
      {
        type: 'paragraph',
        text: '**Bahagian yang terlibat:** page front-end, request ke server, code server yang mencari pesanan pelanggan, sistem log masuk yang memberitahu server siapa pelanggan itu, dan database yang menyimpan pesanan.',
      },
      {
        type: 'list',
        items: [
          '**Front-end:** Adakah page menerima pesanan tetapi gagal memaparkannya?',
          '**Request:** Adakah request dihantar, dan adakah ia berjaya?',
          '**Log masuk:** Adakah server tahu dengan betul pelanggan mana yang bertanya?',
          '**Server:** Adakah ia mencari pesanan menggunakan pelanggan yang betul?',
          '**Database:** Adakah pelanggan-pelanggan ini benar-benar ada pesanan yang tersimpan?',
        ],
      },
      {
        type: 'paragraph',
        text: '**Semakan pertama yang baik:** buka tab Network semasa log masuk sebagai pelanggan yang terjejas dan lihat response server. Jika response mengandungi pesanan, masalahnya mungkin di front-end. Jika kosong, lihat di sebalik API. Satu semakan membahagikan kemungkinan punca kepada dua kumpulan, dan memberitahu anda kumpulan mana yang perlu disiasat.',
      },
      {
        type: 'paragraph',
        text: '**Petunjuk yang perlu diperhatikan:** masalah ini hanya menjejaskan **sebahagian** pelanggan. Component yang rosak biasanya menjejaskan semua orang, jadi sesuatu tentang data atau akaun pelanggan-pelanggan ini ialah petunjuk yang kuat.',
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Penerangan mana yang paling tepat untuk sistem perisian?',
      options: [
        'Code front-end sesebuah website.',
        'Sekumpulan bahagian, seperti UI, server, database dan perkhidmatan luar, yang bekerjasama untuk melakukan kerja bagi pengguna.',
        'Sebuah database dan table di dalamnya.',
        'Mana-mana program yang berjalan di server.',
      ],
      correctIndex: 1,
      explanation:
        'Sistem ialah gabungan bahagian-bahagian dan sambungan antara mereka. Front-end, database dan program server masing-masing hanyalah satu bahagian daripada keseluruhannya.',
    },
    {
      id: 'q2',
      question:
        'Dalam Book Shop, di mana peraturan "pelanggan tidak boleh memesan lebih banyak naskhah daripada stok yang ada" mesti dikuatkuasakan?',
      options: [
        'Hanya dalam component React yang memaparkan pemilih kuantiti.',
        'Di server, kerana code front-end berjalan pada peranti pengguna dan boleh diubah.',
        'Dalam CSS, dengan menyembunyikan butang apabila stok rendah.',
        'Dalam local storage browser.',
      ],
      correctIndex: 1,
      explanation:
        'Front-end boleh (dan selalunya patut) menyemak stok juga, kerana ia memberi maklum balas yang lebih pantas kepada pengguna. Tetapi semakan dalam browser mudah dipintas, jadi server mesti membuat keputusan muktamad. CSS dan local storage tidak boleh menguatkuasakan peraturan: kedua-duanya di bawah kawalan pengguna.',
    },
    {
      id: 'q3',
      question:
        'Selepas klik "Place order", pengguna melihat mesej error. Apa yang anda boleh katakan dengan pasti?',
      options: [
        'Bug itu berada dalam code front-end.',
        'Server tidak berfungsi.',
        'Simptom muncul di UI, tetapi puncanya boleh berada di mana-mana bahagian sistem.',
        'Database telah kehilangan data.',
      ],
      correctIndex: 2,
      explanation:
        'Tempat masalah dilihat tidak semestinya tempat masalah itu berpunca. Langkah pertama ialah mengumpul bukti, contohnya dengan menyemak response server dalam tab Network, sebelum memutuskan bahagian mana yang perlu disiasat.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  // Titles are the real page titles (English). Descriptions are translated.
  references: [
    {
      title: 'How the web works',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      description: 'Gambaran mesra pemula tentang apa yang berlaku apabila anda membuka sesebuah page web.',
    },
    {
      title: 'Client-server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'Bagaimana browser (client) dan server bertukar request dan response.',
    },
    {
      title: 'Introduction to the server side',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction',
      description: 'Apa yang dilakukan oleh code server-side dan bagaimana ia berbeza daripada code client-side.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'Cara fetch() menghantar request, kenapa ia tidak reject untuk status error seperti 404, dan cara menyemak response.ok.',
    },
    {
      title: 'Client-side form validation',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
      description: 'Menerangkan kenapa semakan dalam browser mudah dipintas dan mesti diulang di server.',
    },
    {
      title: 'Inspect network activity',
      source: 'Chrome DevTools',
      url: 'https://developer.chrome.com/docs/devtools/network',
      description: 'Tutorial praktikal untuk panel Network yang digunakan dalam contoh dan latihan.',
    },
    {
      title: 'Get started with Cloud Firestore Security Rules',
      source: 'Firebase',
      url: 'https://firebase.google.com/docs/firestore/security/get-started',
      description: 'Pilihan: contoh platform di mana security rules menggantikan code kebenaran (authorization) di server.',
    },
  ],
};
