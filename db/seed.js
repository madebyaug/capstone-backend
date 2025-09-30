import db from "#db/client";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  await createUser("foo", "bar");

  await db.query(`
    INSERT INTO tags (name, description)
    VALUES
      ('Branded', 'Collabs & Features'),
      ('Pre-Order', 'Upcoming Works'),
      ('Objects', 'Prints, Paintings & Products'),
      ('Discounted', 'Flash Sales'),
      ('Unavailable', 'Out-of-Stock'),
      ('Study', 'Experimental Works');
    `);

  await db.query(`
    INSERT INTO products (title, price, discounted, available, description, spec, image)
    VALUES
      ('A Self-Portrait of a Black Man in America', 
      3000.00, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/1/a.png", "/products/1/b.png", "/products/1/c.png"}'),

      ('$Not Junk', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/2/a.png", "/products/2/b.png", "/products/2/c.png"}'),

      ('Black Maybe', 
      75.99, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/3/a.png", "/products/3/b.png", "/products/3/c.png"}'),
      
      ('For My Onlyfans', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/4/a.png", "/products/4/b.png", "/products/4/c.png"}'),
      
      ('The Greedy', 
      49.99, 25.99, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/5/a.png", "/products/5/b.png", "/products/5/c.png"}'),
      
      ('Dreamsoul', 
      49.99, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/5/a.png", "/products/5/b.png", "/products/5/c.png"}'),
      
      ('BOF: We Outside Outside', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/6/a.png", "/products/6/b.png", "/products/6/c.png"}'),
      
      ('Failed Company Card', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/6/a.png", "/products/6/b.png", "/products/6/c.png"}'),
      
      ('Benjamin Edgar Mug', 
      100.00, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/products/6/a.png", "/products/6/b.png", "/products/6/c.png"}');
    `);

  await db.query(`
    INSERT INTO products_tags (product_id, tag_id)
    VALUES
      (1, 3),
      (2, 6),
      (3, 2), (3, 3),
      (4, 6),
      (5, 1), (5, 4),
      (6, 1), (6, 2),
      (7, 6),
      (8, 6),
      (9, 3), (9, 5);
    `);
}
