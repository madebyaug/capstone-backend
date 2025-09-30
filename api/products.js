import express from "express";
import { getProducts, getProduct } from "../db/queries/query.js";

const router = express.Router();
export default router;

//* `GET /products`
router.get("/", async (req, res, next) => {
  try {
    const products = await getProducts();
    res.send(products);
  } catch (err) {
    console.error;
    next(err);
  }
});

//* `GET /products/:id`
router.get("/:id", async (req, res, next) => {
  try {
    const productId = Number(req.params.id);
    if (isNaN(productId))
      return res.status(404).json({ error: "Invalid data" });
    const product = await getProduct(productId);

    // sends 404 if the product with that id does not exist
    if (!product) return res.status(404).json({ error: "Product not found" });

    // sends the specific product
    res.send(product);
  } catch (err) {
    console.error(err);
    next(err);
  }
});
