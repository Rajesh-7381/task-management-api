const User = require("../models/user.model");
const Task = require("../models/task.model");

const models = {
  User,
  Task,
};

const getModel = (modelName) => {
  const Model = models[modelName];

  if (!Model) {
    throw new Error(`Model ${modelName} not found`);
  }

  return Model;
};

const create = async (
  modelName,
  data
) => {
  const Model = getModel(modelName);

  return await Model.create(data);
};

const findOne = async (
  modelName,
  where,
  options = {}
) => {
  const Model = getModel(modelName);

  return await Model.findOne({
    where,
    ...options,
  });
};

const findByPk = async (
  modelName,
  id,
  options = {}
) => {
  const Model = getModel(modelName);

  return await Model.findByPk(
    id,
    options
  );
};

const findAll = async (
  modelName,
  where = {},
  options = {}
) => {
  const Model = getModel(modelName);

  return await Model.findAll({
    where,
    ...options,
  });
};

const findAndCountAll = async (
  modelName,
  where = {},
  options = {}
) => {
  const Model = getModel(modelName);

  return await Model.findAndCountAll({
    where,
    ...options,
  });
};

const update = async (
  modelName,
  where,
  data
) => {
  const Model = getModel(modelName);

  return await Model.update(
    data,
    {
      where,
    }
  );
};

const destroy = async (
  modelName,
  where
) => {
  const Model = getModel(modelName);

  return await Model.destroy({
    where,
  });
};

module.exports = {
  create,
  findOne,
  findByPk,
  findAll,
  findAndCountAll,
  update,
  destroy,
};