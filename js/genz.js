/**
 * genz.js — Gen Z features
 * Mood, Overthinking Meter, Nudge, Quotes, Decision Types, Bookmarks, Focus Mode, Theme
 */

// ── Mood ──────────────────────────────────────────────────────────────────────
const MOODS = [
  { id: 'stressed',    label: '😤 Stressed' },
  { id: 'confused',   label: '😵 Confused' },
  { id: 'productive', label: '⚡ Productive' },
  { id: 'emotional',  label: '🥺 Emotional' },
  { id: 'lazy',       label: '🛋️ Lazy' },
  { id: 'energetic',  label: '🚀 Energetic' },
];

let currentMood = null;

function renderMoodBar(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="mood-bar-label">How are you feeling right now?</div>
    <div class="mood-options">
      ${MOODS.map(m => `<button class="mood-btn${currentMood === m.id ? ' active' : ''}" data-mood="${m.id}">${m.label}</button>`).join('')}
    </div>`;
  el.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentMood = btn.dataset.mood;
      el.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateOverthinkMeter();
    });
  });
}

// ── Overthinking meter ────────────────────────────────────────────────────────
let decideAttempts = 0;
const OVERTHINK_STAGES = ['Chill 😌', 'Thinking 🤔', 'Overthinking 😰', 'Existential Crisis 🌀'];

function incrementOverthink() {
  decideAttempts = Math.min(decideAttempts + 12, 100);
  updateOverthinkMeter();
}

function resetOverthinkMeter() {
  decideAttempts = Math.max(0, decideAttempts - 20);
  updateOverthinkMeter();
}

function updateOverthinkMeter() {
  const fill  = document.getElementById('overthinkFill');
  const level = document.getElementById('overthinkLevel');
  if (!fill || !level) return;
  const pct   = decideAttempts;
  const stage = pct < 25 ? 0 : pct < 50 ? 1 : pct < 80 ? 2 : 3;
  fill.style.width  = pct + '%';
  level.textContent = OVERTHINK_STAGES[stage];
}

// ── Nudge ─────────────────────────────────────────────────────────────────────
const NUDGES = [
  '💧 Drink some water first',
  '📚 Study for 25 minutes (Pomodoro it)',
  '🏃 Go for a 10-minute walk',
  '📞 Call your parents — they miss you',
  '😴 Take a 20-minute power nap',
  '🌿 Touch some grass. Seriously.',
  '🎯 Enter focus mode and get one thing done',
  '🏋️ Do 10 push-ups right now',
  '📓 Write 3 things you\'re grateful for',
  '🎨 Work on that side project for 30 mins',
  '🧘 Box breathe for 2 minutes',
  '📵 Put your phone face-down for an hour',
  '🍎 Eat something that isn\'t junk food',
  '🎵 Put on a focus playlist and lock in',
  '✉️ Reply to that message you\'ve been avoiding',
  '🛁 Take a shower. You know why.',
  '📖 Read 10 pages of anything',
  '🌙 Sleep. Tomorrow is a new day.',
];

function getRandomNudge() {
  return NUDGES[Math.floor(Math.random() * NUDGES.length)];
}

// ── Decision personality types ────────────────────────────────────────────────
const DECISION_TYPES = [
  { label: '🌀 Chaos Thinker',        test: (m, s) => m === 'savage' && s === 'weak' },
  { label: '🧊 Calm Strategist',      test: (m, s) => m === 'logical' && s === 'strong' },
  { label: '🌙 Midnight Overthinker', test: (m, s) => s === 'weak' },
  { label: '🤖 Rational Analyzer',    test: (m, s) => m === 'logical' },
  { label: '💖 Emotion Driven',       test: (m, s) => m === 'emotional' },
  { label: '⏰ Last Minute Legend',   test: (m, s) => m === 'savage' && s === 'strong' },
  { label: '⚡ Decisive AF',          test: (m, s) => s === 'strong' },
  { label: '🎭 Main Character Energy',test: (m, s) => m === 'emotional' && s === 'strong' },
];

function getDecisionType(mode, strength) {
  return (DECISION_TYPES.find(t => t.test(mode, strength)) || DECISION_TYPES[2]).label;
}

// ── Quotes ────────────────────────────────────────────────────────────────────
const QUOTES = [
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Stop overthinking. You can't control everything, just let it be.", author: "Unknown" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Clarity comes from action, not thought.", author: "Unknown" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "You are one decision away from a completely different life.", author: "Unknown" },
  { text: "Be the energy you want to attract.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "Your only limit is your mind.", author: "Unknown" },
  { text: "Small steps every day add up to big changes.", author: "Unknown" },
  { text: "The hardest part is starting. After that, it gets easier.", author: "Unknown" },
  { text: "You've survived 100% of your worst days so far.", author: "Unknown" },
  { text: "Main character energy is a choice.", author: "Gen Z Wisdom" },
  { text: "Rest is productive. Burnout is not.", author: "Unknown" },
];

let quoteIdx = Math.floor(Math.random() * QUOTES.length);

function getQuote() { return QUOTES[quoteIdx]; }
function nextQuote() { quoteIdx = (quoteIdx + 1) % QUOTES.length; return getQuote(); }

function renderQuote(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;
  const q = getQuote();
  const textEl   = card.querySelector('.quote-text');
  const authorEl = card.querySelector('.quote-author');
  if (textEl)   { textEl.style.opacity = '0'; setTimeout(() => { textEl.textContent = `"${q.text}"`; textEl.style.opacity = '1'; }, 150); }
  if (authorEl) authorEl.textContent = `— ${q.author}`;
}

// ── Bookmarks ─────────────────────────────────────────────────────────────────
const FAV_KEY = 'dm_favorites';

function favKey(username) { return `${FAV_KEY}_${(username || 'guest').toLowerCase()}`; }

function getFavorites(username) {
  try { return JSON.parse(localStorage.getItem(favKey(username))) || []; } catch { return []; }
}

function saveFavorite(username, entry) {
  const list = getFavorites(username);
  const dup  = list.some(f => f.optionA === entry.optionA && f.optionB === entry.optionB);
  if (dup) return false;
  list.unshift({ ...entry, savedAt: Date.now() });
  localStorage.setItem(favKey(username), JSON.stringify(list.slice(0, 20)));
  return true;
}

function removeFavorite(username, idx) {
  const list = getFavorites(username);
  list.splice(idx, 1);
  localStorage.setItem(favKey(username), JSON.stringify(list));
}

function renderFavorites(listId, username) {
  const el = document.getElementById(listId);
  if (!el) return;
  const list = getFavorites(username);
  if (!list.length) { el.innerHTML = '<p class="fav-empty">No saved decisions yet.</p>'; return; }
  el.innerHTML = list.map((f, i) => `
    <div class="fav-item">
      <div class="fav-text"><span>${f.optionA}</span> vs <span>${f.optionB}</span></div>
      <span class="fav-winner">→ ${f.winner}</span>
      <button class="fav-remove" data-i="${i}" aria-label="Remove">✕</button>
    </div>`).join('');
  el.querySelectorAll('.fav-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFavorite(username, +btn.dataset.i);
      renderFavorites(listId, username);
    });
  });
}

// ── Focus mode ────────────────────────────────────────────────────────────────
function toggleFocusMode() {
  document.body.classList.toggle('focus-mode');
  const btn = document.getElementById('focusToggle');
  if (btn) btn.textContent = document.body.classList.contains('focus-mode') ? '🔓 Exit Focus' : '🎯 Focus Mode';
}

// ── Theme ─────────────────────────────────────────────────────────────────────
function initThemeToggle() {
  if (localStorage.getItem('dm_theme') === 'light') document.body.classList.add('light');
  updateThemeIcon();
}

function toggleTheme() {
  document.body.classList.toggle('light');
  localStorage.setItem('dm_theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
}

// ── Toast ─────────────────────────────────────────────────────────────────────
let _toastTimer;
function showToast(msg, type = 'success') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = `toast show ${type}`;
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

// ── Scroll reveal ─────────────────────────────────────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}
