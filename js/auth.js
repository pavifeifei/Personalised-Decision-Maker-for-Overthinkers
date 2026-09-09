/**
 * auth.js — local-only user accounts using localStorage
 * No external services. Everything stays in the browser.
 */

const USERS_KEY   = 'dm_users';
const SESSION_KEY = 'dm_session';

// ── User store ────────────────────────────────────────────────────────────────
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } catch { return {}; }
}
function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }

// Simple obfuscation (not cryptographic — this is a local-only app)
function hashPw(pw) {
  let h = 5381;
  for (let i = 0; i < pw.length; i++) h = ((h << 5) + h) ^ pw.charCodeAt(i);
  return (h >>> 0).toString(36);
}

// ── Session ───────────────────────────────────────────────────────────────────
function getSession() {
  try {
    const s = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY + '_remember');
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

function setSession(username, remember) {
  const data = JSON.stringify({ username, ts: Date.now() });
  sessionStorage.setItem(SESSION_KEY, data);
  if (remember) localStorage.setItem(SESSION_KEY + '_remember', data);
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY + '_remember');
}

function isLoggedIn() { return !!getSession(); }
function currentUser() { return getSession()?.username || null; }

// ── Validation ────────────────────────────────────────────────────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(pw) {
  return {
    length:  pw.length >= 8,
    upper:   /[A-Z]/.test(pw),
    lower:   /[a-z]/.test(pw),
    number:  /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  };
}

function passwordStrength(pw) {
  const v = validatePassword(pw);
  const score = Object.values(v).filter(Boolean).length;
  if (score <= 2) return 'weak';
  if (score <= 4) return 'medium';
  return 'strong';
}

function allReqsMet(pw) {
  return Object.values(validatePassword(pw)).every(Boolean);
}

// ── Signup ────────────────────────────────────────────────────────────────────
function signup(email, password) {
  if (!validateEmail(email))   return { ok: false, msg: 'Please enter a valid email address.' };
  if (!allReqsMet(password))   return { ok: false, msg: 'Password does not meet all requirements.' };

  const users = getUsers();
  if (users[email.toLowerCase()]) return { ok: false, msg: 'An account with this email already exists.' };

  users[email.toLowerCase()] = {
    email,
    username: email.split('@')[0],
    password: hashPw(password),
    createdAt: Date.now()
  };
  saveUsers(users);
  setSession(users[email.toLowerCase()].username, false);
  return { ok: true, username: users[email.toLowerCase()].username };
}

// ── Login ─────────────────────────────────────────────────────────────────────
function login(email, password, remember) {
  const users = getUsers();
  const user  = users[email.toLowerCase()];
  if (!user)                        return { ok: false, msg: 'No account found with this email.' };
  if (user.password !== hashPw(password)) return { ok: false, msg: 'Incorrect password. Try again.' };
  setSession(user.username, remember);
  return { ok: true, username: user.username };
}

// ── Logout ────────────────────────────────────────────────────────────────────
function logout() {
  clearSession();
  window.location.href = getBasePath() + 'pages/login.html';
}

// ── Forgot password (simulated) ───────────────────────────────────────────────
function requestReset(email) {
  const users = getUsers();
  if (!users[email.toLowerCase()]) return { ok: false, msg: 'No account found with this email.' };
  // Simulate sending — store a token locally
  const token = Math.random().toString(36).slice(2, 10).toUpperCase();
  localStorage.setItem('dm_reset_' + email.toLowerCase(), JSON.stringify({ token, ts: Date.now() }));
  return { ok: true, token }; // token shown in UI for demo
}

function resetPassword(email, token, newPw) {
  const stored = JSON.parse(localStorage.getItem('dm_reset_' + email.toLowerCase()) || 'null');
  if (!stored || stored.token !== token) return { ok: false, msg: 'Invalid reset code.' };
  if (Date.now() - stored.ts > 15 * 60 * 1000) return { ok: false, msg: 'Reset code expired. Please try again.' };
  if (!allReqsMet(newPw)) return { ok: false, msg: 'Password does not meet all requirements.' };

  const users = getUsers();
  if (!users[email.toLowerCase()]) return { ok: false, msg: 'Account not found.' };
  users[email.toLowerCase()].password = hashPw(newPw);
  saveUsers(users);
  localStorage.removeItem('dm_reset_' + email.toLowerCase());
  return { ok: true };
}

// ── Route guards ──────────────────────────────────────────────────────────────
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = getBasePath() + 'pages/login.html';
    return false;
  }
  return true;
}

function redirectIfLoggedIn(dest) {
  if (isLoggedIn()) {
    window.location.href = dest || getBasePath() + 'app.html';
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function getBasePath() {
  // Works whether opened from root or pages/ subdirectory
  const path = window.location.pathname;
  return path.includes('/pages/') ? '../' : './';
}
