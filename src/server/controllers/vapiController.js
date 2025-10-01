const vapiService = require("../services/vapiService");

// Make a test call
const makeTestCall = async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    const { user, tenant } = req;

    if (!phoneNumber) {
      return res.status(400).json({ message: "Phone number is required" });
    }

    // Make the call using the Vapi service
    const call = await vapiService.makeCall(user.id, tenant.id, phoneNumber);

    res.status(200).json({
      message: "Call initiated successfully",
      call,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get call statistics
const getCallStats = async (req, res) => {
  try {
    const { tenant } = req;

    // Get call statistics for the tenant
    const stats = await vapiService.getCallStats(tenant.id);

    res.status(200).json({
      message: "Call statistics retrieved successfully",
      stats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  makeTestCall,
  getCallStats,
};
