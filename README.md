# Backend-A2 (Assignment)

Simple Express + Mongoose REST API implementing:
- GET `/getPosts`      -> list all posts
- POST `/addPosts`     -> add a post
- DELETE `/delPosts`   -> delete a post (body or query `id`)
- PATCH `/post/:id`    -> update a post partially

## Setup

1. Clone or copy files into a folder, e.g. `backend-a2`.
2. `cd backend-a2`
3. `npm install`
4. Create a `.env` file (see `.env.example`) and set `MONGO_URI`.
   - For local: `MONGO_URI=mongodb://127.0.0.1:27017/backend_a2`
5. Start:
   - Development with nodemon: `npm run dev`
   - Production: `npm start`
6. Server runs on `http://localhost:5000` (or `PORT` from `.env`)
