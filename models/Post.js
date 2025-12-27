const mongoose = require('mongoose');

// Create a Schema with title and content as string [cite: 20, 21, 22, 23, 24]
const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true }
});

// Create and export the model [cite: 25, 26]
module.exports = mongoose.model('Post', postSchema);