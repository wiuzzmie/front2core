// Week 1 · Lesson 3: Apa itu server?  (Bahasa Melayu)
// Translation of ./en.js. The STRUCTURE must stay identical to en.js.
// `npm run check:content` verifies this.

export default {
  id: 'what-is-a-server',
  status: 'draft',
  estimatedMinutes: 25,
  summary:
    'Ketahui apa yang orang maksudkan dengan "server": sebuah mesin, sebuah program, atau kedua-duanya. Kemudian lihat bagaimana program server menunggu request dan menjawabnya, menggunakan contoh Node.js sebenar dan dev server yang anda jalankan setiap hari.',

  sections: {
    // ── 1. Apa itu? ──────────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: '**Server** ialah sesuatu yang menyediakan perkhidmatan kepada program lain, yang dipanggil **client**. Browser anda ialah sebuah client. MDN menjelaskan bahawa perkataan ini boleh membawa dua maksud yang berbeza, dan selalunya kedua-duanya sekali:',
      },
      {
        type: 'table',
        headers: ['Maksud', 'Apa itu', 'Contoh'],
        rows: [
          ['**Server perkakasan** (hardware)', 'Sebuah komputer yang bersambung ke rangkaian, biasanya berkuasa tinggi dan diletakkan di pusat data', 'Mesin tempat Book Shop di-host'],
          ['**Server perisian** (software)', 'Sebuah program yang menunggu request daripada client dan menjawabnya', 'Program back-end Book Shop, atau program web server yang menghantar fail'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Server perisian biasanya berjalan di atas server perkakasan. Apabila rakan sekerja menyebut "server", ia boleh bermaksud mesin, program, atau keseluruhan back-end. Jika ia penting, tanya yang mana satu.',
      },
      {
        type: 'paragraph',
        text: 'Untuk website, program itu dipanggil **web server**. Sekurang-kurangnya ia mengandungi **HTTP server**: perisian yang memahami URL dan HTTP, iaitu protokol yang digunakan oleh browser anda untuk meminta page dan data.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Anda sudah pun menjalankan server',
        text: 'Apabila anda menjalankan `npm run dev` dalam projek Vite, Vite memulakan sebuah **dev server** pada komputer anda sendiri dan menyajikan app anda di `http://localhost:5173`. Browser anda ialah client; Vite ialah server. Idea yang sama, cuma jauh lebih kecil.',
      },
    ],

    // ── 2. Kenapa ia penting ─────────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'Hampir setiap baris code front-end yang memuatkan data berakhir dengan request ke server. Memahami apa yang berlaku di sebelah sana membantu anda:',
      },
      {
        type: 'list',
        items: [
          '**Membaca error dengan betul.** `404 Not Found` bermaksud server menjawab tetapi tidak menjumpai apa-apa di URL itu. Itu sangat berbeza daripada "server down", di mana tiada jawapan langsung yang sampai.',
          '**Bertanya soalan yang tepat.** "Adakah API server sedang berjalan di staging?" lebih jelas daripada "server rosak".',
          '**Mengelakkan bug "berfungsi di komputer saya".** Server tempatan anda dan server sebenar ialah program berbeza pada mesin berbeza, dengan data dan tetapan yang berbeza.',
        ],
      },
    ],

    // ── 3. Bagaimana ia berfungsi ────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'Program server mengikuti kitaran asas yang sama, tidak kira bahasa apa yang digunakan untuk menulisnya:',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Mula dan mendengar (listen)', detail: 'Program bermula dan menunggu pada sebuah port, iaitu "pintu" bernombor pada mesin itu' },
          { label: 'Menerima request', detail: 'Client menghantar request: sebuah method (seperti GET) dan URL, serta header dan kadangkala body' },
          { label: 'Membuat keputusan', detail: 'Program melihat method dan URL lalu memutuskan apa yang perlu dibuat: menghantar fail, membaca data, atau menolak' },
          { label: 'Memberi response', detail: 'Ia menghantar response: status code (seperti 200 atau 404), header dan kandungan' },
          { label: 'Menunggu semula', detail: 'Ia kembali menunggu. Satu server menjawab banyak client' },
        ],
        caption: 'Kitaran request–response yang dijalankan oleh setiap web server.',
      },
      {
        type: 'paragraph',
        text: 'Berikut ialah sebuah server lengkap yang ditulis dengan Node.js. Ia contoh "Hello World" daripada dokumentasi rasmi Node.js:',
      },
      {
        type: 'code',
        language: 'js',
        caption: 'server.mjs: HTTP server yang sebenar dan minimum (daripada dokumentasi Node.js). Jalankan dengan: node server.mjs',
        code: `import { createServer } from 'node:http';

const hostname = '127.0.0.1';
const port = 3000;

// Function ini berjalan sekali untuk SETIAP request yang diterima server.
const server = createServer((req, res) => {
  res.statusCode = 200;                          // 200 = berjaya
  res.setHeader('Content-Type', 'text/plain');   // beritahu client apa yang kita hantar
  res.end('Hello World');                        // hantar kandungan dan tamatkan
});

// Mula mendengar request pada 127.0.0.1, port 3000
server.listen(port, hostname, () => {
  console.log(\`Server running at http://\${hostname}:\${port}/\`);
});`,
      },
      {
        type: 'list',
        items: [
          '`createServer` mencipta server. Function yang anda hantar ke dalamnya ialah **request handler**: Node.js memanggilnya untuk setiap request.',
          '`req` (request) menyimpan apa yang diminta oleh client, seperti `req.method` dan `req.url`.',
          '`res` (response) ialah cara server menjawab: status code, header, kemudian kandungan.',
          '`listen` memulakan server pada sebuah port. `127.0.0.1` ialah alamat **komputer anda sendiri**, juga dikenali sebagai `localhost`.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Port** ialah titik komunikasi bernombor pada sebuah mesin. Satu komputer boleh menjalankan beberapa server serentak, setiap satu mendengar pada port masing-masing: dev server Vite anda pada 5173 dan server Node.js ini pada 3000. Secara lalai (default), website menggunakan port **80** untuk HTTP dan **443** untuk HTTPS, sebab itulah anda jarang melihat nombor port dalam alamat web sebenar.',
      },
      {
        type: 'heading',
        text: 'Server statik dan dinamik',
      },
      {
        type: 'table',
        headers: ['', 'Statik (static)', 'Dinamik (dynamic)'],
        rows: [
          ['**Apa yang ia hantar**', 'Fail yang disimpan, sebagaimana adanya', 'Kandungan yang dibina untuk setiap request'],
          ['**Terdiri daripada**', 'Sebuah komputer + HTTP server', 'Setup statik + **application server**, biasanya bersama **database**'],
          ['**Contoh Book Shop**', 'Imej logo, fail CSS dan JavaScript', 'Butiran buku 42, dibaca dari database'],
        ],
      },
    ],

    // ── 4. Dalam projek sebenar ──────────────────────────────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'Dalam projek sebenar, anda jarang menulis server dari kosong seperti contoh di atas. Pasukan biasanya membina di atas sebuah **server framework**, yang mengendalikan tugas biasa seperti menghalakan (routing) request ke code yang betul. MDN menyatakan bahawa hanya sebilangan kecil developer yang perlu membina server sepenuhnya dari kosong.',
      },
      {
        type: 'list',
        items: [
          '**Server berjalan di hosting.** Program itu berjalan pada mesin yang disediakan oleh penyedia hosting, yang sentiasa bersambung ke internet. Anda akan mempelajari hosting dan deployment dalam Fasa 5.',
          '**Satu app selalunya ada beberapa server.** Book Shop mungkin ada server statik untuk fail front-end dan API server yang berasingan untuk data.',
          '**Laptop anda juga menjalankan server.** Semasa development, anda selalu menjalankan dev server front-end dan server back-end tempatan serentak, pada port yang berbeza.',
        ],
      },
    ],

    // ── 5. Contoh praktikal ──────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Senario rekaan',
        text: 'Situasi ini direka, tetapi ia kesilapan yang sangat biasa berlaku di dunia sebenar.',
      },
      {
        type: 'paragraph',
        text: 'Seorang developer membina katalog Book Shop. Di laptopnya semuanya berfungsi. Selepas release, pelanggan melihat katalog kosong dan sebuah error. Code front-end mengandungi:',
      },
      {
        type: 'code',
        language: 'js',
        code: `const response = await fetch('http://localhost:3000/api/books');`,
      },
      {
        type: 'paragraph',
        text: '`localhost` sentiasa bermaksud **"komputer ini"**. Di laptop developer itu, memang ada API server yang berjalan pada port 3000, jadi ia berfungsi. Di telefon pelanggan, `localhost` bermaksud **telefon pelanggan itu sendiri**, di mana tiada server Book Shop yang berjalan, jadi request itu gagal.',
      },
      {
        type: 'paragraph',
        text: 'Penyelesaiannya ialah menggunakan alamat API yang sebenar di production. Projek biasanya melakukannya dengan tetapan yang berbeza mengikut environment, yang akan anda pelajari dalam Fasa 5. Pengajaran buat masa ini: **sesebuah URL menunjuk ke server tertentu, dan "localhost" ialah mesin yang berbeza bagi setiap pengguna.**',
      },
    ],
  },

  // ── 6. Latihan ─────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Server Book Shop menerima empat perkara ini:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '`GET /logo.png`: fail imej logo, yang disimpan di server',
          '`GET /api/books/42`: buku 42 wujud dalam database',
          '`GET /api/books/9999`: tiada buku 9999',
          'Seorang rakan sekerja menghantar mesej: "Server down!"',
        ],
      },
    ],
    tasks: [
      'Untuk request 1–3: adakah ini kandungan statik atau dinamik, dan secara kasar apa yang server akan hantar kembali?',
      'Untuk mesej 4: tulis dua soalan yang akan membantu anda memahami apa yang sebenarnya berlaku.',
    ],
    guidance: [
      {
        type: 'list',
        ordered: true,
        items: [
          '**Statik.** Server mencari fail yang disimpan dan menghantarnya sebagaimana adanya, dengan status berjaya (200).',
          '**Dinamik.** Aplikasi membaca buku 42 dari database dan menghantarnya, biasanya sebagai JSON, dengan status berjaya (200).',
          '**Dinamik, tetapi tiada apa yang dijumpai.** Server tetap menjawab, dengan `404 Not Found`. Server berfungsi; buku itu memang tidak wujud.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Untuk mesej 4**, soalan yang baik termasuk: **Server yang mana?** (website, API, database?) **Dalam environment mana?** (laptop anda, staging, production?) **Apa sebenarnya yang anda lihat?** (tiada response langsung, 404, error 500?) **Sejak bila, dan untuk semua orang atau sebahagian pengguna sahaja?** "Down" selalunya ternyata masalah yang lebih kecil.',
      },
    ],
  },

  // ── 7. Semakan kefahaman ───────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Seorang rakan sekerja menyebut "server". Apa yang mungkin dimaksudkannya?',
      options: [
        'Hanya sebuah komputer fizikal di pusat data.',
        'Hanya sebuah program yang menjawab request.',
        'Sebuah mesin, sebuah program yang menjawab request, atau kedua-duanya sekali.',
        'Database.',
      ],
      correctIndex: 2,
      explanation:
        '"Server" boleh bermaksud perkakasan, perisian, atau kedua-duanya. Server perisian biasanya berjalan di atas server perkakasan. Database ialah bahagian sistem yang berbeza, walaupun ia juga mungkin berjalan di atas sebuah server.',
    },
    {
      id: 'q2',
      question: 'Front-end memanggil `fetch(\'/api/books/9999\')` dan mendapat `404 Not Found`. Apa yang ini beritahu anda?',
      options: [
        'Server down.',
        'Server menjawab, tetapi tiada apa-apa di URL itu.',
        'Sambungan internet pengguna gagal.',
        'Code front-end ada syntax error.',
      ],
      correctIndex: 1,
      explanation:
        '404 ialah jawapan daripada server, jadi server sedang berjalan dan boleh dihubungi. Ia bermaksud sumber yang diminta tidak dijumpai. Jika server down atau sambungan gagal, tiada response langsung yang akan sampai.',
    },
    {
      id: 'q3',
      question:
        'Front-end anda memanggil `http://localhost:3000/api/books`. Ia berfungsi di laptop anda tetapi gagal untuk pengguna sebenar. Kenapa?',
      options: [
        'Port 3000 disekat di internet.',
        '`localhost` bermaksud peranti pengguna itu sendiri, di mana tiada API server Book Shop yang berjalan.',
        'Pengguna perlu log masuk dahulu.',
        'Browser tidak menyokong `fetch`.',
      ],
      correctIndex: 1,
      explanation:
        '`localhost` (127.0.0.1) sentiasa merujuk kepada komputer tempat code itu berjalan. Dalam browser, itu ialah peranti pengguna. API server anda berjalan di laptop anda, bukan di peranti mereka.',
    },
  ],

  // ── 8. Rujukan ─────────────────────────────────────────────────
  // Titles are the real page titles (English). Descriptions are translated.
  references: [
    {
      title: 'What is a web server?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server',
      description: 'Server perkakasan vs perisian, bagaimana web server menjawab request, dan kandungan statik vs dinamik.',
    },
    {
      title: 'Server (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Server',
      description: 'Definisi ringkas server perkakasan dan perisian.',
    },
    {
      title: 'Introduction to Node.js',
      source: 'Node.js',
      url: 'https://nodejs.org/learn/getting-started/introduction-to-nodejs',
      description: 'Sumber contoh server Hello World, diterangkan baris demi baris.',
    },
    {
      title: 'Anatomy of an HTTP Transaction',
      source: 'Node.js',
      url: 'https://nodejs.org/learn/http/anatomy-of-an-http-transaction',
      description: 'Penerangan lebih mendalam tentang bagaimana server Node.js membaca request dan menulis response.',
    },
    {
      title: 'Port (Glossary)',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Port',
      description: 'Apa itu port, dan port lalai untuk HTTP (80) dan HTTPS (443).',
    },
    {
      title: 'How do you set up a local testing server?',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server',
      description: 'Menjalankan server pada komputer anda sendiri, dan maksud alamat `localhost` / `127.0.0.1`.',
    },
    {
      title: 'Getting Started',
      source: 'Vite',
      url: 'https://vite.dev/guide/',
      description: 'Bagaimana Vite berfungsi sebagai dev server semasa development.',
    },
  ],
};
