const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

// ✅ Get all users (Admin only)
router.get("/users", authMiddleware, async (req, res) => {
  try {
    // Check if logged-in user is Admin
    if (!req.user || req.user.role !== "Admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    // Fetch all users except their passwords
    const users = await User.find().select("-password");

    if (!users || users.length === 0) {
      return res.status(200).json({ message: "No users found", users: [] });
    }

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
