import express from "express";
import { createOrder, getOrder, getOrders } from "#db/queries/orders";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";

const router = express.Router();
export default router;

//* 🔒 All routes require user
// router.use(requireUser);

//* 🔒 `POST /orders`
// sends 400 if request body does not include a `date`
router.post(
  "/",
  requireBody(["productId", "quantity"]),
  async (req, res, next) => {
    try {
      console.log(`- user order created`);
      const { orderId, productId, quantity } = req.body;
      // creates a new order by the logged-in user
      const order = await createOrder(orderId, productId, quantity);
      // sends it with status 201
      res.status(201).send(order);
    } catch (err) {
      console.error(err);
      next(err);
    }
  }
);

//* `GET /orders`
router.get("/", async (req, res, next) => {
  try {
    console.log(`- get all orders`);
    const result = await getOrders();
    res.json(result);
  } catch (err) {
    console.error;
    next(err);
  }
});

//* 🔒 `GET /orders/:id`
router.get("/:id", async (req, res, next) => {
  const orderId = Number(req.params.id);
  try {
    console.log(`- get user order`);
    if (isNaN(orderId)) return res.status(400).json({ error: "Data invalid" });
    // sends the order with the specified id
    const order = await getOrder(req.user.id);
    // sends 404 if the order does not exist
    if (!order.length)
      return res.status(404).json({ error: "Order not found" });
    // sends 403 if the logged-in user is not the user who made the order
    if (order.user_id !== req.user.id) {
      return res.status(403).json({ error: "Not user order" });
    }
    res.send(order);
  } catch (err) {
    console.error(err);
    next(err);
  }
});
