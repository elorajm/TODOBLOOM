const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const progressText = document.getElementById('progressText');
const barFill = document.getElementById('barFill');
const garden = document.getElementById('garden');

let tasks = [];
let completedCount = 0;

// Pool of flower emojis
const flowerTypes = ["🌸", "🌻", "🌷", "🌼", "🌹","🌺"];

function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.done).length;

  progressText.textContent = `${completed}/${total}`;
  barFill.style.width = total ? `${(completed / total) * 100}%` : '0%';

  if (completed > completedCount) {
    let newFlowers = completed - completedCount;
    for (let i = 0; i < newFlowers; i++) {
      addFlower();
    }
  }
  completedCount = completed;
}

function addFlower() {
  const flowerSpan = document.createElement("span");
  flowerSpan.classList.add("flower");
  flowerSpan.textContent = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
  garden.appendChild(flowerSpan);
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task' + (task.done ? ' done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.onclick = () => {
      tasks[index].done = !tasks[index].done;
      renderTasks();
    };

    const span = document.createElement('span');
    span.textContent = task.text;

    const editBtn = document.createElement('button');
    editBtn.innerHTML = '✏️';

    editBtn.onclick = () => {
      const newText = prompt('Edit task:', task.text);
      if (newText) {
        tasks[index].text = newText;
        renderTasks();
      }
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateProgress();
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText) {
    tasks.push({ text: taskText, done: false });
    taskInput.value = '';
    renderTasks();
  }
}

addTaskBtn.onclick = addTask;
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

renderTasks();
