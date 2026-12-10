# CRUD App — React + FastAPI + SQLite

Application CRUD de gestion de tâches, avec une architecture séparant frontend et backend.

## Prérequis
- Python 3.10+
- Node.js 20+ et npm

## 1. Démarrer le backend

```bash
cd backend
python -m venv .venv
# macOS / Linux
source .venv/bin/activate
# Windows PowerShell : .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API : http://127.0.0.1:8000  
Documentation Swagger : http://127.0.0.1:8000/docs

La base SQLite `crud.db` est créée automatiquement au premier démarrage.

## 2. Démarrer le frontend

Dans un deuxième terminal :

```bash
cd frontend
npm install
npm run dev
```

Ouvrir l'URL affichée par Vite (généralement http://localhost:5173).

## Fonctionnalités
- Lire la liste des tâches
- Ajouter une tâche
- Modifier une tâche
- Supprimer une tâche avec confirmation
- Marquer une tâche comme terminée / à faire
- Validation des données côté API
- Gestion des erreurs et états de chargement côté interface

## Structure

```text
crud-react-fastapi/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── routers/
│   │       ├── __init__.py
│   │       └── tasks.py
│   └── requirements.txt
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api/
        │   └── tasks.js
        ├── components/
        │   ├── TaskForm.jsx
        │   ├── TaskItem.jsx
        │   └── TaskList.jsx
        └── styles.css
```

## Routes API

| Méthode | Route | Rôle |
|---|---|---|
| GET | `/api/tasks` | Lister les tâches |
| GET | `/api/tasks/{id}` | Lire une tâche |
| POST | `/api/tasks` | Créer une tâche |
| PUT | `/api/tasks/{id}` | Modifier une tâche |
| DELETE | `/api/tasks/{id}` | Supprimer une tâche |

Pour adapter l'exemple à des produits, étudiants ou clients, remplace le modèle `Task` et ses champs dans `models.py` et `schemas.py`, puis adapte le formulaire React.
