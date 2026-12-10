import { Check, Pencil, Trash2, Circle } from "lucide-react";

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <article className={`task-item ${task.completed ? "is-completed" : ""}`}>
      <button
        className={`check-button ${task.completed ? "checked" : ""}`}
        onClick={() => onToggle(task)}
        aria-label={task.completed ? "Marquer comme à faire" : "Marquer comme terminée"}
        title={task.completed ? "À faire" : "Terminer"}
      >
        {task.completed ? <Check size={16} /> : <Circle size={17} />}
      </button>

      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <span className={`status ${task.completed ? "status-done" : "status-pending"}`}>
          {task.completed ? "Terminée" : "À faire"}
        </span>
      </div>

      <div className="task-actions">
        <button className="icon-button" onClick={() => onEdit(task)} aria-label="Modifier">
          <Pencil size={17} />
        </button>
        <button className="icon-button danger-hover" onClick={() => onDelete(task)} aria-label="Supprimer">
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}
