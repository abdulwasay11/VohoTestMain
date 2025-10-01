const express = require("express");
const {
  create,
  getBySubdomain,
  updateBranding,
} = require("../controllers/tenantController");

const router = express.Router();

// Create tenant route
router.post("/", create);

// Get tenant by subdomain
router.get("/:subdomain", getBySubdomain);

// Update tenant branding
router.put("/:tenantId/branding", updateBranding);

module.exports = router;
