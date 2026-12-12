
const mongoose = require("mongoose");
const Food = require("../models/Food");

// Validate MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create food listing
const createFood = async (req, res) => {
  try {
    const {
      title,
      description,
      quantity,
      foodType,
      expiryDate,
      pickupAddress
    } = req.body;

    if (
      !title?.trim() ||
      !description?.trim() ||
      quantity === undefined ||
      !foodType ||
      !expiryDate ||
      !pickupAddress?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All food fields are required"
      });
    }

    if (!Number.isFinite(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1"
      });
    }

    const expiry = new Date(expiryDate);

    if (Number.isNaN(expiry.getTime()) || expiry <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be in the future"
      });
    }

    const food = await Food.create({
      title,
      description,
      quantity: Number(quantity),
      foodType,
      expiryDate: expiry,
      pickupAddress,
      donor: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Food listing created successfully",
      food
    });
  } catch (error) {
    console.error("Create food error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create food listing"
    });
  }
};

// Get all available food listings
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find({
      status: "AVAILABLE",
      expiryDate: { $gt: new Date() }
    })
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    console.error("Get foods error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch food listings"
    });
  }
};

// Get logged-in donor's food listings
const getMyFoods = async (req, res) => {
  try {
    const foods = await Food.find({
      donor: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    console.error("Get my foods error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your listings"
    });
  }
};

// Get single food listing
const getFoodById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID"
      });
    }

    const food = await Food.findById(id)
      .populate("donor", "name email");

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food listing not found"
      });
    }

    res.status(200).json({
      success: true,
      food
    });
  } catch (error) {
    console.error("Get food by ID error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch food listing"
    });
  }
};

// Update food listing
const updateFood = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID"
      });
    }

    const food = await Food.findOne({
      _id: id,
      donor: req.user._id
    });

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food listing not found"
      });
    }

    if (food.status !== "AVAILABLE") {
      return res.status(409).json({
        success: false,
        message: "Only available food can be updated"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "quantity",
      "foodType",
      "expiryDate",
      "pickupAddress"
    ];

    const updates = Object.keys(req.body);

    if (updates.length === 0 || updates.some(
      field => !allowedFields.includes(field)
    )) {
      return res.status(400).json({
        success: false,
        message: "Invalid or empty update fields"
      });
    }

    if (req.body.quantity !== undefined) {
      if (
        !Number.isFinite(Number(req.body.quantity)) ||
        Number(req.body.quantity) < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Quantity must be at least 1"
        });
      }

      req.body.quantity = Number(req.body.quantity);
    }

    if (req.body.expiryDate !== undefined) {
      const expiry = new Date(req.body.expiryDate);

      if (Number.isNaN(expiry.getTime()) || expiry <= new Date()) {
        return res.status(400).json({
          success: false,
          message: "Expiry date must be in the future"
        });
      }

      req.body.expiryDate = expiry;
    }

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        food[field] = req.body[field];
      }
    }

    const updatedFood = await food.save();

    res.status(200).json({
      success: true,
      message: "Food listing updated successfully",
      food: updatedFood
    });
  } catch (error) {
    console.error("Update food error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update food listing"
    });
  }
};

// Delete food listing
const deleteFood = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID"
      });
    }

    const food = await Food.findOne({
      _id: id,
      donor: req.user._id
    });

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food listing not found"
      });
    }

    if (food.status !== "AVAILABLE") {
      return res.status(409).json({
        success: false,
        message: "Only available food can be deleted"
      });
    }

    await food.deleteOne();

    res.status(200).json({
      success: true,
      message: "Food listing deleted successfully"
    });
  } catch (error) {
    console.error("Delete food error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete food listing"
    });
  }
};

module.exports = {
  createFood,
  getFoods,
  getMyFoods,
  getFoodById,
  updateFood,
  deleteFood
};
