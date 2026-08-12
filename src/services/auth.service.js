const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const repository = require("../repositories/base.repository");

const config = require("../config/env");

const {
  STATUS_CODE,
  MESSAGE,
} = require("../config/constants");

const USER_MODEL = "User";

const createAppError = (
  message,
  statusCode,
  data = null
) => {
  const error = new Error(message);

  error.statusCode = statusCode;
  error.data = data;

  return error;
};

/*
|--------------------------------------------------------------------------
| Register
|--------------------------------------------------------------------------
*/

const register = async (payload) => {
  const {
    name,
    email,
    password,
  } = payload;

  const errors = {};

  /*
  |--------------------------------------------------------------------------
  | Name validation
  |--------------------------------------------------------------------------
  */

  if (
    !name ||
    typeof name !== "string" ||
    !name.trim()
  ) {
    errors.name = "Name is required";
  } else if (name.trim().length < 2) {
    errors.name =
      "Name must be at least 2 characters";
  } else if (name.trim().length > 100) {
    errors.name =
      "Name cannot exceed 100 characters";
  }

  /*
  |--------------------------------------------------------------------------
  | Email validation
  |--------------------------------------------------------------------------
  */

  if (
    !email ||
    typeof email !== "string" ||
    !email.trim()
  ) {
    errors.email = "Email is required";
  } else {
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(
        email.trim()
      )
    ) {
      errors.email =
        "Invalid email format";
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Password validation
  |--------------------------------------------------------------------------
  */

  if (
    !password ||
    typeof password !== "string"
  ) {
    errors.password =
      "Password is required";
  } else if (password.length < 6) {
    errors.password =
      "Password must be at least 6 characters";
  } else if (password.length > 100) {
    errors.password =
      "Password cannot exceed 100 characters";
  }

  /*
  |--------------------------------------------------------------------------
  | Return validation errors
  |--------------------------------------------------------------------------
  */

  if (Object.keys(errors).length > 0) {
    throw createAppError(
      MESSAGE.VALIDATION_ERROR,
      STATUS_CODE.BAD_REQUEST,
      errors
    );
  }

  const normalizedEmail =
    email.trim().toLowerCase();

  /*
  |--------------------------------------------------------------------------
  | Check existing email
  |--------------------------------------------------------------------------
  */

  const existingUser =
    await repository.findOne(
      USER_MODEL,
      {
        email: normalizedEmail,
      }
    );

  if (existingUser) {
    throw createAppError(
      MESSAGE.EMAIL_ALREADY_EXISTS,
      STATUS_CODE.CONFLICT
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Hash password
  |--------------------------------------------------------------------------
  */

  const hashedPassword =
    await bcrypt.hash(
      password,
      10
    );

  /*
  |--------------------------------------------------------------------------
  | Create user
  |--------------------------------------------------------------------------
  */

  const user =
    await repository.create(
      USER_MODEL,
      {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        status: "ACTIVE",
      }
    );

  /*
  |--------------------------------------------------------------------------
  | Response
  |--------------------------------------------------------------------------
  */

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    status: user.status,
    createdAt: user.createdAt,
  };
};

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

const login = async (
  email,
  password
) => {
  const errors = {};

  if (
    !email ||
    typeof email !== "string" ||
    !email.trim()
  ) {
    errors.email =
      "Email is required";
  }

  if (
    !password ||
    typeof password !== "string"
  ) {
    errors.password =
      "Password is required";
  }

  if (Object.keys(errors).length > 0) {
    throw createAppError(
      MESSAGE.VALIDATION_ERROR,
      STATUS_CODE.BAD_REQUEST,
      errors
    );
  }

  const normalizedEmail =
    email.trim().toLowerCase();

  /*
  |--------------------------------------------------------------------------
  | Find user
  |--------------------------------------------------------------------------
  */

  const user =
    await repository.findOne(
      USER_MODEL,
      {
        email: normalizedEmail,
      }
    );

  if (!user) {
    throw createAppError(
      MESSAGE.INVALID_CREDENTIALS,
      STATUS_CODE.UNAUTHORIZED
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Check status
  |--------------------------------------------------------------------------
  */

  if (user.status !== "ACTIVE") {
    throw createAppError(
      MESSAGE.USER_NOT_ACTIVE,
      STATUS_CODE.FORBIDDEN
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Compare password
  |--------------------------------------------------------------------------
  */

  const passwordMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!passwordMatch) {
    throw createAppError(
      MESSAGE.INVALID_CREDENTIALS,
      STATUS_CODE.UNAUTHORIZED
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Generate JWT
  |--------------------------------------------------------------------------
  */

  const token =
    jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      config.jwt.secret,
      {
        expiresIn:
          config.jwt.expiresIn,
      }
    );

  return {
    token,

    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      status: user.status,
    },
  };
};

module.exports = {
  register,
  login,
};