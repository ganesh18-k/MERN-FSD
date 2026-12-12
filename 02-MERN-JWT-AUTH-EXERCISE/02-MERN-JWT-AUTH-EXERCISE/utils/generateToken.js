const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing. Add a strong secret to your .env file.");
  }
  return jwt.sign({ id: userId.toString() }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });
};

const getTokenMaxAge = () => {
  const value = process.env.JWT_EXPIRES_IN || "1d";
  const match = /^([1-9]\d*)(s|m|h|d)$/.exec(value);
  if (!match) throw new Error("JWT_EXPIRES_IN must use a value such as 10s, 15m, 1h or 1d");
  const amount = Number(match[1]);
  const multiplier = { s: 1000, m: 60000, h: 3600000, d: 86400000 }[match[2]];
  return amount * multiplier;
};

module.exports = { generateToken, getTokenMaxAge };
