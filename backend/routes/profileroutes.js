const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");
const upload = require("../middleware/uploadmiddleware");

const {
    getProfile,
    updateProfile
} = require("../controllers/profilecontrollers");

router.get("/", protect, getProfile);
router.put("/", protect, upload.single("profileImage"), updateProfile);

module.exports = router;