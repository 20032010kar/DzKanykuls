'use strict';

const form = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');
const themeToggle = document.getElementById('themeToggle');

const fields = ['title', 'desc', 'deadline'];
fields.forEach(id => {
    const el = document.getElementById(id);
    el.value = localStorage.getItem(id) || '';
    el.addEventListener('input', () => localStorage.setItem(id, el.value));
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTask = {
        title: document.getElementById('title').value,
        desc: document.getElementById('desc').value,
        deadline: document.getElementById('deadline').value,
        isImportant: document.getElementById('isImportant').checked,
        created: new Date().toLocaleDateString()
    };
    
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    fields.forEach(id => { localStorage.removeItem(id); document.getElementById(id).value = ''; });
    document.getElementById('isImportant').checked = false;
    renderTasks();
});

function renderTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    
    tasksList.innerHTML = tasks.map(({ title, desc, created, deadline }) => `
        <div class="task-card">
            <h3>${title}</h3>
            <p>${desc}</p>
            <small>Створено: ${created} | Дедлайн: ${deadline}</small>
        </div>
    `).join('');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
}

renderTasks();

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTask = {
        title: document.getElementById('title').value,
        desc: document.getElementById('desc').value,
        deadline: document.getElementById('deadline').value,
        created: new Date().toLocaleDateString()
    };
    
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    fields.forEach(id => { localStorage.removeItem(id); document.getElementById(id).value = ''; });
    renderTasks();
});