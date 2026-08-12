const taskService = require("../services/task.service");

const {
  STATUS_CODE,
  MESSAGE,
} = require("../config/constants");

const {
  successResponse,
} = require("../utils/response");

const getTasks = async (
  req,
  res,
  next
) => {
  try {
    const result =
      await taskService.list(
        req.user.id,
        req.query
      );

    return successResponse(
      res,
      STATUS_CODE.SUCCESS,
      MESSAGE.TASKS_FOUND,
      result
    );
  } catch (error) {
    next(error);
  }
};

const createTask = async (
  req,
  res,
  next
) => {
  try {
    const task =
      await taskService.create(
        req.user.id,
        req.body
      );

    return successResponse(
      res,
      STATUS_CODE.CREATED,
      MESSAGE.TASK_CREATED,
      task
    );
  } catch (error) {
    next(error);
  }
};

const getTask = async (
  req,
  res,
  next
) => {
  try {
    const task =
      await taskService.getById(
        req.user.id,
        req.params.id
      );

    return successResponse(
      res,
      STATUS_CODE.SUCCESS,
      MESSAGE.TASK_FOUND,
      task
    );
  } catch (error) {
    next(error);
  }
};

const updateTask = async (
  req,
  res,
  next
) => {
  try {
    const task =
      await taskService.update(
        req.user.id,
        req.params.id,
        req.body
      );

    return successResponse(
      res,
      STATUS_CODE.SUCCESS,
      MESSAGE.TASK_UPDATED,
      task
    );
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (
  req,
  res,
  next
) => {
  try {
    await taskService.remove(
      req.user.id,
      req.params.id
    );

    return successResponse(
      res,
      STATUS_CODE.SUCCESS,
      MESSAGE.TASK_DELETED,
      null
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
};