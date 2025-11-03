const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const userService = require("../services/userService");

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

// Register a user within a tenant (tenantResolver must have run)
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "name, email and password are required" });
    }

    // createUser will hash password
    const created = await userService.createUser(
      { name, email, password },
      req.models
    );
    // don't expose password
    const obj = created.toObject ? created.toObject() : created;
    delete obj.password;
    res.status(201).json(obj);
  } catch (err) {
    next(err);
  }
};

// Login: verify credentials and return JWT containing tenant
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password)
      return res.status(400).json({ message: "email and password required" });

    const user = await userService.getUserByEmail(email, req.models);
    if (!user) return res.status(401).json({ message: "invalid credentials" });

    const ok = await bcrypt.compare(password, user.password || "");
    if (!ok) return res.status(401).json({ message: "invalid credentials" });

    const payload = {
      sub: user._id.toString(),
      email: user.email,
      tenant: req.tenant && req.tenant.id,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });

    res.json({ token });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
