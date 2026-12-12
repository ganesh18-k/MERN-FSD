const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

const protect = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.token;
    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized, please login" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({ success: false, message: "Token expired, please login again" });
      }
      return res.status(401).json({ success: false, message: "Invalid token" });
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: "User no longer exists" });
    }
    req.user = user;
    next();
  } catch (error) { next(error); }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Access denied: ADMIN role required" });
  }
  next();
};

const ownProfileOrAdmin = (req, res, next) => {
  const ownsProfile = req.user && req.user._id.toString() === String(req.params.id);
  if (!ownsProfile && (!req.user || req.user.role !== "ADMIN")) {
    return res.status(403).json({
      success: false,
      message: "Access denied: you can only access your own profile"
    });
  }
  next();
};

const userCannotChangeRole = (req, res, next) => {
  if (req.user && req.user.role !== "ADMIN" && Object.prototype.hasOwnProperty.call(req.body || {}, "role")) {
    return res.status(403).json({ success: false, message: "Only ADMIN can change a role" });
  }
  next();
};

module.exports = { protect, authorizeRoles, ownProfileOrAdmin, userCannotChangeRole };
