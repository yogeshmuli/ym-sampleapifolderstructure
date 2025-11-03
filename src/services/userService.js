const createUserRepo = require("../repos/userRepo");
const bcrypt = require("bcryptjs");

// All service functions now accept models parameter (object with User model)
function ensureRepo(models) {
  if (!models || !models.User) throw new Error("models.User is required");
  return createUserRepo(models.User);
}

const createUser = async (payload, models) => {
  const repo = ensureRepo(models);
  // prevent duplicate emails
  const existing = await repo.findByEmail(payload.email);
  if (existing) {
    const err = new Error("Email already in use");
    err.status = 400;
    throw err;
  }
  // hash password before saving
  const toSave = { ...payload };
  if (toSave.password) {
    toSave.password = await bcrypt.hash(toSave.password, 10);
  }
  return repo.create(toSave);
};

const listUsers = async (filters = {}, models) => {
  const repo = ensureRepo(models);
  return repo.findAll(filters);
};

const getUser = async (id, models) => {
  const repo = ensureRepo(models);
  const user = await repo.findById(id);
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return user;
};

// helper to get user by email
const getUserByEmail = async (email, models) => {
  const repo = ensureRepo(models);
  return repo.findByEmail(email);
};

const updateUser = async (id, update, models) => {
  const repo = ensureRepo(models);
  const toUpdate = { ...update };
  if (toUpdate.password) {
    toUpdate.password = await bcrypt.hash(toUpdate.password, 10);
  }
  const user = await repo.updateById(id, toUpdate);
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return user;
};

const deleteUser = async (id, models) => {
  const repo = ensureRepo(models);
  const user = await repo.deleteById(id);
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return user;
};

module.exports = {
  createUser,
  listUsers,
  getUser,
  updateUser,
  deleteUser,
};
