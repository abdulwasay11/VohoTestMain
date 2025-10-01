const Tenant = require("../models/Tenant");

const createTenant = async (tenantData) => {
  try {
    // Check if tenant with this subdomain already exists
    const existingTenant = await Tenant.findOne({
      subdomain: tenantData.subdomain,
    });

    if (existingTenant) {
      throw new Error("Tenant with this subdomain already exists");
    }

    // Create tenant
    const tenant = new Tenant(tenantData);
    await tenant.save();
    return tenant;
  } catch (error) {
    throw new Error(error.message);
  }
};

const getTenantBySubdomain = async (subdomain) => {
  try {
    const tenant = await Tenant.findOne({
      subdomain: subdomain,
      isActive: true,
    });
    return tenant;
  } catch (error) {
    throw new Error(error.message);
  }
};

const updateTenantBranding = async (tenantId, brandingData) => {
  try {
    const tenant = await Tenant.findById(tenantId);
    if (!tenant) {
      throw new Error("Tenant not found");
    }

    // Update branding fields
    tenant.logoUrl = brandingData.logoUrl;
    tenant.primaryColor = brandingData.primaryColor;
    tenant.secondaryColor = brandingData.secondaryColor;

    const updatedTenant = await tenant.save();
    return updatedTenant;
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = {
  createTenant,
  getTenantBySubdomain,
  updateTenantBranding,
};
