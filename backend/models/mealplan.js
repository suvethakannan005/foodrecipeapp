const mongoose = require("mongoose");

const mealPlanSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    meals: [{
        mealType: {
            type: String,
            enum: ["Breakfast", "Lunch", "Dinner", "Snacks"],
            required: true
        },
        recipe: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Recipe",
            required: true
        }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model("MealPlan", mealPlanSchema);