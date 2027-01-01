const ShoppingList = require("../models/shopping");

const getShoppingList = async (req, res) => {
    try {
        let shoppingList = await ShoppingList.findOne({
            user: req.user.id
        });

        if (!shoppingList) {
            shoppingList = await ShoppingList.create({
                user: req.user.id,
                items: []
            });
        }

        res.status(200).json(shoppingList);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const addShoppingItems = async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Items are required"
            });
        }

        let shoppingList = await ShoppingList.findOne({
            user: req.user.id
        });

        if (!shoppingList) {
            shoppingList = new ShoppingList({
                user: req.user.id,
                items: []
            });
        }

        shoppingList.items.push(...items);
        await shoppingList.save();

        res.status(201).json({
            message: "Shopping items added successfully",
            shoppingList
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateShoppingItem = async (req, res) => {
    try {
        const shoppingList = await ShoppingList.findOne({
            user: req.user.id
        });

        if (!shoppingList) {
            return res.status(404).json({
                message: "Shopping list not found"
            });
        }

        const item = shoppingList.items.id(req.params.itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (req.body.name !== undefined) {
            item.name = req.body.name;
        }

        if (req.body.quantity !== undefined) {
            item.quantity = req.body.quantity;
        }

        if (req.body.purchased !== undefined) {
            item.purchased = req.body.purchased;
        }

        await shoppingList.save();

        res.status(200).json({
            message: "Shopping item updated successfully",
            shoppingList
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteShoppingItem = async (req, res) => {
    try {
        const shoppingList = await ShoppingList.findOne({
            user: req.user.id
        });

        if (!shoppingList) {
            return res.status(404).json({
                message: "Shopping list not found"
            });
        }

        const item = shoppingList.items.id(req.params.itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        await item.deleteOne();
        await shoppingList.save();

        res.status(200).json({
            message: "Shopping item deleted successfully",
            shoppingList
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getShoppingList,
    addShoppingItems,
    updateShoppingItem,
    deleteShoppingItem
};