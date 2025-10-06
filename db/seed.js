import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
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
    INSERT INTO products (title, price, discounted, available, description, spec, images)
    VALUES
      ('A Self-Portrait of a Black Man in America', 
      3000.00, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/1a.png", "/src/assets/img/1b.png", "/src/assets/img/1c.png"}'),

      ('$Not Junk', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/2a.png", "/src/assets/img/2b.png", "/src/assets/img/2c.png"}'),

      ('Black Maybe', 
      75.99, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/3a.png", "/src/assets/img/3b.png", "/src/assets/img/3c.png"}'),
      
      ('For My Onlyfans', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/4a.png", "/src/assets/img/4b.png", "/src/assets/img/4c.png"}'),
      
      ('The Greedy', 
      49.99, 25.99, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/5a.png", "/src/assets/img/5b.png", "/src/assets/img/5c.png"}'),
      
      ('Dreamsoul', 
      49.99, null, true,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/6a.png", "/src/assets/img/6b.png", "/src/assets/img/6c.png"}'),
      
      ('BOF: We Outside Outside', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/7a.png", "/src/assets/img/7b.png", "/src/assets/img/7c.png"}'),
      
      ('Failed Company Card', 
      null, null, null,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/8a.png", "/src/assets/img/8b.png", "/src/assets/img/8c.png"}'),
      
      ('Benjamin Edgar Mug', 
      100.00, null, false,
      'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. 
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. (500 characters max)',
      'Rorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Rorem ipsum dolor sit amet, consectetur adipiscing elit. (200 characters max)',
      '{"/src/assets/img/9a.png", "/src/assets/img/9b.png", "/src/assets/img/9c.png"}');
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
