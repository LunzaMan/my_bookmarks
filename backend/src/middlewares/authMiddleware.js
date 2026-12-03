import jwt from "jsonwebtoken";
import User from "../models/User.js";
import mongoose from "mongoose";

const auth = async (req, res, next) => {
  if (
    !req.headers.authorization ||
    !req.headers.authorization.startsWith("Bearer")
  ) {
    throw new Error("NoToken");
  }

  const token = req.headers.authorization.split(" ")[1];

  const decodedToken = jwt.decode(token, process.env.JWT_SECRET);

  if (!decodedToken) throw Error("InvalidToken");

  req.user = await User.findById(decodedToken.id).select("-password");

  next();
};

export default auth;
