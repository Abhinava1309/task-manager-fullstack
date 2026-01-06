# PostgreSQL Setup Guide

## Installation

### Windows
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer
3. Default port: 5432
4. Set password for postgres user (remember this!)
5. Add PostgreSQL bin to PATH: `C:\Program Files\PostgreSQL\16\bin`

### Verify Installation
```powershell
psql --version
```

## Database Setup

### Step 1: Connect to PostgreSQL
```powershell
psql -U postgres
```
Enter your password when prompted.

### Step 2: Create Database
```sql
CREATE DATABASE tasks_db;
```

### Step 3: Connect to Database
```sql
\c tasks_db
```

### Step 4: Create Table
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

### Step 5: Verify Table
```sql
\dt
SELECT * FROM tasks;
```

### Step 6: Exit
```sql
\q
```

## Update Database Configuration

Edit `server/db.js` with your PostgreSQL credentials:

```javascript
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "tasks_db",
  password: "your_password_here",  // Change this!
  port: 5432,
});
```

## Test Connection

Start the backend server:
```bash
cd server
npm start
```

If you see "Server running on port 5000" without errors, PostgreSQL is connected!

## Common Issues

### Issue: "password authentication failed"
- Solution: Update password in `server/db.js`

### Issue: "database does not exist"
- Solution: Run `CREATE DATABASE tasks_db;` in psql

### Issue: "relation does not exist"
- Solution: Run the CREATE TABLE query in the tasks_db database

### Issue: "port 5432 refused"
- Solution: Make sure PostgreSQL service is running:
  ```powershell
  Get-Service -Name postgresql*
  Start-Service postgresql-x64-16  # Adjust version number
  ```

## Sample Data (Optional)

Add test data:
```sql
INSERT INTO tasks (title, description, status) VALUES
  ('Complete assignment', 'Finish the task management app', 'in-progress'),
  ('Review code', 'Review pull requests', 'pending'),
  ('Deploy app', 'Deploy to production', 'pending');
```
