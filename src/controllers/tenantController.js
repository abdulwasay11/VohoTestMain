const {
  createTenant,
  getTenantBySubdomain,
  updateTenantBranding,
} = require("../services/tenantService");

// Create a new tenant
const create = async (req, res) => {
  try {
    const tenant = await createTenant(req.body);
    res.status(201).json({
      message: "Tenant created successfully",
      tenant,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get tenant by subdomain
const getBySubdomain = async (req, res) => {
  try {
    const { subdomain } = req.params;
    const tenant = await getTenantBySubdomain(subdomain);

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found" });
    }

    res.json({ tenant });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update tenant branding
const updateBranding = async (req, res) => {
  try {
    const { tenantId } = req.params;
    const brandingData = req.body;

    const tenant = await updateTenantBranding(tenantId, brandingData);

    res.json({
      message: "Tenant branding updated successfully",
      tenant,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  create,
  getBySubdomain,
  updateBranding,
};
