import express from "express";

const router = express.Router();

// POST /posts/ - create post
router.post("/", (req, res) => {
  res.send("POST /posts");
});

// GET /posts/ - fetch all posts
router.get("/", (req, res) => {
  res.send("GET /posts");
});

export default router;
