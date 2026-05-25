const tasksContainer = document.getElementById('tasks-container');

function addTask() {

    const taskInput = document.getElementById('taskInput');
    const deadlineInput = document.getElementById('deadlineInput');
    const statusInput = document.getElementById('statusInput');

    const taskName = taskInput.value;
    const deadline = deadlineInput.value;
    const status = statusInput.value;

    if(taskName === '' || deadline === '') {
        alert('Please fill all fields');
        return;
    }

    const taskCard = document.createElement('div');

    taskCard.classList.add('task-card');

    taskCard.innerHTML = `
        <h3>${taskName}</h3>
        <p><strong>Deadline:</strong> ${deadline}</p>
        <p><strong>Status:</strong> ${status}</p>
        <button onclick="deleteTask(this)">Delete Task</button>
    `;

    tasksContainer.appendChild(taskCard);

    taskInput.value = '';
    deadlineInput.value = '';
}

function deleteTask(button) {

    button.parentElement.remove();
}
