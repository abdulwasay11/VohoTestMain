const request = require("supertest");
const app = require("../src/server");
const { sequelize } = require("../src/config/database");
const Tenant = require("../src/models/Tenant");
const User = require("../src/models/User");
const { generateToken } = require("../src/services/authService");

// Mock data
const mockTenant = {
  name: "Vapi Tenant",
  subdomain: "vapi",
};

const mockUser = {
  email: "vapi@example.com",
  password: "password123",
  firstName: "Vapi",
  lastName: "User",
  role: "admin",
};

describe("Vapi Integration", () => {
  let tenant, user, token;

  beforeAll(async () => {
    // Sync database
    await sequelize.sync({ force: true });

    // Create a test tenant
    tenant = await Tenant.create(mockTenant);

    // Create a test user
    user = await User.create({
      ...mockUser,
      tenantId: tenant.id,
    });

    // Generate a token for the user
    token = generateToken(user);
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe("POST /api/vapi/call", () => {
    it("should make a test call", async () => {
      const response = await request(app)
        .post("/api/vapi/call")
        .set("Authorization", `Bearer ${token}`)
        .send({
          phoneNumber: "+1234567890",
        })
        .expect(200);

      expect(response.body).toHaveProperty("call");
      expect(response.body.call).toHaveProperty("id");
      expect(response.body.call.phoneNumber).toBe("+1234567890");
      expect(response.body.call.status).toBe("completed");
    });

    it("should require authentication", async () => {
      const response = await request(app)
        .post("/api/vapi/call")
        .send({
          phoneNumber: "+1234567890",
        })
        .expect(401);

      expect(response.body.message).toBe("Access denied. No token provided.");
    });

    it("should require phone number", async () => {
      const response = await request(app)
        .post("/api/vapi/call")
        .set("Authorization", `Bearer ${token}`)
        .send({})
        .expect(400);

      expect(response.body.message).toBe("Phone number is required");
    });
  });

  describe("GET /api/vapi/stats", () => {
    it("should get call statistics", async () => {
      // Make a call first to have some data
      await request(app)
        .post("/api/vapi/call")
        .set("Authorization", `Bearer ${token}`)
        .send({
          phoneNumber: "+1234567890",
        });

      const response = await request(app)
        .get("/api/vapi/stats")
        .set("Authorization", `Bearer ${token}`)
        .expect(200);

      expect(response.body).toHaveProperty("stats");
      expect(response.body.stats).toHaveProperty("totalCalls");
      expect(response.body.stats).toHaveProperty("averageDuration");
      expect(response.body.stats.totalCalls).toBeGreaterThanOrEqual(1);
    });

    it("should require authentication", async () => {
      const response = await request(app).get("/api/vapi/stats").expect(401);

      expect(response.body.message).toBe("Access denied. No token provided.");
    });
  });
});
