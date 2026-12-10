const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  if (!response.ok) {
    let message = "Une erreur est survenue.";
    try {
      const data = await response.json();
      message = data.detail || message;
    } catch {
      // La réponse ne contient pas forcément du JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const tasksApi = {
  list: () => request("/api/tasks"),
  create: (data) => request("/api/tasks", {
    method: "POST",
    body: JSON.stringify(data),
  }),
  update: (id, data) => request(`/api/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  }),
  remove: (id) => request(`/api/tasks/${id}`, { method: "DELETE" }),
};
