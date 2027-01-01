const Favorite = require("../models/favorites");

const addFavorite = async (req, res) => {
  try {
    const existingFavorite = await Favorite.findOne({
      user: req.user.id,
      recipe: req.params.recipeId
    });

    if (existingFavorite) {
      return res.status(400).json({
        message: "Recipe already added to favorites"
      });
    }

    const favorite = await Favorite.create({
      user: req.user.id,
      recipe: req.params.recipeId
    });

    res.status(201).json({
      message: "Recipe added to favorites",
      favorite
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({
      user: req.user.id,
      recipe: req.params.recipeId
    });

    if (!favorite) {
      return res.status(404).json({
        message: "Favorite recipe not found"
      });
    }

    res.status(200).json({
      message: "Recipe removed from favorites"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getFavorite = async (req, res) => {
  try {
    const favorites = await Favorite.find({
      user: req.user.id
    }).populate("recipe");

    res.status(200).json({
      totalFavorites: favorites.length,
      favorites
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addFavorite,
  removeFavorite,
  getFavorite
};