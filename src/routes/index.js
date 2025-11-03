const express = require("express");
const router = express.Router();
const userRoutes = require("./userRoutes");

router.get("/", (req, res) =>
  res.json({ status: "ok", timestamp: new Date() })
);

router.use("/api/users", userRoutes);

module.exports = router;
