import bcrypt from "bcryptjs";

import User from "../models/User.js";
import {
  checkDuplicateUser,
  checkIfUserExists,
} from "../utils/checkDuplicate.js";
import { generateJWT } from "../utils/generateJwt.js";

export const registerUser = async (req, res) => {
  const { username, email, password, role = "user" } = req.body;

  await checkDuplicateUser(email);

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = new User({ username, email, password: hashedPassword, role });

  const token = generateJWT(user._id);

  await user.save();
  res.status(201).json({ user, token });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  await checkIfUserExists(email);

  const user = await User.findOne({ email });

  if (!password || !bcrypt.compare(password, user.password))
    throw new Error("incorrectPassword");

  const token = generateJWT(user._id);

  res.status(200).json({ token });
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.user.id);

  res.status(201).json({ user });
};
