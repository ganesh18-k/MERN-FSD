const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    const errors = Object.values(err.errors || {}).map((item) => item.message);
    return res.status(statusCode).json({ success: false, message, errors });
  }
  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid user id";
  } else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  } else if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired, please login again";
  } else if (statusCode === 500) {
    message = "Internal server error";
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = errorMiddleware;
