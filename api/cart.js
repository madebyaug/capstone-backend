import { getCart, addCartProduct, deleteCartProduct } from "#db/queries/cart";
import requireBody from "#middleware/requireBody";
import express from "express";
const router = express.Router();
export default router;

// 🔒 `GET /Cart`
router
  .route("/")
  .get(requireBody(["userId"]), async (req, res, next) => {
    try {
      const userId = req.user.id;
      const cart = await getCart(userId);
      res.send(cart);
    } catch (err) {
      next(err);
    }
  })

  // 🔒 `POST /Cart`
  .post(
    requireBody(["userId", "productId", "quantity"]),
    async (req, res, next) => {
      try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;
        // creates a new order by the logged-in user
        const cart = await addCartProduct(userId, productId, quantity);
        res.send(cart);
      } catch (err) {
        next(err);
      }
    }
  );

// 🔒 `DELETE /Cart/:id`
router.delete(
  "/cart/:id",
  requireBody(["userId", "productId", "quantity"]),
  async (req, res, next) => {
    try {
      const userId = req.user.id;
      const { productId } = req.body;
      const cart = await deleteCartProduct(userId, productId);
      res.send(cart);
    } catch (err) {
      next(err);
    }
  }
);
