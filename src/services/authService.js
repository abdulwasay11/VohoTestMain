const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Tenant = require("../models/Tenant");
const auditService = require("./auditService");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
    },
    process.env.JWT_SECRET || "fallback_secret_key",
    { expiresIn: "24h" }
  );
};

const registerUser = async (userData, tenantId) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({
      where: { email: userData.email },
    });

    if (existingUser) {
      throw new Error("User already exists with this email");
    }

    // Create user with tenant association
    const user = await User.create({
      ...userData,
      tenantId,
    });

    // Log registration event
    auditService.logEvent("USER_REGISTERED", user.id, tenantId, {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });

    // Generate token
    const token = generateToken(user);

    return { user, token };
  } catch (error) {
    throw new Error(error.message);
  }
};

const loginUser = async (email, password) => {
  try {
    // Find user by email
    const user = await User.findOne({
      where: { email },
      include: [
        {
          model: Tenant,
          as: "tenant",
        },
      ],
    });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    // Log login event
    auditService.logEvent("USER_LOGGED_IN", user.id, user.tenantId, {
      email: user.email,
    });

    // Generate token
    const token = generateToken(user);

    return { user, token };
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = {
  registerUser,
  loginUser,
  generateToken,
};
