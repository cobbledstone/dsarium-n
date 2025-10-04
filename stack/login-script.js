// DSArium Auth Interactions

const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const yearEl = document.getElementById('year');

yearEl.textContent = new Date().getFullYear();

function switchTo(which) {
  if (which === 'login') {
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
  } else {
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
  }
}

document.querySelectorAll('[data-switch]')
  .forEach(btn => btn.addEventListener('click', () => switchTo(btn.dataset.switch)));

// Demo-only: prevent page reload and show a little pixel toast
function showToast(message, type = 'ok') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('in'), 30);
  setTimeout(() => {
    t.classList.remove('in');
    setTimeout(() => t.remove(), 250);
  }, 2200);
}

// Basic client validation for signup
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('su-username').value.trim();
  const p = document.getElementById('su-password').value;
  const c = document.getElementById('su-confirm').value;
  
  if (p !== c) {
    showToast('Runes mismatch: passwords differ', 'err');
    return;
  }
  if (u.length < 3 || p.length < 6) {
    showToast('Forge stronger credentials', 'err');
    return;
  }
  
  // Store user session
  localStorage.setItem('dsarium_user', u);
  localStorage.setItem('dsarium_authenticated', 'true');
  
  showToast('Guild created! Entering realm...');
  
  // Redirect to avatar selection page after 1 second
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('li-username').value.trim();
  const p = document.getElementById('li-password').value;
  
  if (!u || !p) {
    showToast('Missing sigils: fill all fields', 'err');
    return;
  }
  
  // Store user session
  localStorage.setItem('dsarium_user', u);
  localStorage.setItem('dsarium_authenticated', 'true');
  
  showToast('Portal opening...');
  
  // Redirect to avatar selection page after 1 second
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
});

// Minimal inline styles for toast to keep CSS scoped here
const toastStyle = document.createElement('style');
toastStyle.textContent = `
.toast { position: fixed; left: 50%; top: 18px; transform: translateX(-50%) scale(0.96); padding: 10px 12px; border: 3px solid #a892ff; border-radius: 6px; background: rgba(22,16,40,0.92); color: #e9e7ff; font-family: 'Press Start 2P', monospace; font-size: 10px; opacity: 0; transition: opacity .18s ease, transform .18s ease; z-index: 3; box-shadow: 0 6px 0 rgba(42,166,173,0.45), 0 0 16px rgba(124,247,255,0.25); }
.toast.in { opacity: 1; transform: translateX(-50%) scale(1); }
.toast.err { border-color: #ff6b6b; box-shadow: 0 6px 0 rgba(255,107,107,0.45), 0 0 16px rgba(255,107,107,0.35); }
`;
document.head.appendChild(toastStyle);
