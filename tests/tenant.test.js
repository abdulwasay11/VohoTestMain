const request = require("supertest");
const app = require("../src/server");
const { sequelize } = require("../src/config/database");
const Tenant = require("../src/models/Tenant");

// Mock data
const mockTenant = {
  name: "Test Tenant",
  subdomain: "test",
  primaryColor: "#FF0000",
  secondaryColor: "#00FF00",
};

describe("Tenants", () => {
  beforeAll(async () => {
    // Sync database
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe("POST /api/tenants", () => {
    it("should create a new tenant", async () => {
      const response = await request(app)
        .post("/api/tenants")
        .send(mockTenant)
        .expect(201);

      expect(response.body).toHaveProperty("tenant");
      expect(response.body.tenant.name).toBe(mockTenant.name);
      expect(response.body.tenant.subdomain).toBe(mockTenant.subdomain);
      expect(response.body.tenant.primaryColor).toBe(mockTenant.primaryColor);
      expect(response.body.tenant.secondaryColor).toBe(
        mockTenant.secondaryColor
      );
    });

    it("should not create a tenant with existing subdomain", async () => {
      // First create a tenant
      await request(app)
        .post("/api/tenants")
        .send({
          name: "Another Tenant",
          subdomain: "duplicate",
        })
        .expect(201);

      // Try to create another tenant with the same subdomain
      const response = await request(app)
        .post("/api/tenants")
        .send({
          name: "Duplicate Tenant",
          subdomain: "duplicate",
        })
        .expect(400);

      expect(response.body.message).toBe(
        "Tenant with this subdomain already exists"
      );
    });
  });

  describe("GET /api/tenants/:subdomain", () => {
    it("should get a tenant by subdomain", async () => {
      // First create a tenant
      const createdTenant = await Tenant.create({
        name: "Fetch Tenant",
        subdomain: "fetch",
      });

      const response = await request(app).get("/api/tenants/fetch").expect(200);

      expect(response.body.tenant.id).toBe(createdTenant.id);
      expect(response.body.tenant.name).toBe("Fetch Tenant");
      expect(response.body.tenant.subdomain).toBe("fetch");
    });

    it("should return 404 for non-existent tenant", async () => {
      const response = await request(app)
        .get("/api/tenants/nonexistent")
        .expect(404);

      expect(response.body.message).toBe("Tenant not found");
    });
  });

  describe("PUT /api/tenants/:tenantId/branding", () => {
    it("should update tenant branding", async () => {
      // First create a tenant
      const tenant = await Tenant.create({
        name: "Branding Tenant",
        subdomain: "branding",
      });

      const updatedBranding = {
        logoUrl: "https://example.com/logo.png",
        primaryColor: "#0000FF",
        secondaryColor: "#FFFF00",
      };

      const response = await request(app)
        .put(`/api/tenants/${tenant.id}/branding`)
        .send(updatedBranding)
        .expect(200);

      expect(response.body.tenant.logoUrl).toBe(updatedBranding.logoUrl);
      expect(response.body.tenant.primaryColor).toBe(
        updatedBranding.primaryColor
      );
      expect(response.body.tenant.secondaryColor).toBe(
        updatedBranding.secondaryColor
      );
    });

    it("should return 404 for non-existent tenant", async () => {
      const response = await request(app)
        .put("/api/tenants/invalid-id/branding")
        .send({
          logoUrl: "https://example.com/logo.png",
        })
        .expect(400);

      expect(response.body.message).toBe("Tenant not found");
    });
  });
});
