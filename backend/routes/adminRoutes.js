
const express = require("express");
const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  getDashboardStats,
  getAllUsers,
  getAllFoods,
  getAllRequests,
  updateUserStatus,
  deleteUser
} = require("../controllers/adminController");

// All admin routes require authentication and ADMIN role
router.use(protect, authorize("ADMIN"));

// Dashboard statistics
router.get("/stats", getDashboardStats);

// View all users
router.get("/users", getAllUsers);

// View all food listings
router.get("/foods", getAllFoods);

// View all food requests
router.get("/requests", getAllRequests);

// Activate or deactivate a user
router.patch("/users/:id/status", updateUserStatus);

// Delete a user
router.delete("/users/:id", deleteUser);

module.exports = router;
