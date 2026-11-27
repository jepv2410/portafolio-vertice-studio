---
name: superpowers
description: Modular full-stack architecture separating Python + Flask JSON APIs from Node.js / React / Vite frontends with verifiable incremental execution.
---

# Superpowers Architecture

## Estructura Estándar
- `backend/`: API REST JSON en Python + Flask (`.\venv\Scripts\python.exe`), `flask-cors`, Blueprints por dominio.
- `frontend/`: SPA en React + Vite con proxy `/api` hacia `http://127.0.0.1:5000`.

## Flujo de Trabajo
1. Divide tareas complejas en módulos independientes (modelos/servicios backend, rutas API, componentes UI).
2. Implementa y valida cada módulo antes de integrar el siguiente.
3. Verifica backend (`.\venv\Scripts\python.exe`) y frontend (`npm run build`) sin errores ni warnings críticos.
