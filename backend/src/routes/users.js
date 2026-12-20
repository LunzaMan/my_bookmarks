import express from "express";

import {
  getUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/usersController.js";
import auth from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", registerUser);

router.post("/login", loginUser);

router.get("/profile", auth, getUser);

router.post("/logout", logoutUser);

export default router;
