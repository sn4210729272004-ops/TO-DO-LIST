const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const taskCount = document.getElementById('taskCount');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');


addBtn.addEventListener('click', () => {
    const text = input.value;
    if (text === '') return;

    const li = document.createElement('li');
    li.className = 'todo-item';
    li.innerHTML = `<span>${text}</span> <button onclick="this.parentElement.remove(); updateCount();">X</button>`;


    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        updateCount();
    });

    todoList.appendChild(li);
    input.value = '';
    updateCount();
});


function updateCount() {
    const count = document.querySelectorAll('.todo-item:not(.completed)').length;
    taskCount.innerText = `${count} tasks remaining`;
}


filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {

        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        const items = document.querySelectorAll('.todo-item');

        items.forEach(item => {
            const isCompleted = item.classList.contains('completed');

            if (filter === 'all') {
                item.style.display = 'flex';
            } else if (filter === 'active') {
                item.style.display = isCompleted ? 'none' : 'flex';
            } else if (filter === 'completed') {
                item.style.display = isCompleted ? 'flex' : 'none';
            }
        });
    });
});


clearCompletedBtn.addEventListener('click', () => {
    const completedItems = document.querySelectorAll('.todo-item.completed');
    completedItems.forEach(item => item.remove());
    updateCount();
});