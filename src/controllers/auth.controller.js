const authService =
  require("../services/auth.service");

const {
  STATUS_CODE,
  MESSAGE,
} = require("../config/constants");

/*
|--------------------------------------------------------------------------
| Register
|--------------------------------------------------------------------------
*/

const register = async (
  req,
  res,
  next
) => {
  try {
    const result =
      await authService.register(
        req.body
      );

    return res
      .status(
        STATUS_CODE.CREATED
      )
      .json({
        success: true,
        message:
          MESSAGE.REGISTER_SUCCESS,
        data: result,
      });
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

const login = async (
  req,
  res,
  next
) => {
  try {
    const {
      email,
      password,
    } = req.body;

    const result =
      await authService.login(
        email,
        password
      );

    return res
      .status(
        STATUS_CODE.SUCCESS
      )
      .json({
        success: true,
        message:
          MESSAGE.LOGIN_SUCCESS,
        data: result,
      });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};