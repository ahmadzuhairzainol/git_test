const button = document.getElementById("hello-btn");
const message = document.getElementById("message");
const themeButton = document.getElementById("theme-btn");
const clock = document.getElementById("clock");
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const DARK_CLASS = "theme-dark";
const THEME_KEY = "theme";
const TODOS_KEY = "todos";

function setTheme(mode) {
  const dark = mode === "dark";
  document.body.classList.toggle(DARK_CLASS, dark);
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(dark));
}

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "dark" || savedTheme === "light") {
  setTheme(savedTheme);
}

function updateClock() {
  const now = new Date();
  const formatted = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  clock.textContent = formatted;
}

updateClock();
setInterval(updateClock, 1000);

let todos = [];

function saveTodos() {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = `todo-item${todo.done ? " done" : ""}`;
    item.dataset.id = String(todo.id);

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "secondary";
    toggleBtn.dataset.action = "toggle";
    toggleBtn.textContent = todo.done ? "Undo" : "Done";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "secondary";
    deleteBtn.dataset.action = "delete";
    deleteBtn.textContent = "Delete";

    actions.append(toggleBtn, deleteBtn);
    item.append(text, actions);
    todoList.append(item);
  });
}

function loadTodos() {
  const raw = localStorage.getItem(TODOS_KEY);
  if (!raw) {
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      todos = parsed.filter((todo) => typeof todo.text === "string");
      renderTodos();
    }
  } catch {
    todos = [];
  }
}

loadTodos();

button.addEventListener("click", () => {
  message.textContent = "Nice work. Your JavaScript is running.";
});

themeButton.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains(DARK_CLASS) ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem(THEME_KEY, nextTheme);
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();

  if (!text) {
    return;
  }

  todos.push({
    id: Date.now(),
    text,
    done: false,
  });

  saveTodos();
  renderTodos();
  todoInput.value = "";
  todoInput.focus();
});

todoList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  const action = target.dataset.action;
  if (!action) {
    return;
  }

  const item = target.closest(".todo-item");
  if (!item) {
    return;
  }

  const id = Number(item.dataset.id);
  if (!id) {
    return;
  }

  if (action === "toggle") {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );
  }

  if (action === "delete") {
    todos = todos.filter((todo) => todo.id !== id);
  }

  saveTodos();
  renderTodos();
});
