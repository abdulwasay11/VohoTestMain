const auditService = require("./auditService");

// Mock Vapi service for voice/AI API integration
class VapiService {
  constructor() {
    this.calls = [];
  }

  // Simulate making a voice call
  async makeCall(userId, tenantId, phoneNumber) {
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Create mock call record
      const call = {
        id: `call_${Date.now()}`,
        userId,
        tenantId,
        phoneNumber,
        status: "completed",
        duration: Math.floor(Math.random() * 600) + 60, // Random duration between 1-10 minutes
        timestamp: new Date(),
        transcript: "This is a mock transcript of the conversation.",
        recordingUrl: `https://mock-vapi.com/recording/${Date.now()}`,
      };

      // Store call
      this.calls.push(call);

      // Log the call event
      auditService.logEvent("CALL_MADE", userId, tenantId, {
        callId: call.id,
        phoneNumber,
        duration: call.duration,
      });

      return call;
    } catch (error) {
      throw new Error(`Failed to make call: ${error.message}`);
    }
  }

  // Get calls for a tenant
  async getTenantCalls(tenantId) {
    return this.calls.filter((call) => call.tenantId === tenantId);
  }

  // Get call statistics
  async getCallStats(tenantId) {
    const tenantCalls = await this.getTenantCalls(tenantId);

    return {
      totalCalls: tenantCalls.length,
      averageDuration:
        tenantCalls.reduce((sum, call) => sum + call.duration, 0) /
        (tenantCalls.length || 1),
      recentCalls: tenantCalls.slice(-5), // Last 5 calls
    };
  }
}

// Export singleton instance
module.exports = new VapiService();
