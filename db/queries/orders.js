import db from "#db/client";

// 🔒 `POST /orders`
export async function createOrder(orderId, productId, quantity) {
  const result = await db.query(
    `
        INSERT INTO orders_products (order_id, product_id, quantity)
        VALUES ($1, $2, $3)
        RETURNING *`,
    [orderId, productId, quantity]
  );
  return result.rows[0];
}

// create table orders_products (
//   order_id int not null references orders(id) on delete cascade,
//   product_id int not null references products(id) on delete restrict,
//   quantity int not null,
//   -- size text check (size in ('s', 'm', 'l', 'xl', 'xxl')),
//   -- variation text check (variation in ('normal', 'distressed', 'vintage')),
//   unique (order_id, product_id)
// );

// 🔒 `GET /orders`
export async function getOrders() {
  const result = await db.query(
    `
        SELECT *
        FROM orders`
  );
  return result.rows;
}

// 🔒 `GET /orders`
export async function getOrder(userId) {
  const result = await db.query(
    `
        SELECT *
        FROM orders
        WHERE user_id = $1`,
    [userId]
  );
  return result.rows[0];
}

// // 🔒 `GET /orders/:id`
// export async function getOrder(orderId, userId) {
//   const result = await db.query(
//     `
//         SELECT *
//         FROM orders
//         WHERE id = $1 AND user_id = $2`,
//     [orderId, userId]
//   );
//   return result.rows[0];
// }

// // `GET /products/:id/order`
// export async function getUserOrders(userId) {
//   const result = await db.query(
//     `
//         SELECT orders.*
//         FROM orders
//         JOIN orders_products ON orders.id = orders_products.order_id
//         WHERE orders_products.product_id = $1 AND orders.user_id = $2`,
//     [productId, userId]
//   );
//   return result.rows;
// }
