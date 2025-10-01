const Tenant = require("../models/Tenant");

// Extract tenant from subdomain
const extractTenantFromSubdomain = async (req, res, next) => {
  try {
    // Extract subdomain from hostname
    const host = req.get("host");
    const subdomain = host.split(".")[0];

    // Skip for localhost or www
    if (subdomain === "localhost" || subdomain === "www") {
      return next();
    }

    // Find tenant by subdomain
    const tenant = await Tenant.findOne({
      subdomain: subdomain,
      isActive: true,
    });

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found" });
    }

    req.tenant = tenant;
    next();
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { extractTenantFromSubdomain };
