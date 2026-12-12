const jwt = require("jsonwebtoken");
const { registerUser, findUserForLogin } = require("../service/authServices");
const { generateToken, getTokenMaxAge } = require("../utils/generateToken");

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: getTokenMaxAge(),
  path: "/"
});

const publicUser = (user) => {
  const data = user.toObject ? user.toObject() : { ...user };
  delete data.password;
  return data;
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, age } = req.body || {};
    const user = await registerUser({ name, email, password, age });
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: publicUser(user)
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const user = await findUserForLogin(email);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found with this email" });
    }
    const passwordMatches = await user.comparePassword(password);
    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: "Incorrect password" });
    }

    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions());
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: publicUser(user)
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  const options = cookieOptions();
  delete options.maxAge;
  res.clearCookie("token", options);
  res.status(200).json({ success: true, message: "Logged out successfully" });
};

const me = (req, res) => {
  res.status(200).json({ success: true, data: publicUser(req.user) });
};

module.exports = { register, login, logout, me };
