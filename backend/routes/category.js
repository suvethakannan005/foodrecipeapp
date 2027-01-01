
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");
const adminOnly = require("../middleware/adminmiddleware");

const {
    getAllCategories,
    createCategory
} = require("../controllers/categorycontrollers");

router.get("/", getAllCategories);
router.post("/", protect, adminOnly, createCategory);

module.exports = router;
