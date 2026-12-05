const express = require("express");
const router = express.Router();

// import validation middleware
const validateNote = require("../middleware/validateNote");
const validateNoteID = require("../middleware/validateNoteID");

// Import the controllers
const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require("../controllers/controller");

// getAllNotes
router.get("/", getAllNotes);
// getNoteById
router.get("/:id", validateNoteID, getNoteById);
// createNote
router.post("/", validateNote, createNote);
// updateNote
router.put("/:id", validateNoteID, validateNote, updateNote);
// deleteNote
router.delete("/:id", validateNoteID, deleteNote);

// Export router
module.exports = router;
