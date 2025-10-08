import express from "express";
const app = express();
export default app;

// Router
import usersRouter from "./api/users.js";
import productsRouter from "./api/products.js";
import cartRouter from "./api/cart.js";
import ordersRouter from "./api/orders.js";
import tagsRouter from "./api/tags.js";

import getUserFromToken from "#middleware/getUserFromToken";
import handlePostgresErrors from "#middleware/handlePostgresErrors";
import cors from "cors";
import morgan from "morgan";

app.use(cors({ origin: process.env.CORS_ORIGIN ?? /localhost/ }));

app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(getUserFromToken);

// Route
app.use("/users", usersRouter); // User Data
app.use("/products", productsRouter);
app.use("/orders", ordersRouter); // TrackOrder
app.use("/cart", cartRouter);
app.use("/tags", tagsRouter);

//* Index
app.get("/", (req, res) => {
  console.log(`- database online`);
  res.send(`Welcome to Shop-Aug-Svcs Database!`);
});

//! Errors
app.use(handlePostgresErrors);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
