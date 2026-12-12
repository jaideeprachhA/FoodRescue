
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  getProfile
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Register Donor or NGO
router.post("/register", registerUser);

// Login Donor, NGO or Admin
router.post("/login", loginUser);

// Forgot password
router.post("/forgot-password", forgotPassword);

// Reset password using token
router.post("/reset-password/:token", resetPassword);

// Get logged-in user's profile
router.get("/profile", protect, getProfile);

module.exports = router;
