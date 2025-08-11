# Docker Compose To-Do App 🐳

A simple **full-stack To-Do application** built with:

- **Frontend** → HTML, CSS, JavaScript served by **Nginx**
- **Backend** → Node.js + Express API
- **Database** → MySQL (auto-initialized with SQL script)

This project demonstrates **multi-container Docker Compose** with a persistent database and internal service networking.

---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/docker-compose-todo-app.git
cd docker-compose-todo-app
2️⃣ Build and start containers
bash
Copy
Edit
docker compose up --build
3️⃣ Access the app
Frontend UI → http://localhost:8080

Backend API → http://localhost:5000/tasks

📸 How It Works
java
Copy
Edit
Browser
   ↓
Frontend (Nginx) — http://localhost:8080
   ↓ fetch()
Backend (Node.js API) — http://localhost:5000
   ↓ SQL queries
Database (MySQL) — todo_db
The backend connects to MySQL using the service name db (Docker Compose DNS).

The frontend talks to the backend via http://localhost:5000.

🧰 Tech Stack
Docker & Docker Compose

Node.js & Express

MySQL

Nginx

HTML, CSS, JavaScript

📜 License
This project is open source and available under the MIT License.
