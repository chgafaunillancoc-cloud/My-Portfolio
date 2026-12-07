// ---- Theme toggle (dark by default, remembers the visitor's choice) ----
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

function applyTheme(theme) {
  root.setAttribute('data-bs-theme', theme);
  themeBtn.innerHTML = theme === 'dark'
    ? '<i class="bi bi-moon-stars"></i>'
    : '<i class="bi bi-sun"></i>';
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) { /* storage unavailable */ }
applyTheme(saved === 'light' ? 'light' : 'dark');

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// ---- Footer year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Contact form: validate, then open the visitor's email app ----
const MY_EMAIL = 'you@example.com'; // change to your own address

const form = document.getElementById('contactForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
  window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + subject + '&body=' + body;
});

// ---- Close the mobile menu after tapping a link ----
document.querySelectorAll('#mainNav .nav-link, #mainNav .btn').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('mainNav');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});