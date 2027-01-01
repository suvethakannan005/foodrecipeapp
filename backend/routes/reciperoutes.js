const express = require("express");
const router = express.Router();
const protect = require("../middleware/authmiddleware");
const upload = require("../middleware/uploadmiddleware");

const {
  createRecipe,
  getAllRecipes,
  getMyRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  rateRecipe
} = require("../controllers/recipecontrollers");

router.post("/", protect, upload.single("recipeImage"), createRecipe);

router.get("/", getAllRecipes);

router.get("/my-recipes", protect, getMyRecipes);

router.get("/:id", getRecipeById);

router.post("/:id/rating", protect, rateRecipe);

router.put("/:id", protect, upload.single("recipeImage"), updateRecipe);

router.delete("/:id", protect, deleteRecipe);

module.exports = router;