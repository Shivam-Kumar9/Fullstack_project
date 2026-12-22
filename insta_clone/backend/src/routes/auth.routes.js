const express = require("express");

// const { registerController, loginController} = require('../controllers/auth.controller')
const authController  = require('../controllers/auth.controller')

const authRouter = express.Router();

authRouter.post("/register",authController.registerController );
// line3 also workable i wrote like this because 
authRouter.post("/login", authController.loginController);

module.exports = authRouter;
