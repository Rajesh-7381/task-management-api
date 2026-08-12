const express = require("express");

const authenticate = require("../middlewares/auth.middleware");

const {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");

const router = express.Router();

router.use(authenticate);

router.get("/get-tasks", getTasks);

router.post("/create-task", createTask);

router.get("/:id", getTask);

router.put("/update-task/:id", updateTask);

router.delete("/:id", deleteTask);

module.exports = router;
