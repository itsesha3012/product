import express from "express";
import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Admin login
// @route   POST /api/admin/login
// @access  Public
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });

  if (admin && (await admin.matchPassword(password))) {
    const token = jwt.sign({ id: admin._id }, "your_jwt_secret", {
      expiresIn: "1d",
    });
    res.json({
      _id: admin._id,
      username: admin.username,
      token,
    });
  } else {
    res.status(401).json({ message: "Invalid username or password" });
  }
});
// @desc    Create Admin (for setup only)
// @route   POST /api/admin/register
// @access  Public (or protected temporarily)
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  // check if admin already exists
  const adminExists = await Admin.findOne({ username });
  if (adminExists) {
    return res.status(400).json({ message: "Admin already exists" });
  }

  const admin = await Admin.create({ username, password });

  if (admin) {
    res.status(201).json({
      _id: admin._id,
      username: admin.username,
    });
  } else {
    res.status(400).json({ message: "Invalid admin data" });
  }
});


// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private
router.get("/profile", protect, async (req, res) => {
  res.json(req.admin);
});

export default router;
