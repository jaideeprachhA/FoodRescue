
const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Food title is required"],
      trim: true,
      maxlength: 100
    },

    description: {
      type: String,
      required: [true, "Food description is required"],
      trim: true,
      maxlength: 1000
    },

    quantity: {
      type: Number,
      required: [true, "Food quantity is required"],
      min: [1, "Quantity must be at least 1"]
    },

    foodType: {
      type: String,
      required: [true, "Food type is required"],
      enum: [
        "VEGETARIAN",
        "NON_VEGETARIAN",
        "VEGAN",
        "OTHER"
      ]
    },

    expiryDate: {
      type: Date,
      required: [true, "Expiry date is required"]
    },

    pickupAddress: {
      type: String,
      required: [true, "Pickup address is required"],
      trim: true,
      maxlength: 300
    },

    status: {
      type: String,
      enum: [
        "AVAILABLE",
        "RESERVED",
        "PICKED_UP",
        "EXPIRED"
      ],
      default: "AVAILABLE"
    },

    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Indexes for common food listing queries
foodSchema.index({ status: 1, expiryDate: 1 });
foodSchema.index({ donor: 1, createdAt: -1 });

module.exports = mongoose.model("Food", foodSchema);
