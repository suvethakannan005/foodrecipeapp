const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");

const{
    addComment,getComments,updateComment,deleteComment
} = require("../controllers/commentcontrollers");

router.post("/:recipeId",protect,addComment);
router.get("/:recipeId",getComments);
router.put("/:commentId",protect,updateComment);
router.delete("/:commentId",protect,deleteComment);
module.exports=router;

