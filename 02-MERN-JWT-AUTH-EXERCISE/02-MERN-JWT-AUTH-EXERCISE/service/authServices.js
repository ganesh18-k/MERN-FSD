const User = require("../model/userSchema");

const registerUser = async ({ name, email, password, age }) => {
  const user = await User.create({ name, email, password, age, role: "USER" });
  return user;
};

const findUserForLogin = async (email) =>
  User.findOne({ email: String(email).toLowerCase().trim() }).select("+password");

module.exports = { registerUser, findUserForLogin };
