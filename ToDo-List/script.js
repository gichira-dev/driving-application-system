
// Array to store tasks
let tasks = [];

// SELECT DOM ELEMENT

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

// LOAD TASKS FROM LOCAL STORAGE

const savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
    tasks = JSON.parse(savedTasks);
}

// SAVE TASKS TO LOCAL STORAGE

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// UPDATE TASK COUNTER

function updateCounter() {
    taskCounter.textContent = "Tasks: " + tasks.length;
}

// RENDER TASKS ON SCREEN

function renderTasks() {

    // Clear current list
    taskList.innerHTML = "";

    // Loop through tasks
    tasks.forEach(function(task) {

        // Create list item
        const li = document.createElement("li");

        // Add class (optional for styling)
        li.classList.add("task-item");

        // Set HTML content
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        // Add to task list
        taskList.appendChild(li);

    });

    // Update counter
    updateCounter();
}

// ADD TASK

addBtn.addEventListener("click", function() {

    const taskText = taskInput.value.trim();

    // Prevent empty task
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        text: taskText
    };

    // Add to array
    tasks.push(task);

    // Save to local storage
    saveTasks();

    // Update UI
    renderTasks();

    // Clear input
    taskInput.value = "";

});

// DELETE TASK

function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();

    renderTasks();
}


// EDIT TASK

function editTask(id) {

    const newText = prompt("Edit your task:");

    if (newText === null || newText.trim() === "") {
        return;
    }

    tasks.forEach(function(task) {

        if (task.id === id) {
            task.text = newText.trim();
        }

    });

    saveTasks();

    renderTasks();
}



// INITIAL RENDER WHEN PAGE LOADS

renderTasks();

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function() {

    const confirmReset = confirm("Are you sure you want to delete all tasks?");

    if (!confirmReset) return;

    // Clear array
    tasks = [];

    // Clear local storage
    localStorage.removeItem("tasks");

    // Update UI
    renderTasks();

});

