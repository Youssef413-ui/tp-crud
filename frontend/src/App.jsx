import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Search, ListTodo, CheckCircle2, Clock3, RefreshCw } from "lucide-react";
import { tasksApi } from "./api/tasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTasks(await tasksApi.list());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    pending: tasks.filter((task) => !task.completed).length,
  }), [tasks]);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.description}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all"
      || (filter === "pending" && !task.completed)
      || (filter === "completed" && task.completed);
    return matchesSearch && matchesFilter;
  }), [tasks, search, filter]);

  function openCreate() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEdit(task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  async function handleSubmit(data) {
    setSaving(true);
    setError("");
    try {
      if (editingTask) {
        const updated = await tasksApi.update(editingTask.id, data);
        setTasks((current) => current.map((task) => task.id === updated.id ? updated : task));
      } else {
        const created = await tasksApi.create(data);
        setTasks((current) => [created, ...current]);
      }
      setFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Supprimer « ${task.title} » ?`)) return;
    try {
      await tasksApi.remove(task.id);
      setTasks((current) => current.filter((item) => item.id !== task.id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    try {
      const updated = await tasksApi.update(task.id, { completed: !task.completed });
      setTasks((current) => current.map((item) => item.id === updated.id ? updated : item));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Taskflow accueil">
          <span className="brand-mark"><ListTodo size={21} /></span>
          <span>taskflow<span className="brand-dot">.</span></span>
        </a>
        <span className="topbar-label">ESPACE PERSONNEL</span>
      </header>

      <section className="page-heading">
        <div>
          <span className="eyebrow">VOTRE ORGANISATION</span>
          <h1>Mes tâches</h1>
          <p>Gardez le cap. Une tâche après l'autre.</p>
        </div>
        <button className="button button-primary create-button" onClick={openCreate}>
          <Plus size={18} /> Nouvelle tâche
        </button>
      </section>

      <section className="stats-grid" aria-label="Statistiques">
        <div className="stat-card">
          <div className="stat-icon stat-purple"><ListTodo size={19} /></div>
          <div><span className="stat-label">Total</span><strong>{stats.total}</strong></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-green"><CheckCircle2 size={19} /></div>
          <div><span className="stat-label">Terminées</span><strong>{stats.completed}</strong></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-orange"><Clock3 size={19} /></div>
          <div><span className="stat-label">À faire</span><strong>{stats.pending}</strong></div>
        </div>
      </section>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button onClick={() => setError("")}>Fermer</button>
        </div>
      )}

      <section className="content-card">
        <div className="toolbar">
          <div>
            <h2>Liste des tâches</h2>
            <p>{visibleTasks.length} élément{visibleTasks.length !== 1 ? "s" : ""}</p>
          </div>
          <div className="toolbar-controls">
            <div className="search-box">
              <Search size={17} />
              <input
                aria-label="Rechercher une tâche"
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select aria-label="Filtrer les tâches" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">Toutes</option>
              <option value="pending">À faire</option>
              <option value="completed">Terminées</option>
            </select>
            <button className="icon-button refresh-button" onClick={loadTasks} title="Actualiser" aria-label="Actualiser">
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Chargement des tâches...</div>
        ) : (
          <TaskList
            tasks={visibleTasks}
            onEdit={openEdit}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        )}
      </section>

      <footer className="footer">Taskflow <span>·</span> React + FastAPI + SQLite</footer>

      {formOpen && (
        <div className="modal-backdrop" onMouseDown={(e) => {
          if (e.target === e.currentTarget) { setFormOpen(false); setEditingTask(null); }
        }}>
          <div className="modal-panel">
            <TaskForm
              task={editingTask}
              onSubmit={handleSubmit}
              onCancel={() => { setFormOpen(false); setEditingTask(null); }}
              saving={saving}
            />
          </div>
        </div>
      )}
    </main>
  );
}
