const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Task text
    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.innerText = taskInput.value;

    // Buttons container
    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("buttons");

    // Tick button
    const tickBtn = document.createElement("button");
    tickBtn.innerHTML = "✔️";
    tickBtn.classList.add("tick-btn");

    tickBtn.onclick = function () {
        taskText.classList.toggle("completed");
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function () {
        li.remove();
    };

    // Add buttons
    buttonDiv.appendChild(tickBtn);
    buttonDiv.appendChild(deleteBtn);

    // Add everything to list item
    li.appendChild(taskText);
    li.appendChild(buttonDiv);

    // Add task to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
});
