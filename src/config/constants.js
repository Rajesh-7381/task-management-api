const STATUS_CODE = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

const MESSAGE = {
  REGISTER_SUCCESS:
    "User registered successfully",

  LOGIN_SUCCESS:
    "Login successful",

  VALIDATION_ERROR:
    "Validation failed",

  EMAIL_ALREADY_EXISTS:
    "Email already exists",

  INVALID_CREDENTIALS:
    "Invalid email or password",

  USER_NOT_ACTIVE:
    "User account is not active",

  USER_NOT_FOUND:
    "User not found",

  TASK_CREATED:
    "Task created successfully",

  TASK_UPDATED:
    "Task updated successfully",

  TASK_DELETED:
    "Task deleted successfully",

  TASK_NOT_FOUND:
    "Task not found",
};

const TASK_STATUS = {
  TODO: "TODO",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
};

module.exports = {
  STATUS_CODE,
  MESSAGE,
  TASK_STATUS,
};