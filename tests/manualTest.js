// Manual test script to verify the application works
const axios = require("axios");

// Base URL for the API
const BASE_URL = "http://localhost:3000";

// Test data
const tenantData = {
  name: "Acme Corporation",
  subdomain: "acme",
  primaryColor: "#FF0000",
  secondaryColor: "#00FF00",
};

const userData = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@acme.com",
  password: "password123",
};

async function runTests() {
  console.log("Starting manual tests...\n");

  try {
    // Test 1: Create a tenant
    console.log("Test 1: Creating tenant...");
    const tenantResponse = await axios.post(
      `${BASE_URL}/api/tenants`,
      tenantData
    );
    console.log("✓ Tenant created successfully");
    console.log("Tenant ID:", tenantResponse.data.tenant.id);

    // Test 2: Register a user
    console.log("\nTest 2: Registering user...");
    const registerData = {
      ...userData,
      subdomain: tenantData.subdomain,
    };
    const registerResponse = await axios.post(
      `${BASE_URL}/api/auth/register`,
      registerData
    );
    console.log("✓ User registered successfully");
    console.log("User ID:", registerResponse.data.user.id);
    const token = registerResponse.data.token;

    // Test 3: Login user
    console.log("\nTest 3: Logging in user...");
    const loginData = {
      email: userData.email,
      password: userData.password,
    };
    const loginResponse = await axios.post(
      `${BASE_URL}/api/auth/login`,
      loginData
    );
    console.log("✓ User logged in successfully");
    const loginToken = loginResponse.data.token;

    // Test 4: Make a test call
    console.log("\nTest 4: Making test call...");
    const callData = {
      phoneNumber: "+1234567890",
    };
    const callResponse = await axios.post(
      `${BASE_URL}/api/vapi/call`,
      callData,
      {
        headers: {
          Authorization: `Bearer ${loginToken}`,
        },
      }
    );
    console.log("✓ Test call made successfully");
    console.log("Call ID:", callResponse.data.call.id);

    // Test 5: Get call stats
    console.log("\nTest 5: Getting call stats...");
    const statsResponse = await axios.get(`${BASE_URL}/api/vapi/stats`, {
      headers: {
        Authorization: `Bearer ${loginToken}`,
      },
    });
    console.log("✓ Call stats retrieved successfully");
    console.log("Total calls:", statsResponse.data.stats.totalCalls);

    console.log("\n🎉 All tests passed!");
  } catch (error) {
    console.error("❌ Test failed:", error.response?.data || error.message);
  }
}

// Run the tests
runTests();
