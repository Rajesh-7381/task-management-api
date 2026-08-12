const express = require("express");

const swaggerUi = require("swagger-ui-express");

const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

const notFound = require("./middlewares/not-found.middleware");

const errorHandler = require("./middlewares/error.middleware");

const swaggerDocument = require("./swagger/swagger");

const app = express();

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "API is running",
    data: null,
  });
});

// Manual Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use(notFound);

app.use(errorHandler);

module.exports = app;
