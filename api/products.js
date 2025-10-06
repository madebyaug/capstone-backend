import express from "express";
import {
  getProduct,
  getProducts,
  getProductTags,
} from "../db/queries/products.js";

const router = express.Router();
export default router;

//* `GET /products`
router.get("/", async (req, res, next) => {
  try {
    console.log(`- get all home product`);
    const products = await getProducts();
    res.json(products);
  } catch (err) {
    console.error;
    next(err);
  }
});

//* `GET /products/:id`
router.get("/:id", async (req, res, next) => {
  try {
    console.log(`- get product`);
    const productId = Number(req.params.id);
    if (isNaN(productId))
      return res.status(404).json({ error: "Invalid data" });
    const product = await getProduct(productId);

    // sends 404 if the product with that id does not exist
    if (!product) return res.status(404).json({ error: "Product not found" });

    // sends the specific product
    res.json(product);
  } catch (err) {
    console.error(err);
    next(err);
  }
});

//* `GET /products/:id/tags`
router.get("/:id/tags", async (req, res, next) => {
  try {
    console.log(`- get product tags`);
    const productId = Number(req.params.id);
    if (isNaN(productId))
      return res.status(404).json({ error: "Invalid data" });
    const product = await getProductTags(productId);

    // sends 404 if the product with that id does not exist
    if (!product) return res.status(404).json({ error: "Product not found" });

    // sends the specific product
    res.json(product);
  } catch (err) {
    console.error(err);
    next(err);
  }
});
