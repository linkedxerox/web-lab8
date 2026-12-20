const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");
const error = document.getElementById("error");
function addTask() {
    const text = input.value.trim();
    if (text === "") {
        error.textContent = "Введіть текст завдання";
        return;
    }
    error.textContent = "";
    const item = document.createElement("li");
    item.className = "task-item";
    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = text;
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "Видалити";
    item.addEventListener("click", function () {
        item.classList.toggle("completed");
    });
    deleteBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        item.remove();
    });
    item.appendChild(label);
    item.appendChild(deleteBtn);
    list.appendChild(item);
    input.value = "";
    input.focus();
}
addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});
// Перемикач теми (збереження вибору в localStorage)
const themeBtn = document.getElementById("theme-btn");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeBtn.textContent = isDark ? "Світла тема" : "Темна тема";
}

applyTheme(localStorage.getItem("theme") === "dark");

themeBtn.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
});