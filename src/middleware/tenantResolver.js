const tenantConnections = require("../config/tenantConnections");
const createUserModel = require("../models/userModel").getModelForConnection;
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

// Middleware: resolve tenant from JWT (if present) or header/query and attach connection and models to req
module.exports = async function tenantResolver(req, res, next) {
  try {
    let tenantId;

    // 1) Try extract tenant from Authorization Bearer token
    const auth = req.headers.authorization || req.headers.Authorization;
    if (auth && auth.startsWith("Bearer ")) {
      const token = auth.split(" ")[1];
      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        if (decoded && decoded.tenant) {
          tenantId = decoded.tenant;
          // attach user info if present
          req.user = { id: decoded.sub, email: decoded.email };
        }
      } catch (err) {
        // token invalid -> reject
        return res.status(401).json({ message: "Invalid token" });
      }
    }

    // 2) fallback to explicit header/query
    if (!tenantId) {
      tenantId =
        req.headers["x-tenant-id"] || req.query.tenant || req.headers["tenant"];
    }

    if (!tenantId) {
      return res
        .status(400)
        .json({ message: "Missing tenant id (x-tenant-id header or token)" });
    }

    const conn = await tenantConnections.getTenantConnection(tenantId);

    // attach models created from the tenant connection
    const User = createUserModel(conn);

    req.tenant = { id: tenantId };
    req.db = conn;
    req.models = { User };

    next();
  } catch (err) {
    next(err);
  }
};
