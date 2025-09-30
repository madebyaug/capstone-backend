import db from "#db/client";

// `GET /products`
export async function getProducts() {
  const result = await db.query(`SELECT * FROM products`);
  return result.rows;
}

// `GET /products/:id`
export async function getProduct(productId) {
  const result = await db.query(
    `
        SELECT * 
        FROM products
        WHERE id = $1`,
    [productId]
  );
  return result.rows[0];
}

// `GET /products/:id/order`
export async function getOrdersWithProduct(productId, userId) {
  const result = await db.query(
    `
        SELECT orders.*
        FROM orders
        JOIN orders_products ON orders.id = orders_products.order_id
        WHERE orders_products.product_id = $1 AND orders.user_id = $2`,
    [productId, userId]
  );
  return result.rows;
}
