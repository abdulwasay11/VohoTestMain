// Script to initialize the database
const { sequelize } = require("../src/config/database");

async function initDB() {
  try {
    console.log("Initializing database...");

    // Sync all models
    await sequelize.sync({ force: true });

    console.log("Database initialized successfully!");

    // Close the connection
    await sequelize.close();
  } catch (error) {
    console.error("Failed to initialize database:", error);
  }
}

initDB();
