/* HTML PAGE — Form Demo */

// Stops the form from refreshing the page and shows a quick "submitted" message
function handleFormSubmit(event) {
  event.preventDefault();
  var successMsg = document.getElementById('form-success');
  if (successMsg) {
    successMsg.style.display = 'block';
    setTimeout(function() {
      successMsg.style.display = 'none';
    }, 3000);
  }
}

/* CSS PAGE — Flexbox Interactive Demo */

var currentJustify = 'flex-start';
var currentAlign   = 'flex-start';

// Updates the flex container live and highlights the active buttons
function setFlex(type, value) {
  var container = document.getElementById('flexDemo');
  var codeEl    = document.getElementById('flexCode');
  if (!container) return;

  if (type === 'justify') {
    currentJustify = value;
    container.style.justifyContent = value;

    var justifyIds  = ['jc-start','jc-center','jc-end','jc-sb','jc-sa'];
    var justifyVals = ['flex-start','center','flex-end','space-between','space-around'];
    justifyIds.forEach(function(id, i) {
      var btn = document.getElementById(id);
      if (btn) btn.classList.toggle('active', justifyVals[i] === value);
    });
  }

  if (type === 'align') {
    currentAlign = value;
    container.style.alignItems = value;

    var alignIds  = ['ai-start','ai-center','ai-end','ai-stretch'];
    var alignVals = ['flex-start','center','flex-end','stretch'];
    alignIds.forEach(function(id, i) {
      var btn = document.getElementById(id);
      if (btn) btn.classList.toggle('active', alignVals[i] === value);
    });
  }

  // Keep the little code snippet in sync with whatever was just clicked
  if (codeEl) {
    codeEl.textContent =
      'display: flex; justify-content: ' + currentJustify +
      '; align-items: ' + currentAlign + ';';
  }
}

/* JS PAGE — Counter Demo */

(function initCounter() {
  var count    = 0;
  var display  = document.getElementById('counterDisplay');
  var incBtn   = document.getElementById('incBtn');
  var decBtn   = document.getElementById('decBtn');
  var resetBtn = document.getElementById('resetBtn');

  if (!display) return; // not on this page, skip

  function updateDisplay() {
    display.textContent = count;
    // little colour hint: blue for positive, red for negative
    if (count > 0) {
      display.style.color = '#1877f2';
    } else if (count < 0) {
      display.style.color = '#e02020';
    } else {
      display.style.color = '#050505';
    }
  }

  if (incBtn)   incBtn.addEventListener('click', function() { count++; updateDisplay(); });
  if (decBtn)   decBtn.addEventListener('click', function() { count--; updateDisplay(); });
  if (resetBtn) resetBtn.addEventListener('click', function() { count = 0; updateDisplay(); });
})();

/* JS PAGE — To-Do List */

(function initTodo() {
  var tasks   = [];
  var input   = document.getElementById('todoInput');
  var addBtn  = document.getElementById('todoAdd');
  var listEl  = document.getElementById('todoList');
  var countEl = document.getElementById('todoCount');

  if (!listEl || !countEl) return; // not on this page, skip

  // Rebuilds the whole list from the tasks array every time something changes
  function renderList() {
    listEl.innerHTML = '';
    tasks.forEach(function(task, index) {
      var li = document.createElement('li');
      if (task.done) li.classList.add('done');

      var span = document.createElement('span');
      span.textContent = task.text;
      span.style.flex = '1';

      var checkBtn = document.createElement('button');
      checkBtn.textContent = task.done ? 'Undo' : '✓';
      checkBtn.className = 'todo-check';
      checkBtn.addEventListener('click', function() {
        tasks[index].done = !tasks[index].done;
        renderList();
      });

      var delBtn = document.createElement('button');
      delBtn.textContent = '✕';
      delBtn.className = 'todo-del';
      delBtn.addEventListener('click', function() {
        tasks.splice(index, 1);
        renderList();
      });

      li.appendChild(span);
      li.appendChild(checkBtn);
      li.appendChild(delBtn);
      listEl.appendChild(li);
    });

    var remaining = tasks.filter(function(t) { return !t.done; }).length;
    countEl.textContent =
      tasks.length + ' task' + (tasks.length !== 1 ? 's' : '') +
      ' · ' + remaining + ' remaining';
  }

  function addTask() {
    var text = input.value.trim();
    if (!text) return;
    tasks.push({ text: text, done: false });
    input.value = '';
    renderList();
  }

  if (addBtn) addBtn.addEventListener('click', addTask);
  if (input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') addTask();
    });
  }

  // A couple of starter tasks so the list isn't empty on load
  tasks = [
    { text: 'Learn HTML semantics', done: true },
    { text: 'Build a responsive layout with CSS Grid', done: false },
    { text: 'Add Bootstrap components to a project', done: false }
  ];

  renderList();
})();
