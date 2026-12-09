// THE BOOK SHOP: running case study
// ---------------------------------------------------------------
// One fictional application that every lesson refers back to.
// Learners meet it in Week 1 and keep exploring it until Week 12,
// so separate topics (APIs, databases, deployment…) build into ONE
// connected picture of a real system.
//
// This file is the reference for lesson writers: keep examples
// consistent with these details. Everything here is ILLUSTRATIVE.
// It is not a real product.

export const caseStudy = {
  name: 'Book Shop',
  description:
    'A small online shop where customers browse books, add them to a cart, place orders and view their order history. Shop staff manage books and stock through an admin page.',

  users: [
    { role: 'Customer', goals: ['Find a book', 'Buy it', 'Track the order'] },
    { role: 'Shop staff', goals: ['Add and edit books', 'Update stock', 'Process orders'] },
  ],

  // What users see (front-end)
  pages: ['Catalogue', 'Book details', 'Cart', 'Checkout', 'Order history', 'Admin: manage books'],

  // What the front-end calls (back-end API). Introduced properly in Phase 2.
  apiEndpoints: [
    'GET /api/books',
    'GET /api/books/:id',
    'POST /api/cart/items',
    'POST /api/orders',
    'GET /api/orders',
  ],

  // Where data lives (database). Introduced properly in Phase 3.
  databaseTables: ['books', 'customers', 'cart_items', 'orders', 'order_items'],

  // Services run by other companies
  externalServices: ['Payment provider', 'Email service (order confirmations)'],

  // Example business rules. Explored in Phase 4.
  businessRules: [
    'A customer cannot order more copies than are in stock.',
    'An order is only confirmed after payment succeeds.',
    'Customers can only see their own orders.',
  ],
};
