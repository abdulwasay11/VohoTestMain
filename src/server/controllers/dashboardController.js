const User = require("../models/User");
const vapiService = require("../services/vapiService");

// Get admin dashboard data
const getAdminDashboard = async (req, res) => {
  try {
    const { tenant } = req;

    // Get tenant users count
    const usersCount = await User.count({
      where: { tenantId: tenant.id },
    });

    // Get call statistics
    const callStats = await vapiService.getCallStats(tenant.id);

    res.status(200).json({
      usersCount,
      callStats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user dashboard data
const getUserDashboard = async (req, res) => {
  try {
    const { user, tenant } = req;

    // Get user's call statistics
    const userCalls = await vapiService.getTenantCalls(tenant.id);
    const userCallStats = {
      totalCalls: userCalls.length,
      recentCalls: userCalls.slice(-3), // Last 3 calls
    };

    res.status(200).json({
      userCallStats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAdminDashboard,
  getUserDashboard,
};
