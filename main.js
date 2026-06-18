const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const darkModeBtn = document.getElementById("darkModeBtn");
const taskCounter = document.getElementById("taskCounter");

// Load tasks and theme when page opens
loadTasks();
loadTheme();
updateCounter();

// Add task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText, false);
    saveTasks();
    updateCounter();

    taskInput.value = "";
}

// Create task
function createTask(taskText, completed) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    if (completed) {
        span.classList.add("completed");
    }

    // Mark complete
    span.addEventListener("click", () => {
        span.classList.toggle("completed");
        saveTasks();
    });

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
        const newTask = prompt("Edit task:", span.textContent);

        if (newTask !== null && newTask.trim() !== "") {
            span.textContent = newTask;
            saveTasks();
        }
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();
        saveTasks();
        updateCounter();
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Save tasks
function saveTasks() {

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {

        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("span").classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {

    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}

// Update counter
function updateCounter() {

    const count = document.querySelectorAll("#taskList li").length;
    taskCounter.textContent = count;

}

// Add button
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        addTask();
    }

});

// Search tasks
searchInput.addEventListener("keyup", () => {

    const filter = searchInput.value.toLowerCase();

    document.querySelectorAll("#taskList li").forEach(li => {

        const text = li.querySelector("span").textContent.toLowerCase();

        if (text.includes(filter)) {
            li.style.display = "";
        } else {
            li.style.display = "none";
        }

    });

});

// Clear all tasks
clearBtn.addEventListener("click", () => {

    taskList.innerHTML = "";
    localStorage.removeItem("tasks");
    updateCounter();

});

// Dark mode toggle
darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");
        darkModeBtn.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");
        darkModeBtn.textContent = "🌙 Dark Mode";

    }

});

// Load theme
function loadTheme() {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");
        darkModeBtn.textContent = "☀️ Light Mode";

    }

}