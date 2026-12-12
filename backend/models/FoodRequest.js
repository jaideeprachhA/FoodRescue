
const mongoose = require("mongoose");

const foodRequestSchema = new mongoose.Schema(
  {
    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Food",
      required: true
    },

    ngo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "ACCEPTED",
        "REJECTED",
        "CANCELLED",
        "COMPLETED"
      ],
      default: "PENDING"
    },

    message: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate active requests for the same food by the same NGO.
foodRequestSchema.index(
  { food: 1, ngo: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: ["PENDING", "ACCEPTED"] }
    }
  }
);

foodRequestSchema.index({ ngo: 1, createdAt: -1 });
foodRequestSchema.index({ food: 1, status: 1 });

module.exports = mongoose.model("FoodRequest", foodRequestSchema);
