const express = require("express");
const {
  getTenantLogs,
  getUserLogs,
} = require("../controllers/auditController");
const { protect, authorizeAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Get tenant audit logs (admin only)
router.get("/tenant", authorizeAdmin, getTenantLogs);

// Get user audit logs
router.get("/user", getUserLogs);

module.exports = router;
