import express, { Router } from "express";
import {
  getFolder,
  createFolder,
  getFolderById,
  updateFolder,
  deleteFolder,
} from "../controllers/foldersController.js";
import auth from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", auth, getFolder);

router.post("/", auth, createFolder);

router
  .route("/:id")
  .get(auth, getFolderById)
  .put(auth, updateFolder)
  .delete(auth, deleteFolder);
export default router;
