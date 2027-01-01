const MealPlan = require("../models/mealplan");
const Recipe = require("../models/recipe");

const createMealPlan = async(req,res)=>{
    try{
        const {date, meals} = req.body;
        if(!date || !Array.isArray(meals) || meals.length === 0 ){
            return res.status(400).json({
                message: "Date and meals are required"
            });
        }
        const validDate = new Date(date);
        if(isNaN(validDate.getTime())){
            return res.status(400).json({
                message: "Invalid date"
            });
        }
        for(const meal of meals){
            const recipe = await Recipe.findById(meal.recipe);

            if(!recipe){
                return res.status(404).json({
                    message: "Recipe not found"
                });
            }
        }
        const mealPlan = await MealPlan.create({
            user:req.user.id,
            date:validDate,
            meals
        });
        res.status(201).json({
            message: "Meal plan created successfully",
            mealPlan
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });

    }
};
const getMealPlans = async(req,res)=>{
    try{
        const mealPlans = await MealPlan.find({
            user:req.user.id
        })
        .populate("meals.recipe").sort({date: 1});

        res.status(200).json(mealPlans);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
const updateMealPlan= async(req,res)=>{
    try{
        const mealPlan = await MealPlan.findOne({
            _id:req.params.id,
            user:req.user.id
        });
        if(!mealPlan){
            return res.status(404).json({
                message:"meal plan not found"
            });
        }
        if(req.body.date !== undefined){
            const validDate = new Date(req.body.date);
            if(isNaN(validDate.getTime())){
                return res.status(400).json({
                    message:"invalid date"
                });
            }
            mealPlan.date = validDate;
        }
        if(req.body.meals !== undefined){
            if(!Array.isArray(req.body.meals)){
                return res.status(400).json({
                    message:"Meals must be an array"
                });
            }
            for(const meal of req.body.meals){
                const recipe = await Recipe.findById(meal.recipe);
                if(!recipe){
                    return res.status(404).json({
                        message: "Recipe not found"
                    });
                }
            }
            mealPlan.meals = req.body.meals;
        }
        await mealPlan.save();
        res.status(200).json({
            message:"Meal plan updates successfully",
            mealPlan
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteMealPlan = async (req,res)=>{
    try{
        const mealPlan = await MealPlan.findOneAndDelete({
            _id:req.params.id,
            user:req.user.id
        });
        if(!mealPlan){
            return res.status(404).json({
                message: "Meal plan not found"
            });
        }
        res.status(200).json({
            message:"Meal plan deleted successfully"
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports ={
    createMealPlan,getMealPlans,updateMealPlan,deleteMealPlan
};
