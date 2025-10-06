import db from "#db/client";

// `GET /Tags`
export async function getTags() {
  const result = await db.query(`SELECT name FROM tags`);
  return result.rows;
}

// `GET /Tags/:id`
export async function getTag(tagId) {
  const result = await db.query(
    `
    SELECT name 
    FROM tags 
    WHERE id = $1`,
    [tagId]
  );
  return result.rows[0];
}
