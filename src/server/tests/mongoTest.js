const mongoose = require("mongoose");

// Test MongoDB connection
async function testMongoConnection() {
  try {
    // Connect to MongoDB
    await mongoose.connect("mongodb://localhost:27017/voho_saas_test", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected to MongoDB successfully!");

    // Create a test schema
    const testSchema = new mongoose.Schema({
      name: String,
      email: String,
      createdAt: {
        type: Date,
        default: Date.now,
      },
    });

    // Create a test model
    const TestModel = mongoose.model("Test", testSchema);

    // Create a test document
    const testDoc = new TestModel({
      name: "Test User",
      email: "test@example.com",
    });

    // Save the document
    await testDoc.save();
    console.log("Test document saved successfully!");

    // Find the document
    const foundDoc = await TestModel.findOne({ email: "test@example.com" });
    console.log("Found document:", foundDoc);

    // Close the connection
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

// Run the test
testMongoConnection();
