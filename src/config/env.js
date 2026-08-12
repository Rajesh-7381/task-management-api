const dotenv = require("dotenv");

dotenv.config();

const config = {
  env: process.env.NODE_ENV || "development",

  port: Number(process.env.PORT || 5000),

  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    name: process.env.DB_NAME || "task_management",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
  },

  jwt: {
    secret: process.env.JWT_SECRET || "development_secret",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },
};

module.exports = config;