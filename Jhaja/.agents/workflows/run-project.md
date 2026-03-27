---
description: how to run the backend and frontend
---

### 1. Prerequisites
- Ensure **MySQL** is running on your machine.
- Verify the database `online_food_ordering` exists (you can import it from `database.sql` in the root directory).

### 2. Configure Environment
1. Open `backend/.env`.
2. Set `DB_PASSWORD` to your MySQL root password.
// turbo
3. If you haven't installed dependencies recently, run:
```powershell
cd backend
npm install
cd ../frontend
npm install
```

### 3. Start the Backend
// turbo
1. Open a terminal in the `backend` directory and run:
```powershell
node server.js
```
The server will start on `http://localhost:5000`.

### 4. Start the Frontend
// turbo
1. Open a terminal in the `frontend` directory and run:
```powershell
npm run dev
```
The application will be available at `http://localhost:5173`.
