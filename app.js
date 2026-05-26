import express from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { connectDB } from "./db/index.js";
import authRouter from "./routes/auth.js";
import postsRouter from "./routes/posts.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use("/auth", authRouter);
app.use("/posts", postsRouter);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running at http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect db and start server!", err);
  });

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});
