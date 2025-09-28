const { Sequelize } = require("sequelize");
const winston = require("winston");

// Create a Winston logger
const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  transports: [new winston.transports.Console()],
});

// Database connection configuration
const sequelize = new Sequelize(
  process.env.DB_NAME || "voho_saas",
  process.env.DB_USER || "postgres",
  process.env.DB_PASSWORD || "postgres",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "postgres",
    logging: process.env.NODE_ENV === "development" ? console.log : false,
  }
);

// Test database connection
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    logger.info("Database connection established successfully.");

    // Sync models
    await sequelize.sync({ alter: true });
    logger.info("Database synchronized.");
  } catch (error) {
    logger.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
