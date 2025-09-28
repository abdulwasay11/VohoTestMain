const request = require("supertest");
const app = require("../src/server");
const { sequelize } = require("../src/config/database");
const Tenant = require("../src/models/Tenant");
const User = require("../src/models/User");
const { generateToken } = require("../src/services/authService");

// Mock data
const mockTenant = {
  name: "Dashboard Tenant",
  subdomain: "dashboard",
};

const mockAdminUser = {
  email: "admin@dashboard.com",
  password: "password123",
  firstName: "Admin",
  lastName: "User",
  role: "admin",
};

const mockRegularUser = {
  email: "user@dashboard.com",
  password: "password123",
  firstName: "Regular",
  lastName: "User",
  role: "user",
};

describe("Dashboard", () => {
  let tenant, adminUser, regularUser, adminToken, userToken;

  beforeAll(async () => {
    // Sync database
    await sequelize.sync({ force: true });

    // Create a test tenant
    tenant = await Tenant.create(mockTenant);

    // Create test users
    adminUser = await User.create({
      ...mockAdminUser,
      tenantId: tenant.id,
    });

    regularUser = await User.create({
      ...mockRegularUser,
      tenantId: tenant.id,
    });

    // Generate tokens
    adminToken = generateToken(adminUser);
    userToken = generateToken(regularUser);
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe("GET /api/dashboard/admin", () => {
    it("should get admin dashboard data", async () => {
      const response = await request(app)
        .get("/api/dashboard/admin")
        .set("Authorization", `Bearer ${adminToken}`)
        .expect(200);

      expect(response.body).toHaveProperty("usersCount");
      expect(response.body).toHaveProperty("callStats");
    });

    it("should require admin role", async () => {
      const response = await request(app)
        .get("/api/dashboard/admin")
        .set("Authorization", `Bearer ${userToken}`)
        .expect(403);

      expect(response.body.message).toBe("Access denied. Admins only.");
    });

    it("should require authentication", async () => {
      const response = await request(app)
        .get("/api/dashboard/admin")
        .expect(401);

      expect(response.body.message).toBe("Access denied. No token provided.");
    });
  });

  describe("GET /api/dashboard/user", () => {
    it("should get user dashboard data", async () => {
      const response = await request(app)
        .get("/api/dashboard/user")
        .set("Authorization", `Bearer ${userToken}`)
        .expect(200);

      expect(response.body).toHaveProperty("userCallStats");
    });

    it("should require authentication", async () => {
      const response = await request(app)
        .get("/api/dashboard/user")
        .expect(401);

      expect(response.body.message).toBe("Access denied. No token provided.");
    });
  });
});
