const Comment = require("../models/comment");
const Recipe = require("../models/recipe");
const { findById } = require("../models/recipe");

const addComment = async (req,res) =>{
    try{
        const {comment} = req.body;
        const{recipeId} = req.params;
        if(!comment || !comment.trim()){
            return res.status(400).json({
                message: "Comment is required"
            });
        }
        const recipe = await Recipe.findById(recipeId);
        if(!recipe){
            return res.status(404).json({
                message: "Recipe not found"
            });
        }
        const newComment =await Comment.create({
            user:req.user.id,
            recipe:recipeId,
            comment
        });
        res.status(201).json({
            message: "Comment added successfully",
            comment
        });
        
 
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};
const getComments = async (req,res) =>{
    try{
        const comments = await Comment.find({
            recipe:req.params.recipeId
        })
        .populate("user","name profileImage")
        .sort({createdAt:-1});

        res.status(200).json({
            totalComments:comments.length,
            comments
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};
const updateComment = async(req,res)=>{
    try{
        const comment = await Comment.findById(req.params.commentId);
        if(!comment){
         return res.status(404).json({
            message: "Comment not found"
         });
        }
        if(
            comment.user.toString() !== req.user.id && req.user.role !== "admin"
        ){
            return res.status(403).json({
                message: "Not authorized"
            });
        }
        if(!req.body.comment || !req.body.comment.trim()){
            return res.status(400).json({
                message: "Comment is required"
            });
        }
        comment.comment = req.body.comment;
        await comment.save();
        res.status(200).json({
            message: "Comment updated successfully",
            comment
        });

    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteComment = async (req,res) =>{
     try{
        const comment = await Comment.findById(req.params.commentId);
        if(!comment){
            return res.status(404).json({
               message: "Comment not found"
            });
        }
        if(
            comment.user.toString() !== req.user.id && req.user.role !== "admin"
        ){
            return res.status (403).json({
                message: "NOt authorized"
            });
        }
        await comment.deleteOne();
        res.status(200).json({
            message: "Comment deleted successfully"
        });
     }catch(error){
        res.status(500).json({
            message: error.message
        });
     }
};

module.exports={
    addComment,
    getComments,
    updateComment,
    deleteComment
};