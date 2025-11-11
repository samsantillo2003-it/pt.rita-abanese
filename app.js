(() => {
  const STORAGE_KEY = 'todo-items';

  /** State */
  let tasks = loadTasks();
  let currentFilter = 'all'; // 'all' | 'active' | 'completed'

  /** Elements */
  const form = document.getElementById('task-form');
  const input = document.getElementById('task-input');
  const list = document.getElementById('todo-list');
  const filterAll = document.getElementById('filter-all');
  const filterActive = document.getElementById('filter-active');
  const filterCompleted = document.getElementById('filter-completed');
  const itemsLeftEl = document.getElementById('items-left');
  const clearCompletedBtn = document.getElementById('clear-completed');

  /** Init */
  render();

  /** Events */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    addTask(title);
    input.value = '';
    input.focus();
  });

  filterAll.addEventListener('change', () => { if (filterAll.checked) setFilter('all'); });
  filterActive.addEventListener('change', () => { if (filterActive.checked) setFilter('active'); });
  filterCompleted.addEventListener('change', () => { if (filterCompleted.checked) setFilter('completed'); });

  clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.completed);
    persist();
    render();
  });

  list.addEventListener('click', (e) => {
    const target = e.target;
    const li = target.closest('li.todo-item');
    if (!li) return;
    const id = li.dataset.id;

    if (target.matches('input[type="checkbox"]')) {
      toggleTask(id, target.checked);
    }
    if (target.matches('.icon-btn.delete')) {
      deleteTask(id);
    }
    if (target.matches('.icon-btn.edit')) {
      startEditing(li, id);
    }
    if (target.matches('.todo-title')) {
      // Allow double-click on title to edit
      // If the click is a double-click, start editing
      // Use a small timeout to detect double clicks without interfering single clicks
    }
  });

  list.addEventListener('dblclick', (e) => {
    const titleEl = e.target.closest('.todo-title');
    if (!titleEl) return;
    const li = titleEl.closest('li.todo-item');
    const id = li?.dataset.id;
    if (!id) return;
    startEditing(li, id);
  });

  /** Functions */
  function addTask(title) {
    const task = {
      id: String(Date.now() + Math.random()),
      title,
      completed: false,
      createdAt: Date.now(),
    };
    tasks.unshift(task);
    persist();
    render();
  }

  function toggleTask(id, completed) {
    const i = tasks.findIndex(t => t.id === id);
    if (i >= 0) {
      tasks[i].completed = Boolean(completed);
      persist();
      render();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    persist();
    render();
  }

  function startEditing(li, id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const titleEl = li.querySelector('.todo-title');
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'edit-input';
    editInput.value = task.title;
    editInput.setAttribute('aria-label', 'Edit task');

    // Replace title with input
    titleEl.replaceWith(editInput);
    editInput.focus();
    // Move cursor to end
    editInput.selectionStart = editInput.selectionEnd = editInput.value.length;

    const finish = (commit) => {
      if (commit) {
        const newTitle = editInput.value.trim();
        if (newTitle) {
          task.title = newTitle;
          persist();
        }
      }
      // Restore title element
      const newTitleEl = createTitle(task);
      editInput.replaceWith(newTitleEl);
      updateItemsLeft();
    };

    editInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') finish(true);
      if (ev.key === 'Escape') finish(false);
    });
    editInput.addEventListener('blur', () => finish(true));
  }

  function setFilter(f) {
    currentFilter = f;
    render();
  }

  function render() {
    list.innerHTML = '';
    const filtered = filterTasks(tasks, currentFilter);
    for (const t of filtered) {
      list.appendChild(renderItem(t));
    }
    updateItemsLeft();
  }

  function filterTasks(arr, filter) {
    if (filter === 'active') return arr.filter(t => !t.completed);
    if (filter === 'completed') return arr.filter(t => t.completed);
    return arr;
  }

  function renderItem(task) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', task.completed ? 'Mark as active' : 'Mark as completed');

    const titleEl = createTitle(task);

    const actions = document.createElement('div');
    actions.className = 'todo-actions';
    const editBtn = document.createElement('button');
    editBtn.className = 'icon-btn edit';
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn delete';
    delBtn.type = 'button';
    delBtn.textContent = 'Delete';

    actions.append(editBtn, delBtn);
    li.append(checkbox, titleEl, actions);
    return li;
  }

  function createTitle(task) {
    const titleEl = document.createElement('span');
    titleEl.className = 'todo-title' + (task.completed ? ' completed' : '');
    titleEl.textContent = task.title;
    return titleEl;
  }

  function updateItemsLeft() {
    const count = tasks.filter(t => !t.completed).length;
    itemsLeftEl.textContent = `${count} item${count === 1 ? '' : 's'} left`;
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      // Silently ignore storage failures (e.g., private mode)
    }
  }

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
})();