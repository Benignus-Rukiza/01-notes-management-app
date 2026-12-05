//Centralized error-handling middleware
const errorHandler = (error, req, res, next) => {
  console.error("Application Errror.", error);

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    status: error.status || "error",
    message: error.message || "internal server error",
  });
};

module.exports = errorHandler;