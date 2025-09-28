const Tenant = require("./Tenant");
const User = require("./User");

// Define associations
Tenant.hasMany(User, {
  foreignKey: "tenantId",
  as: "users",
});

User.belongsTo(Tenant, {
  foreignKey: "tenantId",
  as: "tenant",
});

module.exports = {
  Tenant,
  User,
};
