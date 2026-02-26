
document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    let tasks = [];

    function addTask() {
        const textTask = taskInput.value.trim();
        if (textTask === '') {
            alert('Введите задачу');
            return;
        }
        const task = {
            id: Date.now(),
            text: textTask,
            completed: false
        };
        tasks.push(task);
        renderTasks();
        taskInput.value = '';
    }

    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="task-text${task.completed ? ' completed' : ''}">${task.text}</span>
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <button class="delete-btn" data-id="${task.id}">Удалить</button>
            `;
            taskList.appendChild(li);
        });
    }

    function deleteTask(taskId) {
        tasks = tasks.filter(task => task.id !== taskId);
        renderTasks();
    }

    addTaskBtn.addEventListener('click', addTask);
    window.addEventListener('load', renderTasks);


    // Обработка изменения чекбокса
    taskList.addEventListener('change', function(e) {
        if (e.target.classList.contains('task-checkbox')) {
            const taskId = Number(e.target.closest('li').querySelector('.delete-btn').dataset.id);
            const isCompleted = e.target.checked;

            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = isCompleted;

                const taskTextElement = e.target.previousElementSibling;
                
                if (taskTextElement) {
                    taskTextElement.classList.toggle('completed', isCompleted);
                }
                renderTasks();
            }
        }
    });

    // Обработка удаления задачи
    taskList.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const taskId = Number(e.target.dataset.id);
            deleteTask(taskId);
        }
    });
});