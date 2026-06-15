const taskInput = document.getElementById('taskInput');
const taskDate = document.getElementById('taskDate');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const emptyState = document.getElementById('emptyState');

let tasks = [];

window.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  renderTasks();
});

addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  const taskDueDate = taskDate.value;

  if (!taskText) {
    alert('Please enter a task before adding.');
    taskInput.focus();
    return;
  }

  if (!taskDueDate) {
    alert('Please select a due date for the task.');
    taskDate.focus();
    return;
  }

  addTask(taskText, taskDueDate);
  taskInput.value = '';
  taskDate.value = '';
  taskInput.focus();
});

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTaskBtn.click();
  }
});

function addTask(text, dueDate) {
  const newTask = {
    id: Date.now().toString(),
    text,
    dueDate,
    completed: false,
  };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function toggleComplete(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = localStorage.getItem('todoTasks');
  if (savedTasks) {
    try {
      tasks = JSON.parse(savedTasks);
    } catch (error) {
      tasks = [];
      console.error('Error parsing tasks from localStorage', error);
    }
  }
}

function renderTasks() {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    emptyState.style.display = 'block';
    taskCount.textContent = '0 tasks';
    return;
  }

  emptyState.style.display = 'none';

  tasks.forEach((task) => {
    const listItem = document.createElement('li');
    listItem.className = 'task-item';

    const label = document.createElement('label');
    label.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleComplete(task.id));

    const title = document.createElement('p');
    title.className = 'task-title';
    title.textContent = task.text;
    if (task.completed) {
      title.classList.add('completed');
    }

    const dateLabel = document.createElement('span');
    dateLabel.className = 'task-date';
    dateLabel.textContent = formatDate(task.dueDate);

    label.appendChild(checkbox);
    label.appendChild(title);
    label.appendChild(dateLabel);

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    listItem.appendChild(label);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });

  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}
