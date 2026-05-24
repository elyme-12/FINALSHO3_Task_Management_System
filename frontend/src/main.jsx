import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/tasks/';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Unable to load tasks.');
      }
      const data = await response.json();
      setTasks(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: trimmedTitle,
          is_completed: false,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to add task.');
      }

      const newTask = await response.json();
      setTasks((currentTasks) => [newTask, ...currentTasks]);
      setTitle('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <section className="task-panel" aria-labelledby="task-heading">
        <h1 id="task-heading">TASK MANAGEMENT SYSTEM</h1>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter a task"
            aria-label="Task title"
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <p className="message error">{error}</p>}
        {isLoading && <p className="message">Loading tasks...</p>}

        {!isLoading && tasks.length > 0 && (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className={task.is_completed ? 'completed' : ''}>
                {task.title}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
