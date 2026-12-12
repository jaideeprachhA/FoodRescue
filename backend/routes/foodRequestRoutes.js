const express = require("express");
const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  createRequest,
  getMyRequests,
  getDonorRequests,
  acceptRequest,
  rejectRequest,
  cancelRequest,
  completeRequest
} = require("../controllers/foodRequestController");

// NGO creates a request for available food
router.post(
  "/",
  protect,
  authorize("NGO"),
  createRequest
);

// NGO views its own requests
router.get(
  "/my",
  protect,
  authorize("NGO"),
  getMyRequests
);

// Donor views requests for their food listings
router.get(
  "/donor",
  protect,
  authorize("DONOR"),
  getDonorRequests
);

// Donor accepts a food request
router.put(
  "/:id/accept",
  protect,
  authorize("DONOR"),
  acceptRequest
);

// Donor rejects a food request
router.put(
  "/:id/reject",
  protect,
  authorize("DONOR"),
  rejectRequest
);

// NGO cancels its pending request
router.put(
  "/:id/cancel",
  protect,
  authorize("NGO"),
  cancelRequest
);

// NGO marks accepted food as completed
router.put(
  "/:id/complete",
  protect,
  authorize("NGO"),
  completeRequest
);

module.exports = router;
