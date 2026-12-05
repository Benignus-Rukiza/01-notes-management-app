// =======================================================
// 1. DEFINING VARIABLES AND CONSTANTS
// =======================================================

const notesList = document.getElementById("notesList");
const pagination = document.getElementById("pagination");
const notesCount = document.getElementById("notesCount");

const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const contentCounter = document.getElementById("contentCounter");

const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const cancelEditBtn = document.getElementById("cancelEditBtn");
const createNoteForm = document.getElementById("createNoteForm");

const submitButton = document.querySelector(
  "#createNoteForm button[type='submit']",
);

const notification = document.getElementById("notification");
const notificationMessage = document.getElementById("notificationMessage");
const closeNotification = document.getElementById("closeNotification");

// Pagination variables
let currentPage = 1;
let notesPerPage = 10;
let totalPages = 1;

// Store the ID of the note currently being edited
let editingNoteId = null;

// Store notification timer
let notificationTimer;
let searchTimer;

// =======================================================
// 2. LIVE CHARACTER COUNTER
// =======================================================

function updateContentCounter() {
  const currentLength = contentInput.value.length;

  contentCounter.textContent = `${currentLength.toLocaleString()} / 10,000 characters`;

  if (currentLength >= 9000) {
    contentCounter.style.color = "#dc2626";
  } else {
    contentCounter.style.color = "#64748b";
  }
}

// =======================================================
// 3. NOTIFICATION FUNCTIONALITY
// =======================================================

const showNotification = (message, type) => {
  clearTimeout(notificationTimer);

  notificationMessage.textContent = message;
  notification.className = "notification " + type;
  notification.style.display = "flex";

  notificationTimer = setTimeout(() => {
    notification.style.display = "none";
  }, 3000);
};

// Close notification manually
closeNotification.addEventListener("click", () => {
  clearTimeout(notificationTimer);
  notification.style.display = "none";
});

// =======================================================
// 4. FORM VALIDATION
// =======================================================

const validateForm = () => {
  let isValid = true;

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  // Clear previous error messages
  titleError.textContent = "";
  contentError.textContent = "";

  // Validate title
  if (title.length === 0) {
    titleError.textContent = "Title is required.";
    isValid = false;
  } else if (title.length < 3) {
    titleError.textContent = "Title must contain at least 3 characters.";
    isValid = false;
  } else if (title.length > 255) {
    titleError.textContent = "Title cannot exceed 255 characters.";
    isValid = false;
  }

  // Validate content
  if (content.length === 0) {
    contentError.textContent = "Note content is required.";
    isValid = false;
  } else if (content.length < 5) {
    contentError.textContent = "Content must contain at least 5 characters.";
    isValid = false;
  } else if (content.length > 10000) {
    contentError.textContent = "Content cannot exceed 10,000 characters.";
    isValid = false;
  }

  return isValid;
};

// Clear validation errors
const clearValidationErrors = () => {
  titleError.textContent = "";
  contentError.textContent = "";
};

// =======================================================
// 5. AUTOMATIC FORM VALIDATION
// =======================================================

// Real-time validation for title
titleInput.addEventListener("input", () => {
  const title = titleInput.value.trim();

  if (title.length === 0) {
    titleError.textContent = "Title is required.";
  } else if (title.length < 3) {
    titleError.textContent = "Title must contain at least 3 characters.";
  } else if (title.length > 255) {
    titleError.textContent = "Title cannot exceed 255 characters.";
  } else {
    titleError.textContent = "";
  }
});

// Real-time validation and character counter for content
contentInput.addEventListener("input", () => {
  const content = contentInput.value.trim();

  // Update live character counter
  updateContentCounter();

  // Validate content
  if (content.length === 0) {
    contentError.textContent = "Note content is required.";
  } else if (content.length < 5) {
    contentError.textContent = "Content must contain at least 5 characters.";
  } else if (content.length > 10000) {
    contentError.textContent = "Content cannot exceed 10,000 characters.";
  } else {
    contentError.textContent = "";
  }
});

// =======================================================
// 6. RETRIEVE AND DISPLAY NOTES
// =======================================================

const getAllNotes = async () => {
  try {
    // Get search keyword
    const searchTerm = searchInput.value.trim();

    // Get selected sorting option
    const selectedSort = sortSelect.value;

    // Send request to backend
    const response = await fetch(
      `/api/notes?search=${encodeURIComponent(searchTerm)}&sort=${selectedSort}&page=${currentPage}&limit=${notesPerPage}`,
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    // Get pagination information from backend
    totalPages = result.pagination.totalPages;

    // Reset page if no records remain
    if (totalPages === 0) {
      currentPage = 1;
    }

    // Return to the last available page if current page no longer exists
    if (totalPages > 0 && currentPage > totalPages) {
      currentPage = totalPages;
      return getAllNotes();
    }

    // Clear previous notes and pagination
    notesList.innerHTML = "";
    pagination.innerHTML = "";

    // Get total matching notes
    const totalNotes = result.pagination.totalNotes;

    notesCount.textContent = `${totalNotes} ${totalNotes === 1 ? "note" : "notes"} found`;

    // Handle empty results
    if (result.data.length === 0) {
      notesList.textContent = searchTerm
        ? "No matching notes found."
        : "No notes available. Create your first note!";

      return;
    }

    // Backend already handles sorting.
    // Display notes in the order received.
    result.data.forEach((note) => {
      // Create a container for each note
      const noteElement = document.createElement("div");
      noteElement.classList.add("note-card");

      // Add note title
      const title = document.createElement("h3");
      title.textContent = note.title;

      // Add note content
      const content = document.createElement("p");
      content.textContent = note.content;

      // Display creation date
      const createdAt = document.createElement("small");

      createdAt.textContent = `Created: ${new Date(
        note.created_at,
      ).toLocaleString()}`;

      // Display last updated date
      const updatedAt = document.createElement("small");

      updatedAt.textContent = `Last updated: ${new Date(
        note.updated_at,
      ).toLocaleString()}`;

      // Create Edit button
      const editButton = document.createElement("button");

      editButton.textContent = "Edit";
      editButton.classList.add("edit-btn");

      // Create Delete button
      const deleteButton = document.createElement("button");

      deleteButton.textContent = "Delete";
      deleteButton.classList.add("delete-btn");

      // =================================================
      // EDIT FUNCTIONALITY
      // =================================================

      editButton.addEventListener("click", () => {
        // Remember selected note ID
        editingNoteId = note.id;

        // Load selected note into the form
        titleInput.value = note.title;
        contentInput.value = note.content;

        // Update character counter for the loaded note
        updateContentCounter();

        // Clear previous validation errors
        clearValidationErrors();

        // Change submit button text
        submitButton.textContent = "Update Note";

        // Bring form into view
        createNoteForm.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      });

      // =================================================
      // DELETE FUNCTIONALITY
      // =================================================

      deleteButton.addEventListener("click", async () => {
        const confirmDelete = confirm(
          "Are you sure you want to delete this note? This action cannot be undone.",
        );

        if (!confirmDelete) {
          return;
        }

        try {
          const response = await fetch(`/api/notes/${note.id}`, {
            method: "DELETE",
          });

          const result = await response.json();

          if (!response.ok) {
            throw new Error(result.message);
          }

          // Refresh notes
          await getAllNotes();

          showNotification("Note deleted successfully!", "success");
        } catch (error) {
          console.error("Error deleting note:", error.message);

          showNotification(error.message, "error");
        }
      });

      // Create button container
      const noteActions = document.createElement("div");

      noteActions.classList.add("note-actions");

      noteActions.appendChild(editButton);
      noteActions.appendChild(deleteButton);

      // Add elements to note card
      noteElement.appendChild(title);
      noteElement.appendChild(content);
      noteElement.appendChild(noteActions);
      noteElement.appendChild(createdAt);
      noteElement.appendChild(document.createElement("br"));
      noteElement.appendChild(updatedAt);

      // Display note
      notesList.appendChild(noteElement);
    });

    // Generate pagination buttons
    renderPagination();
  } catch (error) {
    console.error("Error fetching notes:", error);

    notesList.innerHTML = `
    <p class="error-message">
      Unable to load notes. Please check your connection and try again.
    </p>
  `;

    notesCount.textContent = "Unable to retrieve notes";

    showNotification("Failed to load notes. Please try again.", "error");
  }
};

// =======================================================
// 7. GENERATE PAGINATION BUTTONS
// =======================================================

const renderPagination = () => {
  // Clear existing pagination buttons
  pagination.innerHTML = "";

  // Don't display pagination if there is only one page
  if (totalPages <= 1) {
    return;
  }

  // Previous button
  const previousButton = document.createElement("button");

  previousButton.textContent = "Previous";
  previousButton.disabled = currentPage === 1;

  previousButton.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      getAllNotes();
    }
  });

  pagination.appendChild(previousButton);

  // Numbered page buttons
  for (let page = 1; page <= totalPages; page++) {
    const pageButton = document.createElement("button");

    pageButton.textContent = page;

    if (page === currentPage) {
      pageButton.classList.add("active");
    }

    pageButton.addEventListener("click", () => {
      currentPage = page;
      getAllNotes();
    });

    pagination.appendChild(pageButton);
  }

  // Next button
  const nextButton = document.createElement("button");

  nextButton.textContent = "Next";
  nextButton.disabled = currentPage === totalPages;

  nextButton.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      getAllNotes();
    }
  });

  pagination.appendChild(nextButton);
};

// =======================================================
// 8. CREATE AND UPDATE NOTES
// =======================================================

createNoteForm.addEventListener("submit", async (event) => {
  // Prevent browser from refreshing the page
  event.preventDefault();

  // Validate form before sending request
  if (!validateForm()) {
    return;
  }

  // Prevent duplicate submissions
  submitButton.disabled = true;

  submitButton.textContent =
    editingNoteId !== null ? "Updating..." : "Saving...";

  try {
    // Get values entered by the user
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    const successMessage =
      editingNoteId !== null
        ? "Note updated successfully!"
        : "Note created successfully!";

    // Default request details for creating a note
    let url = "/api/notes";
    let method = "POST";

    // Check whether we are editing an existing note
    if (editingNoteId !== null) {
      url = `/api/notes/${editingNoteId}`;
      method = "PUT";
    }

    // Send request to backend
    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
      }),
    });

    // Convert backend response into JavaScript object
    const result = await response.json();

    // Check for errors
    if (!response.ok) {
      throw new Error(result.message);
    }

    // Reset form fields
    createNoteForm.reset();

    // Reset character counter
    updateContentCounter();

    // Clear validation errors
    clearValidationErrors();

    // Stop editing
    editingNoteId = null;

    // Restore original button text
    submitButton.textContent = "Save Note";

    // Return to first page after creating or updating
    currentPage = 1;

    // Refresh notes
    await getAllNotes();

    showNotification(successMessage, "success");
  } catch (error) {
    console.error("Error saving note:", error.message);

    showNotification(error.message, "error");
  } finally {
    // Always enable button again
    submitButton.disabled = false;

    // Restore correct button text
    submitButton.textContent =
      editingNoteId !== null ? "Update Note" : "Save Note";
  }
});

// =======================================================
// 9. SEARCH EVENT LISTENER
// =======================================================

// =======================================================
// 9. SEARCH EVENT LISTENER WITH DEBOUNCING
// =======================================================

searchInput.addEventListener("input", () => {
  // Cancel the previous timer
  clearTimeout(searchTimer);

  // Wait 400 milliseconds before searching
  searchTimer = setTimeout(() => {
    // Reset pagination
    currentPage = 1;

    // Retrieve matching notes
    getAllNotes();
  }, 400);
});

// =======================================================
// 10. SORTING EVENT LISTENER
// =======================================================

sortSelect.addEventListener("change", () => {
  // Reset pagination when sorting changes
  currentPage = 1;

  getAllNotes();
});

// =======================================================
// 11. CANCEL EDITING OR CLEAR FORM
// =======================================================

cancelEditBtn.addEventListener("click", () => {
  // Clear all form fields
  createNoteForm.reset();

  // Reset character counter
  updateContentCounter();

  // Clear validation errors
  clearValidationErrors();

  // Stop editing
  editingNoteId = null;

  // Restore original button text
  submitButton.textContent = "Save Note";

  // Enable submit button
  submitButton.disabled = false;
});

// =======================================================
// 12. INITIALIZE APPLICATION
// =======================================================

// Display the initial character count
updateContentCounter();

// Load notes when page opens
getAllNotes();
