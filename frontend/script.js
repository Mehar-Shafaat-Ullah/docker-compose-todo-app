const API_URL = "http://localhost:5000/tasks";

async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    const list = document.getElementById("taskList");
    list.innerHTML = "";
    tasks.forEach(t => {
        const li = document.createElement("li");
        li.textContent = t.task;
        list.appendChild(li);
    });
}

async function addTask() {
    const taskInput = document.getElementById("taskInput");
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: taskInput.value })
    });
    taskInput.value = "";
    loadTasks();
}

loadTasks();
