
const Recipe = require("../models/recipe");
const Category = require("../models/category");

const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();

        const categoryCounts = await Recipe.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            }
        ]);

        const result = categories.map(category => {
            const found = categoryCounts.find(
                item => item._id === category.name
            );

            return {
                name: category.name,
                description: category.description,
                image: category.image,
                recipeCount: found ? found.count : 0
            };
        });

        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createCategory = async (req, res) => {
    try {
        const { name, description, image } = req.body;

        const category = await Category.create({
            name,
            description,
            image
        });

        res.status(201).json({
            message: "Category created successfully",
            category
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllCategories,
    createCategory
};