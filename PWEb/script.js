const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

let todos = [];

document.addEventListener("DOMContentLoaded", loadTodos);

addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (text === "") return alert("Isi dulu kegiatannya!");

  const todo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  todos.push(todo);
  saveTodos();
  renderTodos();
  todoInput.value = "";
});

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    li.innerHTML = `
            <div class="left">
                <input type="checkbox" ${
                  todo.completed ? "checked" : ""
                } onclick="toggleComplete(${todo.id})">
                <span>${todo.text}</span>
            </div>
            <div>
                <button class="edit" onclick="editTodo(${
                  todo.id
                })">Edit</button>
                <button class="delete" onclick="deleteTodo(${
                  todo.id
                })">Hapus</button>
            </div>
        `;

    todoList.appendChild(li);
  });
}

function toggleComplete(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function editTodo(id) {
  const todo = todos.find((t) => t.id === id);
  const newText = prompt("Edit kegiatan:", todo.text);

  if (!newText || newText.trim() === "") return;

  todo.text = newText.trim();
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  const data = localStorage.getItem("todos");
  if (data) {
    todos = JSON.parse(data);
    renderTodos();
  }
}
