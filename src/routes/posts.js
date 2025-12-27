// src/routes/posts.js
import express from "express";
import Post from "../models/Post.js";

const router = express.Router();

/**
 * GET /getPosts
 * Returns all posts
 */
router.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).json({ error: "Server error while fetching posts." });
  }
});

/**
 * POST /addPosts
 * Create a new post.
 * Expected JSON body: { "title": "some title", "content": "some content" }
 */
router.post("/addPosts", async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "title and content are required." });
    }

    const post = new Post({ title, content });
    const saved = await post.save();

    res.status(201).json({
      message: "Post created successfully",
      post: saved
    });
  } catch (err) {
    console.error("Error creating post:", err);
    res.status(500).json({ error: "Server error while creating post." });
  }
});

/**
 * DELETE /delPosts
 * Delete a post by id.
 * Accepts:
 *   - JSON body: { "id": "<postId>" }
 *   - OR query: /delPosts?id=<postId>
 */
router.delete("/delPosts", async (req, res) => {
  try {
    const id = req.body?.id || req.query?.id;
    if (!id) {
      return res.status(400).json({ error: "id is required in body or query." });
    }

    const deleted = await Post.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Post not found." });
    }

    res.status(200).json({ message: "Post deleted successfully", post: deleted });
  } catch (err) {
    console.error("Error deleting post:", err);
    res.status(500).json({ error: "Server error while deleting post." });
  }
});

/**
 * PATCH /post/:id
 * Update a post title/content partially.
 * Example body: { "title": "new title" } or { "content": "new content" }
 */
router.patch("/post/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!id) {
      return res.status(400).json({ error: "id param is required." });
    }

    // { new: true } returns updated document
    const updated = await Post.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updated) {
      return res.status(404).json({ error: "Post not found." });
    }

    res.status(200).json({ message: "Post updated successfully", post: updated });
  } catch (err) {
    console.error("Error updating post:", err);
    res.status(500).json({ error: "Server error while updating post." });
  }
});

export default router;
