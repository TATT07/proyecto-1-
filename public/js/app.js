const API = 'https://todoapitest.juansegaliz.com/todos';
const el = {
  list: document.getElementById('list'),
  msg: document.getElementById('msg'),
  form: document.getElementById('form'),
  id: document.getElementById('id'),
  title: document.getElementById('title'),
  desc: document.getElementById('desc'),
  completed: document.getElementById('completed'),
  clear: document.getElementById('clear')
};

async function request(url, options = {}) {
  try {
    const resp = await fetch(url, options);
    if (resp.status === 204) return null;
    const body = await resp.json();
    if (!resp.ok) throw body;
    return (body && body.data !== undefined) ? body.data : body;
  } catch (err) {
    el.msg.textContent = 'Error: ' + (err.message || JSON.stringify(err));
    console.error(err);
    throw err;
  }
}

// CRUD adaptado
async function listarTodos() {
  el.list.innerHTML = '<li>Cargando...</li>';
  try {
    const data = await request(API);
    const todos = Array.isArray(data) ? data : [];
    el.list.innerHTML = '';
    if (todos.length === 0) {
      el.list.innerHTML = '<li>Sin tareas</li>';
      return;
    }
    todos.forEach(t => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div>
          <strong>${esc(t.title)}</strong><br>
          <small>${esc(t.description || '')}</small>
        </div>
        <div>
          <button data-id="${t.id}" class="view">Ver</button>
          <button data-id="${t.id}" class="edit">Editar</button>
          <button data-id="${t.id}" class="del">Eliminar</button>
        </div>
      `;
      el.list.appendChild(li);
    });
  } catch (e) {
    el.list.innerHTML = '<li>Error cargando datos</li>';
  }
}

async function obtenerUno(id) {
  try {
    const body = await fetch(`${API}/${id}`);
    const parsed = await body.json();
    return parsed && parsed.data ? parsed.data : parsed;
  } catch (e) {
    throw e;
  }
}

async function crearTodo(payload) {
  const body = {
    title: payload.title,
    description: payload.description,
    isCompleted: !!payload.completed
  };
  // POST
  const resp = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const parsed = await resp.json();
  if (!resp.ok) throw parsed;
  return parsed.data ?? parsed;
}

async function actualizarTodo(id, payload) {
  const body = {
    title: payload.title,
    description: payload.description,
    isCompleted: !!payload.completed
  };
  const resp = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const parsed = await resp.json();
  if (!resp.ok) throw parsed;
  return parsed.data ?? parsed;
}

async function eliminarTodo(id) {
  const resp = await fetch(`${API}/${id}`, { method: 'DELETE' });
  if (!resp.ok) {
    const parsed = await resp.json().catch(() => null);
    throw parsed || new Error('Error al eliminar');
  }
  return null;
}

function esc(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

el.form.addEventListener('submit', async e => {
  e.preventDefault();
  el.msg.textContent = '';
  const payload = {
    title: el.title.value.trim(),
    description: el.desc.value.trim(),
    completed: el.completed.checked
  };
  if (!payload.title) {
    el.msg.textContent = 'El título es obligatorio';
    return;
  }
  try {
    if (el.id.value) {
      await actualizarTodo(el.id.value, payload);
      el.msg.textContent = 'Tarea actualizada';
    } else {
      await crearTodo(payload);
      el.msg.textContent = 'Tarea creada';
    }
    el.form.reset();
    el.id.value = '';
    listarTodos();
  } catch (err) {
    console.error(err);
    el.msg.textContent = 'Error al guardar';
  }
});

el.clear.addEventListener('click', () => {
  el.form.reset();
  el.id.value = '';
  el.msg.textContent = '';
});

el.list.addEventListener('click', async e => {
  if (!e.target.matches('button')) return;
  const id = e.target.dataset.id;
  if (e.target.classList.contains('view')) {
    try {
      const t = await obtenerUno(id);
      const item = t && t.data ? t.data : t;
      el.msg.textContent = `Ver: ${item.title} - ${item.description || ''} - Completado: ${item.isCompleted}`;
    } catch (e) { console.error(e); el.msg.textContent = 'Error al obtener'; }
  } else if (e.target.classList.contains('edit')) {
    try {
      const t = await obtenerUno(id);
      const item = t && t.data ? t.data : t;
      el.id.value = item.id;
      el.title.value = item.title;
      el.desc.value = item.description || '';
      el.completed.checked = !!item.isCompleted;
      el.msg.textContent = 'Editando...';
    } catch (e) { console.error(e); el.msg.textContent = 'Error al obtener'; }
  } else if (e.target.classList.contains('del')) {
    if (!confirm('¿Eliminar esta tarea?')) return;
    try {
      await eliminarTodo(id);
      el.msg.textContent = 'Tarea eliminada';
      listarTodos();
    } catch (e) { console.error(e); el.msg.textContent = 'Error al eliminar'; }
  }
});

listarTodos();
