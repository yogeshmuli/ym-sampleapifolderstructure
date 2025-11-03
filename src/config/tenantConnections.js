const mongoose = require("mongoose");
const url = require("url");

// Cache of connections per tenant id
const connections = new Map();

// Build tenant-specific database name
function buildTenantDbName(tenantId) {
  return tenantId;
}

async function getTenantConnection(tenantId) {
  if (!tenantId) throw new Error("tenantId is required");

  // Return cached connection if exists
  if (connections.has(tenantId)) return connections.get(tenantId);

  // Create new database connection from the default connection
  const tenantDbName = buildTenantDbName(tenantId);
  const connection = mongoose.connection.useDb(tenantDbName, {
    useCache: true,
  });

  // Wait for connection to be ready
  if (!mongoose.connection.readyState) {
    await new Promise((resolve, reject) => {
      mongoose.connection.once("open", resolve);
      mongoose.connection.once("error", reject);
    });
  }

  // Cache and return the connection
  connections.set(tenantId, connection);
  return connection;
}

module.exports = {
  getTenantConnection,
  _connections: connections,
};
