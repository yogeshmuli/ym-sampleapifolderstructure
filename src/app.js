const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const routes = require("./routes");
const tenantResolver = require("./middleware/tenantResolver");

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

// mount tenant resolver for API routes and auth routes
app.use("/api", tenantResolver);
app.use("/auth", tenantResolver);

// auth routes
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

// mount routes after tenant resolution
app.use("/", routes);

// 404
app.use((req, res, next) => {
  res.status(404).json({ message: "Not Found" });
});

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal Server Error" });
});

module.exports = app;
