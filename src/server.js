
// src/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import postsRouter from "./routes/posts.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

// Middlewares
app.use(cors());
app.use(express.json()); // parse application/json
app.use(express.urlencoded({ extended: true })); // parse urlencoded form data

// Root route
app.get("/", (req, res) => {
  res.send("Backend-A2 API is running. See /getPosts, /addPosts, /delPosts, /post/:id");
});

// API routes
app.use("/", postsRouter);

// Start server after DB connection
connectDB(MONGO_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
