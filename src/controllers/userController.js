const userService = require("../services/userService");

const create = async (req, res, next) => {
  try {
    // extract needed fields from the request body
    const { name, email } = req.body || {};
    const payload = { name, email };
    const created = await userService.createUser(payload, req.models);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

const list = async (req, res, next) => {
  try {
    // extract query params (filters, pagination, etc.)
    const filters = req.query || {};
    const users = await userService.listUsers(filters, req.models);
    res.json(users);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    // extract id from route parameters
    const { id } = req.params;
    const user = await userService.getUser(id, req.models);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    // extract id and update payload
    const { id } = req.params;
    const updatePayload = req.body || {};
    const updated = await userService.updateUser(id, updatePayload, req.models);
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    // extract id from params
    const { id } = req.params;
    await userService.deleteUser(id, req.models);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  create,
  list,
  getById,
  update,
  remove,
};
