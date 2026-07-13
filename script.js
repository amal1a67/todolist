const button = document.getElementById('add-task-button');
const taskList = document.getElementById('todo-list');
const taskInput = document.getElementById('task-input');
const themeButton = document.getElementById('theme-button');

// =========================
// Создание задачи
// =========================
function createTask(taskText, completed = false) {

    const newTask = document.createElement('li');
    newTask.classList.add('task-item');

    // Чекбокс
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.checked = completed;

    // Текст
    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;

    if (completed) {
        textSpan.classList.add('completed');
    }

    // Зачеркивание
    checkbox.addEventListener('change', () => {
        textSpan.classList.toggle('completed');
        saveTasks();
    });

    // Левая часть
    const taskContent = document.createElement('div');
    taskContent.classList.add('task-content');

    taskContent.appendChild(checkbox);
    taskContent.appendChild(textSpan);

    // Кнопка удаления
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '✕';
    deleteButton.classList.add('delete-btn');

    deleteButton.addEventListener('click', () => {
        newTask.remove();
        saveTasks();
    });

    // Собираем задачу
    newTask.appendChild(taskContent);
    newTask.appendChild(deleteButton);

    taskList.appendChild(newTask);
}

// =========================
// Добавление новой задачи
// =========================
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    createTask(taskText);

    taskInput.value = '';

    saveTasks();
}

// =========================
// Сохранение задач
// =========================
function saveTasks() {

    const tasks = [];

    document.querySelectorAll('.task-item').forEach(task => {

        tasks.push({

            text: task.querySelector('span').textContent,
            completed: task.querySelector('.task-checkbox').checked

        });

    });

    localStorage.setItem('tasks', JSON.stringify(tasks));

}

// =========================
// Загрузка задач
// =========================
function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach(task => {

        createTask(task.text, task.completed);

    });

}

// =========================
// Кнопка Add Task
// =========================
button.addEventListener('click', addTask);

// =========================
// Добавление по Enter
// =========================
taskInput.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {

        event.preventDefault();
        addTask();

    }

});

// =========================
// Переключение темы
// =========================
if (localStorage.getItem('theme') === 'dark') {

    document.body.classList.add('dark');
    themeButton.textContent = '☀️';

}

themeButton.addEventListener('click', () => {

    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {

        localStorage.setItem('theme', 'dark');
        themeButton.textContent = '☀️';

    } else {

        localStorage.setItem('theme', 'light');
        themeButton.textContent = '🌙';

    }

});

// =========================
// Загружаем задачи при запуске
// =========================
loadTasks();
const currentDate = document.getElementById('current-date');
const currentTime = document.getElementById('current-time');

function updateDateTime() {

    const now = new Date();

    const options = {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    };

    currentDate.textContent = now.toLocaleDateString('en-US', options);

    currentTime.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

}

updateDateTime();

setInterval(updateDateTime, 1000);