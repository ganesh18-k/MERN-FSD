const User = require("../model/userSchema");

const addUser = (data) => User.create(data);

const getAllUsers = () => User.find();

const getAUser = (id) => User.findById(id);

const updateUser = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const deleteUser = (id) => User.findByIdAndDelete(id);

module.exports = { addUser, getAllUsers, getAUser, updateUser, deleteUser };