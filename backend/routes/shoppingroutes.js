const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");

const {
    getShoppingList,
    addShoppingItems,
    updateShoppingItem,
    deleteShoppingItem
} = require("../controllers/shoppingcontrollers");

router.get("/", protect, getShoppingList);
router.post("/", protect, addShoppingItems);
router.put("/:itemId", protect, updateShoppingItem);
router.delete("/:itemId", protect, deleteShoppingItem);

module.exports = router; 