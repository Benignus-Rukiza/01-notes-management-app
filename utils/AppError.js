// custom errors creatation because not every error is of one type
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    // this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    if (statusCode >= 400 && statusCode < 500) {
      this.status = "fail";
    } else {
      this.status = "error";
    }

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
