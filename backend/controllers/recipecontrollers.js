const Recipe = require("../models/recipe");

const createRecipe = async (req, res) => {
  try {
    const recipeData = {
      ...req.body,
      ingredients: JSON.parse(req.body.ingredients),
      instructions: JSON.parse(req.body.instructions),
      preparationTime: Number(req.body.preparationTime),
      cookingTime: Number(req.body.cookingTime),
      servings: Number(req.body.servings),
      recipeImage: req.file ? req.file.path : "",
      createdBy: req.user.id
    };

    const recipe = await Recipe.create(recipeData);

    res.status(201).json({
      message: "Recipe created successfully",
      recipe
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllRecipes = async (req, res) => {
  try {
    const {
      search,
      category,
      cuisine,
      difficulty,
      preference,
      maxPreparationTime,
      maxCookingTime,
      page = 1,
      limit = 12
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { cuisine: { $regex: search, $options: "i" } },
        { "ingredients.name": { $regex: search, $options: "i" } }
      ];
    }

    if (category) filter.category = category;
    if (cuisine) filter.cuisine = { $regex: cuisine, $options: "i" };
    if (difficulty) filter.difficulty = difficulty;
    if (preference) filter.preference = preference;

    if (maxPreparationTime) {
      filter.preparationTime = { $lte: Number(maxPreparationTime) };
    }

    if (maxCookingTime) {
      filter.cookingTime = { $lte: Number(maxCookingTime) };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const recipes = await Recipe.find(filter)
      .populate("createdBy", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalRecipes = await Recipe.countDocuments(filter);

    res.status(200).json({
      totalRecipes,
      currentPage: Number(page),
      totalPages: Math.ceil(totalRecipes / Number(limit)),
      recipes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate("createdBy", "name");

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.status(200).json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    if (
      recipe.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    const updateData = { ...req.body };

    if (req.body.ingredients) {
      updateData.ingredients = JSON.parse(req.body.ingredients);
    }

    if (req.body.instructions) {
      updateData.instructions = JSON.parse(req.body.instructions);
    }

    if (req.body.preparationTime !== undefined) {
      updateData.preparationTime = Number(req.body.preparationTime);
    }

    if (req.body.cookingTime !== undefined) {
      updateData.cookingTime = Number(req.body.cookingTime);
    }

    if (req.body.servings !== undefined) {
      updateData.servings = Number(req.body.servings);
    }

    if (req.file) {
      updateData.recipeImage = req.file.path;
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Recipe updated successfully",
      recipe: updatedRecipe
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    if (
      recipe.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    await Recipe.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Recipe deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const rateRecipe = async (req, res) => {
  try {
    const rating = Number(req.body.rating);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5"
      });
    }

    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    const existingRating = recipe.ratings.find(
      item => item.user.toString() === req.user.id
    );

    if (existingRating) {
      existingRating.value = rating;
    } else {
      recipe.ratings.push({
        user: req.user.id,
        value: rating
      });
    }

    recipe.ratingCount = recipe.ratings.length;

    recipe.averageRating =
      recipe.ratings.reduce((total, item) => total + item.value, 0) /
      recipe.ratingCount;

    await recipe.save();

    res.status(200).json({
      message: "Rating submitted successfully",
      averageRating: recipe.averageRating,
      ratingCount: recipe.ratingCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRecipe,
  getAllRecipes,
  getMyRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  rateRecipe
};