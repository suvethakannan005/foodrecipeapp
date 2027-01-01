const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");

const {
    getRecommendation
} = require("../controllers/recommendation");

router.get("/", protect, getRecommendation);

module.exports = router;