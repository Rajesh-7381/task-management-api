const bcrypt = require("bcryptjs");
const { sequelize, User } = require("../models");

const seed = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const password = "password123";
    const hashedPassword = await bcrypt.hash(password, 10);

    const [user, created] = await User.findOrCreate({
      where: { email: "test@example.com" },
      defaults: {
        name: "Test User",
        email: "test@example.com",
        password: hashedPassword
      }
    });

    console.log(created ? "Sample user created" : "Sample user already exists");
    console.log("Email: test@example.com");
    console.log("Password: password123");

    await sequelize.close();
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seed();