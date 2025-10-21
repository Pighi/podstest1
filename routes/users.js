import express from "express";
import bcrypt from "bcrypt";
import { User } from "../models/index.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();

// create student (teacher or admin only)
router.post("/", authMiddleware(["admin","teacher"]), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ where: { email }});
    if (existing) return res.status(400).json({ message: "Email exists" });

    const hash = await bcrypt.hash(password || "password", 10);
    const user = await User.create({ name, email, passwordHash: hash, role: role || "student" });
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// list students (admin/teacher)
router.get("/", authMiddleware(["admin","teacher"]), async (req, res) => {
  const users = await User.findAll({ attributes: ["id","name","email","role"] });
  res.json(users);
});

export default router;
