# Django + React CRUD App

This repository contains a simple CRUD application with a Python Django REST backend and a React (Vite) frontend.

## Backend (Django)
- Location: `backend/`
- Stack: Django 5, Django REST Framework, CORS Headers
- API base: `/api/`

## Frontend (React)
- Location: `frontend/`
- Stack: React + Vite + SWC

## Local Development
1. Backend
   - Create venv and install deps
     - `python3 -m venv venv && . venv/bin/activate && pip install -r backend/requirements.txt`
   - Run server
     - `python backend/manage.py runserver 0.0.0.0:8000`
2. Frontend
   - Install deps
     - `cd frontend && npm install`
   - Run dev
     - `npm run dev`

The frontend is configured to proxy API requests to `http://localhost:8000`.