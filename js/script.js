// ===== GREETING & CLOCK =====
const clockEl = document.getElementById('clock');
const dateEl = document.getElementById('date');
const greetingEl = document.getElementById('greeting');
const greetingNameEl = document.getElementById('greetingName');
const nameInput = document.getElementById('userNameInput');
const saveNameBtn = document.getElementById('saveNameBtn');

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('en-GB');
  dateEl.textContent = now.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const hour = now.getHours();
  let greeting = 'Good Evening';
  if (hour < 12) greeting = 'Good Morning';
  else if (hour < 15) greeting = 'Good Afternoon';
  else if (hour < 18) greeting = 'Good Evening';
  else greeting = 'Good Night';
  greetingEl.textContent = greeting;
}
setInterval(updateClock, 1000);
updateClock();

// Custom name in greeting (Challenge)
function loadUserName() {
  const savedName = localStorage.getItem('userName');
  if (savedName) {
    greetingNameEl.textContent = ', ' + savedName;
    nameInput.value = savedName;
  }
}
saveNameBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem('userName', name);
    greetingNameEl.textContent = ', ' + name;
  }
});
loadUserName();

// ===== DARK / LIGHT MODE (Challenge) =====
const themeToggle = document.getElementById('themeToggle');
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    document.body.classList.remove('dark');
    themeToggle.textContent = '🌙 Dark Mode';
  }
}
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.contains('dark');
  const newTheme = isDark ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
});

// ===== FOCUS TIMER =====
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const pomodoroMinutesInput = document.getElementById('pomodoroMinutes');
const setPomodoroBtn = document.getElementById('setPomodoroBtn');

let totalSeconds = 25 * 60;
let timerInterval = null;

function renderTimer() {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${seconds}`;
}
renderTimer();

startBtn.addEventListener('click', () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      renderTimer();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert('Waktu fokus selesai!');
    }
  }, 1000);
});

stopBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  const mins = parseInt(pomodoroMinutesInput.value) || 25;
  totalSeconds = mins * 60;
  renderTimer();
});

// Change Pomodoro time (Challenge, opsional tambahan)
setPomodoroBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  const mins = parseInt(pomodoroMinutesInput.value) || 25;
  totalSeconds = mins * 60;
  renderTimer();
});

// ===== TO-DO LIST =====
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      tasks[index].done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = task.text;

    const actions = document.createElement('div');
    actions.classList.add('task-actions');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('edit-btn');
    editBtn.addEventListener('click', () => {
      const newText = prompt('Edit task:', task.text);
      if (newText && newText.trim()) {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
      }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  // Prevent duplicate tasks (Challenge)
  const isDuplicate = tasks.some(
    (t) => t.text.toLowerCase() === text.toLowerCase()
  );
  if (isDuplicate) {
    alert('Task ini sudah ada di daftar!');
    return;
  }

  tasks.push({ text, done: false });
  saveTasks();
  renderTasks();
  taskInput.value = '';
}

renderTasks();

// ===== QUICK LINKS =====
const linkName = document.getElementById('linkName');
const linkUrl = document.getElementById('linkUrl');
const addLinkBtn = document.getElementById('addLinkBtn');
const linkList = document.getElementById('linkList');

let links = JSON.parse(localStorage.getItem('links')) || [
  { name: 'Google', url: 'https://google.com' },
  { name: 'Gmail', url: 'https://gmail.com' },
  { name: 'Calendar', url: 'https://calendar.google.com' }
];

function saveLinks() {
  localStorage.setItem('links', JSON.stringify(links));
}

function renderLinks() {
  linkList.innerHTML = '';
  links.forEach((link, index) => {
    const item = document.createElement('div');
    item.classList.add('link-item');

    const label = document.createElement('span');
    label.textContent = link.name;
    label.addEventListener('click', () => {
      let url = link.url;
      if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
      window.open(url, '_blank');
    });

    const removeBtn = document.createElement('button');
    removeBtn.textContent = '✕';
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      links.splice(index, 1);
      saveLinks();
      renderLinks();
    });

    item.appendChild(label);
    item.appendChild(removeBtn);
    linkList.appendChild(item);
  });
}

addLinkBtn.addEventListener('click', () => {
  const name = linkName.value.trim();
  const url = linkUrl.value.trim();
  if (!name || !url) return;
  links.push({ name, url });
  saveLinks();
  renderLinks();
  linkName.value = '';
  linkUrl.value = '';
});

renderLinks();