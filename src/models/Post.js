// src/models/Post.js
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true // helpful for data integrity (assignment allows plain String, but required helps)
  },
  content: {
    type: String,
    required: true
  }
}, {
  timestamps: true // optional: adds createdAt and updatedAt
});

const Post = mongoose.model("Post", postSchema);

export default Post;
