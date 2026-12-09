# Fact check: "Tables and relationships" (Week 5, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-05/tables-and-relationships/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | PostgreSQL: Foreign keys (tutorial) | https://www.postgresql.org/docs/current/tutorial-fk.html |
| B | PostgreSQL: Constraints (foreign keys) | https://www.postgresql.org/docs/current/ddl-constraints.html |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| A foreign key's values must match a row in another table; this keeps referential integrity | B: "must match the values appearing in some row of another table… maintains the referential integrity" | ✅ |
| `ON DELETE CASCADE` deletes dependent rows; `ON DELETE RESTRICT` blocks the delete | B: the products/orders/order_items example uses exactly these | ✅ |
| An order for a non-existent customer is rejected; a book in an order cannot be deleted | Tested in SQLite with `PRAGMA foreign_keys=ON`: "FOREIGN KEY constraint failed" | ✅ Tested |
| Many-to-many uses a join table with a composite primary key | B: `order_items` with `PRIMARY KEY (product_no, order_id)` | ✅ |
| Store each fact once; copying the price paid is a deliberate exception | General data-modelling practice | ℹ️ Generalisation |

## Illustrative content

All Book Shop tables, the reviews exercise, the 409 "referenced by existing orders" message.

## Outcome

No corrections needed.
