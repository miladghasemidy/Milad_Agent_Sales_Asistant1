import { handleWebApi } from "./webApi.js";
import {
  handleTelegramUpdate,
  sendInteractiveTaskItems,
  buildBeautifulDailyWorkReport,
  buildDailyStudentChangesReport,
  sendLongTelegramMessages,
  sendTelegramMessage,
  ensureTelegramWebhookConfigured
} from "./telegram.js";

function renderDashboardHtml() {
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>استودیو مدیریت فروش — Milad AI Sales Super Agent</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-base: #060b16;
      --bg-glow-1: rgba(56, 189, 248, 0.14);
      --bg-glow-2: rgba(16, 185, 129, 0.12);
      --surface: rgba(15, 23, 42, 0.72);
      --surface-elevated: rgba(30, 41, 59, 0.68);
      --surface-hover: rgba(51, 65, 85, 0.72);
      --border: rgba(148, 163, 184, 0.14);
      --border-strong: rgba(148, 163, 184, 0.28);
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --accent: #38bdf8;
      --emerald: #10b981;
      --radius-xl: 22px;
      --radius-lg: 16px;
      --radius-md: 12px;
      --shadow-card: 0 20px 50px -15px rgba(0, 0, 0, 0.55);
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Vazirmatn", system-ui, -apple-system, sans-serif;
      color: var(--text);
      background-color: var(--bg-base);
      background-image:
        radial-gradient(circle at 12% 8%, var(--bg-glow-1), transparent 45%),
        radial-gradient(circle at 88% 18%, var(--bg-glow-2), transparent 45%),
        linear-gradient(180deg, #060b16 0%, #091122 100%);
      line-height: 1.7;
      overflow-x: hidden;
    }

    .container {
      max-width: 1180px;
      margin: 0 auto;
      padding: 28px 18px 72px;
    }

    .glass {
      background: var(--surface);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-card);
    }

    .login-wrap {
      min-height: calc(100vh - 56px);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .login-card {
      width: 100%;
      max-width: 430px;
      border-radius: var(--radius-xl);
      padding: 32px 28px;
    }

    .badge-top {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      background: rgba(56, 189, 248, 0.12);
      color: #7dd3fc;
      border: 1px solid rgba(56, 189, 248, 0.25);
      margin-bottom: 14px;
    }

    .login-card h1 {
      margin: 0 0 8px;
      font-size: 22px;
      font-weight: 800;
    }

    .login-card p {
      margin: 0 0 22px;
      color: var(--text-muted);
      font-size: 13.5px;
    }

    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
      border-radius: var(--radius-xl);
      padding: 18px 22px;
      margin-bottom: 22px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .brand-icon {
      width: 46px;
      height: 46px;
      border-radius: 14px;
      display: grid;
      place-items: center;
      font-size: 20px;
      font-weight: 800;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(16, 185, 129, 0.22));
      border: 1px solid var(--border-strong);
    }

    .brand-title {
      margin: 0;
      font-size: 18px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .live-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11.5px;
      font-weight: 600;
      color: #6ee7b7;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.3);
      padding: 2px 9px;
      border-radius: 999px;
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--emerald);
      box-shadow: 0 0 10px var(--emerald);
    }

    .brand-sub {
      color: var(--text-muted);
      font-size: 12.5px;
      margin-top: 2px;
    }

    .actions-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
      margin-bottom: 22px;
    }

    .stat-card {
      border-radius: var(--radius-lg);
      padding: 18px 20px;
    }

    .stat-label {
      font-size: 12.5px;
      color: var(--text-muted);
      margin-bottom: 6px;
    }

    .stat-value {
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }

    .stat-hint {
      font-size: 11.5px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .nav-tabs {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }

    .nav-tab {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 11px 18px;
      border-radius: 14px;
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--text-muted);
      background: var(--surface);
      border: 1px solid var(--border);
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .nav-tab:hover {
      color: var(--text);
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }

    .nav-tab.active {
      color: #04101f;
      background: linear-gradient(135deg, #38bdf8, #34d399);
      border-color: transparent;
      box-shadow: 0 10px 25px -8px rgba(56, 189, 248, 0.55);
    }

    .panel-card {
      border-radius: var(--radius-xl);
      padding: 22px;
      margin-bottom: 18px;
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 16px;
    }

    .panel-header h2 {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
    }

    .toolbar {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
      margin-bottom: 18px;
    }

    .chip-group {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      background: rgba(2, 6, 23, 0.55);
      padding: 5px;
      border-radius: 12px;
      border: 1px solid var(--border);
    }

    .chip {
      padding: 6px 13px;
      border-radius: 9px;
      font-size: 12.5px;
      font-weight: 500;
      color: var(--text-muted);
      background: transparent;
      border: none;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.15s ease;
    }

    .chip.active {
      background: var(--surface-elevated);
      color: var(--text);
      border: 1px solid var(--border-strong);
    }

    label {
      display: block;
      font-size: 12.5px;
      font-weight: 500;
      color: var(--text-muted);
      margin-bottom: 6px;
    }

    input, select, textarea {
      width: 100%;
      padding: 11px 14px;
      border-radius: var(--radius-md);
      border: 1px solid var(--border);
      background: rgba(2, 6, 23, 0.65);
      color: var(--text);
      font-family: inherit;
      font-size: 13.5px;
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
      margin-bottom: 14px;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.16);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 10px 16px;
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.16s ease;
      text-decoration: none;
    }

    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .btn-primary {
      background: linear-gradient(135deg, #0284c7, #2563eb);
      color: #fff;
    }

    .btn-primary:hover:not(:disabled) {
      filter: brightness(1.08);
      transform: translateY(-1px);
    }

    .btn-success {
      background: linear-gradient(135deg, #059669, #10b981);
      color: #fff;
    }

    .btn-ghost {
      background: var(--surface-elevated);
      color: var(--text);
      border-color: var(--border);
    }

    .btn-ghost:hover:not(:disabled) {
      background: var(--surface-hover);
      border-color: var(--border-strong);
    }

    .task-card {
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 16px 18px;
      margin-bottom: 12px;
      transition: border-color 0.18s ease, transform 0.18s ease;
    }

    .task-card:hover {
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }

    .task-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 10px;
    }

    .task-name {
      font-size: 15.5px;
      font-weight: 700;
    }

    .task-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 12px;
      font-size: 12.5px;
      color: var(--text-muted);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      background: rgba(56, 189, 248, 0.14);
      color: #7dd3fc;
      border: 1px solid rgba(56, 189, 248, 0.24);
    }

    .badge-new {
      background: rgba(16, 185, 129, 0.14);
      color: #6ee7b7;
      border-color: rgba(16, 185, 129, 0.28);
    }

    .badge-follow {
      background: rgba(245, 158, 11, 0.14);
      color: #fcd34d;
      border-color: rgba(245, 158, 11, 0.28);
    }

    .task-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px;
      align-items: center;
    }

    .task-form-grid input,
    .task-form-grid select {
      margin-bottom: 0;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
      gap: 18px;
    }

    pre {
      background: rgba(2, 6, 23, 0.85);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px;
      font-size: 12.5px;
      overflow-x: auto;
      direction: ltr;
      text-align: left;
      color: #bae6fd;
    }

    .hidden {
      display: none !important;
    }

    .toast-container {
      position: fixed;
      bottom: 22px;
      left: 22px;
      z-index: 999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 360px;
    }

    .toast {
      padding: 13px 16px;
      border-radius: 14px;
      font-size: 13px;
      font-weight: 500;
      backdrop-filter: blur(14px);
      border: 1px solid var(--border-strong);
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
      animation: fadeSlide 0.22s ease;
    }

    .toast.ok {
      background: rgba(6, 78, 59, 0.88);
      color: #a7f3d0;
      border-color: rgba(16, 185, 129, 0.45);
    }

    .toast.err {
      background: rgba(127, 29, 29, 0.9);
      color: #fecaca;
      border-color: rgba(244, 63, 94, 0.45);
    }

    @keyframes fadeSlide {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  </style>
</head>
<body>
  <div id="toastContainer" class="toast-container"></div>

  <div class="container">
    <div id="loginSection" class="login-wrap">
      <div class="glass login-card">
        <div class="badge-top">✨ Milad AI Sales Super Agent</div>
        <h1>ورود به میز کار فروش</h1>
        <p>مدیریت تماس‌ها، پیگیری‌های گوگل‌شیت، چت هوشمند و تحلیل فیش و ویس</p>

        <label for="usernameInput">نام کاربری</label>
        <input id="usernameInput" type="text" placeholder="نام کاربری خود را وارد کنید" autocomplete="username" />

        <label for="passwordInput">رمز عبور</label>
        <input id="passwordInput" type="password" placeholder="رمز عبور خود را وارد کنید" autocomplete="current-password" />

        <button id="loginBtn" type="button" class="btn btn-primary" style="width:100%; padding:12px;">
          ورود به داشبورد
        </button>
      </div>
    </div>

    <div id="appSection" class="hidden">
      <header class="glass topbar">
        <div class="brand">
          <div class="brand-icon">🚀</div>
          <div>
            <div class="brand-title">
              <span>میز کار هوشمند فروش</span>
              <span class="live-pill"><span class="live-dot"></span>آنلاین</span>
            </div>
            <div id="userDisplay" class="brand-sub">در حال بارگذاری حساب کاربری...</div>
          </div>
        </div>

        <div class="actions-row">
          <a href="/setup" target="_blank" class="btn btn-ghost">⚙️ وضعیت وبهوک</a>
          <button id="logoutBtn" type="button" class="btn btn-ghost">خروج</button>
        </div>
      </header>

      <section class="stats-grid">
        <div class="glass stat-card">
          <div class="stat-label">تسک‌های باقی‌مانده</div>
          <div id="statRemaining" class="stat-value">0</div>
          <div class="stat-hint">تماس اول و پیگیری‌های باز</div>
        </div>

        <div class="glass stat-card">
          <div class="stat-label">تماس‌های اول</div>
          <div id="statNew" class="stat-value" style="color:#6ee7b7;">0</div>
          <div class="stat-hint">سرنخ‌های بدون سابقه تماس</div>
        </div>

        <div class="glass stat-card">
          <div class="stat-label">پیگیری‌های جاری</div>
          <div id="statFollowup" class="stat-value" style="color:#fcd34d;">0</div>
          <div class="stat-hint">نیازمند پیگیری مجدد</div>
        </div>

        <div class="glass stat-card">
          <div class="stat-label">انجام‌شده امروز</div>
          <div id="statDone" class="stat-value" style="color:#7dd3fc;">0</div>
          <div class="stat-hint">ثبت‌شده در گزارش روزانه</div>
        </div>
      </section>

      <nav class="nav-tabs">
        <button type="button" class="nav-tab active" data-tab="tasksTab">📋 تسک‌های امروز</button>
        <button type="button" class="nav-tab" data-tab="chatTab">🤖 چت و تغییر شیت</button>
        <button type="button" class="nav-tab" data-tab="searchTab">🔍 جستجوی دانشجو</button>
        <button type="button" class="nav-tab" data-tab="aiTab">🎙️ تحلیل فیش و ویس</button>
      </nav>

      <section id="tasksTab" class="tab-panel">
        <div class="glass panel-card">
          <div class="panel-header">
            <h2>صف تماس و پیگیری</h2>
            <button id="refreshTasksBtn" type="button" class="btn btn-ghost">🔄 تازه‌سازی</button>
          </div>

          <div class="toolbar">
            <div class="chip-group">
              <button type="button" class="chip active" data-filter="all">همه</button>
              <button type="button" class="chip" data-filter="new">تماس‌های اول</button>
              <button type="button" class="chip" data-filter="followup">پیگیری‌ها</button>
            </div>
            <input id="taskFilterInput" type="text" placeholder="فیلتر سریع با نام، شماره یا تب..." style="margin-bottom:0; flex:1; min-width:220px;" />
          </div>

          <div id="tasksList">در حال دریافت اطلاعات از گوگل‌شیت...</div>
        </div>

        <div class="glass panel-card">
          <div class="panel-header">
            <h2>✅ پیگیری‌شده‌های امروز</h2>
          </div>
          <div id="followedList" style="color:var(--text-muted); font-size:13.5px;">هنوز موردی ثبت نشده است.</div>
        </div>
      </section>

      <section id="chatTab" class="tab-panel hidden">
        <div class="glass panel-card">
          <div class="panel-header">
            <h2>🤖 چت هوشمند با داده‌های شیت</h2>
          </div>
          <div id="chatBox" style="max-height:420px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; margin-bottom:14px; padding:12px; border-radius:14px; background:rgba(2,6,23,0.55); border:1px solid var(--border);">
            <div style="color:var(--text-muted); font-size:13px;">
              مثلاً بپرسید: «وضعیت لیدها چطوریه؟» یا بگویید: «برای علی رضایی در تب دوره پایتون ثبت کن که فردا ساعت ۱۰ تماس می‌گیرم و تعداد پیگیری رو یکی زیاد کن.»
            </div>
          </div>
          <div class="task-form-grid">
            <input id="chatInput" type="text" placeholder="سوال تحلیل بپرسید یا دستور تغییر شیت بدهید..." />
            <button id="chatSendBtn" type="button" class="btn btn-primary" style="height:44px;">ارسال به هوش مصنوعی</button>
          </div>
        </div>
      </section>

      <section id="searchTab" class="tab-panel hidden">
        <div class="glass panel-card">
          <div class="panel-header">
            <h2>جستجو در کل تب‌های شیت</h2>
          </div>
          <div class="task-form-grid" style="margin-bottom:14px;">
            <input id="searchInput" type="text" placeholder="نام دانشجو، شماره تماس یا نام تب را وارد کنید..." />
            <button id="searchBtn" type="button" class="btn btn-primary" style="height:44px;">جستجو در پرونده‌ها</button>
          </div>
          <div id="searchResults"></div>
        </div>
      </section>

      <section id="aiTab" class="tab-panel hidden">
        <div class="grid-2">
          <div class="glass panel-card">
            <h2>🧾 استخراج اطلاعات فیش واریزی</h2>
            <label for="receiptFile">تصویر فیش</label>
            <input id="receiptFile" type="file" accept="image/*" />

            <label for="receiptCaption">توضیح تکمیلی (اختیاری)</label>
            <input id="receiptCaption" type="text" placeholder="مثلاً نام دانشجو یا عنوان دوره..." />

            <button id="receiptBtn" type="button" class="btn btn-success" style="width:100%;">پردازش فیش و ارسال</button>
            <pre id="receiptOut" class="hidden" style="margin-top:14px;"></pre>
          </div>

          <div class="glass panel-card">
            <h2>🎧 تحلیل هوشمند ویس مکالمه</h2>
            <label for="voiceFile">فایل صوتی مکالمه</label>
            <input id="voiceFile" type="file" accept="audio/*" />

            <label for="voiceCaption">راهنمای تحلیل (اختیاری)</label>
            <input id="voiceCaption" type="text" placeholder="نکات کلیدی یا اعتراض‌های مطرح‌شده..." />

            <button id="voiceBtn" type="button" class="btn btn-primary" style="width:100%;">تحلیل مکالمه با هوش مصنوعی</button>
            <pre id="voiceOut" class="hidden" style="margin-top:14px;"></pre>
          </div>
        </div>
      </section>
    </div>
  </div>

  <script>
    const TOKEN_KEY = "milad_sales_web_token";
    const USER_KEY = "milad_sales_web_user";
    const OUTCOMES = [
      { key: "won_sale", label: "موفق - فروش بسته" },
      { key: "future_call", label: "پیگیری - تماس آینده" },
      { key: "no_answer", label: "پیگیری - جواب نداد" },
      { key: "switched_off", label: "پیگیری - خاموش بود" },
      { key: "wrong_num", label: "ناموفق - اشتباه بود" },
      { key: "def_no", label: "ناموفق - قطعی نمی‌خواهد" }
    ];

    const state = {
      tasks: [],
      followed: [],
      filterMode: "all",
      searchText: ""
    };

    const chatHistory = [];
    const el = (id) => document.getElementById(id);
    const getToken = () => localStorage.getItem(TOKEN_KEY) || "";

    function showToast(message, isErr = false) {
      const box = document.createElement("div");
      box.className = "toast " + (isErr ? "err" : "ok");
      box.textContent = message;
      el("toastContainer").appendChild(box);
      setTimeout(() => box.remove(), 3800);
    }

    function escapeHtml(str) {
      return String(str || "").replace(/[&<>"']/g, (c) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c]));
    }

    async function apiFetch(path, opts = {}) {
      const headers = Object.assign({}, opts.headers || {});
      const token = getToken();
      if (token) headers["Authorization"] = "Bearer " + token;
      const res = await fetch(path, Object.assign({}, opts, { headers }));
      const data = await res.json().catch(() => ({}));
      if (res.status === 401 && path !== "/api/login") {
        logout();
        throw new Error(data.error || "نشست منقضی شد؛ لطفاً دوباره وارد شوید.");
      }
      if (!res.ok) throw new Error(data.error || "خطا در ارتباط با سرور");
      return data;
    }

    function setAuthenticatedState(isAuth, displayName = "") {
      el("loginSection").classList.toggle("hidden", isAuth);
      el("appSection").classList.toggle("hidden", !isAuth);
      if (displayName) {
        localStorage.setItem(USER_KEY, displayName);
        el("userDisplay").textContent = "کاربر فعال: " + displayName;
      } else if (localStorage.getItem(USER_KEY)) {
        el("userDisplay").textContent = "کاربر فعال: " + localStorage.getItem(USER_KEY);
      }
    }

    function logout() {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setAuthenticatedState(false);
    }

    function updateStats() {
      const tasks = state.tasks || [];
      const newCount = tasks.filter((t) => t.isNew).length;
      const followCount = tasks.filter((t) => !t.isNew).length;
      el("statRemaining").textContent = tasks.length;
      el("statNew").textContent = newCount;
      el("statFollowup").textContent = followCount;
      el("statDone").textContent = (state.followed || []).length;
    }

    function getFilteredTasks() {
      const q = state.searchText.trim().toLowerCase();
      return (state.tasks || []).filter((t) => {
        if (state.filterMode === "new" && !t.isNew) return false;
        if (state.filterMode === "followup" && t.isNew) return false;
        if (!q) return true;
        const hay = [t.name, t.phone, t.tab, t.previousStatus, t.description].join(" ").toLowerCase();
        return hay.includes(q);
      });
    }

    function renderTasks() {
      updateStats();
      const filtered = getFilteredTasks();
      if (!filtered.length) {
        el("tasksList").innerHTML = '<p style="color:var(--text-muted); font-size:13.5px;">موردی مطابق فیلتر انتخاب‌شده یافت نشد.</p>';
        return;
      }

      const outcomeOptions = OUTCOMES.map(
        (o) => '<option value="' + o.key + '">' + escapeHtml(o.label) + "</option>"
      ).join("");

      el("tasksList").innerHTML = filtered.slice(0, 45).map((t) => {
        const badgeClass = t.isNew ? "badge badge-new" : "badge badge-follow";
        const badgeText = t.isNew ? "تماس اول" : "پیگیری #" + ((t.followCount || 0) + 1);

        return '<article class="task-card">' +
          '<div class="task-top">' +
            '<div>' +
              '<span class="task-name">' + escapeHtml(t.name || "بدون نام") + '</span> ' +
              '<span style="color:var(--text-muted); font-size:13px; direction:ltr; display:inline-block;">' + escapeHtml(t.phone || "—") + '</span>' +
            '</div>' +
            '<div style="display:flex; gap:6px; flex-wrap:wrap;">' +
              '<span class="' + badgeClass + '">' + badgeText + '</span>' +
              '<span class="badge">' + escapeHtml(t.tab || "—") + ' • ردیف ' + escapeHtml(t.rowNum || "—") + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="task-meta">' +
            '<span>وضعیت فعلی: <strong>' + escapeHtml(t.previousStatus || "ثبت نشده") + '</strong></span>' +
            '<span>•</span>' +
            '<span>دفعات پیگیری: <strong>' + escapeHtml(t.followCount ?? 0) + '</strong></span>' +
          '</div>' +
          (t.description
            ? '<div style="font-size:12.5px; color:#cbd5e1; background:rgba(2,6,23,0.45); padding:9px 12px; border-radius:10px; margin-bottom:12px;">' + escapeHtml(t.description) + '</div>'
            : '') +
          '<div class="task-form-grid">' +
            '<select id="out_' + escapeHtml(t.id) + '">' + outcomeOptions + '</select>' +
            '<input id="note_' + escapeHtml(t.id) + '" type="text" placeholder="توضیح تماس یا زمان پیگیری آینده..." />' +
            '<button type="button" class="btn btn-primary" onclick="submitOutcome(\\'' + escapeHtml(t.id) + '\\')">ثبت نتیجه در شیت</button>' +
          '</div>' +
        '</article>';
      }).join("");
    }

    function renderFollowed() {
      const list = state.followed || [];
      if (!list.length) {
        el("followedList").innerHTML = '<p style="color:var(--text-muted); font-size:13.5px; margin:0;">هنوز پیگیری‌ای امروز ثبت نشده است.</p>';
        return;
      }

      el("followedList").innerHTML = list.map((item) =>
        '<div class="task-card" style="padding:12px 16px;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
            '<div><strong>' + escapeHtml(item.name || "بدون نام") + '</strong> <span style="color:var(--text-muted); font-size:12.5px;">(' + escapeHtml(item.tab || "—") + ')</span></div>' +
            '<div style="display:flex; gap:8px; align-items:center;">' +
              '<span class="badge badge-new">' + escapeHtml(item.outcome || "") + '</span>' +
              '<span style="color:var(--text-muted); font-size:12px;">' + escapeHtml(item.timeDisplay || "") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      ).join("");
    }

    async function loadTasks() {
      el("tasksList").innerHTML = '<p style="color:var(--text-muted); font-size:13.5px;">در حال بارگذاری تسک‌ها...</p>';
      try {
        const data = await apiFetch("/api/tasks");
        state.tasks = data.tasks || [];
        state.followed = data.followed || [];
        renderTasks();
        renderFollowed();
      } catch (err) {
        el("tasksList").innerHTML = "";
        showToast(err.message, true);
      }
    }

    window.submitOutcome = async function(taskId) {
      const outcomeKey = el("out_" + taskId)?.value;
      const extraDescription = el("note_" + taskId)?.value || "";
      try {
        const res = await apiFetch("/api/tasks/outcome", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ taskId, outcomeKey, extraDescription })
        });
        showToast("ثبت شد: " + (res.status || "موفق"));
        await loadTasks();
      } catch (err) {
        showToast(err.message, true);
      }
    };

    function appendChatBubble(role, text, extraBadge = "") {
      const wrap = document.createElement("div");
      const isUser = role === "user";
      wrap.style.alignSelf = isUser ? "flex-start" : "flex-end";
      wrap.style.maxWidth = "85%";
      wrap.style.padding = "11px 14px";
      wrap.style.borderRadius = "14px";
      wrap.style.fontSize = "13.5px";
      wrap.style.whiteSpace = "pre-wrap";
      wrap.style.background = isUser ? "rgba(56,189,248,0.18)" : "rgba(30,41,59,0.9)";
      wrap.style.border = "1px solid var(--border-strong)";
      wrap.innerHTML = escapeHtml(text) + (extraBadge ? '<div style="margin-top:6px;"><span class="badge badge-new">' + escapeHtml(extraBadge) + '</span></div>' : "");
      el("chatBox").appendChild(wrap);
      el("chatBox").scrollTop = el("chatBox").scrollHeight;
    }

    el("chatSendBtn").addEventListener("click", async () => {
      const msg = el("chatInput").value.trim();
      if (!msg) return;
      el("chatInput").value = "";
      el("chatSendBtn").disabled = true;
      appendChatBubble("user", msg);
      chatHistory.push({ role: "user", content: msg });

      try {
        const data = await apiFetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: msg, history: chatHistory })
        });
        const badge = data.actionResult?.applied ? "✅ تغییر روی گوگل‌شیت اعمال شد" : "";
        appendChatBubble("assistant", data.reply, badge);
        chatHistory.push({ role: "assistant", content: data.reply });
        if (data.actionResult?.applied) {
          showToast(data.actionResult.message);
          await loadTasks();
        }
      } catch (err) {
        showToast(err.message, true);
      } finally {
        el("chatSendBtn").disabled = false;
      }
    });

    el("loginBtn").addEventListener("click", async () => {
      const username = el("usernameInput").value.trim();
      const password = el("passwordInput").value;
      if (!username || !password) return showToast("نام کاربری و رمز عبور را وارد کنید.", true);
      el("loginBtn").disabled = true;
      try {
        const data = await apiFetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password })
        });
        localStorage.setItem(TOKEN_KEY, data.token);
        setAuthenticatedState(true, data.displayName || username);
        showToast("خوش آمدید!");
        await loadTasks();
      } catch (err) {
        showToast(err.message, true);
      } finally {
        el("loginBtn").disabled = false;
      }
    });

    el("logoutBtn").addEventListener("click", logout);
    el("refreshTasksBtn").addEventListener("click", loadTasks);

    el("taskFilterInput").addEventListener("input", (e) => {
      state.searchText = e.target.value;
      renderTasks();
    });

    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.filterMode = chip.dataset.filter;
        renderTasks();
      });
    });

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
        el(tab.dataset.tab).classList.remove("hidden");
      });
    });

    el("searchBtn").addEventListener("click", async () => {
      const q = el("searchInput").value.trim();
      if (!q) return showToast("عبارت جستجو را وارد کنید.", true);
      el("searchResults").innerHTML = '<p style="color:var(--text-muted); font-size:13.5px;">در حال جستجو...</p>';
      try {
        const data = await apiFetch("/api/students/search?q=" + encodeURIComponent(q));
        const matches = data.matches || [];
        if (!matches.length) {
          el("searchResults").innerHTML = '<p style="color:var(--text-muted); font-size:13.5px;">موردی یافت نشد.</p>';
          return;
        }
        el("searchResults").innerHTML = matches.map((m) =>
          '<div class="task-card">' +
            '<div class="task-top">' +
              '<div><strong>' + escapeHtml(m.name || "بدون نام") + '</strong> <span style="color:var(--text-muted); font-size:12.5px;">(' + escapeHtml(m.phone || "—") + ')</span></div>' +
              '<span class="badge">' + escapeHtml(m.tab) + ' • ردیف ' + escapeHtml(m.rowNum) + '</span>' +
            '</div>' +
            '<div class="task-meta" style="margin-bottom:0;">' +
              '<span>وضعیت: <strong>' + escapeHtml(m.status || "—") + '</strong></span>' +
              '<span>•</span>' +
              '<span>تعداد پیگیری: <strong>' + escapeHtml(m.followCount) + '</strong></span>' +
            '</div>' +
            (m.description ? '<div style="margin-top:8px; font-size:12.5px; color:#cbd5e1;">' + escapeHtml(m.description) + '</div>' : '') +
          '</div>'
        ).join("");
      } catch (err) {
        el("searchResults").innerHTML = "";
        showToast(err.message, true);
      }
    });

    el("receiptBtn").addEventListener("click", async () => {
      const file = el("receiptFile").files[0];
      if (!file) return showToast("ابتدا تصویر فیش را انتخاب کنید.", true);
      el("receiptBtn").disabled = true;
      el("receiptOut").classList.add("hidden");
      const fd = new FormData();
      fd.append("file", file);
      fd.append("caption", el("receiptCaption").value.trim());
      try {
        const data = await apiFetch("/api/receipt", { method: "POST", body: fd });
        showToast("فیش با موفقیت پردازش شد");
        el("receiptOut").textContent = JSON.stringify(data.data, null, 2);
        el("receiptOut").classList.remove("hidden");
      } catch (err) {
        showToast(err.message, true);
      } finally {
        el("receiptBtn").disabled = false;
      }
    });

    el("voiceBtn").addEventListener("click", async () => {
      const file = el("voiceFile").files[0];
      if (!file) return showToast("ابتدا فایل صوتی را انتخاب کنید.", true);
      el("voiceBtn").disabled = true;
      el("voiceOut").classList.add("hidden");
      const fd = new FormData();
      fd.append("file", file);
      fd.append("caption", el("voiceCaption").value.trim());
      try {
        const data = await apiFetch("/api/voice", { method: "POST", body: fd });
        showToast("تحلیل مکالمه انجام شد");
        el("voiceOut").textContent = JSON.stringify(data.analysis, null, 2);
        el("voiceOut").classList.remove("hidden");
      } catch (err) {
        showToast(err.message, true);
      } finally {
        el("voiceBtn").disabled = false;
      }
    });

    if (getToken()) {
      setAuthenticatedState(true);
      loadTasks();
    } else {
      setAuthenticatedState(false);
    }
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return handleWebApi(request, env);
    }

    if (url.pathname === "/setup" || url.pathname === "/debug") {
      const status = await ensureTelegramWebhookConfigured(
        env.BOT_TOKEN,
        url.origin,
        env.TELEGRAM_WEBHOOK_SECRET || ""
      );
      return new Response(
        JSON.stringify(
          {
            ...status,
            hasD1Binding: Boolean(env.DB),
            hasAdminChatId: Boolean(env.ADMIN_CHAT_ID),
            hasReceiptChannel: Boolean(env.RECEIPT_CHANNEL_ID),
            hasWebhookSecret: Boolean(env.TELEGRAM_WEBHOOK_SECRET)
          },
          null,
          2
        ),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      const expectedSecret = String(env.TELEGRAM_WEBHOOK_SECRET || "").trim();
      if (expectedSecret) {
        const receivedSecret = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
        if (receivedSecret !== expectedSecret) {
          return new Response("Unauthorized webhook request", { status: 401 });
        }
      }

      try {
        const update = await request.json();
        ctx.waitUntil(handleTelegramUpdate(update, env, url.origin));
      } catch (err) {
        console.error("Webhook parse error:", err);
      }
      return new Response("OK", { status: 200 });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(renderDashboardHtml(), {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    return new Response("Milad AI Sales Super Agent API & Bot", { status: 200 });
  },

  async scheduled(event, env) {
    try {
      if (event.cron === "30 7 * * *") {
        await sendInteractiveTaskItems(env, env.ADMIN_CHAT_ID, "morning");
      }
      if (event.cron === "30 15 * * *") {
        await sendInteractiveTaskItems(env, env.ADMIN_CHAT_ID, "evening");
        const dailyReport = await buildBeautifulDailyWorkReport(env);
        await sendLongTelegramMessages(env.BOT_TOKEN, env.ADMIN_CHAT_ID, dailyReport);
        const changes = await buildDailyStudentChangesReport(env, true);
        await sendLongTelegramMessages(env.BOT_TOKEN, env.ADMIN_CHAT_ID, changes.text);
      }
    } catch (err) {
      await sendTelegramMessage(env.BOT_TOKEN, env.ADMIN_CHAT_ID, `⚠️ خطا در اجرای خودکار: ${err.message}`);
    }
  }
};
