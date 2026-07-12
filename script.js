
const button = document.getElementById('add-task-button');
const taskList = document.getElementById('todo-list');
const taskInput = document.getElementById('task-input');

function addTask() {
    const taskText = taskInput.value.trim();

    // Не добавляем пустые задачи
    if (taskText === '') return;

    // Создаем строку задачи
    const newTask = document.createElement('li');
    newTask.classList.add('task-item');

    // Левая часть (чекбокс + текст)
    function createTaskContent(checkbox, textSpan) {
        const taskContent = document.createElement('div');
        taskContent.classList.add('task-content');
        taskContent.appendChild(checkbox);
        taskContent.appendChild(textSpan);
        return taskContent;
    }

        function createCheckbox() {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.classList.add('task-checkbox');
            return checkbox;
        }


        function createTextSpan(taskText) {
            const textSpan = document.createElement('span');
            textSpan.textContent = taskText;
            return textSpan;
        }

        // Зачеркивание выполненной задачи
        const checkbox = createCheckbox();
        const textSpan = createTextSpan(taskText);
        textSpan.classList.toggle('completed');
    }

    taskContent.appendChild(checkbox);
    taskContent.appendChild(textSpan);

    // Кнопка удаления
    function createDeleteButton(taskElement) {
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '🗑';
        deleteButton.classList.add('delete-btn');

        deleteButton.addEventListener('click', () => {
            taskElement.remove();
        });

        return deleteButton;
    }

    // Собираем задачу
    newTask.appendChild(taskContent);
    newTask.appendChild(deleteButton);

    taskList.appendChild(newTask);

    // Очищаем input
    taskInput.value = '';


// Добавление по кнопке
button.addEventListener('click', addTask);

// Добавление по Enter
taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addTask();
    }
});