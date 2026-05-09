# Campus Lost & Found Management System

## Overview

A full-stack campus lost & found platform with Angular frontend and Node.js/Express/MySQL backend.

## Cursor Cloud specific instructions

### Services

| Service | Directory | Port | Command |
|---------|-----------|------|---------|
| Backend API | `backend/` | 3000 | `node server.js` |
| Frontend (Angular) | `frontend/` | 4200 | `npx ng serve --host 0.0.0.0 --port 4200` |
| MySQL | system | 3306 | `sudo mysqld_safe &` |

### Starting MySQL

MySQL must be started before the backend:
```bash
sudo mkdir -p /var/run/mysqld && sudo chown mysql:mysql /var/run/mysqld
sudo mysqld_safe &
sleep 3
sudo chmod 755 /var/run/mysqld
```

### Key Gotchas

- The Angular CLI prompts for analytics/autocompletion on first run. Use `ng analytics disable` and `ng completion --help` flags, or answer interactively (N/n) to avoid blocking.
- The Angular frontend expects the backend running at `http://localhost:3000/api` (configured in `frontend/src/environments/environment.ts`).
- Database credentials are in `backend/.env` (user: `lf_user`, db: `lost_found_db`).
- The email service (nodemailer) requires real Gmail App Password in `backend/.env` to send actual emails; it gracefully fails otherwise.

### Commands

- **Backend lint**: `cd backend && npx eslint . --ext .js`
- **Backend test**: `cd backend && npx jest --passWithNoTests`
- **Frontend lint**: `cd frontend && npx ng lint`
- **Frontend build**: `cd frontend && npx ng build`
- **Frontend dev**: `cd frontend && npx ng serve --host 0.0.0.0 --port 4200`
