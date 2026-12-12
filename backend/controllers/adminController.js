
const User = require("../models/User");
const Food = require("../models/Food");
const FoodRequest = require("../models/FoodRequest");
const mongoose = require("mongoose");

// 1. Get admin dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalDonors,
      totalNGOs,
      totalFoods,
      availableFoods,
      reservedFoods,
      pickedUpFoods,
      totalRequests,
      pendingRequests,
      completedRequests
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "DONOR" }),
      User.countDocuments({ role: "NGO" }),
      Food.countDocuments(),
      Food.countDocuments({ status: "AVAILABLE" }),
      Food.countDocuments({ status: "RESERVED" }),
      Food.countDocuments({ status: "PICKED_UP" }),
      FoodRequest.countDocuments(),
      FoodRequest.countDocuments({ status: "PENDING" }),
      FoodRequest.countDocuments({ status: "COMPLETED" })
    ]);

    res.status(200).json({
      success: true,
      stats: {
        users: {
          total: totalUsers,
          donors: totalDonors,
          ngos: totalNGOs
        },
        food: {
          total: totalFoods,
          available: availableFoods,
          reserved: reservedFoods,
          pickedUp: pickedUpFoods
        },
        requests: {
          total: totalRequests,
          pending: pendingRequests,
          completed: completedRequests
        }
      }
    });

  } catch (error) {
    console.error("Admin dashboard error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics"
    });
  }
};

// 2. Get all registered users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    console.error("Get users error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch users"
    });
  }
};

// 3. Get all food listings
const getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find()
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });

  } catch (error) {
    console.error("Admin get foods error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch food listings"
    });
  }
};

// 4. Get all food requests
const getAllRequests = async (req, res) => {
  try {
    const requests = await FoodRequest.find()
      .populate("food")
      .populate("ngo", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });

  } catch (error) {
    console.error("Admin get requests error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch food requests"
    });
  }
};

// 5. Activate or deactivate a user
const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false"
      });
    }

    // Prevent admin from deactivating their own account
    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot deactivate your own account"
      });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { $set: { isActive } },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: isActive
        ? "User activated successfully"
        : "User deactivated successfully",
      user
    });

  } catch (error) {
    console.error("Update user status error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update user status"
    });
  }
};

// 6. Delete a user if they have no associated records
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const hasFoodListings = await Food.exists({
      donor: id
    });

    const hasRequests = await FoodRequest.exists({
      $or: [
        { ngo: id },
        ...(user.role === "DONOR"
          ? [{
              food: {
                $in: await Food.find({ donor: id }).distinct("_id")
              }
            }]
          : [])
      ]
    });

    if (hasFoodListings || hasRequests) {
      return res.status(409).json({
        success: false,
        message: "Cannot delete user with existing food listings or requests. Deactivate the account instead."
      });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error("Delete user error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete user"
    });
  }
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  getAllFoods,
  getAllRequests,
  updateUserStatus,
  deleteUser
};
