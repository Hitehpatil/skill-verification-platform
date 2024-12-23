

const express = require("express");
const { home, register , login } = require("../controllers/auth-controller");
const SignUpSchema = require("../validators/auth-validators");
// const LoginSchema = require("../validators/auth-validators");

const validate = require("../middlewares/validate-middleware");
// const authmiddleware = require("../middlewares/auth-middleware");
const router = express.Router();

router.get("/home", home);
router.post("/register", validate(SignUpSchema), register);
router.post("/login" ,  login); 
//  validate(LoginSchema),

// router.get("/user" , authmiddleware , user);
module.exports = router;

