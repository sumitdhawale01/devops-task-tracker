import { useEffect, useState } from "react";

const API_BASE = "/api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadTasks() {
    try {
      const res = await fetch(`${API_BASE}/tasks`);
      if (!res.ok) throw new Error(`Backend returned ${res.status}`);
      setTasks(await res.json());
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(`${API_BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    loadTasks();
  }

  async function toggleTask(id) {
    await fetch(`${API_BASE}/tasks/${id}/toggle`, { method: "PUT" });
    loadTasks();
  }

  async function deleteTask(id) {
    await fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" });
    loadTasks();
  }

  return (
    <div className="page">
      <header className="header">
        <span className="tag">two-tier · fastapi + react</span>
        <h1>devops task tracker</h1>
        <p className="sub">
          the app that rides along through EKS, CI/CD, and monitoring
        </p>
      </header>

      <form className="add-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="add a task..."
          aria-label="New task title"
        />
        <button type="submit">add</button>
      </form>

      {loading && <p className="status">loading tasks...</p>}
      {error && (
        <p className="status error">
          could not reach backend api — {error}
        </p>
      )}

      <ul className="task-list">
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <button
              className="check"
              onClick={() => toggleTask(t.id)}
              aria-label={t.done ? "Mark as not done" : "Mark as done"}
            >
              {t.done ? "✓" : ""}
            </button>
            <span className="title">{t.title}</span>
            <button className="remove" onClick={() => deleteTask(t.id)} aria-label="Delete task">
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
