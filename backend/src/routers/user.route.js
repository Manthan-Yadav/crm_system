const express = require("express");
const {
  login,
  register,
  logout,
  forgetPassword,
  verifyOtp,
  resetPassword,
} = require("../controller/user.controller");

const Authrouter = express.Router();

Authrouter.post("/login", login);
Authrouter.post("/register", register);
Authrouter.all("/logout", logout);
Authrouter.post("/forget-password", forgetPassword);
Authrouter.post("/verify-otp", verifyOtp);
Authrouter.post("/reset-password", resetPassword);

module.exports = Authrouter;