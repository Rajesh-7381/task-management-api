const {
  STATUS_CODE,
  MESSAGE,
} = require("../config/constants");

const errorHandler = (
  error,
  req,
  res,
  next
) => {
  console.error(
    "ERROR:",
    error
  );

  if (res.headersSent) {
    return next(error);
  }

  let statusCode =
    error.statusCode ||
    STATUS_CODE.INTERNAL_SERVER_ERROR;

  let message =
    error.message ||
    MESSAGE.INTERNAL_SERVER_ERROR;

  let errors =
    error.errors || null;

  if (
    error.name ===
    "SequelizeUniqueConstraintError"
  ) {
    statusCode =
      STATUS_CODE.CONFLICT;

    message =
      "Duplicate value";

    errors =
      error.errors?.map(
        (item) => ({
          field: item.path,
          message: item.message,
        })
      );
  }

  if (
    error.name ===
    "SequelizeValidationError"
  ) {
    statusCode =
      STATUS_CODE.BAD_REQUEST;

    message =
      MESSAGE.VALIDATION_ERROR;

    errors =
      error.errors?.map(
        (item) => ({
          field: item.path,
          message: item.message,
        })
      );
  }

  return res
    .status(statusCode)
    .json({
      success: false,
      message,
      errors,
    });
};

module.exports =
  errorHandler;