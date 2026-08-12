require("dotenv").config();
const app = require("./app");

const config = require("./config/env");


const {
  sequelize,
} = require("./models");

const startServer =
  async () => {
    try {
      await sequelize.authenticate();

      console.log(
        "PostgreSQL connected"
      );

      await sequelize.sync();

      console.log(
        "Database tables synchronized"
      );

      app.listen(
        config.port,
        () => {
          console.log(
            `Server running on port ${config.port}`
          );

          console.log(
            `Swagger: http://localhost:${config.port}/api-docs`
          );
        }
      );
    } catch (error) {
      console.error(
        "Server startup failed:",
        error
      );

      process.exit(1);
    }
  };

startServer();