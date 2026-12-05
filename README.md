# Notes Management App

A full-stack Notes Management Application built using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

## Live Demo

[View Live Application](https://zero1-notes-management-app.onrender.com)

## Features

- Create new notes
- View all notes
- Edit existing notes
- Delete notes with confirmation
- Search notes by title or content
- Sort notes by recently updated or oldest updated
- Paginated notes
- Input validation on frontend and backend
- Live character counter (maximum 10,000 characters)
- Success and error notifications
- Responsive user interface
- Centralized backend error handling

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MySQL
- mysql2

**Development Tools**
- Visual Studio Code
- Thunder Client
- Nodemon
- Git and GitHub

## Project Structure

```text
01-notes-management-app/
├── config/
├── controllers/
├── middleware/
├── public/
├── routes/
├── utils/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Requirements

Before running this application, install:

- Node.js
- MySQL Server
- Visual Studio Code (recommended)

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd 01-notes-management-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create the database

Open MySQL and execute:

```sql
CREATE DATABASE notes_management_db;
```

Create the `notes` table using the SQL structure provided with the project.

### 5. Configure environment variables

Create a `.env` file in the project root and configure:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=notes_management_db
DB_PORT=3306
```

### 6. Start the application

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

Open your browser at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | Retrieve notes |
| GET | `/api/notes/:id` | Retrieve one note |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Validation Rules

- Note title: 3–255 characters
- Note content: 5–10,000 characters
- Both frontend and backend perform validation.

## Learning Objectives

This project helped me practice:

- Building RESTful APIs
- Connecting Node.js to MySQL
- Express routing and middleware
- CRUD operations
- Async/await and error handling
- Frontend and backend integration
- Input validation
- Searching, sorting, and pagination
- Git and GitHub project preparation

## Author

Developed as part of my full-stack software development learning journey.

## License

This project is available for educational and learning purposes.
