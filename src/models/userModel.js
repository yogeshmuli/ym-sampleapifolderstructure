const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  },
  // hashed password for authentication
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Export a factory that returns a User model bound to a specific connection.
function getModelForConnection(connection) {
  if (!connection) {
    // fallback to default mongoose connection
    return mongoose.models.User || mongoose.model("User", userSchema);
  }

  // If model already exists on this connection, return it
  return connection.models.User || connection.model("User", userSchema);
}

module.exports = {
  getModelForConnection,
};
