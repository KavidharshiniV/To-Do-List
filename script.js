
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editingId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");

    const taskName = taskInput.value.trim();
    const date = taskDate.value;

    if (taskName === "" || date === "") {
        alert("Please enter a task and select a date!");
        return;
    }

    if (editingId !== null) {

        const task = tasks.find(t => t.id === editingId);

        task.name = taskName;
        task.date = date;

        editingId = null;

        document.getElementById("addBtn").innerText = "Add Task";

    } else {

        const newTask = {
            id: Date.now(),
            name: taskName,
            date: date,
            completed: false
        };

        tasks.push(newTask);
    }

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const div = document.createElement("div");

        div.className = "task" +
            (task.completed ? " completed" : "");

        const info = document.createElement("div");
        info.className = "task-info";

        const heading = document.createElement("h3");
        heading.textContent = task.name;

        const date = document.createElement("p");
        date.textContent = "Date: " + task.date;

        const status = document.createElement("p");
        status.textContent = task.completed
            ? "Status: Completed"
            : "Status: Pending";

        info.append(heading, date, status);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.onclick = () => toggleTask(task.id);

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => deleteTask(task.id);

        actions.append(completeBtn, editBtn, deleteBtn);

        div.append(info, actions);

        taskList.appendChild(div);
    });

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty">No tasks added yet!</p>';
    }

    updateSummary();
}

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    document.getElementById("taskInput").value = task.name;
    document.getElementById("taskDate").value = task.date;

    editingId = id;

    document.getElementById("addBtn").innerText = "Update Task";
}

function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(t => t.id !== id);

        if (editingId === id) {
            editingId = null;
            document.getElementById("taskInput").value = "";
            document.getElementById("taskDate").value = "";
            document.getElementById("addBtn").innerText = "Add Task";
        }

        saveTasks();
        displayTasks();
    }
}

function toggleTask(id) {

    const task = tasks.find(t => t.id === id);

    task.completed = !task.completed;

    saveTasks();
    displayTasks();
}

function updateSummary() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

    document.getElementById("pendingTasks").innerText = pending;
}

// Display saved tasks when page loads
displayTasks();
