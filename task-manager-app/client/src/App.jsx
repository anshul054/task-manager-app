import { useEffect, useState, useCallback } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FilterBar from './components/FilterBar.jsx';
import { fetchTasks, fetchNextUrgentTasks, createTask, updateTask, deleteTask } from './api.js';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [urgentTasks, setUrgentTasks] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const [all, urgent] = await Promise.all([
        fetchTasks(filter || undefined),
        fetchNextUrgentTasks(),
      ]);
      setTasks(all);
      setUrgentTasks(urgent.slice(0, 3));
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleCreate(task) {
    await createTask(task);
    await loadTasks();
  }

  async function handleUpdateStatus(id, status) {
    await updateTask(id, { status });
    await loadTasks();
  }

  async function handleDelete(id) {
    await deleteTask(id);
    await loadTasks();
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Task Manager</h1>
        <p className="app__subtitle">React + Node/Express + a min-heap priority queue</p>
      </header>

      <main className="app__main">
        <section className="app__sidebar">
          <TaskForm onCreate={handleCreate} />

          <div className="urgent-panel">
            <h3>Most urgent right now</h3>
            {urgentTasks.length === 0 && <p className="empty-state">Nothing pending 🎉</p>}
            <ol>
              {urgentTasks.map((t) => (
                <li key={t.id}>{t.title}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="app__content">
          <FilterBar active={filter} onChange={setFilter} />

          {error && <p className="error-text">Couldn't load tasks: {error}</p>}
          {loading ? (
            <p className="empty-state">Loading tasks…</p>
          ) : (
            <TaskList
              tasks={tasks}
              onUpdateStatus={handleUpdateStatus}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}
