/* ============================================================
   dummy.uz  — Single Page Application
   ============================================================ */

"use strict";

// ── State ────────────────────────────────────────────────────
const State = {
    user: null,
    plans: [],
    projects: [],
    currentProject: null,
};

// ── API ──────────────────────────────────────────────────────
const API = {
    async post(action, data = {}) {
        const res = await fetch('/api/ajax_data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action, ...data }),
        });
        return res.json();
    },
};

// ── Toast ─────────────────────────────────────────────────────
function toast(msg, type = 'info', duration = 4000) {
    const icons = { success: '✓', error: '✗', info: 'ℹ' };
    const el = document.createElement('div');
    el.className = `toast-msg toast-${type}`;
    el.innerHTML = `<span style="font-size:16px;font-weight:700">${icons[type]||'•'}</span><span>${msg}</span>`;
    document.getElementById('toast-container').appendChild(el);
    setTimeout(() => { el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(() => el.remove(), 300); }, duration);
}

// ── SPA Router ───────────────────────────────────────────────
const Router = {
    routes: {},
    register(path, handler) { this.routes[path] = handler; },
    async navigate(path, push = true) {
        if (push && location.pathname !== path) history.pushState({}, '', path);
        const content = document.getElementById('page-content');
        // Find matching route
        let handler = this.routes[path];
        if (!handler) {
            // Try pattern matching
            for (const [pattern, fn] of Object.entries(this.routes)) {
                const regex = new RegExp('^' + pattern.replace(/\//g,'\/').replace(/:([^/]+)/g,'([^/]+)') + '$');
                const m = path.match(regex);
                if (m) { handler = () => fn(...m.slice(1)); break; }
            }
        }
        if (!handler) { handler = this.routes['404'] || (() => render404()); }
        content.innerHTML = '<div class="flex items-center justify-center min-h-[60vh]"><div class="spinner" style="width:40px;height:40px;border-width:3px"></div></div>';
        try { await handler(path); } catch(e) { console.error(e); }
    },
    init() {
        window.addEventListener('popstate', () => this.navigate(location.pathname, false));
        document.addEventListener('click', (e) => {
            const a = e.target.closest('[data-link]');
            if (a) { e.preventDefault(); this.navigate(a.dataset.link || a.getAttribute('href')); }
        });
    }
};

// ── Auth helpers ─────────────────────────────────────────────
function isLoggedIn() { return !!State.user; }

async function loadUser() {
    const res = await API.post('me');
    if (res.success) { State.user = res.user; return true; }
    State.user = null; return false;
}

// ── HTML helpers ─────────────────────────────────────────────
function setPage(html) {
    const el = document.getElementById('page-content');
    el.innerHTML = html;
    el.classList.remove('page-enter');
    void el.offsetWidth;
    el.classList.add('page-enter');
    if (window.Prism) setTimeout(() => Prism.highlightAll(), 100);
}

function navbar(active = '') {
    const links = isLoggedIn()
        ? `<a class="btn btn-ghost btn-sm ${active==='docs'?'text-brand-400':''}" href="/docs" data-link="/docs">Docs</a>
           <a class="btn btn-ghost btn-sm ${active==='pricing'?'text-brand-400':''}" href="/pricing" data-link="/pricing">Narxlar</a>
           <a class="btn btn-sm btn-success gap-2" href="/dashboard" data-link="/dashboard">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke-width="2"/></svg>
             Dashboard
           </a>`
        : `<a class="btn btn-ghost btn-sm ${active==='docs'?'text-brand-400':''}" href="/docs" data-link="/docs">Docs</a>
           <a class="btn btn-ghost btn-sm ${active==='pricing'?'text-brand-400':''}" href="/pricing" data-link="/pricing">Narxlar</a>
           <a class="btn btn-ghost btn-sm" href="/login" data-link="/login">Kirish</a>
           <a class="btn btn-success btn-sm" href="/register" data-link="/register">Bepul boshlash</a>`;
    return `
    <nav class="navbar bg-base-200/80 backdrop-blur border-b border-base-content/10 sticky top-0 z-50 px-4 md:px-8">
      <div class="navbar-start">
        <a href="/" data-link="/" class="flex items-center gap-2 group">
          <div class="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center glow-sm group-hover:glow transition-all">
            <span class="text-black font-bold text-sm font-mono">D</span>
          </div>
          <span class="font-bold text-lg tracking-tight">dummy<span class="text-brand-400">.uz</span></span>
        </a>
      </div>
      <div class="navbar-end gap-2">${links}</div>
    </nav>`;
}

function footer() {
    return `
    <footer class="footer footer-center p-10 bg-base-200 border-t border-base-content/10 mt-20">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <div class="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
            <span class="text-black font-bold text-xs font-mono">D</span>
          </div>
          <span class="font-bold text-base tracking-tight">dummy<span class="text-brand-400">.uz</span></span>
        </div>
        <p class="text-base-content/50 text-sm">O'zbek developerlar uchun Mock API platformasi</p>
        <p class="text-base-content/30 text-xs mt-2">© ${new Date().getFullYear()} dummy.uz — Barcha huquqlar himoyalangan</p>
      </div>
    </footer>`;
}

// ── Pages ────────────────────────────────────────────────────

// HOME
async function renderHome() {
    setPage(`
    ${navbar()}
    <main>
      <!-- Hero -->
      <section class="relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-brand-950/50 via-base-300 to-base-300 pointer-events-none"></div>
        <div class="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative max-w-6xl mx-auto px-4 md:px-8 py-24 md:py-36">
          <div class="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 rounded-full px-4 py-2 text-brand-400 text-sm font-medium mb-6">
            <span class="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></span>
            v1.0 — Endi ochiq beta
          </div>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Fake API — <br><span class="gradient-text">Haqiqiy tezlik</span>
          </h1>
          <p class="text-base-content/60 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Loyihangiz uchun bir zumda Mock REST API yarating. Haqiqiy ma'lumotlar bilan test qiling — 
            JSON, CRUD, filterlash, pagination — hammasi tayyor.
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="/register" data-link="/register" class="btn btn-success btn-lg gap-2 glow">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              Bepul boshlash
            </a>
            <a href="/docs" data-link="/docs" class="btn btn-outline btn-lg gap-2">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              Hujjatlar
            </a>
          </div>
          <!-- Quick stats -->
          <div class="grid grid-cols-3 gap-6 mt-16 max-w-lg">
            ${[['10K+','So\'rovlar/kun'],['99.9%','Uptime'],['0 so\'m','Bepul tarif']].map(([n,l])=>`
            <div>
              <div class="text-2xl font-bold text-brand-400">${n}</div>
              <div class="text-xs text-base-content/40 mt-0.5">${l}</div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- Code preview -->
      <section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-4">Bir necha soniyada tayor</h2>
            <p class="text-base-content/60 mb-6 leading-relaxed">
              Loyiha yarating, API kalitingizni oling va darhol so'rov yuboring. 
              Hech qanday server kerak emas.
            </p>
            <div class="space-y-3">
              ${[
                ['1','Ro\'yxatdan o\'ting yoki kiring'],
                ['2','Yangi loyiha yarating'],
                ['3','API kalitni nusxa oling'],
                ['4','So\'rov yuboring'],
              ].map(([n,t])=>`
              <div class="flex items-center gap-3">
                <div class="w-7 h-7 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-400 text-xs font-bold shrink-0">${n}</div>
                <span class="text-base-content/80">${t}</span>
              </div>`).join('')}
            </div>
          </div>
          <div class="relative">
            <div class="bg-base-200 rounded-2xl border border-base-content/10 overflow-hidden">
              <div class="flex items-center gap-2 px-4 py-3 bg-base-300 border-b border-base-content/10">
                <div class="w-3 h-3 rounded-full bg-red-500/60"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                <div class="w-3 h-3 rounded-full bg-green-500/60"></div>
                <span class="ml-2 text-xs text-base-content/40 font-mono">terminal</span>
              </div>
              <pre class="p-5 text-sm text-brand-400 font-mono overflow-x-auto leading-relaxed"><code># GET barcha yozuvlar
curl https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_key"

# POST yangi yozuv
curl -X POST https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Ali","city":"Toshkent"}'

# DELETE
curl -X DELETE https://dummy.uz/p/my-project/42 \\
  -H "X-API-Key: dmy_your_key"</code></pre>
            </div>
            <div class="absolute -top-3 -right-3 bg-brand-500 text-black text-xs font-bold px-3 py-1 rounded-full">REST API</div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <h2 class="text-3xl font-bold text-center mb-12">Nima bor?</h2>
        <div class="grid md:grid-cols-3 gap-6">
          ${[
            ['⚡','Tez va oddiy','Loyiha yarating va darhol CRUD API oling. Hech narsa sozlash shart emas.'],
            ['🎭','Fake ma\'lumotlar','Foydalanuvchilar, mahsulotlar, postlar, joylashuvlar — hamma tur ma\'lumot.'],
            ['🔑','API kalit','Har bir loyiha uchun alohida API kalit. Xohlagan vaqt yangilash mumkin.'],
            ['📄','Pagination','?page=1&limit=20 bilan oson sahifalash. Barcha endpointlarda ishlaydi.'],
            ['🇺🇿','O\'zbek ma\'lumotlar','O\'zbek ismlari, manzillar, shaharlar bilan fake data generatsiya.'],
            ['📊','Statistika','So\'rovlar soni, loyihalar holati — dashboard da hammasi ko\'rinadi.'],
          ].map(([icon,title,desc])=>`
          <div class="bg-base-200 rounded-2xl p-6 border border-base-content/10 hover:border-brand-500/40 transition-all hover:-translate-y-0.5 group">
            <div class="text-3xl mb-4">${icon}</div>
            <h3 class="font-semibold text-lg mb-2 group-hover:text-brand-400 transition-colors">${title}</h3>
            <p class="text-base-content/50 text-sm leading-relaxed">${desc}</p>
          </div>`).join('')}
        </div>
      </section>

      <!-- CTA -->
      <section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div class="bg-gradient-to-r from-brand-950 to-base-200 rounded-3xl border border-brand-500/30 p-10 md:p-16 text-center relative overflow-hidden glow">
          <div class="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent pointer-events-none"></div>
          <h2 class="text-3xl md:text-4xl font-bold mb-4 relative">Bugun boshlang — <span class="text-brand-400">bepul</span></h2>
          <p class="text-base-content/60 mb-8 relative">Kredit karta shart emas. Free tarif doimo bepul.</p>
          <a href="/register" data-link="/register" class="btn btn-success btn-lg glow relative">
            Hoziroq ro'yxatdan o'ting
          </a>
        </div>
      </section>
    </main>
    ${footer()}`);
}

// LOGIN
function renderLogin() {
    setPage(`
    ${navbar('login')}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <a href="/" data-link="/" class="inline-flex items-center gap-2 mb-6">
            <div class="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center glow">
              <span class="text-black font-bold font-mono">D</span>
            </div>
          </a>
          <h1 class="text-2xl font-bold">Xush kelibsiz</h1>
          <p class="text-base-content/50 mt-1">Hisobingizga kiring</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="login-form" novalidate>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Email</span></label>
              <input type="email" id="login-email" name="email" class="input input-bordered w-full focus:input-success" placeholder="email@example.com" autocomplete="email" required>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1">
                <span class="label-text font-medium">Parol</span>
                <a href="/forgot-password" data-link="/forgot-password" class="label-text-alt text-brand-400 hover:underline">Parolni unutdim?</a>
              </label>
              <div class="relative">
                <input type="password" id="login-password" name="password" class="input input-bordered w-full focus:input-success pr-12" placeholder="••••••••" autocomplete="current-password" required>
                <button type="button" onclick="togglePass('login-password',this)" class="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content/80 transition-colors">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
            </div>
            <div id="login-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <button type="submit" id="login-btn" class="btn btn-success w-full">Kirish</button>
          </form>
          <div class="divider text-xs text-base-content/30 my-6">yoki</div>
          <p class="text-center text-sm text-base-content/50">
            Hisobingiz yo'qmi? 
            <a href="/register" data-link="/register" class="text-brand-400 hover:underline font-medium">Ro'yxatdan o'ting</a>
          </p>
        </div>
      </div>
    </main>
    ${footer()}`);

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('login-btn');
        const errEl = document.getElementById('login-error');
        errEl.classList.add('hidden');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span>';
        const res = await API.post('login', {
            email: document.getElementById('login-email').value,
            password: document.getElementById('login-password').value,
        });
        if (res.success) {
            State.user = res.user;
            toast('Xush kelibsiz!', 'success');
            Router.navigate(res.redirect || '/dashboard');
        } else {
            errEl.textContent = res.message;
            errEl.classList.remove('hidden');
            btn.disabled = false;
            btn.innerHTML = 'Kirish';
        }
    });
}

// REGISTER
function renderRegister() {
    setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <a href="/" data-link="/" class="inline-flex items-center gap-2 mb-6">
            <div class="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center glow">
              <span class="text-black font-bold font-mono">D</span>
            </div>
          </a>
          <h1 class="text-2xl font-bold">Ro'yxatdan o'ting</h1>
          <p class="text-base-content/50 mt-1">Bepul hisob yarating</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="reg-form" novalidate>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">To'liq ism</span></label>
              <input type="text" id="reg-name" class="input input-bordered w-full focus:input-success" placeholder="Ali Valiyev" autocomplete="name" required>
            </div>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Email</span></label>
              <input type="email" id="reg-email" class="input input-bordered w-full focus:input-success" placeholder="email@example.com" autocomplete="email" required>
            </div>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Parol</span></label>
              <div class="relative">
                <input type="password" id="reg-password" class="input input-bordered w-full focus:input-success pr-12" placeholder="Min 6 ta belgi" autocomplete="new-password" required>
                <button type="button" onclick="togglePass('reg-password',this)" class="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content/80 transition-colors">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Parolni tasdiqlang</span></label>
              <input type="password" id="reg-confirm" class="input input-bordered w-full focus:input-success" placeholder="••••••••" autocomplete="new-password" required>
            </div>
            <div id="reg-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <button type="submit" id="reg-btn" class="btn btn-success w-full">Ro'yxatdan o'tish</button>
          </form>
          <div class="divider text-xs text-base-content/30 my-6">yoki</div>
          <p class="text-center text-sm text-base-content/50">
            Allaqachon hisob bormi? 
            <a href="/login" data-link="/login" class="text-brand-400 hover:underline font-medium">Kiring</a>
          </p>
        </div>
      </div>
    </main>
    ${footer()}`);

    document.getElementById('reg-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('reg-btn');
        const errEl = document.getElementById('reg-error');
        errEl.classList.add('hidden');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span>';
        const res = await API.post('register', {
            name: document.getElementById('reg-name').value,
            email: document.getElementById('reg-email').value,
            password: document.getElementById('reg-password').value,
            password_confirm: document.getElementById('reg-confirm').value,
        });
        if (res.success) {
            toast(res.message, 'success');
            Router.navigate(res.redirect || '/dashboard');
        } else {
            errEl.textContent = res.message;
            errEl.classList.remove('hidden');
            btn.disabled = false;
            btn.innerHTML = "Ro'yxatdan o'tish";
        }
    });
}

// FORGOT PASSWORD
function renderForgot() {
    setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-brand-500/10 border border-brand-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg>
          </div>
          <h1 class="text-2xl font-bold">Parolni tiklash</h1>
          <p class="text-base-content/50 mt-1">Email manzilingizni kiriting</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="forgot-form" novalidate>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Email</span></label>
              <input type="email" id="forgot-email" class="input input-bordered w-full focus:input-success" placeholder="email@example.com" required>
            </div>
            <div id="forgot-msg" class="hidden mb-4 p-4 rounded-xl text-sm"></div>
            <button type="submit" id="forgot-btn" class="btn btn-success w-full">Havolani yuborish</button>
          </form>
          <div class="mt-4 text-center">
            <a href="/login" data-link="/login" class="text-sm text-brand-400 hover:underline">← Kirishga qaytish</a>
          </div>
        </div>
        <!-- Dev notice -->
        <div id="dev-token-box" class="hidden mt-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <p class="text-yellow-400 text-xs font-mono font-bold mb-2">DEV MODE — Reset Token:</p>
          <p id="dev-token" class="text-yellow-300 text-xs font-mono break-all"></p>
          <a id="dev-reset-link" href="#" class="btn btn-xs btn-warning mt-2" onclick="return false">Reset sahifasiga o'tish</a>
        </div>
      </div>
    </main>
    ${footer()}`);

    document.getElementById('forgot-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('forgot-btn');
        const msgEl = document.getElementById('forgot-msg');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span>';
        const res = await API.post('forgot_password', {
            email: document.getElementById('forgot-email').value,
        });
        msgEl.className = res.success
            ? 'mb-4 p-4 rounded-xl text-sm bg-brand-500/10 border border-brand-500/30 text-brand-400'
            : 'mb-4 p-4 rounded-xl text-sm bg-red-500/10 border border-red-500/30 text-red-400';
        msgEl.textContent = res.message;
        msgEl.classList.remove('hidden');
        btn.disabled = false;
        btn.innerHTML = 'Havolani yuborish';
        // Dev mode: show token
        if (res.dev_token) {
            document.getElementById('dev-token-box').classList.remove('hidden');
            document.getElementById('dev-token').textContent = res.dev_token;
            const link = document.getElementById('dev-reset-link');
            link.href = '/reset-password?token=' + res.dev_token;
            link.onclick = (ev) => { ev.preventDefault(); Router.navigate('/reset-password?token=' + res.dev_token); };
        }
    });
}

// RESET PASSWORD
function renderReset() {
    const params = new URLSearchParams(location.search);
    const token = params.get('token') || '';
    setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div class="w-full max-w-md animate-slide-up">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-bold">Yangi parol o'rnating</h1>
          <p class="text-base-content/50 mt-1">Kamida 6 ta belgi</p>
        </div>
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-8">
          <form id="reset-form" novalidate>
            <input type="hidden" id="reset-token" value="${token}">
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Yangi parol</span></label>
              <input type="password" id="reset-password" class="input input-bordered w-full focus:input-success" placeholder="Min 6 ta belgi" required>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Tasdiqlang</span></label>
              <input type="password" id="reset-confirm" class="input input-bordered w-full focus:input-success" placeholder="••••••••" required>
            </div>
            <div id="reset-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <button type="submit" id="reset-btn" class="btn btn-success w-full">Parolni saqlash</button>
          </form>
        </div>
      </div>
    </main>
    ${footer()}`);

    document.getElementById('reset-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('reset-btn');
        const errEl = document.getElementById('reset-error');
        errEl.classList.add('hidden');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span>';
        const res = await API.post('reset_password', {
            token: document.getElementById('reset-token').value,
            password: document.getElementById('reset-password').value,
            password_confirm: document.getElementById('reset-confirm').value,
        });
        if (res.success) {
            toast(res.message, 'success');
            Router.navigate(res.redirect || '/login');
        } else {
            errEl.textContent = res.message;
            errEl.classList.remove('hidden');
            btn.disabled = false;
            btn.innerHTML = 'Parolni saqlash';
        }
    });
}

function togglePass(id, btn) {
    const inp = document.getElementById(id);
    inp.type = inp.type === 'password' ? 'text' : 'password';
}

// PRICING
async function renderPricing() {
    setPage(`${navbar('pricing')}<main class="max-w-6xl mx-auto px-4 py-16"><div class="text-center mb-12"><h1 class="text-4xl font-bold mb-3">Narxlar</h1><p class="text-base-content/50 text-lg">Har qanday loyiha uchun mos tarif</p></div><div id="plans-grid" class="grid md:grid-cols-2 lg:grid-cols-4 gap-6"><div class="col-span-full flex justify-center py-8"><span class="spinner" style="width:36px;height:36px;border-width:3px"></span></div></div></main>${footer()}`);
    const res = await API.post('get_plans');
    if (!res.success) return;
    document.getElementById('plans-grid').innerHTML = res.plans.map(p => planCard(p, isLoggedIn())).join('');
}

function planCard(p, loggedIn) {
    const popular = p.is_popular == 1;
    return `
    <div class="relative bg-base-200 rounded-2xl border ${popular?'border-brand-500/60 glow':'border-base-content/10'} p-6 flex flex-col ${popular?'ring-2 ring-brand-500/20':''}">
      ${popular?'<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-black text-xs font-bold px-3 py-1 rounded-full">Ommabop</div>':''}
      <div class="mb-4">
        <h3 class="font-bold text-lg">${p.name}</h3>
        <div class="mt-2">
          <span class="text-3xl font-bold ${popular?'text-brand-400':''}">${p.price==0?'Bepul':Number(p.price).toLocaleString()}</span>
          ${p.price>0?'<span class="text-base-content/40 text-sm"> so\'m/oy</span>':''}
        </div>
      </div>
      <ul class="space-y-2 mb-6 flex-1">
        ${(p.features||[]).map(f=>`<li class="flex items-center gap-2 text-sm"><svg class="w-4 h-4 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"/></svg><span class="text-base-content/70">${f}</span></li>`).join('')}
      </ul>
      <button onclick="buyPlanBtn(${p.id},'${p.name}',${p.price})" class="btn ${popular?'btn-success glow':'btn-outline btn-success'} w-full btn-sm">
        ${p.price==0?'Bepul boshlash':'Sotib olish'}
      </button>
    </div>`;
}

async function buyPlanBtn(planId, name, price) {
    if (!isLoggedIn()) { Router.navigate('/login'); return; }
    const res = await API.post('buy_plan', { plan_id: planId });
    toast(res.message, res.success ? 'success' : 'error');
    if (res.success) {
        const r = await API.post('me');
        if (r.success) State.user = r.user;
    }
}

// ── DASHBOARD ─────────────────────────────────────────────────
const DashSections = {
    overview: renderOverview,
    projects: renderProjects,
    billing: renderBilling,
    settings: renderSettings,
};

let activeDashSection = 'overview';

async function renderDashboard(section) {
    section = section || activeDashSection;
    activeDashSection = section;

    // Load user data
    const res = await API.post('stats');
    if (!res.success) { Router.navigate('/login'); return; }
    State.user = res.user;
    State.projects = res.projects || [];

    setPage(`
    <div class="flex h-screen overflow-hidden bg-base-300">
      <!-- Sidebar -->
      <aside class="w-64 bg-base-200 border-r border-base-content/10 flex flex-col shrink-0 hidden md:flex">
        <div class="p-5 border-b border-base-content/10">
          <a href="/" data-link="/" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center glow-sm">
              <span class="text-black font-bold text-sm font-mono">D</span>
            </div>
            <span class="font-bold tracking-tight">dummy<span class="text-brand-400">.uz</span></span>
          </a>
        </div>
        <nav class="p-4 flex-1 space-y-1">
          ${[
            ['overview','M4 5a1 1 0 000 2h12a1 1 0 100-2H4zM4 9a1 1 0 000 2h12a1 1 0 100-2H4zM4 13a1 1 0 000 2h6a1 1 0 100-2H4z','Umumiy'],
            ['projects','M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z','Loyihalar'],
            ['billing','M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z','To\'lov'],
            ['settings','M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z','Sozlamalar'],
          ].map(([s,icon,label])=>`
          <button onclick="switchDash('${s}')" id="nav-${s}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${section===s?'bg-brand-500/15 text-brand-400':'text-base-content/60 hover:bg-base-300 hover:text-base-content'}">
            <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"/></svg>
            ${label}
          </button>`).join('')}
        </nav>
        <div class="p-4 border-t border-base-content/10">
          <!-- Balance chip -->
          <div class="bg-brand-500/10 border border-brand-500/30 rounded-xl p-3 mb-3">
            <div class="text-xs text-base-content/50 mb-0.5">Balans</div>
            <div class="font-bold text-brand-400 text-sm">${Number(res.user.balance||0).toLocaleString()} so'm</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 font-bold text-sm shrink-0">
              ${(res.user.name||'U')[0].toUpperCase()}
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-medium truncate">${res.user.name}</div>
              <div class="text-xs text-base-content/40 truncate">${res.user.email}</div>
            </div>
            <button onclick="doLogout()" title="Chiqish" class="text-base-content/30 hover:text-red-400 transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Mobile topbar -->
        <header class="md:hidden flex items-center justify-between px-4 py-3 bg-base-200 border-b border-base-content/10">
          <a href="/" data-link="/" class="flex items-center gap-2">
            <div class="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center"><span class="text-black font-bold text-xs font-mono">D</span></div>
            <span class="font-bold text-sm">dummy<span class="text-brand-400">.uz</span></span>
          </a>
          <div class="flex items-center gap-2">
            <span class="text-xs text-brand-400 font-medium">${Number(res.user.balance||0).toLocaleString()} so'm</span>
            <button onclick="doLogout()" class="btn btn-ghost btn-xs text-red-400">Chiqish</button>
          </div>
        </header>
        <!-- Mobile nav -->
        <div class="md:hidden flex gap-1 px-4 py-2 bg-base-200 border-b border-base-content/10 overflow-x-auto">
          ${[['overview','Umumiy'],['projects','Loyihalar'],['billing',"To'lov"],['settings','Sozlamalar']].map(([s,l])=>`
          <button onclick="switchDash('${s}')" class="btn btn-xs ${section===s?'btn-success':'btn-ghost'} shrink-0">${l}</button>`).join('')}
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6" id="dash-content">
          <!-- Content loaded by switchDash -->
        </div>
      </div>
    </div>`);

    // Load section content
    await switchDash(section, res);
}

async function switchDash(section, data) {
    activeDashSection = section;
    // Update nav active state
    ['overview','projects','billing','settings'].forEach(s => {
        const el = document.getElementById('nav-'+s);
        if (el) {
            el.className = `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${s===section?'bg-brand-500/15 text-brand-400':'text-base-content/60 hover:bg-base-300 hover:text-base-content'}`;
        }
    });
    history.replaceState({}, '', '/dashboard/' + (section === 'overview' ? '' : section));
    await DashSections[section](data);
}

async function renderOverview(data) {
    if (!data) { const res = await API.post('stats'); if (!res.success) return; data = res; }
    const plan = data.plan;
    const user = data.user;
    document.getElementById('dash-content').innerHTML = `
    <div class="max-w-5xl">
      <h1 class="text-2xl font-bold mb-6">Salom, ${user.name.split(' ')[0]} 👋</h1>
      <!-- Stat cards -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        ${[
          ['💰', 'Balans', Number(user.balance||0).toLocaleString() + " so'm", 'text-brand-400'],
          ['📁', 'Loyihalar', data.projects.length, 'text-blue-400'],
          ['🔗', "So'rovlar", data.total_requests.toLocaleString(), 'text-purple-400'],
          ['📦', 'Tarif', plan?plan.name:'Free', 'text-yellow-400'],
        ].map(([icon,label,val,cls])=>`
        <div class="bg-base-200 rounded-2xl p-5 border border-base-content/10 hover:border-brand-500/30 transition-all">
          <div class="text-2xl mb-2">${icon}</div>
          <div class="text-xs text-base-content/40 mb-1">${label}</div>
          <div class="font-bold text-lg ${cls}">${val}</div>
        </div>`).join('')}
      </div>

      <!-- Plan card -->
      ${plan ? `
      <div class="bg-gradient-to-r from-brand-950 to-base-200 rounded-2xl border border-brand-500/30 p-6 mb-8">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div class="text-xs text-base-content/40 mb-1">Faol tarif</div>
            <div class="font-bold text-xl text-brand-400">${plan.name}</div>
            ${user.plan_expires_at ? `<div class="text-xs text-base-content/40 mt-1">Muddati: ${new Date(user.plan_expires_at).toLocaleDateString('uz-UZ')}</div>`:''}
          </div>
          <button onclick="switchDash('billing')" class="btn btn-success btn-sm">Yangilash</button>
        </div>
      </div>` : `
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div class="font-semibold">Tarif tanlanmagan</div>
          <div class="text-sm text-base-content/50 mt-0.5">Tarifni yoqish uchun bir variantni tanlang</div>
        </div>
        <button onclick="switchDash('billing')" class="btn btn-success btn-sm">Tarif tanlash</button>
      </div>`}

      <!-- Recent projects -->
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold">So'nggi loyihalar</h2>
          <button onclick="switchDash('projects')" class="btn btn-ghost btn-xs text-brand-400">Barchasi →</button>
        </div>
        ${data.projects.length === 0 ? `
        <div class="text-center py-8 text-base-content/30">
          <div class="text-4xl mb-2">📁</div>
          <div class="text-sm">Loyiha yo'q. Birinchi loyihani yarating!</div>
          <button onclick="switchDash('projects')" class="btn btn-success btn-sm mt-4">Loyiha yaratish</button>
        </div>` :
        data.projects.slice(0,3).map(p => `
        <div class="flex items-center gap-4 py-3 border-b border-base-content/5 last:border-0">
          <div class="w-9 h-9 bg-brand-500/15 rounded-xl flex items-center justify-center text-brand-400 font-bold text-sm shrink-0">
            ${p.name[0].toUpperCase()}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-medium text-sm truncate">${p.name}</div>
            <div class="text-xs text-base-content/40 font-mono">dummy.uz/p/${p.slug}</div>
          </div>
          <div class="text-xs text-base-content/40">${p.record_count} yozuv</div>
          <button onclick="openProject('${p.slug}','${p.name}',${p.id})" class="btn btn-ghost btn-xs text-brand-400">Ochish</button>
        </div>`).join('')}
      </div>

      <!-- Recent transactions -->
      ${data.transactions && data.transactions.length > 0 ? `
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6">
        <h2 class="font-semibold mb-4">So'nggi tranzaksiyalar</h2>
        ${data.transactions.slice(0,5).map(t=>`
        <div class="flex items-center gap-3 py-2.5 border-b border-base-content/5 last:border-0">
          <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${t.type==='deposit'?'bg-brand-500/15 text-brand-400':'bg-red-500/15 text-red-400'}">
            ${t.type==='deposit'?'↑':'↓'}
          </div>
          <div class="flex-1">
            <div class="text-sm font-medium">${t.description||t.type}</div>
            <div class="text-xs text-base-content/40">${new Date(t.created_at).toLocaleString('uz-UZ')}</div>
          </div>
          <div class="font-mono text-sm ${t.type==='deposit'?'text-brand-400':'text-red-400'}">
            ${t.type==='deposit'?'+':'−'}${Number(t.amount).toLocaleString()} so'm
          </div>
        </div>`).join('')}
      </div>` : ''}
    </div>`;
}

async function renderProjects(data) {
    const res = await API.post('get_projects');
    State.projects = res.projects || [];
    document.getElementById('dash-content').innerHTML = `
    <div class="max-w-5xl">
      <div class="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h1 class="text-2xl font-bold">Loyihalar</h1>
        <button onclick="showCreateProject()" class="btn btn-success gap-2">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Yangi loyiha
        </button>
      </div>

      ${State.projects.length === 0 ? `
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-16 text-center">
        <div class="text-5xl mb-4">🚀</div>
        <h2 class="font-bold text-xl mb-2">Birinchi loyihangizni yarating</h2>
        <p class="text-base-content/50 mb-6 max-w-sm mx-auto">Loyiha yarating va darhol Mock REST API oling. Fake data avtomatik qo'shiladi.</p>
        <button onclick="showCreateProject()" class="btn btn-success">Loyiha yaratish</button>
      </div>` :
      `<div class="grid md:grid-cols-2 gap-4">
        ${State.projects.map(p => projectCard(p)).join('')}
      </div>`}

      <!-- Create Modal -->
      <div id="create-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onclick="if(event.target===this)hideCreateProject()">
        <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-md animate-slide-up">
          <h2 class="font-bold text-lg mb-4">Yangi loyiha</h2>
          <form id="create-form">
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Loyiha nomi</span></label>
              <input id="proj-name" type="text" class="input input-bordered focus:input-success" placeholder="Mening loyiham" required>
            </div>
            <div class="form-control mb-4">
              <label class="label pb-1"><span class="label-text font-medium">Ma'lumot turi</span></label>
              <select id="proj-type" class="select select-bordered focus:select-success">
                <option value="users">👤 Foydalanuvchilar</option>
                <option value="products">📦 Mahsulotlar</option>
                <option value="posts">📝 Postlar</option>
                <option value="locations">📍 Joylashuvlar</option>
                <option value="orders">🛒 Buyurtmalar</option>
              </select>
            </div>
            <div class="form-control mb-6">
              <label class="label pb-1"><span class="label-text font-medium">Tavsif (ixtiyoriy)</span></label>
              <textarea id="proj-desc" class="textarea textarea-bordered focus:textarea-success" rows="2" placeholder="Loyiha haqida..."></textarea>
            </div>
            <div id="create-error" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
            <div class="flex gap-3">
              <button type="button" onclick="hideCreateProject()" class="btn btn-ghost flex-1">Bekor qilish</button>
              <button type="submit" id="create-btn" class="btn btn-success flex-1">Yaratish</button>
            </div>
          </form>
        </div>
      </div>
    </div>`;

    document.getElementById('create-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('create-btn');
        const errEl = document.getElementById('create-error');
        errEl.classList.add('hidden');
        btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
        const res = await API.post('create_project', {
            name: document.getElementById('proj-name').value,
            schema_type: document.getElementById('proj-type').value,
            description: document.getElementById('proj-desc').value,
        });
        if (res.success) {
            hideCreateProject();
            toast(res.message, 'success');
            renderProjects();
        } else {
            errEl.textContent = res.message;
            errEl.classList.remove('hidden');
            btn.disabled = false; btn.innerHTML = 'Yaratish';
        }
    });
}

function projectCard(p) {
    return `
    <div class="bg-base-200 rounded-2xl border border-base-content/10 hover:border-brand-500/30 transition-all p-5">
      <div class="flex items-start justify-between gap-2 mb-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-brand-500/15 rounded-xl flex items-center justify-center text-brand-400 font-bold shrink-0">
            ${p.name[0].toUpperCase()}
          </div>
          <div>
            <div class="font-semibold">${p.name}</div>
            <div class="text-xs text-base-content/40 mt-0.5">${p.schema_type}</div>
          </div>
        </div>
        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-xs btn-circle">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
          </label>
          <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-xl z-[1] w-44 p-1 shadow-xl border border-base-content/10">
            <li><a onclick="openProject('${p.slug}','${p.name}',${p.id})">📂 Ochish</a></li>
            <li><a onclick="regenKey(${p.id})">🔄 API kalit yangilash</a></li>
            <li><a onclick="deleteProject(${p.id},'${p.name}')" class="text-red-400">🗑 O'chirish</a></li>
          </ul>
        </div>
      </div>

      <div class="font-mono text-xs bg-base-300 rounded-lg px-3 py-2 mb-3 text-base-content/60 flex items-center justify-between gap-2">
        <span class="truncate">dummy.uz/p/${p.slug}</span>
        <button onclick="copyText('https://dummy.uz/p/${p.slug}')" title="Nusxa" class="shrink-0 hover:text-brand-400 transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        </button>
      </div>

      <div class="flex items-center justify-between text-xs text-base-content/40 mb-3">
        <span>${p.record_count} ta yozuv</span>
        <span>${p.total_requests.toLocaleString()} so'rov</span>
      </div>

      <!-- API Key -->
      <div class="bg-base-300 rounded-lg px-3 py-2 flex items-center gap-2">
        <span class="text-xs text-base-content/40 shrink-0">API:</span>
        <span id="key-${p.id}" class="font-mono text-xs text-base-content/50 flex-1 truncate">${p.api_key}</span>
        <button onclick="copyText('${p.api_key}')" class="shrink-0 hover:text-brand-400 transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        </button>
      </div>

      <button onclick="openProject('${p.slug}','${p.name}',${p.id})" class="btn btn-ghost btn-sm w-full mt-3 text-brand-400 border border-brand-500/20 hover:bg-brand-500/10">
        Ma'lumotlarni ko'rish →
      </button>
    </div>`;
}

function showCreateProject() { document.getElementById('create-modal').classList.remove('hidden'); }
function hideCreateProject() { document.getElementById('create-modal').classList.add('hidden'); }

async function deleteProject(id, name) {
    if (!confirm(`"${name}" loyihasini o'chirishni tasdiqlaysizmi?`)) return;
    const res = await API.post('delete_project', { project_id: id });
    toast(res.message, res.success ? 'success' : 'error');
    if (res.success) renderProjects();
}

async function regenKey(id) {
    if (!confirm('API kalitni yangilashni tasdiqlaysizmi? Eski kalit ishlamay qoladi.')) return;
    const res = await API.post('regenerate_key', { project_id: id });
    if (res.success) {
        const el = document.getElementById('key-'+id);
        if (el) el.textContent = res.api_key;
        toast(res.message, 'success');
    }
}

// ── PROJECT EXPLORER ──────────────────────────────────────────
async function openProject(slug, name, id) {
    document.getElementById('dash-content').innerHTML = `<div class="flex justify-center py-8"><span class="spinner" style="width:36px;height:36px;border-width:3px"></span></div>`;
    const res = await API.post('get_projects');
    const project = (res.projects||[]).find(p=>p.id==id);
    if (!project) return;

    await loadProjectRecords(project, 1);
}

async function loadProjectRecords(project, page) {
    const apiKey = project.api_key;
    const fetchRes = await fetch(`/p/${project.slug}?page=${page}&limit=10`, {
        headers: { 'X-API-Key': apiKey }
    });
    const data = await fetchRes.json();
    const records = data.data || [];
    const total = data.total || 0;
    const pages = data.pages || 1;

    const cols = records.length > 0 ? Object.keys(records[0]).filter(k=>k!=='id') : [];

    document.getElementById('dash-content').innerHTML = `
    <div class="max-w-6xl">
      <div class="flex items-center gap-3 mb-6">
        <button onclick="switchDash('projects')" class="btn btn-ghost btn-sm gap-1">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Loyihalar
        </button>
        <span class="text-base-content/30">/</span>
        <span class="font-semibold">${project.name}</span>
        <span class="badge badge-success badge-sm">${project.schema_type}</span>
      </div>

      <!-- API Info -->
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-5 mb-6">
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <div class="text-xs text-base-content/40 mb-1">Endpoint</div>
            <div class="font-mono text-sm bg-base-300 rounded-lg px-3 py-2 flex items-center gap-2">
              <span class="text-brand-400 flex-1 truncate">dummy.uz/p/${project.slug}</span>
              <button onclick="copyText('https://dummy.uz/p/${project.slug}')" class="hover:text-brand-400 shrink-0 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
              </button>
            </div>
          </div>
          <div>
            <div class="text-xs text-base-content/40 mb-1">API Key</div>
            <div class="font-mono text-sm bg-base-300 rounded-lg px-3 py-2 flex items-center gap-2">
              <span class="text-base-content/60 flex-1 truncate">${project.api_key}</span>
              <button onclick="copyText('${project.api_key}')" class="hover:text-brand-400 shrink-0 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
              </button>
            </div>
          </div>
        </div>
        <!-- Methods -->
        <div class="flex flex-wrap gap-2 mt-4">
          ${[['GET','method-get'],['POST','method-post'],['PUT','method-put'],['PATCH','method-patch'],['DELETE','method-delete']].map(([m,cls])=>`
          <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${cls}">${m}</span>`).join('')}
        </div>
      </div>

      <!-- Add record button -->
      <div class="flex items-center justify-between mb-4">
        <div class="text-sm text-base-content/50">${total.toLocaleString()} ta yozuv</div>
        <button onclick="showAddRecord('${project.slug}','${apiKey}')" class="btn btn-success btn-sm gap-1">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Qo'shish
        </button>
      </div>

      <!-- Table -->
      <div class="bg-base-200 rounded-2xl border border-base-content/10 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="table table-sm">
            <thead>
              <tr class="border-base-content/10">
                <th class="text-xs text-base-content/40 font-mono">ID</th>
                ${cols.slice(0,6).map(c=>`<th class="text-xs text-base-content/40">${c}</th>`).join('')}
                <th class="text-xs text-base-content/40">Amallar</th>
              </tr>
            </thead>
            <tbody>
              ${records.map(r=>`
              <tr class="border-base-content/5 hover:bg-base-300/50 transition-colors">
                <td class="font-mono text-xs text-brand-400">${r.id}</td>
                ${cols.slice(0,6).map(c=>{
                  let v = r[c];
                  if (Array.isArray(v)) v = v.join(', ');
                  if (typeof v === 'object' && v) v = JSON.stringify(v);
                  const str = String(v||'').substring(0,40);
                  return `<td class="text-xs max-w-[120px] truncate" title="${String(v||'').replace(/"/g,'&quot;')}">${str||'—'}</td>`;
                }).join('')}
                <td>
                  <div class="flex gap-1">
                    <button onclick="viewRecord(${r.id},'${project.slug}','${apiKey}')" class="btn btn-ghost btn-xs text-brand-400" title="Ko'rish">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                    </button>
                    <button onclick="editRecord(${r.id},'${project.slug}','${apiKey}',${project.id},'${project.name}')" class="btn btn-ghost btn-xs text-yellow-400" title="Tahrirlash">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                    </button>
                    <button onclick="deleteRecord(${r.id},'${project.slug}','${apiKey}',${project.id},'${project.name}')" class="btn btn-ghost btn-xs text-red-400" title="O'chirish">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <!-- Pagination -->
        ${pages > 1 ? `
        <div class="flex items-center justify-between px-5 py-3 border-t border-base-content/10">
          <span class="text-xs text-base-content/40">Sahifa ${page} / ${pages}</span>
          <div class="flex gap-1">
            ${page>1?`<button onclick="loadProjectRecords({id:${project.id},slug:'${project.slug}',api_key:'${apiKey}',schema_type:'${project.schema_type}',name:'${project.name}'},${page-1})" class="btn btn-ghost btn-xs">←</button>`:''}
            ${page<pages?`<button onclick="loadProjectRecords({id:${project.id},slug:'${project.slug}',api_key:'${apiKey}',schema_type:'${project.schema_type}',name:'${project.name}'},${page+1})" class="btn btn-ghost btn-xs">→</button>`:''}
          </div>
        </div>` : ''}
      </div>

      <!-- Modals placeholder -->
      <div id="record-modal"></div>
    </div>`;
}

async function viewRecord(id, slug, apiKey) {
    const res = await fetch(`/p/${slug}/${id}`, { headers: { 'X-API-Key': apiKey } });
    const data = await res.json();
    showJsonModal('Yozuv #' + id, data);
}

async function editRecord(id, slug, apiKey, projId, projName) {
    const res = await fetch(`/p/${slug}/${id}`, { headers: { 'X-API-Key': apiKey } });
    const data = await res.json();
    const { id: _id, created_at, updated_at, ...editable } = data;
    document.getElementById('record-modal').innerHTML = `
    <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" id="edit-overlay" onclick="if(event.target.id==='edit-overlay')document.getElementById('edit-overlay').remove()">
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-lg animate-slide-up">
        <h2 class="font-bold text-lg mb-4">Yozuv #${id} tahrirlash</h2>
        <div class="mb-4">
          <label class="label pb-1 text-xs text-base-content/40">JSON ma'lumot</label>
          <textarea id="edit-json" class="textarea textarea-bordered w-full font-mono text-sm" rows="10">${JSON.stringify(editable, null, 2)}</textarea>
        </div>
        <div id="edit-err" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
        <div class="flex gap-3">
          <button onclick="document.getElementById('edit-overlay').remove()" class="btn btn-ghost flex-1">Bekor</button>
          <button onclick="saveEditRecord(${id},'${slug}','${apiKey}',${projId},'${projName}')" class="btn btn-success flex-1">Saqlash</button>
        </div>
      </div>
    </div>`;
}

async function saveEditRecord(id, slug, apiKey, projId, projName) {
    let body;
    try { body = JSON.parse(document.getElementById('edit-json').value); } catch(e) {
        document.getElementById('edit-err').textContent = 'JSON noto\'g\'ri format';
        document.getElementById('edit-err').classList.remove('hidden');
        return;
    }
    const res = await fetch(`/p/${slug}/${id}`, {
        method: 'PUT',
        headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await res.json();
    document.getElementById('edit-overlay').remove();
    toast('Yozuv yangilandi!', 'success');
    const res2 = await API.post('get_projects');
    const project = (res2.projects||[]).find(p=>p.id==projId);
    if (project) loadProjectRecords(project, 1);
}

async function deleteRecord(id, slug, apiKey, projId, projName) {
    if (!confirm(`#${id} yozuvni o'chirishni tasdiqlaysizmi?`)) return;
    const res = await fetch(`/p/${slug}/${id}`, {
        method: 'DELETE',
        headers: { 'X-API-Key': apiKey },
    });
    const data = await res.json();
    toast(data.message || "O'chirildi", 'success');
    const res2 = await API.post('get_projects');
    const project = (res2.projects||[]).find(p=>p.id==projId);
    if (project) loadProjectRecords(project, 1);
}

function showAddRecord(slug, apiKey) {
    document.getElementById('record-modal').innerHTML = `
    <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" id="add-overlay" onclick="if(event.target.id==='add-overlay')document.getElementById('add-overlay').remove()">
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-lg animate-slide-up">
        <h2 class="font-bold text-lg mb-4">Yangi yozuv qo'shish</h2>
        <div class="mb-4">
          <label class="label pb-1 text-xs text-base-content/40">JSON ma'lumot</label>
          <textarea id="add-json" class="textarea textarea-bordered w-full font-mono text-sm" rows="8" placeholder='{\n  "name": "Ali",\n  "city": "Toshkent"\n}'></textarea>
        </div>
        <div id="add-err" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
        <div class="flex gap-3">
          <button onclick="document.getElementById('add-overlay').remove()" class="btn btn-ghost flex-1">Bekor</button>
          <button onclick="saveNewRecord('${slug}','${apiKey}')" class="btn btn-success flex-1">Qo'shish</button>
        </div>
      </div>
    </div>`;
}

async function saveNewRecord(slug, apiKey) {
    let body;
    try { body = JSON.parse(document.getElementById('add-json').value); } catch(e) {
        document.getElementById('add-err').textContent = 'JSON noto\'g\'ri format';
        document.getElementById('add-err').classList.remove('hidden');
        return;
    }
    const res = await fetch(`/p/${slug}`, {
        method: 'POST',
        headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await res.json();
    document.getElementById('add-overlay').remove();
    toast('Yozuv qo\'shildi!', 'success');
    // Refresh
    const r2 = await API.post('get_projects');
    const project = (r2.projects||[]).find(p=>p.slug===slug);
    if (project) loadProjectRecords(project, 1);
}

function showJsonModal(title, data) {
    const existing = document.getElementById('json-modal-overlay');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.id = 'json-modal-overlay';
    div.className = 'fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4';
    div.onclick = (e) => { if (e.target === div) div.remove(); };
    div.innerHTML = `
    <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-lg animate-slide-up">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-bold text-lg">${title}</h2>
        <button onclick="document.getElementById('json-modal-overlay').remove()" class="btn btn-ghost btn-circle btn-sm">✕</button>
      </div>
      <pre class="language-json bg-base-300 rounded-xl p-4 overflow-auto max-h-80 text-sm"><code class="language-json">${JSON.stringify(data, null, 2)}</code></pre>
    </div>`;
    document.body.appendChild(div);
    if (window.Prism) Prism.highlightAll();
}

// ── BILLING ───────────────────────────────────────────────────
async function renderBilling(data) {
    const [statsRes, plansRes, txnRes] = await Promise.all([
        API.post('stats'),
        API.post('get_plans'),
        API.post('transactions'),
    ]);
    const user = statsRes.user;
    const plans = plansRes.plans || [];
    const txns  = txnRes.transactions || [];

    document.getElementById('dash-content').innerHTML = `
    <div class="max-w-4xl">
      <h1 class="text-2xl font-bold mb-6">To'lov va Tarif</h1>

      <!-- Balance -->
      <div class="bg-gradient-to-r from-brand-950 to-base-200 rounded-2xl border border-brand-500/30 p-6 mb-8 glow">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div class="text-xs text-base-content/40 mb-1">Joriy balans</div>
            <div class="text-3xl font-bold text-brand-400">${Number(user.balance||0).toLocaleString()} so'm</div>
          </div>
          <button onclick="showTopUp()" class="btn btn-success gap-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            Balansni to'ldirish
          </button>
        </div>
      </div>

      <!-- Plans -->
      <h2 class="font-semibold text-lg mb-4">Tariflar</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        ${plans.map(p => {
          p.features = typeof p.features === 'string' ? JSON.parse(p.features) : (p.features||[]);
          const active = user.plan_id == p.id;
          return `
          <div class="bg-base-200 rounded-2xl border ${active?'border-brand-500/60 glow':'border-base-content/10'} p-5 flex flex-col relative">
            ${active?'<div class="absolute -top-2 -right-2 bg-brand-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">Faol</div>':''}
            ${p.is_popular&&!active?'<div class="absolute -top-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">Ommabop</div>':''}
            <h3 class="font-bold mb-1">${p.name}</h3>
            <div class="mb-3">
              <span class="text-2xl font-bold ${active?'text-brand-400':''}">${p.price==0?'Bepul':Number(p.price).toLocaleString()}</span>
              ${p.price>0?'<span class="text-xs text-base-content/40"> so\'m/oy</span>':''}
            </div>
            <ul class="space-y-1.5 mb-4 flex-1">
              ${(p.features||[]).map(f=>`<li class="flex items-center gap-1.5 text-xs"><svg class="w-3.5 h-3.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"/></svg><span class="text-base-content/60">${f}</span></li>`).join('')}
            </ul>
            <button onclick="buyPlanBtn(${p.id},'${p.name}',${p.price})" ${active?'disabled':''} class="btn btn-sm ${active?'btn-disabled':'btn-success'} w-full">
              ${active?'Faol':'Sotib olish'}
            </button>
          </div>`;
        }).join('')}
      </div>

      <!-- Transactions -->
      <h2 class="font-semibold text-lg mb-4">Tranzaksiyalar</h2>
      <div class="bg-base-200 rounded-2xl border border-base-content/10 overflow-hidden">
        ${txns.length === 0 ? '<div class="p-10 text-center text-base-content/30 text-sm">Tranzaksiyalar yo\'q</div>' :
        `<div class="overflow-x-auto">
        <table class="table table-sm">
          <thead><tr class="border-base-content/10"><th class="text-xs">Tur</th><th class="text-xs">Izoh</th><th class="text-xs">Summa</th><th class="text-xs">Balans</th><th class="text-xs">Sana</th></tr></thead>
          <tbody>
          ${txns.map(t=>`
          <tr class="border-base-content/5">
            <td><span class="badge badge-sm ${t.type==='deposit'?'badge-success':'badge-warning'}">${t.type==='deposit'?'Kirim':'Chiqim'}</span></td>
            <td class="text-sm text-base-content/70">${t.description||'—'}</td>
            <td class="font-mono text-sm ${t.type==='deposit'?'text-brand-400':'text-red-400'}">${t.type==='deposit'?'+':'−'}${Number(t.amount).toLocaleString()}</td>
            <td class="font-mono text-xs text-base-content/50">${Number(t.balance_after||0).toLocaleString()}</td>
            <td class="text-xs text-base-content/40">${new Date(t.created_at).toLocaleString('uz-UZ')}</td>
          </tr>`).join('')}
          </tbody>
        </table></div>`}
      </div>
    </div>

    <!-- Top-up modal -->
    <div id="topup-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onclick="if(event.target===this)this.classList.add('hidden')">
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 w-full max-w-sm animate-slide-up">
        <h2 class="font-bold text-lg mb-4">Balansni to'ldirish</h2>
        <div class="grid grid-cols-3 gap-2 mb-4">
          ${[10000,25000,50000,100000,250000,500000].map(a=>`
          <button onclick="document.getElementById('topup-amount').value='${a}'" class="btn btn-outline btn-sm font-mono">${(a/1000)}K</button>`).join('')}
        </div>
        <div class="form-control mb-4">
          <label class="label pb-1"><span class="label-text font-medium">Summa (so'm)</span></label>
          <input type="number" id="topup-amount" class="input input-bordered focus:input-success font-mono" placeholder="50000" min="1000" max="10000000">
        </div>
        <div id="topup-err" class="hidden alert alert-error mb-4 text-sm py-2 px-4"></div>
        <div class="flex gap-3">
          <button onclick="hideTopUp()" class="btn btn-ghost flex-1">Bekor</button>
          <button onclick="doTopUp()" id="topup-btn" class="btn btn-success flex-1">To'ldirish</button>
        </div>
      </div>
    </div>`;
}

function showTopUp() { document.getElementById('topup-modal').classList.remove('hidden'); }
function hideTopUp() { document.getElementById('topup-modal').classList.add('hidden'); }

async function doTopUp() {
    const amount = parseFloat(document.getElementById('topup-amount').value);
    const btn = document.getElementById('topup-btn');
    const errEl = document.getElementById('topup-err');
    errEl.classList.add('hidden');
    btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
    const res = await API.post('top_up', { amount });
    if (res.success) {
        hideTopUp();
        State.user = { ...State.user, balance: res.balance };
        toast(res.message, 'success');
        renderBilling();
    } else {
        errEl.textContent = res.message;
        errEl.classList.remove('hidden');
    }
    btn.disabled = false; btn.innerHTML = "To'ldirish";
}

// ── SETTINGS ──────────────────────────────────────────────────
async function renderSettings() {
    const res = await API.post('me');
    const u = res.user;
    document.getElementById('dash-content').innerHTML = `
    <div class="max-w-2xl">
      <h1 class="text-2xl font-bold mb-6">Sozlamalar</h1>
      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6 mb-6">
        <h2 class="font-semibold mb-4">Profil ma'lumotlari</h2>
        <div class="flex items-center gap-4 mb-6">
          <div class="w-16 h-16 bg-brand-500/20 rounded-2xl flex items-center justify-center text-brand-400 font-bold text-2xl">
            ${(u.name||'U')[0].toUpperCase()}
          </div>
          <div>
            <div class="font-semibold text-lg">${u.name}</div>
            <div class="text-base-content/50">${u.email}</div>
            <div class="text-xs text-base-content/30 mt-0.5">A'zo: ${new Date(u.created_at).toLocaleDateString('uz-UZ')}</div>
          </div>
        </div>
        <div class="grid gap-4">
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Ism</span></label>
            <input type="text" id="set-name" class="input input-bordered focus:input-success" value="${u.name||''}">
          </div>
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Email (o'zgartirib bo'lmaydi)</span></label>
            <input type="email" class="input input-bordered opacity-50" value="${u.email}" disabled>
          </div>
        </div>
        <button onclick="toast('Tez orada ishga tushadi!','info')" class="btn btn-success mt-4">Saqlash</button>
      </div>

      <div class="bg-base-200 rounded-2xl border border-base-content/10 p-6">
        <h2 class="font-semibold mb-4">Parolni o'zgartirish</h2>
        <div class="grid gap-4">
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Yangi parol</span></label>
            <input type="password" id="new-pass" class="input input-bordered focus:input-success" placeholder="Min 6 ta belgi">
          </div>
          <div class="form-control">
            <label class="label pb-1"><span class="label-text font-medium">Tasdiqlang</span></label>
            <input type="password" id="new-pass-c" class="input input-bordered focus:input-success" placeholder="••••••••">
          </div>
        </div>
        <button onclick="toast('Tez orada ishga tushadi!','info')" class="btn btn-outline btn-success mt-4">Parolni yangilash</button>
      </div>
    </div>`;
}

// ── DOCS ──────────────────────────────────────────────────────
function renderDocs() {
    const sections = [
        {id:'intro',title:'Kirish',content:`
          <p class="text-base-content/70 mb-4">dummy.uz — Mock REST API platformasi. Loyiha yarating va darhol CRUD endpointlari oling.</p>
          <div class="bg-base-300 rounded-xl p-4 font-mono text-sm text-brand-400">Base URL: https://dummy.uz/p/{project-slug}</div>`},
        {id:'auth',title:'Autentifikatsiya',content:`
          <p class="text-base-content/70 mb-4">Barcha endpointlar <code class="mono bg-base-300 px-1.5 py-0.5 rounded text-xs">X-API-Key</code> headerini talab qiladi.</p>
          <pre class="language-bash"><code class="language-bash">curl https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>`},
        {id:'list',title:'GET — Ro\'yxat olish',content:`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-get px-3 py-1 rounded-lg text-xs font-mono font-bold">GET</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}</code>
          </div>
          <p class="text-base-content/70 mb-4">Barcha yozuvlarni olish. <code class="mono bg-base-300 px-1.5 py-0.5 rounded text-xs">page</code> va <code class="mono bg-base-300 px-1.5 py-0.5 rounded text-xs">limit</code> parametrlari.</p>
          <pre class="language-bash"><code class="language-bash">curl "https://dummy.uz/p/my-project?page=1&limit=20" \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{
  "data": [ { "id": 1, "first_name": "Ali", ... } ],
  "total": 50,
  "page": 1,
  "limit": 20,
  "pages": 3
}</code></pre>`},
        {id:'show',title:'GET — Bitta yozuv',content:`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-get px-3 py-1 rounded-lg text-xs font-mono font-bold">GET</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}/{id}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl https://dummy.uz/p/my-project/1 \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{ "id": 1, "first_name": "Ali", "last_name": "Valiyev", ... }</code></pre>`},
        {id:'post',title:'POST — Yangi yozuv',content:`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-post px-3 py-1 rounded-lg text-xs font-mono font-bold">POST</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl -X POST https://dummy.uz/p/my-project \\
  -H "X-API-Key: dmy_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Ali","city":"Toshkent"}'</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob (201):</p>
          <pre class="language-json"><code class="language-json">{ "id": 51, "name": "Ali", "city": "Toshkent", "created_at": "..." }</code></pre>`},
        {id:'put',title:'PUT — Yangilash',content:`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-put px-3 py-1 rounded-lg text-xs font-mono font-bold">PUT</span>
            <span class="method-patch px-3 py-1 rounded-lg text-xs font-mono font-bold">PATCH</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}/{id}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl -X PUT https://dummy.uz/p/my-project/1 \\
  -H "X-API-Key: dmy_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"city":"Samarqand"}'</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{ "id": 1, "name": "Ali", "city": "Samarqand", "updated_at": "..." }</code></pre>`},
        {id:'delete',title:'DELETE — O\'chirish',content:`
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="method-delete px-3 py-1 rounded-lg text-xs font-mono font-bold">DELETE</span>
            <code class="mono bg-base-300 px-3 py-1 rounded-lg text-xs text-base-content/70">/p/{slug}/{id}</code>
          </div>
          <pre class="language-bash"><code class="language-bash">curl -X DELETE https://dummy.uz/p/my-project/1 \\
  -H "X-API-Key: dmy_your_api_key"</code></pre>
          <p class="text-xs text-base-content/40 mt-3 mb-2">Javob:</p>
          <pre class="language-json"><code class="language-json">{ "success": true, "message": "Record deleted", "id": 1 }</code></pre>`},
        {id:'errors',title:'Xatoliklar',content:`
          <div class="overflow-x-auto">
            <table class="table table-sm">
              <thead><tr><th>Kod</th><th>Ma'no</th></tr></thead>
              <tbody>
                ${[[200,'OK'],[201,'Yaratildi'],[400,'Noto\'g\'ri so\'rov'],[401,'API kalit noto\'g\'ri'],[404,'Topilmadi'],[429,'So\'rovlar chegarasi ortdi']].map(([c,m])=>`<tr><td class="font-mono text-sm font-bold ${c<300?'text-brand-400':c<400?'text-blue-400':'text-red-400'}">${c}</td><td class="text-sm text-base-content/70">${m}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>`},
    ];

    setPage(`
    ${navbar('docs')}
    <main class="max-w-6xl mx-auto px-4 md:px-8 py-12">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold mb-3">API Hujjatlar</h1>
        <p class="text-base-content/50">dummy.uz REST API qo'llanmasi</p>
      </div>
      <div class="grid md:grid-cols-4 gap-8">
        <!-- Sidebar TOC -->
        <div class="hidden md:block">
          <div class="sticky top-20 bg-base-200 rounded-2xl border border-base-content/10 p-4">
            <div class="text-xs text-base-content/40 font-semibold uppercase tracking-wider mb-3 px-2">Mundarija</div>
            ${sections.map(s=>`<a href="#${s.id}" class="block px-3 py-2 rounded-xl text-sm text-base-content/60 hover:bg-base-300 hover:text-base-content transition-all">${s.title}</a>`).join('')}
          </div>
        </div>
        <!-- Content -->
        <div class="md:col-span-3 space-y-8">
          ${sections.map(s=>`
          <div id="${s.id}" class="bg-base-200 rounded-2xl border border-base-content/10 p-6">
            <h2 class="font-bold text-xl mb-4">${s.title}</h2>
            ${s.content}
          </div>`).join('')}
        </div>
      </div>
    </main>
    ${footer()}`);
    if (window.Prism) setTimeout(() => Prism.highlightAll(), 100);
}

// ── 404 ────────────────────────────────────────────────────────
function render404() {
    setPage(`
    ${navbar()}
    <main class="min-h-[80vh] flex items-center justify-center px-4">
      <div class="text-center">
        <div class="text-8xl font-bold gradient-text mb-4">404</div>
        <h1 class="text-2xl font-bold mb-2">Sahifa topilmadi</h1>
        <p class="text-base-content/50 mb-8">Siz qidirayotgan sahifa mavjud emas.</p>
        <a href="/" data-link="/" class="btn btn-success">Bosh sahifaga qaytish</a>
      </div>
    </main>
    ${footer()}`);
}

// ── Utility ────────────────────────────────────────────────────
function copyText(text) {
    navigator.clipboard.writeText(text).then(() => toast('Nusxa olindi!', 'success', 2000)).catch(() => {});
}

async function doLogout() {
    await API.post('logout');
    State.user = null;
    toast('Chiqildi', 'info');
    Router.navigate('/');
}

// ── Init ───────────────────────────────────────────────────────
Router.init();

Router.register('/', renderHome);
Router.register('/login', renderLogin);
Router.register('/register', renderRegister);
Router.register('/forgot-password', renderForgot);
Router.register('/reset-password', renderReset);
Router.register('/pricing', renderPricing);
Router.register('/docs', renderDocs);
Router.register('/dashboard', () => renderDashboard('overview'));
Router.register('/dashboard/', () => renderDashboard('overview'));
Router.register('/dashboard/projects', () => renderDashboard('projects'));
Router.register('/dashboard/billing', () => renderDashboard('billing'));
Router.register('/dashboard/settings', () => renderDashboard('settings'));
Router.register('404', render404);

// Expose for inline onclick
window.switchDash = switchDash;
window.openProject = openProject;
window.loadProjectRecords = loadProjectRecords;
window.renderBilling = renderBilling;
window.showTopUp = showTopUp;
window.hideTopUp = hideTopUp;
window.doTopUp = doTopUp;
window.buyPlanBtn = buyPlanBtn;
window.showCreateProject = showCreateProject;
window.hideCreateProject = hideCreateProject;
window.deleteProject = deleteProject;
window.regenKey = regenKey;
window.viewRecord = viewRecord;
window.editRecord = editRecord;
window.saveEditRecord = saveEditRecord;
window.deleteRecord = deleteRecord;
window.showAddRecord = showAddRecord;
window.saveNewRecord = saveNewRecord;
window.doLogout = doLogout;
window.copyText = copyText;
window.togglePass = togglePass;

// Bootstrap
(async () => {
    await loadUser();
    const page = window.__INITIAL_PAGE__ || 'home';
    const path = location.pathname;

    // Redirect if dashboard and not logged in
    if (path.startsWith('/dashboard') && !isLoggedIn()) {
        Router.navigate('/login', false);
        return;
    }
    // Redirect if login/register page but logged in
    if (['/login','/register'].includes(path) && isLoggedIn()) {
        Router.navigate('/dashboard', false);
        return;
    }
    Router.navigate(path, false);
})();
