import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import bookmarkRouter from "./routes/bookmarks.js";
import folderRouter from "./routes/folders.js";
import userRouter from "./routes/users.js";
import { connectDB } from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";
import { corsOption } from "./constants/corsOption.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors(corsOption));

app.use(express.json());

app.use(cookieParser());

app.use("/api/bookmarks", bookmarkRouter);
app.use("/api/folders", folderRouter);
app.use("/api/users", userRouter);

app.use(errorHandler);

app.listen(process.env.PORT);
