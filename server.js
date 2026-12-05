
const express = require("express");
const db = require("./config/db");

// Import routes
const notesRoutes = require("./routes/notesRoutes");

// Import error handler
const errorHandler = require("./middleware/errorHandler");

// Create Express application
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to receive JSON data
app.use(express.json());

// Serve frontend files
app.use(express.static("public"));

// Connect notes routes
app.use("/api/notes", notesRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Notes Management App!");
});

// Centralized error handling
app.use(errorHandler);

// Start server after database connection succeeds
async function startServer() {
  try {
    const connection = await db.getConnection();

    connection.release();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
