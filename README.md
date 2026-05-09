# Campus Lost & Found Management System

A modern, professional, and fully responsive web-based Lost & Found platform for campuses, universities, and schools.

## Tech Stack

- **Frontend**: Angular 21, TypeScript, SCSS, RxJS, Standalone Components
- **Backend**: Node.js, Express.js, JWT Auth, Nodemailer
- **Database**: MySQL 8.0

## Quick Start

### Prerequisites
- Node.js 22+
- MySQL 8.0+
- Angular CLI (`npm install -g @angular/cli`)

### Database Setup

```bash
sudo mysql -e "
CREATE DATABASE IF NOT EXISTS lost_found_db;
CREATE USER IF NOT EXISTS 'lf_user'@'localhost' IDENTIFIED BY 'LostFound2024!';
GRANT ALL PRIVILEGES ON lost_found_db.* TO 'lf_user'@'localhost';
FLUSH PRIVILEGES;
"
```

Then run the schema (see `backend/` for table creation queries in the code).

### Backend

```bash
cd backend
cp .env.example .env  # Edit with your credentials
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
ng serve
```

Visit http://localhost:4200

## Features

- JWT Authentication with role-based access (Student, Faculty, Admin)
- Report Lost/Found Items with image upload
- Smart matching system
- Claim request workflow with admin approval
- Real Gmail email notifications via Nodemailer
- ACID transaction management for claim approvals
- Real-time notification system
- Dark/light mode toggle
- Fully responsive design

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile |
| GET/POST | /api/lost-items | List/Create lost items |
| GET/POST | /api/found-items | List/Create found items |
| POST | /api/claims | Submit claim |
| PUT | /api/claims/:id/approve | Approve claim (admin) |
| PUT | /api/claims/:id/reject | Reject claim (admin) |
| GET | /api/notifications | Get notifications |
| GET | /api/dashboard/stats | Dashboard statistics |
