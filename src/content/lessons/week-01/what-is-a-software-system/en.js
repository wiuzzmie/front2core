// Week 1 · Lesson 1: What is a software system?  (English)
// See ../../../README.md for the lesson format. Translation: ./ms.js

export default {
  id: 'what-is-a-software-system',
  status: 'draft',
  estimatedMinutes: 20,
  summary:
    'See a web application as a set of connected parts (front-end, back-end, database, external services and infrastructure) instead of just the screen you build.',

  sections: {
    // ── 1. What is it? ───────────────────────────────────────────
    whatIsIt: [
      {
        type: 'paragraph',
        text: 'A **software system** is a set of parts that work together to do a useful job for people. The page you build in React is one important part, but it is not the whole system. In most web applications, behind that page there is code running on a server, a place where data is stored, and the connections between them.',
      },
      {
        type: 'paragraph',
        text: 'Most web applications you will work on are made of the same core parts. Throughout this course we will use one fictional application, the **Book Shop**, where customers browse books, add them to a cart and place orders.',
      },
      {
        type: 'table',
        headers: ['Part', 'What it does', 'In the Book Shop'],
        rows: [
          ['**Front-end** (client)', 'What users see and interact with. Runs in the browser.', 'Catalogue page, "Add to cart" button, checkout form'],
          ['**Back-end** (server)', 'Receives requests, applies rules and coordinates the work.', 'Checks stock, calculates the order total, creates the order'],
          ['**Database**', 'Stores organised data so it is kept after the page is closed and can be searched and updated.', 'Books, customers, orders'],
          ['**External services**', 'Specialist jobs handled by other providers.', 'Payment provider, email service for order confirmations'],
          ['**Infrastructure**', 'The machines, network and configuration everything runs on.', 'Hosting provider, domain name, environment settings'],
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        text: 'You will study each part in depth over the coming weeks. For now, the goal is simply to see that these parts exist and that they **depend on each other**.',
      },
    ],

    // ── 2. Why is it important? ──────────────────────────────────
    whyItMatters: [
      {
        type: 'paragraph',
        text: 'As a front-end developer, you see the system through one window: the user interface. When something goes wrong, the **symptom** usually appears in the UI, even when the **cause** is somewhere else entirely.',
      },
      {
        type: 'paragraph',
        text: 'Take a bug report that says "the Place order button does nothing". The cause could be:',
      },
      {
        type: 'list',
        items: [
          'a JavaScript error in the browser (front-end)',
          'the server rejecting the request, for example because the user is not logged in (back-end)',
          'the database taking too long to respond (database)',
          'the payment provider being temporarily unavailable (external service)',
          'a setting that is different in production than on your laptop (infrastructure)',
        ],
      },
      {
        type: 'paragraph',
        text: 'Developers who understand the whole system can narrow down **where** a problem lives, ask the **right person** the **right question**, and build features that fit how the rest of the system works.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'System awareness',
        text: 'System awareness does not mean knowing everything. It means knowing **which part to look at** and **what question to ask**.',
      },
    ],

    // ── 3. How does it work? ─────────────────────────────────────
    howItWorks: [
      {
        type: 'paragraph',
        text: 'A system works by passing information between its parts. Each part has a clear responsibility, and the parts talk to each other in agreed ways. You will learn those "languages" later: HTTP and APIs in Phase 2, and SQL in Phase 3.',
      },
      {
        type: 'paragraph',
        text: 'Let us follow a single action through the Book Shop: a customer clicks **Add to cart**.',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Browser', detail: 'React handles the click and sends a request' },
          { label: 'Network', detail: 'The request travels over the internet (HTTPS)' },
          { label: 'Server', detail: 'Checks the book exists and is in stock' },
          { label: 'Database', detail: 'Saves the item in the customer’s cart' },
          { label: 'Server', detail: 'Sends back a response with the updated cart' },
          { label: 'Browser', detail: 'Updates the cart count on screen' },
        ],
        caption: 'One click, six steps: a full round trip through the system.',
      },
      {
        type: 'paragraph',
        text: 'Notice that the front-end **does not talk to the database directly**. It asks the server, and the server decides what happens. This is deliberate. Front-end code runs on the user’s own device, where checks can easily be bypassed: someone can change the code or send requests without using your page at all. Rules that must always be enforced, such as prices, stock limits and who can see which data, therefore belong **outside the browser**, usually on the server.',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'An exception you may meet',
        text: 'Some platforms (Firebase is a well-known example) let front-end code read and write the database directly. In that setup, the rules are enforced by **security rules on the database service** instead of server code. The principle stays the same: never rely on the browser alone to protect data.',
      },
      {
        type: 'paragraph',
        text: 'From the front-end side, the request in step 1 often looks like the code below. You may have written something similar already:',
      },
      {
        type: 'code',
        language: 'js',
        caption: 'Front-end code that sends the "Add to cart" request',
        code: `async function addToCart(bookId) {
  try {
    // 1. Ask the server to add the book to the cart
    const response = await fetch('/api/cart/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, quantity: 1 }),
    });

    // 2. The server answered, but may have said no (e.g. out of stock)
    if (!response.ok) {
      showError('Sorry, this book could not be added to your cart.');
      return;
    }

    // 3. Use the server's answer to update the screen
    const cart = await response.json();
    updateCartCount(cart.totalItems);
  } catch {
    // 4. The request never got an answer (e.g. the user is offline)
    showError('Could not reach the shop. Check your connection.');
  }
}`,
      },
      {
        type: 'paragraph',
        text: 'Everything after `fetch(...)` sends the request and before the response comes back happens **outside** your front-end code, in parts of the system you cannot see from the browser. This course is about making those parts visible.',
      },
      {
        type: 'paragraph',
        text: 'Notice also that the code handles **two different kinds of failure**. `fetch` does not treat an error status from the server (such as 404) as a failure. The server did answer, so we check `response.ok` ourselves. `fetch` does fail (rejects) on other problems, such as the network being down, which is why there is also a `catch`. Two failure paths, because two different parts of the system can fail.',
      },
      {
        type: 'callout',
        variant: 'illustrative',
        text: 'The `/api/cart/items` address and the helper functions `showError` and `updateCartCount` are invented for this example. Real projects choose their own URLs and code structure. `fetch` itself is a real browser feature (see References).',
      },
    ],

    // ── 4. How is it used in real software development? ──────────
    inRealProjects: [
      {
        type: 'paragraph',
        text: 'In real teams, different parts of the system are often owned by different people. Typical responsibilities look like this, although the split varies a lot between companies:',
      },
      {
        type: 'list',
        items: [
          '**Front-end developers** build the UI and call the back-end’s APIs.',
          '**Back-end developers** build those APIs and implement business rules.',
          '**Back-end developers or database specialists** design how data is stored.',
          '**DevOps or platform engineers** manage hosting, deployment and infrastructure.',
          '**Product managers and QA** define what the system should do and check that it does.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Understanding the whole system makes everyday work smoother:',
      },
      {
        type: 'list',
        items: [
          '**Building a form:** you check what data the API expects before designing the fields.',
          '**Reporting a bug:** you write "Checkout returns an error when the cart has more than 10 items" instead of "checkout is broken".',
          '**Discussing a feature:** you ask where a rule should be enforced, not only how it should look.',
          '**On release day:** you know that production can be configured differently from your laptop.',
        ],
      },
    ],

    // ── 5. Practical example ─────────────────────────────────────
    example: [
      {
        type: 'callout',
        variant: 'illustrative',
        title: 'Illustrative scenario',
        text: 'This situation is invented to show a way of thinking. It is not a real incident.',
      },
      {
        type: 'paragraph',
        text: 'Shop staff restock the book “The Quiet Server”, but a customer reports that the website still shows **"Out of stock"**.',
      },
      {
        type: 'paragraph',
        text: 'A UI-only view says: "The label is wrong, so I will fix the component." A system-aware view first asks **where the value comes from**, and checks each part in turn:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Front-end:** Is the page showing the latest data from the server, or an old copy? Check the request in the browser’s DevTools Network tab.',
          '**Back-end:** What does the server’s response actually say: `stock: 0` or `stock: 12`?',
          '**Database:** Was the new stock number actually saved?',
          '**Process:** Did staff save the update in the admin page, or only write it in a separate spreadsheet?',
        ],
      },
      {
        type: 'paragraph',
        text: 'Each check rules out some possible causes. If the server’s response already says `stock: 0`, changing the React component would **hide** the real problem rather than fix it. The page would then show "In stock" for a book the system still believes is unavailable.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'The **Network** panel in your browser’s DevTools lists the requests the page makes and the responses it receives. It only records while DevTools is open, so open it first and then reload the page or repeat the action. It is one of the most useful tools for seeing beyond the front-end, and you will use it a lot in Phase 2.',
      },
    ],
  },

  // ── 6. Exercise ────────────────────────────────────────────────
  exercise: {
    scenario: [
      {
        type: 'paragraph',
        text: 'Several Book Shop customers report that their **Order history** page is empty, even though they have placed orders before. Other customers see their orders normally.',
      },
    ],
    tasks: [
      'List every part of the system involved in showing the Order history page.',
      'For each part, write one question you would ask to check whether the problem is there.',
      'Which check would you do first, and why?',
    ],
    guidance: [
      {
        type: 'paragraph',
        text: '**Parts involved:** the front-end page, the request to the server, the server code that finds a customer’s orders, the login system that tells the server who the customer is, and the database that stores the orders.',
      },
      {
        type: 'list',
        items: [
          '**Front-end:** Does the page receive orders but fail to display them?',
          '**Request:** Is the request sent at all, and does it succeed?',
          '**Login:** Does the server correctly know which customer is asking?',
          '**Server:** Is it searching for orders with the right customer?',
          '**Database:** Do these customers actually have orders saved?',
        ],
      },
      {
        type: 'paragraph',
        text: '**A good first check:** open the Network tab while logged in as an affected customer and look at the server’s response. If the response contains orders, the problem is likely in the front-end. If it is empty, look behind the API. One check splits the possible causes into two groups, and tells you which group to investigate.',
      },
      {
        type: 'paragraph',
        text: '**Clue to notice:** the problem affects only **some** customers. A broken component would usually affect everyone, so something about these customers’ data or accounts is a strong lead.',
      },
    ],
  },

  // ── 7. Knowledge checkpoint ────────────────────────────────────
  checkpoint: [
    {
      id: 'q1',
      question: 'Which description best matches a software system?',
      options: [
        'The front-end code of a website.',
        'A set of parts, such as the UI, server, database and external services, working together to do a job for users.',
        'A database and the tables inside it.',
        'Any program that runs on a server.',
      ],
      correctIndex: 1,
      explanation:
        'A system is the combination of parts and the connections between them. The front-end, the database and server programs are each only one part of the whole.',
    },
    {
      id: 'q2',
      question:
        'In the Book Shop, where must the rule "a customer cannot order more copies than are in stock" be enforced?',
      options: [
        'Only in the React component that shows the quantity selector.',
        'On the server, because front-end code runs on the user’s device and can be changed.',
        'In the CSS, by hiding the button when stock is low.',
        'In the browser’s local storage.',
      ],
      correctIndex: 1,
      explanation:
        'The front-end can (and often should) also check stock, because it gives users faster feedback. But checks in the browser are easy to bypass, so the server must make the final decision. CSS and local storage cannot enforce rules: both are under the user’s control.',
    },
    {
      id: 'q3',
      question:
        'After clicking "Place order", a user sees an error message. What can you say for certain?',
      options: [
        'The bug is in the front-end code.',
        'The server is down.',
        'The symptom appears in the UI, but the cause could be in any part of the system.',
        'The database has lost data.',
      ],
      correctIndex: 2,
      explanation:
        'Where a problem is seen is not necessarily where it is caused. The first step is to gather evidence, for example by checking the server’s response in the Network tab, before deciding which part to investigate.',
    },
  ],

  // ── 8. References ──────────────────────────────────────────────
  references: [
    {
      title: 'How the web works',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      description: 'A beginner-friendly overview of what happens when you open a web page.',
    },
    {
      title: 'Client-server overview',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
      description: 'How browsers (clients) and servers exchange requests and responses.',
    },
    {
      title: 'Introduction to the server side',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction',
      description: 'What server-side code does and how it differs from client-side code.',
    },
    {
      title: 'Using the Fetch API',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'How fetch() sends requests, why it does not reject on error statuses like 404, and how to check response.ok.',
    },
    {
      title: 'Client-side form validation',
      source: 'MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
      description: 'Explains why checks in the browser are easy to bypass and must be repeated on the server.',
    },
    {
      title: 'Inspect network activity',
      source: 'Chrome DevTools',
      url: 'https://developer.chrome.com/docs/devtools/network',
      description: 'A hands-on tutorial for the Network panel used in the example and exercise.',
    },
    {
      title: 'Get started with Cloud Firestore Security Rules',
      source: 'Firebase',
      url: 'https://firebase.google.com/docs/firestore/security/get-started',
      description: 'Optional: an example of a platform where security rules replace server-side authorization code.',
    },
  ],
};
