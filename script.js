let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function(task, index) {
    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.onclick = function() {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      showTasks();
    };

    let span = document.createElement("span");
    span.innerText = task.text;

    if (task.done) {
      span.classList.add("completed");
    }
let editBtn = document.createElement("button");
editBtn.innerText = "Edit";

editBtn.onclick = function() {
  let newText = prompt("Edit your task", task.text);
  if (newText) {
    tasks[index].text = newText;
    saveTasks();
    showTasks();
  }
};

li.appendChild(editBtn);
    let del = document.createElement("button");
    del.innerText = "Delete";

    del.onclick = function() {
      tasks.splice(index, 1);
      saveTasks();
      showTasks();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(del);

    list.appendChild(li);
  });
}

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  tasks.push({ text: text, done: false });

  saveTasks();
  showTasks();

  input.value = "";
}

function suggest() {
  let input = document.getElementById("taskInput").value;

  if (input === "study") {
    document.getElementById("taskInput").value = "Study DSA for 2 hours";
  } else {
    alert("Make it more specific");
  }
}

showTasks();