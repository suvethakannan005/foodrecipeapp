const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");

const{
    addReview,
    getRecipeReviews,
    updateReview,
    deleteReview

}=require("../controllers/reviewcontrollers");

router.post("/:recipeId",protect,addReview);
router.get("/:recipeId",getRecipeReviews);
router.put("/:reviewId",protect,updateReview);
router.delete("/:reviewId",protect,deleteReview);

module.exports = router;
