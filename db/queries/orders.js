import db from "#db/client";

// 🔒 `POST /orders`
export async function createOrder(date, note, userId) {
  const result = await db.query(
    `
        INSERT INTO orders (date, note, user_id)
        VALUES ($1, $2, $3)
        RETURNING *`,
    [date, note, userId]
  );
  return result.rows[0];
}

// 🔒 `GET /orders`
export async function getOrders(userId) {
  const result = await db.query(
    `
        SELECT *
        FROM orders
        WHERE user_id = $1`,
    [userId]
  );
  return result.rows;
}

// 🔒 `GET /orders/:id`
export async function getOrder(orderId, userId) {
  const result = await db.query(
    `
        SELECT *
        FROM orders
        WHERE id = $1 AND user_id = $2`,
    [orderId, userId]
  );
  return result.rows[0];
}
