import express from "express";
import { getTags } from "#db/queries/tags";

const router = express.Router();
export default router;

//* `GET /tags`
router.get("/", async (req, res, next) => {
  try {
    console.log(`- get all home tags`);
    const tags = await getTags();
    res.json(tags);
  } catch (err) {
    console.error;
    next(err);
  }
});
