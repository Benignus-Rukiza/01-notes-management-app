const AppError = require("../utils/AppError");
const validateNoteID = (req, res, next) => {
    const { id } = req.params;

    // convert ID into a number 
    const noteId = Number(id);

    // Check whether ID is a positive integer 
    if (!Number.isInteger(noteId) || noteId <= 0) {
        return next(new AppError("Invalid note ID", 400));
    }

    next();
}

module.exports = validateNoteID;