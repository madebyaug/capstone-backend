import express from "express";
import requireBody from "#middleware/requireBody";
import {
  createUser,
  getUserByUsernameAndPassword,
  getUsers,
  getUserById,
} from "#db/queries/users";
import { createToken } from "#utils/jwt";

const router = express.Router();
export default router;

//* `GET /user`
router.route("/").get(async (req, res, next) => {
  try {
    console.log("- users list");
    const users = await getUsers();
    res.send(users);
  } catch (err) {
    next(err);
  }
});

//* `GET /user/:id`
router.route("/:id").get(async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    console.log(`- get user, ${userId}`);
    const result = await getUserById(userId);
    res.send(result);
  } catch (err) {
    next(err);
  }
});

//* `POST /user/register`
router
  .route("/register")
  .post(requireBody(["username", "password"]), async (req, res, next) => {
    try {
      const { username, password } = req.body;
      console.log(`- new user, ${username}`);
      const user = await createUser(username, password);

      const token = await createToken({ id: user.id });
      res.status(201).send(token);
    } catch (err) {
      next(err);
    }
  });

//* `POST /user/login`
router
  .route("/login")
  .post(requireBody(["username", "password"]), async (req, res, next) => {
    try {
      const { username, password } = req.body;
      console.log(`- ${username}, logged-in`);
      const user = await getUserByUsernameAndPassword(username, password);
      if (!user) return res.status(401).send("Invalid username or password.");

      const token = await createToken({ id: user.id });
      res.send(token); // this is questionable
    } catch (err) {
      next(err);
    }
  });
