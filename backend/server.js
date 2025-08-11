const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
    host: "db", // container name of MySQL in docker-compose
    user: "root",
    password: "rootpassword",
    database: "todo_db"
};

app.get("/tasks", async (req, res) => {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM tasks");
    res.json(rows);
});

app.post("/tasks", async (req, res) => {
    const { task } = req.body;
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute("INSERT INTO tasks (task) VALUES (?)", [task]);
    res.json({ message: "Task added!" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));

