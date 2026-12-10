import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";

const EMPTY_FORM = { title: "", description: "" };

export default function TaskForm({ task, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    setForm(task
      ? { title: task.title, description: task.description || "" }
      : EMPTY_FORM
    );
  }, [task]);

  function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) return;
    onSubmit({ title, description: form.description.trim() });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">{task ? "MISE À JOUR" : "NOUVEL ÉLÉMENT"}</span>
          <h2>{task ? "Modifier la tâche" : "Créer une tâche"}</h2>
        </div>
        <button className="icon-button" type="button" onClick={onCancel} aria-label="Fermer">
          <X size={19} />
        </button>
      </div>

      <label htmlFor="title">Titre <span>*</span></label>
      <input
        id="title"
        autoFocus
        maxLength={120}
        placeholder="Ex. Préparer le projet React"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        rows="4"
        maxLength={1000}
        placeholder="Ajoutez quelques détails..."
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <div className="form-actions">
        <button className="button button-ghost" type="button" onClick={onCancel}>Annuler</button>
        <button className="button button-primary" type="submit" disabled={saving || !form.title.trim()}>
          <Save size={16} /> {saving ? "Enregistrement..." : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
