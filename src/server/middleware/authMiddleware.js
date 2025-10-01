const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Tenant = require("../models/Tenant");

// Protect routes middleware
const protect = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      return res
        .status(401)
        .json({ message: "Access denied. No token provided." });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback_secret_key"
    );

    // Get user from token
    const user = await User.findById(decoded.id).populate("tenantId");

    if (user) {
      // Get tenant from user
      const tenant = await Tenant.findById(user.tenantId);
      user.tenant = tenant;
    }

    if (!user) {
      return res
        .status(401)
        .json({ message: "Invalid token. User not found." });
    }

    // Attach user and tenant to request object
    req.user = user;
    req.tenant = user.tenant;

    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token." });
  }
};

// Admin authorization middleware
const authorizeAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Admins only." });
  }
};

module.exports = {
  protect,
  authorizeAdmin,
};
