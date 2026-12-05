const db = require("../config/db");
const AppError = require("../utils/AppError");



const getAllNotes = async (req, res, next) => {
  try {
    // Get pagination parameters
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    // Get search keyword
    const search = (req.query.search || "").trim();

    // Get sorting direction
    const sort = req.query.sort || "newest";

    // Validate pagination parameters
    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit."
      });
    }

    // Validate sorting option
    if (!["newest", "oldest"].includes(sort)) {
      return res.status(400).json({
        success: false,
        message: "Invalid sorting option."
      });
    }

    // Determine SQL sorting direction
    const sortDirection = sort === "newest" ? "DESC" : "ASC";

    // Calculate offset
    const offset = (page - 1) * limit;

    // Prepare search pattern
    const searchPattern = `%${search}%`;

    // Retrieve matching notes with sorting and pagination
    const [notes] = await db.query(
      `SELECT * FROM notes
       WHERE title LIKE ? OR content LIKE ?
       ORDER BY updated_at ${sortDirection}
       LIMIT ? OFFSET ?`,
      [searchPattern, searchPattern, limit, offset]
    );

    // Count all matching notes
    const [countResult] = await db.query(
      `SELECT COUNT(*) AS total
       FROM notes
       WHERE title LIKE ? OR content LIKE ?`,
      [searchPattern, searchPattern]
    );

    const totalNotes = countResult[0].total;
    const totalPages = Math.ceil(totalNotes / limit);

    res.status(200).json({
      success: true,
      message: "Notes retrieved successfully",
      data: notes,
      pagination: {
        currentPage: page,
        limit: limit,
        totalNotes: totalNotes,
        totalPages: totalPages
      }
    });

  } catch (error) {
    next(error);
  }
};


// Get one note by ID
const getNoteById = async (req, res, next) => {
  try {
    //Get the ID from the URL
    const { id } = req.params;

    // Find the note in the database
    const [notes] = await db.query("SELECT*FROM notes WHERE id = ?", [id]);

    //   check whether the note exists
    if (notes.length === 0) {
      throw new AppError("Note not found", 404);
    }

    //   Send the note to the client
    res.status(200).json({
      success: true,
      message: "Note retrieved successfully",
      data: notes[0],
    });
  } catch (error) {
    next(error);
  }
};

// create a new note
const createNote = async (req, res, next) => {
  try {
    // Get data from the request body
    const { title, content } = req.body;

    // SQL query
    const sql = `INSERT INTO notes (title,content) VALUES (?,?)`;

    // execute query
    const [notes] = await db.query(sql, [title, content]);

    // send response
    res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: {
        id: notes.insertId,
        title,
        content,
      },
    });
  } catch (error) {
    next(error);
  }
};

// put data
const updateNote = async (req, res, next) => {
  try {
    // get the data to update
    const { id } = req.params;
    const { title, content } = req.body;

    // check whether they exist or not
    const [existingNote] = await db.query("SELECT*FROM notes WHERE id = ?", [
      id,
    ]);

    if (existingNote.length === 0) {
      throw new AppError("Note not found", 404);
    }

    //   Update the note
    const sql = `UPDATE notes SET title = ? , content = ? WHERE id = ?`;

    await db.query(sql, [title, content, id]);

    res.status(200).json({
      success: true,
      message: "Note updated successfully",
      data: {
        id,
        title,
        content,
      },
    });
  } catch (error) {
    next(error);
  }
};

// delete data
const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    // sql qeir
    const sql = "DELETE FROM notes WHERE id = ?";
    // execute query
    const [notes] = await db.query(sql, [id]);

    //   check whether a note was deleted
    if (notes.affectedRows === 0) {
      throw new AppError("Note not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Export the controller function
module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
