
DROP TABLE IF EXISTS products_tags;
DROP TABLE IF EXISTS tags;
DROP TABLE IF EXISTS orders_products;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS products;

-- create database shop_aug_svcs;

-- list of users
create table users (
  id serial primary key,
  username text unique not null,
  -- email text unique not null,
  password text not null
);

-- list of products
create table products (
  id serial primary key,
  title text unique not null,
  price decimal(10,2) null,
  discounted decimal(10,2) null,
  available boolean default true,
  description text not null,
  spec text not null,
  images text[]
);

-- list of product tags
create table tags (
  id serial primary key,
  name text unique not null,
  description text default ''
);

-- list of taged products
create table products_tags (
  product_id int not null references products(id) on delete restrict,
  tag_id int not null references tags(id) on delete cascade,
  unique (product_id, tag_id)
);

-- joined tag / p_tag
  -- tag = p_tag,
  -- name text unique not null,
  -- product_id = product id


-- list of user order (track order form)
create table orders (
  id serial primary key,
  date date not null,
  note text default '',
  user_id int not null references users(id) on delete cascade
);

-- list of user FINAL order history
create table orders_products (
  order_id int not null references orders(id) on delete cascade,
  product_id int not null references products(id) on delete restrict,
  quantity int not null,
  -- size text check (size in ('s', 'm', 'l', 'xl', 'xxl')),
  -- variation text check (variation in ('normal', 'distressed', 'vintage')),
  unique (order_id, product_id)
);

-- list of user CURRENT order history (checkout - before user submits order)
create table cart (
  id serial primary key,
  user_id int not null references users(id) on delete cascade,
  product_id int not null references products(id) on delete restrict,
  quantity int not null,
  -- size text check (size in ('s', 'm', 'l', 'xl', 'xxl')),
  -- variation text check (variation in ('normal', 'distressed', 'vintage')),
  unique (user_id, product_id)
);