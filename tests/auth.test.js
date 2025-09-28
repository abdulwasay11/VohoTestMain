const request = require("supertest");
const app = require("../src/server");
const { sequelize } = require("../src/config/database");
const Tenant = require("../src/models/Tenant");
const User = require("../src/models/User");

// Mock data
const mockTenant = {
  name: "Test Tenant",
  subdomain: "test",
};

const mockUser = {
  email: "test@example.com",
  password: "password123",
  firstName: "Test",
  lastName: "User",
};

describe("Authentication", () => {
  let tenant;

  beforeAll(async () => {
    // Sync database
    await sequelize.sync({ force: true });

    // Create a test tenant
    tenant = await Tenant.create(mockTenant);
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe("POST /api/auth/register", () => {
    it("should register a new user", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          ...mockUser,
          subdomain: tenant.subdomain,
        })
        .expect(201);

      expect(response.body).toHaveProperty("user");
      expect(response.body).toHaveProperty("token");
      expect(response.body.user.email).toBe(mockUser.email);
      expect(response.body.user.firstName).toBe(mockUser.firstName);
      expect(response.body.user.lastName).toBe(mockUser.lastName);
    });

    it("should not register a user with existing email", async () => {
      // First registration
      await request(app)
        .post("/api/auth/register")
        .send({
          ...mockUser,
          email: "duplicate@example.com",
          subdomain: tenant.subdomain,
        })
        .expect(201);

      // Second registration with same email
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          ...mockUser,
          email: "duplicate@example.com",
          subdomain: tenant.subdomain,
        })
        .expect(400);

      expect(response.body.message).toBe("User already exists with this email");
    });

    it("should not register a user with non-existent tenant", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          ...mockUser,
          subdomain: "nonexistent",
        })
        .expect(404);

      expect(response.body.message).toBe("Tenant not found");
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login a user with valid credentials", async () => {
      // First register a user
      await request(app)
        .post("/api/auth/register")
        .send({
          ...mockUser,
          email: "login@example.com",
          subdomain: tenant.subdomain,
        });

      // Then login
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "login@example.com",
          password: "password123",
        })
        .expect(200);

      expect(response.body).toHaveProperty("user");
      expect(response.body).toHaveProperty("token");
      expect(response.body.user.email).toBe("login@example.com");
    });

    it("should not login with invalid credentials", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "invalid@example.com",
          password: "wrongpassword",
        })
        .expect(401);

      expect(response.body.message).toBe("Invalid credentials");
    });
  });
});
