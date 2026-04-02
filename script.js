let currentRole = '';

function showLogin() {
  document.getElementById('hero').style.display = 'none';
  document.getElementById('login').classList.remove('hidden');
}

function setRole(role) {
  currentRole = role;
  document.querySelectorAll('.role-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

function doLogin() {
  if (!currentRole) return alert('Select role!');
  document.getElementById('login').style.display = 'none';
  document.getElementById('dashboard').classList.remove('hidden');
  document.getElementById('role-display').textContent = currentRole.toUpperCase();
}

function logout() {
  location.reload();
}

function editItem(id) {
  alert('Edit item ' + id);
}

function addNewItem() {
  alert('Add new item');
}

function toggleDark() {
  document.body.classList.toggle('dark');
}

