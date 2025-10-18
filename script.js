const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const list = document.getElementById("daftar");
const errorMessage = document.getElementById("errorMessage");

document.addEventListener("DOMContentLoaded", loadTasks);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const value = input.value.trim();

  // validasi input kosong
  if (value === "") {
    input.classList.add("invalid");
    errorMessage.textContent = " Yuk Isi dulu kegiatannya!";
    return;
  }

  // kalau valid, bakalan bisa nambahin tugas
  addTask(value);
  saveTasks();
  input.value = "";
  input.classList.remove("invalid");
  errorMessage.textContent = "";
});

function addTask(text, completed = false) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = text;

  // tombol selesai
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Selesai";
  doneBtn.classList.add("action-btn", "done-btn");
  doneBtn.addEventListener("click", function () {
    li.classList.toggle("completed");
    saveTasks();
  });

  // tombol hapus
  const delBtn = document.createElement("button");
  delBtn.textContent = "Hapus";
  delBtn.classList.add("action-btn", "delete-btn");
  delBtn.addEventListener("click", function () {
    li.remove();
    saveTasks();
  });

  const btnContainer = document.createElement("div");
  btnContainer.appendChild(doneBtn);
  btnContainer.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(btnContainer);
  list.appendChild(li);
}

function saveTasks() {
  const tasks = [];
  list.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("todoList", JSON.stringify(tasks));
}

function loadTasks() {
  const data = JSON.parse(localStorage.getItem("todoList")) || [];
  data.forEach(task => addTask(task.text, task.completed));
}
