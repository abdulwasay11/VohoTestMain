// Simple in-memory audit log (in production, this would be stored in a database)
class AuditService {
  constructor() {
    this.logs = [];
  }

  // Log an event
  logEvent(eventType, userId, tenantId, details = {}) {
    const logEntry = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      eventType,
      userId: userId || null,
      tenantId: tenantId || null,
      details,
      timestamp: new Date(),
    };

    this.logs.push(logEntry);
    console.log(`AUDIT: ${JSON.stringify(logEntry)}`);

    // Keep only the last 1000 logs to prevent memory issues
    if (this.logs.length > 1000) {
      this.logs = this.logs.slice(-1000);
    }

    return logEntry;
  }

  // Get logs for a tenant
  getTenantLogs(tenantId) {
    return this.logs.filter((log) => log.tenantId === tenantId);
  }

  // Get logs for a user
  getUserLogs(userId) {
    return this.logs.filter((log) => log.userId === userId);
  }

  // Get all logs
  getAllLogs() {
    return this.logs;
  }
}

// Export singleton instance
module.exports = new AuditService();
