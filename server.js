require('dotenv').config(); // Load environment variables [cite: 14, 15]
const express = require('express');
const mongoose = require('mongoose');
const postRoutes = require('./routes/postRoutes');

const app = express();
app.use(express.json()); // Middleware for parsing JSON [cite: 16]

// Database Connection using mongoose.connect() [cite: 20]
const dbURI = process.env.MONGODB_URI;
mongoose.connect(dbURI)
    .then(() => console.log('Connected to MongoDB...'))
    .catch(err => console.error('Connection failed:', err));

// Use Routes as defined in the assignment [cite: 27, 31-36]
app.use('/', postRoutes);

// Use PORT from .env or default to 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});