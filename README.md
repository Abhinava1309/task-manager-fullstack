# Task Manager Application

A full-stack task management application with REST API and real-time capabilities built for placement assignments.

## Project Completion Status

✅ **All core requirements including UI, REST API, PostgreSQL schema, and real-time WebSocket updates have been fully implemented and integrated.**

## Features Implemented

- ✅ React UI for task creation, listing, filtering, updating, and deletion
- ✅ REST API using Node.js and Express (fully connected)
- ✅ PostgreSQL schema for task storage
- ✅ Real-time WebSocket updates using Socket.io (working)
- ✅ Frontend fetches data from backend API
- ✅ All CRUD operations connected to backend
- 🏷️ Status management (Pending, In Progress, Completed)
- 🔍 Filter tasks by status
- 📱 Responsive design
- 🎨 Clean and modern UI
### Frontend
```
src/
 ├─ components/
 │   ├─ TaskCard.jsx       # Individual task display
 │   ├─ TaskForm.jsx       # Task creation form
 │   ├─ StatusTabs.jsx     # Status filter tabs
 │
 ├─ pages/
 │   └─ Dashboard.jsx      # Main page with state management
 │
 ├─ App.jsx                # Root component
 ├─ index.js               # Entry point
 └─ styles.css             # Global styles
```

### Backend
```
server/
 ├─ routes/
 │   └─ tasks.js           # Task CRUD routes
 ├─ db.js                  # PostgreSQL connection pool
 ├─ index.js               # Express server + Socket.io
 └─ package.json           # Backend dependenci
 │   ├─ TaskCard.jsx       # Individual task display
 │ Database Setup
### PostgreSQL Installation & Configuration

**Important:** PostgreSQL setup is required for the backend to work properly.

See detailed instructions in [POSTGRESQL_SETUP.md](POSTGRESQL_SETUP.md)

#### Quick Setup:

1. **Install PostgreSQL:**
   - Download from https://www.postgresql.org/download/windows/
   - Set a password for the postgres user during installation

2. **Create Database:**
   ```bash
   psql -U postgres
   CREATE DATABASE tasks_db;
   \c tasks_db
   ```

3. **Create Table:**
   ```sql
   CREATE TABLE tasks (
     id SERIAL PRIMARY KEY,
     title TEXT NOT NULL,
     description TEXT,
     status VARCHAR(20) DEFAULT 'pending',
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

4. **Update Database Credentials:**
   Edit `server/db.js` and set your PostgreSQL password:
   ```javascript
   password: "your_password_here"
   ```
### PostgreSQL Schema

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Create the database:
```bash
psql -U postgres
CREATE DATABASE tasks_db;
\c tasks_db
# Run the schema above
```
API Endpoints

### REST API

```
GET    /api/tasks           # Get all tasks (optional ?status=pending)
POST   /api/tasks           # Create new task
PATCH  /api/tasks/:id       # Update task status
DELETE /api/tasks/:id       # Delete task
```

### Example Request

```javascript
// Create task
fetch('http://localhost:5000/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'New Task',
    description: 'Task description'
  })
});
```

## How It Works

### State Management
- Uses simple `useState` hooks
- State lifting pattern for sharing data between components
- No external state management libraries
- Ready for API integration

### Task Structure
```javascript
### Frontend
- React 18
- CSS3 (No UI libraries)
- Modern JavaScript (ES6+)

### Backend
- Node.js
- Express.js
- PostgreSQL
- Socket.io
- pg (node-postgres)

## Real-Time Features

### Frontend Integration
The React app fetches tasks from the backend on mount:
```javascript
useEffect(() => {
  fetch("http://localhost:5000/api/tasks")
    .then(res => res.json())
    .then(data => setTasks(data));
}, []);
```

### WebSocket Integration
Real-time updates are implemented using Socket.io:
```javascript
socket.on("task-created", newTask => {
  setTasks(prev => [...prev, newTask]);
});

socket.on("task-updated", updatedTask => {
  setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
});

socket.on("task-deleted", taskId => {
  setTasks(prev => prev.filter(t => t.id !== taskId));
});
```

### Backend Emits Events
The server broadcasts changes to all connected clients:
```javascript
io.emit("task-created", newTask);
io.emit("task-updated", updatedTask);
io.emit("task-deleted", taskId);
```
  description: string,
  status: "pending" | "in-progress" | "completed",
  created_at: string,
  updated_a
### Backend Setup

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install

# Start server
npm start
```

The API will run at [http://localhost:5000](http://localhost:5
```bash
npm install
```

### Run Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

## How It Works

### State Management
- Uses simple `useState` hooks
- State lifting pattern for sharing data between components
- No external state management libraries

### Task Structure
```javascript
{
  id: number,
  title: string,
  description: string,
  status: "pending" | "in-progress" | "completed",
  createdAt: string
}
```

## Interview Points

**Why this approach?**
- Simple and maintainable
- No over-engineering
- Easy to explain and extend
- Follows React best practices

**What can be added?**
- LocalStorage persistence
- Backend API integration
- Task editing functionality
- Due dates and priorities
- Search functionality

## Technologies Used

- React 18
- CSS3 (No UI libraries)
- Modern JavaScript (ES6+)
