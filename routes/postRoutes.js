const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

router.get('/getPosts', postController.getAllPosts);     // [cite: 31]
router.post('/addPosts', postController.addPost);       // [cite: 32]
router.delete('/delPosts/:id', postController.deletePost); // [cite: 33]
router.patch('/post/:id', postController.updatePost);    // [cite: 36]

module.exports = router;