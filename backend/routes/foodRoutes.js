
const express = require("express");
const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  createFood,
  getFoods,
  getMyFoods,
  getFoodById,
  updateFood,
  deleteFood
} = require("../controllers/foodController");

// View all available food listings
router.get("/", protect, getFoods);

// Create food listing (Donor only)
router.post(
  "/",
  protect,
  authorize("DONOR"),
  createFood
);

// View logged-in donor's listings
router.get(
  "/my",
  protect,
  authorize("DONOR"),
  getMyFoods
);

// View individual food details
router.get("/:id", protect, getFoodById);

// Update food listing (Donor only)
router.put(
  "/:id",
  protect,
  authorize("DONOR"),
  updateFood
);

// Delete food listing (Donor only)
router.delete(
  "/:id",
  protect,
  authorize("DONOR"),
  deleteFood
);

module.exports = router;
