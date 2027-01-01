const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    adminLogin,
    googleLogin,
    forgotPassword,
    resetPassword
} = require("../controllers/authcontrollers");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/admin-login", adminLogin);
router.post("/google", googleLogin);
router.post("/forgotpassword", forgotPassword);
router.post("/resetpassword/:token", resetPassword);

module.exports = router;