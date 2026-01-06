import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import StatusTabs from "../components/StatusTabs";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const socket = io("http://localhost:5000");

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Fetch tasks from backend on mount
  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Error fetching tasks:", err));
  }, []);

  // Listen for real-time updates via WebSocket
  useEffect(() => {
    socket.on("task-created", (newTask) => {
      setTasks(prev => [...prev, newTask]);
    });

    socket.on("task-updated", (updatedTask) => {
      setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    });

    socket.on("task-deleted", (taskId) => {
      setTasks(prev => prev.filter(t => t.id !== taskId));
    });

    return () => {
      socket.off("task-created");
      socket.off("task-updated");
      socket.off("task-deleted");
    };
  }, []);

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter(task => task.status === filter);

  return (
    <div className="dashboard">
      <h1>Task Manager</h1>

      <StatusTabs filter={filter} setFilter={setFilter} />

      <TaskForm setTasks={setTasks} />

      <div className="task-list">
        {filteredTasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            setTasks={setTasks}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
