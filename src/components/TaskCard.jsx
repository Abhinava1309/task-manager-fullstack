function TaskCard({ task, setTasks }) {
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;

    try {
      await fetch(`http://localhost:5000/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/tasks/${task.id}`, {
        method: "DELETE"
      });
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`badge ${task.status}`}>
          {task.status}
        </span>
      </div>

      <p>{task.description}</p>

      <small>Created: {task.createdAt}</small>

      <div className="task-actions">
        <select value={task.status} onChange={handleStatusChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button className="delete-btn" onClick={handleDelete}>
          🗑
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
