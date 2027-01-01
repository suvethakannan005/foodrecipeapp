const User = require("../models/user");
const Recipe = require("../models/recipe");
const Review = require("../models/review");
const Comment = require("../models/comment");
const Favorite = require("../models/favorites");

const getDashboard = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalRecipes = await Recipe.countDocuments();
        const totalReviews = await Review.countDocuments();
        const totalComments = await Comment.countDocuments();

        const totalFavorites = await Favorite.countDocuments();

        const recentUsers = await User.find()
            .select("name email role createdAt")
            .sort({ createdAt: -1 })
            .limit(5);

        const popularRecipes = await Favorite.aggregate([
            {
                $group: {
                    _id: "$recipe",
                    favoriteCount: { $sum: 1 }
                }
            },
            {
                $sort: {
                    favoriteCount: -1
                }
            },
            {
                $limit: 5
            },
            {
                $lookup: {
                    from: "recipes",
                    localField: "_id",
                    foreignField: "_id",
                    as: "recipe"
                }
            },
            {
                $unwind: "$recipe"
            },
            {
                $project: {
                    title: "$recipe.title",
                    favoriteCount: 1
                }
            }
        ]);

        res.status(200).json({
            statistics: {
                totalUsers,
                totalRecipes,
                totalReviews,
                totalComments,
                totalFavorites
            },
            recentUsers,
            popularRecipes
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password -resetPasswordToken -resetPasswordExpires")
            .sort({ createdAt: -1 });

        res.status(200).json({
            totalUsers: users.length,
            users
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        if (req.user.id === req.params.userId) {
            return res.status(400).json({
                message: "You cannot delete your own admin account"
            });
        }

        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        await User.findByIdAndDelete(req.params.userId);

        await Recipe.deleteMany({
            createdBy: req.params.userId
        });

        await Review.deleteMany({
            user: req.params.userId
        });

        await Comment.deleteMany({
            user: req.params.userId
        });

        await Favorite.deleteMany({
            user: req.params.userId
        });

        res.status(200).json({
            message: "User and related data deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            totalRecipes: recipes.length,
            recipes
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteAdminRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.recipeId);

        if (!recipe) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        await Recipe.findByIdAndDelete(req.params.recipeId);

        await Review.deleteMany({
            recipe: req.params.recipeId
        });

        await Comment.deleteMany({
            recipe: req.params.recipeId
        });

        await Favorite.deleteMany({
            recipe: req.params.recipeId
        });

        res.status(200).json({
            message: "Recipe and related data deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDashboard,
    getAllUsers,
    deleteUser,
    getAllRecipes,
    deleteAdminRecipe
};


