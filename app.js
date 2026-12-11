// ---------- Константы ----------
const NAME_MIN = 2;
const NAME_MAX = 30;
const TEXT_MIN = 1;
const TEXT_MAX = 200;

// ---------- DOM ----------
const form = document.getElementById("comment-form");
const nameInput = document.getElementById("name-input");
const textInput = document.getElementById("text-input");
const errorEl = document.getElementById("form-error");
const listEl = document.getElementById("comments-list");
const counterEl = document.getElementById("counter");
const emptyEl = document.getElementById("empty-state");

// ---------- Состояние ----------
let comments = []; // [{ id, name, text, time }]
let nextId = 1;

// ---------- Валидация ----------
function validate(name, text) {
  const errors = [];

  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    errors.push(`Имя должно содержать от ${NAME_MIN} до ${NAME_MAX} символов.`);
  }

  if (text.length < TEXT_MIN || text.length > TEXT_MAX) {
    errors.push(`Комментарий должен содержать от ${TEXT_MIN} до ${TEXT_MAX} символов.`);
  }

  return errors;
}

// ---------- Интерфейс ----------
function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function hideError() {
  errorEl.hidden = true;
  errorEl.textContent = "";
}

function updateCounter() {
  counterEl.textContent = `Всего: ${comments.length}`;
}

function updateEmptyState() {
  emptyEl.hidden = comments.length > 0;
}

// Безопасное создание элемента комментария (без innerHTML!)
function createCommentElement(comment) {
  const li = document.createElement("li");
  li.className = "comment";
  li.dataset.id = comment.id;

  const header = document.createElement("div");
  header.className = "comment-header";

  const author = document.createElement("span");
  author.className = "comment-author";
  author.textContent = comment.name; // безопасно

  const meta = document.createElement("span");
  meta.className = "comment-meta";
  meta.textContent = `#${comment.id} · ${comment.time}`;

  header.append(author, meta);

  const text = document.createElement("p");
  text.className = "comment-text";
  text.textContent = comment.text; // безопасно

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Удалить";
  deleteBtn.addEventListener("click", () => deleteComment(comment.id));

  li.append(header, text, deleteBtn);
  return li;
}

function render() {
  listEl.innerHTML = ""; // очищаем контейнер (не пользовательский ввод)
  const fragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  listEl.appendChild(fragment);
  updateCounter();
  updateEmptyState();
}

// ---------- Действия ----------
function addComment(name, text) {
  // Точка отладки: поставьте breakpoint на следующей строке в Sources
  const comment = {
    id: nextId++,
    name,
    text,
    time: new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  comments.push(comment);
  render();
  return comment;
}

function deleteComment(id) {
  comments = comments.filter((c) => c.id !== id);
  render();
}

// ---------- Обработчик формы ----------
form.addEventListener("submit", (event) => {
  event.preventDefault(); // без перезагрузки страницы

  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  const errors = validate(name, text);

  if (errors.length > 0) {
    nameInput.classList.toggle("invalid", name.length < NAME_MIN || name.length > NAME_MAX);
    textInput.classList.toggle("invalid", text.length < TEXT_MIN || text.length > TEXT_MAX);
    showError(errors.join(" "));
    return;
  }

  nameInput.classList.remove("invalid");
  textInput.classList.remove("invalid");
  hideError();

  addComment(name, text);

  // Очистка полей
  nameInput.value = "";
  textInput.value = "";
  nameInput.focus();
});

// ---------- Инициализация ----------
render();