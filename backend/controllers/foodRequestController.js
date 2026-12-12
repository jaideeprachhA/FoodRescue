
const mongoose = require("mongoose");
const Food = require("../models/Food");
const FoodRequest = require("../models/FoodRequest");

// Validate MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// 1. NGO creates a food request
const createRequest = async (req, res) => {
  try {
    const { foodId, message } = req.body;

    if (!foodId || !isValidId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Valid food ID is required"
      });
    }

    if (message && message.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 500 characters"
      });
    }

    const food = await Food.findOne({
      _id: foodId,
      status: "AVAILABLE",
      expiryDate: { $gt: new Date() }
    });

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food is unavailable or expired"
      });
    }

    // Prevent duplicate active requests
    const existingRequest = await FoodRequest.findOne({
      food: foodId,
      ngo: req.user._id,
      status: { $in: ["PENDING", "ACCEPTED"] }
    });

    if (existingRequest) {
      return res.status(409).json({
        success: false,
        message: "You already have an active request for this food"
      });
    }

    const request = await FoodRequest.create({
      food: foodId,
      ngo: req.user._id,
      message: message || ""
    });

    res.status(201).json({
      success: true,
      message: "Food request submitted successfully",
      request
    });

  } catch (error) {
    console.error("Create request error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An active request already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to submit food request"
    });
  }
};

// 2. NGO views its own requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await FoodRequest.find({
      ngo: req.user._id
    })
      .populate("food")
      .populate("ngo", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });

  } catch (error) {
    console.error("Get NGO requests error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch requests"
    });
  }
};

// 3. Donor views requests for their food
const getDonorRequests = async (req, res) => {
  try {
    const foods = await Food.find({
      donor: req.user._id
    }).select("_id");

    const foodIds = foods.map(food => food._id);

    const requests = await FoodRequest.find({
      food: { $in: foodIds }
    })
      .populate("food")
      .populate("ngo", "name email phone address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });

  } catch (error) {
    console.error("Get donor requests error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch donor requests"
    });
  }
};

// 4. Donor accepts an NGO request
const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    const request = await FoodRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Food request not found"
      });
    }

    if (request.status !== "PENDING") {
      return res.status(409).json({
        success: false,
        message: "Only pending requests can be accepted"
      });
    }

    // Reserve food only if it belongs to this donor
    // and is still available.
    const reservedFood = await Food.findOneAndUpdate(
      {
        _id: request.food,
        donor: req.user._id,
        status: "AVAILABLE",
        expiryDate: { $gt: new Date() }
      },
      {
        $set: { status: "RESERVED" }
      },
      { new: true }
    );

    if (!reservedFood) {
      return res.status(409).json({
        success: false,
        message: "Food is no longer available or you do not own it"
      });
    }

    // Accept only if the request is still pending
    const acceptedRequest = await FoodRequest.findOneAndUpdate(
      {
        _id: id,
        status: "PENDING"
      },
      {
        $set: { status: "ACCEPTED" }
      },
      { new: true }
    );

    // Restore food if request changed concurrently
    if (!acceptedRequest) {
      await Food.updateOne(
        {
          _id: reservedFood._id,
          status: "RESERVED"
        },
        {
          $set: { status: "AVAILABLE" }
        }
      );

      return res.status(409).json({
        success: false,
        message: "Request has already been processed"
      });
    }

    res.status(200).json({
      success: true,
      message: "Request accepted and food reserved successfully",
      request: acceptedRequest
    });

  } catch (error) {
    console.error("Accept request error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to accept request"
    });
  }
};

// 5. Donor rejects an NGO request
const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    const request = await FoodRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Food request not found"
      });
    }

    // Verify food ownership
    const food = await Food.findOne({
      _id: request.food,
      donor: req.user._id
    });

    if (!food) {
      return res.status(403).json({
        success: false,
        message: "You cannot manage this request"
      });
    }

    const rejectedRequest = await FoodRequest.findOneAndUpdate(
      {
        _id: id,
        status: "PENDING"
      },
      {
        $set: { status: "REJECTED" }
      },
      { new: true }
    );

    if (!rejectedRequest) {
      return res.status(409).json({
        success: false,
        message: "Only pending requests can be rejected"
      });
    }

    res.status(200).json({
      success: true,
      message: "Food request rejected successfully",
      request: rejectedRequest
    });

  } catch (error) {
    console.error("Reject request error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to reject request"
    });
  }
};

// 6. NGO cancels a pending request
const cancelRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    const request = await FoodRequest.findOneAndUpdate(
      {
        _id: id,
        ngo: req.user._id,
        status: "PENDING"
      },
      {
        $set: { status: "CANCELLED" }
      },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Pending request not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      request
    });

  } catch (error) {
    console.error("Cancel request error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to cancel request"
    });
  }
};

// 7. NGO confirms food pickup
const completeRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    const request = await FoodRequest.findOne({
      _id: id,
      ngo: req.user._id,
      status: "ACCEPTED"
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Accepted request not found"
      });
    }

    // Mark reserved food as picked up
    const food = await Food.findOneAndUpdate(
      {
        _id: request.food,
        status: "RESERVED"
      },
      {
        $set: { status: "PICKED_UP" }
      },
      { new: true }
    );

    if (!food) {
      return res.status(409).json({
        success: false,
        message: "Food is not available for pickup completion"
      });
    }

    const completedRequest = await FoodRequest.findOneAndUpdate(
      {
        _id: id,
        ngo: req.user._id,
        status: "ACCEPTED"
      },
      {
        $set: { status: "COMPLETED" }
      },
      { new: true }
    );

    // Restore food if request status changed concurrently
    if (!completedRequest) {
      await Food.updateOne(
        {
          _id: food._id,
          status: "PICKED_UP"
        },
        {
          $set: { status: "RESERVED" }
        }
      );

      return res.status(409).json({
        success: false,
        message: "Request status changed. Please try again."
      });
    }

    res.status(200).json({
      success: true,
      message: "Food pickup completed successfully",
      request: completedRequest
    });

  } catch (error) {
    console.error("Complete request error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to complete food pickup"
    });
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getDonorRequests,
  acceptRequest,
  rejectRequest,
  cancelRequest,
  completeRequest
};
