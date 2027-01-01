const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");

const{
    addFavorite,
    removeFavorite,
    getFavorite
}= require("../controllers/favoritecontrollers");

router.post("/:recipeId",protect,addFavorite);
router.delete("/:recipeId",protect,removeFavorite);
router.get("/",protect,getFavorite);
module.exports=router;