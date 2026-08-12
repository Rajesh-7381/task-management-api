const jwt = require("jsonwebtoken");

const config = require("../config/env");

const createAppError =
  require("../utils/app-error");

const {
  STATUS_CODE,
  MESSAGE,
} = require("../config/constants");

const authenticate = (req, res, next) => {

  try {
    const authorization =
      req.headers.authorization;

    if (!authorization) {

      throw createAppError(
        MESSAGE.UNAUTHORIZED,
        STATUS_CODE.UNAUTHORIZED
      );
    }

    const parts =
      authorization.split(" ");


    if (
      parts.length !== 2 ||
      parts[0] !== "Bearer"
    ) {


      throw createAppError(
        MESSAGE.INVALID_TOKEN,
        STATUS_CODE.UNAUTHORIZED
      );
    }

    const token = parts[1];

    const decoded =
      jwt.verify(
        token,
        config.jwt.secret
      );

    req.user = decoded;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticate;