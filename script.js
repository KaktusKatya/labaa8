const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function SaveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function ShowTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    if (currentFilter === "completed" && !task.completed) {
      return;
    }

    if (currentFilter === "uncompleted" && task.completed) {
      return;
    }

    const li = document.createElement("li");
    const taskTextElement = document.createElement("span");

    taskTextElement.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "удалить";

    taskTextElement.addEventListener("click", function () {
      tasks[index].completed = !tasks[index].completed;

      SaveTasks();
      ShowTasks();
    });

    deleteButton.addEventListener("click", function () {
      tasks.splice(index, 1);

      SaveTasks();
      ShowTasks();
    });

    li.appendChild(taskTextElement);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
  });
}

function AddTask() {
  const TaskText = taskInput.value;

  if (TaskText.trim() === "") {
    alert("жду текст");
    return;
  }

  tasks.push({
    text: TaskText,
    completed: false,
  });

  SaveTasks();
  ShowTasks();

  taskInput.value = "";
}

addTaskBtn.addEventListener("click", AddTask);

document.getElementById("allTasks").addEventListener("click", function () {
  currentFilter = "all";
  ShowTasks();
});

document
  .getElementById("completedTasks")
  .addEventListener("click", function () {
    currentFilter = "completed";
    ShowTasks();
  });

document
  .getElementById("uncompletedTasks")
  .addEventListener("click", function () {
    currentFilter = "uncompleted";
    ShowTasks();
  });

ShowTasks();
