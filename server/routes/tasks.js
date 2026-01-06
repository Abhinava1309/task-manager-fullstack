import express from "express";
import pool from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { status } = req.query;
    const query = status
      ? "SELECT * FROM tasks WHERE status=$1 ORDER BY created_at DESC"
      : "SELECT * FROM tasks ORDER BY created_at DESC";
    const values = status ? [status] : [];

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    const result = await pool.query(
      "INSERT INTO tasks (title, description) VALUES ($1,$2) RETURNING *",
      [title, description]
    );
    
    const newTask = result.rows[0];
    
    // Emit real-time update via WebSocket
    const io = req.app.get("io");
    io.emit("task-created", newTask);
    
    res.status(201).json(newTask);
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const result = await pool.query(
      "UPDATE tasks SET status=$1, updated_at=CURRENT_TIMESTAMP WHERE id=$2 RETURNING *",
      [status, req.params.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    
    const updatedTask = result.rows[0];
    
    // Emit real-time update via WebSocket
    const io = req.app.get("io");
    io.emit("task-updated", updatedTask);
    
    res.json(updatedTask);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM tasks WHERE id=$1", [req.params.id]);
    
    // Emit real-time update via WebSocket
    const io = req.app.get("io");
    io.emit("task-deleted", parseInt(req.params.id));
    
    res.sendStatus(204);
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;
