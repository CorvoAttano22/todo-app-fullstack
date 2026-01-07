# Todo App — Full-Stack CRUD Example

A simple full-stack Todo application built with React (Vite) on the client side and a REST API backend. Todos are stored in a database and synced via HTTP requests.

This project demonstrates:

- API-driven state management
- CRUD operations
- UI state handling in React
- Light/dark UI mode
- Filtering and searching todos

---

## Features

### ✔ Create
Add new todos. Items are sent to the backend and persisted in the database.

### ✔ Read
Todos are fetched from the backend on load and rendered in the UI.

### ✔ Update (Completion Status)
Checking/unchecking a todo updates it in the database using the API.

### ✔ Delete
Removing a todo deletes it from the database.

### 🚧 Edit Title (Planned)
Currently the **Edit** button does not update the backend yet.

---

## Tech Stack

### Frontend
- React
- Vite
- CSS Modules
- Fetch API

### Backend
- NestJS (Express )

### Database
MongoDB / Mongoose

