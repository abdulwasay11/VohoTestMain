const { registerUser, loginUser } = require("../services/authService");
const Tenant = require("../models/Tenant");

// Register a new user
const register = async (req, res) => {
  try {
    const { email, password, firstName, lastName, subdomain } = req.body;

    // Find tenant by subdomain
    const tenant = await Tenant.findOne({ subdomain: subdomain });

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found" });
    }

    // Register user
    const { user, token } = await registerUser(
      { email, password, firstName, lastName },
      tenant.id
    );

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tenantId: user.tenantId.toString(),
      },
      token,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Login user
    const { user, token } = await loginUser(email, password);

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tenantId: user.tenantId.toString(),
      },
      token,
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
};
