import jwt from "jsonwebtoken";
import User from "../models/User.js";
import mongoose from "mongoose";

// THIS IS AUTHORIZATION NOT AUTHENTICATION

// const auth = async (req, res, next) => {
//   if (!req.cookies.token || !req.cookies.token.startsWith("Bearer")) {
//     throw new Error("NoToken");
//   }
//
//   const token = req.cookies.token.split(" ")[1];
//
//   const decodedToken = jwt.decode(token, process.env.JWT_SECRET);
//
//   if (!decodedToken) throw Error("InvalidToken");
//
//   req.user = await User.findById(decodedToken.id).select("-password");
//
//   next();
// };

const auth = async (req, res, next) => {
  console.log("Auth is connected");
  if (!req.cookies.token) {
    throw new Error("NoToken");
  }

  const decodedToken = jwt.verify(req.cookies.token, process.env.JWT_SECRET);

  req.user = await User.findById(decodedToken.id).select("-password");

  next();
};

export default auth;
