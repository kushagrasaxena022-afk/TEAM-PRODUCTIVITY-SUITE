let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

// Load tasks on page open
window.onload = function () {
    loadTasks();
};

// Add Task
function addTask() {
    let value = taskInput.value;

    if (value === "") {
        alert("Please enter a task");
        return;
    }

    let tasks = getTasks();

    tasks.push({
        text: value,
        done: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    loadTasks();
}

// Load Tasks
function loadTasks() {
    taskList.innerHTML = "";

    let tasks = getTasks();

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span style="text-decoration:${task.done ? 'line-through' : 'none'}">
                ${task.text}
            </span>

            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// Toggle Done / Undone
function toggleTask(index) {
    let tasks = getTasks();

    tasks[index].done = !tasks[index].done;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}

// Delete Task
function deleteTask(index) {
    let tasks = getTasks();

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}

// Get tasks from localStorage
function getTasks() {
    return localStorage.getItem("tasks")
        ? JSON.parse(localStorage.getItem("tasks"))
        : [];
}
function goDashboard() {
    window.location.href = "dashboard.html";
}