const swaggerDocument = {
  openapi: "3.0.3",

  info: {
    title: "Task Management API",
    description:
      "Task Management REST API built with Node.js, Express.js, PostgreSQL, Sequelize and JWT authentication.",
    version: "1.0.0",
  },

  servers: [
    {
      url: "http://localhost:5000",
      description: "Local server",
    },
  ],

  tags: [
    {
      name: "Authentication",
      description:
        "User registration and login",
    },

    {
      name: "Tasks",
      description:
        "Task management APIs",
    },
  ],

  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },

    schemas: {
      RegisterRequest: {
        type: "object",

        required: [
          "name",
          "email",
          "password",
        ],

        properties: {
          name: {
            type: "string",
            example: "Rajesh",
          },

          email: {
            type: "string",
            format: "email",
            example:
              "rajesh@gmail.com",
          },

          password: {
            type: "string",
            format: "password",
            minLength: 6,
            example: "123456",
          },
        },
      },

      LoginRequest: {
        type: "object",

        required: [
          "email",
          "password",
        ],

        properties: {
          email: {
            type: "string",
            format: "email",
            example:
              "rajesh@gmail.com",
          },

          password: {
            type: "string",
            format: "password",
            example: "123456",
          },
        },
      },

      User: {
        type: "object",

        properties: {
          id: {
            type: "string",
            format: "uuid",
          },

          name: {
            type: "string",
            example: "Rajesh",
          },

          email: {
            type: "string",
            format: "email",
            example:
              "rajesh@gmail.com",
          },

          status: {
            type: "string",
            enum: [
              "ACTIVE",
              "INACTIVE",
              "BLOCKED",
            ],
            example: "ACTIVE",
          },

          createdAt: {
            type: "string",
            format: "date-time",
          },
        },
      },

      TaskRequest: {
        type: "object",

        required: [
          "title",
        ],

        properties: {
          title: {
            type: "string",
            example:
              "Complete assessment",
          },

          description: {
            type: "string",
            example:
              "Complete Node.js backend assessment",
          },

          status: {
            type: "string",
            enum: [
              "TODO",
              "IN_PROGRESS",
              "COMPLETED",
            ],
            example: "TODO",
          },
        },
      },

      Task: {
        type: "object",

        properties: {
          id: {
            type: "string",
            format: "uuid",
          },

          user_id: {
            type: "string",
            format: "uuid",
          },

          title: {
            type: "string",
            example:
              "Complete assessment",
          },

          description: {
            type: "string",
            example:
              "Complete Node.js backend assessment",
          },

          status: {
            type: "string",
            enum: [
              "TODO",
              "IN_PROGRESS",
              "COMPLETED",
            ],
            example: "TODO",
          },

          createdAt: {
            type: "string",
            format: "date-time",
          },

          updatedAt: {
            type: "string",
            format: "date-time",
          },
        },
      },

      ErrorResponse: {
        type: "object",

        properties: {
          success: {
            type: "boolean",
            example: false,
          },

          message: {
            type: "string",
            example:
              "Validation failed",
          },

          data: {
            type: "object",
            nullable: true,
          },
        },
      },
    },
  },

  paths: {
    /*
    |--------------------------------------------------------------------------
    | REGISTER
    |--------------------------------------------------------------------------
    */

    "/api/auth/register": {
      post: {
        tags: [
          "Authentication",
        ],

        summary:
          "Register a new user",

        description:
          "Creates a new user. Email must be unique.",

        requestBody: {
          required: true,

          content: {
            "application/json": {
              schema: {
                $ref:
                  "#/components/schemas/RegisterRequest",
              },

              example: {
                name: "Rajesh",
                email:
                  "rajesh@gmail.com",
                password: "123456",
              },
            },
          },
        },

        responses: {
          201: {
            description:
              "User registered successfully",

            content: {
              "application/json": {
                example: {
                  success: true,

                  message:
                    "User registered successfully",

                  data: {
                    id: "uuid",
                    name: "Rajesh",
                    email:
                      "rajesh@gmail.com",
                    status: "ACTIVE",
                    createdAt:
                      "2026-08-12T15:30:00.000Z",
                  },
                },
              },
            },
          },

          400: {
            description:
              "Validation failed",

            content: {
              "application/json": {
                example: {
                  success: false,

                  message:
                    "Validation failed",

                  data: {
                    email:
                      "Invalid email format",
                    password:
                      "Password must be at least 6 characters",
                  },
                },
              },
            },
          },

          409: {
            description:
              "Email already exists",

            content: {
              "application/json": {
                example: {
                  success: false,

                  message:
                    "Email already exists",

                  data: null,
                },
              },
            },
          },
        },
      },
    },

    /*
    |--------------------------------------------------------------------------
    | LOGIN
    |--------------------------------------------------------------------------
    */

    "/api/auth/login": {
      post: {
        tags: [
          "Authentication",
        ],

        summary:
          "Login user",

        description:
          "Authenticates a user using email and password and returns a JWT token.",

        requestBody: {
          required: true,

          content: {
            "application/json": {
              schema: {
                $ref:
                  "#/components/schemas/LoginRequest",
              },

              example: {
                email:
                  "rajesh@gmail.com",
                password: "123456",
              },
            },
          },
        },

        responses: {
          200: {
            description:
              "Login successful",

            content: {
              "application/json": {
                example: {
                  success: true,

                  message:
                    "Login successful",

                  data: {
                    token:
                      "eyJhbGciOiJIUzI1NiIs...",
                    user: {
                      id: "uuid",
                      name: "Rajesh",
                      email:
                        "rajesh@gmail.com",
                      status: "ACTIVE",
                    },
                  },
                },
              },
            },
          },

          400: {
            description:
              "Validation failed",
          },

          401: {
            description:
              "Invalid email or password",
          },

          403: {
            description:
              "User account is not active",
          },
        },
      },
    },

     /*
    |--------------------------------------------------------------------------
    | GET /api/tasks/get-tasks
    |--------------------------------------------------------------------------
    */

    "/api/tasks/get-tasks": {
      get: {
        tags: [
          "Tasks",
        ],

        summary: "Get all tasks",

        description:
          "Get authenticated user's tasks with optional status filter, title search, sorting and pagination.",

        security: [
          {
            BearerAuth: [],
          },
        ],

        parameters: [
          {
            name: "status",
            in: "query",
            required: false,

            schema: {
              type: "string",
              enum: [
                "TODO",
                "IN_PROGRESS",
                "COMPLETED",
              ],
            },

            description:
              "Filter tasks by status",

            example: "TODO",
          },

          {
            name: "search",
            in: "query",
            required: false,

            schema: {
              type: "string",
            },

            description:
              "Search tasks by title",

            example: "Node",
          },

          {
            name: "page",
            in: "query",
            required: false,

            schema: {
              type: "integer",
              minimum: 1,
              default: 1,
            },

            description:
              "Page number",

            example: 1,
          },

          {
            name: "limit",
            in: "query",
            required: false,

            schema: {
              type: "integer",
              minimum: 1,
              default: 10,
            },

            description:
              "Number of tasks per page",

            example: 10,
          },

          {
            name: "sort",
            in: "query",
            required: false,

            schema: {
              type: "string",
              enum: [
                "ASC",
                "DESC",
              ],
              default: "DESC",
            },

            description:
              "Sort tasks by created date",

            example: "DESC",
          },
        ],

        responses: {
          200: {
            description:
              "Tasks fetched successfully",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/SuccessResponse",
                },
              },
            },
          },

          401: {
            description:
              "Unauthorized",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    /*
    |--------------------------------------------------------------------------
    | POST /api/tasks/create-task
    |--------------------------------------------------------------------------
    */

    "/api/tasks/create-task": {
      post: {
        tags: [
          "Tasks",
        ],

        summary: "Create a task",

        description:
          "Create a new task for the authenticated user.",

        security: [
          {
            BearerAuth: [],
          },
        ],

        requestBody: {
          required: true,

          content: {
            "application/json": {
              schema: {
                $ref:
                  "#/components/schemas/CreateTaskRequest",
              },
              example: {
                title:
                  "Complete assessment",
                description:
                  "Complete backend assessment",
                status: "TODO",
              },
            },
          },
        },

        responses: {
          201: {
            description:
              "Task created successfully",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/SuccessResponse",
                },
              },
            },
          },

          400: {
            description:
              "Validation error",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/ErrorResponse",
                },
              },
            },
          },

          401: {
            description:
              "Unauthorized",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    /*
    |--------------------------------------------------------------------------
    | GET /api/tasks/{id}
    |--------------------------------------------------------------------------
    */

    "/api/tasks/{id}": {
      get: {
        tags: [
          "Tasks",
        ],

        summary: "Get task by ID",

        description:
          "Get a single task belonging to the authenticated user.",

        security: [
          {
            BearerAuth: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,

            schema: {
              type: "string",
              format: "uuid",
            },

            description:
              "Task UUID",

            example:
              "550e8400-e29b-41d4-a716-446655440000",
          },
        ],

        responses: {
          200: {
            description:
              "Task fetched successfully",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/SuccessResponse",
                },
              },
            },
          },

          401: {
            description:
              "Unauthorized",
          },

          404: {
            description:
              "Task not found",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    /*
    |--------------------------------------------------------------------------
    | PUT /api/tasks/update-task/{id}
    |--------------------------------------------------------------------------
    */

    "/api/tasks/update-task/{id}": {
      put: {
        tags: [
          "Tasks",
        ],

        summary: "Update a task",

        description:
          "Update an existing task belonging to the authenticated user.",

        security: [
          {
            BearerAuth: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,

            schema: {
              type: "string",
              format: "uuid",
            },

            description:
              "Task UUID",

            example:
              "550e8400-e29b-41d4-a716-446655440000",
          },
        ],

        requestBody: {
          required: true,

          content: {
            "application/json": {
              schema: {
                $ref:
                  "#/components/schemas/UpdateTaskRequest",
              },
              example: {
                title:
                  "Complete assessment",
                description:
                  "Complete backend assessment",
                status: "TODO",
              },
            },
          },
        },

        responses: {
          200: {
            description:
              "Task updated successfully",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/SuccessResponse",
                },
              },
            },
          },

          400: {
            description:
              "Validation error",
          },

          401: {
            description:
              "Unauthorized",
          },

          404: {
            description:
              "Task not found",
          },
        },
      },
    },

    /*
    |--------------------------------------------------------------------------
    | DELETE /api/tasks/{id}
    |--------------------------------------------------------------------------
    */

    "/api/tasks/{id}": {
      delete: {
        tags: [
          "Tasks",
        ],

        summary: "Delete a task",

        description:
          "Delete a task belonging to the authenticated user.",

        security: [
          {
            BearerAuth: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,

            schema: {
              type: "string",
              format: "uuid",
            },

            description:
              "Task UUID",

            example:
              "550e8400-e29b-41d4-a716-446655440000",
          },
        ],

        responses: {
          200: {
            description:
              "Task deleted successfully",

            content: {
              "application/json": {
                schema: {
                  $ref:
                    "#/components/schemas/SuccessResponse",
                },
              },
            },
          },

          401: {
            description:
              "Unauthorized",
          },

          404: {
            description:
              "Task not found",
          },
        },
      },
    },
  },
};

module.exports = swaggerDocument;