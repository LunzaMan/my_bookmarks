import express from "express";
import {
  getBookmarks,
  newBookmark,
  updateBookmark,
  deleteBookmark,
  getBookmarkById,
  BookmarkWithTag,
} from "../controllers/bookmarksController.js";
import auth from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", auth, getBookmarks);

router.post("/", auth, newBookmark);

router
  .route("/:id")
  .get(auth, getBookmarkById)
  .put(auth, updateBookmark)
  .delete(auth, deleteBookmark);

router.get("/tags/:tag", BookmarkWithTag);
export default router;
