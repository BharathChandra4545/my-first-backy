const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");
router.get("/admin", authMiddleware(["Admin"]), (req, res) => {
  res.json({
    message: "Welcome Admin Dashboard",
    user: req.user
  });
});
router.get("/agent", authMiddleware(["Agent"]), (req, res) => {
  res.json({
    message: "Welcome Agent Dashboard",
    user: req.user
  });
});
router.get("/student", authMiddleware(["Student"]), (req, res) => {
  res.json({
    message: "Welcome Student Dashboard",
    user: req.user
  });
});
router.get("/users", authMiddleware(["Admin"]), async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
router.put("/approve/:id", authMiddleware(["Admin"]), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
  req.params.id,
  { status: "approved" },
  { new: true }
).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User approved", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});