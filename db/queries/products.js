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

// `GET /products/:id/tags`
export async function getProductTags(productId) {
  const result = await db.query(
    `
    SELECT id, name
    FROM tags
    JOIN products_tags ON tags.id = products_tags.tag_id
    WHERE products_tags.product_id = $1`,
    [productId]
  );
  return result.rows;
}

// -- joined tag / p_tag
//   -- tag_id = p_tag(id),
//   -- name,
//   -- product_id = product(id)
