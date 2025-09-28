const Tenant = require("../models/Tenant");

const createTenant = async (tenantData) => {
  try {
    // Check if tenant with this subdomain already exists
    const existingTenant = await Tenant.findOne({
      where: { subdomain: tenantData.subdomain },
    });

    if (existingTenant) {
      throw new Error("Tenant with this subdomain already exists");
    }

    // Create tenant
    const tenant = await Tenant.create(tenantData);
    return tenant;
  } catch (error) {
    throw new Error(error.message);
  }
};

const getTenantBySubdomain = async (subdomain) => {
  try {
    const tenant = await Tenant.findOne({
      where: { subdomain, isActive: true },
    });
    return tenant;
  } catch (error) {
    throw new Error(error.message);
  }
};

const updateTenantBranding = async (tenantId, brandingData) => {
  try {
    const tenant = await Tenant.findByPk(tenantId);
    if (!tenant) {
      throw new Error("Tenant not found");
    }

    // Update branding fields
    const updatedTenant = await tenant.update({
      logoUrl: brandingData.logoUrl,
      primaryColor: brandingData.primaryColor,
      secondaryColor: brandingData.secondaryColor,
    });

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
