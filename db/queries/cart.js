import db from "#db/client";

// 🔒 `GET /Cart`
export async function getCart(userId) {
  const result = await db.query(
    `
        SELECT *
        FROM Cart
        WHERE user_id = $1`,
    [userId]
  );
  return result.rows;
}

// 🔒 `POST /Cart`
export async function addCartProduct(userId, productId, quantity) {
  const result = await db.query(
    `
        INSERT INTO Cart
        VALUES ($1, $2, $3)
        RETURNING *`,
    [userId, productId, quantity]
  );
  return result.rows[0];
}

// 🔒 `PUT /Cart`
export async function updateCartProduct(userId, productId, quantity) {
  const result = await db.query(
    `
        UPDATE Cart
        SET quantity = quantity + 1
        WHERE user_id = $1 AND product_id = $2`,
    [userId, productId, quantity]
  );
  return result.rows[0];
}

// 🔒 `DELETE /Cart`
export async function deleteCartProduct(userId, productId) {
  const result = await db.query(
    `
        UPDATE Cart
        SET quantity = quantity - 1
        WHERE user_id = $1 AND product_id = $2`,
    [userId, productId]
  );
  return result.rows[0];
}
