const { Op } = require("sequelize");
const repository = require("../repositories/base.repository");
const createAppError = require("../utils/app-error");
const { STATUS_CODE, MESSAGE, TASK_STATUS } = require("../config/constants");
const MODEL_NAME = "Task";

const validateTaskInput = (payload, isUpdate = false) => {
  const errors = {};

  if (!isUpdate || payload.title !== undefined) {
    if (typeof payload.title !== "string" || !payload.title.trim()) {
      errors.title = "Title is required";
    } else if (payload.title.trim().length > 200) {
      errors.title = "Title cannot exceed 200 characters";
    }
  }

  if (payload.description !== undefined && payload.description !== null) {
    if (typeof payload.description !== "string") {
      errors.description = "Description must be a string";
    }
  }

  if (payload.status !== undefined) {
    if (!Object.values(TASK_STATUS).includes(payload.status)) {
      errors.status = `Status must be one of: ${Object.values(TASK_STATUS).join(
        ", ",
      )}`;
    }
  }

  return errors;
};


const create = async (userId, payload) => {
  const errors = validateTaskInput(payload);

  if (Object.keys(errors).length > 0) {
    throw createAppError(
      MESSAGE.VALIDATION_ERROR,
      STATUS_CODE.BAD_REQUEST,
      errors,
    );
  }

  const task = await repository.create(MODEL_NAME, {
    user_id: userId,
    title: payload.title.trim(),
    description: payload.description ? payload.description.trim() : null,
    status: payload.status || TASK_STATUS.TODO,
  });

  return task;
};

const list = async (
  userId,
  query
) => {
  const page = Number(
    query.page || 1
  );

  const limit = Number(
    query.limit || 10
  );

  if (
    !Number.isInteger(page) ||
    page < 1
  ) {
    throw createAppError(
      "Page must be a positive integer",
      STATUS_CODE.BAD_REQUEST
    );
  }

  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    throw createAppError(
      "Limit must be between 1 and 100",
      STATUS_CODE.BAD_REQUEST
    );
  }

  const where = {
    user_id: userId,
  };

  if (query.status) {
    if (
      !Object.values(
        TASK_STATUS
      ).includes(query.status)
    ) {
      throw createAppError(
        `Status must be one of: ${Object.values(
          TASK_STATUS
        ).join(", ")}`,
        STATUS_CODE.BAD_REQUEST
      );
    }

    where.status =
      query.status;
  }

  if (
    query.search &&
    query.search.trim()
  ) {
    where.title = {
      [Op.iLike]: `%${query.search.trim()}%`,
    };
  }

  if (
    query.created_from ||
    query.created_to
  ) {
    where.createdAt = {};

    if (query.created_from) {
      const fromDate = new Date(
        `${query.created_from}T00:00:00.000Z`
      );

      if (
        Number.isNaN(
          fromDate.getTime()
        )
      ) {
        throw createAppError(
          "Invalid created_from date. Use YYYY-MM-DD",
          STATUS_CODE.BAD_REQUEST
        );
      }

      where.createdAt[
        Op.gte
      ] = fromDate;
    }

    if (query.created_to) {
      const toDate = new Date(
        `${query.created_to}T23:59:59.999Z`
      );

      if (
        Number.isNaN(
          toDate.getTime()
        )
      ) {
        throw createAppError(
          "Invalid created_to date. Use YYYY-MM-DD",
          STATUS_CODE.BAD_REQUEST
        );
      }

      where.createdAt[
        Op.lte
      ] = toDate;
    }
  }

  const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "title",
    "status",
  ];

  const sortBy =
    allowedSortFields.includes(
      query.sortBy
    )
      ? query.sortBy
      : "createdAt";

  const sortOrder =
    String(
      query.sortOrder || "DESC"
    ).toUpperCase() === "ASC"
      ? "ASC"
      : "DESC";

  const offset =
    (page - 1) * limit;

  const result =
    await repository.findAndCountAll(
      MODEL_NAME,
      where,
      {
        limit,
        offset,
        order: [
          [
            sortBy,
            sortOrder,
          ],
        ],
      }
    );

  return {
    data: result.rows,

    pagination: {
      page,
      limit,
      total: result.count,
      totalPages:
        Math.ceil(
          result.count / limit
        ),
    },
  };
};


const getById = async (userId, taskId) => {
  const task = await repository.findOne(MODEL_NAME, {
    id: taskId,
    user_id: userId,
  });

  if (!task) {
    throw createAppError(MESSAGE.TASK_NOT_FOUND, STATUS_CODE.NOT_FOUND);
  }

  return task;
};


const update = async (
  userId,
  taskId,
  payload
) => {
  const errors = validateTaskInput(
    payload,
    true
  );

  if (Object.keys(errors).length > 0) {
    throw createAppError(
      MESSAGE.VALIDATION_ERROR,
      STATUS_CODE.BAD_REQUEST,
      errors
    );
  }

  await getById(
    userId,
    taskId
  );

  const updateData = {};

  if (payload.title !== undefined) {
    updateData.title =
      payload.title.trim();
  }

  if (
    payload.description !== undefined
  ) {
    updateData.description =
      payload.description
        ? payload.description.trim()
        : null;
  }

  if (payload.status !== undefined) {
    updateData.status =
      payload.status;
  }

  if (
    Object.keys(updateData).length === 0
  ) {
    throw createAppError(
      "At least one field is required for update",
      STATUS_CODE.BAD_REQUEST
    );
  }

  const [affectedRows] =
    await repository.update(
      MODEL_NAME,
      {
        id: taskId,
        user_id: userId,
      },
      updateData
    );

  if (affectedRows === 0) {
    throw createAppError(
      "Task update failed",
      STATUS_CODE.NOT_FOUND
    );
  }

  return await getById(
    userId,
    taskId
  );
};

const remove = async (userId, taskId) => {

  await getById(userId, taskId);

  await repository.destroy(MODEL_NAME, {
    id: taskId,
    user_id: userId,
  });

  return true;
};

module.exports = {
  validateTaskInput,
  create,
  list,
  getById,
  update,
  remove,
};
