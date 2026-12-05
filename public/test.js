// =============================================
// Function to retrieve and display notes
const getAllNotes = async () => {
  try {
    const response = await fetch("/api/notes");

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    // Clear the previous notes in html elements
    notesList.innerHTML = "";

    // Check whether there are any notes
    if (result.data.length === 0) {
      notesList.textContent = "No notes available. Create your first note!";

      return;
    }

    // Loop through all notes
    result.data.forEach((note) => {
      // Create a container for each note
      const noteElement = document.createElement("div");

      // Add a CSS class
      noteElement.classList.add("note-card");

      // Add note information
      const title = document.createElement("h3");
      title.textContent = note.title;

      const content = document.createElement("p");
      content.textContent = note.content;

      // Create Edit button
      const editButton = document.createElement("button");
      editButton.textContent = "Edit";
      editButton.classList.add("edit-btn");

      // Create Delete button
      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.classList.add("delete-btn");

      editButton.addEventListener("click", () => {
        // Remember the ID of the selected note
        editingNoteId = note.id;

        // Load the selected note into the form
        document.getElementById("title").value = note.title;

        document.getElementById("content").value = note.content;

        //   Change button text
        submitButton.textContent = "Update Note";
      });

      deleteButton.addEventListener("click", async () => {
        // Ask the user to confirm deletion
        const confirmDelete = confirm(
          "Are you sure you want to delete this note?",
        );

        // Stop if the user cancels
        if (!confirmDelete) {
          return;
        }

        try {
          // Send DELETE request to the backend
          const response = await fetch(`/api/notes/${note.id}`, {
            method: "DELETE",
          });

          // Convert backend response into JavaScript object
          const result = await response.json();

          // Check for errors
          if (!response.ok) {
            throw new Error(result.message);
          }

          // Refresh the notes displayed on the webpage
          await getAllNotes();

          alert("Note deleted successfully!");
        } catch (error) {
          console.error("Error deleting note:", error.message);

          alert(error.message);
        }
      });

      // Add the Edit button to the note card
      noteElement.appendChild(title);
      noteElement.appendChild(content);
      noteElement.appendChild(editButton);
      noteElement.appendChild(deleteButton);

      // Display the note on the webpage
      notesList.appendChild(noteElement);
    });
  } catch (error) {
    console.error("Error retrieving notes:", error.message);
    notesList.textContent = "Unable to load notes. Please try again.";
  }
};

// Call the function
getAllNotes();
