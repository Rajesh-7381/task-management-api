const express = require("express");

const authController = require("../controllers/auth.controller");

const router = express.Router();

router.post(
  "/register",
  (req, res, next) => {
    console.log("REGISTER ROUTE HIT");

    next();
  },
  authController.register,
);

router.post(
  "/login",
  (req, res, next) => {
    next();
  },
  authController.login,
);

module.exports = router;
