// CURRICULUM: the map of the whole 12-week course
// ---------------------------------------------------------------
// Structure:  phases → weeks → lessons
//
// This file lists EVERY planned lesson (id + title), including ones whose
// content is not written yet. That way the roadmap can show the full
// journey from day one. Lesson content lives in ./lessons/.
//
// Text is bilingual: { en: 'English', ms: 'Bahasa Melayu' }.
// Lists (objectives, reflectionPrompts) are { en: [...], ms: [...] }.
//
// ⚠️  IDs are saved in learners' progress. Never change an existing id.
//     Titles can be edited freely.

export const phases = [
  // ───────────────────────────── PHASE 1 ─────────────────────────────
  {
    id: 'phase-1',
    number: 1,
    title: { en: 'Understand How Systems Work', ms: 'Memahami Cara Sistem Berfungsi' },
    summary: {
      en: 'See the whole picture: what a software system is made of and how its parts depend on each other.',
      ms: 'Lihat gambaran penuh: apa yang membentuk sistem perisian dan bagaimana bahagian-bahagiannya saling bergantung.',
    },
    weeks: [
      {
        id: 'week-01',
        number: 1,
        title: { en: 'Seeing the Whole System', ms: 'Melihat Keseluruhan Sistem' },
        summary: {
          en: 'Step back from the UI and identify the main parts behind every web application.',
          ms: 'Berundur selangkah dari UI dan kenal pasti bahagian utama di sebalik setiap aplikasi web.',
        },
        objectives: {
          en: [
            'Describe a software system as a set of connected parts, not just a user interface.',
            'Explain the different responsibilities of the front-end and the back-end.',
            'Explain what a server is and what it does when a request arrives.',
          ],
          ms: [
            'Menerangkan sistem perisian sebagai sekumpulan bahagian yang bersambung, bukan sekadar antara muka pengguna.',
            'Menerangkan tanggungjawab berbeza antara front-end dan back-end.',
            'Menerangkan apa itu server dan apa yang ia lakukan apabila request tiba.',
          ],
        },
        lessons: [
          { id: 'what-is-a-software-system', title: { en: 'What is a software system?', ms: 'Apa itu sistem perisian?' } },
          { id: 'frontend-vs-backend', title: { en: 'Front-End vs Back-End', ms: 'Front-End vs Back-End' } },
          { id: 'what-is-a-server', title: { en: 'What is a server?', ms: 'Apa itu server?' } },
        ],
        reflectionPrompts: {
          en: [
            'Think of a feature you built recently. Which parts of the system did it depend on beyond your UI code?',
            'What was the most surprising idea this week, and why?',
          ],
          ms: [
            'Fikirkan satu feature yang anda bina baru-baru ini. Bahagian sistem mana yang ia bergantung selain code UI anda?',
            'Apakah idea yang paling mengejutkan minggu ini, dan kenapa?',
          ],
        },
      },
      {
        id: 'week-02',
        number: 2,
        title: { en: 'Data, Communication & Architecture', ms: 'Data, Komunikasi & Seni Bina' },
        summary: {
          en: 'Learn where data lives, how the parts of a system talk to each other, and how to read an architecture diagram.',
          ms: 'Ketahui di mana data disimpan, bagaimana bahagian sistem berkomunikasi, dan cara membaca rajah seni bina.',
        },
        objectives: {
          en: [
            'Explain what a database is and why applications need one.',
            'Describe how the front-end, server and database communicate.',
            'Read a simple architecture diagram and explain the flow of a user action.',
          ],
          ms: [
            'Menerangkan apa itu database dan kenapa aplikasi memerlukannya.',
            'Menerangkan bagaimana front-end, server dan database berkomunikasi.',
            'Membaca rajah seni bina yang ringkas dan menerangkan aliran sesuatu tindakan pengguna.',
          ],
        },
        lessons: [
          { id: 'what-is-a-database', title: { en: 'What is a database?', ms: 'Apa itu database?' } },
          { id: 'how-components-communicate', title: { en: 'How system components communicate', ms: 'Bagaimana komponen sistem berkomunikasi' } },
          { id: 'reading-architecture-diagrams', title: { en: 'Reading a basic architecture diagram', ms: 'Membaca rajah seni bina asas' } },
        ],
        reflectionPrompts: {
          en: [
            'Draw the architecture of an application you work on, as best you can. Which parts are you unsure about?',
            'Which questions could you now ask your back-end colleagues that you could not ask before?',
          ],
          ms: [
            'Lukis seni bina aplikasi yang anda bangunkan, sebaik mungkin. Bahagian mana yang anda kurang pasti?',
            'Soalan apa yang kini anda boleh tanya kepada rakan back-end yang sebelum ini anda tidak boleh tanya?',
          ],
        },
      },
    ],
  },

  // ───────────────────────────── PHASE 2 ─────────────────────────────
  {
    id: 'phase-2',
    number: 2,
    title: { en: 'API & Server', ms: 'API & Server' },
    summary: {
      en: 'Understand the language the front-end and back-end use to talk: HTTP, APIs, requests and responses.',
      ms: 'Fahami "bahasa" yang digunakan front-end dan back-end untuk berkomunikasi: HTTP, API, request dan response.',
    },
    weeks: [
      {
        id: 'week-03',
        number: 3,
        title: { en: 'How the Web Talks', ms: 'Bagaimana Web Berkomunikasi' },
        summary: {
          en: 'Learn the protocol behind every request your front-end makes.',
          ms: 'Pelajari protokol di sebalik setiap request yang dibuat oleh front-end anda.',
        },
        objectives: {
          en: [
            'Explain what HTTP and HTTPS are and why HTTPS matters.',
            'Explain what an API is and what an API endpoint is.',
            'Describe the parts of an HTTP request and response.',
          ],
          ms: [
            'Menerangkan apa itu HTTP dan HTTPS serta kenapa HTTPS penting.',
            'Menerangkan apa itu API dan apa itu API endpoint.',
            'Menerangkan bahagian-bahagian HTTP request dan response.',
          ],
        },
        lessons: [
          { id: 'http-and-https', title: { en: 'HTTP and HTTPS', ms: 'HTTP dan HTTPS' } },
          { id: 'api-fundamentals', title: { en: 'API fundamentals', ms: 'Asas API' } },
          { id: 'request-and-response', title: { en: 'Request and Response', ms: 'Request dan Response' } },
        ],
        reflectionPrompts: {
          en: [
            'Open the Network tab on a site you use daily. What did you notice about the requests it makes?',
            'How would you now explain an API to a non-technical colleague?',
          ],
          ms: [
            'Buka tab Network pada laman web yang anda guna setiap hari. Apa yang anda perasan tentang request yang dibuatnya?',
            'Bagaimana anda akan terangkan API kepada rakan sekerja yang bukan dari bidang teknikal?',
          ],
        },
      },
      {
        id: 'week-04',
        number: 4,
        title: { en: 'Speaking HTTP Fluently', ms: 'Fasih Berbahasa HTTP' },
        summary: {
          en: 'Read and reason about real API calls: methods, data formats, headers and status codes.',
          ms: 'Baca dan fahami panggilan API sebenar: method, format data, header dan status code.',
        },
        objectives: {
          en: [
            'Choose the right HTTP method for an action and explain why.',
            'Read JSON, headers and parameters in a real request.',
            'Use status codes to decide where a problem is likely to be.',
          ],
          ms: [
            'Memilih HTTP method yang betul untuk sesuatu tindakan dan menerangkan sebabnya.',
            'Membaca JSON, header dan parameter dalam request sebenar.',
            'Menggunakan status code untuk menentukan di mana kemungkinan sesuatu masalah berlaku.',
          ],
        },
        lessons: [
          { id: 'http-methods', title: { en: 'HTTP methods', ms: 'HTTP method' } },
          { id: 'json-headers-parameters', title: { en: 'JSON, headers and parameters', ms: 'JSON, header dan parameter' } },
          { id: 'status-codes-and-servers', title: { en: 'Status codes and basic server concepts', ms: 'Status code dan konsep asas server' } },
        ],
        reflectionPrompts: {
          en: [
            'Think of an error you saw in a project. Which status code was it, and what did it tell you?',
            'Which part of HTTP still feels unclear to you?',
          ],
          ms: [
            'Fikirkan satu error yang pernah anda lihat dalam projek. Status code apa, dan apa yang ia beritahu anda?',
            'Bahagian HTTP mana yang masih kurang jelas bagi anda?',
          ],
        },
      },
    ],
  },

  // ───────────────────────────── PHASE 3 ─────────────────────────────
  {
    id: 'phase-3',
    number: 3,
    title: { en: 'Database & System Flow', ms: 'Database & Aliran Sistem' },
    summary: {
      en: 'Understand how data is stored and related, and follow it all the way from a click to the database and back.',
      ms: 'Fahami bagaimana data disimpan dan dihubungkan, dan ikuti perjalanannya dari satu klik hingga ke database dan kembali.',
    },
    weeks: [
      {
        id: 'week-05',
        number: 5,
        title: { en: 'Thinking in Data', ms: 'Berfikir Dalam Bentuk Data' },
        summary: {
          en: 'Learn how relational databases organise data and how to read basic SQL.',
          ms: 'Pelajari bagaimana relational database menyusun data dan cara membaca SQL asas.',
        },
        objectives: {
          en: [
            'Explain tables, rows, columns and primary keys.',
            'Describe how tables relate to each other using foreign keys.',
            'Read and write simple SQL queries.',
          ],
          ms: [
            'Menerangkan table, row, column dan primary key.',
            'Menerangkan bagaimana table berhubung antara satu sama lain menggunakan foreign key.',
            'Membaca dan menulis SQL query yang ringkas.',
          ],
        },
        lessons: [
          { id: 'database-fundamentals', title: { en: 'Database fundamentals', ms: 'Asas database' } },
          { id: 'tables-and-relationships', title: { en: 'Tables and relationships', ms: 'Table dan hubungan' } },
          { id: 'sql-basics', title: { en: 'SQL basics', ms: 'Asas SQL' } },
        ],
        reflectionPrompts: {
          en: [
            'Look at a screen you built. Which tables do you think its data comes from?',
            'How does thinking in tables change how you see front-end data?',
          ],
          ms: [
            'Lihat satu skrin yang anda bina. Pada pendapat anda, dari table mana datanya datang?',
            'Bagaimana berfikir dalam bentuk table mengubah cara anda melihat data di front-end?',
          ],
        },
      },
      {
        id: 'week-06',
        number: 6,
        title: { en: 'Following the Data', ms: 'Mengikuti Perjalanan Data' },
        summary: {
          en: 'Trace data through every layer of the system, from the click to the database and back.',
          ms: 'Jejaki data melalui setiap lapisan sistem, dari klik hingga ke database dan kembali.',
        },
        objectives: {
          en: [
            'Map CRUD operations to HTTP methods and SQL statements.',
            'Explain how the front-end and back-end exchange data step by step.',
            'Trace one user action through the entire system.',
          ],
          ms: [
            'Memadankan operasi CRUD dengan HTTP method dan SQL statement.',
            'Menerangkan langkah demi langkah bagaimana front-end dan back-end bertukar data.',
            'Menjejaki satu tindakan pengguna melalui keseluruhan sistem.',
          ],
        },
        lessons: [
          { id: 'crud-end-to-end', title: { en: 'CRUD operations end to end', ms: 'Operasi CRUD dari hujung ke hujung' } },
          { id: 'frontend-backend-communication', title: { en: 'How Front-End communicates with Back-End', ms: 'Bagaimana Front-End berkomunikasi dengan Back-End' } },
          { id: 'tracing-data-flow', title: { en: 'Tracing data through a system', ms: 'Menjejaki data dalam sistem' } },
        ],
        reflectionPrompts: {
          en: [
            'Trace one feature in your own project from click to database. Where did you get stuck?',
            'How has your view of "front-end work" changed after Phase 3?',
          ],
          ms: [
            'Jejaki satu feature dalam projek anda dari klik hingga ke database. Di mana anda tersekat?',
            'Bagaimana pandangan anda tentang "kerja front-end" berubah selepas Fasa 3?',
          ],
        },
      },
    ],
  },

  // ───────────────────────────── PHASE 4 ─────────────────────────────
  {
    id: 'phase-4',
    number: 4,
    title: { en: 'User Requirements & Business Flow', ms: 'Keperluan Pengguna & Aliran Perniagaan' },
    summary: {
      en: 'Understand why systems are built the way they are: requirements, business rules and workflows.',
      ms: 'Fahami kenapa sistem dibina seperti itu: keperluan, peraturan perniagaan dan aliran kerja.',
    },
    weeks: [
      {
        id: 'week-07',
        number: 7,
        title: { en: 'Understanding What Users Need', ms: 'Memahami Keperluan Pengguna' },
        summary: {
          en: 'Learn to read requirements and recognise the business logic hidden inside them.',
          ms: 'Belajar membaca keperluan dan mengenal pasti business logic yang tersembunyi di dalamnya.',
        },
        objectives: {
          en: [
            'Distinguish what users ask for from what they actually need.',
            'Write clear functional requirements.',
            'Identify business logic and decide where it should live.',
          ],
          ms: [
            'Membezakan apa yang pengguna minta dengan apa yang mereka sebenarnya perlukan.',
            'Menulis functional requirement yang jelas.',
            'Mengenal pasti business logic dan menentukan di mana ia patut diletakkan.',
          ],
        },
        lessons: [
          { id: 'understanding-user-requirements', title: { en: 'Understanding user requirements', ms: 'Memahami keperluan pengguna' } },
          { id: 'functional-requirements', title: { en: 'Functional requirements', ms: 'Functional requirement' } },
          { id: 'business-logic', title: { en: 'Business logic', ms: 'Business logic' } },
        ],
        reflectionPrompts: {
          en: [
            'Recall a requirement that was misunderstood on a project. What caused the misunderstanding?',
            'Which business rules in your current project live in the front-end? Should they?',
          ],
          ms: [
            'Ingat kembali satu keperluan yang disalah faham dalam sesuatu projek. Apa puncanya?',
            'Peraturan perniagaan mana dalam projek anda sekarang yang terletak di front-end? Patutkah ia di situ?',
          ],
        },
      },
      {
        id: 'week-08',
        number: 8,
        title: { en: 'From Requirement to Feature', ms: 'Daripada Keperluan kepada Feature' },
        summary: {
          en: 'Turn requirements into system behaviour, and communicate clearly while doing it.',
          ms: 'Tukar keperluan menjadi tingkah laku sistem, dan berkomunikasi dengan jelas sepanjang prosesnya.',
        },
        objectives: {
          en: [
            'Break a requirement down into front-end, back-end and data changes.',
            'Map a business workflow including its edge cases.',
            'Ask clarifying questions that prevent rework.',
          ],
          ms: [
            'Memecahkan satu keperluan kepada perubahan front-end, back-end dan data.',
            'Memetakan aliran kerja perniagaan termasuk edge case.',
            'Bertanya soalan penjelasan yang mengelakkan kerja berulang.',
          ],
        },
        lessons: [
          { id: 'requirement-to-feature', title: { en: 'Translating requirements into system functionality', ms: 'Menterjemah keperluan kepada fungsi sistem' } },
          { id: 'understanding-workflows', title: { en: 'Understanding workflows', ms: 'Memahami aliran kerja' } },
          { id: 'communicating-with-users-and-team', title: { en: 'Communicating with users and team members', ms: 'Berkomunikasi dengan pengguna dan ahli pasukan' } },
        ],
        reflectionPrompts: {
          en: [
            'Pick an upcoming task. What clarifying questions would you ask before starting?',
            'Which conversation this week would you handle differently now?',
          ],
          ms: [
            'Pilih satu tugasan yang akan datang. Soalan penjelasan apa yang anda akan tanya sebelum bermula?',
            'Perbualan mana minggu ini yang anda akan kendalikan secara berbeza sekarang?',
          ],
        },
      },
    ],
  },

  // ───────────────────────────── PHASE 5 ─────────────────────────────
  {
    id: 'phase-5',
    number: 5,
    title: { en: 'Deployment & Troubleshooting', ms: 'Deployment & Penyelesaian Masalah' },
    summary: {
      en: 'Understand how software gets online, how environments differ, and how to investigate when something breaks.',
      ms: 'Fahami bagaimana perisian dibawa ke online, bagaimana environment berbeza, dan cara menyiasat apabila sesuatu rosak.',
    },
    weeks: [
      {
        id: 'week-09',
        number: 9,
        title: { en: 'Getting Software Online', ms: 'Membawa Perisian ke Online' },
        summary: {
          en: 'Learn what happens between "it works on my machine" and "it works for users".',
          ms: 'Ketahui apa yang berlaku antara "ia berfungsi di komputer saya" dan "ia berfungsi untuk pengguna".',
        },
        objectives: {
          en: [
            'Explain what hosting and deployment are.',
            'Describe how a domain name leads a browser to a server.',
            'Explain why development, staging and production environments exist.',
          ],
          ms: [
            'Menerangkan apa itu hosting dan deployment.',
            'Menerangkan bagaimana nama domain membawa browser ke server.',
            'Menerangkan kenapa environment development, staging dan production wujud.',
          ],
        },
        lessons: [
          { id: 'hosting-and-deployment', title: { en: 'Hosting and deployment', ms: 'Hosting dan deployment' } },
          { id: 'domains-and-dns', title: { en: 'Domain and DNS', ms: 'Domain dan DNS' } },
          { id: 'environments', title: { en: 'Development, staging and production', ms: 'Development, staging dan production' } },
        ],
        reflectionPrompts: {
          en: [
            'How does code in your current project get from your laptop to users?',
            'Which part of deployment would you like to understand better?',
          ],
          ms: [
            'Bagaimana code dalam projek anda sekarang sampai dari laptop anda kepada pengguna?',
            'Bahagian deployment mana yang anda ingin fahami dengan lebih baik?',
          ],
        },
      },
      {
        id: 'week-10',
        number: 10,
        title: { en: 'When Things Break', ms: 'Apabila Sesuatu Rosak' },
        summary: {
          en: 'Learn the tools and habits for investigating problems across the system.',
          ms: 'Pelajari alatan dan tabiat untuk menyiasat masalah di seluruh sistem.',
        },
        objectives: {
          en: [
            'Explain what environment variables are and why secrets do not belong in code.',
            'Read server logs to find evidence of a problem.',
            'Follow a structured debugging process instead of guessing.',
          ],
          ms: [
            'Menerangkan apa itu environment variable dan kenapa maklumat rahsia tidak patut diletak dalam code.',
            'Membaca server log untuk mencari bukti sesuatu masalah.',
            'Mengikuti proses debugging yang tersusun dan bukannya meneka.',
          ],
        },
        lessons: [
          { id: 'environment-variables', title: { en: 'Environment variables', ms: 'Environment variable' } },
          { id: 'reading-server-logs', title: { en: 'Server logs', ms: 'Server log' } },
          { id: 'debugging-and-troubleshooting', title: { en: 'Debugging and troubleshooting', ms: 'Debugging dan penyelesaian masalah' } },
        ],
        reflectionPrompts: {
          en: [
            'Recall the last bug you fixed. How would you investigate it differently now?',
            'Which troubleshooting habit will you practise next week?',
          ],
          ms: [
            'Ingat kembali bug terakhir yang anda betulkan. Bagaimana anda akan menyiasatnya secara berbeza sekarang?',
            'Tabiat penyelesaian masalah mana yang anda akan amalkan minggu depan?',
          ],
        },
      },
    ],
  },

  // ───────────────────────────── PHASE 6 ─────────────────────────────
  {
    id: 'phase-6',
    number: 6,
    title: { en: 'Technical Communication & Problem Solving', ms: 'Komunikasi Teknikal & Penyelesaian Masalah' },
    summary: {
      en: 'Bring it all together: investigate problems methodically and communicate findings clearly.',
      ms: 'Gabungkan semuanya: siasat masalah secara tersusun dan sampaikan dapatan dengan jelas.',
    },
    weeks: [
      {
        id: 'week-11',
        number: 11,
        title: { en: 'Investigating Like an Engineer', ms: 'Menyiasat Seperti Seorang Jurutera' },
        summary: {
          en: 'Move from fixing symptoms to finding and explaining root causes.',
          ms: 'Beralih daripada membetulkan simptom kepada mencari dan menerangkan punca sebenar.',
        },
        objectives: {
          en: [
            'Run a structured technical investigation.',
            'Separate symptoms from root causes.',
            'Choose a problem-solving approach that fits the problem.',
          ],
          ms: [
            'Menjalankan siasatan teknikal yang tersusun.',
            'Membezakan simptom dengan punca sebenar (root cause).',
            'Memilih pendekatan penyelesaian masalah yang sesuai dengan masalah.',
          ],
        },
        lessons: [
          { id: 'technical-investigation', title: { en: 'Technical investigation', ms: 'Siasatan teknikal' } },
          { id: 'root-cause-analysis', title: { en: 'Root cause analysis', ms: 'Analisis punca sebenar (root cause analysis)' } },
          { id: 'problem-solving-approaches', title: { en: 'Problem-solving approaches', ms: 'Pendekatan penyelesaian masalah' } },
        ],
        reflectionPrompts: {
          en: [
            'Think of a recurring problem in a project. What might its root cause be?',
            'Which investigation step do you tend to skip?',
          ],
          ms: [
            'Fikirkan satu masalah yang berulang dalam sesuatu projek. Apakah kemungkinan punca sebenarnya?',
            'Langkah siasatan mana yang anda selalu langkau?',
          ],
        },
      },
      {
        id: 'week-12',
        number: 12,
        title: { en: 'Communicating & Final Assessment', ms: 'Komunikasi & Penilaian Akhir' },
        summary: {
          en: 'Explain technical issues clearly, document what you find, and test your whole-system understanding.',
          ms: 'Terangkan isu teknikal dengan jelas, dokumentasikan dapatan anda, dan uji kefahaman anda tentang keseluruhan sistem.',
        },
        objectives: {
          en: [
            'Explain a technical issue clearly to technical and non-technical audiences.',
            'Ask precise technical questions and document findings so others can act on them.',
            'Demonstrate end-to-end system understanding in a final assessment.',
          ],
          ms: [
            'Menerangkan isu teknikal dengan jelas kepada audiens teknikal dan bukan teknikal.',
            'Bertanya soalan teknikal yang tepat dan mendokumentasikan dapatan supaya orang lain boleh bertindak.',
            'Menunjukkan kefahaman sistem dari hujung ke hujung dalam penilaian akhir.',
          ],
        },
        lessons: [
          { id: 'explaining-technical-issues', title: { en: 'Explaining issues and asking better questions', ms: 'Menerangkan isu dan bertanya soalan yang lebih baik' } },
          { id: 'documenting-findings', title: { en: 'Documenting technical findings', ms: 'Mendokumentasikan dapatan teknikal' } },
          { id: 'final-system-assessment', title: { en: 'Final system understanding assessment', ms: 'Penilaian akhir kefahaman sistem' } },
        ],
        reflectionPrompts: {
          en: [
            'Compare how you see a software system now with how you saw it in Week 1.',
            'What will you keep learning next, and why?',
          ],
          ms: [
            'Bandingkan cara anda melihat sistem perisian sekarang dengan cara anda melihatnya pada Minggu 1.',
            'Apa yang anda akan terus pelajari selepas ini, dan kenapa?',
          ],
        },
      },
    ],
  },
];
