const auditService = require("../services/auditService");

// Get audit logs for a tenant
const getTenantLogs = async (req, res) => {
  try {
    const { tenant } = req;

    // Get logs for this tenant
    const logs = auditService.getTenantLogs(tenant.id);

    res.status(200).json({
      message: "Audit logs retrieved successfully",
      logs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get audit logs for a user
const getUserLogs = async (req, res) => {
  try {
    const { user } = req;

    // Get logs for this user
    const logs = auditService.getUserLogs(user.id);

    res.status(200).json({
      message: "User audit logs retrieved successfully",
      logs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTenantLogs,
  getUserLogs,
};
