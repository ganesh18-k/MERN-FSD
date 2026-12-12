const mongoose = require("mongoose");
const User = require("../model/userSchema");

const getAllUsers = () => User.find().sort({ createdAt: -1 });
const getUserById = (id) => User.findById(id);

const updateUser = async (id, updates) => {
  const user = await User.findById(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ["name", "email", "password", "age", "role"];
  const suppliedFields = Object.keys(updates || {});
  const acceptedFields = suppliedFields.filter((field) => allowedFields.includes(field));

  if (acceptedFields.length === 0) {
    const error = new Error("No fields provided to update");
    error.statusCode = 400;
    throw error;
  }

  acceptedFields.forEach((field) => {
    user[field] = updates[field];
  });

  await user.save();
  return user;
};

const deleteUser = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user id");
    error.statusCode = 400;
    throw error;
  }
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  return user;
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
