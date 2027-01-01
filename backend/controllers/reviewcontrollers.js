const Review = require("../models/review");
const Recipe = require("../models/recipe");
const addReview = async(req,res) =>{
    try{
        const {rating,comment}=req.body;
        const {recipeId} =req.params;
        if(!rating || !comment){
            return res.status(400).json({
                message: "Rating and Comment are required"
            });
        }
        if(rating <1 || rating >5){
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }
        const recipe = await Recipe.findById(recipeId);
        if(!recipe){
            return res.status (404).json({
                message: "Recipe no found"
            });
        }
        const existingReview = await Review.findOne({
            user:req.user.id,
            recipe:recipeId

        });
        if(existingReview){
            return res.status(400).json({
                message:"You have already reviewed this recipe"
            });
        }
        const review = await Review.create({

            user:req.user.id,
            recipe:recipeId,
            rating,comment
        });
        res.status(201).json({
            message: "Review added successfully",
            review
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const getRecipeReviews = async(req,res) =>{
    try{
        const {recipeId} = req.params;
       const reviews = await Review.find({recipe:recipeId})
.sort({createdAt: -1})
.populate("user","name profileImage");

        const totalReviews = reviews.length;
        const averageRating = totalReviews?reviews.reduce((sum,review)=>sum +review.rating,0) / totalReviews:0;
        
        res.status(200).json({
            totalReviews,
            averageRating:Number(averageRating.toFixed(1)),
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }

};
const updateReview = async (req,res)=>{
    try{
        const {rating,comment }=req.body;
        const review = await Review.findById(req.params.reviewId);
        if(!review){
            return res.status(404).json({
                message: "Review not found"
            });
        }
        if(review.user.toString() !== req.user.id && req.user.role !== "admin"){
            return res.status(403).json({
                message: "You are not allowed to update this review"
            });
        }
        if(rating !== undefined ){
            if(rating <1 || rating > 5){
                return res.status(400).json({
                    message: " Rating must be between 1 and 5"
                });
            }
            review.rating = rating;
        }
        if(comment!== undefined){
            review.comment = comment;
        }
        await review.save();
        res.status(200).json({
            message: "review updated successfully",
            review
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }

};

const deleteReview = async(req,res)=>{
    try{
        const review = await Review.findById(req.params.reviewId);
        if(!review){
            return res.status(404).json({
                message: "Review not found"
            });
        }
        if(review.user.toString() !== req.user.id && req.user.role !== "admin"){
            return res.status(403).json({
                message: "You are not allowed to delete this review"
            });
        }
        await review.deleteOne();
        res.status(200).json({
            message: "Review deleted successfully"
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports={
    addReview,
    getRecipeReviews,updateReview,deleteReview
};