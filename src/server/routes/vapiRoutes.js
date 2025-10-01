const express = require("express");
const { makeTestCall, getCallStats } = require("../controllers/vapiController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Make a test call
router.post("/call", makeTestCall);

// Get call statistics
router.get("/stats", getCallStats);

module.exports = router;
