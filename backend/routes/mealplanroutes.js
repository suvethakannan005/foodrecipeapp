const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");

const {
    createMealPlan,
    getMealPlans,
    updateMealPlan,
    deleteMealPlan
} = require("../controllers/mealplancontroller");

router.post("/", protect, createMealPlan);
router.get("/", protect, getMealPlans);
router.put("/:id", protect, updateMealPlan);
router.delete("/:id", protect, deleteMealPlan);

module.exports = router;