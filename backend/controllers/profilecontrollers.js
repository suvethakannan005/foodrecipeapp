const User = require("../models/user");

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password -resetPasswordToken -resetPasswordExpires");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const {
            name,
            phone,
            location,
            bio,
            foodPreferences,
            removePhoto
        } = req.body;

        const updateData = {};

        if (name !== undefined) {
            updateData.name = name;
        }

        if (phone !== undefined) {
            updateData.phone = phone;
        }

        if (location !== undefined) {
            updateData.location = location;
        }

        if (bio !== undefined) {
            updateData.bio = bio;
        }

        if (foodPreferences !== undefined) {
            updateData.foodPreferences = foodPreferences;
        }

        if (req.file) {
            updateData.profileImage = req.file.path;
        } else if (removePhoto === "true") {
            updateData.profileImage = "";
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password -resetPasswordToken -resetPasswordExpires");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};