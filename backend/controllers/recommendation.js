const Recipe = require ("../models/recipe");
const User = require("../models/user");

const getRecommendation = async(req,res)=>{
    try{
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }
        let query = {};
        if(user.foodPreferences && user.foodPreferences.length > 0){
            query ={
         $or:[{
            category:{
                $in: user.foodPreferences
            }
         },
        {
            cuisine:{
                $in:user.foodPreferences
            }
        }
    ]
            };
        }
        const recipes = await Recipe.find(query)
        .populate("createdBy","name")
        .sort({createdAt:-1})
        .limit(10);
        res.status(200).json({
            message:"recommended recipe",
            total:recipes.length,
            recipes
        });
     }catch(error){
        res.status(500).json({
            message:error.message
        });
     }

};

module.exports = {
    getRecommendation
};