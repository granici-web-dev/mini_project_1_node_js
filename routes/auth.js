import express from "express";
import { getDB } from "../db/index.js";
// import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

// POST /auth/register - register user
router.post("/register", (req, res) => {
  res.send("POST /auth/register");
});

// POST /auth/login - login user
router.post("/login", (req, res) => {
  res.send("POST /auth/login");
});

export default router;
