import express from "express";
const app = express();
export default app;

// Router
import usersRouter from "#api/users";
import productsRouter from "#api/users";
import cartRouter from "#api/users";
import ordersRouter from "./api/orders.js";

import getUserFromToken from "#middleware/getUserFromToken";
import handlePostgresErrors from "#middleware/handlePostgresErrors";
import cors from "cors";
import morgan from "morgan";

app.use(cors({ origin: process.env.CORS_ORIGIN ?? /localhost/ }));

app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(getUserFromToken);

// app.get("/", (req, res) => res.send("Welcome to SHOP AUG SVCS!"));

// Route
app.use("/user", usersRouter); // User Data
app.use("/products", productsRouter);
app.use("/orders", ordersRouter); // TrackOrder
app.use("/cart", cartRouter);

//! Errors
app.use(handlePostgresErrors);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
