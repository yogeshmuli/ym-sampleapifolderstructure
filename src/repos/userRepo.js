// repo factory: create operations bound to a User model instance
function createUserRepo(User) {
  if (!User) throw new Error("User model is required for repo");

  const create = async (data) => {
    const doc = new User(data);
    return doc.save();
  };

  const findAll = async (filter = {}) => {
    return User.find(filter).sort({ createdAt: -1 }).exec();
  };

  const findById = async (id) => {
    return User.findById(id).exec();
  };

  const findByEmail = async (email) => {
    return User.findOne({ email }).exec();
  };

  const updateById = async (id, update) => {
    return User.findByIdAndUpdate(id, update, { new: true }).exec();
  };

  const deleteById = async (id) => {
    return User.findByIdAndDelete(id).exec();
  };

  return {
    create,
    findAll,
    findById,
    findByEmail,
    updateById,
    deleteById,
  };
}

module.exports = createUserRepo;
