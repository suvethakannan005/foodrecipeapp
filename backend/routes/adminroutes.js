const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");
const adminProtect = require("../middleware/adminmiddleware");

const {
    getDashboard,
    getAllUsers,
    deleteUser,
    getAllRecipes,
    deleteAdminRecipe
} = require("../controllers/admincontrollers");

router.use(protect);
router.use(adminProtect);

router.get("/dashboard", getDashboard);
router.get("/users", getAllUsers);
router.delete("/users/:userId", deleteUser);
router.get("/recipes", getAllRecipes);
router.delete("/recipes/:recipeId", deleteAdminRecipe);

module.exports = router;