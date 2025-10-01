const express = require("express");
const {
  getAdminDashboard,
  getUserDashboard,
} = require("../controllers/dashboardController");
const { protect, authorizeAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Admin dashboard
router.get("/admin", authorizeAdmin, getAdminDashboard);

// User dashboard
router.get("/user", getUserDashboard);

module.exports = router;
