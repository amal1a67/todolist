const button = document.getElementById('add-task-button');
const taskList = document.getElementById('todo-list');
const taskInput = document.getElementById('task-input');

function addTask() {
    const taskText = taskInput.value.trim();
    
    // Проверка на пустую строку
    if (taskText !== '') {
        // 1. Создаем элемент списка (строку)
        const newTask = document.createElement('li');
        newTask.style.display = 'flex';
        newTask.style.justifyContent = 'space-between';
        newTask.style.alignItems = 'center';
        newTask.style.marginBottom = '8px';

        // 2. Создаем левую часть (чекбокс + текст)
        const taskContent = document.createElement('div');
        taskContent.style.display = 'flex';
        taskContent.style.alignItems = 'center';
        taskContent.style.gap = '10px';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        const textSpan = document.createElement('span');
        textSpan.textContent = taskText;

        // Эффект зачеркивания при клике на чекбокс
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                textSpan.style.textDecoration = 'line-through';
                textSpan.style.color = '#888';
            } else {
                textSpan.style.textDecoration = 'none';
                textSpan.style.color = '#000';
            }
        });

        taskContent.appendChild(checkbox);
        taskContent.appendChild(textSpan);

        // 3. Создаем правую часть (кнопка удаления)
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '🗑';
        deleteButton.style.background = 'none';
        deleteButton.style.border = 'none';
        deleteButton.style.cursor = 'pointer';
        deleteButton.style.fontSize = '16px';

        // Удаление элемента при клике на корзину
        deleteButton.addEventListener('click', () => {
            newTask.remove();
        });

        // 4. Собираем всё вместе и добавляем на страницу
        newTask.appendChild(taskContent);
        newTask.appendChild(deleteButton);
        taskList.appendChild(newTask);
        
        // Очищаем поле ввода
        taskInput.value = '';
    }
}

// Слушатели событий остаются прежними
button.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addTask();
    }
});
