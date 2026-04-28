// ─── AUTH ───
function handleLogin() {
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value.trim();
  const err = document.getElementById('login-error');
  if (u === 'admin' && p === 'admin') {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('app-screen').classList.add('active');
  } else {
    err.style.display = 'block';
    document.getElementById('password').style.borderColor = 'var(--red)';
    setTimeout(() => { err.style.display = 'none'; document.getElementById('password').style.borderColor = ''; }, 3000);
  }
}

document.addEventListener('keydown', e => { if (e.key === 'Enter' && document.getElementById('login-screen').classList.contains('active')) handleLogin(); });

function handleLogout() {
  document.getElementById('app-screen').classList.remove('active');
  document.getElementById('login-screen').classList.add('active');
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
}

// ─── NAVIGATION ───
const pageTitles = {
  dashboard: 'Dashboard', upload: 'Upload Data', pipeline: 'AI Pipeline',
  insights: 'Insights', reports: 'Reports', chat: 'AI Chat',
  agents: 'Agent Monitor', settings: 'Settings'
};

function showPage(name, navEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');
  if (navEl) navEl.classList.add('active');
  document.getElementById('topbar-title').textContent = pageTitles[name] || name;
}

// ─── UPLOAD SIMULATION ───
function simulateUpload() {
  const fb = document.getElementById('upload-feedback');
  fb.style.display = 'block';
  fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ─── CHAT ───
const chatResponses = {
  "top sales trends": "Based on your Superstore dataset, <strong>Technology</strong> leads with 37% of total revenue. Sales peak on <strong>Fridays</strong>, with a 40% spike vs weekday average. The <strong>West region</strong> is the strongest, contributing 31.4% of total sales.",
  "superstore": "The Superstore dataset contains <strong>9,994 rows</strong> and <strong>21 columns</strong> covering orders from 2019–2022. Data quality score is <strong>92%</strong>. Key metrics: $2.3M total revenue, 17.6% avg profit margin, 4 product categories.",
  "highest profit": "The <strong>Technology</strong> category has the highest profit margin at <strong>29.8%</strong>, followed by Office Supplies at 22.1%. Furniture surprisingly shows the lowest margin at only 7.4% due to high shipping costs.",
  "data quality": "Current quality issues detected: <strong>87 missing values</strong> in Ship Mode column (auto-imputed), <strong>12 duplicate orders</strong> flagged, <strong>3 negative profit outliers</strong> under review. Overall score: 92% — Excellent.",
  "default": "Great question! Based on your loaded datasets, I can see strong patterns in your sales and operations data. Could you be more specific? For example, ask about a particular dataset, metric, or time period and I'll give you a detailed analysis."
};

function getChatResponse(msg) {
  msg = msg.toLowerCase();
  if (msg.includes('trend') || msg.includes('sale')) return chatResponses['top sales trends'];
  if (msg.includes('superstore') || msg.includes('dataset') || msg.includes('summarize')) return chatResponses['superstore'];
  if (msg.includes('profit') || msg.includes('category')) return chatResponses['highest profit'];
  if (msg.includes('quality') || msg.includes('issue') || msg.includes('clean')) return chatResponses['data quality'];
  return chatResponses['default'];
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  input.style.height = 'auto';

  const msgs = document.getElementById('chat-messages');
  document.getElementById('chat-suggestions').style.display = 'none';

  // User bubble
  const userDiv = document.createElement('div');
  userDiv.style.display = 'flex'; userDiv.style.justifyContent = 'flex-end';
  userDiv.innerHTML = `<div class="chat-bubble user">${msg}</div>`;
  msgs.appendChild(userDiv);
  msgs.scrollTop = msgs.scrollHeight;

  // Typing indicator
  const typingDiv = document.createElement('div');
  typingDiv.innerHTML = `<div class="chat-sender"><div class="chat-avatar-sm">AI</div>AutoAnalytics Navigator</div><div class="chat-bubble bot"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  msgs.appendChild(typingDiv);
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    msgs.removeChild(typingDiv);
    const botDiv = document.createElement('div');
    botDiv.innerHTML = `<div class="chat-sender"><div class="chat-avatar-sm">AI</div>AutoAnalytics Navigator</div><div class="chat-bubble bot">${getChatResponse(msg)}</div>`;
    msgs.appendChild(botDiv);
    msgs.scrollTop = msgs.scrollHeight;
  }, 1400);
}

function sendSuggestion(el) {
  document.getElementById('chat-input').value = el.textContent;
  sendChat();
}