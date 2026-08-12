const sequelize = require("../config/database");

const User = require("./user.model");
const Task = require("./task.model");

require("./association");

module.exports = {
  sequelize,
  User,
  Task,
};