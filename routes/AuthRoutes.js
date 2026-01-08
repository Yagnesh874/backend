const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/AuthController");
const {
  signupValidtion,
  loginValidtion,
} = require("../middlware/AuthValidation");

router.post("/signup", signupValidtion, signup);
router.post("/login", loginValidtion, login);

module.exports = router;
