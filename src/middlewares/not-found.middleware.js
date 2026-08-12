const {
  STATUS_CODE,
} = require("../config/constants");

const notFound = (
  req,
  res
) => {
  return res
    .status(
      STATUS_CODE.NOT_FOUND
    )
    .json({
      success: false,
      message: `Route ${req.method} ${req.originalUrl} not found`,
      errors: null,
    });
};

module.exports = notFound;