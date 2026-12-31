import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";

import config from "./config/config.js";
import connectDB from "./lib/db.js";
import connectCloudinary from "./lib/cloudinary.js";

const app = express();
const __dirname = path.resolve();

connectCloudinary();

app.use(express.json()); // is Express middleware that parses incoming JSON request bodies and makes the parsed data available through req.body.
app.use(cors({ origin: config.clientUrl, credentials: true }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.listen(config.port, config.hostname, () => {
  console.log(`Server is running at http://${config.hostName}:${config.port}`);
  connectDB();
});
