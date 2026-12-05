const AppError = require("../utils/AppError");

const validateNote = (req, res, next) => {
  let { title, content } = req.body;

  // Check if fields exist
  if (title === undefined || content === undefined) {
    return next(new AppError("Title and content are required", 400));
  }

  // Check data types
  if (typeof title !== "string" || typeof content !== "string") {
    return next(new AppError("Title and content must be strings", 400));
  }

  // Remove unnecessary spaces
  title = title.trim();
  content = content.trim();

  // Update request body
  req.body.title = title;
  req.body.content = content;

  // Check empty fields
  if (title.length === 0 || content.length === 0) {
    return next(new AppError("Title and content cannot be empty", 400));
  }

  // Check minimum title length
  if (title.length < 3) {
    return next(new AppError("Title must contain at least 3 characters", 400));
  }

  // Check maximum title length
  if (title.length > 255) {
    return next(new AppError("Title cannot exceed 255 characters", 400));
  }

  // Check minimum content length
  if (content.length < 5) {
    return next(
      new AppError("Content must contain at least 5 characters", 400),
    );
  }

  // Check maximum content length
  if (content.length > 10000) {
    return next(new AppError("Content cannot exceed 10,000 characters", 400));
  }

  next();
};

module.exports = validateNote;
