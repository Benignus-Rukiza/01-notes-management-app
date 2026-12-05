const express = require("express");
const db = require("./config/db");

// import the routes
const notesRoutes = require("./routes/notesRoutes");

// import the errorHandler
const errorHandler = require("./middleware/errorHandler");

// custom error inclusion
const AppError = require("./utils/AppError");

const app = express();
const PORT = 3000;

// Middleware to receive JSON data
app.use(express.json());

// connecting the front end
// this tells express to server files from the public folder
app.use(express.static("public"));

// Connect notes routes
app.use("/api/notes", notesRoutes);

// centralized error handling
app.use(errorHandler);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Notes Management App!");
});

// Start server only after database connection succeeds
async function startServer() {
  try {
    const connection = await db.getConnection();

    connection.release();

    app.listen(PORT, () => {});
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
