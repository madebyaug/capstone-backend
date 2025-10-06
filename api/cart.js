import express from "express";
import {
  getCart,
  addCartProduct,
  deleteCartProduct,
  updateCartProduct,
} from "#db/queries/cart";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

const router = express.Router();
export default router;

//* 🔒 All routes require user
router.use(requireUser);

router
  .route("/")
  // 🔒 `GET /Cart`
  .get(async (req, res, next) => {
    try {
      console.log(`- get user cart`);
      // gets user id
      const userId = req.user.id;
      // gets all product by logged-in user
      const cart = await getCart(userId);
      res.send(cart);
    } catch (err) {
      next(err);
    }
  })

  // 🔒 `POST /Cart`
  .post(requireBody(["productId", "quantity"]), async (req, res, next) => {
    try {
      console.log(`- create user cart`);
      // gets user id
      const userId = req.user.id;
      const { productId, quantity } = req.body;
      // add new product by logged-in user
      const cart = await addCartProduct(userId, productId, quantity);
      res.send(cart);
    } catch (err) {
      next(err);
    }
  });

router
  .route("/cart/:id")
  // 🔒 `PUT /Cart/:id`
  .put(requireBody(["productId", "quantity"]), async (req, res, next) => {
    try {
      console.log(`- update user cart`);
      // gets user id
      const userId = req.user.id;
      // gets the product
      const { productId, quantity } = req.body;
      // updates product by logged-in user
      const cart = await updateCartProduct(userId, productId, quantity);
      res.send(cart);
    } catch (err) {
      next(err);
    }
  })

  // 🔒 `DELETE /Cart/:id`
  .delete(requireBody(["productId", "quantity"]), async (req, res, next) => {
    try {
      console.log(`- delete user cart`);
      // gets user id
      const userId = req.user.id;
      // gets the product
      const { productId } = req.body;
      // removes product by logged-in user
      const cart = await deleteCartProduct(userId, productId);
      res.send(cart);
    } catch (err) {
      next(err);
    }
  });
