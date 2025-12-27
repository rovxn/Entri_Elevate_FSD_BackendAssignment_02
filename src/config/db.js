// src/config/db.js
import mongoose from "mongoose";

export async function connectDB(mongoUri) {
  try {
    // mongoose default options are fine for modern versions; use connect() directly
    await mongoose.connect(mongoUri, {
      // keep options minimal; mongoose >=6 handles defaults
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}
